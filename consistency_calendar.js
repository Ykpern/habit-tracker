// Calendar-based consistency, longest streaks and missed days.
(function () {
"use strict";
function inspect({habits,date}) {
  const end = new Date(date+"T00:00:00Z");
  if (!Number.isFinite(+end)) throw Error("Invalid date");
  return {habits:habits.map(habit=>{
    const dates=Object.keys(habit.days).filter(d=>habit.days[d]&&d<=date).sort();
    let longest=0,run=0,previous=null;
    for (const day of dates) {
      const timestamp=+new Date(day+"T00:00:00Z");
      run=previous!==null && timestamp-previous===86400000 ? run+1 : 1;
      longest=Math.max(longest,run); previous=timestamp;
    }
    const calendar=Array.from({length:7},(_,i)=>new Date(+end-(6-i)*86400000).toISOString().slice(0,10));
    return {name:habit.name,longestStreak:longest,completedLast7:calendar.filter(d=>habit.days[d]).length,
      missedLast7:calendar.filter(d=>!habit.days[d])};
  })};
}
if (typeof module !== "undefined") module.exports = { inspect };
else globalThis.projectInsight = inspect;
})();
