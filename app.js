/* Bank Aspirasi Polimedia - prototype interaktif (localStorage) */
(function(){
 const KEY='polimedia_aspirations_v1';
 const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){return []}};
 const write=x=>localStorage.setItem(KEY,JSON.stringify(x));
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const statusLabel=s=>({menunggu:'Menunggu Verifikasi',diproses:'Sedang Diproses',selesai:'Selesai',ditolak:'Ditolak'}[s]||s);
 const dateNow=()=>new Date().toLocaleDateString('id-ID',{day:'2-digit',month:'short',year:'numeric'});
 const getParam=(k)=>new URLSearchParams(location.search).get(k);
 window.BankAspirasi={read,write};
 // Form submit: simpan aspirasi di browser
 const form=document.getElementById('aspiration-form');
 if(form){form.onsubmit=async function(e){e.preventDefault();
   const title=document.getElementById('aspiration-title')?.value.trim();
   const desc=document.getElementById('aspiration-desc')?.value.trim();
   const category=document.getElementById('selected-category-input')?.value||'Lainnya';
   const anonymous=document.getElementById('is-anonymous-input')?.value==='true';
   const file=document.getElementById('file-upload-input')?.files?.[0];
   if(!title||!desc||!document.getElementById('terms-checkbox')?.checked){alert('Lengkapi formulir dan centang pernyataan terlebih dahulu.');return;}
   const list=read(); const id='ASP-'+new Date().getFullYear()+'-'+String(Date.now()).slice(-6);
   let attachment=null;
   if(file){attachment={name:file.name,size:file.size,type:file.type}; if(file.size<=900000){attachment.data=await new Promise(resolve=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>resolve(null);r.readAsDataURL(file)})}}
   list.unshift({id,title,description:desc,category,anonymous,student:anonymous?'Anonim':'Rida Dzakiyyah',nim:anonymous?'': '22000000',date:dateNow(),status:'menunggu',attachment,response:'',unit:'Belum ditentukan',createdAt:Date.now()});write(list);
   const toast=document.getElementById('toast-modal'); if(toast){toast.classList.remove('opacity-0','pointer-events-none','-translate-y-4');toast.classList.add('opacity-100','translate-y-0');}
   setTimeout(()=>location.href='riwayat.html',1100);
 };
 }
 // Render student history cards from saved submissions
 const history=document.getElementById('aspirationList');
 if(history){const saved=read(); saved.forEach(a=>{const el=document.createElement('article');el.className='aspiration-item w-full rounded-2xl bg-surface-container-lowest p-4 shadow-sm flex flex-col gap-3 transition-all';el.dataset.status=a.status;el.innerHTML=`<div class="flex items-center justify-between gap-2"><span class="px-2.5 py-1 rounded-lg bg-surface-container-high text-on-surface font-label-sm">${esc(a.category)}</span><span class="px-2.5 py-1 rounded-full bg-surface-container text-on-surface font-label-sm">${esc(statusLabel(a.status))}</span></div><div class="flex flex-col gap-1"><h2 class="font-headline-sm text-on-surface">${esc(a.title)}</h2><div class="text-on-surface-variant text-sm"><span class="text-secondary">#${esc(a.id)}</span> • ${esc(a.date)}</div><p class="text-sm text-on-surface-variant">${esc(a.description)}</p></div><div class="text-xs text-secondary">${a.response?'Tanggapan: '+esc(a.response):'Belum ada tanggapan dari admin'}</div><a class="text-secondary text-sm font-semibold" href="detail-aspirasi.html?id=${encodeURIComponent(a.id)}">Lihat detail →</a>`;history.prepend(el);}); }
 // Admin list receives newly submitted aspirations
 const adminList=document.querySelector('section.space-y-3');
 if(adminList && location.pathname.endsWith('admin.html')){const saved=read();saved.forEach(a=>{const el=document.createElement('article');el.className='aspiration-card bg-surface-container-lowest border border-outline-variant/60 rounded-xl p-4 shadow-sm space-y-3';el.dataset.status=a.status;el.innerHTML=`<div class="flex items-center justify-between gap-2"><div class="flex gap-2"><span class="text-xs bg-surface-container px-2 py-1 rounded">#${esc(a.id)}</span><span class="text-xs text-secondary">${esc(a.category)}</span></div><span class="text-xs">${esc(statusLabel(a.status))}</span></div><div><h4 class="font-semibold">${esc(a.title)}</h4><p class="text-sm text-on-surface-variant">${esc(a.student)} • ${esc(a.date)}</p><p class="text-sm mt-2">${esc(a.description)}</p></div><button class="bg-secondary text-white px-4 py-2 rounded-xl text-sm" onclick="location.href='verifikasi.html?id=${encodeURIComponent(a.id)}'">Verifikasi &amp; Tindak Lanjut →</button>`;adminList.appendChild(el);});}
 // Load selected aspiration in verification page and persist status/response
 const statusSelect=document.getElementById('status-select');
 if(statusSelect){const id=getParam('id');const list=read();const selected=list.find(x=>x.id===id)||list[0];if(selected){window.currentAspirationId=selected.id;statusSelect.value=({menunggu:'Menunggu Verifikasi',diproses:'Sedang Diproses',selesai:'Selesai',ditolak:'Ditolak'}[selected.status]||selected.status);const unit=document.getElementById('unit-select');if(unit)unit.value=selected.unit||unit.value;const resp=document.getElementById('admin-response');if(resp)resp.value=selected.response||'';const badge=document.getElementById('current-status-badge');if(badge)badge.textContent=statusLabel(selected.status);}}
 const oldSubmit=window.submitAction;
 window.submitAction=function(type){const id=window.currentAspirationId;const list=read();const item=list.find(x=>x.id===id);if(item){const chosen=type==='tolak'?'Ditolak':(statusSelect?.value||'Sedang Diproses');item.status=({'Menunggu Verifikasi':'menunggu','Sedang Diproses':'diproses','Selesai':'selesai','Ditolak':'ditolak'}[chosen]||'diproses');item.unit=document.getElementById('unit-select')?.value||item.unit;item.response=document.getElementById('admin-response')?.value||'';write(list);alert('Perubahan tersimpan di prototype.');location.href='admin.html';return;}if(oldSubmit)oldSubmit(type);};
 // Update stats counters where present
 const stats=document.querySelectorAll('[data-stat]'); if(stats.length){const all=read();stats.forEach(el=>{const s=el.dataset.stat;el.textContent=s==='total'?all.length:all.filter(a=>a.status===s).length;});}
})();
