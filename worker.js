const HTML = `<!doctype html>
<html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#08111f"><title>Football Data Center</title><style>
:root{--bg:#f4f7fb;--panel:#ffffff;--panel2:#edf3fa;--line:#e2eaf4;--text:#17283d;--muted:#78899e;--green:#246fbd;--blue:#2878cf;--red:#d95c68}*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font:15px system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:-.01em}header{padding:17px 16px 13px;position:sticky;top:0;background:#ffffffef;backdrop-filter:blur(16px);z-index:5;border-bottom:1px solid var(--line)}.brand{display:flex;align-items:center;gap:10px}.ball{width:38px;height:38px;border-radius:13px;background:#e8f1fc;color:#256fba;display:grid;place-items:center;font-size:21px}.brand h1{font-size:18px;margin:0}.brand small{display:block;color:var(--muted);font-size:11px;margin-top:2px}.status{margin-left:auto;font-size:11px;color:var(--green)}main{max-width:850px;margin:auto;padding:16px 14px 100px}.tabs{display:flex;align-items:center;gap:7px;overflow:visible;padding:3px 0 14px;flex-wrap:nowrap}.tabs button{white-space:nowrap;border:1px solid transparent;background:transparent;color:var(--muted);border-radius:10px;padding:10px 11px;font-weight:650;font-size:13px}.tabs button.active{background:#e8f1fc;border-color:#d5e5f8;color:#1e5f9e}.tabs select{min-width:0;max-width:145px;flex:1;white-space:nowrap;border:1px solid var(--line);background:#fff;color:var(--text);border-radius:10px;padding:10px 9px;font:650 13px system-ui,-apple-system,sans-serif}.tools{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0 15px}.tools input,.tools select,.tools button,.field{min-width:0;border:1px solid var(--line);border-radius:11px;padding:11px;background:var(--panel);color:var(--text);font:inherit}.tools input{flex:1}.tools button,.primary{background:#256fba;border-color:#256fba;color:white;font-weight:700}.section-head{display:flex;align-items:end;justify-content:space-between;margin:8px 0 12px}.section-head h2{margin:0;font-size:20px}.muted{color:var(--muted);font-size:12px}.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.card{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:15px;margin-bottom:10px;box-shadow:0 2px 10px #17252208}.metric{font-size:25px;font-weight:800;margin-top:7px}.match{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px;text-align:center}.team{font-weight:700}.score{font-size:22px;font-weight:850}.league{font-size:11px;color:var(--muted);margin-bottom:10px}.pill{display:inline-block;border:1px solid var(--line);padding:4px 8px;border-radius:99px;font-size:11px;color:var(--muted)}.live{color:#ff8b8b;border-color:#793e4b}.tablewrap{overflow:auto}.table{width:100%;border-collapse:collapse;white-space:nowrap;font-size:13px}.table th,.table td{padding:10px 8px;border-bottom:1px solid var(--line);text-align:right}.table th:first-child,.table td:first-child{text-align:left}.table th{color:var(--muted);font-weight:600}.rowtitle{font-weight:700}.empty,.error{padding:22px;text-align:center;color:var(--muted);background:var(--panel);border:1px dashed var(--line);border-radius:14px}.error{color:#ffaaaa;border-color:#7c3c49}.news a{color:var(--text);text-decoration:none;font-weight:700}.news a:active{color:var(--green)}.news p{color:var(--muted);font-size:12px;margin:7px 0 0}.actions{display:flex;gap:8px;flex-wrap:wrap}.actions button{background:var(--panel2);border:1px solid var(--line);color:var(--text);border-radius:10px;padding:9px 11px}.foot{text-align:center;color:var(--muted);font-size:11px;padding:20px}.spinner{color:var(--blue);padding:15px;text-align:center}.hide{display:none}@media(max-width:520px){.grid{grid-template-columns:1fr 1fr}.card{padding:12px}.brand h1{font-size:16px}}
</style></head><body><header><div class="brand"><div class="ball">⚽</div><div><h1>Football Data Center</h1><small>ศูนย์รวมข้อมูลฟุตบอลทั่วโลก</small></div><div class="status" id="apiStatus">● พร้อมเชื่อมต่อ</div></div></header><main><nav class="tabs" id="tabs"><button class="active" data-tab="live">🔴 สกอร์สด</button><button data-tab="fixtures">📅 โปรแกรม</button><button data-tab="analysis">🧠 วิเคราะห์</button><select id="moreTabs" aria-label="เมนูเพิ่มเติม"><option value="more">☰ เมนูเพิ่มเติม</option><option value="standings">🏆 ตารางคะแนน</option><option value="teams">🛡️ ทีม</option><option value="players">👤 นักเตะ</option><option value="lineups">📋 ไลน์อัพ</option><option value="news">📰 ข่าวฟุตบอล</option></select></nav><div id="controls"></div><div class="section-head"><div><h2 id="heading">สกอร์สด</h2><div class="muted" id="subheading">ข้อมูลจากผู้ให้บริการฟุตบอล</div></div><span class="pill" id="updated">ยังไม่โหลด</span></div><div id="content"><div class="empty">เลือกเมนูเพื่อโหลดข้อมูลฟุตบอล</div></div><div class="foot">ข้อมูลอาจมีความล่าช้าหรือไม่มีให้บริการในบางลีก ขึ้นกับ API และแพ็กเกจที่ใช้งาน</div></main><script>
const $=s=>document.querySelector(s);let tab='live',lastData=null;const titles={live:'สกอร์สด',fixtures:'โปรแกรมแข่งขัน',standings:'ตารางคะแนน',teams:'ค้นหาทีม',players:'ค้นหานักเตะ',lineups:'รายชื่อตัวจริง',news:'ข่าวฟุตบอล',analysis:'วิเคราะห์ความเป็นไปได้'};
function controls(){let html='';if(['live','fixtures'].includes(tab))html='<div class="tools"><input id="date" type="date"><select id="leagueGroup"><option value="all">ทุกหมวดลีก</option><option value="1">1 · ลีกใหญ่</option><option value="2">2 · ลีกรอง (2–3)</option><option value="3">3 · เอเชีย</option><option value="4">4 · ไทย</option><option value="5">5 · หญิง / เยาวชน</option></select><button id="load">โหลดข้อมูล</button></div>';if(tab==='standings')html='<div class="tools"><input id="league" type="number" placeholder="รหัสลีก เช่น 39 = Premier League" value="39"><input id="season" type="number" value="2026" placeholder="ฤดูกาล"><button id="load">แสดงตาราง</button></div>';if(tab==='teams')html='<div class="tools"><input id="teamSearch" placeholder="ชื่อทีม เช่น Arsenal"><button id="load">ค้นหาทีม</button></div>';if(tab==='players')html='<div class="tools"><input id="teamId" type="number" placeholder="รหัสทีม (Team ID)"><input id="season" type="number" value="2026"><button id="load">ดูนักเตะ</button></div>';if(tab==='lineups')html='<div class="tools"><input id="fixtureId" type="number" placeholder="รหัสการแข่งขัน (Fixture ID)"><button id="load">ดูรายชื่อ</button></div>';if(tab==='news')html='<div class="tools"><button id="load">รีเฟรชข่าว</button></div>';if(tab==='analysis')html='<div class="tools"><input id="analysisFixture" type="number" placeholder="Fixture ID เช่น 123456"><button id="load">วิเคราะห์การแข่งขัน</button></div>';$('#controls').innerHTML=html;let d=$('#date');if(d)d.value=new Date().toLocaleDateString('en-CA');$('#load')?.addEventListener('click',load);}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}function val(o,...keys){for(const k of keys){if(o&&o[k]!=null)return o[k]}return '—'}
async function api(path){$('#content').innerHTML='<div class="spinner">กำลังโหลดข้อมูล…</div>';try{let r=await fetch('/api/'+path);let j=await r.json();if(!r.ok)throw Error(j.message||j.error||'API error');$('#apiStatus').textContent='● เชื่อมต่อแล้ว';$('#updated').textContent='อัปเดต '+new Date().toLocaleTimeString('th-TH',{hour:'2-digit',minute:'2-digit'});return path.startsWith('analysis?')?(j.response||j):j.response||j.data||[]}catch(e){$('#apiStatus').textContent='● ตรวจสอบการตั้งค่า';$('#content').innerHTML='<div class="error">'+esc(e.message)+'</div>';return null}}
function leagueGroup(l){const n=String(l?.name||'').toLowerCase(),country=String(l?.country||'').toLowerCase();if(/women|feminine|feminin|ladies|u21|u20|u19|u18|u17|youth|junior|academy|reserves|reserve/.test(n))return 5;if(country==='thailand')return 4;const asia=['japan','south korea','korea republic','china','saudi arabia','australia','india','vietnam','indonesia','malaysia','thailand','qatar','united arab emirates','uae','iran','iraq','uzbekistan','singapore','philippines','hong kong'];if(asia.includes(country))return 3;if(/championship|league one|league two|serie b|serie c|2\\. bundesliga|3\\. liga|segunda|segunda division|segunda división|ligue 2|ligue 3|eerste divisie|division 2|division 3|national league/.test(n))return 2;if(/premier league|la liga|serie a|bundesliga|ligue 1|eredivisie|primeira liga|mls|major league soccer|liga mx|brasileirao|brasileirão|super lig|superliga|pro league|j1 league|j\\.league|k league 1|a-league/.test(n))return 1;return 0}
function matches(data){if(!data?.length)return '<div class="empty">ไม่มีการแข่งขันในช่วงเวลานี้</div>';const selected=$('#leagueGroup')?.value||'all';data=[...data].filter(x=>selected==='all'||String(leagueGroup(x.league))===selected).sort((a,b)=>{const ga=leagueGroup(a.league)||99,gb=leagueGroup(b.league)||99;return ga-gb});if(!data.length)return '<div class="empty">ไม่มีการแข่งขันในหมวดลีกที่เลือก (ระบบจัดหมวดจากชื่อรายการและประเทศ)</div>';return data.map(x=>{let f=x.fixture||{},t=x.teams||{},g=x.goals||{},live=['1H','2H','HT','ET','P','LIVE'].includes(f.status?.short);return \`<div class="card"><div class="league">\${esc(x.league?.name||'การแข่งขัน')} · \${esc(x.league?.country||'')} <span class="pill \${live?'live':''}">\${esc(f.status?.long||'')}</span></div><div class="match"><div class="team">\${esc(t.home?.name)}</div><div class="score">\${g.home??'-'} : \${g.away??'-'}</div><div class="team">\${esc(t.away?.name)}</div></div><div class="muted" style="text-align:center;margin-top:9px">\${f.date?new Date(f.date).toLocaleString('th-TH'):''} · ID \${f.id||''}</div></div>\`}).join('')}
function table(data){let rows=[];(data||[]).forEach(group=>(group.league?.standings||[]).forEach(arr=>arr.forEach(x=>rows.push(x))));if(!rows.length)return '<div class="empty">ไม่มีตารางคะแนนให้แสดง</div>';return \`<div class="card tablewrap"><table class="table"><thead><tr><th># ทีม</th><th>แข่ง</th><th>ชนะ</th><th>เสมอ</th><th>แพ้</th><th>ได้:เสีย</th><th>แต้ม</th></tr></thead><tbody>\${rows.map(x=>\`<tr><td>\${x.rank}. \${esc(x.team?.name)}</td><td>\${x.all?.played??0}</td><td>\${x.all?.win??0}</td><td>\${x.all?.draw??0}</td><td>\${x.all?.lose??0}</td><td>\${x.all?.goals?.for??0}:\${x.all?.goals?.against??0}</td><td><b>\${x.points??0}</b></td></tr>\`).join('')}</tbody></table></div>\`}
function teams(data){if(!data?.length)return '<div class="empty">ไม่พบทีม</div>';return data.map(x=>{let t=x.team||{};return \`<div class="card"><div class="rowtitle">\${esc(t.name)}</div><div class="muted">\${esc(t.country)} · \${esc(t.founded||'')} · \${esc(t.venue?.name||'')}</div><div class="muted">Team ID: \${t.id||'—'}</div></div>\`}).join('')}
function players(data){if(!data?.length)return '<div class="empty">ไม่มีข้อมูลนักเตะ</div>';return data.map(x=>{let p=x.player||{};return \`<div class="card"><div class="rowtitle">\${esc(p.name)}</div><div class="muted">\${esc(p.nationality)} · \${esc(p.age)} ปี · \${esc(p.height)} · ID \${p.id}</div>\${(x.statistics||[]).map(s=>\`<div class="muted">\${esc(s.team?.name)} | ลงเล่น \${s.games?.appearences??0} | ประตู \${s.goals?.total??0} | แอสซิสต์ \${s.goals?.assists??0} | ใบเหลือง \${s.cards?.yellow??0}</div>\`).join('')}</div>\`}).join('')}
function lineups(data){if(!data?.length)return '<div class="empty">ไม่พบรายชื่อ อาจยังไม่ประกาศหรือไม่มีข้อมูลในแพ็กเกจ</div>';return data.map(x=>\`<div class="card"><div class="rowtitle">\${esc(x.team?.name)} <span class="pill">\${esc(x.formation||'')}</span></div><div class="muted">ผู้จัดการทีม: \${esc(x.coach?.name||'—')}</div><div class="rowtitle" style="margin-top:10px">ตัวจริง</div>\${(x.startXI||[]).map(p=>\`<div class="muted">\${p.player?.number??''} · \${esc(p.player?.name)} (\${esc(p.player?.pos)})</div>\`).join('')}<div class="rowtitle" style="margin-top:10px">ตัวสำรอง</div>\${(x.substitutes||[]).map(p=>\`<div class="muted">\${p.player?.number??''} · \${esc(p.player?.name)}</div>\`).join('')}</div>\`).join('')}
function analysisView(d){
if(d.error)return '<div class="error">'+esc(d.error)+'</div>';
const p=d.probabilities||{},f=d.form||{};const pct=x=>(Number(x||0)*100).toFixed(1)+'%';const n=x=>Number(x||0).toFixed(2);
const row=(label,a,b)=>'<tr><td>'+label+'</td><td>'+n(a)+'</td><td>'+n(b)+'</td></tr>';
return '<div class="card"><div class="league">โมเดลสถิติ · Fixture #'+esc(d.fixture_id)+'</div><div class="match"><div class="team">'+esc(d.home?.name)+'</div><div class="score">VS</div><div class="team">'+esc(d.away?.name)+'</div></div><div class="grid" style="margin-top:14px"><div><div class="muted">เจ้าบ้านชนะ</div><div class="metric">'+pct(p.home)+'</div></div><div><div class="muted">เสมอ</div><div class="metric">'+pct(p.draw)+'</div></div><div><div class="muted">ทีมเยือนชนะ</div><div class="metric">'+pct(p.away)+'</div></div><div><div class="muted">สกอร์เด่น</div><div class="metric">'+esc(d.top_score||'—')+'</div></div></div></div>'
+'<div class="card"><div class="rowtitle">ประตูคาดการณ์</div><div class="metric">'+n(d.expected_goals?.home)+' : '+n(d.expected_goals?.away)+'</div><div class="muted">ค่าเฉลี่ยประตูที่โมเดลคาดการณ์ ไม่ใช่สกอร์ยืนยัน</div></div>'
+'<div class="card"><div class="rowtitle">แนวโน้มประตูจากแบบจำลอง</div><div class="grid" style="margin-top:10px"><div><div class="muted">ทั้งสองทีมยิงได้</div><div class="metric">'+pct(p.btts)+'</div></div><div><div class="muted">รวม 2 ประตูขึ้นไป</div><div class="metric">'+pct(p.over_1_5)+'</div></div><div><div class="muted">รวม 3 ประตูขึ้นไป</div><div class="metric">'+pct(p.over_2_5)+'</div></div><div><div class="muted">รวม 4 ประตูขึ้นไป</div><div class="metric">'+pct(p.over_3_5)+'</div></div></div></div>'
+'<div class="card"><div class="rowtitle">เปรียบเทียบฟอร์มเฉลี่ย (ประตู/นัด)</div><div class="tablewrap"><table class="table"><thead><tr><th>สถิติ</th><th>เจ้าบ้าน</th><th>ทีมเยือน</th></tr></thead><tbody>'+row('ยิงได้ · 10 นัด',f.home?.scored,f.away?.scored)+row('เสีย · 10 นัด',f.home?.conceded,f.away?.conceded)+row('ยิงได้ · 5 นัดหลัง',f.home?.last5_scored,f.away?.last5_scored)+row('เสีย · 5 นัดหลัง',f.home?.last5_conceded,f.away?.last5_conceded)+row('ยิงในบ้าน / นอกบ้าน',f.home?.home_scored,f.away?.away_scored)+row('เสียในบ้าน / นอกบ้าน',f.home?.home_conceded,f.away?.away_conceded)+'</tbody></table></div><div class="muted" style="margin-top:8px">จำนวนตัวอย่าง: เจ้าบ้าน '+esc(d.sample?.home||0)+' นัด · ทีมเยือน '+esc(d.sample?.away||0)+' นัด · เล่นในบ้าน '+esc(f.home?.home_matches||0)+' นัด · เล่นนอกบ้าน '+esc(f.away?.away_matches||0)+' นัด</div></div>'
+'<div class="card"><div class="rowtitle">จำลองการแข่งขัน Monte Carlo · '+esc(d.simulation?.iterations||10000)+' ครั้ง</div><div class="muted" style="margin:5px 0 10px">สัดส่วนจากการสุ่มผลด้วยค่า Expected Goals ชุดเดียวกับโมเดลหลัก</div><div class="grid"><div><div class="muted">เจ้าบ้านชนะ</div><div class="metric">'+pct(d.simulation?.probabilities?.home)+'</div></div><div><div class="muted">เสมอ</div><div class="metric">'+pct(d.simulation?.probabilities?.draw)+'</div></div><div><div class="muted">ทีมเยือนชนะ</div><div class="metric">'+pct(d.simulation?.probabilities?.away)+'</div></div><div><div class="muted">ทั้งสองทีมยิง</div><div class="metric">'+pct(d.simulation?.probabilities?.btts)+'</div></div></div><div class="rowtitle" style="margin-top:12px">5 สกอร์ที่สุ่มพบมากที่สุด</div><div class="tablewrap"><table class="table"><thead><tr><th>สกอร์</th><th>จำนวนครั้ง</th><th>สัดส่วน</th></tr></thead><tbody>'+(d.simulation?.top_scores||[]).map(x=>'<tr><td>'+esc(x.score)+'</td><td>'+esc(x.count)+'</td><td>'+pct(x.probability)+'</td></tr>').join('')+'</tbody></table></div><div class="muted" style="margin-top:8px">ผลจำลองอาจต่างกันเล็กน้อยในแต่ละครั้ง เพราะเป็นการสุ่ม ไม่ได้เพิ่มความแม่นยำของข้อมูลต้นทาง</div></div><div class="card"><b>คุณภาพข้อมูล: '+esc(d.quality?.label||'จำกัด')+'</b><div class="muted">'+esc(d.quality?.note||'ข้อมูลย้อนหลังมีข้อจำกัด')+'</div></div><div class="muted">ความน่าจะเป็นเป็นค่าประมาณจาก Poisson และฟอร์มย้อนหลัง ไม่ใช่การรับประกันผลการแข่งขัน</div>';
}
function news(data){if(!data?.length)return '<div class="empty">ยังไม่มีข่าวจาก RSS</div>';return data.map(x=>\`<div class="card news"><a href="\${esc(x.link)}" target="_blank" rel="noopener">\${esc(x.title)}</a><p>\${esc(x.source||'Football news')} · \${esc(x.date||'')}</p></div>\`).join('')}
async function load(){let data;if(tab==='live'){data=await api('fixtures?live=all');if(data)$('#content').innerHTML=matches(data)}else if(tab==='fixtures'){let d=$('#date').value;data=await api('fixtures?date='+encodeURIComponent(d));if(data)$('#content').innerHTML=matches(data)}else if(tab==='standings'){data=await api('standings?league='+$('#league').value+'&season='+$('#season').value);if(data)$('#content').innerHTML=table(data)}else if(tab==='teams'){data=await api('teams?search='+encodeURIComponent($('#teamSearch').value));if(data)$('#content').innerHTML=teams(data)}else if(tab==='players'){data=await api('players?team='+$('#teamId').value+'&season='+$('#season').value);if(data)$('#content').innerHTML=players(data)}else if(tab==='lineups'){data=await api('fixtures/lineups?fixture='+$('#fixtureId').value);if(data)$('#content').innerHTML=lineups(data)}else if(tab==='news'){data=await api('news');if(data)$('#content').innerHTML=news(data)}else if(tab==='analysis'){const id=$('#analysisFixture').value;if(!id){$('#content').innerHTML='<div class="empty">กรอก Fixture ID ก่อนเริ่มวิเคราะห์</div>';return}data=await api('analysis?fixture='+encodeURIComponent(id));if(data)$('#content').innerHTML=analysisView(data)}}
function switchTab(next,b){tab=next;document.querySelectorAll('.tabs button[data-tab]').forEach(x=>x.classList.toggle('active',x===b));const more=$('#moreTabs');if(more)more.value=['standings','teams','players','lineups','news'].includes(tab)?tab:'more';$('#heading').textContent=titles[tab];$('#subheading').textContent=tab==='news'?'ข่าวจาก RSS feeds':'ข้อมูลจากผู้ให้บริการฟุตบอล';controls();if(tab==='live'||tab==='news')load();else $('#content').innerHTML='<div class="empty">กรอกข้อมูลด้านบนแล้วกดปุ่มโหลดข้อมูล</div>'}$('#tabs').addEventListener('click',e=>{let b=e.target.closest('button[data-tab]');if(b)switchTab(b.dataset.tab,b)});$('#moreTabs').addEventListener('change',e=>{if(e.target.value!=='more')switchTab(e.target.value,null)});controls();load();
</script></body></html>`;

