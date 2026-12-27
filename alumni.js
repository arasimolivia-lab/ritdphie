(function(){
var f=document.getElementById('alumform'),s=document.getElementById('alumstatus'),box=document.getElementById('alumfallback'),txt=document.getElementById('alumtext');
f.addEventListener('submit',function(e){
 e.preventDefault();
 var d=new FormData(f),btn=f.querySelector('[type=submit]');
 var body=['Name: '+d.get('name'),'Email: '+d.get('email'),'Graduation year: '+d.get('year'),'Instagram or LinkedIn: '+(d.get('social')||'-'),
  'Send me emails: '+(d.get('emails')?'yes':'no'),'Connect with alumni accounts: '+(d.get('connect')?'yes':'no'),'Note: '+(d.get('note')||'-')].join('\n');
 function fallback(msg){s.textContent=msg+' Email this message to '+SITE.alumniEmail+'.';txt.value=body;box.hidden=false;
  document.getElementById('alummail').href='mailto:'+SITE.alumniEmail+'?subject='+encodeURIComponent('Alumni sign-up')+'&body='+encodeURIComponent(body)}
 if(!SITE.alumniFormUrl){fallback('One more step, nothing has been sent yet.');return}
 btn.disabled=true;s.textContent='Sending...';box.hidden=true;
 fetch(SITE.alumniFormUrl,{method:'POST',body:d,headers:{Accept:'application/json'}}).then(function(r){
  if(!r.ok)throw 0;f.reset();s.textContent='Thank you! We got your info.'}).catch(function(){fallback('That did not go through.')}).then(function(){btn.disabled=false});
});
document.getElementById('alumcopy').onclick=function(){var b=this;txt.select();
 (navigator.clipboard?navigator.clipboard.writeText(txt.value):Promise.reject()).then(function(){b.textContent='Copied'},function(){b.textContent='Select and copy the text above'})};
})();
