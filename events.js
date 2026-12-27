window.showEvents=function(events){
var list=document.getElementById('evlist'),now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
list.textContent='';
(SITE.events||[]).concat(events||[]).map(function(e){var p=e.date.split('-');return{e:e,d:new Date(p[0],p[1]-1,p[2])}})
.filter(function(x){return x.d>=today}).sort(function(a,b){return a.d-b.d}).forEach(function(x){
 var li=document.createElement('li');
 function add(tag,text){var el=document.createElement(tag);el.textContent=text;li.append(el)}
 add('b',x.e.title);
 add('span',x.d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})+' · '+(x.e.time?x.e.time+' ET':'Time to be announced'));
 if(x.e.place)add('span',x.e.place);
 list.append(li);
});
var note=document.querySelector('#cal>.ph-note');
if(list.children.length&&note)note.remove();
};
showEvents();