const ALLOWED = new Set(['fixtures','standings','teams','players','fixtures/lineups']);
function json(data,status=200,headers={}){return new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','access-control-allow-origin':'*',...headers}})}
export default {
 async fetch(request,env,ctx){const url=new URL(request.url);if(request.method==='OPTIONS')return new Response(null,{headers:{'access-control-allow-origin':'*','access-control-allow-methods':'GET,OPTIONS','access-control-allow-headers':'content-type'}});if(url.pathname==='/'||url.pathname==='/index.html')return new Response(HTML,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300'}});if(!url.pathname.startsWith('/api/'))return new Response('Not found',{status:404});const endpoint=url.pathname.slice(5);if(endpoint==='news')return await getNews();if(endpoint==='status')return await getApiStatus(env);if(endpoint==='analysis'){if(!env.API_FOOTBALL_KEY)return json({error:'ยังไม่ได้ตั้งค่า API_FOOTBALL_KEY'},503);const id=paramsId(url);if(!id)return json({error:'กรุณาระบุ Fixture ID'},400);return await getAnalysis(id,env,ctx)}if(!ALLOWED.has(endpoint))return json({error:'Endpoint not allowed'},404);if(!env.API_FOOTBALL_KEY)return json({error:'ยังไม่ได้ตั้งค่า API_FOOTBALL_KEY ใน Cloudflare Worker Secrets'},503);const params=new URLSearchParams(url.search);const cacheKey=new Request('https://cache.local/'+endpoint+'?'+params.toString());const staleKey=new Request('https://cache.local/stale/'+endpoint+'?'+params.toString());const cache=caches.default;let cached=await cache.match(cacheKey);if(cached)return cached;const stale=await cache.match(staleKey);const upstream='https://v3.football.api-sports.io/'+endpoint+'?'+params.toString();try{const r=await fetch(upstream,{headers:{'x-apisports-key':env.API_FOOTBALL_KEY}});const body=await r.text();let parsed;try{parsed=JSON.parse(body)}catch{return stale?new Response(stale.body,{status:200,headers:{'content-type':'application/json; charset=utf-8','x-data-source':'stale-cache','cache-control':'no-store'}}):json({error:'Invalid response from football API'},502)}if(!r.ok||parsed.errors&&Object.keys(parsed.errors).length){if(stale)return new Response(stale.body,{status:200,headers:{'content-type':'application/json; charset=utf-8','x-data-source':'stale-cache','cache-control':'no-store'}});return json({error:'Football API error',message:parsed.errors||parsed.message||r.statusText},r.status||502)}const ttl=endpoint==='fixtures'?(params.has('live')?60:600):endpoint==='standings'?3600:1800;const response=json(parsed,200,{'cache-control':'public, max-age='+ttl});ctx.waitUntil(cache.put(cacheKey,response.clone()));ctx.waitUntil(cache.put(staleKey,json(parsed,200,{'cache-control':'public, max-age=86400'})));return response}catch(e){if(stale)return new Response(stale.body,{status:200,headers:{'content-type':'application/json; charset=utf-8','x-data-source':'stale-cache','cache-control':'no-store'}});return json({error:'เชื่อมต่อ API ไม่สำเร็จ',message:String(e)},502)}
 }
};
function paramsId(url){return url.searchParams.get('fixture')||''}
async function getAnalysis(id,env,ctx){
 const cache=caches.default;
 const key=new Request('https://cache.local/analysis-v2?fixture='+encodeURIComponent(id));
 const hit=await cache.match(key);
 if(hit)return hit;
 // Global short cooldown after a provider rate-limit response, avoiding repeated retries.
 const cooldownKey=new Request('https://cache.local/provider-rate-limit-cooldown');
 const cooldown=await cache.match(cooldownKey);
 if(cooldown)return json({error:'API-Football จำกัดจำนวนคำขอต่อนาที ระบบพักการเรียกข้อมูลชั่วคราว กรุณารอประมาณ 60 วินาทีก่อนลองใหม่',retry_after_seconds:60},429,{'retry-after':'60'});
 const headers={'x-apisports-key':env.API_FOOTBALL_KEY};
 async function api(path,ttl){
  const cacheKey=new Request('https://cache.local/apidata/'+path);
  const staleKey=new Request('https://cache.local/apidata-stale/'+path);
  const cached=await cache.match(cacheKey);
  if(cached){const j=await cached.json();return j.response||[]}
  const stale=await cache.match(staleKey);
  // Re-check before every upstream call and persist cooldown synchronously.
  const activeCooldown=await cache.match(cooldownKey);
  if(activeCooldown)throw Error('COOLDOWN_ACTIVE');
  const r=await fetch('https://v3.football.api-sports.io/'+path,{headers});
  const j=await r.json();
  if(!r.ok||(j.errors&&Object.keys(j.errors).length)){
   const rateLimited=!!(j.errors?.rateLimit||j.errors?.rate_limit||/too many requests|rate.?limit/i.test(JSON.stringify(j.errors||j.message||'')));
   if(rateLimited){
    const cooldownResponse=json({cooldown:true},200,{'cache-control':'public, max-age=60'});
    await cache.put(cooldownKey,cooldownResponse);
    throw Error('RATE_LIMITED');
   }
   if(stale){const old=await stale.json();return old.response||[]}
   const detail=j.errors||j.message||r.status;
   const limits={
    minute_limit:r.headers.get('X-RateLimit-Limit'),
    minute_remaining:r.headers.get('X-RateLimit-Remaining'),
    day_limit:r.headers.get('x-ratelimit-requests-limit'),
    day_remaining:r.headers.get('x-ratelimit-requests-remaining')
   };
   throw Error(JSON.stringify({detail,limits,http_status:r.status}));
  }
  const stored=json(j,200,{'cache-control':'public, max-age='+ttl});
  ctx.waitUntil(cache.put(cacheKey,stored));
  ctx.waitUntil(cache.put(staleKey,json(j,200,{'cache-control':'public, max-age=86400'})));
  return j.response||[];
 }
 try{
  // Fixture details are stable; recent team form is refreshed periodically.
  const found=await api('fixtures?id='+encodeURIComponent(id),86400);
  if(!found.length)return json({error:'ไม่พบ Fixture ID นี้'},404);
  const fx=found[0],h=fx.teams?.home,a=fx.teams?.away,season=fx.league?.season;
  if(!h?.id||!a?.id||!season)return json({error:'ข้อมูลทีม/ฤดูกาลไม่ครบ'},422);
  // Fetch sequentially to avoid a burst against the Free plan's per-minute limit.
  const hr=await api('fixtures?team='+h.id+'&last=10&season='+season+'&status=FT',21600);
  const ar=await api('fixtures?team='+a.id+'&last=10&season='+season+'&status=FT',21600);
  function avg(items,teamId){
   if(!items.length)return {n:0,gf:0,ga:0};
   let gf=0,ga=0;
   for(const x of items){const home=x.teams?.home?.id===teamId;gf+=home?x.goals.home:x.goals.away;ga+=home?x.goals.away:x.goals.home}
   return {n:items.length,gf:gf/items.length,ga:ga/items.length};
  }
  function stats(rows,teamId){
   const done=rows.filter(x=>x.fixture?.status?.short==='FT'&&x.goals?.home!=null&&x.goals?.away!=null).sort((a,b)=>new Date(b.fixture.date)-new Date(a.fixture.date));
   const home=done.filter(x=>x.teams?.home?.id===teamId),away=done.filter(x=>x.teams?.away?.id===teamId);
   const overall=avg(done,teamId),recent=avg(done.slice(0,5),teamId);
   return {n:done.length,gf:overall.gf,ga:overall.ga,recent,home:avg(home,teamId),away:avg(away,teamId)};
  }
  const hs=stats(hr,h.id),as=stats(ar,a.id);
  if(hs.n<3||as.n<3)return json({error:'ข้อมูลย้อนหลังไม่เพียงพอ ต้องมีอย่างน้อย 3 นัดต่อทีม',sample:{home:hs.n,away:as.n}},422);
  const blend=(overall,recent,venue)=>overall*.45+recent*.25+(venue.n>=2?venue.gf:overall)*.30;
  const blendAgainst=(overall,recent,venue)=>overall*.45+recent*.25+(venue.n>=2?venue.ga:overall)*.30;
  const homeAttack=blend(hs.gf,hs.recent.gf,hs.home),homeDefence=blendAgainst(hs.ga,hs.recent.ga,hs.home);
  const awayAttack=blend(as.gf,as.recent.gf,as.away),awayDefence=blendAgainst(as.ga,as.recent.ga,as.away);
  const lh=Math.max(.15,(homeAttack+awayDefence)/2),la=Math.max(.15,(awayAttack+homeDefence)/2);
  const fact=n=>{let v=1;for(let i=2;i<=n;i++)v*=i;return v};
  const pois=(k,l)=>Math.exp(-l)*Math.pow(l,k)/fact(k);
  let ph=0,pd=0,pa=0,btts=0,over15=0,over25=0,over35=0,best={p:-1,s:'0-0'};
  for(let x=0;x<=10;x++)for(let y=0;y<=10;y++){
   const p=pois(x,lh)*pois(y,la),total=x+y;
   if(x>y)ph+=p;else if(x===y)pd+=p;else pa+=p;
   if(x>0&&y>0)btts+=p;if(total>=2)over15+=p;if(total>=3)over25+=p;if(total>=4)over35+=p;
   if(p>best.p)best={p,s:x+'-'+y};
  }
  const sum=ph+pd+pa;
  // Monte Carlo sampling uses the same Poisson goal rates; no extra API calls.
  const iterations=10000, scoreCounts=new Map();
  let simHome=0,simDraw=0,simAway=0,simBtts=0,simOver15=0,simOver25=0,simOver35=0;
  function samplePoisson(lambda){const limit=Math.exp(-lambda);let k=0,product=1;do{k++;product*=Math.random()}while(product>limit);return k-1;}
  for(let i=0;i<iterations;i++){
   const gh=samplePoisson(lh),ga=samplePoisson(la),total=gh+ga,key=gh+'-'+ga;
   scoreCounts.set(key,(scoreCounts.get(key)||0)+1);
   if(gh>ga)simHome++;else if(gh===ga)simDraw++;else simAway++;
   if(gh>0&&ga>0)simBtts++;if(total>=2)simOver15++;if(total>=3)simOver25++;if(total>=4)simOver35++;
  }
  const topScores=[...scoreCounts.entries()].sort((a,b)=>b[1]-a[1]).slice(0,5).map(([score,count])=>({score,count,probability:count/iterations}));
  const simulation={iterations,probabilities:{home:simHome/iterations,draw:simDraw/iterations,away:simAway/iterations,btts:simBtts/iterations,over_1_5:simOver15/iterations,over_2_5:simOver25/iterations,over_3_5:simOver35/iterations},top_scores:topScores};
  const out={fixture_id:id,home:{name:h.name},away:{name:a.name},probabilities:{home:ph/sum,draw:pd/sum,away:pa/sum,btts,over_1_5:over15,over_2_5:over25,over_3_5:over35},simulation,expected_goals:{home:lh,away:la},top_score:best.s,sample:{home:hs.n,away:as.n},form:{home:{scored:hs.gf,conceded:hs.ga,last5_scored:hs.recent.gf,last5_conceded:hs.recent.ga,home_scored:hs.home.gf,home_conceded:hs.home.ga,home_matches:hs.home.n},away:{scored:as.gf,conceded:as.ga,last5_scored:as.recent.gf,last5_conceded:as.recent.ga,away_scored:as.away.gf,away_conceded:as.away.ga,away_matches:as.away.n}},quality:{label:hs.n>=8&&as.n>=8&&hs.home.n>=2&&as.away.n>=2?'ปานกลาง':'จำกัด',note:'ผสมค่าเฉลี่ย 10 นัดล่าสุด ฟอร์ม 5 นัดหลัง และสถิติเล่นในบ้าน/นอกบ้าน หากข้อมูลสนามเหย้าหรือเยือนน้อยจะใช้ค่าเฉลี่ยรวมแทน โมเดลยังไม่ปรับความแข็งแกร่งคู่แข่ง ตัวเจ็บ หรือผู้เล่นตัวจริง'}};
  const response=json(out,200,{'cache-control':'public, max-age=3600'});
  ctx.waitUntil(cache.put(key,response.clone()));
  return response;
 }catch(e){
  const message=String(e.message||e);
  if(message==='COOLDOWN_ACTIVE')return json({error:'API-Football อยู่ในช่วงพักหลังจากชน Rate Limit กรุณารอประมาณ 60 วินาทีก่อนลองใหม่',retry_after_seconds:60},429,{'retry-after':'60'});
  if(message==='RATE_LIMITED')return json({error:'API-Football เกินจำนวนคำขอต่อนาที ระบบพักการเรียก API อัตโนมัติ 60 วินาที กรุณารอสักครู่ก่อนลองใหม่',retry_after_seconds:60},429,{'retry-after':'60'});
  const rateLimited=/rateLimit|Too many requests|requests per minute/i.test(message);
  return json({error:(rateLimited?'API-Football ยังปฏิเสธคำขอเนื่องจาก Rate Limit: ':'วิเคราะห์ไม่สำเร็จ: ')+message},rateLimited?429:502);
 }
}
async function getNews(){const feeds=['https://feeds.bbci.co.uk/sport/football/rss.xml','https://www.theguardian.com/football/rss'];let all=[];for(const feed of feeds){try{const r=await fetch(feed,{headers:{'user-agent':'FootballDataCenter/1.0'}});const xml=await r.text();const items=[...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)].slice(0,12);for(const m of items){const part=m[1];const pick=(tag)=>{const hit=part.match(new RegExp('<'+tag+'[^>]*>([\\s\\S]*?)<\\/'+tag+'>','i'));return hit?hit[1].replace(/<!\[CDATA\[|\]\]>/g,'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/<[^>]+>/g,'').trim():''};const link=pick('link');all.push({title:pick('title'),link,source:new URL(feed).hostname,date:pick('pubDate')})}}catch{}}all.sort((a,b)=>new Date(b.date)-new Date(a.date));return json({response:all.slice(0,25)},200)}

async function getApiStatus(env){
 if(!env.API_FOOTBALL_KEY)return json({error:'ยังไม่ได้ตั้งค่า API_FOOTBALL_KEY'},503);
 try{
  const r=await fetch('https://v3.football.api-sports.io/status',{headers:{'x-apisports-key':env.API_FOOTBALL_KEY}});
  const body=await r.json();
  const limits={
   minute_limit:r.headers.get('X-RateLimit-Limit'),
   minute_remaining:r.headers.get('X-RateLimit-Remaining'),
   day_limit:r.headers.get('x-ratelimit-requests-limit'),
   day_remaining:r.headers.get('x-ratelimit-requests-remaining')
  };
  return json({http_status:r.status,api_errors:body.errors||[],account_status:body.response||null,limits},r.ok?200:(r.status||502));
 }catch(e){return json({error:'ตรวจสอบ API status ไม่สำเร็จ',message:String(e)},502)}
}
