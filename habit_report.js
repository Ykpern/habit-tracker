function dateKey(date){return date.toISOString().slice(0,10);}
function daysBefore(date,n){const x=new Date(date+"T00:00:00Z");x.setUTCDate(x.getUTCDate()-n);return dateKey(x);}
function baseAnalyze({habits,date}){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error("Select a date");
  const week=Array.from({length:7},(_,i)=>daysBefore(date,6-i));
  const summaries=habits.map(h=>{
    let streak=0;
    while(h.days[daysBefore(date,streak)]&&streak<3660) streak++;
    let longest=0,current=0,last=null;
    for(const key of Object.keys(h.days).filter(k=>h.days[k]&&k<=date).sort()){
      current=last===daysBefore(key,1)?current+1:1;
      longest=Math.max(longest,current);last=key;
    }
    const completed=week.filter(k=>h.days[k]).length;
    return {name:h.name,completed,weeklyPercent:Math.round(100*completed/7),streak,longest,week:week.map(k=>({date:k,done:Boolean(h.days[k])}))};
  });
  return {date,habits:summaries,weeklyCompletion:summaries.reduce((n,h)=>n+h.completed,0)};
}
function analyze(data) {
  const inspect = typeof module !== "undefined" ? require("./consistency_calendar.js").inspect : globalThis.projectInsight;
  return {...baseAnalyze(data), engineeringAnalysis: inspect(data)};
}
function readData(){const selected=document.getElementById("advanced-value").value||document.getElementById("date").value;return {habits:JSON.parse(localStorage.getItem("ep-habits-v1")||"[]"),date:selected};}

if(typeof module!=="undefined") module.exports={analyze};
if(typeof document!=="undefined"){
  const output=document.getElementById("advanced-report");
  const status=document.getElementById("advanced-status");
  const generate=document.getElementById("advanced-run");
  const download=document.getElementById("advanced-export");
  const history = typeof globalThis.ReportHistory === "function" ? new globalThis.ReportHistory() : null;
  let report=null;
  generate.addEventListener("click",()=>{
    try{
      report=analyze(readData());
      output.textContent=JSON.stringify(report,null,2);
      if (history) {
        history.record(report);
        document.getElementById("report-changes").textContent=history.entries.length<2?"Generate another report to compare.":JSON.stringify(history.latestChanges(),null,2);
      }
      status.textContent="Report generated locally.";
      download.disabled=false;
    }catch(error){
      status.textContent=error.message;
      output.textContent="";
      report=null;
      download.disabled=true;
    }
  });
  download.addEventListener("click",()=>{
    if(!report)return;
    const url=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:"application/json"}));
    const link=document.createElement("a");
    link.href=url;
    link.download="analysis-report.json";
    link.click();
    URL.revokeObjectURL(url);
  });
}
