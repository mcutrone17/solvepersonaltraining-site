// Solve Personal Training — design tokens, stylesheet and icon system
// Brand source: Solve_Logo_StyleGuide_V1.pdf (Spicy Broccoli Media, V1 May 2025)

export const CSS = `
/* ============================================================
   SOLVE PERSONAL TRAINING — DESIGN SYSTEM
   Colours + type taken directly from the V1 brand guidelines.
   ============================================================ */
:root{
  /* Brand — MAIN (these carry the site) */
  --evergreen:#68756D;      /* guideline main colour */
  --ivory:#F4F3F1;          /* guideline main colour */
  /* Brand — SECONDARY (used sparingly, per the guideline hierarchy) */
  --terracotta:#B57B66;
  --sage:var(--evergreen); /* was #A1A79E, folded into the one green (Oct 2026) */
  --blush:#DECEBF;
  /* Derived — same hue family, for depth and AA contrast */
  /* One green sitewide (Oct 2026): every green is the guideline Evergreen,
     matching the logo. The old darker derived greens are now aliases. */
  --evergreen-deep:var(--evergreen);
  --evergreen-dark:var(--evergreen);
  --accent:var(--evergreen);
  --terracotta-deep:#9E664F;/* warm accent, reserved for 3 places */
  --ivory-soft:#FFFFFF;     /* default page surface (white so Evergreen text passes AA) */
  --ivory-deep:#EBE9E4;     /* alternating band */
  --ink:#2A322D;
  --muted:#5C665F;
  --line:#E3E1DB;
  --white:#FFFFFF;

  --r-sm:8px; --r-md:14px; --r-lg:22px; --r-xl:32px;
  --shadow-sm:0 1px 2px rgba(42,50,45,.06), 0 4px 14px rgba(42,50,45,.05);
  --shadow-md:0 2px 6px rgba(42,50,45,.07), 0 18px 40px rgba(42,50,45,.09);
  --shadow-lg:0 8px 20px rgba(42,50,45,.10), 0 34px 70px rgba(42,50,45,.14);
  --maxw:1180px;
  --gut:clamp(20px,5vw,40px);
}

*,*::before,*::after{box-sizing:border-box}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{
  margin:0;background:var(--ivory-soft);color:var(--ink);
  font-family:'Poppins',system-ui,-apple-system,'Segoe UI',sans-serif;
  font-weight:400;font-size:17px;line-height:1.65;
  -webkit-font-smoothing:antialiased;
}
img{max-width:100%;display:block}
a{color:inherit}

/* ---------- Type scale ---------- */
h1,h2,h3,h4{font-weight:700;line-height:1.12;letter-spacing:-.02em;margin:0 0 .5em}
h1{font-size:clamp(2.3rem,1.35rem + 3.6vw,4.1rem)}
h2{font-size:clamp(1.85rem,1.25rem + 2.1vw,2.9rem)}
h3{font-size:clamp(1.18rem,1.02rem + .6vw,1.45rem);letter-spacing:-.01em}
h4{font-size:1.03rem;letter-spacing:0}
p{margin:0 0 1.1em}
.lede{font-size:clamp(1.06rem,1rem + .35vw,1.28rem);line-height:1.6;color:var(--muted)}

/* Eyebrow — Poppins SemiBold, 100pt tracking, per guideline p.7 */
.eyebrow{
  font-size:.72rem;font-weight:600;letter-spacing:.16em;text-transform:uppercase;
  color:var(--accent);margin:0 0 .9rem;display:flex;align-items:center;gap:.6rem;
}
.eyebrow::before{content:"";width:26px;height:2px;background:var(--terracotta);flex:none;border-radius:2px}
.eyebrow.center{justify-content:center}
.on-dark .eyebrow{color:var(--white)}
.on-dark .eyebrow::before{background:var(--blush)}

/* ---------- Layout ---------- */
.wrap{max-width:var(--maxw);margin:0 auto;padding:0 var(--gut)}
.wrap-narrow{max-width:820px;margin:0 auto;padding:0 var(--gut)}
section{padding:clamp(56px,7vw,104px) 0;background:var(--ivory-soft)}
.sec-ivory{background:var(--ivory-deep)}
.sec-dark{background:var(--evergreen-deep);color:var(--white)}
.sec-dark .lede,.sec-dark p{color:var(--white)}
.sec-head{max-width:760px;margin:0 0 clamp(32px,4vw,52px)}
.sec-head.center{margin-left:auto;margin-right:auto;text-align:center}
.sec-head.center .eyebrow{justify-content:center}
.grid{display:grid;gap:clamp(16px,2vw,24px)}
.grid>*,.split>*,.dash-grid>*,.spectrum>*{min-width:0}
.g2{grid-template-columns:repeat(2,1fr)}
.g3{grid-template-columns:repeat(3,1fr)}
.g4{grid-template-columns:repeat(4,1fr)}
@media(max-width:900px){.g3,.g4{grid-template-columns:repeat(2,1fr)}}
@media(max-width:620px){.g2,.g3,.g4{grid-template-columns:1fr}}

/* ---------- Buttons ---------- */
.btn{
  display:inline-flex;align-items:center;justify-content:center;gap:.55rem;
  font-family:inherit;font-weight:600;font-size:.97rem;letter-spacing:.005em;
  padding:.95rem 1.6rem;border-radius:100px;border:1.5px solid transparent;
  text-decoration:none;cursor:pointer;transition:transform .18s ease,box-shadow .18s ease,background .18s ease,color .18s ease;
}
.btn svg{width:18px;height:18px;flex:none}
.btn-primary{background:var(--accent);color:var(--white);box-shadow:0 6px 18px rgba(104,117,109,.22)}
.btn-primary:hover{transform:translateY(-2px);background:var(--evergreen-dark);box-shadow:0 10px 26px rgba(104,117,109,.30)}
.on-dark .btn-primary,.sec-dark .btn-primary,.hero .btn-primary{background:var(--white);color:var(--evergreen-dark);box-shadow:0 6px 20px rgba(0,0,0,.22)}
.on-dark .btn-primary:hover,.sec-dark .btn-primary:hover,.hero .btn-primary:hover{background:#fff;color:var(--evergreen-dark)}
.btn-dark{background:var(--evergreen-deep);color:var(--white)}
.btn-dark:hover{transform:translateY(-2px);background:var(--evergreen-dark)}
.btn-ghost{background:transparent;border-color:var(--line);color:var(--ink)}
.btn-ghost:hover{border-color:var(--evergreen);background:var(--white)}
.on-dark .btn-ghost,.sec-dark .btn-ghost{border-color:var(--white);color:var(--white)}
.on-dark .btn-ghost:hover,.sec-dark .btn-ghost:hover{background:rgba(244,243,241,.1);border-color:var(--white)}
.btn-row{display:flex;flex-wrap:wrap;gap:.75rem;align-items:center}

/* ---------- Header ---------- */
.site-header{position:sticky;top:0;z-index:60;background:rgba(250,250,249,.94);backdrop-filter:blur(14px);border-bottom:1px solid var(--line)}
.hdr{display:flex;align-items:center;justify-content:space-between;gap:1.5rem;height:76px}
.brand{display:flex;align-items:center;gap:.6rem;text-decoration:none;flex:none}
.brand img{height:44px;width:auto}
.brand-fallback{display:flex;align-items:center;gap:.55rem}
.brand-mark{width:36px;height:36px;border-radius:50%;background:var(--evergreen);display:grid;place-items:center;color:var(--white);font-weight:700;font-size:1.05rem}
.brand-word{line-height:1}
.brand-word b{display:block;font-weight:700;font-size:1.18rem;letter-spacing:.02em;color:var(--evergreen-deep)}
.brand-word span{display:block;font-size:.53rem;letter-spacing:.26em;text-transform:uppercase;color:var(--muted);margin-top:2px}
.nav{display:flex;align-items:center;gap:1.3rem}
.nav a{text-decoration:none;font-size:.92rem;font-weight:500;color:var(--ink);opacity:.82;white-space:nowrap;transition:opacity .15s,color .15s}
@media(max-width:1180px){.nav{gap:1rem}.nav a{font-size:.87rem}}
.nav a:hover,.nav a[aria-current="page"]{opacity:1;color:var(--accent)}
.hdr-cta{display:flex;align-items:center;gap:.8rem}
.hdr-phone{display:inline-flex;align-items:center;gap:.4rem;font-size:.9rem;font-weight:600;text-decoration:none;color:var(--evergreen-deep)}
.hdr-phone svg{width:16px;height:16px}
.burger{display:none;background:none;border:1px solid var(--line);border-radius:10px;padding:.5rem;cursor:pointer}
.burger svg{width:22px;height:22px;display:block}
@media(max-width:1020px){
  .nav{display:none}.hdr-phone{display:none}.burger{display:block}
  .nav.open{display:flex;position:absolute;top:76px;left:0;right:0;background:var(--ivory-soft);flex-direction:column;align-items:stretch;gap:0;padding:.5rem var(--gut) 1.2rem;border-bottom:1px solid var(--line);box-shadow:var(--shadow-md)}
  .nav.open a{padding:.85rem 0;border-bottom:1px solid var(--line);font-size:1rem}
}
@media(max-width:560px){.hdr-cta .btn{padding:.7rem 1.05rem;font-size:.88rem}}

/* ---------- Hero — full-bleed banner ---------- */
.hero{position:relative;background:var(--evergreen-dark);color:var(--white);overflow:hidden;isolation:isolate}
.hero-bg{position:absolute;inset:0;z-index:0}
.hero-bg img{width:100%;height:100%;object-fit:cover;object-position:62% 46%}
/* Legibility scrim: dense evergreen on the left where the copy sits, clearing to
   the right so the subject stays visible. Second layer lifts the whole frame. */
.hero-bg::after{content:"";position:absolute;inset:0;background:
  linear-gradient(96deg,rgba(104,117,109,.95) 0%,rgba(104,117,109,.88) 32%,rgba(104,117,109,.58) 56%,rgba(104,117,109,.24) 78%,rgba(104,117,109,.30) 100%),
  linear-gradient(180deg,rgba(104,117,109,.55) 0%,transparent 26%,transparent 62%,rgba(104,117,109,.5) 100%)}
@media(max-width:820px){
  .hero-bg img{object-position:88% 20%}
  .hero-bg::after{background:
    linear-gradient(180deg,rgba(104,117,109,.48) 0%,rgba(104,117,109,.70) 34%,rgba(104,117,109,.90) 72%,rgba(104,117,109,.96) 100%)}
}
.hero-inner{position:relative;z-index:2;padding-top:clamp(64px,9vw,132px);padding-bottom:clamp(56px,7vw,104px);
  min-height:clamp(560px,76vh,780px);display:flex;flex-direction:column;justify-content:center}
.hero-inner>div{max-width:none}
.hero-inner>div>*{max-width:660px}
.hero-inner .stat-row{max-width:none}
@media(max-width:820px){.hero-inner{min-height:0;padding-top:clamp(64px,12vw,86px)}.hero-inner>div>*{max-width:none}}
.hero h1{margin-bottom:.35em;text-shadow:0 2px 24px rgba(20,28,25,.45)}
.hero h1 .thin{display:block;font-weight:400;color:var(--white);font-size:.62em;letter-spacing:-.01em;margin-top:.12em}
.hero .lede{color:var(--white);max-width:47ch;font-size:clamp(1.02rem,.96rem + .4vw,1.19rem);text-shadow:0 1px 16px rgba(20,28,25,.4)}

/* ---------- Reviews bar ---------- */
.reviews-bar{background:var(--ivory-deep);border-bottom:1px solid var(--line);padding:20px 0}
/* No live feed yet: collapse to a single summary line rather than an empty rail */
.reviews-bar.is-summary{padding:14px 0}
.reviews-bar.is-summary .rev-head{margin-bottom:0}
.rev-head{display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;margin-bottom:14px}
.rev-score{display:flex;align-items:center;gap:.7rem;font-size:.93rem}
.rev-score .stars{display:flex;gap:2px;color:#E7A93F}
.rev-score .stars svg{width:17px;height:17px}
.rev-score b{font-weight:700}
.rev-sample{font-style:normal;font-size:.72rem;font-weight:600;letter-spacing:.04em;text-transform:uppercase;
  color:var(--muted);background:rgba(104,117,109,.12);border-radius:99px;padding:.15rem .55rem;margin-left:.35rem;vertical-align:1px}
.rev-score span{color:var(--muted)}
.rev-track{display:flex;gap:14px;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent)}
.rev-move{display:flex;gap:14px;animation:marquee 46s linear infinite}
.reviews-bar:hover .rev-move{animation-play-state:paused}
@keyframes marquee{to{transform:translateX(-50%)}}
.rev-card{flex:none;width:330px;background:var(--white);border:1px solid var(--line);border-radius:var(--r-md);padding:1rem 1.1rem}
.rev-card .stars{display:flex;gap:1px;color:#E7A93F;margin-bottom:.45rem}
.rev-card .stars svg{width:14px;height:14px}
.rev-card p{font-size:.87rem;line-height:1.55;margin:0 0 .6rem;color:var(--ink)}
.rev-card cite{font-style:normal;font-size:.79rem;font-weight:600;color:var(--muted)}
@media(prefers-reduced-motion:reduce){.rev-move{animation:none}.rev-track{overflow-x:auto}}

/* ---------- Icon tiles ---------- */
.icon-tile{
  width:52px;height:52px;border-radius:15px;display:grid;place-items:center;flex:none;
  background:rgba(104,117,109,.10);color:var(--evergreen-deep);margin-bottom:1rem;
}
.icon-tile svg{width:26px;height:26px}
.icon-tile.terra{background:rgba(104,117,109,.13);color:var(--evergreen-dark)}
.icon-tile.blush{background:rgba(104,117,109,.16);color:var(--evergreen-dark)}
.icon-tile.sm{width:42px;height:42px;border-radius:12px;margin-bottom:0}
.icon-tile.sm svg{width:21px;height:21px}
.on-dark .icon-tile,.sec-dark .icon-tile{background:rgba(244,243,241,.12);color:var(--blush)}

/* ---------- Feature cards ---------- */
.card{background:var(--white);border:1px solid var(--line);border-radius:var(--r-lg);padding:clamp(1.3rem,2vw,1.7rem);transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease}
.card:hover{transform:translateY(-3px);box-shadow:var(--shadow-md);border-color:#D2CFC8}
.card h3{margin-bottom:.4rem}
.card p{margin:0;font-size:.94rem;color:var(--muted);line-height:1.6}
.card-num{position:absolute;top:1.1rem;right:1.3rem;font-size:.78rem;font-weight:600;color:var(--sage);letter-spacing:.08em}
.card.rel{position:relative}

/* ---------- Split ---------- */
.split{display:grid;grid-template-columns:1fr 1fr;gap:clamp(28px,4.5vw,64px);align-items:center}
.split.wide-l{grid-template-columns:1.15fr .85fr}
.split.wide-r{grid-template-columns:.85fr 1.15fr}
@media(max-width:900px){.split,.split.wide-l,.split.wide-r{grid-template-columns:1fr}}
.split-media{border-radius:var(--r-xl);overflow:hidden;box-shadow:var(--shadow-md);aspect-ratio:5/4;background:var(--sage)}
.split-media img{width:100%;height:100%;object-fit:cover}
.split-media.tall{aspect-ratio:4/5}

/* ---------- Services ---------- */
.svc-flag{
  position:relative;border-radius:var(--r-xl);background:var(--white);
  border:2px solid var(--evergreen-deep);box-shadow:var(--shadow-lg);overflow:hidden;
  display:grid;grid-template-columns:1.25fr .75fr;
}
@media(max-width:880px){.svc-flag{grid-template-columns:1fr}}
.svc-flag-body{padding:clamp(1.6rem,3vw,2.5rem);padding-top:clamp(3.1rem,4vw,3.9rem)}
.svc-flag-side{background:var(--ivory-deep);border-left:1px solid var(--line);padding:clamp(1.5rem,2.5vw,2.1rem);display:flex;flex-direction:column;justify-content:center;gap:1.1rem}
@media(max-width:880px){.svc-flag-side{border-left:none;border-top:1px solid var(--line)}}
.ribbon{
  position:absolute;top:0;left:clamp(1.6rem,3vw,2.5rem);background:var(--evergreen-dark);color:var(--white);
  font-size:.68rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;
  padding:.42rem .95rem;border-radius:0 0 10px 10px;z-index:2;
}
.price{display:flex;align-items:baseline;gap:.4rem;margin:.2rem 0 1rem}
.price .amt{font-size:clamp(2rem,1.5rem + 1.6vw,2.85rem);font-weight:700;letter-spacing:-.03em;line-height:1}
.price .per{font-size:.9rem;color:var(--muted);font-weight:500}
.price .from{font-size:.78rem;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--sage);align-self:center}
.ticks{list-style:none;padding:0;margin:0 0 1.4rem;display:grid;gap:.6rem}
.ticks li{display:flex;gap:.65rem;align-items:flex-start;font-size:.94rem;line-height:1.5}
.ticks svg{width:19px;height:19px;flex:none;color:var(--accent);margin-top:2px}
.ticks.green svg{color:var(--evergreen)}

/* 1:3 ratio pictogram */
.ratio{display:flex;align-items:center;flex-wrap:wrap;gap:.75rem .9rem;background:var(--white);border:1px solid var(--line);border-radius:var(--r-md);padding:.9rem 1rem}
.ratio>div{min-width:0;flex:1 1 130px}
.ratio-group{display:flex;gap:5px}
.ratio-fig{width:22px;height:22px;color:var(--sage)}
.ratio-fig.coach{color:var(--evergreen-dark);width:26px;height:26px}
.ratio-x{font-size:.85rem;font-weight:700;color:var(--sage)}
.ratio b{font-size:.85rem;display:block;line-height:1.3}
.ratio span{font-size:.76rem;color:var(--muted)}

.svc-sub{background:var(--white);border:1px solid var(--line);border-radius:var(--r-lg);padding:clamp(1.3rem,2vw,1.75rem);display:flex;flex-direction:column}
.svc-sub .tag{font-size:.68rem;font-weight:700;letter-spacing:.13em;text-transform:uppercase;color:var(--sage);margin-bottom:.7rem}
.svc-sub h3{margin-bottom:.35rem}
.svc-sub p{font-size:.92rem;color:var(--muted);margin-bottom:1rem;flex:1}
.svc-sub .price .amt{font-size:1.75rem}
.svc-link{display:inline-flex;align-items:center;gap:.4rem;font-size:.9rem;font-weight:600;color:var(--accent);text-decoration:none;margin-top:auto}
.svc-link svg{width:16px;height:16px;transition:transform .18s}
.svc-link:hover svg{transform:translateX(4px)}

/* ---------- Comparison table ---------- */
.cmp{width:100%;border-collapse:separate;border-spacing:0;font-size:.92rem;background:var(--white);border:1px solid var(--line);border-radius:var(--r-lg);overflow:hidden}
.cmp th,.cmp td{padding:.95rem 1.05rem;text-align:left;vertical-align:top;border-bottom:1px solid var(--line)}
.cmp thead th{background:var(--ivory-deep);font-size:.74rem;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);font-weight:700}
.cmp tbody tr:last-child td{border-bottom:none}
.cmp td:first-child,.cmp th:first-child{font-weight:600;color:var(--ink)}
.cmp .col-hi{background:rgba(104,117,109,.09)}
.cmp thead .col-hi{background:rgba(104,117,109,.2);color:var(--evergreen-dark)}
.cmp-scroll{overflow-x:auto;-webkit-overflow-scrolling:touch}
@media(max-width:700px){.cmp{min-width:620px}}

/* ---------- Longevity dashboard ---------- */
.dash{
  background:var(--evergreen-dark);border-radius:var(--r-xl);padding:clamp(1.1rem,2vw,1.6rem);
  box-shadow:var(--shadow-lg);border:1px solid rgba(244,243,241,.12);
}
.dash-chrome{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.35rem .55rem 1.1rem;flex-wrap:wrap}
.dash-chrome .dots{display:flex;gap:6px}
.dash-chrome .dots i{width:9px;height:9px;border-radius:50%;background:rgba(244,243,241,.22);display:block}
.dash-title{font-size:.8rem;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--white)}
.dash-live{display:inline-flex;align-items:center;gap:.4rem;font-size:.72rem;color:var(--blush);font-weight:600}
.dash-live i{width:7px;height:7px;border-radius:50%;background:var(--ivory);box-shadow:0 0 0 3px rgba(244,243,241,.22);display:block}
.dash-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:12px}
.pillar{grid-column:span 2}
/* With exactly five markers, centre the trailing row instead of leaving a hole */
.pillar:nth-child(4):nth-last-child(2){grid-column:2 / span 2}
@media(max-width:860px){.dash-grid{grid-template-columns:repeat(2,1fr)}.pillar,.pillar:nth-child(4):nth-last-child(2){grid-column:auto}}
@media(max-width:520px){.dash-grid{grid-template-columns:1fr}.pillar,.pillar:nth-child(4):nth-last-child(2){grid-column:auto}}
.pillar{
  background:rgba(244,243,241,.055);border:1px solid rgba(244,243,241,.11);
  border-radius:var(--r-md);padding:1.05rem 1.05rem 1.15rem;color:var(--white);
  transition:background .2s ease,border-color .2s ease,transform .2s ease;
}
.pillar:hover{background:rgba(244,243,241,.1);border-color:var(--white);transform:translateY(-2px)}
.pillar-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:.85rem}
.pillar-ico{width:40px;height:40px;border-radius:12px;background:rgba(244,243,241,.13);display:grid;place-items:center;color:var(--white)}
.pillar-ico svg{width:21px;height:21px}
.pillar-n{font-size:.68rem;font-weight:700;letter-spacing:.12em;color:var(--white)}
.pillar h3{font-size:1.02rem;margin:0 0 .3rem;color:var(--white)}
.pillar p{font-size:.83rem;line-height:1.5;color:var(--white);margin:0 0 .9rem}
.meter{height:5px;border-radius:99px;background:rgba(244,243,241,.14);overflow:hidden;margin-bottom:.45rem}
.meter i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--sage),var(--blush))}
.pillar .metric{font-size:.7rem;letter-spacing:.06em;text-transform:uppercase;color:var(--white);font-weight:600}
.pillar.optional .metric::after{content:" · optional";color:var(--white)}

/* ---------- Steps ---------- */
.steps{counter-reset:s;display:grid;gap:clamp(14px,2vw,20px)}
.step{position:relative;background:var(--white);border:1px solid var(--line);border-radius:var(--r-lg);padding:1.4rem 1.5rem 1.4rem 4.6rem}
.step::before{
  counter-increment:s;content:counter(s);position:absolute;left:1.4rem;top:1.35rem;
  width:38px;height:38px;border-radius:50%;background:var(--evergreen-deep);color:var(--white);
  display:grid;place-items:center;font-weight:700;font-size:.95rem;
}
.step h3{margin-bottom:.25rem;font-size:1.08rem}
.step p{margin:0;font-size:.94rem;color:var(--muted)}

/* ---------- Results ---------- */
.result-card{background:var(--white);border:1px solid var(--line);border-radius:var(--r-lg);overflow:hidden;display:flex;flex-direction:column}
.result-media{aspect-ratio:1/1;background:var(--ivory-deep);overflow:hidden}
.result-media img{width:100%;height:100%;object-fit:cover}
.result-body{padding:1.25rem 1.35rem 1.4rem}
.result-body .stars{display:flex;gap:2px;color:#E7A93F;margin-bottom:.55rem}
.result-body .stars svg{width:15px;height:15px}
.result-body blockquote{margin:0 0 .8rem;font-size:.95rem;line-height:1.58}
.result-body cite{font-style:normal;font-size:.82rem;font-weight:600;color:var(--muted)}

/* ---------- Location ---------- */
.loc-card{background:var(--white);border:1px solid var(--line);border-radius:var(--r-xl);padding:clamp(1.5rem,2.6vw,2.2rem)}
.nap{list-style:none;padding:0;margin:0 0 1.5rem;display:grid;gap:1rem}
.nap li{display:flex;gap:.85rem;align-items:flex-start}
.nap svg{width:20px;height:20px;color:var(--accent);flex:none;margin-top:3px}
.nap b{display:block;font-size:.72rem;letter-spacing:.11em;text-transform:uppercase;color:var(--sage);font-weight:700;margin-bottom:.15rem}
.nap a{color:var(--ink);text-decoration:none;border-bottom:1px solid var(--line)}
.nap a:hover{border-color:var(--evergreen)}
.suburbs{display:flex;flex-wrap:wrap;gap:.5rem}
.suburb{font-size:.82rem;font-weight:500;padding:.42rem .8rem;border-radius:100px;background:var(--ivory-deep);border:1px solid var(--line);color:var(--muted)}
.suburb.home{background:var(--evergreen-deep);color:var(--white);border-color:var(--evergreen-deep);font-weight:600}

/* ---------- FAQ ---------- */
.faq{display:grid;gap:10px;max-width:900px;margin:0 auto}
.faq details{background:var(--white);border:1px solid var(--line);border-radius:var(--r-md);overflow:hidden;transition:border-color .2s,box-shadow .2s}
.faq details[open]{border-color:#D2CFC8;box-shadow:var(--shadow-sm)}
.faq summary{
  list-style:none;cursor:pointer;padding:1.1rem 3.2rem 1.1rem 1.3rem;position:relative;
  font-weight:600;font-size:1rem;line-height:1.45;
}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{
  content:"";position:absolute;right:1.25rem;top:1.35rem;width:13px;height:13px;
  border-right:2px solid var(--accent);border-bottom:2px solid var(--accent);
  transform:rotate(45deg);transition:transform .22s ease;
}
.faq details[open] summary::after{transform:rotate(-135deg);top:1.55rem}
.faq summary:hover{color:var(--accent)}
.faq .ans{padding:0 1.3rem 1.3rem;font-size:.95rem;line-height:1.65;color:var(--muted)}
.faq .ans p:last-child{margin-bottom:0}
.faq .ans a{color:var(--accent);font-weight:500}
.mini-table{width:100%;border-collapse:collapse;margin:.9rem 0 1rem;font-size:.9rem}
.mini-table th,.mini-table td{padding:.55rem .7rem;border-bottom:1px solid var(--line);text-align:left}
.mini-table th{font-size:.72rem;letter-spacing:.08em;text-transform:uppercase;color:var(--sage);font-weight:700}
.mini-table td:last-child{font-weight:600;color:var(--ink);white-space:nowrap}

/* ---------- CTA band ---------- */
.cta-band{background:var(--evergreen-deep);color:var(--white);position:relative;overflow:hidden}
.cta-band::after{content:"";position:absolute;inset:0;background:radial-gradient(760px 420px at 84% 12%,rgba(255,255,255,.09),transparent 62%),radial-gradient(620px 380px at 8% 92%,rgba(244,243,241,.10),transparent 60%);pointer-events:none}
.cta-inner{position:relative;z-index:2;text-align:center;max-width:720px;margin:0 auto}
.cta-inner h2{margin-bottom:.5rem}
.cta-inner p{color:var(--white);font-size:1.05rem}
.cta-inner .btn-row{justify-content:center;margin-top:1.6rem}

/* ---------- Footer ---------- */
.site-footer{background:var(--evergreen-dark);color:var(--white);border-top:1px solid rgba(255,255,255,.18);padding:clamp(48px,6vw,72px) 0 28px;font-size:.9rem}
.foot-grid{display:grid;grid-template-columns:1.4fr 1fr 1fr 1.2fr;gap:clamp(24px,3vw,44px);padding-bottom:36px;border-bottom:1px solid rgba(244,243,241,.14)}
@media(max-width:880px){.foot-grid{grid-template-columns:1fr 1fr}}
@media(max-width:520px){.foot-grid{grid-template-columns:1fr}}
.site-footer h4{color:var(--white);font-size:.74rem;letter-spacing:.13em;text-transform:uppercase;margin-bottom:1rem;font-weight:700}
.site-footer ul{list-style:none;padding:0;margin:0;display:grid;gap:.6rem}
.site-footer a{color:var(--white);text-decoration:none}
.site-footer a:hover{color:var(--white)}
.foot-brand img{height:48px;width:auto;margin-bottom:1rem}
.foot-brand p{font-size:.87rem;line-height:1.6;max-width:32ch}
.foot-bottom{display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;padding-top:22px;font-size:.8rem;color:var(--white)}

/* ---------- Utility ---------- */
.stat-row{display:flex;flex-wrap:wrap;gap:clamp(18px,3vw,38px);margin-top:2rem}
.hero .stat-row{display:grid;grid-template-columns:repeat(4,auto);justify-content:start;column-gap:clamp(22px,3vw,46px);row-gap:1.15rem;border-top:1px solid rgba(244,243,241,.22);padding-top:1.5rem}
@media(max-width:720px){.hero .stat-row{grid-template-columns:repeat(2,auto)}}
.hero .stat span{white-space:nowrap}
@media(max-width:640px){.hero .stat-row{grid-template-columns:repeat(2,1fr)}}
.stat b{display:block;font-size:clamp(1.5rem,1.2rem + 1.1vw,2.1rem);font-weight:700;letter-spacing:-.02em;line-height:1.1}
.stat span{font-size:.82rem;color:var(--muted);letter-spacing:.02em}
.on-dark .stat span,.sec-dark .stat span{color:var(--white)}
.note{background:rgba(104,117,109,.10);border-left:3px solid var(--evergreen);border-radius:0 var(--r-sm) var(--r-sm) 0;padding:1rem 1.2rem;font-size:.9rem;color:var(--ink);margin:1.4rem 0}
.note b{color:var(--evergreen-dark)}
.skip{position:absolute;left:-9999px}
.skip:focus{left:12px;top:12px;z-index:99;background:var(--white);padding:.7rem 1rem;border-radius:8px;box-shadow:var(--shadow-md)}
:focus-visible{outline:3px solid var(--evergreen-deep);outline-offset:3px;border-radius:4px}

/* ---------- Spectrum: group class | semi-private | 1-on-1 ---------- */
.spectrum{display:grid;grid-template-columns:1fr 1.22fr 1fr;gap:0;background:var(--white);border:1px solid var(--line);border-radius:var(--r-xl);overflow:hidden;box-shadow:var(--shadow-md)}
@media(max-width:820px){.spectrum{grid-template-columns:1fr}}
.spec-col{padding:clamp(1.25rem,2.2vw,1.9rem);border-right:1px solid var(--line);display:flex;flex-direction:column;gap:.75rem}
.spec-col:last-child{border-right:none}
@media(max-width:820px){.spec-col{border-right:none;border-bottom:1px solid var(--line)}.spec-col:last-child{border-bottom:none}}
.spec-col.hi{background:linear-gradient(180deg,rgba(104,117,109,.13),rgba(104,117,109,.04));border-left:2px solid var(--evergreen);border-right:2px solid var(--evergreen);position:relative}
@media(max-width:820px){.spec-col.hi{border-left:none;border-right:none;border-top:2px solid var(--evergreen);border-bottom:2px solid var(--evergreen)}}
.spec-col.hi::before{content:"Best of both worlds";position:absolute;top:0;left:50%;transform:translateX(-50%);background:var(--terracotta-deep);color:var(--white);font-size:.63rem;font-weight:700;letter-spacing:.13em;text-transform:uppercase;padding:.32rem .8rem;border-radius:0 0 8px 8px;white-space:nowrap}
.spec-col.hi>*:first-child{margin-top:1.1rem}
.spec-lbl{font-size:.68rem;font-weight:700;letter-spacing:.13em;text-transform:uppercase;color:var(--sage)}
.spec-col.hi .spec-lbl{color:var(--evergreen-dark)}
.spec-col h3{margin:0;font-size:1.1rem}
.spec-figs{display:flex;align-items:center;gap:4px;min-height:34px;color:var(--sage)}
.spec-figs svg{width:24px;height:24px}
.spec-col.hi .spec-figs{color:var(--evergreen-dark)}
.spec-figs .coach{width:29px;height:29px;color:var(--evergreen-deep)}
.spec-figs .sep{color:var(--line);font-weight:700}
.spec-meta{list-style:none;padding:0;margin:0;display:grid;gap:.55rem;font-size:.86rem}
.spec-meta li{display:flex;justify-content:space-between;gap:.8rem;border-bottom:1px dashed var(--line);padding-bottom:.5rem;color:var(--muted)}
.spec-meta li:last-child{border-bottom:none;padding-bottom:0}
.spec-meta b{color:var(--ink);font-weight:600;text-align:right}
.spec-verdict{font-size:.85rem;line-height:1.5;color:var(--muted);margin:0}
.spec-col.hi .spec-verdict{color:var(--ink)}

/* ---------- Checklist ---------- */
.checklist{list-style:none;padding:0;margin:0;display:grid;gap:.85rem}
.checklist li{display:flex;gap:.8rem;align-items:flex-start;background:var(--white);border:1px solid var(--line);border-radius:var(--r-md);padding:.95rem 1.1rem;font-size:.95rem;line-height:1.55}
.checklist svg{width:20px;height:20px;color:var(--accent);flex:none;margin-top:2px}

/* ---------- Page hero (interior pages) ---------- */
.phero{background:var(--evergreen-deep);color:#fff;position:relative;overflow:hidden;padding:0}
.phero::after{content:"";position:absolute;inset:0;background:radial-gradient(760px 420px at 88% 6%,rgba(255,255,255,.09),transparent 60%);pointer-events:none}
.phero-in{position:relative;z-index:2;padding-top:clamp(54px,6vw,92px);padding-bottom:clamp(46px,5.2vw,74px)}
.phero-in>*{max-width:820px}
.phero h1{font-size:clamp(1.95rem,1.3rem + 2.6vw,3.25rem)}
.phero .lede{color:var(--white)}
.crumbs{font-size:.8rem;color:var(--white);margin-bottom:1.1rem;display:flex;gap:.5rem;flex-wrap:wrap}
.crumbs a{color:var(--white);text-decoration:none}
.crumbs a:hover{color:#fff}
/* interior heroes inherit the dark-surface treatment */
.phero .eyebrow{color:var(--white)}
.phero .eyebrow::before{background:var(--blush)}
.phero .btn-primary{background:var(--ivory);color:var(--evergreen-dark);box-shadow:0 6px 20px rgba(0,0,0,.22)}
.phero .btn-primary:hover{background:#fff;color:var(--evergreen-dark)}
.phero .btn-ghost{border-color:var(--white);color:var(--white)}
.phero .btn-ghost:hover{background:rgba(244,243,241,.1);border-color:var(--white)}

/* ---------- Prose ---------- */
.prose h2{margin-top:clamp(2rem,3vw,3rem)}
.prose h3{margin-top:1.8rem;font-size:1.16rem}
.prose>*:first-child{margin-top:0}
.prose p,.prose li{color:var(--muted)}
.prose strong{color:var(--ink)}
.pullquote{border-left:3px solid var(--evergreen);padding:.3rem 0 .3rem 1.3rem;margin:1.8rem 0;font-size:1.1rem;line-height:1.55;color:var(--ink);font-weight:500}



/* ---------- Blog: index cards ---------- */
.post-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(18px,2.4vw,26px)}
@media(max-width:940px){.post-grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:640px){.post-grid{grid-template-columns:1fr}}
.cat-filter{display:flex;flex-wrap:wrap;gap:.5rem;margin:0 0 clamp(18px,2.4vw,26px)}
.cat-chip{font:inherit;font-size:.82rem;font-weight:600;letter-spacing:.02em;padding:.5rem 1rem;border-radius:999px;
  border:1px solid var(--line);background:var(--white);color:var(--ink);cursor:pointer;transition:background .2s,color .2s,border-color .2s}
.cat-chip:hover{border-color:var(--evergreen);color:var(--evergreen-dark)}
.cat-chip[aria-pressed="true"]{background:var(--evergreen);border-color:var(--evergreen);color:#fff}
.cat-chip:focus-visible{outline:2px solid var(--evergreen-dark);outline-offset:2px}
.cat-status{margin:-.6rem 0 1rem;font-size:.85rem;color:var(--muted);min-height:1px}
.cat-status:empty{display:none}
.post-card[hidden]{display:none}
.post-card{display:flex;flex-direction:column;background:var(--white);border:1px solid var(--line);
  border-radius:var(--r-lg);overflow:hidden;text-decoration:none;color:inherit;
  transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease}
.post-card:hover{transform:translateY(-3px);box-shadow:var(--shadow-md);border-color:#D2CFC8}
.post-card .post-media{aspect-ratio:16/10;background:var(--ivory-deep);overflow:hidden}
.post-card .post-media img{width:100%;height:100%;object-fit:cover;transition:transform .35s ease}
.post-card:hover .post-media img{transform:scale(1.04)}
.post-body{padding:1.25rem 1.35rem 1.45rem;display:flex;flex-direction:column;flex:1}
.post-cat{font-size:.66rem;font-weight:700;letter-spacing:.13em;text-transform:uppercase;color:var(--accent);margin-bottom:.55rem}
.post-card h3{font-size:1.12rem;margin:0 0 .45rem;line-height:1.25}
.post-card p{font-size:.9rem;color:var(--muted);margin:0 0 1rem;line-height:1.55}
.post-meta{margin-top:auto;font-size:.78rem;color:var(--sage);font-weight:600;letter-spacing:.02em;
  display:flex;align-items:center;gap:.5rem}
.post-meta i{width:3px;height:3px;border-radius:50%;background:var(--sage);display:block;flex:none}
.post-card.feature{grid-column:1/-1;flex-direction:row}
.post-card.feature .post-media{aspect-ratio:auto;flex:0 0 46%}
.post-card.feature .post-body{padding:clamp(1.5rem,3vw,2.4rem);justify-content:center}
.post-card.feature h3{font-size:clamp(1.35rem,1.1rem + 1.1vw,1.95rem);margin-bottom:.6rem}
.post-card.feature p{font-size:.98rem}
@media(max-width:760px){.post-card.feature{flex-direction:column}.post-card.feature .post-media{flex:none;aspect-ratio:16/9}}

/* ---------- Blog: article ---------- */
.art-hero{background:var(--evergreen-deep);color:#fff;position:relative;overflow:hidden;padding:0}
.art-hero::after{content:"";position:absolute;inset:0;background:radial-gradient(720px 420px at 86% 8%,rgba(255,255,255,.08),transparent 60%);pointer-events:none}
.art-hero-in{position:relative;z-index:2;padding-top:clamp(54px,6vw,92px);padding-bottom:clamp(46px,5.2vw,74px)}
.art-hero-in>*{max-width:800px}
.art-hero h1{font-size:clamp(1.9rem,1.3rem + 2.5vw,3rem);margin-bottom:.5em}
.art-hero .lede{color:var(--white)}
.art-meta{display:flex;flex-wrap:wrap;align-items:center;gap:.6rem;font-size:.84rem;
  color:var(--white);margin-top:1.4rem;padding-top:1.2rem;border-top:1px solid rgba(244,243,241,.18)}
.art-meta b{color:#fff;font-weight:600}
.art-meta i{width:3px;height:3px;border-radius:50%;background:rgba(244,243,241,.45);display:block;flex:none}

.article{max-width:760px;margin:0 auto}
.article > *:first-child{margin-top:0}
.article h2{font-size:clamp(1.4rem,1.15rem + 1.05vw,1.85rem);margin:2.4rem 0 .7rem;scroll-margin-top:96px}
.article h3{font-size:clamp(1.08rem,1rem + .4vw,1.25rem);margin:1.9rem 0 .5rem}
.article p,.article li{color:var(--muted);font-size:1.02rem;line-height:1.75}
.article strong{color:var(--ink);font-weight:600}
.article ul,.article ol{padding-left:1.3rem;margin:0 0 1.2rem}
.article li{margin-bottom:.55rem}
.article a{color:var(--accent);font-weight:500;text-decoration:underline;text-underline-offset:2px;text-decoration-thickness:1px}
.article a:hover{color:var(--evergreen-dark)}
.article figure{margin:2rem 0}
.article figure img{border-radius:var(--r-lg);width:100%}
.article figcaption{font-size:.82rem;color:var(--sage);margin-top:.6rem;text-align:center}
.article .cmp-scroll{margin:1.6rem 0}
.article .cmp-scroll{margin:1.4rem 0}
.article .cmp-scroll .mini-table{margin:0;min-width:440px}
.article .mini-table{margin:1.4rem 0}

.takeaways{background:var(--ivory-deep);border:1px solid var(--line);border-radius:var(--r-lg);
  padding:clamp(1.25rem,2.2vw,1.7rem);margin:0 0 2.2rem}
.takeaways h2{font-size:.74rem !important;letter-spacing:.13em;text-transform:uppercase;color:var(--accent);
  margin:0 0 .9rem !important;font-weight:700}
.takeaways ul{list-style:none;padding:0;margin:0;display:grid;gap:.7rem}
.takeaways li{display:flex;gap:.7rem;align-items:flex-start;font-size:.96rem;line-height:1.55;color:var(--ink);margin:0}
.takeaways svg{width:19px;height:19px;color:var(--accent);flex:none;margin-top:3px}

.art-cta{background:var(--evergreen-deep);color:#fff;border-radius:var(--r-lg);
  padding:clamp(1.4rem,2.6vw,2rem);margin:2.4rem 0;display:flex;gap:1.3rem;align-items:center;flex-wrap:wrap}
.art-cta h3{color:#fff;margin:0 0 .3rem;font-size:1.15rem}
.art-cta p{color:var(--white) !important;margin:0;font-size:.94rem !important}
.art-cta > div{flex:1 1 260px;min-width:0}
.art-cta .btn{flex:none}

.author-box{display:flex;gap:1.2rem;align-items:flex-start;background:var(--white);border:1px solid var(--line);
  border-radius:var(--r-lg);padding:clamp(1.2rem,2.2vw,1.6rem);margin:2.4rem 0 0}
.author-box .avatar{width:64px;height:64px;border-radius:50%;overflow:hidden;flex:none;background:var(--ivory-deep)}
.author-box .avatar img{width:100%;height:100%;object-fit:cover}
.author-box h4{margin:0 0 .2rem;font-size:1rem}
.author-box .role{font-size:.78rem;letter-spacing:.1em;text-transform:uppercase;color:var(--sage);font-weight:700;margin-bottom:.5rem}
.author-box p{font-size:.9rem !important;margin:0 !important;line-height:1.6}

.src-list{font-size:.85rem;color:var(--muted);border-top:1px solid var(--line);margin-top:2.6rem;padding-top:1.4rem}
.src-list h2{font-size:.74rem !important;letter-spacing:.13em;text-transform:uppercase;color:var(--sage);margin:0 0 .7rem !important}
.src-list ol{padding-left:1.2rem;margin:0}
.src-list li{font-size:.85rem;margin-bottom:.4rem;line-height:1.5}

/* ---------- Forms ---------- */
.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:1rem}
.form-grid .full{grid-column:1/-1}
@media(max-width:640px){.form-grid{grid-template-columns:1fr}}
.field label{display:block;font-size:.78rem;font-weight:600;letter-spacing:.05em;text-transform:uppercase;color:var(--muted);margin-bottom:.4rem}
.field label .req{color:var(--terracotta-deep)}
.field input,.field select,.field textarea{
  width:100%;font-family:inherit;font-size:.97rem;color:var(--ink);background:var(--white);
  border:1.5px solid var(--line);border-radius:12px;padding:.8rem .95rem;transition:border-color .15s,box-shadow .15s;
}
.field textarea{min-height:118px;resize:vertical}
.field select{appearance:none;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%234E5C55' stroke-width='2' stroke-linecap='round'><path d='M6 9l6 6 6-6'/></svg>");background-repeat:no-repeat;background-position:right .8rem center;background-size:18px;padding-right:2.4rem}
.field input:focus,.field select:focus,.field textarea:focus{outline:none;border-color:var(--evergreen);box-shadow:0 0 0 3px rgba(104,117,109,.16)}
.form-note{font-size:.82rem;color:var(--muted);margin:0}
.map-embed{border:0;width:100%;height:320px;border-radius:var(--r-lg);display:block;filter:saturate(.72)}
.map-card{border:1px solid var(--line);border-radius:var(--r-xl);overflow:hidden;background:var(--white);box-shadow:var(--shadow-sm)}
.map-card .map-embed{border-radius:0;height:clamp(330px,44vh,500px)}
.map-foot{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;padding:1.05rem 1.2rem;border-top:1px solid var(--line)}
.map-foot .icon-tile{margin:0}
.map-foot b{display:block;font-size:.9rem;line-height:1.3}
.map-foot span.sub{font-size:.8rem;color:var(--muted)}
.map-foot>div{flex:1 1 180px;min-width:0}
.map-foot .btn{margin-left:auto;padding:.8rem 1.25rem;font-size:.9rem}
@media(max-width:560px){.map-foot .btn{margin-left:0;width:100%}}
.hours{list-style:none;padding:0;margin:0;display:grid;gap:.5rem;font-size:.9rem}
.hours li{display:flex;justify-content:space-between;gap:1rem;padding-bottom:.5rem;border-bottom:1px dashed var(--line)}
.hours li:last-child{border-bottom:none;padding-bottom:0}
.hours b{font-weight:600}

/* ---------- Single-file router ---------- */
.pg{display:none}
.pg.active{display:block}


/* ============================================================
   NEW COMPONENTS
   ============================================================ */

/* ---------- Weekly pricing tiers ---------- */
.tiers{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(12px,1.6vw,18px)}
@media(max-width:720px){.tiers{grid-template-columns:1fr}}
.tier{background:var(--white);border:1px solid var(--line);border-radius:var(--r-lg);
  padding:clamp(1.2rem,2vw,1.6rem);position:relative;display:flex;flex-direction:column}
.tier.best{border:2px solid var(--evergreen-deep);box-shadow:var(--shadow-md)}
.tier .tier-tag{position:absolute;top:0;right:1.2rem;transform:translateY(-50%);
  background:var(--evergreen-dark);color:var(--white);font-size:.62rem;font-weight:700;
  letter-spacing:.13em;text-transform:uppercase;padding:.3rem .7rem;border-radius:99px}
.tier h3{font-size:1.02rem;margin:0 0 .15rem}
.tier .freq{font-size:.82rem;color:var(--muted);margin:0 0 .9rem}
.tier .amt{font-size:clamp(1.7rem,1.4rem + 1.1vw,2.2rem);font-weight:700;letter-spacing:-.03em;line-height:1}
.tier .per-wk{font-size:.82rem;color:var(--muted);font-weight:500}
.tier .equiv{margin-top:.7rem;padding-top:.7rem;border-top:1px dashed var(--line);
  font-size:.83rem;color:var(--muted)}
.tier .equiv b{color:var(--ink);font-weight:600}
.tier-note{font-size:.86rem;color:var(--muted);margin:1.1rem 0 0}

/* ---------- 4-way comparison table ---------- */
.cmp .yes{color:var(--evergreen-dark);font-weight:700}
.cmp .no{color:#B0554A;font-weight:600}
.cmp .maybe{color:var(--sage);font-weight:600;font-size:.86rem}
.cmp tbody td{text-align:center}
.cmp tbody td:first-child,.cmp thead th:first-child{text-align:left}
.cmp tfoot td{background:var(--ivory-deep);font-weight:600;border-top:2px solid var(--line);text-align:center}
.cmp tfoot td:first-child{text-align:left}
.cmp tfoot tr:last-child td{font-size:.95rem}
/* keep the row label visible while the table scrolls sideways */
@media(max-width:820px){
  .cmp td:first-child,.cmp th:first-child{position:sticky;left:0;z-index:2;
    background:var(--white);box-shadow:1px 0 0 var(--line)}
  .cmp thead th:first-child{background:var(--ivory-deep)}
  .cmp tfoot td:first-child{background:var(--ivory-deep)}
  .cmp .col-hi{background:rgba(104,117,109,.09)}
}

/* ---------- Sticky mobile action bar ---------- */
.mobile-cta{display:none}
@media(max-width:820px){
  .mobile-cta{
    display:grid;grid-template-columns:auto 1fr;gap:.6rem;align-items:center;
    position:fixed;left:0;right:0;bottom:0;z-index:70;
    padding:.6rem var(--gut) calc(.6rem + env(safe-area-inset-bottom));
    background:rgba(250,250,249,.96);backdrop-filter:blur(14px);
    border-top:1px solid var(--line);box-shadow:0 -6px 24px rgba(42,50,45,.10);
  }
  .mobile-cta a{
    display:inline-flex;align-items:center;justify-content:center;gap:.45rem;
    min-height:50px;border-radius:100px;font-weight:600;font-size:.95rem;text-decoration:none;
  }
  .mobile-cta .mc-call{width:50px;border:1.5px solid var(--line);background:var(--white);color:var(--evergreen-dark)}
  .mobile-cta .mc-call svg{width:20px;height:20px}
  .mobile-cta .mc-book{background:var(--accent);color:var(--white);padding:0 1rem}
  .mobile-cta .mc-book svg{width:17px;height:17px}
  body{padding-bottom:78px}
}

/* ============================================================
   MOBILE PASS
   Everything below is small-screen only. Desktop is untouched.
   ============================================================ */
@media(max-width:820px){
  /* Type: the desktop scale is too loud at phone width */
  body{font-size:16px}
  h1{font-size:clamp(1.95rem,1.15rem + 3.4vw,2.6rem);letter-spacing:-.025em}
  h2{font-size:clamp(1.45rem,1.05rem + 2vw,1.95rem)}
  h3{font-size:1.08rem}
  .lede{font-size:1.01rem;line-height:1.58}
  .eyebrow{font-size:.73rem;letter-spacing:.13em;margin-bottom:.7rem}
  .eyebrow::before{width:18px}

  /* Rhythm: less air between sections so the page isn't endless */
  section{padding:clamp(40px,8vw,60px) 0}
  .sec-head{margin-bottom:clamp(22px,4vw,32px)}
  .grid{gap:12px}
  .split,.split.wide-l,.split.wide-r{gap:26px}

  /* Header: shorter bar, more room for content */
  .hdr{height:62px}
  .brand img{height:36px}
  .brand-mark{width:32px;height:32px;font-size:.95rem}
  .brand-word b{font-size:1.05rem}
  .brand-word span{font-size:.6rem;letter-spacing:.18em}
  .site-header{box-shadow:0 1px 0 var(--line)}

  /* Cards + panels */
  .card{padding:1.15rem 1.2rem;border-radius:var(--r-md)}
  .card p{font-size:.92rem}
  .loc-card{padding:1.2rem 1.15rem;border-radius:var(--r-lg)}
  .svc-flag{border-radius:var(--r-lg)}
  .svc-sub{padding:1.2rem 1.2rem;border-radius:var(--r-md)}
  .ratio{padding:.8rem .85rem}
  .step{padding:1.15rem 1.15rem 1.15rem 3.9rem}
  .step::before{left:1.1rem;top:1.15rem;width:32px;height:32px;font-size:.86rem}

  /* The sticky bottom bar carries the CTA on mobile, so the header one is
     redundant — dropping it stops the label wrapping into the burger. */
  .hdr-cta .btn{display:none}
  .hdr{gap:.75rem}

  /* Buttons: full-width stacked, comfortable tap targets */
  .btn{padding:.95rem 1.4rem;min-height:50px;width:100%}
  .btn-row{gap:.6rem}
  .btn-row .btn{flex:1 1 100%}
  .hdr-cta .btn{width:auto;min-height:42px;padding:.6rem 1rem;font-size:.85rem}

  /* Nav drawer */
  .nav.open{top:62px;padding-bottom:1rem}
  .nav.open a{padding:.95rem .2rem;font-size:1.02rem}
  .burger{padding:.55rem;min-height:44px;min-width:44px;display:grid;place-items:center}

  /* Reviews: swipe rather than auto-scroll — animation fights the finger */
  .rev-move{animation:none;gap:12px}
  .rev-track{overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;
    -webkit-mask-image:none;mask-image:none;padding-bottom:4px}
  .rev-card{width:min(78vw,300px);scroll-snap-align:start}
  .rev-head{gap:.5rem}
  .rev-score{font-size:.86rem;flex-wrap:wrap}

  /* Dashboard / method panel */
  .dash{padding:.9rem;border-radius:var(--r-lg)}
  .dash-chrome{padding:.3rem .35rem .9rem}
  .dash-title{font-size:.68rem}
  .pillar{padding:.95rem}

  /* Blog */
  .post-card.feature .post-body{padding:1.25rem 1.3rem 1.4rem}
  .article p,.article li{font-size:1rem}
  .article h2{margin-top:1.9rem}
  .takeaways{padding:1.15rem 1.2rem}
  .art-cta{padding:1.25rem;gap:1rem}
  .author-box{flex-direction:column;gap:.9rem;padding:1.2rem}

  /* Footer */
  .site-footer{padding-bottom:20px}
  .foot-grid{gap:26px;padding-bottom:26px}
  .foot-bottom{font-size:.78rem;gap:.5rem;line-height:1.5}

  /* FAQ */
  .faq summary{padding:1rem 2.8rem 1rem 1.1rem;font-size:.97rem}
  .faq summary::after{right:1.1rem}
  .faq .ans{padding:0 1.1rem 1.15rem;font-size:.93rem}
}

@media(max-width:400px){
  :root{--gut:16px}
  h1{font-size:1.85rem}
  .price .amt{font-size:1.9rem}
  .stat b{font-size:1.35rem}
  .suburb{font-size:.76rem;padding:.35rem .65rem}
  .rev-card{width:82vw}
}

/* Anything that scrolls sideways gets a visible affordance on touch */
@media(hover:none){
  .cmp-scroll,.rev-track{scrollbar-width:thin}
  .cmp-scroll::-webkit-scrollbar,.rev-track::-webkit-scrollbar{height:4px}
  .cmp-scroll::-webkit-scrollbar-thumb,.rev-track::-webkit-scrollbar-thumb{background:var(--sage);border-radius:9px}
}

/* Bar chart (cost comparison) */
.bars{display:grid;gap:1.15rem;margin-top:1.6rem}
.bar-row .bar-lbl{display:flex;justify-content:space-between;gap:1rem;font-size:.89rem;margin-bottom:.4rem}
.bar-row .bar-lbl b{font-weight:700}
.bar-track{height:34px;background:var(--ivory-deep);border:1px solid var(--line);border-radius:10px;overflow:hidden}
.bar-track i{display:block;height:100%;border-radius:9px 0 0 9px}
.bar-a i{background:rgba(104,117,109,.45)}
.bar-b i{background:linear-gradient(90deg,var(--evergreen-deep),var(--evergreen))}
.bar-note{font-size:.8rem;color:var(--muted);margin-top:.35rem}
`;

