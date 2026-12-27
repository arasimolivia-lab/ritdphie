// Shows changes made in the editor form. If it cannot be reached, the page keeps its built-in content.
(function(){
if(!SITE.editorUrl)return;
fetch(SITE.editorUrl).then(function(r){return r.json()}).then(function(d){
 document.querySelectorAll('[data-live]').forEach(function(el){var v=d.dues[el.dataset.live];if(v)el.textContent=v});
 Object.keys(d.photos).forEach(function(slot){
  var url=d.photos[slot];if(url.indexOf('https://drive.google.com/')!==0)return;
  document.querySelectorAll('img[src="images/'+slot+'.jpg"]').forEach(function(i){i.src=url});
  document.querySelectorAll('.photo').forEach(function(p){if(p.style.backgroundImage.indexOf('images/'+slot+'.jpg')>-1)p.style.backgroundImage='url("'+url+'")'});
 });
 if(window.showEvents&&document.getElementById('evlist'))showEvents(d.events);
}).catch(function(){});
})();
