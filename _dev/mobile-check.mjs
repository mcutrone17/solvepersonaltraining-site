import { chromium } from 'playwright';
import fs from 'fs';
const b = await chromium.launch({executablePath:'/opt/pw-browsers/chromium-1194/chrome-linux/chrome'});
const files = fs.readdirSync('dist').filter(f=>f.endsWith('.html') && !f.startsWith('solve-health'));
const problems=[];
for (const f of files) {
  for (const [name,w,h] of [['iphone-se',375,667],['iphone-14',390,844],['small',360,740]]) {
    const p = await b.newPage({viewport:{width:w,height:h}, deviceScaleFactor:2, isMobile:true, hasTouch:true});
    await p.goto('file://'+process.cwd()+'/dist/'+f,{waitUntil:'load'});
    await p.waitForTimeout(600);
    const r = await p.evaluate(() => {
      const out={overflow:null, tiny:[], smallTap:[], cut:[]};
      const de=document.documentElement;
      if (de.scrollWidth > de.clientWidth+2) out.overflow = de.scrollWidth+'>'+de.clientWidth;
      // any element wider than the viewport
      document.querySelectorAll('body *').forEach(el=>{
        const r=el.getBoundingClientRect();
        if (r.width > de.clientWidth+2 && !el.closest('.cmp-scroll,.rev-track,.dash-grid')) {
          out.cut.push(el.tagName+'.'+(el.className||'').toString().split(' ')[0]+' '+Math.round(r.width));
        }
      });
      // font sizes below 12px in body copy
      document.querySelectorAll('p,li,span,td,a').forEach(el=>{
        const fs=parseFloat(getComputedStyle(el).fontSize);
        if (fs && fs < 11.5 && el.textContent.trim().length>12) out.tiny.push(el.tagName+' '+fs.toFixed(1));
      });
      // tap targets under 40px on interactive elements
      document.querySelectorAll('a.btn,button,.nav a,.mobile-cta a,summary').forEach(el=>{
        const r=el.getBoundingClientRect();
        if (r.height>0 && r.height<40) out.smallTap.push((el.className||el.tagName)+' '+Math.round(r.height));
      });
      return out;
    });
    if (r.overflow) problems.push(`${f} [${name}] page overflow ${r.overflow}`);
    [...new Set(r.cut)].slice(0,3).forEach(c=>problems.push(`${f} [${name}] wide element ${c}`));
    [...new Set(r.tiny)].slice(0,2).forEach(c=>problems.push(`${f} [${name}] tiny text ${c}`));
    [...new Set(r.smallTap)].slice(0,2).forEach(c=>problems.push(`${f} [${name}] small tap target ${c}`));
    await p.close();
  }
}
await b.close();
console.log(problems.length? 'MOBILE ISSUES:\n'+problems.join('\n') : 'Mobile: clean at 375 / 390 / 360.');
