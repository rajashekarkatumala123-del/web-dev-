const page=location.pathname.split('/').pop()||'index.html';
function getRecords(){return JSON.parse(localStorage.getItem('cloudconnect_records')||'[]')}
function saveRecords(x){localStorage.setItem('cloudconnect_records',JSON.stringify(x))}
if(page==='login.html'){
 const form=document.getElementById('loginForm'), msg=document.getElementById('message');
 form?.addEventListener('submit',e=>{e.preventDefault();const email=document.getElementById('email').value;localStorage.setItem('cloudconnect_user',email);location.href='dashboard.html'});
 document.getElementById('demo')?.addEventListener('click',e=>{e.preventDefault();localStorage.setItem('cloudconnect_user','demo@cloudconnect.local');location.href='dashboard.html'});
}
if(page==='dashboard.html'){
 const user=localStorage.getItem('cloudconnect_user')||'demo@cloudconnect.local';document.getElementById('userEmail').textContent=user;
 document.getElementById('logout').onclick=()=>{localStorage.removeItem('cloudconnect_user');location.href='login.html'};
 function render(){const rs=getRecords(),box=document.getElementById('records');document.getElementById('recordCount').textContent=rs.length;if(!rs.length){box.innerHTML='<div class="empty">No records yet. Add your first record.</div>';return}box.innerHTML=rs.map((r,i)=>`<div class="record"><span><b>${r.title}</b><br><small>${r.time}</small></span><button class="btn small ghost" onclick="removeRecord(${i})">Delete</button></div>`).join('')}
 window.removeRecord=i=>{const r=getRecords();r.splice(i,1);saveRecords(r);render()};
 document.getElementById('addRecord').onclick=()=>{const title=prompt('Enter a record name:','Cloud Project Record');if(title){const r=getRecords();r.unshift({title,time:new Date().toLocaleString()});saveRecords(r);render()}};
 document.getElementById('fileInput').onchange=e=>{const f=e.target.files[0];if(f)document.getElementById('fileStatus').textContent=`Selected: ${f.name} (${Math.round(f.size/1024)} KB). Connect Firebase Storage to upload it to the cloud.`};
 render();
}