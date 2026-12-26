function add(habits,name,id){if(!name.trim())throw Error('Name required');return [...habits,{id,name:name.trim(),days:{}}];}
function toggle(habits,id,date){return habits.map(h=>h.id!==id?h:{...h,days:{...h.days,[date]:!h.days[date]}});}
function progress(habits,date){return [habits.filter(h=>h.days[date]).length,habits.length];}
if(typeof module!=='undefined')module.exports={add,toggle,progress};
if(typeof document!=='undefined'){
 const $=id=>document.getElementById(id),key='ep-habits-v1';let habits=JSON.parse(localStorage.getItem(key)||'[]');const date=new Date();$('date').value=[date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
 function save(){localStorage.setItem(key,JSON.stringify(habits));render();}
 function render(){let date=$('date').value;$('progress').textContent=progress(habits,date).join('/');$('items').replaceChildren();for(const h of habits){let li=document.createElement('li'),name=document.createElement('span'),toggleBtn=document.createElement('button'),del=document.createElement('button'),group=document.createElement('div');name.textContent=h.name;name.className=h.days[date]?'done':'';toggleBtn.textContent=h.days[date]?'Undo':'Complete';toggleBtn.onclick=()=>{habits=toggle(habits,h.id,date);save();};del.textContent='Remove';del.className='danger';del.onclick=()=>{habits=habits.filter(x=>x.id!==h.id);save();};group.className='actions';group.append(toggleBtn,del);li.append(name,group);$('items').append(li);}if(!habits.length)$('items').textContent='Add your first habit.';}
 $('date').onchange=render;$('form').onsubmit=e=>{e.preventDefault();habits=add(habits,$('name').value,Date.now()+'-'+Math.random());save();e.target.reset();};render();
}
