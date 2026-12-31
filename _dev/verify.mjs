import { chromium } from 'playwright';
import fs from 'fs';
const b = await chromium.launch({executablePath:'/opt/pw-browsers/chromium-1194/chrome-linux/chrome'});
fs.mkdirSync('shots',{recursive:true});
const problems=[];
const files = fs.readdirSync('dist').filter(f=>f.endsWith('.html') && f!=='solve-health-fitness-site.html');
const names = new Set(files);

// --- multi-page checks ---
for (const f of files) {
  for (const [vp,w,h] of [['desktop',1440,1000],['mobile',390,844]]) {
    const p = await b.newPage({viewport:{width:w,height:h}, deviceScaleFactor: vp==='mobile'?2:1});
    const errs=[]; p.on('pageerror',e=>errs.push('JS: '+e.message));
    await p.goto('file://'+process.cwd()+'/dist/'+f,{waitUntil:'load'});
    await p.waitForTimeout(800);
    if(vp==='desktop') await p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));
    await p.screenshot({path:`shots/${f.replace('.html','')}-${vp}.png`, fullPage:true});
    const ov = await p.evaluate(()=>({sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth}));
    if(ov.sw>ov.cw+2) problems.push(`${f} [${vp}] overflow ${ov.sw}>${ov.cw}`);
    errs.forEach(e=>problems.push(`${f} [${vp}] ${e}`));
    await p.close();
  }
  const html=fs.readFileSync('dist/'+f,'utf8');
  for(const m of html.matchAll(/href="([^"#][^"]*)"/g)){
    const hh=m[1]; if(/^(https?:|tel:|mailto:|data:)/.test(hh))continue;
    const base=hh.split('#')[0];
    if(base && !names.has(base)) problems.push(`${f}: broken link -> ${hh}`);
  }
}

// --- single-file router checks ---
const ROUTES=['home','semi-private','personal-training','weight-loss','about','blog','contact','blog-muscle-mass','blog-protein-fat-loss','blog-semi-vs-1on1'];
const p = await b.newPage({viewport:{width:1440,height:1000}});
const errs=[]; p.on('pageerror',e=>errs.push('JS: '+e.message));
const url='file://'+process.cwd()+'/dist/solve-health-fitness-site.html';
await p.goto(url,{waitUntil:'load'}); await p.waitForTimeout(700);
for(const r of ROUTES){
  await p.evaluate(x=>{location.hash='#/'+x},r);
  await p.waitForTimeout(450);
  const st=await p.evaluate(()=>({
    active:[...document.querySelectorAll('.pg.active')].map(e=>e.dataset.pg),
    title:document.title,
    h1:(document.querySelector('.pg.active h1')||{}).textContent||''
  }));
  if(st.active.length!==1) problems.push(`single-file #/${r}: ${st.active.length} active pages`);
  else if(st.active[0]!==r) problems.push(`single-file #/${r}: showed ${st.active[0]}`);
  else console.log(`  #/${r.padEnd(18)} → ${st.h1.trim().slice(0,52)}`);
}
// every hash link resolves to a real route
const bad=await p.evaluate(rs=>[...document.querySelectorAll('a[href^="#/"]')]
  .map(a=>a.getAttribute('href').slice(2).split('~')[0])
  .filter(r=>rs.indexOf(r)<0), ROUTES);
[...new Set(bad)].forEach(r=>problems.push(`single-file: link to unknown route #/${r}`));
// no leftover .html links inside the single file
const single=fs.readFileSync('dist/solve-health-fitness-site.html','utf8');
[...single.matchAll(/href="([^"]*\.html[^"]*)"/g)].forEach(m=>problems.push(`single-file: unrouted link ${m[1]}`));
// anchor route
await p.evaluate(()=>{location.hash='#/home~longevity'}); await p.waitForTimeout(700);
const scrolled=await p.evaluate(()=>window.scrollY>400);
if(!scrolled) problems.push('single-file: #/home~longevity did not scroll to the section');
errs.forEach(e=>problems.push('single-file '+e));
await p.screenshot({path:'shots/single-about.png'});
await b.close();
console.log(problems.length?'\nPROBLEMS:\n'+problems.join('\n'):'\nNo problems found.');