// ---------------------------------------------------------------
// ICON SYSTEM — 24px grid, 1.7 stroke, round caps/joins, no fill.
// Geometric to sit alongside Poppins. Single consistent family.
// ---------------------------------------------------------------
const S = (d) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

export const I = {
  // --- Semi-private: the six reasons ---
  program: S('<path d="M8 3h8a1 1 0 0 1 1 1v1h2a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h2V4a1 1 0 0 1 1-1Z"/><path d="M9 12h6M9 16h4"/><circle cx="12" cy="8.4" r="1.1"/>'),
  stopwatch: S('<circle cx="12" cy="13.5" r="7.5"/><path d="M12 13.5V9.8M9.6 2.5h4.8M18.7 7.3l1.4-1.4"/>'),
  calendarCheck: S('<rect x="3.2" y="5" width="17.6" height="16" rx="2.2"/><path d="M8 3v4M16 3v4M3.2 10h17.6M9.3 15.6l2 2 3.9-3.9"/>'),
  groupUp: S('<circle cx="8" cy="8.4" r="2.7"/><circle cx="17" cy="10" r="2.2"/><path d="M2.8 19.4a5.4 5.4 0 0 1 10.4 0M14.4 19.4a4.4 4.4 0 0 1 6.8-3.6"/>'),
  privateSpace: S('<path d="M12 2.7 20 6v6.2c0 4.6-3.2 7.7-8 9.1-4.8-1.4-8-4.5-8-9.1V6l8-3.3Z"/><path d="M9.2 12h5.6M10.4 9.8v4.4M13.6 9.8v4.4"/>'),
  flexTime: S('<circle cx="12" cy="12" r="9"/><path d="M12 7.2V12l3.1 1.9"/><path d="M12 3v1.6M12 19.4V21M21 12h-1.6M4.6 12H3"/>'),

  // --- Longevity pillars ---
  strength: S('<path d="M3.2 10.5v3M6 8.2v7.6M18 8.2v7.6M20.8 10.5v3M6 12h12"/>'),
  mobility: S('<circle cx="13.4" cy="4.4" r="1.9"/><path d="M13.4 8v4.6l3.6 3M13.4 12.6 9.4 15l-.9 4.8M17 8.6l3.2 1.6M9.8 9.4 6 11.2"/>'),
  balance: S('<path d="M12 3v18M6.5 6.6 3 13.4h7L6.5 6.6ZM17.5 6.6 14 13.4h7l-3.5-6.8Z"/><path d="M3 13.4a3.5 3.5 0 0 0 7 0M14 13.4a3.5 3.5 0 0 0 7 0M6.8 6.2 12 5l5.2 1.2"/>'),
  heart: S('<path d="M20.3 6.6a4.9 4.9 0 0 0-7 0L12 7.9l-1.3-1.3a4.9 4.9 0 1 0-7 7l8.3 8.2 8.3-8.2a4.9 4.9 0 0 0 0-7Z"/><path d="M4.5 12.6h3.1l1.5-2.6 2 4.7 1.7-3.1h4.6"/>'),
  bodyComp: S('<ellipse cx="12" cy="6" rx="7.5" ry="3"/><path d="M4.5 6v12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6"/><path d="M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3"/>'),
  bone: S('<path d="M8.4 15.6 15.6 8.4"/><circle cx="6.3" cy="15.2" r="2.3"/><circle cx="8.8" cy="17.7" r="2.3"/><circle cx="15.2" cy="6.3" r="2.3"/><circle cx="17.7" cy="8.8" r="2.3"/>'),

  // --- Services ---
  semiPrivate: S('<circle cx="12" cy="6.6" r="2.5"/><circle cx="4.9" cy="10.4" r="2.1"/><circle cx="19.1" cy="10.4" r="2.1"/><path d="M7.4 14.2a5 5 0 0 1 9.2 0M1.6 17.6a3.8 3.8 0 0 1 5.3-2.4M22.4 17.6a3.8 3.8 0 0 0-5.3-2.4"/>'),
  oneOnOne: S('<circle cx="8.6" cy="7.6" r="3.1"/><path d="M2.8 19.6a5.8 5.8 0 0 1 11.6 0"/><path d="M17.4 6.6v10.8M20.4 9.2v5.6"/>'),
  nutrition: S('<path d="M12 8.2c0-2.6 2-4.7 4.6-4.7 0 2.6-2 4.7-4.6 4.7Z"/><path d="M15.8 8.6c2.4 0 4 2.1 4 5.1 0 3.9-2.5 7.6-4.6 7.6-1 0-1.7-.5-3.2-.5s-2.2.5-3.2.5C6.7 21.3 4.2 17.6 4.2 13.7c0-3 1.6-5.1 4-5.1 1.4 0 2.3.6 3.8.6s2.4-.6 3.8-.6Z"/>'),

  // --- Trust / process / misc ---
  shieldCheck: S('<path d="M12 2.7 20 6v6.2c0 4.6-3.2 7.7-8 9.1-4.8-1.4-8-4.5-8-9.1V6l8-3.3Z"/><path d="M8.8 11.9l2.3 2.3 4.1-4.4"/>'),
  clipboardCheck: S('<path d="M9 4H7a1 1 0 0 0-1 1v15a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-2"/><rect x="9" y="2.6" width="6" height="3.4" rx="1"/><path d="M9.4 13.2l1.9 1.9 3.4-3.7"/>'),
  filePen: S('<path d="M19 11.5V5a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h5.5"/><path d="M8.5 8.5h7M8.5 12h4"/><path d="M20.5 14.2 15 19.7l-2.6.7.7-2.6 5.5-5.5a1.4 1.4 0 0 1 1.9 1.9Z"/>'),
  dashboard: S('<rect x="3" y="3.6" width="18" height="16.8" rx="2.2"/><path d="M3 8.6h18M7.2 12.6v4M12 11v5.6M16.8 13.8v2.8"/>'),
  coach: S('<circle cx="12" cy="12" r="9"/><path d="M12 8.4v3.6l2.6 1.6"/><path d="M8.6 3.4 6 5.6M15.4 3.4 18 5.6"/>'),
  mapPin: S('<path d="M20 10.4c0 5.4-8 11.4-8 11.4s-8-6-8-11.4a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10.2" r="2.8"/>'),
  phone: S('<path d="M21 16.6v2.8a1.9 1.9 0 0 1-2.1 1.9 18.8 18.8 0 0 1-8.2-2.9 18.5 18.5 0 0 1-5.7-5.7A18.8 18.8 0 0 1 2.1 4.4 1.9 1.9 0 0 1 4 2.3h2.8a1.9 1.9 0 0 1 1.9 1.6c.12.9.35 1.8.68 2.65a1.9 1.9 0 0 1-.43 2L8 9.5a15.2 15.2 0 0 0 5.7 5.7l1-1a1.9 1.9 0 0 1 2-.42c.85.33 1.74.56 2.65.68A1.9 1.9 0 0 1 21 16.6Z"/>'),
  mail: S('<rect x="2.8" y="4.6" width="18.4" height="14.8" rx="2"/><path d="M3.4 6.2 12 12.6l8.6-6.4"/>'),
  parking: S('<rect x="3.2" y="3.2" width="17.6" height="17.6" rx="3.4"/><path d="M9.6 17V7.4h3.1a2.9 2.9 0 0 1 0 5.8H9.6"/>'),
  arrowRight: S('<path d="M4.5 12h15M13.4 6l6 6-6 6"/>'),
  check: S('<path d="M4.8 12.6l4.6 4.6L19.2 7"/>'),
  chart: S('<path d="M3.4 20.6h17.2"/><rect x="4.6" y="12" width="3.6" height="6.4" rx="1.1"/><rect x="10.2" y="7.6" width="3.6" height="10.8" rx="1.1"/><rect x="15.8" y="3.6" width="3.6" height="14.8" rx="1.1"/>'),
  target: S('<circle cx="12" cy="12" r="8.6"/><circle cx="12" cy="12" r="4.9"/><circle cx="12" cy="12" r="1.3"/>'),
  refresh: S('<path d="M20.4 11.2A8.6 8.6 0 0 0 5.6 6.4L3.4 8.6"/><path d="M3.6 12.8a8.6 8.6 0 0 0 14.8 4.8l2.2-2.2"/><path d="M3.4 4v4.6H8M20.6 20v-4.6H16"/>'),
  scale: S('<path d="M12 3.6v16.8M7 20.4h10"/><path d="M4.6 8.4 12 5.6l7.4 2.8"/><path d="M2.4 13.4 4.6 8.4l2.2 5a2.5 2.5 0 0 1-4.4 0ZM17.2 13.4l2.2-5 2.2 5a2.5 2.5 0 0 1-4.4 0Z"/>'),
  star: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.6l2.9 5.9 6.5.95-4.7 4.6 1.11 6.5L12 17.5l-5.81 3.05L7.3 14.05 2.6 9.45l6.5-.95L12 2.6Z"/></svg>`,
  quote: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9.4 5.4C6.2 6.6 4 9.6 4 13.2v5.4h6.6V12H7.4c0-2.1 1-3.6 2.9-4.4l-.9-2.2Zm9.6 0c-3.2 1.2-5.4 4.2-5.4 7.8v5.4H20V12h-3.2c0-2.1 1-3.6 2.9-4.4L19 5.4Z"/></svg>`,
  menu: S('<path d="M3.5 7h17M3.5 12h17M3.5 17h17"/>'),
  users3: S('<circle cx="12" cy="8" r="3.4"/><path d="M5.6 20a6.4 6.4 0 0 1 12.8 0"/>'),
  personSimple: S('<circle cx="12" cy="5.6" r="2.6"/><path d="M12 8.6v6.2M12 14.8 8.6 21M12 14.8 15.4 21M8 11h8"/>'),
  book: S('<path d="M4 4.8A1.8 1.8 0 0 1 5.8 3H19a1 1 0 0 1 1 1v14.4a1 1 0 0 1-1 1H5.8A1.8 1.8 0 0 0 4 21.2V4.8Z"/><path d="M4 18.4A1.8 1.8 0 0 1 5.8 16.6H20"/>'),
  handshake: S('<path d="M11.4 6.6 8.8 9.2a1.8 1.8 0 0 0 0 2.6 1.8 1.8 0 0 0 2.6 0l1.4-1.4 3.4 3.4a1.7 1.7 0 0 1-2.4 2.4l-.6-.6"/><path d="M13.2 15.6a1.7 1.7 0 1 1-2.4 2.4l-.6-.6M10.2 17.4a1.7 1.7 0 1 1-2.4 2.4"/><path d="M2.6 8.4 6 5.2l4 1 3.4-1 4.2 1.4 3.8-1.2M2.6 8.4l3.6 3.8M21.4 5.4l-3 8"/>'),
};

export const stars = (n = 5) =>
  `<span class="stars" role="img" aria-label="${n} out of 5 stars">${I.star.repeat(n)}</span>`;