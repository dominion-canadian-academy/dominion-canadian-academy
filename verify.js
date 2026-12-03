(function(){
var C=window.DCA,f=document.getElementById('f'),r=document.getElementById('result');
function esc(s){var d=document.createElement('div');d.textContent=s==null?'':String(s);return d.innerHTML}
f.addEventListener('submit',function(e){
 e.preventDefault();
 var s=document.getElementById('serial').value.trim();if(!s)return;
 r.className='';r.style.display='block';r.textContent='Checking...';
 fetch(C.SUPABASE_URL+'/rest/v1/rpc/verify_certificate',{method:'POST',headers:{'Content-Type':'application/json',apikey:C.SUPABASE_ANON_KEY,Authorization:'Bearer '+C.SUPABASE_ANON_KEY},body:JSON.stringify({p_serial:s})})
 .then(function(x){if(!x.ok)throw 0;return x.json()})
 .then(function(rows){
  if(rows.length){var o=rows[0];r.className='ok';r.style.display='';
   r.innerHTML='<strong>Attendance certificate found</strong><dl><dt>Name</dt><dd>'+esc(o.full_name)+'</dd><dt>Course</dt><dd>'+esc(o.course_name)+'</dd><dt>Date</dt><dd>'+esc(o.issue_date)+'</dd></dl><small>Course attendance certificate only. Not an academic degree, accredited credit or professional licensure.</small>';
  }else{r.className='no';r.style.display='';r.innerHTML='<strong>Not found.</strong> No certificate matches this serial number. Please check it and try again.'}
 }).catch(function(){r.className='no';r.style.display='';r.textContent='Could not check right now. Please try again later.'});
});
var q=new URLSearchParams(location.search).get('serial');
if(q){document.getElementById('serial').value=q;f.dispatchEvent(new Event('submit',{cancelable:true}))}
})();
