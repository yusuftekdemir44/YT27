let DB, state;
const money=n=>new Intl.NumberFormat('tr-TR',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(n||0);
async function init(){
 const r=await fetch('./database.json');
 if(!r.ok) throw new Error('Dosya bulunamadı: '+r.status);
 const txt=await r.text();
 try {
  DB=JSON.parse(txt);
 } catch(e) {
  throw new Error('JSON hatası: '+e.message+' | Gelen veri: '+txt.slice(0,100));
 }
 state=JSON.parse(localStorage.getItem('yt27save')||'null')||{week:1,clubs:DB.clubs.map(x=>({...x,won:0,drawn:0,lost:0})),players:DB.players.map(x=>({...x})),feed:['YT27 dünyası kuruldu.'],transfers:[]};
 renderAll();
}
function save(){localStorage.setItem('yt27save',JSON.stringify(state));}
function page(id){document.querySelectorAll('.page').forEach(x=>x.classList.toggle('active',x.id===id));document.querySelectorAll('nav button').forEach(x=>x.classList.toggle('active',x.dataset.page===id));if(id==='leagues')renderLeague();if(id==='clubs')renderClubs();if(id==='players')renderPlayers();if(id==='finance')renderFinance();}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>page(b.dataset.page));
document.querySelectorAll('[data-goto]').forEach(b=>b.onclick=()=>page(b.dataset.goto));
function renderAll(){document.getElementById('weekLabel').textContent=state.week+'. Hafta';document.getElementById('weekStat').textContent=state.week+' / 34';document.getElementById('clubCount').textContent=state.clubs.length;document.getElementById('playerCount').textContent=state.players.length;document.getElementById('feed').innerHTML=state.feed.slice(0,8).map(x=>'<p>'+esc(x)+'</p>').join('');renderLeague();renderClubs();renderPlayers();renderFinance();}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function renderLeague(){let l=document.getElementById('leagueSelect')?.value||'Süper Lig';let a=state.clubs.filter(c=>c.league===l).sort((x,y)=>y.points-x.points||(y.gf-y.ga)-(x.gf-x.ga));document.getElementById('tableBody').innerHTML=a.map((c,i)=>`<tr><td>${i+1}</td><td>${esc(c.name)}</td><td>${c.played}</td><td>${c.won||0}</td><td>${c.drawn||0}</td><td>${c.lost||0}</td><td>${c.gf}</td><td>${c.ga}</td><td>${c.gf-c.ga}</td><td><b>${c.points}</b></td></tr>`).join('');}
document.getElementById('leagueSelect').onchange=renderLeague;
function renderClubs(){let q=(document.getElementById('clubSearch')?.value||'').toLocaleLowerCase('tr');document.getElementById('clubGrid').innerHTML=state.clubs.filter(c=>c.name.toLocaleLowerCase('tr').includes(q)).map(c=>`<article class="club-card"><b>${esc(c.name)}</b><small>${c.league} · Bütçe ${money(c.budget)} · Borç ${money(c.debt)}</small><br><button class="wide" onclick="openFinance('${c.id}')">Finansını düzenle</button></article>`).join('');}
document.getElementById('clubSearch').oninput=renderClubs;
function renderPlayers(){let q=(document.getElementById('playerSearch')?.value||'').toLocaleLowerCase('tr');document.getElementById('playerBody').innerHTML=state.players.filter(p=>(p.name+' '+p.club).toLocaleLowerCase('tr').includes(q)).map(p=>`<tr><td>${esc(p.name)}</td><td>${esc(p.club)}</td><td>${p.pos}</td><td>${p.age}</td><td><b>${p.ovr}</b></td><td>${p.pot}</td><td>${money(p.value)}</td></tr>`).join('');}
document.getElementById('playerSearch').oninput=renderPlayers;
function renderFinance(){let s=document.getElementById('financeClub'),v=s.value;if(!s.options.length)s.innerHTML=state.clubs.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join('');let c=state.clubs.find(x=>x.id===s.value)||state.clubs[0];if(!c)return;document.getElementById('budgetView').textContent=money(c.budget);document.getElementById('debtView').textContent=money(c.debt);document.getElementById('budgetInput').value=c.budget;document.getElementById('debtInput').value=c.debt;}
document.getElementById('financeClub').onchange=renderFinance;
function openFinance(id){page('finance');document.getElementById('financeClub').value=id;renderFinance();}
document.getElementById('saveFinance').onclick=()=>{let c=state.clubs.find(x=>x.id===document.getElementById('financeClub').value);c.budget=+document.getElementById('budgetInput').value;c.debt=+document.getElementById('debtInput').value;state.feed.unshift(c.name+' finans bilgileri güncellendi.');save();renderAll();alert('Finans kaydedildi.');};
function nextWeek(){if(state.week>34){alert('Sezon tamamlandı.');return;}let leagues=['Süper Lig','1. Lig'];for(let l of leagues){let arr=state.clubs.filter(c=>c.league===l);let shuffled=[...arr].sort(()=>Math.random()-.5);for(let i=0;i<shuffled.length;i+=2){let a=shuffled[i],b=shuffled[i+1];if(!b)continue;let ga=Math.floor(Math.random()*4),gb=Math.floor(Math.random()*4);a.played++;b.played++;a.gf+=ga;a.ga+=gb;b.gf+=gb;b.ga+=ga;if(ga>gb){a.points+=3;a.won++;b.lost++;}else if(gb>ga){b.points+=3;b.won++;a.lost++;}else{a.points++;b.points++;a.drawn++;b.drawn++;}state.feed.unshift(`${a.name} ${ga}-${gb} ${b.name}`);}}state.week++;state.feed.unshift(state.week-1+'. hafta maçları simüle edildi.');save();renderAll();}
document.getElementById('nextWeek').onclick=nextWeek;
document.getElementById('aiTransfers').onclick=()=>{let moved=0;for(let p of state.players){if(Math.random()<.08){let options=state.clubs.filter(c=>c.name!==p.club&&c.budget>p.value*.8);if(options.length){let c=options[Math.floor(Math.random()*options.length)];let fee=Math.round(p.value*(.85+Math.random()*.4));if(c.budget>=fee){c.budget-=fee;let old=state.clubs.find(x=>x.name===p.club);if(old)old.budget+=fee;p.club=c.name;state.transfers.unshift(`${p.name}: ${old?.name||'Serbest'} → ${c.name} (${money(fee)})`);moved++;}}}}document.getElementById('transferFeed').innerHTML=state.transfers.length?state.transfers.slice(0,30).map(x=>'<p>'+esc(x)+'</p>').join(''):'Bu tur transfer gerçekleşmedi.';state.feed.unshift('Yapay zekâ transfer turu tamamlandı: '+moved+' transfer.');save();renderAll();};
document.getElementById('saveGame').onclick=()=>{save();alert('Oyun bu cihaza kaydedildi.');};
document.getElementById('exportSave').onclick=()=>{let blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='YT27-kayit.json';a.click();URL.revokeObjectURL(a.href);};
document.getElementById('importSave').onchange=async e=>{let f=e.target.files[0];if(!f)return;try{state=JSON.parse(await f.text());save();renderAll();alert('Kayıt içe aktarıldı.');}catch{alert('Geçersiz kayıt dosyası.');}};
document.getElementById('resetGame').onclick=()=>{if(confirm('Bütün ilerleme silinsin mi?')){localStorage.removeItem('yt27save');location.reload();}};
init().catch(e=>{
  document.body.innerHTML='<p style="padding:30px">HATA: '+e.message+'</p>';
  console.error(e);
});
