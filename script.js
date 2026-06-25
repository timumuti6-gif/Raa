
const form=document.getElementById('form');
const tbody=document.getElementById('data');

function load(){
 const rows=JSON.parse(localStorage.getItem('esawah')||'[]');
 tbody.innerHTML='';
 rows.forEach(r=>{
  tbody.innerHTML+=`<tr><td>${r.tanggal}</td><td>${r.tanaman}</td><td>${r.lahan}</td></tr>`;
 });
}

form?.addEventListener('submit',e=>{
 e.preventDefault();
 const rows=JSON.parse(localStorage.getItem('esawah')||'[]');
 rows.push({
  tanggal:document.getElementById('tanggal').value,
  tanaman:document.getElementById('tanaman').value,
  lahan:document.getElementById('lahan').value
 });
 localStorage.setItem('esawah',JSON.stringify(rows));
 form.reset();
 load();
});

load();
