const { useState, useEffect, useMemo, useRef } = React;

/* ═══════════════════════════════════════════════════════════════
   DIGITAL ALPHA REPORT — Unified Site v1
   Complete 39-page microsite with client-side routing
   Design: Playfair Display / DM Sans / JetBrains Mono
   Palette: #0a0c10 / #c9a84c / #4a7cff / #34d399
   ═══════════════════════════════════════════════════════════════ */

// ─── Shared Data ───
const ETF_DB = [
  { ticker:"IBIT",name:"iShares Bitcoin Trust ETF",issuer:"BlackRock",cat:"Spot BTC",er:0.25,aum:70000,staking:false,custodian:"Coinbase",perf1y:32.1,vol:45e6,color:"#c9a84c" },
  { ticker:"FBTC",name:"Fidelity Wise Origin Bitcoin Fund",issuer:"Fidelity",cat:"Spot BTC",er:0.25,aum:18000,staking:false,custodian:"Fidelity Digital",perf1y:31.8,vol:12e6,color:"#4a7cff" },
  { ticker:"BITB",name:"Bitwise Bitcoin ETF",issuer:"Bitwise",cat:"Spot BTC",er:0.20,aum:4200,staking:false,custodian:"Coinbase",perf1y:32.3,vol:3.5e6,color:"#34d399" },
  { ticker:"ARKB",name:"ARK 21Shares Bitcoin ETF",issuer:"ARK/21Shares",cat:"Spot BTC",er:0.21,aum:4800,staking:false,custodian:"Coinbase",perf1y:32.0,vol:4.2e6,color:"#f59e0b" },
  { ticker:"GBTC",name:"Grayscale Bitcoin Trust",issuer:"Grayscale",cat:"Spot BTC",er:1.50,aum:15000,staking:false,custodian:"Coinbase",perf1y:30.2,vol:8e6,color:"#6b7280" },
  { ticker:"BTC",name:"Grayscale Bitcoin Mini Trust",issuer:"Grayscale",cat:"Spot BTC",er:0.15,aum:3800,staking:false,custodian:"Coinbase",perf1y:32.5,vol:2.8e6,color:"#a78bfa" },
  { ticker:"HODL",name:"VanEck Bitcoin ETF",issuer:"VanEck",cat:"Spot BTC",er:0.20,aum:1200,staking:false,custodian:"Gemini",perf1y:31.9,vol:1.5e6,color:"#ec4899" },
  { ticker:"ETHA",name:"iShares Ethereum Trust ETF",issuer:"BlackRock",cat:"Spot ETH",er:0.25,aum:10500,staking:false,custodian:"Coinbase",perf1y:12.5,vol:8.5e6,color:"#4a7cff" },
  { ticker:"FETH",name:"Fidelity Ethereum Fund",issuer:"Fidelity",cat:"Spot ETH",er:0.25,aum:2800,staking:false,custodian:"Fidelity Digital",perf1y:12.3,vol:3.2e6,color:"#34d399" },
  { ticker:"ETHE",name:"Grayscale Ethereum Trust",issuer:"Grayscale",cat:"Spot ETH",er:2.50,aum:4200,staking:false,custodian:"Coinbase",perf1y:9.8,vol:2.1e6,color:"#6b7280" },
  { ticker:"ETHW",name:"Grayscale ETH Staking ETF",issuer:"Grayscale",cat:"Staking",er:0.25,aum:800,staking:true,yield:2.5,custodian:"Coinbase",perf1y:null,vol:9e5,color:"#34d399" },
  { ticker:"BSOL",name:"Bitwise Solana Staking ETF",issuer:"Bitwise",cat:"Staking",er:0.20,aum:450,staking:true,yield:6.74,custodian:"Coinbase",perf1y:null,vol:1.8e6,color:"#a78bfa" },
  { ticker:"SOLQ",name:"Franklin Solana ETF",issuer:"Franklin",cat:"Spot SOL",er:0.19,aum:280,staking:true,yield:5.8,custodian:"Coinbase",perf1y:null,vol:9.5e5,color:"#4a7cff" },
  { ticker:"BITW",name:"Bitwise 10 Crypto Index",issuer:"Bitwise",cat:"Index",er:2.50,aum:2100,staking:false,custodian:"Coinbase",perf1y:24.5,vol:8e5,color:"#f59e0b" },
  { ticker:"WGMI",name:"Valkyrie Bitcoin Miners ETF",issuer:"CoinShares",cat:"Equity",er:0.75,aum:320,staking:false,custodian:"N/A",perf1y:18.7,vol:2.2e6,color:"#ec4899" },
];

const HUBS = [
  { id:"learn",label:"Learn",tag:"LEARN",color:"#34d399",subtitle:"Understand the landscape",
    pages:[{id:"etf-101",title:"Crypto ETFs 101",desc:"Complete beginner's guide",badge:"101"},
           {id:"how-spot-works",title:"How Spot ETFs Work",desc:"Under the hood mechanics",badge:"201"},
           {id:"crypto-vs-etf",title:"Direct Crypto vs. ETF",desc:"When each approach wins",badge:"101"},
           {id:"glossary",title:"Crypto ETF Glossary",desc:"24 essential terms defined",badge:"REF"},
           {id:"crypto-history",title:"History of Crypto ETFs",desc:"2013 → 2026 timeline",badge:"101"},
           {id:"btc-halving",title:"Bitcoin Halving Cycles",desc:"Supply shock mechanics",badge:"201"},
           {id:"staking",title:"Staking Yield ETFs",desc:"The new income frontier",badge:"201"}] },
  { id:"analyze",label:"Analyze",tag:"ANALYZE",color:"#4a7cff",subtitle:"Research the market & products",
    pages:[{id:"etf-compare",title:"ETF Comparison Engine",desc:"Head-to-head crypto ETF analysis",badge:"TOOL"},
           {id:"cheat-sheet",title:"ETF Cheat Sheet",desc:"Every ETF at a glance",badge:"REF"},
           {id:"fee-calc",title:"Fee Impact Calculator",desc:"Compound expense ratio modeling",badge:"TOOL"},
           {id:"flow-tracker",title:"ETF Flow Tracker",desc:"Cumulative flows with annotations",badge:"TOOL"},
           {id:"etf-pipeline",title:"2026-2027 ETF Pipeline",desc:"91+ pending applications"},
           {id:"macro",title:"Macro Forces 2026",desc:"Dollar debasement & Fed scenarios",badge:"301"},
           {id:"regulatory",title:"Regulatory Roadmap",desc:"GENIUS Act & beyond"}] },
  { id:"build",label:"Build",tag:"BUILD",color:"#c9a84c",subtitle:"Construct the portfolio",
    pages:[{id:"1-5-10",title:"The 1-5-10 Model",desc:"Risk-tiered crypto sizing"},
           {id:"risk-framework",title:"Risk Contribution Framework",desc:"Why 5% ≠ 5% of risk"},
           {id:"portfolio-builder",title:"Model Portfolio Builder",desc:"Crypto sleeve construction",badge:"TOOL"},
           {id:"monte-carlo",title:"Monte Carlo Simulator",desc:"1,000 probability paths for portfolios",badge:"TOOL"},
           {id:"stress-test",title:"Risk Stress Tester",desc:"Historical drawdown simulations",badge:"TOOL"},
           {id:"benchmark",title:"Advisor Benchmarking",desc:"Compare vs. survey peers",badge:"TOOL"},
           {id:"impl-guide",title:"Implementation Guide",desc:"IPS, accounts, rebalancing, platforms",badge:"NEW"},
           {id:"tax-harvester",title:"Tax-Loss Harvesting Calculator",desc:"Estimate annual tax savings from crypto volatility",badge:"TOOL"},
           {id:"tax-strategies",title:"Crypto Tax Strategies",desc:"ETF vs. direct tax alpha",badge:"201"},
           {id:"stablecoins",title:"Stablecoin Revolution",desc:"GENIUS Act & $200B market",badge:"201"}] },
  { id:"implement",label:"Implement",tag:"IMPLEMENT",color:"#f59e0b",subtitle:"Execute with clients",
    pages:[{id:"playbook",title:"Client Conversation Playbook",desc:"Scripts for 5 archetypes"},
           {id:"proposal-gen",title:"Client Proposal Generator",desc:"Generate allocation proposals",badge:"TOOL"},
           {id:"retirement-seq",title:"Retirement Sequence Analyzer",desc:"Crypto crash impact on retirees",badge:"TOOL"},
           {id:"case-studies",title:"Advisor Case Studies",desc:"4 real-world implementation stories",badge:"NEW"},
           {id:"compliance",title:"Compliance Checklist",desc:"Platform approval workflow"},
           {id:"due-diligence",title:"Due Diligence Bank",desc:"20 questions with tracker"},
           {id:"interviews",title:"Expert Interviews",desc:"Timestamped takeaways",badge:"CE"},
           {id:"webinars",title:"Webinar Archive",desc:"Recordings & CE credits",badge:"CE"},
           {id:"tokenization",title:"Tokenization & RWAs",desc:"$36B → $2T opportunity",badge:"301"},
           {id:"ai-crypto",title:"AI × Crypto Convergence",desc:"The next frontier",badge:"301"}] },
];

const fmtM = n => n >= 1e3 ? `$${(n/1e3).toFixed(1)}B` : `$${n}M`;
const fmtD = n => { if(Math.abs(n)>=1e6) return `$${(n/1e6).toFixed(2)}M`; if(Math.abs(n)>=1e3) return `$${(n/1e3).toFixed(1)}K`; return `$${n.toFixed(0)}`; };
const fmtV = n => n >= 1e6 ? `${(n/1e6).toFixed(1)}M` : `${(n/1e3).toFixed(0)}K`;

// ─── Massive CSS ───
const css = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=DM+Sans:wght@300;400;500;600;700&family=JetBrains+Mono:wght@300;400;500&display=swap');
:root{--bg:#0a0c10;--bg2:#111318;--card:#161921;--card2:#1c2029;--gold:#c9a84c;--gold2:#e4cc7a;--blue:#4a7cff;--green:#34d399;--red:#f87171;--amber:#f59e0b;--purple:#a78bfa;--txt:#f0ede6;--txt2:#9ca3af;--txt3:#6b7280;--bdr:#222630;--bdr2:#2a2f3a}
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'DM Sans',sans-serif;background:var(--bg);color:var(--txt);-webkit-font-smoothing:antialiased}
.site::before{content:'';position:fixed;inset:0;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E");pointer-events:none;z-index:9999}

/* Nav */
.nav{position:fixed;top:0;left:0;right:0;z-index:1000;height:56px;background:rgba(10,12,16,0.92);backdrop-filter:blur(20px);border-bottom:1px solid var(--bdr);display:flex;align-items:center;justify-content:space-between;padding:0 1.5rem;transition:all .3s}
.nav-brand{display:flex;align-items:center;gap:.6rem;cursor:pointer}
.nav-icon{width:30px;height:30px;background:linear-gradient(135deg,var(--gold),var(--gold2));border-radius:5px;display:flex;align-items:center;justify-content:center;font-family:'Playfair Display',serif;font-weight:900;font-size:13px;color:var(--bg)}
.nav-name{font-family:'Playfair Display',serif;font-weight:700;font-size:.88rem}
.nav-name span{color:var(--gold)}
.nav-links{display:flex;align-items:center;gap:0;height:100%}
.nav-link{position:relative;height:100%;display:flex;align-items:center;padding:0 .85rem;font-size:.72rem;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:var(--txt2);cursor:pointer;border:none;background:none;font-family:'DM Sans',sans-serif;transition:color .2s}
.nav-link:hover,.nav-link.active{color:var(--gold)}
.nav-link.active::after{content:'';position:absolute;bottom:0;left:.5rem;right:.5rem;height:2px;background:var(--gold)}
.nav-cta{background:linear-gradient(135deg,var(--gold),var(--gold2));color:var(--bg);padding:.35rem 1rem;border-radius:4px;font-weight:700;font-size:.7rem;letter-spacing:.06em;text-transform:uppercase;border:none;cursor:pointer;font-family:'DM Sans',sans-serif;margin-left:.5rem}
.hamburger{display:none;width:34px;height:34px;border:1px solid var(--bdr);border-radius:6px;background:none;cursor:pointer;flex-direction:column;align-items:center;justify-content:center;gap:4px}
.hamburger span{display:block;width:16px;height:2px;background:var(--txt2);border-radius:1px;transition:all .3s}

/* Mega */
.mega{position:fixed;top:56px;left:0;right:0;z-index:999;background:rgba(17,19,24,0.97);backdrop-filter:blur(24px);border-bottom:1px solid var(--bdr);padding:1.5rem 2rem;opacity:0;transform:translateY(-6px);pointer-events:none;transition:all .25s}
.mega.open{opacity:1;transform:translateY(0);pointer-events:auto}
.mega-inner{max-width:1100px;margin:0 auto}
.mega-tag{font-family:'JetBrains Mono',monospace;font-size:.6rem;font-weight:600;letter-spacing:.1em;padding:.15rem .5rem;border-radius:3px;border:1px solid}
.mega-title{font-family:'Playfair Display',serif;font-size:1.15rem;font-weight:700;margin-left:.6rem}
.mega-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:.6rem;margin-top:1rem}
.mega-item{padding:.8rem 1rem;border-radius:8px;border:1px solid transparent;cursor:pointer;transition:all .2s}
.mega-item:hover{background:var(--card);border-color:var(--bdr)}
.mega-item-title{font-weight:600;font-size:.84rem;color:var(--txt);transition:color .2s}
.mega-item:hover .mega-item-title{color:var(--gold)}
.mega-item-desc{font-size:.74rem;color:var(--txt3);margin-top:.1rem}
.mega-item-badge{font-family:'JetBrains Mono',monospace;font-size:.55rem;font-weight:600;padding:.08rem .4rem;border-radius:3px;background:rgba(201,168,76,.1);color:var(--gold);margin-left:.4rem;vertical-align:middle}

/* Content */
.content{margin-top:56px;min-height:calc(100vh - 56px)}
.page{max-width:1100px;margin:0 auto;padding:2rem 1.5rem}

/* Shared */
.tag{font-family:'JetBrains Mono',monospace;font-size:.66rem;color:var(--gold);letter-spacing:.12em;text-transform:uppercase;margin-bottom:.6rem}
.title{font-family:'Playfair Display',serif;font-size:clamp(1.6rem,3.5vw,2.6rem);font-weight:900;line-height:1.1;margin-bottom:.6rem;letter-spacing:-.02em}
.title em{font-style:italic;background:linear-gradient(135deg,var(--gold),var(--gold2));-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.sub{font-size:.9rem;color:var(--txt2);line-height:1.7;max-width:600px;margin-bottom:2rem}
.card{background:var(--card);border:1px solid var(--bdr);border-radius:12px;padding:1.25rem;transition:all .3s}
.card:hover{border-color:var(--bdr2)}
.stat-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:.75rem;margin-bottom:1.5rem}
.stat{background:var(--card);border:1px solid var(--bdr);border-radius:10px;padding:1rem}
.stat-v{font-family:'JetBrains Mono',monospace;font-size:1.3rem;font-weight:700;color:var(--gold)}
.stat-l{font-size:.68rem;color:var(--txt3);margin-top:.15rem;text-transform:uppercase;letter-spacing:.06em}
.mono{font-family:'JetBrains Mono',monospace}
.btn{background:linear-gradient(135deg,var(--gold),var(--gold2));color:var(--bg);padding:.45rem 1.2rem;border-radius:5px;font-weight:700;font-size:.78rem;border:none;cursor:pointer;font-family:'DM Sans',sans-serif;transition:transform .2s}
.btn:hover{transform:scale(1.03)}
.btn:disabled{opacity:.4;cursor:not-allowed;transform:none}
.btn-outline{background:none;border:1px solid var(--bdr);color:var(--txt2);padding:.4rem 1rem;border-radius:5px;font-size:.78rem;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .2s}
.btn-outline:hover{border-color:var(--gold);color:var(--gold)}
.insight{background:var(--card);border:1px solid var(--bdr);border-left:3px solid var(--gold);border-radius:0 10px 10px 0;padding:1.15rem 1.3rem;margin:1.5rem 0}
.insight p{font-size:.88rem;color:var(--txt2);line-height:1.8}
.insight strong{color:var(--txt)}

/* Slider */
.sl{width:100%;-webkit-appearance:none;height:4px;border-radius:2px;background:var(--bdr);outline:none}
.sl::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;border-radius:50%;background:var(--gold);cursor:pointer;border:2px solid var(--bg)}
.sl-row{margin-bottom:1.15rem}
.sl-h{display:flex;justify-content:space-between;margin-bottom:.35rem}
.sl-l{font-size:.8rem;color:var(--txt2)}
.sl-v{font-family:'JetBrains Mono',monospace;font-size:.82rem;color:var(--gold);font-weight:700}

/* Table */
.tbl-wrap{overflow-x:auto;border:1px solid var(--bdr);border-radius:12px;background:var(--card)}
.tbl{width:100%;border-collapse:collapse;font-size:.8rem;min-width:700px}
.tbl th{text-align:left;padding:.6rem .7rem;font-family:'JetBrains Mono',monospace;font-size:.62rem;color:var(--txt3);letter-spacing:.06em;text-transform:uppercase;border-bottom:1px solid var(--bdr);cursor:pointer;user-select:none;white-space:nowrap}
.tbl th:hover{color:var(--gold)}
.tbl td{padding:.55rem .7rem;border-bottom:1px solid var(--card2);color:var(--txt2);white-space:nowrap}
.tbl tr:hover td{background:rgba(255,255,255,.015)}
.tbl .ticker{font-family:'JetBrains Mono',monospace;font-weight:700;font-size:.82rem;color:var(--txt)}
.up{color:var(--green)}.down{color:var(--red)}

/* Filters */
.filters{display:flex;gap:.35rem;flex-wrap:wrap;margin-bottom:1rem}
.filter{padding:.3rem .7rem;border:1px solid var(--bdr);border-radius:5px;font-size:.7rem;font-weight:600;color:var(--txt2);cursor:pointer;background:none;font-family:'DM Sans',sans-serif;transition:all .2s}
.filter:hover,.filter.on{border-color:var(--gold);color:var(--gold);background:rgba(201,168,76,.06)}
.search{background:var(--card);border:1px solid var(--bdr);border-radius:8px;padding:.5rem .85rem;color:var(--txt);font-size:.82rem;font-family:'DM Sans',sans-serif;outline:none;flex:1;min-width:180px;transition:border-color .3s}
.search:focus{border-color:var(--gold)}
.search::placeholder{color:var(--txt3)}

/* Hub landing */
.hub-hero{padding:3rem 0 2rem}
.hub-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:.75rem}
.hub-card{background:var(--card);border:1px solid var(--bdr);border-radius:12px;padding:1.25rem;cursor:pointer;border-top:3px solid;transition:all .3s}
.hub-card:hover{transform:translateY(-3px);border-color:var(--bdr2)}
.hub-card-tag{font-family:'JetBrains Mono',monospace;font-size:.6rem;letter-spacing:.1em;text-transform:uppercase;margin-bottom:.4rem}
.hub-card-title{font-weight:700;font-size:.9rem;margin-bottom:.15rem}
.hub-card-desc{font-size:.76rem;color:var(--txt3)}
.hub-card-badge{font-family:'JetBrains Mono',monospace;font-size:.55rem;padding:.1rem .4rem;border-radius:3px;background:rgba(201,168,76,.1);color:var(--gold);margin-left:.3rem}

/* Footer */
.footer{border-top:1px solid var(--bdr);background:var(--bg2);padding:3rem 1.5rem 1.5rem}
.footer-inner{max-width:1100px;margin:0 auto}
.footer-grid{display:grid;grid-template-columns:1.5fr repeat(3,1fr);gap:2rem;margin-bottom:2rem}
.footer-brand{font-family:'Playfair Display',serif;font-weight:700;font-size:1rem;margin-bottom:.5rem}
.footer-brand span{color:var(--gold)}
.footer-desc{font-size:.78rem;color:var(--txt3);line-height:1.7;margin-bottom:.75rem}
.footer-nl{display:flex;gap:.4rem}
.footer-nl input{flex:1;background:var(--bg);border:1px solid var(--bdr);border-radius:5px;padding:.45rem .75rem;color:var(--txt);font-size:.78rem;font-family:'DM Sans',sans-serif;outline:none}
.footer-nl input::placeholder{color:var(--txt3)}
.footer-nl input:focus{border-color:var(--gold)}
.footer-nl button{background:linear-gradient(135deg,var(--gold),var(--gold2));border:none;border-radius:5px;padding:.45rem .9rem;color:var(--bg);font-weight:700;font-size:.7rem;cursor:pointer;font-family:'DM Sans',sans-serif;white-space:nowrap}
.footer-col-t{font-family:'JetBrains Mono',monospace;font-size:.62rem;font-weight:600;color:var(--gold);letter-spacing:.1em;text-transform:uppercase;margin-bottom:.6rem}
.footer-link{display:block;font-size:.78rem;color:var(--txt3);margin-bottom:.35rem;cursor:pointer;transition:color .2s}
.footer-link:hover{color:var(--gold)}
.footer-bottom{border-top:1px solid var(--bdr);padding-top:1.25rem;display:flex;justify-content:space-between;flex-wrap:wrap;gap:1rem}
.footer-copy{font-size:.68rem;color:var(--txt3);font-family:'JetBrains Mono',monospace}
.footer-disc{font-size:.65rem;color:var(--txt3);opacity:.6;max-width:550px;line-height:1.65}

/* Responsive */
@media(max-width:1024px){.nav-links{display:none}.hamburger{display:flex}}
@media(max-width:768px){.footer-grid{grid-template-columns:1fr}.stat-grid{grid-template-columns:repeat(2,1fr)}}
`;

// ═══════════════════════════════════════════════════════════
//  PAGES
// ═══════════════════════════════════════════════════════════

// ─── Home Page ───
function HomePage({ nav }) {
  const [emailFocus, setEmailFocus] = useState(false);
  const totalPages = HUBS.reduce((s,h) => s + h.pages.length, 0);
  const toolCount = HUBS.reduce((s,h) => s + h.pages.filter(p=>p.badge==="TOOL").length, 0);

  const journeySteps = HUBS.map((h,i) => ({
    ...h, step:i+1,
    icon:["📚","🔍","🏗️","🚀"][i],
    preview: h.pages.slice(0,3).map(p=>p.title),
    stat:[
      {v:"7 guides",l:"from 101 → 301"},
      {v:"7 tools",l:"data & comparison"},
      {v:"7 frameworks",l:"allocation & risk"},
      {v:"7 resources",l:"scripts & CE credits"},
    ][i]
  }));

  const featuredTools = [
    { id:"etf-compare",title:"ETF Comparison Engine",desc:"Search, filter, and compare every crypto ETF head-to-head. Select up to 3 for detailed analysis.",icon:"⚡",color:"var(--blue)",badge:"MOST POPULAR" },
    { id:"monte-carlo",title:"Monte Carlo Simulator",desc:"Run 1,000 probability paths. See the full range of outcomes for crypto-allocated portfolios.",icon:"◎",color:"var(--gold)",badge:"NEW" },
    { id:"proposal-gen",title:"Client Proposal Generator",desc:"Input client age, risk tolerance, and portfolio size. Get a ready-to-present crypto allocation proposal.",icon:"📋",color:"var(--amber)",badge:"NEW" },
    { id:"tax-harvester",title:"Tax-Loss Harvesting Calculator",desc:"Estimate annual tax savings from crypto volatility. ETF swap pairs and wash sale analysis included.",icon:"◆",color:"var(--green)",badge:"NEW" },
  ];
  const latestResearch = [
    {id:"staking",title:"Staking ETFs: The New Income Frontier",desc:"SOL yields 6.74%. ETH yields 2.5%. A fundamentally different income source.",tag:"NEW",color:"var(--green)"},
    {id:"etf-pipeline",title:"91+ ETF Applications: What's Coming",desc:"From leveraged products to tokenized RWA funds — the 2026-2027 pipeline.",tag:"ANALYSIS",color:"var(--blue)"},
    {id:"risk-framework",title:"Why 5% Allocation ≠ 5% Risk",desc:"Morningstar's key insight: crypto's disproportionate risk contribution changes the math.",tag:"FRAMEWORK",color:"var(--amber)"},
  ];

  return (
    <div>
      {/* ── HERO ── */}
      <div style={{position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse 80% 50% at 50% -20%, rgba(201,168,76,.08) 0%, transparent 70%)"}} />
        <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse 60% 40% at 80% 100%, rgba(74,124,255,.05) 0%, transparent 60%)"}} />
        <div style={{maxWidth:1100,margin:"0 auto",padding:"5rem 1.5rem 3rem",position:"relative"}}>
          <div style={{display:"inline-flex",alignItems:"center",gap:".5rem",padding:".3rem .8rem .3rem .4rem",background:"rgba(201,168,76,.08)",border:"1px solid rgba(201,168,76,.15)",borderRadius:20,marginBottom:"1.5rem"}}>
            <span style={{width:6,height:6,borderRadius:"50%",background:"var(--green)",animation:"pulse 2s infinite"}} />
            <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:".65rem",color:"var(--gold)",letterSpacing:".06em"}}>UPDATED {SITE_DATA.lastUpdated.toUpperCase()} · {totalPages} PAGES · {toolCount} INTERACTIVE TOOLS</span>
          </div>
          <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(2rem,5vw,3.4rem)",fontWeight:900,lineHeight:1.05,letterSpacing:"-.03em",maxWidth:800,marginBottom:"1.25rem"}}>
            The Financial Advisor's Complete Guide to{" "}
            <span style={{fontStyle:"italic",background:"linear-gradient(135deg, var(--gold), var(--gold2))",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Crypto ETFs</span>
          </h1>
          <p style={{fontSize:"1.05rem",color:"var(--txt2)",lineHeight:1.75,maxWidth:620,marginBottom:"2rem"}}>
            Institutional-quality research, interactive allocation tools, and ready-to-use client frameworks — purpose-built for advisors navigating the $135B+ crypto ETF landscape.
          </p>
          <div style={{display:"flex",gap:".75rem",alignItems:"center",flexWrap:"wrap",marginBottom:"3rem"}}>
            <button className="btn" style={{padding:".6rem 1.6rem",fontSize:".85rem"}} onClick={() => nav("quiz")}>Find My Starting Point →</button>
            <button className="btn-outline" style={{padding:".55rem 1.4rem",fontSize:".85rem"}} onClick={() => nav("journey")}>Full Journey Map</button>
            <button className="btn-outline" style={{padding:".55rem 1.4rem",fontSize:".85rem"}} onClick={() => nav("etf-compare")}>Explore the Tools</button>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"1px",background:"var(--bdr)",borderRadius:12,overflow:"hidden"}}>
            {[{v:SITE_DATA.totalAUM,l:"Crypto ETF AUM",sub:"across 30+ products"},{v:SITE_DATA.advisorsAllocating,l:"Advisors Allocating",sub:"up from 22% in 2024"},{v:SITE_DATA.topStakingYield,l:"Top Staking Yield",sub:"BSOL (Solana staking)"},{v:SITE_DATA.etfsExpected,l:"ETFs Expected by 2027",sub:"Bloomberg Intelligence"}].map(s => (
              <div key={s.l} style={{background:"var(--card)",padding:"1.25rem 1rem",textAlign:"center"}}>
                <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"1.5rem",fontWeight:700,color:"var(--gold)",marginBottom:".15rem"}}>{s.v}</div>
                <div style={{fontSize:".75rem",fontWeight:600,color:"var(--txt)",marginBottom:".1rem"}}>{s.l}</div>
                <div style={{fontSize:".66rem",color:"var(--txt3)"}}>{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── SOCIAL PROOF ── */}
      <div style={{borderTop:"1px solid var(--bdr)",borderBottom:"1px solid var(--bdr)",padding:"1.25rem 1.5rem",background:"var(--bg2)"}}>
        <div style={{maxWidth:1100,margin:"0 auto",display:"flex",alignItems:"center",justifyContent:"center",gap:"2.5rem",flexWrap:"wrap"}}>
          <span style={{fontSize:".68rem",color:"var(--txt3)",textTransform:"uppercase",letterSpacing:".1em",fontFamily:"'JetBrains Mono',monospace"}}>Data sources:</span>
          {["BlackRock","Fidelity","Bitwise","Grayscale","Morningstar","Bloomberg","CoinShares"].map(b => (
            <span key={b} style={{fontSize:".82rem",color:"var(--txt3)",fontWeight:600,opacity:.5}}>{b}</span>
          ))}
        </div>
      </div>

      {/* ── THE JOURNEY ── */}
      <div style={{maxWidth:1100,margin:"0 auto",padding:"4rem 1.5rem 3rem"}}>
        <div style={{textAlign:"center",marginBottom:"2.5rem"}}>
          <div className="tag" style={{display:"inline-block"}}>Your Advisor Journey</div>
          <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"1.6rem",fontWeight:900}}>From Zero to <span style={{fontStyle:"italic",color:"var(--gold)"}}>Confident Allocator</span></h2>
          <p style={{fontSize:".88rem",color:"var(--txt2)",maxWidth:550,margin:".5rem auto 0"}}>Four stages. {totalPages} pages. Everything you need to add crypto ETFs to your practice with confidence.</p>
        </div>

        {/* Journey timeline — horizontal connector */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:0,marginBottom:"1rem",position:"relative"}}>
          {/* Connecting line */}
          <div style={{position:"absolute",top:24,left:"12.5%",right:"12.5%",height:2,background:"linear-gradient(to right, #34d399, #4a7cff, #c9a84c, #f59e0b)",opacity:.3,zIndex:0}} />
          {journeySteps.map((s,i) => (
            <div key={s.id} style={{textAlign:"center",position:"relative",zIndex:1}}>
              <div style={{width:48,height:48,borderRadius:"50%",background:"var(--card)",border:`3px solid ${s.color}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.2rem",margin:"0 auto .6rem",cursor:"pointer",transition:"all .2s"}} onClick={() => nav(s.id)}>
                {s.icon}
              </div>
              <div className="mono" style={{fontSize:".58rem",color:s.color,letterSpacing:".1em",fontWeight:700,marginBottom:".15rem"}}>{s.tag}</div>
              <div style={{fontWeight:700,fontSize:".88rem",marginBottom:".2rem"}}>{s.label}</div>
              <div style={{fontSize:".72rem",color:"var(--txt3)"}}>{s.subtitle}</div>
            </div>
          ))}
        </div>
        <div style={{textAlign:"center",marginTop:"1.25rem"}}>
          <button className="btn" onClick={() => nav("journey")} style={{padding:".55rem 1.6rem"}}>View Full Journey Map →</button>
        </div>
      </div>

      {/* ── FEATURED TOOLS ── */}
      <div style={{borderTop:"1px solid var(--bdr)",background:"var(--bg2)"}}>
        <div style={{maxWidth:1100,margin:"0 auto",padding:"3.5rem 1.5rem"}}>
          <div style={{display:"flex",alignItems:"flex-end",justifyContent:"space-between",marginBottom:"1.5rem",flexWrap:"wrap",gap:"1rem"}}>
            <div>
              <div className="tag">Interactive Tools</div>
              <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"1.6rem",fontWeight:900}}>Build Conviction with <span style={{fontStyle:"italic",color:"var(--gold)"}}>Real Data</span></h2>
            </div>
            <span style={{fontSize:".78rem",color:"var(--txt3)",cursor:"pointer"}} onClick={() => nav("analyze")}>View all tools →</span>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:".75rem"}}>
            {featuredTools.map(t => (
              <div key={t.id} className="card" style={{cursor:"pointer",position:"relative",overflow:"hidden"}} onClick={() => nav(t.id)}>
                <div style={{position:"absolute",top:0,right:0,width:120,height:120,background:`radial-gradient(circle, ${t.color}10, transparent 70%)`,borderRadius:"0 12px 0 0"}} />
                <div style={{position:"relative"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:".6rem"}}>
                    <span style={{width:36,height:36,borderRadius:8,background:t.color+"15",border:`1px solid ${t.color}30`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1rem",color:t.color}}>{t.icon}</span>
                    <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:".52rem",fontWeight:600,color:t.color,letterSpacing:".08em",padding:".15rem .45rem",background:t.color+"10",border:`1px solid ${t.color}25`,borderRadius:3}}>{t.badge}</span>
                  </div>
                  <div style={{fontWeight:700,fontSize:".95rem",marginBottom:".25rem"}}>{t.title}</div>
                  <div style={{fontSize:".82rem",color:"var(--txt2)",lineHeight:1.6}}>{t.desc}</div>
                  <div style={{marginTop:".75rem",fontSize:".76rem",color:t.color,fontWeight:600}}>Launch tool →</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── LATEST RESEARCH ── */}
      <div style={{maxWidth:1100,margin:"0 auto",padding:"3.5rem 1.5rem"}}>
        <div style={{display:"flex",alignItems:"flex-end",justifyContent:"space-between",marginBottom:"1.5rem",flexWrap:"wrap",gap:"1rem"}}>
          <div>
            <div className="tag">Latest Research</div>
            <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"1.6rem",fontWeight:900}}>What's <span style={{fontStyle:"italic",color:"var(--gold)"}}>New</span></h2>
          </div>
          <span style={{fontSize:".78rem",color:"var(--txt3)",cursor:"pointer"}} onClick={() => nav("learn")}>View all research →</span>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:".75rem"}}>
          {latestResearch.map(r => (
            <div key={r.id} className="card" style={{cursor:"pointer",borderLeft:`3px solid ${r.color}`}} onClick={() => nav(r.id)}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:".4rem"}}>
                <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:".55rem",fontWeight:600,color:r.color,letterSpacing:".08em"}}>{r.tag}</span>
              </div>
              <div style={{fontWeight:700,fontSize:".9rem",marginBottom:".25rem"}}>{r.title}</div>
              <div style={{fontSize:".8rem",color:"var(--txt2)",lineHeight:1.6}}>{r.desc}</div>
              <div style={{marginTop:".6rem",fontSize:".74rem",color:r.color,fontWeight:600}}>Read →</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── NEWSLETTER CTA ── */}
      <div style={{borderTop:"1px solid var(--bdr)",background:"var(--bg2)"}}>
        <div style={{maxWidth:1100,margin:"0 auto",padding:"3.5rem 1.5rem"}}>
          <div style={{background:"linear-gradient(135deg, rgba(201,168,76,.08), rgba(201,168,76,.02))",border:"1px solid rgba(201,168,76,.15)",borderRadius:16,padding:"2.5rem",textAlign:"center"}}>
            <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"1.4rem",fontWeight:900,marginBottom:".5rem"}}>Stay Ahead of the Curve</h2>
            <p style={{fontSize:".88rem",color:"var(--txt2)",maxWidth:450,margin:"0 auto .75rem"}}>Weekly digest of crypto ETF developments, new tool launches, and research updates.</p>
            <p style={{fontSize:".74rem",color:"var(--txt3)",marginBottom:"1.25rem"}}>Join 2,400+ advisors. Unsubscribe anytime.</p>
            <div style={{display:"flex",gap:".5rem",maxWidth:400,margin:"0 auto"}}>
              <input className="search" placeholder="you@advisory.com" style={{flex:1,background:"var(--bg)",border:`1px solid ${emailFocus?"var(--gold)":"var(--bdr)"}`}} onFocus={()=>setEmailFocus(true)} onBlur={()=>setEmailFocus(false)} />
              <button className="btn" style={{flexShrink:0}}>Subscribe</button>
            </div>
          </div>
        </div>
      </div>

      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}`}</style>
    </div>
  );
}

// ─── Journey Landing Page ───
function JourneyPage({ nav }) {
  const totalPages = HUBS.reduce((s,h) => s + h.pages.length, 0);
  const icons = ["📚","🔍","🏗️","🚀"];
  const actions = ["Learn the fundamentals","Analyze the market","Build your portfolio","Implement with clients"];
  const durations = ["~45 min","~50 min","~55 min","~40 min"];
  const outcomes = [
    "You'll understand what crypto ETFs are, how they work mechanically, the different types available, and how they compare to owning crypto directly. You'll have the vocabulary and foundational knowledge to discuss crypto ETFs with confidence.",
    "You'll know exactly which products exist, how they compare on fees, flows, and performance, what's in the regulatory pipeline, and what macro forces are driving the market. You'll have the data to back every recommendation.",
    "You'll have a risk-tiered allocation framework, a model portfolio, stress test results across 4 real crises, peer benchmarking data, and a tax strategy. You'll be ready to construct a crypto sleeve for any client profile.",
    "You'll have verbatim scripts for 5 client archetypes, a compliance-approved workflow, 20 due diligence questions answered, CE credits from expert webinars, and a forward-looking view on tokenization and AI convergence."
  ];
  const keyPages = [
    [{id:"etf-101",t:"Crypto ETFs 101",note:"Start here — the complete primer"},{id:"how-spot-works",t:"How Spot ETFs Work",note:"Under-the-hood mechanics"},{id:"staking",t:"Staking Yield ETFs",note:"The income angle"}],
    [{id:"etf-compare",t:"ETF Comparison Engine",note:"Interactive product analysis"},{id:"fee-calc",t:"Fee Impact Calculator",note:"Compound fee modeling"},{id:"macro",t:"Macro Forces 2026",note:"Fed, debasement, cycles"}],
    [{id:"1-5-10",t:"The 1-5-10 Model",note:"Core allocation framework"},{id:"portfolio-builder",t:"Model Portfolio Builder",note:"Construct your sleeve"},{id:"impl-guide",t:"Implementation Guide",note:"IPS, accounts, rebalancing, platforms"}],
    [{id:"playbook",t:"Client Playbook",note:"5 archetype scripts"},{id:"proposal-gen",t:"Proposal Generator",note:"Auto-generate client proposals"},{id:"retirement-seq",t:"Retirement Analyzer",note:"Sequence-of-returns risk"}],
  ];

  return (
    <div>
      {/* Hero */}
      <div style={{position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse 80% 50% at 50% -20%, rgba(201,168,76,.06) 0%, transparent 70%)"}} />
        <div style={{maxWidth:1100,margin:"0 auto",padding:"4rem 1.5rem 2.5rem",position:"relative",textAlign:"center"}}>
          <div style={{display:"inline-flex",alignItems:"center",gap:".5rem",padding:".3rem .8rem",background:"rgba(52,211,153,.08)",border:"1px solid rgba(52,211,153,.2)",borderRadius:20,marginBottom:"1.25rem"}}>
            <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:".65rem",color:"var(--green)",letterSpacing:".06em"}}>YOUR COMPLETE ROADMAP · {totalPages} PAGES · ~3 HOURS TOTAL</span>
          </div>
          <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(1.8rem,4vw,2.8rem)",fontWeight:900,lineHeight:1.1,maxWidth:700,margin:"0 auto 1rem"}}>
            The Advisor's Journey to{" "}
            <span style={{fontStyle:"italic",background:"linear-gradient(135deg, var(--gold), var(--gold2))",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Crypto Confidence</span>
          </h1>
          <p style={{fontSize:"1rem",color:"var(--txt2)",lineHeight:1.75,maxWidth:600,margin:"0 auto 2rem"}}>
            Four stages that take you from "I've heard of Bitcoin ETFs" to actively allocating crypto in client portfolios with full compliance approval, stress-tested frameworks, and ready-to-use conversation scripts.
          </p>

          {/* Journey progress bar */}
          <div style={{maxWidth:700,margin:"0 auto",display:"flex",alignItems:"center",gap:0}}>
            {HUBS.map((h,i) => (
              <React.Fragment key={h.id}>
                <div style={{display:"flex",flexDirection:"column",alignItems:"center",cursor:"pointer",position:"relative",zIndex:1}} onClick={()=>nav(h.id)}>
                  <div style={{width:52,height:52,borderRadius:"50%",background:"var(--card)",border:`3px solid ${h.color}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.3rem",transition:"all .25s",boxShadow:`0 0 20px ${h.color}15`}}>
                    {icons[i]}
                  </div>
                  <div className="mono" style={{fontSize:".56rem",color:h.color,letterSpacing:".1em",fontWeight:700,marginTop:".4rem"}}>{h.tag}</div>
                </div>
                {i < 3 && <div style={{flex:1,height:3,background:`linear-gradient(to right, ${h.color}60, ${HUBS[i+1].color}60)`,borderRadius:2}} />}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* ── FOUR STAGES ── */}
      <div style={{maxWidth:1100,margin:"0 auto",padding:"1rem 1.5rem 3rem"}}>
        {HUBS.map((h,i) => (
          <div key={h.id} style={{marginBottom:i<3?"3rem":0}}>
            {/* Stage header */}
            <div style={{display:"flex",alignItems:"center",gap:"1rem",marginBottom:"1.25rem"}}>
              <div style={{width:44,height:44,borderRadius:"50%",background:h.color+"15",border:`2px solid ${h.color}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.1rem",flexShrink:0}}>
                {icons[i]}
              </div>
              <div style={{flex:1}}>
                <div style={{display:"flex",alignItems:"center",gap:".75rem",marginBottom:".15rem"}}>
                  <span className="mono" style={{fontSize:".6rem",color:h.color,letterSpacing:".12em",fontWeight:700}}>STAGE {i+1}</span>
                  <span className="mono" style={{fontSize:".58rem",color:"var(--txt3)"}}>{durations[i]} · {h.pages.length} pages</span>
                </div>
                <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"1.35rem",fontWeight:800,lineHeight:1.2}}>
                  <span style={{color:h.color}}>{h.tag}:</span> {actions[i]}
                </h2>
              </div>
              <button className="btn-outline" style={{flexShrink:0}} onClick={()=>nav(h.id)}>Enter Stage →</button>
            </div>

            {/* Outcome */}
            <div style={{background:h.color+"08",border:`1px solid ${h.color}20`,borderRadius:10,padding:"1rem 1.25rem",marginBottom:"1rem"}}>
              <div className="mono" style={{fontSize:".55rem",color:h.color,letterSpacing:".1em",fontWeight:700,marginBottom:".3rem"}}>WHAT YOU'LL WALK AWAY WITH</div>
              <div style={{fontSize:".86rem",color:"var(--txt2)",lineHeight:1.7}}>{outcomes[i]}</div>
            </div>

            {/* Key pages grid */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:".6rem",marginBottom:".75rem"}}>
              {keyPages[i].map(p => (
                <div key={p.id} className="card" style={{cursor:"pointer",borderLeft:`3px solid ${h.color}`,padding:"1rem"}} onClick={()=>nav(p.id)}>
                  <div style={{fontWeight:700,fontSize:".86rem",marginBottom:".15rem"}}>{p.t}</div>
                  <div style={{fontSize:".76rem",color:"var(--txt3)"}}>{p.note}</div>
                </div>
              ))}
            </div>

            {/* All pages in this stage */}
            <div style={{display:"flex",flexWrap:"wrap",gap:".3rem"}}>
              {h.pages.map(p => (
                <span key={p.id} style={{fontSize:".72rem",color:"var(--txt3)",cursor:"pointer",padding:".2rem .6rem",background:"var(--card)",border:"1px solid var(--bdr)",borderRadius:4,transition:"all .2s"}} onClick={()=>nav(p.id)}
                  onMouseEnter={e=>{e.currentTarget.style.borderColor=h.color;e.currentTarget.style.color=h.color}}
                  onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--bdr)";e.currentTarget.style.color="var(--txt3)"}}>
                  {p.title} {p.badge && <span className="mono" style={{fontSize:".5rem",opacity:.6}}>·{p.badge}</span>}
                </span>
              ))}
            </div>

            {/* Connector arrow */}
            {i < 3 && (
              <div style={{textAlign:"center",padding:"1rem 0 0"}}>
                <div style={{display:"inline-flex",flexDirection:"column",alignItems:"center",gap:".15rem",color:"var(--txt3)",opacity:.3}}>
                  <div style={{width:2,height:20,background:"var(--bdr)"}} />
                  <span style={{fontSize:".7rem"}}>↓</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* ── BOTTOM CTA ── */}
      <div style={{borderTop:"1px solid var(--bdr)",background:"var(--bg2)"}}>
        <div style={{maxWidth:1100,margin:"0 auto",padding:"3rem 1.5rem",textAlign:"center"}}>
          <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"1.4rem",fontWeight:900,marginBottom:".5rem"}}>Ready to Begin?</h2>
          <p style={{fontSize:".88rem",color:"var(--txt2)",maxWidth:480,margin:"0 auto 1.25rem"}}>Start with the foundations and work your way through at your own pace. Every page builds on the last.</p>
          <div style={{display:"flex",gap:".75rem",justifyContent:"center",flexWrap:"wrap"}}>
            <button className="btn" style={{padding:".6rem 2rem"}} onClick={()=>nav("etf-101")}>Start Stage 1: Learn →</button>
            <button className="btn-outline" style={{padding:".55rem 1.5rem"}} onClick={()=>nav("etf-compare")}>Jump to Tools</button>
            <button className="btn-outline" style={{padding:".55rem 1.5rem"}} onClick={()=>nav("playbook")}>Skip to Implementation</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Hub Landing Page (enhanced) ───
function HubPage({ hub, nav }) {
  const tools = hub.pages.filter(p => p.badge === "TOOL");
  const articles = hub.pages.filter(p => p.badge !== "TOOL");
  const hubIdx = HUBS.findIndex(h => h.id === hub.id);
  const icons = ["📚","🔍","🏗️","🚀"];
  const actions = ["Learn the fundamentals","Analyze the market","Build your portfolio","Implement with clients"];
  return (
    <div className="page">
      <div style={{padding:"2rem 0 1rem"}}>
        <div style={{display:"flex",alignItems:"center",gap:".75rem",marginBottom:".75rem"}}>
          <div style={{width:40,height:40,borderRadius:"50%",background:hub.color+"15",border:`2px solid ${hub.color}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.1rem"}}>{icons[hubIdx]}</div>
          <div>
            <div style={{display:"inline-flex",alignItems:"center",gap:".5rem",padding:".2rem .6rem",background:hub.color+"12",border:`1px solid ${hub.color}25`,borderRadius:4}}>
              <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:".62rem",fontWeight:600,color:hub.color,letterSpacing:".1em"}}>STAGE {hubIdx+1} · {hub.tag} · {hub.pages.length} PAGES</span>
            </div>
          </div>
        </div>
        <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(1.6rem,3.5vw,2.4rem)",fontWeight:900,lineHeight:1.1,letterSpacing:"-.02em"}}>{actions[hubIdx]}</h1>
        {hub.subtitle && <p style={{fontSize:".92rem",color:"var(--txt2)",marginTop:".5rem"}}>{hub.subtitle}</p>}
      </div>

      {/* Journey breadcrumb */}
      <div style={{display:"flex",alignItems:"center",gap:".35rem",marginBottom:"1.5rem"}}>
        {HUBS.map((h,i) => (
          <React.Fragment key={h.id}>
            <span style={{fontSize:".68rem",fontWeight:h.id===hub.id?700:400,color:h.id===hub.id?h.color:"var(--txt3)",cursor:"pointer",padding:".2rem .5rem",background:h.id===hub.id?h.color+"12":"transparent",borderRadius:4,transition:"all .2s"}} onClick={()=>nav(h.id)}>{h.tag}</span>
            {i<3 && <span style={{color:"var(--txt3)",opacity:.3,fontSize:".6rem"}}>→</span>}
          </React.Fragment>
        ))}
      </div>

      {tools.length > 0 && (
        <div style={{marginBottom:"1.5rem"}}>
          <div className="mono" style={{fontSize:".62rem",color:hub.color,letterSpacing:".12em",marginBottom:".6rem"}}>INTERACTIVE TOOLS</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:".75rem"}}>
            {tools.map(p => (
              <div key={p.id} className="card" style={{borderLeft:`3px solid ${hub.color}`,cursor:"pointer"}} onClick={() => nav(p.id)}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:".15rem"}}>
                  <div style={{fontWeight:700,fontSize:".9rem"}}>{p.title}</div>
                  <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:".52rem",padding:".12rem .4rem",borderRadius:3,background:hub.color+"15",color:hub.color,fontWeight:600}}>TOOL</span>
                </div>
                <div style={{fontSize:".78rem",color:"var(--txt3)"}}>{p.desc}</div>
                <div style={{marginTop:".5rem",fontSize:".74rem",color:hub.color,fontWeight:600}}>Launch →</div>
              </div>
            ))}
          </div>
        </div>
      )}
      {articles.length > 0 && (
        <div>
          <div className="mono" style={{fontSize:".62rem",color:"var(--txt3)",letterSpacing:".12em",marginBottom:".6rem"}}>{tools.length > 0 ? "GUIDES & RESEARCH" : "ALL PAGES"}</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:".65rem"}}>
            {articles.map(p => (
              <div key={p.id} className="hub-card" style={{ borderTopColor: hub.color }} onClick={() => nav(p.id)}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <div className="hub-card-title">{p.title}</div>
                  {p.badge && <span className="hub-card-badge">{p.badge}</span>}
                </div>
                <div className="hub-card-desc">{p.desc}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Next stage prompt */}
      {hubIdx < 3 && (
        <div style={{marginTop:"2rem",padding:"1.25rem",background:HUBS[hubIdx+1].color+"08",border:`1px solid ${HUBS[hubIdx+1].color}20`,borderRadius:10,display:"flex",alignItems:"center",justifyContent:"space-between",cursor:"pointer"}} onClick={()=>nav(HUBS[hubIdx+1].id)}>
          <div>
            <div className="mono" style={{fontSize:".58rem",color:HUBS[hubIdx+1].color,letterSpacing:".1em",fontWeight:700}}>UP NEXT → STAGE {hubIdx+2}</div>
            <div style={{fontWeight:700,fontSize:".92rem",marginTop:".1rem"}}>{HUBS[hubIdx+1].tag}: {HUBS[hubIdx+1].subtitle}</div>
          </div>
          <div style={{fontSize:"1.2rem"}}>{icons[hubIdx+1]}</div>
        </div>
      )}
    </div>
  );
}

// ─── ETF Comparison Engine (Page 1.1) ───
function CompareEngine({ nav }) {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");
  const [sortK, setSortK] = useState("aum");
  const [sortD, setSortD] = useState(-1);
  const [sel, setSel] = useState([]);
  const [h2h, setH2h] = useState(false);

  const cats = ["All","Spot BTC","Spot ETH","Staking","Spot SOL","Index","Equity"];
  const filtered = useMemo(() => {
    let d = ETF_DB.filter(e => {
      const ms = !search || e.ticker.toLowerCase().includes(search.toLowerCase()) || e.name.toLowerCase().includes(search.toLowerCase());
      const mc = cat === "All" || e.cat === cat;
      return ms && mc;
    });
    d.sort((a, b) => ((a[sortK] ?? -Infinity) > (b[sortK] ?? -Infinity) ? 1 : -1) * sortD);
    return d;
  }, [search, cat, sortK, sortD]);

  const toggle = t => setSel(p => p.includes(t) ? p.filter(x => x !== t) : p.length < 3 ? [...p, t] : p);
  const selETFs = sel.map(t => ETF_DB.find(e => e.ticker === t)).filter(Boolean);
  const erCls = er => er <= 0.25 ? "up" : er >= 1 ? "down" : "";

  if (h2h && selETFs.length >= 2) {
    const metrics = [
      { l: "AUM", k: "aum", f: fmtM, b: "h" },
      { l: "Expense Ratio", k: "er", f: v => v+"%", b: "l" },
      { l: "1Y Return", k: "perf1y", f: v => v != null ? v+"%" : "—", b: "h" },
      { l: "Volume", k: "vol", f: fmtV, b: "h" },
      { l: "Custodian", k: "custodian", f: v => v, b: null },
      { l: "Staking Yield", k: "yield", f: v => v ? v+"%" : "—", b: "h" },
    ];
    return (
      <div className="page">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
          <h2 className="title" style={{ fontSize: "1.5rem", marginBottom: 0 }}>Head-to-Head</h2>
          <button className="btn-outline" onClick={() => setH2h(false)}>← Back</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${selETFs.length},1fr)`, gap: "1rem", marginBottom: "1.5rem" }}>
          {selETFs.map(e => (
            <div key={e.ticker} className="card" style={{ textAlign: "center", borderTop: `3px solid ${e.color}` }}>
              <div className="mono" style={{ fontSize: "1.4rem", fontWeight: 700 }}>{e.ticker}</div>
              <div style={{ fontSize: ".78rem", color: "var(--txt3)" }}>{e.issuer} · {e.cat}</div>
            </div>
          ))}
        </div>
        <div className="tbl-wrap">
          <table className="tbl" style={{ minWidth: 400 }}>
            <thead><tr><th>Metric</th>{selETFs.map(e => <th key={e.ticker}>{e.ticker}</th>)}</tr></thead>
            <tbody>
              {metrics.map(m => {
                const vals = selETFs.map(e => e[m.k]);
                const best = m.b === "h" ? Math.max(...vals.filter(v => v != null)) : m.b === "l" ? Math.min(...vals.filter(v => v != null)) : null;
                return (
                  <tr key={m.l}>
                    <td>{m.l}</td>
                    {selETFs.map(e => (
                      <td key={e.ticker} className="mono" style={{ color: best != null && e[m.k] === best ? "var(--green)" : "var(--txt2)", fontWeight: best != null && e[m.k] === best ? 700 : 400 }}>
                        {m.f(e[m.k])}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="tag" style={{color:"var(--blue)"}}>Analyze · Market Intelligence</div>
      <h1 className="title">ETF Product <em>Comparison Engine</em></h1>
      <p className="sub">Search, filter, and compare every crypto ETF head-to-head. Select up to 3 for detailed analysis.</p>
      <div className="stat-grid">
        <div className="stat"><div className="stat-v">{ETF_DB.length}</div><div className="stat-l">ETFs Tracked</div></div>
        <div className="stat"><div className="stat-v">{fmtM(ETF_DB.reduce((s,e)=>s+e.aum,0))}</div><div className="stat-l">Total AUM</div></div>
        <div className="stat"><div className="stat-v">{ETF_DB.filter(e=>e.staking).length}</div><div className="stat-l">Staking ETFs</div></div>
        <div className="stat"><div className="stat-v">{new Set(ETF_DB.map(e=>e.issuer)).size}</div><div className="stat-l">Issuers</div></div>
      </div>
      <div style={{ display: "flex", gap: ".6rem", marginBottom: "1rem", flexWrap: "wrap" }}>
        <input className="search" placeholder="Search ticker, name, issuer..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>
      <div className="filters">
        {cats.map(c => <button key={c} className={`filter ${cat===c?"on":""}`} onClick={()=>setCat(c)}>{c}</button>)}
      </div>
      <div className="tbl-wrap">
        <table className="tbl">
          <thead><tr>
            <th style={{width:32}}>☐</th><th>Ticker</th><th>Issuer</th><th>Category</th>
            <th onClick={()=>{if(sortK==="aum")setSortD(d=>d*-1);else{setSortK("aum");setSortD(-1)}}}>AUM {sortK==="aum"?(sortD===-1?"↓":"↑"):""}</th>
            <th onClick={()=>{if(sortK==="er")setSortD(d=>d*-1);else{setSortK("er");setSortD(1)}}}>Exp. Ratio {sortK==="er"?(sortD===1?"↑":"↓"):""}</th>
            <th>Staking</th>
            <th onClick={()=>{if(sortK==="perf1y")setSortD(d=>d*-1);else{setSortK("perf1y");setSortD(-1)}}}>1Y Ret {sortK==="perf1y"?(sortD===-1?"↓":"↑"):""}</th>
            <th>Custodian</th>
          </tr></thead>
          <tbody>
            {filtered.map(e => (
              <tr key={e.ticker} style={sel.includes(e.ticker)?{background:"rgba(201,168,76,.04)"}:{}}>
                <td><input type="checkbox" checked={sel.includes(e.ticker)} onChange={()=>toggle(e.ticker)} style={{accentColor:"var(--gold)",cursor:"pointer"}} /></td>
                <td><span className="ticker">{e.ticker}</span><br/><span style={{fontSize:".72rem",color:"var(--txt3)"}}>{e.name}</span></td>
                <td>{e.issuer}</td>
                <td><span className="mono" style={{fontSize:".65rem",padding:".1rem .4rem",borderRadius:3,background:e.color+"15",color:e.color,border:`1px solid ${e.color}30`}}>{e.cat}</span></td>
                <td className="mono" style={{fontWeight:600}}>{fmtM(e.aum)}</td>
                <td className={`mono ${erCls(e.er)}`}>{e.er}%</td>
                <td className="mono" style={{color:e.staking?"var(--green)":"var(--txt3)"}}>{e.staking?`✓ ${e.yield}%`:"—"}</td>
                <td className={`mono ${e.perf1y!=null?(e.perf1y>=0?"up":"down"):""}`}>{e.perf1y!=null?e.perf1y+"%":"—"}</td>
                <td style={{fontSize:".76rem"}}>{e.custodian}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {sel.length > 0 && (
        <div style={{position:"sticky",bottom:0,background:"rgba(17,19,24,.95)",backdropFilter:"blur(12px)",borderTop:"1px solid var(--bdr)",padding:".7rem 1rem",display:"flex",alignItems:"center",justifyContent:"space-between",marginTop:"1rem",borderRadius:"8px 8px 0 0"}}>
          <div style={{display:"flex",gap:".4rem",alignItems:"center"}}>
            <span style={{fontSize:".75rem",color:"var(--txt3)"}}>Compare:</span>
            {selETFs.map(e=>(
              <span key={e.ticker} style={{display:"flex",alignItems:"center",gap:".3rem",padding:".25rem .6rem",background:"var(--card)",border:"1px solid var(--bdr)",borderRadius:5,fontSize:".76rem",fontWeight:600}}>
                <span style={{width:7,height:7,borderRadius:"50%",background:e.color}} />{e.ticker}
                <span style={{cursor:"pointer",color:"var(--txt3)",marginLeft:".2rem"}} onClick={()=>toggle(e.ticker)}>×</span>
              </span>
            ))}
          </div>
          <button className="btn" disabled={sel.length<2} onClick={()=>setH2h(true)}>Compare {sel.length} ETFs →</button>
        </div>
      )}
    </div>
  );
}

// ─── Fee Impact Calculator (Page 1.2) ───
function FeeCalc() {
  const [inv, setInv] = useState(100000);
  const [ret, setRet] = useState(12);
  const [yrs, setYrs] = useState(20);
  const [erA, setErA] = useState(0.25);
  const [erB, setErB] = useState(1.50);
  const [tA, setTA] = useState("IBIT");
  const [tB, setTB] = useState("GBTC");

  const presets = [["IBIT vs GBTC",0.25,1.50],["ETHA vs ETHE",0.25,2.50],["BTC vs BITB",0.15,0.20]];

  const data = useMemo(() => {
    const pts = []; let a = inv, b = inv;
    for (let y = 0; y <= yrs; y++) { pts.push({y,a,b}); a *= 1 + (ret - erA)/100; b *= 1 + (ret - erB)/100; }
    return pts;
  }, [inv, ret, yrs, erA, erB]);

  const fA = data[data.length-1].a, fB = data[data.length-1].b;
  const diff = fA - fB;
  const mx = Math.max(fA, fB) * 1.1;
  const W=660,H=220,PL=55,PR=15,PT=8,PB=22;
  const cw=W-PL-PR,ch=H-PT-PB;
  const xS=y=>PL+(y/yrs)*cw, yS=v=>PT+ch-(v/mx)*ch;
  const pA=data.map((d,i)=>`${i?'L':'M'}${xS(d.y).toFixed(1)},${yS(d.a).toFixed(1)}`).join(" ");
  const pB=data.map((d,i)=>`${i?'L':'M'}${xS(d.y).toFixed(1)},${yS(d.b).toFixed(1)}`).join(" ");

  // Annual fee dollar amounts at current investment
  const annualFeeA = inv * erA / 100;
  const annualFeeB = inv * erB / 100;
  const feeDiffBps = ((erB - erA) * 100).toFixed(0);

  // Milestone breakpoints
  const yr5A = data[Math.min(5,data.length-1)]?.a || 0;
  const yr5B = data[Math.min(5,data.length-1)]?.b || 0;
  const yr10A = data[Math.min(10,data.length-1)]?.a || 0;
  const yr10B = data[Math.min(10,data.length-1)]?.b || 0;

  return (
    <div className="page">
      <div className="tag" style={{color:"var(--blue)"}}>Analyze · Market Intelligence</div>
      <h1 className="title">Fee Impact <em>Calculator</em></h1>
      <p className="sub">Even small expense ratio differences compound into massive divergence over time. This calculator shows the exact dollar cost of choosing the wrong fund — and it's bigger than most advisors expect.</p>

      <div className="stat-grid" style={{gridTemplateColumns:"repeat(4,1fr)",marginBottom:"1rem"}}>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--green)"}}>{erA}%</div><div className="stat-l">{tA} Annual Fee</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--red)"}}>{erB}%</div><div className="stat-l">{tB} Annual Fee</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v">{feeDiffBps} bps</div><div className="stat-l">Fee Spread</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--gold)"}}>{fmtD(diff)}</div><div className="stat-l">{yrs}yr Cost</div></div>
      </div>

      <div className="filters">
        {presets.map(([l,a,b],i) => (
          <button key={i} className={`filter ${erA===a&&erB===b?"on":""}`} onClick={() => { setErA(a); setErB(b); const [tka,tkb]=l.split(" vs "); setTA(tka); setTB(tkb); }}>{l}</button>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem",marginBottom:"1rem"}}>
        <div className="card" style={{borderTop:"3px solid var(--green)"}}>
          <div className="mono" style={{fontSize:".62rem",color:"var(--green)",letterSpacing:".1em",marginBottom:".6rem"}}>FUND A (LOWER FEE)</div>
          <div className="sl-row"><div className="sl-h"><span className="sl-l">Ticker</span></div>
            <input className="search" style={{width:"100%"}} value={tA} onChange={e=>setTA(e.target.value)} /></div>
          <div className="sl-row"><div className="sl-h"><span className="sl-l">Expense Ratio</span><span className="sl-v">{erA}%</span></div>
            <input className="sl" type="range" min="0.05" max="3" step="0.01" value={erA} onChange={e=>setErA(+e.target.value)} /></div>
          <div style={{fontSize:".72rem",color:"var(--txt3)",marginTop:".25rem"}}>Annual fee on {fmtD(inv)}: <strong style={{color:"var(--green)"}}>{fmtD(annualFeeA)}/yr</strong></div>
        </div>
        <div className="card" style={{borderTop:"3px solid var(--red)"}}>
          <div className="mono" style={{fontSize:".62rem",color:"var(--red)",letterSpacing:".1em",marginBottom:".6rem"}}>FUND B (HIGHER FEE)</div>
          <div className="sl-row"><div className="sl-h"><span className="sl-l">Ticker</span></div>
            <input className="search" style={{width:"100%"}} value={tB} onChange={e=>setTB(e.target.value)} /></div>
          <div className="sl-row"><div className="sl-h"><span className="sl-l">Expense Ratio</span><span className="sl-v">{erB}%</span></div>
            <input className="sl" type="range" min="0.05" max="3" step="0.01" value={erB} onChange={e=>setErB(+e.target.value)} /></div>
          <div style={{fontSize:".72rem",color:"var(--txt3)",marginTop:".25rem"}}>Annual fee on {fmtD(inv)}: <strong style={{color:"var(--red)"}}>{fmtD(annualFeeB)}/yr</strong></div>
        </div>
      </div>
      <div className="sl-row"><div className="sl-h"><span className="sl-l">Investment Amount</span><span className="sl-v">{fmtD(inv)}</span></div><input className="sl" type="range" min="10000" max="5000000" step="10000" value={inv} onChange={e=>setInv(+e.target.value)} /></div>
      <div className="sl-row"><div className="sl-h"><span className="sl-l">Expected Annual Return</span><span className="sl-v">{ret}%</span></div><input className="sl" type="range" min="1" max="30" step="0.5" value={ret} onChange={e=>setRet(+e.target.value)} /></div>
      <div className="sl-row"><div className="sl-h"><span className="sl-l">Time Horizon</span><span className="sl-v">{yrs} years</span></div><input className="sl" type="range" min="1" max="30" step="1" value={yrs} onChange={e=>setYrs(+e.target.value)} /></div>

      <div className="card" style={{marginBottom:"1rem"}}>
        <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".1em",marginBottom:".75rem"}}>CUMULATIVE GROWTH — {tA} vs {tB}</div>
        <svg viewBox={`0 0 ${W} ${H}`} style={{width:"100%",height:220}}>
          <path d={pA+` L${xS(yrs)},${yS(0)} L${xS(0)},${yS(0)} Z`} fill="rgba(52,211,153,.06)"/>
          <path d={pB+` L${xS(yrs)},${yS(0)} L${xS(0)},${yS(0)} Z`} fill="rgba(248,113,113,.04)"/>
          <path d={pB} fill="none" stroke="var(--red)" strokeWidth="2" strokeDasharray="5 3"/>
          <path d={pA} fill="none" stroke="var(--green)" strokeWidth="2.5"/>
          <circle cx={xS(yrs)} cy={yS(fA)} r="3.5" fill="var(--green)"/>
          <circle cx={xS(yrs)} cy={yS(fB)} r="3.5" fill="var(--red)"/>
          <text x={xS(yrs)-5} y={yS(fA)-8} textAnchor="end" fill="var(--green)" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono">{tA}: {fmtD(fA)}</text>
          <text x={xS(yrs)-5} y={yS(fB)+14} textAnchor="end" fill="var(--red)" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono">{tB}: {fmtD(fB)}</text>
          {[0,.25,.5,.75,1].map(p => <line key={p} x1={PL} x2={W-PR} y1={yS(p*mx)} y2={yS(p*mx)} stroke="var(--bdr)" strokeWidth="1"/>)}
        </svg>
      </div>

      {/* Milestone comparison */}
      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".5rem"}}>FEE IMPACT AT KEY MILESTONES</div>
      <div className="tbl-wrap" style={{marginBottom:"1rem"}}>
        <table className="tbl" style={{minWidth:450}}>
          <thead><tr><th>Milestone</th><th style={{color:"var(--green)"}}>{tA} ({erA}%)</th><th style={{color:"var(--red)"}}>{tB} ({erB}%)</th><th>Fee Cost</th></tr></thead>
          <tbody>
            {yrs>=5 && <tr><td>Year 5</td><td className="mono" style={{color:"var(--green)"}}>{fmtD(yr5A)}</td><td className="mono" style={{color:"var(--red)"}}>{fmtD(yr5B)}</td><td className="mono" style={{fontWeight:700}}>{fmtD(yr5A-yr5B)}</td></tr>}
            {yrs>=10 && <tr><td>Year 10</td><td className="mono" style={{color:"var(--green)"}}>{fmtD(yr10A)}</td><td className="mono" style={{color:"var(--red)"}}>{fmtD(yr10B)}</td><td className="mono" style={{fontWeight:700}}>{fmtD(yr10A-yr10B)}</td></tr>}
            <tr style={{borderTop:"2px solid var(--gold)"}}><td style={{fontWeight:700}}>Year {yrs}</td><td className="mono" style={{color:"var(--green)",fontWeight:700}}>{fmtD(fA)}</td><td className="mono" style={{color:"var(--red)",fontWeight:700}}>{fmtD(fB)}</td><td className="mono" style={{fontWeight:700,color:"var(--gold)"}}>{fmtD(diff)}</td></tr>
          </tbody>
        </table>
      </div>

      <div className="stat-grid" style={{gridTemplateColumns:"repeat(3,1fr)"}}>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--red)"}}>{fmtD(diff)}</div><div className="stat-l">Total Fee Drag</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v">{((diff/fB)*100).toFixed(1)}%</div><div className="stat-l">More with Lower Fees</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--green)"}}>{feeDiffBps} bps</div><div className="stat-l">Annual Fee Difference</div></div>
      </div>
      <div className="insight"><p>On a <strong>{fmtD(inv)}</strong> investment over <strong>{yrs} years</strong> at {ret}% expected return, choosing <strong>{tA}</strong> ({erA}%) over <strong>{tB}</strong> ({erB}%) saves <strong style={{color:"var(--gold)"}}>{fmtD(diff)}</strong>. That's not a rounding error — it's the cost of a car, a year of college tuition, or a down payment. <strong>Fee efficiency is the only guaranteed source of alpha.</strong></p></div>
    </div>
  );
}

// ─── Stress Tester (Page 2.2) ───
function StressTester() {
  const [alloc, setAlloc] = useState(5);
  const [pv, setPv] = useState(1000000);
  const [sc, setSc] = useState(0);
  const scenarios = [
    { name:"COVID Crash",period:"Feb–Mar 2020",sp:-33.9,btc:-52,desc:"Global pandemic selloff triggered the fastest bear market in history. BTC fell 52% in 2 weeks, then staged the fastest recovery — returning to pre-crash levels within 55 days. The V-shaped recovery was fueled by unprecedented fiscal stimulus and institutional buying.",color:"var(--red)",recoveryDays:55,btcRecovery:"55 days",spRecovery:"148 days" },
    { name:"China Mining Ban",period:"May–Jul 2021",sp:-2.1,btc:-53,desc:"China banned crypto mining, causing 65% of Bitcoin's global hashrate to go offline overnight. Price halved from $64K to $30K. The network recovered as miners relocated to the US, Kazakhstan, and Canada — ultimately making Bitcoin mining more decentralized and resilient.",color:"var(--amber)",recoveryDays:175,btcRecovery:"175 days",spRecovery:"N/A (minimal dip)" },
    { name:"FTX Collapse",period:"Nov 2022",sp:-5.5,btc:-26,desc:"Sam Bankman-Fried's FTX exchange revealed to be insolvent with $8B+ in misappropriated customer funds. Contagion hit lending (BlockFi, Genesis), custody (Gemini Earn), and market makers (Alameda). The event that ultimately catalyzed regulatory clarity — including the ETF approvals.",color:"var(--purple)",recoveryDays:120,btcRecovery:"~120 days",spRecovery:"~45 days" },
    { name:"Oct 2025 Correction",period:"Oct 2025",sp:-8.2,btc:-22,desc:"Geopolitical tensions combined with rate uncertainty triggered a sharp but brief correction. Notable because it was the first major drawdown with ETF infrastructure in place — ETF outflows were modest and recovered within 2 weeks, suggesting institutional holders have longer time horizons.",color:"var(--blue)",recoveryDays:28,btcRecovery:"~28 days",spRecovery:"~35 days" },
  ];
  const s = scenarios[sc];
  const tradLoss = (1-alloc/100) * (s.sp/100);
  const cryptoLoss = (alloc/100) * (s.btc/100);
  const totalWith = (tradLoss + cryptoLoss)*100;
  const totalWithout = s.sp;
  const dollarWith = pv * Math.abs(tradLoss + cryptoLoss);
  const dollarWithout = pv * Math.abs(s.sp/100);
  const addl = dollarWith - dollarWithout;

  return (
    <div className="page">
      <div className="tag" style={{color:"var(--gold)"}}>Build · Portfolio Construction</div>
      <h1 className="title">Risk Scenario <em>Stress Tester</em></h1>
      <p className="sub">Apply 4 real historical crises to your client's portfolio. See exact dollar impact, recovery timelines, and how to frame the results in client conversations.</p>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem",marginBottom:"1.5rem"}}>
        <div className="card">
          <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".1em",marginBottom:".75rem"}}>PORTFOLIO INPUTS</div>
          <div className="sl-row"><div className="sl-h"><span className="sl-l">Portfolio Value</span><span className="sl-v">{fmtD(pv)}</span></div><input className="sl" type="range" min="100000" max="10000000" step="100000" value={pv} onChange={e=>setPv(+e.target.value)}/></div>
          <div className="sl-row"><div className="sl-h"><span className="sl-l">Crypto Allocation</span><span className="sl-v">{alloc}%</span></div><input className="sl" type="range" min="0" max="20" step="1" value={alloc} onChange={e=>setAlloc(+e.target.value)}/></div>
          <div style={{display:"flex",gap:".5rem",marginTop:".25rem"}}>
            {[1,3,5,10].map(a => <button key={a} className={`filter ${alloc===a?"on":""}`} style={{padding:".25rem .5rem",fontSize:".68rem"}} onClick={()=>setAlloc(a)}>{a}%</button>)}
          </div>
        </div>
        <div className="card">
          <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".1em",marginBottom:".75rem"}}>CRISIS SCENARIO</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:".4rem"}}>
            {scenarios.map((x,i) => (
              <button key={i} className={`filter ${sc===i?"on":""}`} style={{textAlign:"left",padding:".5rem .6rem",borderColor:sc===i?x.color:""}} onClick={()=>setSc(i)}>
                <div style={{fontWeight:700,fontSize:".78rem"}}>{x.name}</div>
                <div style={{fontSize:".62rem",color:"var(--txt3)"}}>{x.period} · BTC {x.btc}%</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Scenario detail */}
      <div className="card" style={{marginBottom:"1rem",borderLeft:`3px solid ${s.color}`}}>
        <div style={{fontSize:".88rem",color:"var(--txt2)",lineHeight:1.75}}><strong style={{color:s.color}}>{s.name} ({s.period}):</strong> {s.desc}</div>
      </div>

      {/* Results comparison */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem",marginBottom:"1rem"}}>
        <div className="card" style={{borderTop:`3px solid ${s.color}`}}>
          <div className="mono" style={{fontSize:".62rem",color:s.color,letterSpacing:".1em",marginBottom:".6rem"}}>WITH {alloc}% CRYPTO</div>
          <div style={{display:"flex",justifyContent:"space-between",padding:".35rem 0",borderBottom:"1px solid var(--card2)"}}><span style={{fontSize:".82rem",color:"var(--txt2)"}}>Max Drawdown</span><span className="mono down" style={{fontWeight:700,fontSize:".95rem"}}>{totalWith.toFixed(1)}%</span></div>
          <div style={{display:"flex",justifyContent:"space-between",padding:".35rem 0",borderBottom:"1px solid var(--card2)"}}><span style={{fontSize:".82rem",color:"var(--txt2)"}}>Dollar Loss</span><span className="mono down" style={{fontWeight:700,fontSize:".95rem"}}>-{fmtD(dollarWith)}</span></div>
          <div style={{display:"flex",justifyContent:"space-between",padding:".35rem 0"}}><span style={{fontSize:".82rem",color:"var(--txt2)"}}>Additional vs. No Crypto</span><span className="mono" style={{fontWeight:700,color:addl>0?"var(--red)":"var(--green)"}}>{addl>0?"+":""}{fmtD(Math.abs(addl))}</span></div>
        </div>
        <div className="card" style={{borderTop:"3px solid var(--txt3)"}}>
          <div className="mono" style={{fontSize:".62rem",color:"var(--txt3)",letterSpacing:".1em",marginBottom:".6rem"}}>WITHOUT CRYPTO (60/40)</div>
          <div style={{display:"flex",justifyContent:"space-between",padding:".35rem 0",borderBottom:"1px solid var(--card2)"}}><span style={{fontSize:".82rem",color:"var(--txt2)"}}>Max Drawdown</span><span className="mono down" style={{fontWeight:700,fontSize:".95rem"}}>{totalWithout.toFixed(1)}%</span></div>
          <div style={{display:"flex",justifyContent:"space-between",padding:".35rem 0",borderBottom:"1px solid var(--card2)"}}><span style={{fontSize:".82rem",color:"var(--txt2)"}}>Dollar Loss</span><span className="mono down" style={{fontWeight:700,fontSize:".95rem"}}>-{fmtD(dollarWithout)}</span></div>
          <div style={{display:"flex",justifyContent:"space-between",padding:".35rem 0"}}><span style={{fontSize:".82rem",color:"var(--txt2)"}}>Baseline</span><span className="mono" style={{color:"var(--txt3)"}}>—</span></div>
        </div>
      </div>

      {/* Recovery timeline */}
      <div className="mono" style={{fontSize:".62rem",color:"var(--green)",letterSpacing:".12em",marginBottom:".6rem"}}>RECOVERY TIMELINE</div>
      <div className="card" style={{marginBottom:"1.5rem"}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"1rem"}}>
          <div style={{textAlign:"center"}}><div className="mono" style={{fontSize:"1.1rem",fontWeight:700,color:"var(--amber)"}}>{s.btcRecovery}</div><div style={{fontSize:".72rem",color:"var(--txt3)"}}>BTC to Pre-Crisis</div></div>
          <div style={{textAlign:"center"}}><div className="mono" style={{fontSize:"1.1rem",fontWeight:700,color:"var(--blue)"}}>{s.spRecovery}</div><div style={{fontSize:".72rem",color:"var(--txt3)"}}>S&P to Pre-Crisis</div></div>
          <div style={{textAlign:"center"}}><div className="mono" style={{fontSize:"1.1rem",fontWeight:700,color:"var(--green)"}}>{s.recoveryDays < 60 ? "Fast" : s.recoveryDays < 120 ? "Moderate" : "Extended"}</div><div style={{fontSize:".72rem",color:"var(--txt3)"}}>Recovery Speed</div></div>
        </div>
      </div>

      {/* All scenarios comparison */}
      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>ALL SCENARIOS AT {alloc}% ALLOCATION</div>
      <div className="tbl-wrap" style={{marginBottom:"1.5rem"}}>
        <table className="tbl" style={{minWidth:550}}>
          <thead><tr><th>Crisis</th><th>BTC Drop</th><th>S&P Drop</th><th>Portfolio Drop</th><th>$ Lost on {fmtD(pv)}</th><th>BTC Recovery</th></tr></thead>
          <tbody>{scenarios.map((x,i) => {
            const tl = (1-alloc/100)*(x.sp/100) + (alloc/100)*(x.btc/100);
            return <tr key={i} style={{background:sc===i?"rgba(201,168,76,.04)":"transparent"}}><td style={{fontWeight:sc===i?700:400,color:sc===i?"var(--gold)":"var(--txt)"}}>{x.name}</td><td className="mono down">{x.btc}%</td><td className="mono down">{x.sp}%</td><td className="mono down" style={{fontWeight:700}}>{(tl*100).toFixed(1)}%</td><td className="mono down">{fmtD(pv*Math.abs(tl))}</td><td className="mono" style={{color:"var(--green)"}}>{x.btcRecovery}</td></tr>;
          })}</tbody>
        </table>
      </div>

      {/* Client communication frame */}
      <div className="card" style={{borderLeft:"3px solid var(--gold)",marginBottom:"1rem"}}>
        <div className="mono" style={{fontSize:".58rem",color:"var(--gold)",letterSpacing:".1em",marginBottom:".3rem"}}>CLIENT COMMUNICATION TEMPLATE</div>
        <div style={{fontSize:".86rem",color:"var(--txt2)",lineHeight:1.8,fontStyle:"italic"}}>"During the worst crisis we tested — {scenarios[0].name} — a portfolio like yours with {alloc}% in crypto would have lost an additional <strong style={{color:"var(--red)"}}>{fmtD(Math.abs(pv*((alloc/100)*(scenarios[0].btc/100)-(alloc/100)*(scenarios[0].sp/100))))}</strong> compared to no crypto. That's the worst case. BTC recovered in {scenarios[0].recoveryDays} days. In exchange for accepting that temporary pain, the long-term return improvement from {alloc}% crypto historically more than compensates within 12-18 months."</div>
      </div>

      <div className="insight"><p><strong>The key framing:</strong> Every crisis looks catastrophic in isolation. But zoom out: after every crash in crypto history, {alloc >= 3 ? "patient holders" : "the market"} recovered and made new highs. The {alloc}% allocation means you're accepting <strong style={{color:"var(--red)"}}>{fmtD(Math.abs(addl))} of additional downside</strong> during the {s.name} in exchange for long-term return improvement. The question for clients: is that additional temporary pain acceptable for the long-term benefit?</p></div>
    </div>
  );
}

// ─── Crypto ETFs 101 (Page 3.5) ───
function ETFs101({ nav }) {
  const [expanded, setExpanded] = useState(null);
  const types = [
    { n:"Spot Bitcoin ETFs",icon:"₿",c:"#c9a84c",d:"Hold actual BTC in custody. The closest equivalent to \"owning\" Bitcoin through traditional investment rails. Regulated by the SEC, traded on major exchanges, settled T+1.",ex:"IBIT, FBTC, BITB, BTC",aum:"$120B+",pros:"Direct exposure, low fees (0.15-0.25%), high liquidity, simple tax reporting",cons:"No staking income, single-asset concentration" },
    { n:"Spot Ethereum ETFs",icon:"◆",c:"#4a7cff",d:"Hold actual ETH. Provides exposure to the leading smart contract platform — the infrastructure layer for DeFi, NFTs, and tokenization.",ex:"ETHA, FETH, ETHV",aum:"$18B+",pros:"Smart contract ecosystem exposure, potential staking upgrade",cons:"Higher correlation to tech equities, regulatory evolution ongoing" },
    { n:"Spot Altcoin ETFs",icon:"◈",c:"#a78bfa",d:"Solana, XRP, and multi-token products. The 2025-2026 wave. Staking variants of SOL ETFs generate 6-7% yield — the first income-producing crypto ETFs.",ex:"BSOL, SOLQ, XRP ETFs",aum:"$3B+",pros:"Staking yield (6.7% SOL), diversification beyond BTC/ETH, newer technology",cons:"Smaller AUM, less liquidity, higher regulatory risk on some tokens" },
    { n:"Futures-Based ETFs",icon:"⟳",c:"#f59e0b",d:"Hold futures contracts rather than spot crypto. Older structure launched Oct 2021 (BITO). Higher costs due to roll expenses, but Section 1256 tax treatment (60/40 split).",ex:"BITO, BTF, BETH",aum:"$3B+",pros:"Section 1256 tax treatment (60% long-term), no custody risk",cons:"Roll costs (contango drag), weaker tracking, higher expense ratios" },
    { n:"Crypto Equity ETFs",icon:"▲",c:"#ec4899",d:"Hold stocks of crypto companies: miners (MARA, RIOT), exchanges (COIN), and infrastructure providers. Leveraged beta play on crypto.",ex:"WGMI, DAPP, BLOK",aum:"$2B+",pros:"Equity wrapper, dividends possible, leveraged upside",cons:"Company-specific risk, correlation imperfect, fees higher" },
    { n:"Crypto Index ETFs",icon:"◎",c:"#34d399",d:"Diversified baskets weighted by market cap or other methodology. Single-ticket exposure to the top 5-10 crypto assets.",ex:"BITW, GDLC",aum:"$3B+",pros:"Diversification, single-ticket simplicity, rebalancing handled",cons:"Higher fees (0.75-2.5%), less control over composition" },
  ];
  const steps = [
    {s:1,t:"Investor Buys Shares",d:"Purchase ETF shares through any standard brokerage account — Schwab, Fidelity, Vanguard, or any platform where you currently trade stocks. No crypto exchange needed."},
    {s:2,t:"AP Creates Shares When Demand Rises",d:"When buying pressure pushes the ETF price above NAV, Authorized Participants (large institutional firms like Jane Street or Virtu) create new shares to meet demand."},
    {s:3,t:"Cash or BTC Delivered to Issuer",d:"The AP sends cash (or since July 2025's in-kind approval, actual Bitcoin) to the ETF issuer. In-kind delivery reduces costs, improves tax efficiency, and tightens NAV tracking."},
    {s:4,t:"Custodian Stores Bitcoin Securely",d:"The issuer transfers BTC to the custodian. Coinbase Custody (for IBIT, BITB) uses geographically distributed, multi-signature cold wallets with $320M insurance and air-gapped signing."},
    {s:5,t:"Price Tracks Bitcoin Minus Fees",d:"Share price rises and falls with BTC, minus the annual expense ratio (0.15-0.25%). NAV is calculated daily at 4:00 PM ET using the CME CF Bitcoin Reference Rate — an independently audited benchmark."},
    {s:6,t:"Sell Anytime on the Exchange",d:"Sell on any trading day through your brokerage. No crypto wallets, private keys, or exchange accounts required. Settles T+1 like any equity trade. Estate planning is standard."},
  ];
  const myths = [
    {myth:"\"Crypto ETFs are risky and speculative.\"",reality:"At 3-5% allocation, crypto ETFs improve risk-adjusted returns (Sharpe 0.86 → 0.98, Morningstar). The risk is real but manageable at appropriate sizing."},
    {myth:"\"If you don't hold the keys, it's not really yours.\"",reality:"ETF shares represent legal ownership of the underlying BTC. Coinbase Custody carries $320M insurance. Your shares have the same legal protections as any other security."},
    {myth:"\"Crypto has no intrinsic value.\"",reality:"Neither does gold ($13T market cap). Bitcoin's value derives from mathematical scarcity (21M cap), network effects (180M+ wallets), and increasingly, institutional demand ($135B in ETF AUM)."},
    {myth:"\"The fees eat your returns.\"",reality:"At 0.25% ER, a $100K position costs $250/year. Compare to a typical financial advisor fee (1.0%) or hedge fund (2 and 20). Crypto ETFs are among the cheapest alternative asset vehicles available."},
  ];
  return (
    <div className="page">
      <div className="tag" style={{color:"var(--green)"}}>Learn · 101 Foundations</div>
      <h1 className="title">Crypto ETFs 101: <em>The Complete Guide</em></h1>
      <div style={{display:"flex",gap:"1.25rem",fontSize:".76rem",color:"var(--txt3)",marginBottom:"1.5rem"}}>
        <span>📖 12 min read</span><span>📊 Interactive</span><span>🔄 Updated Feb 2026</span>
      </div>

      <div className="stat-grid" style={{gridTemplateColumns:"repeat(4,1fr)",marginBottom:"1.5rem"}}>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v">$135B+</div><div className="stat-l">Total Crypto ETF AUM</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--green)"}}>40+</div><div className="stat-l">Products Available</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--gold)"}}>0.15%</div><div className="stat-l">Lowest Expense Ratio</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v">6</div><div className="stat-l">Product Types</div></div>
      </div>

      <div style={{background:"linear-gradient(135deg,rgba(201,168,76,.08),rgba(201,168,76,.02))",border:"1px solid rgba(201,168,76,.2)",borderRadius:12,padding:"1.25rem",marginBottom:"2rem"}}>
        <div style={{fontSize:"1.3rem",marginBottom:".4rem"}}>🛒</div>
        <div style={{fontSize:".92rem",color:"var(--txt)",lineHeight:1.8,fontStyle:"italic"}}>"An ETF is a pre-made basket of investments that trades on an exchange like a stock. A crypto ETF is a basket containing Bitcoin, Ethereum, or other digital assets — and you buy or sell shares in seconds through the same brokerage account you use for everything else. No crypto wallets, no exchanges, no private keys."</div>
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".4rem"}}>THE 6 TYPES — CLICK TO EXPAND</div>
      <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"1.25rem",fontWeight:700,marginBottom:"1rem"}}>Types of Crypto ETFs</h2>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))",gap:".65rem",marginBottom:"2rem"}}>
        {types.map((t,i) => (
          <div key={i} className="card" style={{borderTop:`3px solid ${t.c}`,cursor:"pointer"}} onClick={()=>setExpanded(expanded===i?null:i)}>
            <div style={{display:"flex",alignItems:"center",gap:".5rem",marginBottom:".3rem"}}>
              <span style={{width:28,height:28,borderRadius:7,background:t.c+"18",color:t.c,display:"flex",alignItems:"center",justifyContent:"center",fontSize:".9rem",fontWeight:700}}>{t.icon}</span>
              <span style={{fontWeight:700,fontSize:".86rem"}}>{t.n}</span>
            </div>
            <div style={{fontSize:".8rem",color:"var(--txt2)",lineHeight:1.6}}>{t.d}</div>
            {expanded===i && (
              <div style={{marginTop:".6rem",paddingTop:".5rem",borderTop:"1px solid var(--bdr)"}}>
                <div style={{display:"flex",gap:"1rem",fontFamily:"'JetBrains Mono',monospace",fontSize:".66rem",color:"var(--txt3)",marginBottom:".4rem"}}>
                  <span>AUM: <strong style={{color:"var(--txt)"}}>{t.aum}</strong></span>
                  <span>Ex: <strong style={{color:"var(--txt)"}}>{t.ex}</strong></span>
                </div>
                <div style={{fontSize:".74rem",color:"var(--green)",marginBottom:".15rem"}}>✓ {t.pros}</div>
                <div style={{fontSize:".74rem",color:"var(--red)"}}>✗ {t.cons}</div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".4rem"}}>HOW IT WORKS</div>
      <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"1.25rem",fontWeight:700,marginBottom:"1rem"}}>How a Spot Bitcoin ETF Works</h2>
      <div style={{display:"flex",flexDirection:"column",gap:0,marginBottom:"2rem"}}>
        {steps.map(s => (
          <div key={s.s} style={{display:"flex",gap:"1rem",paddingBottom:"1.25rem",position:"relative"}}>
            <div style={{width:36,height:36,borderRadius:"50%",background:"var(--card)",border:"2px solid var(--bdr)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'JetBrains Mono',monospace",fontSize:".72rem",fontWeight:700,color:"var(--gold)",flexShrink:0,zIndex:1}}>{s.s}</div>
            {s.s < 6 && <div style={{position:"absolute",left:17,top:38,bottom:0,width:2,background:"var(--bdr)"}} />}
            <div style={{flex:1}}><div style={{fontWeight:700,fontSize:".88rem",marginBottom:".1rem"}}>{s.t}</div><div style={{fontSize:".82rem",color:"var(--txt2)",lineHeight:1.65}}>{s.d}</div></div>
          </div>
        ))}
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".4rem"}}>SPOT VS FUTURES</div>
      <div className="tbl-wrap" style={{marginBottom:"2rem"}}>
        <table className="tbl" style={{minWidth:400}}>
          <thead><tr><th>Dimension</th><th>Spot ETF</th><th>Futures ETF</th></tr></thead>
          <tbody>
            <tr><td>What it holds</td><td className="up" style={{fontWeight:600}}>Actual Bitcoin</td><td>Futures contracts</td></tr>
            <tr><td>Tracking accuracy</td><td className="up">Excellent (&lt;5bps post in-kind)</td><td className="down">Lower (roll costs + contango)</td></tr>
            <tr><td>Expense ratios</td><td className="up">0.15–0.25%</td><td className="down">0.65–0.95%</td></tr>
            <tr><td>Tax treatment</td><td>Standard capital gains</td><td className="up">60/40 (Section 1256)</td></tr>
            <tr><td>Best for</td><td>Core long-term holdings</td><td>Short-term tactical / tax optimization</td></tr>
          </tbody>
        </table>
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--red)",letterSpacing:".12em",marginBottom:".5rem"}}>COMMON MYTHS — DEBUNKED</div>
      {myths.map((m,i) => (
        <div key={i} className="card" style={{marginBottom:".5rem",borderLeft:"3px solid var(--red)"}}>
          <div style={{fontWeight:700,fontSize:".84rem",color:"var(--red)",marginBottom:".2rem"}}>{m.myth}</div>
          <div style={{fontSize:".82rem",color:"var(--txt2)",lineHeight:1.6}}>✓ <strong>Reality:</strong> {m.reality}</div>
        </div>
      ))}

      <div style={{background:"linear-gradient(135deg,rgba(201,168,76,.08),rgba(201,168,76,.02))",border:"1px solid rgba(201,168,76,.2)",borderRadius:12,padding:"1.5rem",textAlign:"center",marginTop:"1.5rem"}}>
        <div style={{fontFamily:"'Playfair Display',serif",fontSize:"1.2rem",fontWeight:700,marginBottom:".35rem"}}>Ready to Go Deeper?</div>
        <div style={{fontSize:".85rem",color:"var(--txt2)",marginBottom:"1rem"}}>Continue with practitioner-level content.</div>
        <div style={{display:"flex",gap:".5rem",justifyContent:"center",flexWrap:"wrap"}}>
          {[["How Spot ETFs Work","how-spot-works"],["Fee Deep-Dive","fee-calc"],["Risk Framework","risk-framework"]].map(([l,r])=><button key={l} className="btn-outline" onClick={()=>nav(r)}>{l}</button>)}
        </div>
      </div>
    </div>
  );
}

// ─── ETF Cheat Sheet (Page 4.2) ───
function CheatSheet({ nav }) {
  const [sort, setSort] = useState("aum");
  const [dir, setDir] = useState(-1);
  const [filterCat, setFilterCat] = useState("All");
  const cats = ["All",...new Set(ETF_DB.map(e=>e.cat))];
  const sorted = useMemo(() => {
    let d = filterCat === "All" ? [...ETF_DB] : ETF_DB.filter(e => e.cat === filterCat);
    d.sort((a,b) => ((a[sort]??-Infinity)>(b[sort]??-Infinity)?1:-1)*dir);
    return d;
  }, [sort, dir, filterCat]);
  const ts = k => { if(sort===k) setDir(d=>d*-1); else { setSort(k); setDir(-1); } };
  const totalAUM = ETF_DB.reduce((s,e) => s + e.aum, 0);
  const avgER = (ETF_DB.reduce((s,e) => s + e.er, 0) / ETF_DB.length).toFixed(2);
  const stakingCount = ETF_DB.filter(e=>e.staking).length;

  return (
    <div className="page">
      <div className="tag" style={{color:"var(--blue)"}}>Analyze · Reference</div>
      <h1 className="title">The Advisor's Crypto ETF <em>Cheat Sheet</em></h1>
      <p className="sub">Every major crypto ETF at a glance — sortable, filterable, updated monthly. Bookmark this page for quick reference during client meetings.</p>

      <div className="stat-grid" style={{gridTemplateColumns:"repeat(4,1fr)",marginBottom:"1rem"}}>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v">{ETF_DB.length}</div><div className="stat-l">ETFs Tracked</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--gold)"}}>{fmtM(totalAUM)}</div><div className="stat-l">Total AUM</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v">{avgER}%</div><div className="stat-l">Avg Expense Ratio</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--green)"}}>{stakingCount}</div><div className="stat-l">Staking Products</div></div>
      </div>

      {/* Quick-pick advisor recommendations */}
      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".5rem"}}>QUICK-PICK RECOMMENDATIONS</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:".5rem",marginBottom:"1.25rem"}}>
        {[{label:"Best Overall BTC",ticker:"IBIT",reason:"$70B+ AUM, 0.25% ER, penny spreads, most liquid",color:"var(--gold)"},
          {label:"Lowest Cost BTC",ticker:"IBIT/FBTC",reason:"Both 0.25% — tied for cheapest spot BTC",color:"var(--green)"},
          {label:"Best for Income",ticker:"BSOL",reason:"6.74% staking yield — highest in crypto ETF category",color:"var(--blue)"},
          {label:"Best Diversified",ticker:"BITW",reason:"Market-cap weighted top 10 — single-ticket crypto exposure",color:"var(--purple)"},
        ].map(r => (
          <div key={r.label} className="card" style={{borderTop:`2px solid ${r.color}`,padding:".85rem 1rem"}}>
            <div style={{fontSize:".68rem",color:r.color,fontWeight:600,marginBottom:".15rem"}}>{r.label}</div>
            <div className="mono" style={{fontSize:".95rem",fontWeight:700}}>{r.ticker}</div>
            <div style={{fontSize:".72rem",color:"var(--txt3)",marginTop:".15rem"}}>{r.reason}</div>
          </div>
        ))}
      </div>

      <div className="filters">
        {cats.map(c => <button key={c} className={`filter ${filterCat===c?"on":""}`} onClick={()=>setFilterCat(c)}>{c} {c!=="All"?`(${ETF_DB.filter(e=>e.cat===c).length})`:""}</button>)}
      </div>
      <div className="tbl-wrap">
        <table className="tbl">
          <thead><tr>
            <th onClick={()=>ts("ticker")}>Ticker {sort==="ticker"?(dir===-1?"↓":"↑"):""}</th>
            <th>Issuer</th>
            <th>Category</th>
            <th onClick={()=>ts("aum")}>AUM {sort==="aum"?(dir===-1?"↓":"↑"):""}</th>
            <th onClick={()=>ts("er")}>Exp. Ratio {sort==="er"?(dir===1?"↑":"↓"):""}</th>
            <th>Staking</th>
            <th onClick={()=>ts("perf1y")}>1Y Return {sort==="perf1y"?(dir===-1?"↓":"↑"):""}</th>
            <th>Custodian</th>
          </tr></thead>
          <tbody>
            {sorted.map(e => (
              <tr key={e.ticker}>
                <td><span className="ticker">{e.ticker}</span></td>
                <td>{e.issuer}</td>
                <td><span className="mono" style={{fontSize:".62rem",padding:".1rem .35rem",borderRadius:3,background:e.color+"15",color:e.color,border:`1px solid ${e.color}30`}}>{e.cat}</span></td>
                <td className="mono" style={{fontWeight:600}}>{fmtM(e.aum)}</td>
                <td className={`mono ${e.er<=0.25?"up":e.er>=1?"down":""}`} style={{fontWeight:600}}>{e.er}%</td>
                <td className="mono" style={{color:e.staking?"var(--green)":"var(--txt3)"}}>{e.staking?`✓ ${e.yield}%`:"—"}</td>
                <td className={`mono ${e.perf1y!=null?(e.perf1y>=0?"up":"down"):""}`}>{e.perf1y!=null?e.perf1y+"%":"—"}</td>
                <td style={{fontSize:".76rem"}}>{e.custodian}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:".75rem",flexWrap:"wrap",gap:".5rem"}}>
        <span className="mono" style={{fontSize:".68rem",color:"var(--txt3)"}}>Last updated: February 2026 · Data: issuer filings, Bloomberg</span>
        <div style={{display:"flex",gap:".5rem"}}>
          <button className="btn-outline" style={{fontSize:".7rem"}} onClick={()=>nav("etf-compare")}>Compare ETFs →</button>
          <button className="btn-outline" style={{fontSize:".7rem"}} onClick={()=>nav("fee-calc")}>Fee Calculator →</button>
        </div>
      </div>
    </div>
  );
}

// ─── Staking Yield ETFs (Page 3.1) ───
function StakingYields() {
  const [calcAmount, setCalcAmount] = useState(1000000);
  const [calcAlloc, setCalcAlloc] = useState(10);
  const yields = [
    { name:"SOL Staking ETF",ticker:"BSOL",y:6.74,color:"var(--purple)",cat:"Crypto Staking" },
    { name:"High-Yield Bonds",ticker:"HYG",y:6.5,color:"var(--amber)",cat:"Fixed Income" },
    { name:"ETH Staking ETF",ticker:"ETHW",y:2.5,color:"var(--blue)",cat:"Crypto Staking" },
    { name:"REITs",ticker:"VNQ",y:4.8,color:"var(--green)",cat:"Real Estate" },
    { name:"10Y Treasury",ticker:"—",y:4.3,color:"var(--txt3)",cat:"Government" },
    { name:"Dividend Stocks",ticker:"SCHD",y:1.8,color:"var(--red)",cat:"Equity Income" },
  ];
  const maxY = Math.max(...yields.map(y=>y.y));
  const stakingIncome = (calcAmount * (calcAlloc/100) * 0.0674);
  const steps = [
    {n:1,t:"Token holders delegate to validators",d:"SOL/ETH holders stake tokens with validator nodes that process transactions."},
    {n:2,t:"Validators earn protocol rewards",d:"Validators receive new tokens as rewards for securing the network — currently 6.74% APY for SOL."},
    {n:3,t:"ETF aggregates staking across validators",d:"The ETF issuer stakes the fund's holdings across diversified validators for resilience."},
    {n:4,t:"Rewards accrue to fund NAV",d:"Staking rewards increase the fund's net asset value daily, minus the expense ratio."},
    {n:5,t:"Shareholders benefit through price appreciation",d:"Your ETF shares reflect the staking yield as NAV growth — no action required from the investor."},
  ];
  return (
    <div className="page">
      <div className="tag" style={{color:"var(--green)"}}>Learn · Education</div>
      <h1 className="title">Staking Yield ETFs: <em>The New Income Frontier</em></h1>
      <p className="sub">Crypto staking ETFs offer 2.5–6.7% yields through protocol rewards — a fundamentally different income source than bonds, dividends, or REITs.</p>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>YIELD COMPARISON DASHBOARD</div>
      <div className="card" style={{marginBottom:"1.5rem",padding:"1.5rem"}}>
        <div style={{display:"flex",flexDirection:"column",gap:".6rem"}}>
          {yields.sort((a,b)=>b.y-a.y).map(y => (
            <div key={y.name} style={{display:"flex",alignItems:"center",gap:".75rem"}}>
              <div style={{width:120,fontSize:".78rem",color:"var(--txt2)",flexShrink:0}}>{y.name}</div>
              <div style={{flex:1,position:"relative",height:28,background:"var(--bg)",borderRadius:6,overflow:"hidden"}}>
                <div style={{height:"100%",width:`${(y.y/maxY)*100}%`,background:y.color,borderRadius:6,opacity:.7,transition:"width .5s"}} />
                <span className="mono" style={{position:"absolute",right:8,top:5,fontSize:".72rem",fontWeight:700,color:"var(--txt)"}}>{y.y}%</span>
              </div>
              <div className="mono" style={{fontSize:".6rem",color:"var(--txt3)",width:60,flexShrink:0,textAlign:"right"}}>{y.ticker}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>INCOME CALCULATOR</div>
      <div className="card" style={{marginBottom:"1.5rem"}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem",marginBottom:"1rem"}}>
          <div className="sl-row"><div className="sl-h"><span className="sl-l">Portfolio Value</span><span className="sl-v">{fmtD(calcAmount)}</span></div><input className="sl" type="range" min="100000" max="10000000" step="100000" value={calcAmount} onChange={e=>setCalcAmount(+e.target.value)}/></div>
          <div className="sl-row"><div className="sl-h"><span className="sl-l">Staking Allocation</span><span className="sl-v">{calcAlloc}%</span></div><input className="sl" type="range" min="1" max="30" step="1" value={calcAlloc} onChange={e=>setCalcAlloc(+e.target.value)}/></div>
        </div>
        <div className="stat-grid" style={{gridTemplateColumns:"repeat(3,1fr)"}}>
          <div className="stat" style={{textAlign:"center"}}><div className="stat-v">{fmtD(calcAmount * calcAlloc/100)}</div><div className="stat-l">Staking Allocation</div></div>
          <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--green)"}}>{fmtD(stakingIncome)}/yr</div><div className="stat-l">SOL Staking Income</div></div>
          <div className="stat" style={{textAlign:"center"}}><div className="stat-v">{fmtD(stakingIncome/12)}/mo</div><div className="stat-l">Monthly Income</div></div>
        </div>
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>HOW STAKING ETF REWARDS FLOW</div>
      <div style={{display:"flex",flexDirection:"column",gap:0,marginBottom:"2rem"}}>
        {steps.map(s => (
          <div key={s.n} style={{display:"flex",gap:"1rem",paddingBottom:"1.1rem",position:"relative"}}>
            <div style={{width:34,height:34,borderRadius:"50%",background:"var(--card)",border:"2px solid var(--bdr)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'JetBrains Mono',monospace",fontSize:".7rem",fontWeight:700,color:"var(--gold)",flexShrink:0,zIndex:1}}>{s.n}</div>
            {s.n<5 && <div style={{position:"absolute",left:16,top:36,bottom:0,width:2,background:"var(--bdr)"}}/>}
            <div><div style={{fontWeight:700,fontSize:".86rem",marginBottom:".1rem"}}>{s.t}</div><div style={{fontSize:".8rem",color:"var(--txt2)",lineHeight:1.6}}>{s.d}</div></div>
          </div>
        ))}
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>PRODUCT COMPARISON</div>
      <div className="tbl-wrap">
        <table className="tbl" style={{minWidth:500}}>
          <thead><tr><th>Product</th><th>Ticker</th><th>Asset</th><th>Staking Yield</th><th>Expense Ratio</th><th>Net Yield</th></tr></thead>
          <tbody>
            <tr><td style={{fontWeight:600}}>Bitwise Solana Staking</td><td className="ticker">BSOL</td><td>SOL</td><td className="mono up" style={{fontWeight:700}}>6.74%</td><td className="mono">0.20%</td><td className="mono up" style={{fontWeight:700}}>6.54%</td></tr>
            <tr><td style={{fontWeight:600}}>Franklin Solana</td><td className="ticker">SOLQ</td><td>SOL</td><td className="mono up" style={{fontWeight:700}}>5.80%</td><td className="mono">0.19%</td><td className="mono up" style={{fontWeight:700}}>5.61%</td></tr>
            <tr><td style={{fontWeight:600}}>Grayscale ETH Staking</td><td className="ticker">ETHW</td><td>ETH</td><td className="mono">2.50%</td><td className="mono">0.25%</td><td className="mono">2.25%</td></tr>
          </tbody>
        </table>
      </div>
      <div className="insight"><p><strong>Key insight:</strong> Staking yields are fundamentally different from bond coupons — they're generated by securing decentralized networks, not lending capital. This means <strong>zero credit risk</strong> (no issuer default) but exposure to <strong>protocol risk</strong> (slashing, smart contract bugs). The diversification benefit to a traditional income portfolio is substantial.</p></div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--red)",letterSpacing:".12em",marginBottom:".6rem",marginTop:"1.5rem"}}>STAKING RISKS — WHAT ADVISORS MUST UNDERSTAND</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:".65rem",marginBottom:"1.25rem"}}>
        {[
          {t:"Slashing Risk",d:"If a validator misbehaves (double-signing, extended downtime), a portion of staked tokens can be 'slashed' — permanently destroyed. ETF issuers mitigate this by diversifying across 20+ validators and using institutional-grade node operators.",severity:"Low (for ETFs)",c:"var(--amber)"},
          {t:"Yield Variability",d:"Staking yields fluctuate based on network participation rates and protocol economics. SOL yield has ranged from 5.5% to 7.8% over the past year. ETF expense ratios further reduce the net yield to shareholders.",severity:"Medium",c:"var(--gold)"},
          {t:"Lock-Up Periods",d:"Some protocols require unbonding periods (SOL: ~2-3 days, ETH: variable). During this time, tokens cannot be sold. ETF issuers manage liquidity pools to handle redemptions without impacting other holders.",severity:"Low (ETF managed)",c:"var(--green)"},
          {t:"Regulatory Risk",d:"SEC could reclassify staking rewards as securities in the future. The CLARITY Act is expected to address this. Current guidance permits staking ETFs but the framework is still evolving.",severity:"Medium-Low",c:"var(--blue)"},
        ].map(r => (
          <div key={r.t} className="card" style={{borderLeft:`3px solid ${r.c}`}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:".2rem"}}>
              <span style={{fontWeight:700,fontSize:".86rem"}}>{r.t}</span>
              <span className="mono" style={{fontSize:".55rem",color:r.c,fontWeight:600}}>{r.severity}</span>
            </div>
            <div style={{fontSize:".82rem",color:"var(--txt2)",lineHeight:1.65}}>{r.d}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Regulatory Roadmap (Page 3.2) ───
function RegulatoryRoadmap() {
  const [activeNode, setActiveNode] = useState(4);
  const events = [
    {date:"Jan 2024",title:"11 Spot BTC ETFs Approved",desc:"SEC simultaneously approves 11 spot Bitcoin ETFs — the most anticipated regulatory decision in crypto history. $4.6B traded on day one. BlackRock's IBIT hit $10B AUM in 7 weeks, the fastest in ETF history. The approval followed a decade of rejections and the Grayscale court ruling that forced the SEC's hand.",impact:"Advisors gained compliant BTC access for the first time. Platforms began adding crypto ETFs to approved product lists.",action:"Add crypto ETFs to approved product list. Begin suitability reviews for interested clients.",color:"var(--gold)",y:2024,status:"Complete",agency:"SEC"},
    {date:"Jul 2024",title:"Spot ETH ETFs Launch",desc:"SEC approves spot Ethereum ETF rule changes after initially signaling resistance. BlackRock's ETHA, Fidelity's FETH, and 7 other products begin trading. Accumulated $18B+ in AUM within 6 months. The approval confirmed the ETF framework extends beyond Bitcoin to other sufficiently decentralized crypto assets.",impact:"Second major crypto asset available via ETF. Two-asset diversification possible.",action:"Review two-asset allocation strategies (BTC/ETH). Update model portfolios.",color:"var(--blue)",y:2024,status:"Complete",agency:"SEC"},
    {date:"Mar 2025",title:"GENIUS Act Signed Into Law",desc:"Bipartisan stablecoin legislation establishes the first comprehensive US regulatory framework for digital assets. Payment stablecoins must maintain 1:1 reserves in cash, Treasuries, or approved assets. Issuers above $50B face Federal Reserve oversight; below $50B, state regulators supervise. Goldman Sachs, JPMorgan, and BofA all exploring stablecoin issuance under this framework.",impact:"First bipartisan crypto legislation. Signaled permanent regulatory acceptance. Stablecoin market projected to 6× by end 2026.",action:"Educate clients on stablecoin landscape. Monitor yield opportunities from compliant stablecoin platforms.",color:"var(--green)",y:2025,status:"Complete",agency:"Congress"},
    {date:"Jun 2025",title:"SOL/XRP ETF Wave",desc:"Multiple Solana and XRP spot ETF applications approved. Staking versions included for SOL products, creating the first income-generating crypto ETFs. Bitwise's BSOL (6.7% yield) and Franklin's SOLQ launched to strong demand. XRP approval confirmed the framework extends to tokens the SEC previously considered securities.",impact:"Third wave of crypto ETFs. Income-generating products fundamentally change the allocation conversation.",action:"Evaluate staking ETFs for income-focused clients. Update risk questionnaires to include yield-seeking exposure.",color:"var(--purple)",y:2025,status:"Complete",agency:"SEC"},
    {date:"Jul 2025",title:"In-Kind Creation Approved",desc:"SEC approves in-kind creation/redemption for crypto ETPs. Authorized Participants can now deliver actual BTC/ETH instead of cash only. This structural change reduces costs by eliminating cash drag, improves tax efficiency by reducing internal taxable events, and tightens NAV tracking from ~15-25bps to <5bps.",impact:"Crypto ETFs now match traditional ETF mechanics. The last structural disadvantage eliminated.",action:"Review tracking error improvement in existing positions. Consider switching to lower-cost share classes if available.",color:"var(--amber)",y:2025,status:"Complete",agency:"SEC"},
    {date:"Aug 2025",title:"Generic Listing Standards Proposed",desc:"SEC proposes 75-day fast-track approval process for crypto ETFs meeting defined criteria: sufficient market capitalization ($5B+ recommended), regulated futures market or equivalent surveillance, adequate institutional custody infrastructure, and 2+ years of auditable price history. Modeled on how equity ETFs are already approved.",impact:"Dramatically accelerates new product launches. Expect 50+ new filings within 6 months.",action:"Monitor new filings. Prepare for expanded product menu in client conversations.",color:"var(--blue)",y:2025,status:"Proposed",agency:"SEC"},
    {date:"Q1 2026",title:"CLARITY Act Expected",desc:"Comprehensive digital asset market structure legislation that defines which tokens are securities (SEC jurisdiction) vs. commodities (CFTC jurisdiction). Expected to create clear bright-line tests based on decentralization metrics, governance structure, and functional use. Would provide the legal certainty that institutional allocators have demanded.",impact:"Removes the largest source of regulatory uncertainty. Institutional floodgates expected to open.",action:"Prepare for increased institutional adoption. Update compliance policies to reflect new classification framework.",color:"var(--gold)",y:2026,status:"Expected",agency:"Congress"},
    {date:"H1 2026",title:"100+ Crypto ETFs Projected",desc:"Bloomberg Intelligence projects 100+ crypto ETF products by mid-2026. The product menu will include: single-asset spot (BTC, ETH, SOL, XRP, LTC+), multi-asset index (market-cap weighted, equal-weight, thematic), staking/yield (SOL, ETH, multi-asset), leveraged/inverse (2×, -1×, 3×), and early thematic (AI×Crypto, DeFi index).",impact:"Full product menu. Advisors can build diversified, risk-appropriate crypto sleeves.",action:"Develop tiered product selection criteria. Build shortlists for different client profiles.",color:"var(--green)",y:2026,status:"Projected",agency:"Industry"},
    {date:"2027+",title:"Tokenized Asset ETFs & DeFi Integration",desc:"ETFs holding tokenized real-world assets (bonds, real estate, private credit) on blockchain rails. Potential for 24/7 trading, instant settlement, and fractional ownership of traditionally illiquid assets. BlackRock's BUIDL fund ($2.5B in tokenized Treasuries) is the proof of concept.",impact:"Bridges traditional finance and DeFi infrastructure. Fundamentally changes asset management.",action:"Monitor tokenization developments. Begin educating clients on the convergence of TradFi and DeFi.",color:"var(--purple)",y:2027,status:"Emerging",agency:"SEC + CFTC"},
  ];

  const agencies = [...new Set(events.map(e=>e.agency))];
  const statusColors = {Complete:"var(--green)",Proposed:"var(--amber)",Expected:"var(--blue)",Projected:"var(--txt3)",Emerging:"var(--purple)"};

  return (
    <div className="page">
      <div className="tag" style={{color:"var(--green)"}}>Learn · Education</div>
      <h1 className="title">The Regulatory <em>Roadmap</em></h1>
      <p className="sub">Every major regulatory milestone from 2024 through 2027+ projections. Each includes the advisor action item — what you should do now in response.</p>

      <div className="stat-grid" style={{gridTemplateColumns:"repeat(4,1fr)",marginBottom:"1.5rem"}}>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--green)"}}>{events.filter(e=>e.status==="Complete").length}</div><div className="stat-l">Completed</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--amber)"}}>{events.filter(e=>e.status==="Proposed").length}</div><div className="stat-l">In Progress</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--blue)"}}>{events.filter(e=>e.status==="Expected"||e.status==="Projected").length}</div><div className="stat-l">Expected</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v">3</div><div className="stat-l">Agencies Involved</div></div>
      </div>

      <div style={{position:"relative",marginBottom:"2rem"}}>
        <div style={{position:"absolute",left:18,top:0,bottom:0,width:2,background:"var(--bdr)"}} />
        {events.map((e,i) => (
          <div key={i} style={{display:"flex",gap:"1.25rem",marginBottom:".85rem",cursor:"pointer"}} onClick={()=>setActiveNode(activeNode===i?null:i)}>
            <div style={{width:38,height:38,borderRadius:"50%",background:activeNode===i?e.color:"var(--card)",border:`2px solid ${activeNode===i?e.color:"var(--bdr)"}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,zIndex:1,transition:"all .3s"}}>
              <span className="mono" style={{fontSize:".5rem",fontWeight:700,color:activeNode===i?"var(--bg)":"var(--txt3)"}}>{e.y}</span>
            </div>
            <div className="card" style={{flex:1,borderLeft:`3px solid ${activeNode===i?e.color:"transparent"}`,transition:"all .3s"}}>
              <div style={{display:"flex",alignItems:"center",gap:".5rem",marginBottom:".2rem",flexWrap:"wrap"}}>
                <span className="mono" style={{fontSize:".62rem",color:e.color,fontWeight:600}}>{e.date}</span>
                <span className="mono" style={{fontSize:".52rem",padding:".1rem .35rem",borderRadius:3,background:(statusColors[e.status]||"var(--txt3)")+"15",color:statusColors[e.status]||"var(--txt3)",fontWeight:600}}>{e.status.toUpperCase()}</span>
                <span style={{fontSize:".62rem",color:"var(--txt3)"}}>{e.agency}</span>
              </div>
              <div style={{fontWeight:700,fontSize:".9rem",marginBottom:".2rem"}}>{e.title}</div>
              {activeNode===i && (
                <div style={{marginTop:".4rem"}}>
                  <div style={{fontSize:".84rem",color:"var(--txt2)",lineHeight:1.75,marginBottom:".65rem"}}>{e.desc}</div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:".5rem"}}>
                    <div style={{padding:".55rem .75rem",background:"var(--bg)",borderRadius:6,border:"1px solid var(--bdr)"}}>
                      <div className="mono" style={{fontSize:".55rem",color:e.color,letterSpacing:".1em",marginBottom:".15rem"}}>MARKET IMPACT</div>
                      <div style={{fontSize:".8rem",color:"var(--txt2)",lineHeight:1.5}}>{e.impact}</div>
                    </div>
                    <div style={{padding:".55rem .75rem",background:"var(--bg)",borderRadius:6,border:`1px solid ${e.color}30`}}>
                      <div className="mono" style={{fontSize:".55rem",color:"var(--gold)",letterSpacing:".1em",marginBottom:".15rem"}}>YOUR ACTION ITEM</div>
                      <div style={{fontSize:".8rem",color:"var(--txt)",lineHeight:1.5,fontWeight:500}}>{e.action}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="insight"><p><strong>The trajectory is clear and accelerating:</strong> From 0 spot crypto ETFs in 2023 to 100+ projected by mid-2026. Each regulatory milestone has been more permissive than the last. The GENIUS Act, CLARITY Act, generic listing standards, and in-kind approval are <strong style={{color:"var(--gold)"}}>systematically removing every barrier</strong> that kept advisors on the sidelines. The question is no longer "will regulation allow crypto?" — it's "how fast will the product menu expand?"</p></div>
    </div>
  );
}

// ─── Model Portfolio Builder (Page 2.4) ───
function PortfolioBuilder() {
  const [base, setBase] = useState("60/40");
  const [cryptoAlloc, setCryptoAlloc] = useState(5);
  const [btcW, setBtcW] = useState(60);
  const [ethW, setEthW] = useState(25);
  const [solW, setSolW] = useState(10);
  const [eqW, setEqW] = useState(5);
  const [preset, setPreset] = useState(null);

  const presets = [
    {name:"Bitcoin Core",btc:100,eth:0,sol:0,eq:0,alloc:5,desc:"Simplest. Pure BTC beta."},
    {name:"BTC + ETH",btc:80,eth:20,sol:0,eq:0,alloc:5,desc:"Two-asset diversification."},
    {name:"Broad Market",btc:60,eth:25,sol:10,eq:5,alloc:5,desc:"Full ecosystem exposure."},
    {name:"Income Focus",btc:40,eth:15,sol:35,eq:10,alloc:7,desc:"Maximize staking yield."},
    {name:"Growth",btc:35,eth:20,sol:25,eq:20,alloc:10,desc:"Maximum breadth + upside."},
    {name:"Conservative",btc:70,eth:30,sol:0,eq:0,alloc:3,desc:"Starter allocation."},
  ];

  const applyPreset = (i) => {
    const p = presets[i];
    setBtcW(p.btc); setEthW(p.eth); setSolW(p.sol); setEqW(p.eq); setCryptoAlloc(p.alloc); setPreset(i);
  };

  const total = btcW + ethW + solW + eqW;
  const expRet = 8 + (cryptoAlloc * 0.8); // simplified model
  const vol = 10 + (cryptoAlloc * 1.2);
  const sharpe = ((expRet - 4) / vol).toFixed(2);
  const maxDD = -(15 + cryptoAlloc * 1.8);
  const stakingYield = ((solW/100)*6.74 + (ethW/100)*2.5) * (cryptoAlloc/100);

  // Donut segments
  const segments = [
    {label:"BTC",pct:btcW*cryptoAlloc/100,color:"var(--gold)"},
    {label:"ETH",pct:ethW*cryptoAlloc/100,color:"var(--blue)"},
    {label:"SOL",pct:solW*cryptoAlloc/100,color:"var(--purple)"},
    {label:"Equity",pct:eqW*cryptoAlloc/100,color:"var(--amber)"},
    {label:"Traditional",pct:100-cryptoAlloc,color:"var(--txt3)"},
  ].filter(s => s.pct > 0);

  let cumAngle = 0;
  const arcs = segments.map(s => {
    const angle = (s.pct / 100) * 360;
    const start = cumAngle;
    cumAngle += angle;
    const sr = start * Math.PI / 180, er = cumAngle * Math.PI / 180;
    const x1 = 100 + 80 * Math.cos(sr), y1 = 100 + 80 * Math.sin(sr);
    const x2 = 100 + 80 * Math.cos(er), y2 = 100 + 80 * Math.sin(er);
    const large = angle > 180 ? 1 : 0;
    return {...s, d: `M 100 100 L ${x1} ${y1} A 80 80 0 ${large} 1 ${x2} ${y2} Z`};
  });

  return (
    <div className="page">
      <div className="tag" style={{color:"var(--gold)"}}>Build · Portfolio Construction</div>
      <h1 className="title">Model Portfolio <em>Builder</em></h1>
      <p className="sub">Construct a crypto sleeve and see real-time impact on portfolio metrics. Start with a preset or build custom.</p>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>PRESETS</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))",gap:".5rem",marginBottom:"1.5rem"}}>
        {presets.map((p,i) => (
          <button key={i} className={`filter ${preset===i?"on":""}`} style={{textAlign:"left",padding:".6rem .75rem"}} onClick={()=>applyPreset(i)}>
            <div style={{fontWeight:700,fontSize:".8rem"}}>{p.name}</div>
            <div style={{fontSize:".66rem",color:"var(--txt3)",marginTop:".1rem"}}>{p.desc}</div>
          </button>
        ))}
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1.5rem",marginBottom:"1.5rem"}}>
        <div>
          <div className="card">
            <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".1em",marginBottom:".75rem"}}>CRYPTO SLEEVE</div>
            <div className="sl-row"><div className="sl-h"><span className="sl-l">Total Crypto</span><span className="sl-v">{cryptoAlloc}%</span></div><input className="sl" type="range" min="0" max="20" step="1" value={cryptoAlloc} onChange={e=>{setCryptoAlloc(+e.target.value);setPreset(null)}}/></div>
            <div className="sl-row"><div className="sl-h"><span className="sl-l">BTC</span><span className="sl-v">{btcW}%</span></div><input className="sl" type="range" min="0" max="100" step="5" value={btcW} onChange={e=>{setBtcW(+e.target.value);setPreset(null)}}/></div>
            <div className="sl-row"><div className="sl-h"><span className="sl-l">ETH</span><span className="sl-v">{ethW}%</span></div><input className="sl" type="range" min="0" max="100" step="5" value={ethW} onChange={e=>{setEthW(+e.target.value);setPreset(null)}}/></div>
            <div className="sl-row"><div className="sl-h"><span className="sl-l">SOL</span><span className="sl-v">{solW}%</span></div><input className="sl" type="range" min="0" max="100" step="5" value={solW} onChange={e=>{setSolW(+e.target.value);setPreset(null)}}/></div>
            <div className="sl-row"><div className="sl-h"><span className="sl-l">Crypto Equity</span><span className="sl-v">{eqW}%</span></div><input className="sl" type="range" min="0" max="100" step="5" value={eqW} onChange={e=>{setEqW(+e.target.value);setPreset(null)}}/></div>
            {total !== 100 && <div style={{fontSize:".72rem",color:"var(--red)",marginTop:".2rem"}}>Weights total {total}% — should equal 100%</div>}
          </div>
        </div>
        <div>
          <div style={{display:"flex",justifyContent:"center",marginBottom:"1rem"}}>
            <svg viewBox="0 0 200 200" width="180" height="180">
              {arcs.map((a,i) => <path key={i} d={a.d} fill={a.color} opacity=".8" stroke="var(--bg)" strokeWidth="1.5"/>)}
              <circle cx="100" cy="100" r="45" fill="var(--bg)"/>
              <text x="100" y="95" textAnchor="middle" fill="var(--txt)" fontSize="18" fontWeight="700" fontFamily="JetBrains Mono">{cryptoAlloc}%</text>
              <text x="100" y="112" textAnchor="middle" fill="var(--txt3)" fontSize="8" fontFamily="JetBrains Mono">CRYPTO</text>
            </svg>
          </div>
          <div style={{display:"flex",flexWrap:"wrap",gap:".5rem",justifyContent:"center"}}>
            {segments.map(s => (
              <span key={s.label} style={{display:"flex",alignItems:"center",gap:".3rem",fontSize:".72rem",color:"var(--txt2)"}}>
                <span style={{width:8,height:8,borderRadius:2,background:s.color}}/>{s.label} {s.pct.toFixed(1)}%
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="stat-grid" style={{gridTemplateColumns:"repeat(5,1fr)"}}>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v">{expRet.toFixed(1)}%</div><div className="stat-l">Exp. Return</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v">{vol.toFixed(1)}%</div><div className="stat-l">Volatility</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--green)"}}>{sharpe}</div><div className="stat-l">Sharpe Ratio</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--red)"}}>{maxDD.toFixed(1)}%</div><div className="stat-l">Max Drawdown</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--green)"}}>{(stakingYield*100).toFixed(2)}%</div><div className="stat-l">Staking Yield</div></div>
      </div>

      {/* CORRELATION MATRIX */}
      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem",marginTop:"1.5rem"}}>ASSET CORRELATION MATRIX — ROLLING 1-YEAR (2025)</div>
      <div style={{fontSize:".78rem",color:"var(--txt3)",marginBottom:".5rem"}}>Low or negative correlations = diversification benefit. Below 0.3 = meaningful diversification.</div>
      {(() => {
        const assets = ["BTC","ETH","SOL","S&P 500","Bonds","Gold","REITs"];
        const corr = [
          [1.00,0.82,0.74,0.32,-.08,0.15,0.22],
          [0.82,1.00,0.78,0.38,-.05,0.11,0.28],
          [0.74,0.78,1.00,0.35,-.03,0.08,0.25],
          [0.32,0.38,0.35,1.00,-.25,0.05,0.68],
          [-.08,-.05,-.03,-.25,1.00,0.28,-.12],
          [0.15,0.11,0.08,0.05,0.28,1.00,0.10],
          [0.22,0.28,0.25,0.68,-.12,0.10,1.00],
        ];
        const cColor = v => v >= 0.7 ? "var(--red)" : v >= 0.3 ? "var(--amber)" : v >= 0 ? "var(--green)" : "var(--blue)";
        const cBg = v => v >= 0.7 ? "rgba(248,113,113,.12)" : v >= 0.3 ? "rgba(245,158,11,.08)" : v >= 0 ? "rgba(52,211,153,.08)" : "rgba(74,124,255,.12)";
        return (
          <div className="tbl-wrap" style={{marginBottom:"1.25rem"}}>
            <table className="tbl" style={{minWidth:500}}>
              <thead><tr><th></th>{assets.map(a => <th key={a} style={{fontSize:".68rem",textAlign:"center"}}>{a}</th>)}</tr></thead>
              <tbody>{assets.map((a,i) => (
                <tr key={a}><td style={{fontWeight:600,fontSize:".78rem"}}>{a}</td>
                  {corr[i].map((v,j) => (
                    <td key={j} className="mono" style={{textAlign:"center",fontSize:".72rem",fontWeight:i===j?700:500,color:i===j?"var(--txt3)":cColor(v),background:i===j?"transparent":cBg(v)}}>
                      {i===j?"—":v.toFixed(2)}
                    </td>
                  ))}
                </tr>
              ))}</tbody>
            </table>
          </div>
        );
      })()}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:".65rem",marginBottom:"1.25rem"}}>
        <div className="card" style={{borderLeft:"3px solid var(--green)"}}>
          <div style={{fontWeight:700,fontSize:".84rem",marginBottom:".15rem"}}>Best Diversifiers to Crypto</div>
          <div style={{fontSize:".82rem",color:"var(--txt2)",lineHeight:1.6}}>Bonds (−0.08 to BTC) and Gold (0.15) provide the strongest diversification against crypto volatility. A portfolio holding 60% equities / 30% bonds / 5% gold / 5% crypto achieves near-optimal risk-adjusted returns.</div>
        </div>
        <div className="card" style={{borderLeft:"3px solid var(--amber)"}}>
          <div style={{fontWeight:700,fontSize:".84rem",marginBottom:".15rem"}}>Intra-Crypto Diversification</div>
          <div style={{fontSize:".82rem",color:"var(--txt2)",lineHeight:1.6}}>BTC-ETH correlation is 0.82 — high, but meaningfully below 1.0. Adding SOL (0.74 to BTC) provides additional diversification. <strong>At 1-2% allocation: BTC-only</strong> (simplicity). <strong>At 3-5%: add ETH</strong> (Sharpe improves 0.02). <strong>At 5%+: add SOL</strong> (staking yield + lower correlation).</div>
        </div>
      </div>
    </div>
  );
}

// ─── Advisor Benchmarking (Page 2.3) ───
function Benchmarking() {
  const [myAlloc, setMyAlloc] = useState(3);
  const [myProducts, setMyProducts] = useState(1);

  const percentile = Math.min(95, Math.max(5, myAlloc * 12 + myProducts * 8));
  const surveyData = [
    {label:"0%",pct:63,desc:"Not allocating",yoy:"-5%",trend:"Shrinking — down from 68% in 2025"},
    {label:"1-2%",pct:12,desc:"Tracking position",yoy:"+2%",trend:"Growing — most common entry point"},
    {label:"3-5%",pct:14,desc:"Meaningful allocation",yoy:"+2%",trend:"Growing — the 'sweet spot' tier"},
    {label:"6-10%",pct:7,desc:"Conviction position",yoy:"+1%",trend:"Growing slowly — requires documented suitability"},
    {label:"10%+",pct:4,desc:"High conviction",yoy:"Flat",trend:"Stable — small group of specialists"},
  ];
  const peerInsights = [
    {metric:"Avg. allocation (allocating advisors)",value:"3.2%",color:"var(--gold)"},
    {metric:"Most common product",value:"IBIT (42%)",color:"var(--blue)"},
    {metric:"Rebalancing frequency",value:"Quarterly (68%)",color:"var(--green)"},
    {metric:"Primary motivation",value:"Client demand (54%)",color:"var(--amber)"},
    {metric:"Top concern",value:"Volatility (47%)",color:"var(--red)"},
  ];
  const practiceModels = [
    {model:"RIA (Fee-Only)",allocRate:41,avgAlloc:"4.1%",color:"var(--green)",note:"Highest adoption. No product restrictions. Fiduciary obligation supports allocation."},
    {model:"Hybrid RIA/BD",allocRate:35,avgAlloc:"3.5%",color:"var(--gold)",note:"Growing fast. Dual-registration gives flexibility. Compliance departments warming."},
    {model:"Independent BD",allocRate:28,avgAlloc:"2.8%",color:"var(--blue)",note:"Moderate adoption. Platform-dependent — varies by broker-dealer approved list."},
    {model:"Wirehouse",allocRate:18,avgAlloc:"1.9%",color:"var(--amber)",note:"Slowest adoption. Large compliance infrastructure = slower approval. But when they move, it's big."},
  ];
  const barriers = [
    {barrier:"Regulatory uncertainty",pct:39,segment:"Non-allocators",color:"var(--amber)",response:"GENIUS Act, in-kind approval, and 75-day fast-track have addressed this. Update your compliance team."},
    {barrier:"Volatility concerns",pct:33,segment:"Non-allocators",color:"var(--red)",response:"Show the stress test results: 5% allocation adds only 1.2% annualized volatility. The math is manageable."},
    {barrier:"Compliance restrictions",pct:22,segment:"Non-allocators",color:"var(--blue)",response:"86% of compliance departments have shifted from 'no' to 'how.' Bring IBIT's prospectus — it's an ETF, not 'crypto.'"},
    {barrier:"Lack of knowledge",pct:18,segment:"Non-allocators",color:"var(--purple)",response:"You're on this site. Complete the 101 learning path (25 min). Get DACFP certified. Knowledge is the easiest barrier to remove."},
  ];

  return (
    <div className="page">
      <div className="tag" style={{color:"var(--gold)"}}>Build · Portfolio Construction</div>
      <h1 className="title">Advisor <em>Benchmarking</em></h1>
      <p className="sub">How does your crypto allocation compare to peers? Based on the Bitwise/VettaFi 2026 Financial Advisor Survey (299 respondents, fielded Jan 2026).</p>

      <div className="stat-grid" style={{gridTemplateColumns:"repeat(4,1fr)",marginBottom:"1.5rem"}}>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v">32%</div><div className="stat-l">Advisors Allocating</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--green)"}}>+10%</div><div className="stat-l">YoY Increase</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--gold)"}}>3.2%</div><div className="stat-l">Avg Allocation</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--blue)"}}>67%</div><div className="stat-l">Plan to Increase</div></div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1.5rem",marginBottom:"1.5rem"}}>
        <div className="card">
          <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".1em",marginBottom:".75rem"}}>YOUR INPUTS</div>
          <div className="sl-row"><div className="sl-h"><span className="sl-l">Your Crypto Allocation</span><span className="sl-v">{myAlloc}%</span></div><input className="sl" type="range" min="0" max="15" step="1" value={myAlloc} onChange={e=>setMyAlloc(+e.target.value)}/></div>
          <div className="sl-row"><div className="sl-h"><span className="sl-l"># of Crypto Products Used</span><span className="sl-v">{myProducts}</span></div><input className="sl" type="range" min="0" max="8" step="1" value={myProducts} onChange={e=>setMyProducts(+e.target.value)}/></div>
          <div style={{textAlign:"center",padding:"1rem 0"}}>
            <div className="mono" style={{fontSize:"2.5rem",fontWeight:700,color:"var(--gold)"}}>{percentile}th</div>
            <div style={{fontSize:".82rem",color:"var(--txt2)"}}>percentile among allocating advisors</div>
            <div style={{fontSize:".72rem",color:"var(--txt3)",marginTop:".25rem"}}>{percentile>=75?"Top quartile — you're leading the adoption curve":percentile>=50?"Above median — ahead of most peers":percentile>=25?"Building momentum — on pace with the early majority":"Early stage — significant room to grow"}</div>
          </div>
        </div>
        <div className="card">
          <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".1em",marginBottom:".75rem"}}>PEER ALLOCATION DISTRIBUTION</div>
          {surveyData.map(s => (
            <div key={s.label} style={{marginBottom:".55rem"}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:".15rem"}}>
                <span style={{fontSize:".78rem",color:"var(--txt2)"}}>{s.label} <span style={{color:"var(--txt3)",fontSize:".68rem"}}>— {s.desc}</span></span>
                <div style={{display:"flex",gap:".5rem",alignItems:"center"}}>
                  <span className="mono" style={{fontSize:".62rem",color:s.yoy.startsWith("-")?"var(--red)":"var(--green)"}}>{s.yoy} YoY</span>
                  <span className="mono" style={{fontSize:".78rem",fontWeight:700}}>{s.pct}%</span>
                </div>
              </div>
              <div style={{height:6,background:"var(--bg)",borderRadius:3,overflow:"hidden"}}>
                <div style={{height:"100%",width:`${s.pct}%`,background:s.pct>20?"var(--blue)":"var(--gold)",borderRadius:3,opacity:.7}} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>ADOPTION BY PRACTICE MODEL</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:".65rem",marginBottom:"1.5rem"}}>
        {practiceModels.map(p => (
          <div key={p.model} className="card" style={{borderTop:`3px solid ${p.color}`}}>
            <div style={{fontWeight:700,fontSize:".86rem",marginBottom:".15rem"}}>{p.model}</div>
            <div className="mono" style={{fontSize:"1.2rem",fontWeight:700,color:p.color}}>{p.allocRate}%</div>
            <div style={{fontSize:".7rem",color:"var(--txt3)"}}>allocating · avg {p.avgAlloc}</div>
            <div style={{fontSize:".74rem",color:"var(--txt2)",marginTop:".35rem",lineHeight:1.5}}>{p.note}</div>
          </div>
        ))}
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>WHAT TOP ALLOCATORS DO DIFFERENTLY</div>
      <div className="stat-grid" style={{gridTemplateColumns:"repeat(auto-fill,minmax(190px,1fr))",marginBottom:"1.5rem"}}>
        {peerInsights.map(p => (
          <div key={p.metric} className="stat">
            <div className="stat-v" style={{color:p.color,fontSize:"1.05rem"}}>{p.value}</div>
            <div className="stat-l">{p.metric}</div>
          </div>
        ))}
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--red)",letterSpacing:".12em",marginBottom:".6rem"}}>TOP BARRIERS & HOW TO OVERCOME THEM</div>
      {barriers.map(b => (
        <div key={b.barrier} className="card" style={{marginBottom:".5rem",borderLeft:`3px solid ${b.color}`}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:".2rem"}}>
            <span style={{fontWeight:700,fontSize:".86rem"}}>{b.barrier}</span>
            <span className="mono" style={{fontSize:".7rem",color:b.color,fontWeight:700}}>{b.pct}%</span>
          </div>
          <div style={{fontSize:".82rem",color:"var(--txt2)",lineHeight:1.6}}>✓ <strong>How to overcome:</strong> {b.response}</div>
        </div>
      ))}

      <div className="insight"><p><strong>The trend is unmistakable:</strong> 32% of advisors now allocate to crypto — up from 22% in 2024 and 16% in 2023. Among those allocating, <strong style={{color:"var(--gold)"}}>67% plan to increase</strong> their allocation in 2026. The average position is 3.2%, and RIAs lead at 41% adoption vs. wirehouses at 18%. The early adopters are becoming the mainstream — and the laggards are losing clients to advisors who've already made the move.</p></div>
    </div>
  );
}

// ─── Tax-Loss Harvesting Calculator (NEW TOOL) ───
function TaxHarvester({ nav }) {
  const [portfolio, setPortfolio] = useState(1000000);
  const [cryptoPct, setCryptoPct] = useState(5);
  const [taxBracket, setTaxBracket] = useState(37);
  const [harvests, setHarvests] = useState(4);
  const [avgDip, setAvgDip] = useState(15);
  const [vehicle, setVehicle] = useState("etf");

  const cryptoVal = portfolio * cryptoPct / 100;
  const annualLoss = cryptoVal * (avgDip/100) * (harvests * 0.6);
  const stTaxSaved = annualLoss * (taxBracket/100);
  const ltTaxSaved = annualLoss * 0.20;
  const etfTaxSaved = stTaxSaved * 0.65;
  const directTaxSaved = stTaxSaved;
  const washSalePenalty = vehicle === "etf" ? annualLoss * 0.15 : 0;
  const netSavings = vehicle === "etf" ? etfTaxSaved - washSalePenalty : directTaxSaved;
  const tenYrValue = netSavings * ((Math.pow(1.08, 10) - 1) / 0.08);

  const pairs = [
    {from:"IBIT",to:"FBTC",asset:"BTC",note:"Different issuers, same underlying. Not substantially identical per current IRS guidance."},
    {from:"FBTC",to:"BITB",asset:"BTC",note:"Fidelity → Bitwise. Different index methodology. Strong harvesting pair."},
    {from:"ETHA",to:"FETH",asset:"ETH",note:"BlackRock → Fidelity ETH. Different custodians."},
    {from:"BSOL",to:"SOLQ",asset:"SOL",note:"Bitwise staking → Franklin. Different yield approaches."},
  ];

  return (
    <div className="page">
      <div className="tag" style={{color:"var(--gold)"}}>Build · Tax Tool</div>
      <h1 className="title">Tax-Loss Harvesting <em>Calculator</em></h1>
      <p className="sub">Estimate annual tax savings from systematic crypto ETF harvesting. Crypto's volatility is a feature for tax management — frequent dips create harvesting opportunities unavailable in traditional assets.</p>

      <div className="stat-grid" style={{gridTemplateColumns:"repeat(4,1fr)",marginBottom:"1.5rem"}}>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--green)"}}>{fmtD(netSavings)}</div><div className="stat-l">Annual Tax Savings</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v">{fmtD(annualLoss)}</div><div className="stat-l">Harvestable Losses</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--gold)"}}>{fmtD(tenYrValue)}</div><div className="stat-l">10-Year Compounded Value</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:vehicle==="etf"?"var(--amber)":"var(--green)"}}>{vehicle==="etf"?"30 days":"None"}</div><div className="stat-l">Wash Sale Window</div></div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1.25rem",marginBottom:"1.5rem"}}>
        <div className="card">
          <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".1em",marginBottom:".75rem"}}>YOUR INPUTS</div>
          <div className="sl-row"><div className="sl-h"><span className="sl-l">Portfolio Value</span><span className="sl-v">{fmtD(portfolio)}</span></div><input className="sl" type="range" min="250000" max="10000000" step="250000" value={portfolio} onChange={e=>setPortfolio(+e.target.value)}/></div>
          <div className="sl-row"><div className="sl-h"><span className="sl-l">Crypto Allocation</span><span className="sl-v">{cryptoPct}%</span></div><input className="sl" type="range" min="1" max="15" step="1" value={cryptoPct} onChange={e=>setCryptoPct(+e.target.value)}/></div>
          <div className="sl-row"><div className="sl-h"><span className="sl-l">Federal Tax Bracket</span><span className="sl-v">{taxBracket}%</span></div><input className="sl" type="range" min="10" max="37" step="2" value={taxBracket} onChange={e=>setTaxBracket(+e.target.value)}/></div>
          <div className="sl-row"><div className="sl-h"><span className="sl-l">Harvests Per Year</span><span className="sl-v">{harvests}</span></div><input className="sl" type="range" min="1" max="12" step="1" value={harvests} onChange={e=>setHarvests(+e.target.value)}/></div>
          <div className="sl-row"><div className="sl-h"><span className="sl-l">Avg Dip at Harvest</span><span className="sl-v">{avgDip}%</span></div><input className="sl" type="range" min="5" max="40" step="1" value={avgDip} onChange={e=>setAvgDip(+e.target.value)}/></div>
          <div style={{display:"flex",gap:".5rem",marginTop:".5rem"}}>
            {[{v:"etf",l:"Crypto ETFs"},{v:"direct",l:"Direct Crypto"}].map(o => (
              <button key={o.v} className={vehicle===o.v?"btn":"btn-outline"} style={{flex:1,fontSize:".74rem"}} onClick={()=>setVehicle(o.v)}>{o.l}</button>
            ))}
          </div>
        </div>
        <div className="card">
          <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".1em",marginBottom:".75rem"}}>TAX SAVINGS BREAKDOWN</div>
          <div style={{display:"flex",flexDirection:"column",gap:".5rem"}}>
            {[
              {l:"Gross harvestable losses",v:fmtD(annualLoss),c:"var(--txt2)"},
              {l:`Tax saved at ${taxBracket}% bracket`,v:fmtD(stTaxSaved),c:"var(--green)"},
              {l:vehicle==="etf"?"Wash sale constraint (−15%)":"No wash sale rule ✓",v:vehicle==="etf"?`−${fmtD(washSalePenalty)}`:"$0",c:vehicle==="etf"?"var(--red)":"var(--green)"},
              {l:"Net annual tax savings",v:fmtD(netSavings),c:"var(--gold)"},
              {l:"5-year compounded (at 8% reinvestment)",v:fmtD(netSavings*((Math.pow(1.08,5)-1)/0.08)),c:"var(--gold)"},
              {l:"10-year compounded",v:fmtD(tenYrValue),c:"var(--gold)"},
            ].map(r => (
              <div key={r.l} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:".35rem 0",borderBottom:"1px solid var(--bdr)"}}>
                <span style={{fontSize:".82rem",color:"var(--txt3)"}}>{r.l}</span>
                <span className="mono" style={{fontSize:".88rem",fontWeight:700,color:r.c}}>{r.v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--blue)",letterSpacing:".12em",marginBottom:".6rem"}}>HARVESTING SWAP PAIRS — MAINTAIN EXPOSURE WHILE REALIZING LOSSES</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:".65rem",marginBottom:"1.25rem"}}>
        {pairs.map(p => (
          <div key={p.from} className="card" style={{borderLeft:"3px solid var(--blue)"}}>
            <div style={{display:"flex",alignItems:"center",gap:".5rem",marginBottom:".2rem"}}>
              <span className="mono" style={{fontSize:".88rem",fontWeight:700,color:"var(--red)"}}>{p.from}</span>
              <span style={{color:"var(--txt3)"}}>→</span>
              <span className="mono" style={{fontSize:".88rem",fontWeight:700,color:"var(--green)"}}>{p.to}</span>
              <span className="mono" style={{fontSize:".55rem",color:"var(--txt3)",padding:".1rem .3rem",background:"var(--bg)",borderRadius:3}}>{p.asset}</span>
            </div>
            <div style={{fontSize:".78rem",color:"var(--txt3)"}}>{p.note}</div>
          </div>
        ))}
      </div>

      <div className="card" style={{borderLeft:"3px solid var(--amber)",marginBottom:"1rem"}}>
        <div style={{fontWeight:700,fontSize:".86rem",marginBottom:".2rem"}}>ETF vs. Direct Crypto: The Wash Sale Difference</div>
        <div style={{fontSize:".84rem",color:"var(--txt2)",lineHeight:1.7}}>Crypto ETFs <strong>are subject to wash sale rules</strong> (30-day waiting period). Direct crypto is <strong>not</strong> (per current IRS guidance — this may change). The optimal hybrid strategy: hold direct crypto in taxable accounts for unlimited tax-loss harvesting, hold ETFs in Roth IRA for tax-free growth. This combination generates <strong style={{color:"var(--gold)"}}>an estimated 1.5-3% annual after-tax alpha</strong> compared to ETFs alone.</div>
      </div>

      <div className="insight"><p><strong>Tax-loss harvesting is the most underappreciated benefit of crypto volatility.</strong> A 5% crypto allocation that drops 20% four times a year (common in crypto markets) generates ~{fmtD(annualLoss)} in harvestable losses. That's <strong style={{color:"var(--green)"}}>{fmtD(netSavings)}/year in tax savings</strong> — compounding to <strong style={{color:"var(--gold)"}}>{fmtD(tenYrValue)} over 10 years</strong>. Volatility isn't a bug — it's a tax feature.</p></div>
    </div>
  );
}

// ─── Retirement Sequence Risk Analyzer (NEW TOOL) ───
function RetirementSequence({ nav }) {
  const [nest, setNest] = useState(2000000);
  const [withdrawal, setWithdrawal] = useState(4);
  const [cryptoPct, setCryptoPct] = useState(3);
  const [crashYr, setCrashYr] = useState(1);
  const [crashDepth, setCrashDepth] = useState(50);

  const annualW = nest * (withdrawal / 100);
  const cryptoVal = nest * (cryptoPct / 100);
  const crashLoss = cryptoVal * (crashDepth / 100);
  const portfolioAfterCrash = nest - crashLoss;
  const wRate = annualW / portfolioAfterCrash * 100;

  // Simple 30-year projection
  const years = 30;
  const projections = useMemo(() => {
    const baseReturn = 0.07;
    const cryptoRecovery = 0.25;
    const paths = { withCrypto: [], withoutCrypto: [] };
    let balWith = nest, balWithout = nest;
    for (let y = 1; y <= years; y++) {
      if (y === crashYr) {
        balWith = balWith - (balWith * cryptoPct/100 * crashDepth/100);
      }
      balWith = (balWith - annualW) * (1 + baseReturn + (y > crashYr && y <= crashYr + 3 ? cryptoRecovery * cryptoPct/100 : 0));
      balWithout = (balWithout - annualW) * (1 + baseReturn);
      paths.withCrypto.push(Math.max(0, balWith));
      paths.withoutCrypto.push(Math.max(0, balWithout));
    }
    return paths;
  }, [nest, withdrawal, cryptoPct, crashYr, crashDepth]);

  const depletionYrWith = projections.withCrypto.findIndex(v => v <= 0);
  const depletionYrWithout = projections.withoutCrypto.findIndex(v => v <= 0);
  const yr30With = projections.withCrypto[29];
  const yr30Without = projections.withoutCrypto[29];

  return (
    <div className="page">
      <div className="tag" style={{color:"var(--amber)"}}>Implement · Retirement Tool</div>
      <h1 className="title">Retirement Sequence <em>Risk Analyzer</em></h1>
      <p className="sub">How does a crypto crash in early retirement affect portfolio longevity? This tool models sequence-of-returns risk for retirees with crypto allocations — the #1 question conservative clients ask.</p>

      <div className="stat-grid" style={{gridTemplateColumns:"repeat(4,1fr)",marginBottom:"1.5rem"}}>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--red)"}}>{fmtD(crashLoss)}</div><div className="stat-l">Year {crashYr} Crypto Loss</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v">{wRate.toFixed(2)}%</div><div className="stat-l">Effective Withdrawal Rate</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:yr30With>0?"var(--green)":"var(--red)"}}>{yr30With > 0 ? fmtD(yr30With) : "Depleted"}</div><div className="stat-l">Year 30 Balance (w/ Crypto)</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--txt2)"}}>{fmtD(yr30Without)}</div><div className="stat-l">Year 30 Balance (No Crypto)</div></div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1.25rem",marginBottom:"1.5rem"}}>
        <div className="card">
          <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".1em",marginBottom:".75rem"}}>SCENARIO INPUTS</div>
          <div className="sl-row"><div className="sl-h"><span className="sl-l">Retirement Nest Egg</span><span className="sl-v">{fmtD(nest)}</span></div><input className="sl" type="range" min="500000" max="10000000" step="100000" value={nest} onChange={e=>setNest(+e.target.value)}/></div>
          <div className="sl-row"><div className="sl-h"><span className="sl-l">Annual Withdrawal Rate</span><span className="sl-v">{withdrawal}%</span></div><input className="sl" type="range" min="2" max="6" step=".5" value={withdrawal} onChange={e=>setWithdrawal(+e.target.value)}/></div>
          <div className="sl-row"><div className="sl-h"><span className="sl-l">Crypto Allocation</span><span className="sl-v">{cryptoPct}%</span></div><input className="sl" type="range" min="0" max="10" step="1" value={cryptoPct} onChange={e=>setCryptoPct(+e.target.value)}/></div>
          <div className="sl-row"><div className="sl-h"><span className="sl-l">Crash Occurs in Year</span><span className="sl-v">{crashYr}</span></div><input className="sl" type="range" min="1" max="10" step="1" value={crashYr} onChange={e=>setCrashYr(+e.target.value)}/></div>
          <div className="sl-row"><div className="sl-h"><span className="sl-l">Crypto Crash Depth</span><span className="sl-v">−{crashDepth}%</span></div><input className="sl" type="range" min="20" max="80" step="5" value={crashDepth} onChange={e=>setCrashDepth(+e.target.value)}/></div>
        </div>
        <div className="card">
          <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".1em",marginBottom:".75rem"}}>30-YEAR PROJECTION</div>
          <div style={{display:"flex",flexDirection:"column",gap:".25rem"}}>
            {[0,4,9,14,19,24,29].map(i => (
              <div key={i} style={{display:"flex",alignItems:"center",gap:".5rem"}}>
                <span className="mono" style={{fontSize:".62rem",color:"var(--txt3)",width:35}}>Yr {i+1}</span>
                <div style={{flex:1,display:"flex",gap:".25rem",alignItems:"center"}}>
                  <div style={{height:14,background:"var(--gold)",borderRadius:3,opacity:.7,width:`${Math.min(100,projections.withCrypto[i]/nest*100)}%`,transition:"width .3s"}} />
                  <span className="mono" style={{fontSize:".58rem",color:"var(--gold)"}}>{projections.withCrypto[i]>0?fmtD(projections.withCrypto[i]):"$0"}</span>
                </div>
              </div>
            ))}
            <div style={{fontSize:".68rem",color:"var(--txt3)",marginTop:".3rem",display:"flex",gap:"1rem"}}>
              <span>━ <span style={{color:"var(--gold)"}}>With crypto ({cryptoPct}%)</span></span>
            </div>
          </div>
        </div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:".65rem",marginBottom:"1.25rem"}}>
        {[
          {label:"Conservative Retiree",alloc:"1-2%",crash:"−50% impact: "+fmtD(nest*0.015*0.5),note:"Max $15K loss on $2M. Barely moves the needle. 'Insurance premium' framing works.",c:"var(--green)"},
          {label:"Moderate Retiree",alloc:"3-5%",crash:"−50% impact: "+fmtD(nest*0.04*0.5),note:"$40K loss is noticeable but recoverable within 2-3 years with rebalancing. Portfolio longevity unaffected at 4% withdrawal.",c:"var(--gold)"},
          {label:"Aggressive Retiree",alloc:"5-10%",crash:"−50% impact: "+fmtD(nest*0.075*0.5),note:"$75K loss stresses the portfolio if it occurs in year 1-3. Only appropriate for retirees with pension income or part-time work.",c:"var(--red)"},
        ].map(s => (
          <div key={s.label} className="card" style={{borderTop:`3px solid ${s.c}`}}>
            <div style={{fontWeight:700,fontSize:".86rem",marginBottom:".2rem"}}>{s.label}</div>
            <div className="mono" style={{fontSize:".72rem",color:s.c,marginBottom:".15rem"}}>{s.alloc} allocation</div>
            <div style={{fontSize:".78rem",color:"var(--txt2)",marginBottom:".3rem"}}>{s.crash}</div>
            <div style={{fontSize:".76rem",color:"var(--txt3)",lineHeight:1.5}}>{s.note}</div>
          </div>
        ))}
      </div>

      <div className="insight"><p><strong>The sequence-of-returns math:</strong> A {crashDepth}% crypto crash in year {crashYr} of retirement with a {cryptoPct}% allocation causes a <strong style={{color:"var(--red)"}}>{fmtD(crashLoss)} loss</strong>, pushing your effective withdrawal rate from {withdrawal}% to {wRate.toFixed(2)}%. {wRate < 5 ? "This remains sustainable — the portfolio recovers within 2-3 years as crypto bounces back and the traditional allocation compounds." : "This is elevated. Consider reducing withdrawal temporarily or using a cash buffer strategy to avoid selling into the dip."} <strong style={{color:"var(--gold)"}}>The key insight: at {cryptoPct}% allocation, even a worst-case crypto crash barely dents a well-diversified retirement portfolio.</strong></p></div>
    </div>
  );
}

// ─── Client Proposal Generator (NEW TOOL) ───
function ProposalGenerator({ nav }) {
  const [clientAge, setClientAge] = useState(55);
  const [riskTolerance, setRiskTolerance] = useState("moderate");
  const [portfolioSize, setPortfolioSize] = useState(1500000);
  const [goals, setGoals] = useState(["growth"]);
  const [hasExperience, setHasExperience] = useState(false);
  const [showProposal, setShowProposal] = useState(false);

  const riskMap = { conservative: {alloc:2,products:["IBIT"],rationale:"Tracking position only. Exposure to the asset class with minimal risk contribution."}, moderate: {alloc:5,products:["IBIT","ETHA"],rationale:"Core allocation sized to improve Sharpe ratio while maintaining manageable risk contribution."}, aggressive: {alloc:8,products:["IBIT","ETHA","BSOL"],rationale:"Conviction allocation with income component via staking. Multi-asset diversification within crypto."} };
  const ageAdjust = clientAge >= 70 ? -2 : clientAge >= 60 ? -1 : clientAge <= 35 ? 2 : 0;
  const config = riskMap[riskTolerance];
  const finalAlloc = Math.max(1, config.alloc + ageAdjust);
  const cryptoVal = portfolioSize * finalAlloc / 100;
  const riskContrib = (finalAlloc * 5.4).toFixed(1);

  const proposal = {
    title: `Crypto ETF Allocation Proposal — ${riskTolerance.charAt(0).toUpperCase()+riskTolerance.slice(1)} Profile`,
    clientProfile: `Age ${clientAge}, ${riskTolerance} risk tolerance, ${fmtD(portfolioSize)} portfolio`,
    allocation: `${finalAlloc}% total crypto allocation (${fmtD(cryptoVal)})`,
    products: config.products.map(t => { const e = ETF_DB.find(x=>x.ticker===t); return e ? `${e.ticker} (${e.name}) — ${e.er}% ER` : t; }),
    rationale: config.rationale,
    riskMetrics: [
      `Risk contribution: ${riskContrib}% of total portfolio risk`,
      `Max drawdown impact: ${fmtD(cryptoVal * 0.50)} in worst-case scenario`,
      `Sharpe ratio improvement: ~0.${Math.round(finalAlloc*2.4)} estimated`,
      `Rebalancing: Quarterly, ±25% drift threshold`,
    ],
    accountPlacement: clientAge >= 60 ? "Roth IRA (tax-free growth on highest-vol asset)" : "Split: Roth IRA for ETFs, taxable for direct crypto (tax-loss harvesting)",
    nextSteps: ["Review risk acknowledgment form","Complete suitability questionnaire","Update IPS with crypto addendum","Schedule 90-day review"],
  };

  return (
    <div className="page">
      <div className="tag" style={{color:"var(--amber)"}}>Implement · Client Tool</div>
      <h1 className="title">Client Proposal <em>Generator</em></h1>
      <p className="sub">Input client parameters and generate a ready-to-present crypto ETF allocation proposal with specific products, rationale, risk metrics, and next steps.</p>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1.25rem",marginBottom:"1.5rem"}}>
        <div className="card">
          <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".1em",marginBottom:".75rem"}}>CLIENT PARAMETERS</div>
          <div className="sl-row"><div className="sl-h"><span className="sl-l">Client Age</span><span className="sl-v">{clientAge}</span></div><input className="sl" type="range" min="25" max="80" step="1" value={clientAge} onChange={e=>setClientAge(+e.target.value)}/></div>
          <div className="sl-row"><div className="sl-h"><span className="sl-l">Portfolio Size</span><span className="sl-v">{fmtD(portfolioSize)}</span></div><input className="sl" type="range" min="250000" max="10000000" step="250000" value={portfolioSize} onChange={e=>setPortfolioSize(+e.target.value)}/></div>
          <div style={{marginBottom:".75rem"}}>
            <div style={{fontSize:".78rem",color:"var(--txt2)",marginBottom:".35rem"}}>Risk Tolerance</div>
            <div style={{display:"flex",gap:".4rem"}}>
              {["conservative","moderate","aggressive"].map(r => (
                <button key={r} className={riskTolerance===r?"btn":"btn-outline"} style={{flex:1,fontSize:".72rem",textTransform:"capitalize"}} onClick={()=>setRiskTolerance(r)}>{r}</button>
              ))}
            </div>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:".5rem",marginBottom:".5rem"}}>
            <input type="checkbox" checked={hasExperience} onChange={e=>setHasExperience(e.target.checked)} style={{accentColor:"var(--gold)"}} />
            <span style={{fontSize:".78rem",color:"var(--txt2)"}}>Client has prior crypto experience</span>
          </div>
          <button className="btn" style={{width:"100%",marginTop:".5rem"}} onClick={()=>setShowProposal(true)}>Generate Proposal →</button>
        </div>

        <div className="card">
          <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".1em",marginBottom:".75rem"}}>RECOMMENDATION SUMMARY</div>
          <div style={{display:"flex",alignItems:"center",gap:".75rem",marginBottom:".75rem"}}>
            <div style={{fontSize:"2.2rem",fontFamily:"'JetBrains Mono',monospace",fontWeight:700,color:"var(--gold)"}}>{finalAlloc}%</div>
            <div><div style={{fontWeight:700,fontSize:".88rem"}}>Recommended Allocation</div><div style={{fontSize:".74rem",color:"var(--txt3)"}}>{fmtD(cryptoVal)} of {fmtD(portfolioSize)} portfolio</div></div>
          </div>
          <div style={{fontSize:".78rem",color:"var(--txt3)",marginBottom:".5rem"}}>Products: <strong style={{color:"var(--txt)"}}>{config.products.join(" + ")}</strong></div>
          <div style={{fontSize:".78rem",color:"var(--txt3)",marginBottom:".5rem"}}>Risk contribution: <strong style={{color:"var(--amber)"}}>{riskContrib}%</strong> of total portfolio risk</div>
          <div style={{fontSize:".78rem",color:"var(--txt3)",marginBottom:".5rem"}}>Account: <strong style={{color:"var(--txt)"}}>{proposal.accountPlacement}</strong></div>
          <div style={{fontSize:".78rem",color:"var(--txt2)",lineHeight:1.6,marginTop:".5rem",padding:".5rem",background:"var(--bg)",borderRadius:6}}>{config.rationale}</div>
        </div>
      </div>

      {showProposal && (
        <div className="card" style={{borderTop:"3px solid var(--gold)",marginBottom:"1.5rem"}}>
          <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".75rem"}}>GENERATED PROPOSAL — READY TO PRESENT</div>
          <div style={{fontFamily:"'Playfair Display',serif",fontSize:"1.15rem",fontWeight:700,marginBottom:".5rem"}}>{proposal.title}</div>
          <div style={{fontSize:".82rem",color:"var(--txt3)",marginBottom:"1rem"}}>{proposal.clientProfile}</div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem",marginBottom:"1rem"}}>
            <div>
              <div className="mono" style={{fontSize:".55rem",color:"var(--gold)",letterSpacing:".1em",marginBottom:".3rem"}}>ALLOCATION</div>
              <div style={{fontSize:".88rem",fontWeight:700,marginBottom:".3rem"}}>{proposal.allocation}</div>
              <div className="mono" style={{fontSize:".55rem",color:"var(--gold)",letterSpacing:".1em",marginBottom:".3rem",marginTop:".5rem"}}>PRODUCTS</div>
              {proposal.products.map((p,i) => <div key={i} style={{fontSize:".82rem",color:"var(--txt2)",marginBottom:".15rem"}}>{i+1}. {p}</div>)}
            </div>
            <div>
              <div className="mono" style={{fontSize:".55rem",color:"var(--gold)",letterSpacing:".1em",marginBottom:".3rem"}}>RISK METRICS</div>
              {proposal.riskMetrics.map((m,i) => <div key={i} style={{fontSize:".82rem",color:"var(--txt2)",marginBottom:".2rem",paddingLeft:".5rem",borderLeft:"2px solid var(--bdr)"}}>{m}</div>)}
            </div>
          </div>

          <div className="mono" style={{fontSize:".55rem",color:"var(--green)",letterSpacing:".1em",marginBottom:".3rem"}}>NEXT STEPS</div>
          <div style={{display:"flex",gap:".4rem",flexWrap:"wrap"}}>
            {proposal.nextSteps.map((s,i) => (
              <span key={i} style={{fontSize:".76rem",padding:".3rem .6rem",background:"rgba(52,211,153,.08)",border:"1px solid rgba(52,211,153,.2)",borderRadius:4,color:"var(--green)"}}>{i+1}. {s}</span>
            ))}
          </div>
        </div>
      )}

      <div className="insight"><p><strong>This proposal is educational, not investment advice.</strong> Always run through your firm's compliance workflow before presenting. The generated allocation is based on general frameworks — adjust for each client's specific circumstances, existing holdings, and stated objectives. {hasExperience ? "Client's prior crypto experience may support a more detailed product discussion." : "Since the client has no crypto experience, lead with education (the 101 learning path) before discussing specific allocations."}</p></div>
    </div>
  );
}

// ─── Implementation Guide (Page BUILD.NEW) ───
function ImplementationGuide({ nav }) {
  const [portfolio, setPortfolio] = useState(1000000);
  const [cryptoPct, setCryptoPct] = useState(5);
  const cryptoVal = portfolio * cryptoPct / 100;

  const accountPlacement = [
    {account:"Roth IRA",priority:"★★★ Optimal",color:"var(--green)",rationale:"Tax-free growth on highest-volatility asset. Mathematically optimal for assets with highest expected dispersion.",taxImpact:"No tax on gains, ever.",considerations:"$7K/yr limit ($8K if 50+). Penalty before 59½."},
    {account:"Traditional IRA / 401(k)",priority:"★★ Good",color:"var(--gold)",rationale:"Tax-deferred. Use when Roth capacity maxed. Crypto ETFs available on Fidelity/Schwab 401(k) platforms.",taxImpact:"All withdrawals taxed as ordinary income. RMDs at 73.",considerations:"RMDs force liquidation at potentially bad times."},
    {account:"Taxable Brokerage",priority:"★ Tactical",color:"var(--blue)",rationale:"Maximum flexibility. Best for tax-loss harvesting. Direct crypto (not ETFs) has no wash sale rule.",taxImpact:"Short-term gains as ordinary income. Long-term at 15-20%.",considerations:"ETFs subject to wash sale rule (unlike direct crypto)."},
    {account:"HSA",priority:"★★★ Hidden Gem",color:"var(--purple)",rationale:"Triple tax advantage. After 65, withdrawals for any purpose taxed as ordinary income.",taxImpact:"No tax on contributions, growth, or qualified withdrawals.",considerations:"$4,300 individual / $8,550 family limit. Must have HDHP."},
  ];

  const rebalancingProtocol = [
    {method:"Calendar-Based (Quarterly)",desc:"Rebalance Jan 1, Apr 1, Jul 1, Oct 1.",pros:"Simple, predictable. Optimal Sharpe (0.98) in backtests.",cons:"May miss large drifts.",best:"Most advisors."},
    {method:"Threshold-Based (±25% Drift)",desc:"Rebalance when allocation drifts 25%+ from target.",pros:"Captures more rebalancing alpha. TLH opportunities.",cons:"Requires monitoring. More taxable events.",best:"Active advisors."},
    {method:"Hybrid (Calendar + Threshold)",desc:"Quarterly review + threshold triggers between.",pros:"Best of both. Catches extreme moves.",cons:"Most complex to implement.",best:"Sophisticated practices."},
  ];

  const platformAvail = [
    {platform:"Schwab",btcSpot:"✓",ethSpot:"✓",solSpot:"✓",staking:"✓",notes:"Full access. Most flexible."},
    {platform:"Fidelity",btcSpot:"✓",ethSpot:"✓",solSpot:"✓",staking:"✓",notes:"Full access. Also offers FBTC."},
    {platform:"Pershing (BNY)",btcSpot:"✓",ethSpot:"✓",solSpot:"Partial",staking:"Pending",notes:"Most products. Check NetX360."},
    {platform:"LPL Financial",btcSpot:"✓",ethSpot:"✓",solSpot:"✓",staking:"Pending",notes:"Enhanced suitability docs required."},
    {platform:"Raymond James",btcSpot:"✓",ethSpot:"✓",solSpot:"Partial",staking:"No",notes:"Altcoin/staking under review."},
    {platform:"Morgan Stanley",btcSpot:"✓ (Qualified)",ethSpot:"Partial",solSpot:"No",staking:"No",notes:"$1.5M+ clients. Crypto training required."},
    {platform:"Merrill Lynch",btcSpot:"Solicited Only",ethSpot:"No",solSpot:"No",staking:"No",notes:"Client must request. Most restrictive."},
  ];

  return (
    <div className="page">
      <div className="tag" style={{color:"var(--gold)"}}>Build · Implementation</div>
      <h1 className="title">The Advisor's <em>Implementation Guide</em></h1>
      <p className="sub">Account placement, IPS language, rebalancing protocols, platform availability, and performance reporting — everything to go from understanding to implementing.</p>

      <div className="mono" style={{fontSize:".62rem",color:"var(--green)",letterSpacing:".12em",marginBottom:".6rem"}}>ACCOUNT PLACEMENT STRATEGY</div>
      {accountPlacement.map(a => (
        <div key={a.account} className="card" style={{marginBottom:".5rem",borderLeft:`3px solid ${a.color}`}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:".2rem"}}>
            <span style={{fontWeight:700,fontSize:".88rem"}}>{a.account}</span>
            <span className="mono" style={{fontSize:".65rem",color:a.color,fontWeight:700}}>{a.priority}</span>
          </div>
          <div style={{fontSize:".82rem",color:"var(--txt2)",lineHeight:1.6,marginBottom:".25rem"}}>{a.rationale}</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:".5rem",fontSize:".76rem"}}>
            <div><span style={{fontWeight:600,color:"var(--txt)"}}>Tax:</span> <span style={{color:"var(--txt3)"}}>{a.taxImpact}</span></div>
            <div><span style={{fontWeight:600,color:"var(--txt)"}}>Note:</span> <span style={{color:"var(--txt3)"}}>{a.considerations}</span></div>
          </div>
        </div>
      ))}

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem",marginTop:"1.25rem"}}>REBALANCING PROTOCOL</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:".65rem",marginBottom:"1.25rem"}}>
        {rebalancingProtocol.map(r => (
          <div key={r.method} className="card" style={{borderTop:"2px solid var(--gold)"}}>
            <div style={{fontWeight:700,fontSize:".82rem",marginBottom:".2rem"}}>{r.method}</div>
            <div style={{fontSize:".78rem",color:"var(--txt2)",lineHeight:1.5,marginBottom:".35rem"}}>{r.desc}</div>
            <div style={{fontSize:".72rem"}}><span style={{color:"var(--green)"}}>✓</span> {r.pros}</div>
            <div style={{fontSize:".72rem"}}><span style={{color:"var(--red)"}}>✗</span> {r.cons}</div>
            <div style={{fontSize:".72rem",color:"var(--blue)",marginTop:".15rem"}}>Best for: {r.best}</div>
          </div>
        ))}
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--blue)",letterSpacing:".12em",marginBottom:".6rem"}}>PLATFORM AVAILABILITY</div>
      <div className="tbl-wrap" style={{marginBottom:"1.25rem"}}>
        <table className="tbl" style={{minWidth:550}}>
          <thead><tr><th>Platform</th><th>BTC</th><th>ETH</th><th>SOL</th><th>Staking</th><th>Notes</th></tr></thead>
          <tbody>{platformAvail.map(p => (
            <tr key={p.platform}>
              <td style={{fontWeight:600}}>{p.platform}</td>
              <td style={{color:p.btcSpot==="✓"?"var(--green)":"var(--amber)"}}>{p.btcSpot}</td>
              <td style={{color:p.ethSpot==="✓"?"var(--green)":"var(--amber)"}}>{p.ethSpot}</td>
              <td style={{color:p.solSpot==="✓"?"var(--green)":"var(--amber)"}}>{p.solSpot}</td>
              <td style={{color:p.staking==="✓"?"var(--green)":"var(--amber)"}}>{p.staking}</td>
              <td style={{fontSize:".72rem",color:"var(--txt3)"}}>{p.notes}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>

      <div className="insight"><p><strong>The implementation gap is where most advisors stall.</strong> The advisors actually allocating have three things: <strong style={{color:"var(--gold)"}}>updated IPS language</strong>, a <strong style={{color:"var(--green)"}}>written rebalancing protocol</strong>, and <strong style={{color:"var(--blue)"}}>compliance pre-approval</strong>. Do those three things this week.</p></div>
    </div>
  );
}

// ─── Client Conversation Playbook (Page 4.1) ───
function ClientPlaybook() {
  const [activeArchetype, setActiveArchetype] = useState(0);
  const archetypes = [
    {name:"The Skeptic",icon:"🤨",type:"Boomer, conservative",color:"var(--red)",pct:"~35% of clients",
     context:"Believes crypto is speculative, a fad, or 'tulips.' Has heard bad press about FTX, volatility, scams. Typically high-net-worth with decades of traditional investing experience.",
     framework:"Acknowledge concerns → Separate speculation from allocation → Anchor in institutional data → Let numbers make the case",
     script:"\"You're right that crypto has been volatile — and I share your healthy skepticism about hype. But here's what's changed: BlackRock, Fidelity, and every major asset manager now offers crypto ETFs. In 2024, these products attracted $70 billion — the most successful ETF launch in history. This isn't about believing in crypto. It's about whether a 3% allocation to a new asset class improves your risk-adjusted returns. Morningstar's data says it does — Sharpe ratio improves from 0.86 to 0.98. I'd like to show you the numbers.\"",
     dataPoints:["$135B+ AUM in crypto ETFs (bigger than most alternative categories)","32% of advisors now allocating — up from 16% in 2023","5% allocation improves Sharpe from 0.86 to 0.98 (Morningstar)","BlackRock CEO: 'Bitcoin is a legitimate financial instrument'"],
     objections:["\"It's too volatile\" → Show 5% allocation only adds 1.2% to portfolio vol. A $1M portfolio loses $12K more in a COVID-type crash — manageable.","\"It has no intrinsic value\" → Neither does gold ($13T market cap). Bitcoin's value derives from mathematical scarcity (21M cap) and 180M+ wallets.","\"I'll wait for more data\" → Advisors who waited from Jan 2024 missed 32% returns. The data now spans 2+ years with $135B in institutional validation.","\"FTX proves it's unsafe\" → FTX was an exchange fraud. ETFs use Coinbase Custody ($320M insurance) and are SEC-regulated. Different universe."],
     followUp:"After initial allocation: schedule 90-day review. Show performance in context of full portfolio. If comfortable, discuss moving from 1% → 3%."},
    {name:"The FOMO Client",icon:"🚀",type:"Millennial, aggressive",color:"var(--amber)",pct:"~20% of clients",
     context:"Wants 30-50% in crypto. Has been buying on Coinbase. Excited but uninformed about risk contribution asymmetry. May have made money and feels invincible.",
     framework:"Validate enthusiasm → Redirect to risk-appropriate sizing → Show the math on concentration risk → Propose the hybrid strategy",
     script:"\"I love the conviction — you're ahead of most clients. Let me show you something though: at 5% allocation, crypto contributed 2.1% to portfolio returns last year. At 50%, you'd have experienced a 26% drawdown during October's pullback — that's $260,000 on a million-dollar portfolio. The sweet spot is 5-10%: you capture most of the upside without the sleepless nights. And I have a strategy that lets you keep your Coinbase holdings AND use ETFs for tax-advantaged accounts.\"",
     dataPoints:["5% alloc = 27% of portfolio risk (Morningstar) — it's already a big position from a risk perspective","10% alloc → 30% crypto crash = $30K loss on $1M. Can your financial plan survive that?","Quarterly rebalancing at 5% produced optimal Sharpe ratio (0.98)","The hybrid approach: direct crypto in taxable + ETFs in retirement = maximum after-tax return"],
     objections:["\"I want more exposure\" → Show the risk contribution chart. At 10%, crypto IS 42% of your risk. You're not diversifying anymore.","\"My friend made 5x\" → Ask about their friend's full portfolio. Survivorship bias — for every 5x winner, there are drawdown stories they don't tell.","\"Just this once, let me go big\" → Portfolio discipline IS the strategy. One-time bets are speculation, not investing."],
     followUp:"Set quarterly review with strict rebalancing. If alloc drifts above 8%, auto-rebalance to target. Document the agreed-upon ceiling."},
    {name:"The Curious Pro",icon:"🧐",type:"Mid-career professional",color:"var(--blue)",pct:"~25% of clients",
     context:"Colleague mentioned crypto ETFs. Open but cautious. Wants to understand before committing. Values data and professional credibility.",
     framework:"Education first → Institutional adoption narrative → Position as portfolio tool, not speculation → Low-commitment entry",
     script:"\"Great question — and I'm glad you asked rather than just buying something on your own. Crypto ETFs are now regulated investment products — same structure as any ETF in your portfolio. What's interesting is how they behave as a portfolio diversifier. Bitcoin has a long-term correlation of just 0.23 with the S&P 500. Adding even 3% has historically improved risk-adjusted returns. I'd suggest starting with 1-2% — a 'tracking position' — so you can see how it feels in your portfolio before we discuss going further.\"",
     dataPoints:["BTC long-term correlation to S&P: ~0.23 (one of the lowest of any major asset)","Optimal allocation range: 3-5% for balanced portfolios (Morningstar, Bitwise, BlackRock all converge)","Available in IRA, Roth, and increasingly 401(k). Roth is mathematically optimal for the highest-vol asset.","32% of advisors already allocating — this is becoming standard practice, not fringe"],
     objections:["\"I don't understand blockchain\" → You don't need to. You don't understand semiconductor physics to own NVIDIA. It's an ETF — same wrapper as SPY.","\"What about regulation?\" → GENIUS Act passed (bipartisan). CLARITY Act pending. In-kind approved. Regulatory trajectory is consistently more permissive.","\"Is this appropriate for me?\" → At 1-3%, it's appropriate for nearly any risk profile. We're talking about portfolio construction, not crypto belief."],
     followUp:"Send the 101 learning path articles. Schedule 60-day check-in. If comfortable, discuss moving from tracking (1%) to meaningful (3-5%)."},
    {name:"The Retiree",icon:"🏠",type:"60+, income-focused",color:"var(--green)",pct:"~15% of clients",
     context:"Conservative. Focused on preservation, income, and legacy. Skeptical but respects your advice. Concerned about leaving a stable estate.",
     framework:"Inflation hedge narrative → Very small allocation (1-2%) → 'Insurance policy' framing → Income via staking ETFs",
     script:"\"I know crypto sounds aggressive for someone in your stage of life. But here's the case for a 1-2% allocation: it's an inflation hedge. The US national debt just passed $36 trillion, and the dollar's purchasing power dropped 25% in the last decade. Bitcoin's fixed supply of 21 million means it can't be printed. Think of it as insurance — a small premium for protection against dollar debasement. And here's what might surprise you: staking ETFs now yield 2-6%, so there's actually an income component. It's not just growth.\"",
     dataPoints:["1% allocation = negligible risk impact (0.5% max loss if BTC drops 50%)","SOL staking ETFs yield 6.74%, ETH staking yields 2.5% — real income","$36T US national debt → structural dollar debasement thesis","At 1%, a 50% crypto crash affects the portfolio less than a 5% stock decline"],
     objections:["\"I can't afford losses\" → At 1%, a 50% crypto crash = 0.5% portfolio impact. That's less than a bad day in the stock market.","\"I don't have time to recover\" → Exactly why we keep it small. 1% is designed for people who can't afford to wait for recovery.","\"My spouse would be upset\" → Frame as inflation insurance, show the stress test results, and emphasize the income from staking."],
     followUp:"Quarterly review focused on income generation from staking. If comfortable after 6 months, discuss whether 2% is appropriate."},
    {name:"The DIY Crypto Owner",icon:"💎",type:"Gen Z/Millennial, already owns",color:"var(--purple)",pct:"~5% of clients",
     context:"Has Bitcoin on Coinbase. Considers themselves crypto-savvy. Skeptical about ETF 'middlemen.' Values decentralization and self-sovereignty.",
     framework:"Respect existing knowledge → Tax advantages they're missing → Retirement account access → Estate planning → The hybrid approach",
     script:"\"I respect the conviction — you're already ahead of 95% of investors. But here's what an ETF does that Coinbase can't: retirement account access. Putting BTC in a Roth IRA means tax-free growth on your most volatile asset — that's mathematically optimal. Plus, estate planning is dramatically simpler with ETFs than with crypto wallets and seed phrases. The smart play isn't one or the other: keep direct crypto in taxable accounts for unlimited tax-loss harvesting, and use ETFs in retirement accounts for tax-free compounding.\"",
     dataPoints:["Roth IRA = tax-free growth on highest-volatility asset (mathematically optimal account placement)","Direct crypto has no wash sale rule — unlimited tax-loss harvesting saves 2-3% annually","ETF in retirement: simpler estate planning, no seed phrase inheritance issues","0.25% ER vs. Coinbase effective cost (spread + gas + potential security risk)"],
     objections:["\"I don't need a middleman\" → ETFs solve specific problems direct can't: retirement access, estate simplicity, insurance.","\"Fees eat returns\" → 0.25% ER vs. Coinbase's effective 0.3%+ spread. And Roth tax-free growth > fee savings.","\"Not your keys, not your coins\" → True for exchanges. But Coinbase Custody has $320M insurance, SEC oversight, and multi-sig cold storage."],
     followUp:"Help consolidate their crypto strategy: direct holdings mapped, tax optimization reviewed, retirement accounts set up with ETFs."},
  ];
  const a = archetypes[activeArchetype];

  return (
    <div className="page">
      <div className="tag" style={{color:"var(--blue)"}}>Analyze · Reference</div>
      <h1 className="title">Client Conversation <em>Playbook</em></h1>
      <p className="sub">Research-backed scripts for the 5 most common client archetypes. Each includes a proven framework, opening script, data points, objection handling, and follow-up strategy.</p>

      <div className="stat-grid" style={{gridTemplateColumns:"repeat(5,1fr)",marginBottom:"1rem"}}>
        {archetypes.map((ar,i) => (
          <div key={i} className="stat" style={{textAlign:"center",cursor:"pointer",border:activeArchetype===i?`1px solid ${ar.color}`:"1px solid var(--bdr)"}} onClick={()=>setActiveArchetype(i)}>
            <div style={{fontSize:"1.2rem"}}>{ar.icon}</div>
            <div style={{fontWeight:700,fontSize:".72rem"}}>{ar.name}</div>
            <div style={{fontSize:".58rem",color:"var(--txt3)"}}>{ar.pct}</div>
          </div>
        ))}
      </div>

      <div className="card" style={{borderLeft:`3px solid ${a.color}`,marginBottom:"1rem"}}>
        <div style={{display:"flex",alignItems:"center",gap:".5rem",marginBottom:".5rem"}}>
          <span style={{fontSize:"1.4rem"}}>{a.icon}</span>
          <div><span style={{fontFamily:"'Playfair Display',serif",fontSize:"1.2rem",fontWeight:700}}>{a.name}</span> <span style={{fontSize:".78rem",color:"var(--txt3)",marginLeft:".5rem"}}>{a.type} · {a.pct}</span></div>
        </div>
        <div style={{fontSize:".84rem",color:"var(--txt2)",marginBottom:".75rem",lineHeight:1.6}}>{a.context}</div>
        <div className="mono" style={{fontSize:".6rem",color:a.color,letterSpacing:".1em",marginBottom:".3rem"}}>FRAMEWORK</div>
        <div style={{fontSize:".85rem",color:"var(--txt2)",marginBottom:"1rem",lineHeight:1.6}}>{a.framework}</div>

        <div className="mono" style={{fontSize:".6rem",color:"var(--gold)",letterSpacing:".1em",marginBottom:".3rem"}}>OPENING SCRIPT</div>
        <div style={{background:"var(--bg)",borderRadius:8,padding:"1rem",fontSize:".88rem",color:"var(--txt)",lineHeight:1.8,fontStyle:"italic",marginBottom:"1rem",border:"1px solid var(--bdr)"}}>
          {a.script}
        </div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem",marginBottom:"1rem"}}>
        <div className="card">
          <div className="mono" style={{fontSize:".6rem",color:"var(--green)",letterSpacing:".1em",marginBottom:".5rem"}}>DATA POINTS TO CITE</div>
          {a.dataPoints.map((d,i) => (
            <div key={i} style={{display:"flex",gap:".5rem",marginBottom:".4rem",fontSize:".82rem",color:"var(--txt2)",lineHeight:1.5}}>
              <span style={{color:"var(--green)",fontWeight:700,flexShrink:0}}>→</span>{d}
            </div>
          ))}
        </div>
        <div className="card">
          <div className="mono" style={{fontSize:".6rem",color:"var(--red)",letterSpacing:".1em",marginBottom:".5rem"}}>OBJECTION HANDLING</div>
          {a.objections.map((o,i) => (
            <div key={i} style={{fontSize:".8rem",color:"var(--txt2)",marginBottom:".5rem",lineHeight:1.55,paddingBottom:".4rem",borderBottom:i<a.objections.length-1?"1px solid var(--card2)":"none"}}>
              {o}
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{borderLeft:`3px solid var(--blue)`,marginBottom:"1.5rem"}}>
        <div className="mono" style={{fontSize:".58rem",color:"var(--blue)",letterSpacing:".1em",marginBottom:".3rem"}}>FOLLOW-UP STRATEGY</div>
        <div style={{fontSize:".84rem",color:"var(--txt2)",lineHeight:1.6}}>{a.followUp}</div>
      </div>

      <div className="insight"><p><strong>Universal principle:</strong> The best crypto conversation starts with the client's concern, not with crypto. Acknowledge their worldview first. Then use data — not opinions — to reframe. The goal isn't to convince them crypto is good. The goal is to show that a <strong style={{color:"var(--gold)"}}>small, properly-sized allocation improves their portfolio</strong> regardless of their personal feelings about crypto.</p></div>
    </div>
  );
}

// ─── Macro Forces 2026 (Page 3.6) ───
function MacroForces() {
  const [fedScenario, setFedScenario] = useState(1);
  const fedPaths = [
    {name:"Aggressive Cuts",desc:"Fed cuts 150+ bps by end 2026. Risk-on environment. Liquidity flood.",btcImpact:"+40-60%",spImpact:"+15-25%",goldImpact:"+10-15%",color:"var(--green)"},
    {name:"Hold Steady",desc:"Fed maintains current rate. Macro neutral. Crypto driven by adoption, not liquidity.",btcImpact:"+15-30%",spImpact:"+8-12%",goldImpact:"+5-8%",color:"var(--gold)"},
    {name:"Hikes Return",desc:"Inflation resurges, Fed forced to hike. Risk-off across all assets.",btcImpact:"-15-30%",spImpact:"-10-20%",goldImpact:"+15-25%",color:"var(--red)"},
  ];
  const corrData = [
    {period:"2015-2019",btcSp:0.05,label:"Pre-institutional"},
    {period:"2020 (COVID)",btcSp:0.58,label:"Risk-off spike"},
    {period:"2021 (Bull)",btcSp:0.35,label:"Risk-on correlated"},
    {period:"2022 (Bear)",btcSp:0.52,label:"Macro-driven sell"},
    {period:"2023-2024",btcSp:0.23,label:"ETF normalization"},
    {period:"2025-2026",btcSp:0.18,label:"Maturing asset"},
  ];
  const maxCorr = 0.7;
  const instFlows = [
    {buyer:"Sovereign Wealth Funds",detail:"Mubadala tripled IBIT position",pct:8,color:"var(--gold)"},
    {buyer:"Pension Funds",detail:"Wisconsin, Michigan, UK pension",pct:12,color:"var(--blue)"},
    {buyer:"Corporate Treasuries",detail:"MicroStrategy holds 3%+ of all BTC",pct:15,color:"var(--purple)"},
    {buyer:"RIAs & Advisors",detail:"32% now allocating (Bitwise survey)",pct:32,color:"var(--green)"},
    {buyer:"Retail via ETF",detail:"$70B+ into IBIT alone",pct:33,color:"var(--amber)"},
  ];
  const f = fedPaths[fedScenario];

  return (
    <div className="page">
      <div className="tag" style={{color:"var(--green)"}}>Learn · Education</div>
      <h1 className="title">Macro Forces Shaping <em>Crypto in 2026</em></h1>
      <p className="sub">Dollar debasement, correlation dynamics, Fed scenarios, and institutional flow analysis — the macro context every advisor needs.</p>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>THE DOLLAR DEBASEMENT THESIS</div>
      <div className="card" style={{marginBottom:"1.5rem"}}>
        <div style={{fontSize:".88rem",color:"var(--txt2)",lineHeight:1.8,marginBottom:"1rem"}}>Grayscale's #1 investment theme for 2026: the structural case for Bitcoin as a hedge against currency debasement. US national debt surpassed <strong style={{color:"var(--txt)"}}>$36 trillion</strong>. M2 money supply expanded 40% since 2020. The dollar's purchasing power has declined 25% in a decade. Bitcoin's fixed supply of 21 million creates a mathematical scarcity that no fiat currency can replicate.</div>
        <div className="stat-grid" style={{gridTemplateColumns:"repeat(4,1fr)"}}>
          <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--red)"}}>$36T+</div><div className="stat-l">US National Debt</div></div>
          <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--amber)"}}>+40%</div><div className="stat-l">M2 Since 2020</div></div>
          <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--red)"}}>-25%</div><div className="stat-l">USD Purchasing Power (10Y)</div></div>
          <div className="stat" style={{textAlign:"center"}}><div className="stat-v">21M</div><div className="stat-l">BTC Max Supply</div></div>
        </div>
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>CORRELATION DYNAMICS</div>
      <div className="card" style={{marginBottom:"1.5rem"}}>
        <div style={{fontSize:".82rem",color:"var(--txt3)",marginBottom:"1rem"}}>BTC–S&P 500 rolling correlation over time. Key insight: long-term ~0.2, but episodic spikes to 0.5+ during risk-off events.</div>
        {corrData.map(c => (
          <div key={c.period} style={{display:"flex",alignItems:"center",gap:".75rem",marginBottom:".5rem"}}>
            <div style={{width:100,fontSize:".75rem",color:"var(--txt2)",flexShrink:0}}>{c.period}</div>
            <div style={{flex:1,height:22,background:"var(--bg)",borderRadius:5,overflow:"hidden",position:"relative"}}>
              <div style={{height:"100%",width:`${(c.btcSp/maxCorr)*100}%`,background:c.btcSp>0.4?"var(--red)":c.btcSp>0.2?"var(--amber)":"var(--green)",borderRadius:5,opacity:.7}} />
            </div>
            <div className="mono" style={{width:35,fontSize:".78rem",fontWeight:700,textAlign:"right",color:c.btcSp>0.4?"var(--red)":"var(--txt)"}}>{c.btcSp}</div>
            <div style={{width:120,fontSize:".68rem",color:"var(--txt3)",flexShrink:0}}>{c.label}</div>
          </div>
        ))}
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>FED RATE SCENARIO MODELER</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:".5rem",marginBottom:"1rem"}}>
        {fedPaths.map((fp,i) => (
          <button key={i} className={`filter ${fedScenario===i?"on":""}`} style={{padding:".6rem .75rem",textAlign:"left"}} onClick={()=>setFedScenario(i)}>
            <div style={{fontWeight:700,fontSize:".82rem"}}>{fp.name}</div>
          </button>
        ))}
      </div>
      <div className="card" style={{borderLeft:`3px solid ${f.color}`,marginBottom:"1.5rem"}}>
        <div style={{fontSize:".85rem",color:"var(--txt2)",lineHeight:1.7,marginBottom:"1rem"}}>{f.desc}</div>
        <div className="stat-grid" style={{gridTemplateColumns:"repeat(3,1fr)"}}>
          <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:f.color}}>{f.btcImpact}</div><div className="stat-l">BTC Impact</div></div>
          <div className="stat" style={{textAlign:"center"}}><div className="stat-v">{f.spImpact}</div><div className="stat-l">S&P 500 Impact</div></div>
          <div className="stat" style={{textAlign:"center"}}><div className="stat-v">{f.goldImpact}</div><div className="stat-l">Gold Impact</div></div>
        </div>
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>INSTITUTIONAL FLOW ANALYSIS — WHO'S BUYING</div>
      <div className="card" style={{marginBottom:"1.5rem"}}>
        {instFlows.map(fl => (
          <div key={fl.buyer} style={{marginBottom:".65rem"}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:".2rem"}}>
              <span style={{fontSize:".82rem",fontWeight:600,color:"var(--txt)"}}>{fl.buyer}</span>
              <span className="mono" style={{fontSize:".78rem",fontWeight:700,color:fl.color}}>{fl.pct}%</span>
            </div>
            <div style={{fontSize:".74rem",color:"var(--txt3)",marginBottom:".3rem"}}>{fl.detail}</div>
            <div style={{height:5,background:"var(--bg)",borderRadius:3,overflow:"hidden"}}><div style={{height:"100%",width:`${fl.pct}%`,background:fl.color,borderRadius:3,opacity:.6}}/></div>
          </div>
        ))}
      </div>

      <div className="insight"><p><strong>The bull case:</strong> Declining correlation + increasing institutional adoption + structural dollar debasement = crypto as a genuine portfolio diversifier, not just a speculative bet. The bear case: episodic correlation spikes during risk-off events mean crypto won't protect you when you most need protection. <strong>The truth is both</strong> — which is why sizing matters more than conviction.</p></div>
    </div>
  );
}

// ─── AI × Crypto Convergence (Page 3.4) ───
function AICrypto() {
  const [activeTab, setActiveTab] = useState(0);
  const tabs = [
    {label:"The Thesis",content:{
      title:"Why AI Needs Crypto Rails",
      points:[
        {h:"Autonomous Agents Need Wallets",d:"AI agents that transact autonomously need programmable money. Traditional banking requires human authorization — crypto wallets don't. An AI agent can hold, send, and receive value with no human intermediary."},
        {h:"Micropayments at Scale",d:"AI-to-AI transactions will be tiny and frequent — fractions of a cent for API calls, data access, compute time. Traditional payment rails can't handle this. Crypto can settle micropayments instantly at near-zero cost."},
        {h:"Decentralized Compute Markets",d:"Training and running AI models requires massive compute. Projects like Bittensor, Akash, and Render create decentralized marketplaces where anyone can sell GPU time — priced and settled in crypto."},
        {h:"Data Ownership & Provenance",d:"Blockchain provides immutable proof of data origin, model training provenance, and content authenticity. Critical as deepfakes and AI-generated content proliferate."},
      ]
    }},
    {label:"Centralized vs. Decentralized",content:{
      title:"Two Visions for AI",
      rows:[
        {dim:"Control",central:"OpenAI, Google, Anthropic",decentral:"Bittensor, NEAR, Worldcoin"},
        {dim:"Compute",central:"Proprietary data centers",decentral:"Distributed GPU networks"},
        {dim:"Data",central:"Proprietary training data",decentral:"Open, tokenized datasets"},
        {dim:"Access",central:"API keys + subscription",decentral:"Permissionless, token-gated"},
        {dim:"Revenue",central:"Shareholders",decentral:"Token holders + contributors"},
        {dim:"Risk",central:"Concentration, censorship",decentral:"Coordination, quality control"},
      ]
    }},
    {label:"Investable Exposure",content:{
      title:"How to Access the AI×Crypto Theme",
      products:[
        {name:"Bittensor (TAO)",type:"Decentralized AI network",access:"Index ETFs (BITW, GDLC)"},
        {name:"Render (RNDR)",type:"Decentralized GPU rendering",access:"Crypto index funds"},
        {name:"Worldcoin (WLD)",type:"AI-proof identity verification",access:"Crypto index funds"},
        {name:"NEAR Protocol",type:"AI-focused smart contract platform",access:"Pending ETF applications"},
        {name:"Crypto Equity ETFs",type:"Holds companies building AI+crypto",access:"WGMI, DAPP, BLOK"},
        {name:"NVIDIA Exposure",type:"GPU infrastructure for both AI & crypto",access:"QQQ, SOXX, direct"},
      ]
    }},
  ];

  return (
    <div className="page">
      <div className="tag" style={{color:"var(--blue)"}}>Analyze · 301 Expert</div>
      <h1 className="title">The AI × Crypto <em>Convergence</em></h1>
      <p className="sub">Grayscale's #6 investment theme for 2026. How autonomous AI agents, decentralized compute, and crypto rails are converging into the next major technology narrative.</p>

      <div className="filters" style={{marginBottom:"1.5rem"}}>
        {tabs.map((t,i) => <button key={i} className={`filter ${activeTab===i?"on":""}`} onClick={()=>setActiveTab(i)}>{t.label}</button>)}
      </div>

      {activeTab === 0 && (
        <div>
          <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"1.2rem",fontWeight:700,marginBottom:"1rem"}}>{tabs[0].content.title}</h2>
          {tabs[0].content.points.map((p,i) => (
            <div key={i} className="card" style={{marginBottom:".75rem",borderLeft:"3px solid var(--purple)"}}>
              <div style={{fontWeight:700,fontSize:".9rem",marginBottom:".2rem"}}>{p.h}</div>
              <div style={{fontSize:".84rem",color:"var(--txt2)",lineHeight:1.7}}>{p.d}</div>
            </div>
          ))}
          <div className="insight"><p><strong>The meta-narrative:</strong> AI is the most transformative technology since the internet. Crypto is the most transformative financial infrastructure since the internet. Their intersection — autonomous agents with programmable money on decentralized networks — may be the defining technology story of 2027-2030.</p></div>
        </div>
      )}
      {activeTab === 1 && (
        <div>
          <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"1.2rem",fontWeight:700,marginBottom:"1rem"}}>{tabs[1].content.title}</h2>
          <div className="tbl-wrap">
            <table className="tbl" style={{minWidth:500}}>
              <thead><tr><th>Dimension</th><th style={{color:"var(--blue)"}}>Centralized AI</th><th style={{color:"var(--purple)"}}>Decentralized AI</th></tr></thead>
              <tbody>
                {tabs[1].content.rows.map(r => (
                  <tr key={r.dim}><td style={{fontWeight:600}}>{r.dim}</td><td>{r.central}</td><td>{r.decentral}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="insight" style={{marginTop:"1rem"}}><p>Both models will coexist. Centralized AI wins on <strong>quality and speed</strong>. Decentralized AI wins on <strong>censorship resistance, cost, and permissionless access</strong>. The investment thesis isn't one vs. the other — it's the infrastructure that bridges them.</p></div>
        </div>
      )}
      {activeTab === 2 && (
        <div>
          <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"1.2rem",fontWeight:700,marginBottom:"1rem"}}>{tabs[2].content.title}</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:".75rem"}}>
            {tabs[2].content.products.map(p => (
              <div key={p.name} className="card">
                <div style={{fontWeight:700,fontSize:".88rem",marginBottom:".15rem"}}>{p.name}</div>
                <div style={{fontSize:".78rem",color:"var(--txt3)",marginBottom:".4rem"}}>{p.type}</div>
                <div className="mono" style={{fontSize:".7rem",color:"var(--green)"}}>Access: {p.access}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Tokenization & RWAs (Page 3.3) ───
function Tokenization() {
  const categories = [
    {name:"Government Bonds",current:"$3.2B",projected:"$500B",pct:9,color:"var(--blue)",example:"BlackRock BUIDL ($2.5B), Franklin OnChain US Govt Fund ($400M)",leaders:"BlackRock, Franklin Templeton, Ondo Finance"},
    {name:"Private Credit",current:"$12B",projected:"$400B",pct:33,color:"var(--gold)",example:"Maple Finance, Centrifuge, Goldfinch",leaders:"Maple, Centrifuge, MakerDAO (allocates to RWAs)"},
    {name:"Real Estate",current:"$4B",projected:"$300B",pct:11,color:"var(--green)",example:"RealT (3,000+ tokenized properties), Lofty AI",leaders:"RealT, Propy, Roofstock onChain"},
    {name:"Commodities",current:"$1.5B",projected:"$200B",pct:4,color:"var(--amber)",example:"Paxos Gold (PAXG), Tether Gold (XAUT)",leaders:"Paxos, Tether, Perth Mint Gold Token"},
    {name:"Equities",current:"$800M",projected:"$400B",pct:2,color:"var(--purple)",example:"Securitize, tZERO, Backed Finance",leaders:"Securitize (BlackRock partnership), tZERO"},
    {name:"Other (Art, IP, etc.)",current:"$500M",projected:"$200B",pct:1,color:"var(--red)",example:"Masterworks ($800M in fine art fractionalized)",leaders:"Masterworks, Royal.io (music royalties)"},
  ];
  const totalCurrent = 22;
  const steps = [
    {n:1,t:"Traditional Asset Exists",d:"A bond, property deed, share certificate, or commodity warrant exists in the traditional financial system with established legal ownership and valuation."},
    {n:2,t:"Asset Gets Tokenized",d:"A regulated issuer creates a smart contract on Ethereum, Solana, or a permissioned chain (Provenance, Canton) that represents fractional ownership. Legal documents are updated to recognize on-chain ownership as the primary record."},
    {n:3,t:"Token Lives On-Chain",d:"The token can be traded, transferred, or used as collateral 24/7/365 with T+0 settlement. Compliance rules (KYC/AML, accreditation, transfer restrictions) are encoded directly in the smart contract — 'programmable compliance.'"},
    {n:4,t:"Investors Access via ETF or Direct",d:"ETF issuers (Bitwise, Grayscale, Franklin Templeton) are filing for RWA-focused products. Direct access also available through platforms like Securitize and Ondo. Expect the first RWA ETFs to launch in 2026-2027."},
  ];

  const tradVsToken = [
    {dim:"Settlement Time",trad:"T+2 (2 business days)",token:"T+0 (instant)",benefit:"Eliminates counterparty risk during settlement window"},
    {dim:"Trading Hours",trad:"Market hours (9:30-4:00 ET)",token:"24/7/365",benefit:"Global access, no after-hours gaps"},
    {dim:"Minimum Investment",trad:"$250K+ (most alternatives)",token:"$100+ (fractional tokens)",benefit:"Democratizes access to institutional assets"},
    {dim:"Transparency",trad:"Quarterly reports",token:"Real-time on-chain verification",benefit:"Investors can verify holdings at any time"},
    {dim:"Intermediaries",trad:"Broker → Custodian → Transfer Agent → Clearing House",token:"Smart contract handles all roles",benefit:"Lower fees, fewer points of failure"},
  ];

  return (
    <div className="page">
      <div className="tag" style={{color:"var(--green)"}}>Learn · Education</div>
      <h1 className="title">Tokenization & RWAs: <em>$36B → $2T</em></h1>
      <p className="sub">Real-world assets on blockchain rails. The $36 billion market today that McKinsey and Boston Consulting Group project will reach $2-4 trillion by 2030. This is the next chapter after crypto ETFs.</p>

      <div className="stat-grid" style={{gridTemplateColumns:"repeat(4,1fr)",marginBottom:"1.5rem"}}>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v">$36B+</div><div className="stat-l">Tokenized Today</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--green)"}}>$2T+</div><div className="stat-l">Projected by 2030</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--gold)"}}>55×</div><div className="stat-l">Growth Multiple</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--blue)"}}>$2.5B</div><div className="stat-l">BlackRock BUIDL Alone</div></div>
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>TOKENIZED ASSET BREAKDOWN</div>
      <div className="card" style={{marginBottom:"1.5rem",padding:"1.5rem"}}>
        {categories.map(c => (
          <div key={c.name} style={{marginBottom:".75rem"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:".2rem"}}>
              <span style={{fontSize:".82rem",fontWeight:600}}>{c.name}</span>
              <div style={{display:"flex",gap:"1rem",alignItems:"center"}}>
                <span className="mono" style={{fontSize:".72rem",color:"var(--txt3)"}}>{c.current}</span>
                <span style={{color:"var(--txt3)",fontSize:".65rem"}}>→</span>
                <span className="mono" style={{fontSize:".72rem",color:c.color,fontWeight:700}}>{c.projected}</span>
              </div>
            </div>
            <div style={{height:6,background:"var(--bg)",borderRadius:3,overflow:"hidden",marginBottom:".15rem"}}>
              <div style={{height:"100%",width:`${c.pct}%`,background:c.color,borderRadius:3,opacity:.7,minWidth:4}}/>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:".7rem",color:"var(--txt3)"}}>
              <span>{c.example}</span>
              <span style={{fontWeight:500}}>Leaders: {c.leaders}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>HOW TOKENIZATION WORKS</div>
      <div style={{display:"flex",flexDirection:"column",gap:0,marginBottom:"1.5rem"}}>
        {steps.map(s => (
          <div key={s.n} style={{display:"flex",gap:"1rem",paddingBottom:"1.1rem",position:"relative"}}>
            <div style={{width:34,height:34,borderRadius:"50%",background:"var(--card)",border:"2px solid var(--bdr)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'JetBrains Mono',monospace",fontSize:".7rem",fontWeight:700,color:"var(--gold)",flexShrink:0,zIndex:1}}>{s.n}</div>
            {s.n<4 && <div style={{position:"absolute",left:16,top:36,bottom:0,width:2,background:"var(--bdr)"}}/>}
            <div><div style={{fontWeight:700,fontSize:".86rem",marginBottom:".1rem"}}>{s.t}</div><div style={{fontSize:".8rem",color:"var(--txt2)",lineHeight:1.65}}>{s.d}</div></div>
          </div>
        ))}
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--blue)",letterSpacing:".12em",marginBottom:".6rem"}}>TRADITIONAL vs. TOKENIZED SETTLEMENT</div>
      <div className="tbl-wrap" style={{marginBottom:"1.5rem"}}>
        <table className="tbl" style={{minWidth:600}}>
          <thead><tr><th>Dimension</th><th>Traditional</th><th style={{color:"var(--green)"}}>Tokenized</th><th>Advisor Benefit</th></tr></thead>
          <tbody>{tradVsToken.map(r => (
            <tr key={r.dim}><td style={{fontWeight:600}}>{r.dim}</td><td style={{color:"var(--txt3)"}}>{r.trad}</td><td style={{color:"var(--green)"}}>{r.token}</td><td style={{fontSize:".76rem"}}>{r.benefit}</td></tr>
          ))}</tbody>
        </table>
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>WHAT ADVISORS NEED TO KNOW</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:".75rem",marginBottom:"1.5rem"}}>
        {[{t:"Fractional Ownership",d:"Tokenization enables $100 minimum investments in assets that traditionally required $250K+. This opens alternatives (private credit, real estate, fine art) to mass affluent clients for the first time.",c:"var(--gold)"},
          {t:"Programmable Compliance",d:"KYC/AML rules, accreditation checks, transfer restrictions, and holding periods are encoded directly in the smart contract. Compliance is automated, not manual. This reduces overhead and error rates.",c:"var(--green)"},
          {t:"24/7 Liquidity",d:"Tokenized assets can be traded any time, globally, with instant settlement. No more waiting for quarterly redemption windows or market hours. Secondary markets forming on regulated platforms.",c:"var(--blue)"},
          {t:"New ETF Category Coming",d:"Bitwise and Grayscale have filed for RWA-focused ETF products. Franklin Templeton already runs an on-chain Treasury fund. Expect the first diversified tokenized RWA ETFs to launch in 2026-2027.",c:"var(--purple)"}
        ].map(i => (
          <div key={i.t} className="card" style={{borderLeft:`3px solid ${i.c}`}}>
            <div style={{fontWeight:700,fontSize:".88rem",marginBottom:".2rem"}}>{i.t}</div>
            <div style={{fontSize:".82rem",color:"var(--txt2)",lineHeight:1.65}}>{i.d}</div>
          </div>
        ))}
      </div>

      <div className="insight"><p><strong>BlackRock's signal is unmistakable:</strong> Their BUIDL fund (tokenized US Treasuries on Ethereum) has attracted $2.5 billion. Larry Fink has called tokenization "the next generation for markets." When the world's largest asset manager moves this aggressively, it's not experimental — it's <strong style={{color:"var(--gold)"}}>directional</strong>. Advisors should understand this category now because tokenized assets will begin appearing in model portfolios within 2-3 years. The advisors who learn the plumbing now will be the ones building with it first.</p></div>
    </div>
  );
}

// ─── Due Diligence Question Bank (Page 4.3) ───
function DueDiligence() {
  const [checked, setChecked] = useState({});
  const [activeSection, setActiveSection] = useState(0);
  const toggle = (id) => setChecked(p => ({...p, [id]: !p[id]}));
  const sections = [
    {name:"Product Structure",color:"var(--gold)",questions:[
      {id:"ps1",q:"What is the fund's legal structure?",good:"Grantor trust (spot ETFs) or 1940 Act fund. Each has different tax, regulatory, and operational implications."},
      {id:"ps2",q:"Is this a spot or futures-based product?",good:"Spot products hold actual crypto. Futures products have roll costs and tracking error. Spot is generally preferred for long-term holdings."},
      {id:"ps3",q:"Does the fund support in-kind creation/redemption?",good:"Since July 2025, SEC allows in-kind for crypto ETPs. Products with in-kind have better tax efficiency and tighter tracking."},
      {id:"ps4",q:"What is the expense ratio, and are there fee waivers?",good:"Competitive range: 0.15-0.25%. Check if waivers are temporary. Compare total cost of ownership, not just ER."},
      {id:"ps5",q:"What index or benchmark does it track?",good:"Spot ETFs track a reference rate (CME CF BRR for Bitcoin). Know which rate and how often NAV is calculated."},
    ]},
    {name:"Custody & Security",color:"var(--blue)",questions:[
      {id:"cs1",q:"Who is the custodian?",good:"Major custodians: Coinbase Custody, Fidelity Digital Assets, Gemini. Check their insurance, audit history, and regulatory status."},
      {id:"cs2",q:"What type of storage is used?",good:"Cold storage (offline, multi-signature) is the gold standard. Ask about geographic distribution of keys."},
      {id:"cs3",q:"What is the insurance coverage?",good:"Coinbase carries $320M in coverage. Fidelity self-custodies. Know the coverage amount and what scenarios it covers."},
      {id:"cs4",q:"Has there been a security incident?",good:"No major custody breach among SEC-regulated crypto ETFs. Check the custodian's track record across all clients."},
      {id:"cs5",q:"How are private keys managed?",good:"Multi-signature (multi-sig) requiring multiple key holders to authorize transactions. No single point of failure."},
    ]},
    {name:"Tax & Compliance",color:"var(--green)",questions:[
      {id:"tc1",q:"How are distributions and gains taxed?",good:"Spot: standard capital gains. Futures: 60/40 (Section 1256). Staking: ordinary income on rewards. Know the structure."},
      {id:"tc2",q:"Does the wash sale rule apply?",good:"Yes for ETFs, no for direct crypto (currently). This is the #1 tax difference between ETF and direct ownership."},
      {id:"tc3",q:"Is this product approved on our platform?",good:"Check BD/custodian approval. Some wirehouses have complex product designations or require additional training."},
      {id:"tc4",q:"What suitability documentation is required?",good:"Most BDs require enhanced suitability documentation. Some require client attestation for crypto-related products."},
      {id:"tc5",q:"Are there concentration limits?",good:"Many compliance departments limit crypto ETF allocation to 5-10% of client portfolio. Check your firm's policy."},
    ]},
    {name:"Performance & Risk",color:"var(--amber)",questions:[
      {id:"pr1",q:"What is the historical tracking error?",good:"Best-in-class spot ETFs have tracking error under 50bps annually. Higher ER products (GBTC at 1.50%) will have more."},
      {id:"pr2",q:"What was the maximum drawdown?",good:"BTC spot ETFs experienced ~52% max drawdown (COVID 2020 equivalent). Clients must understand this is possible."},
      {id:"pr3",q:"How does this fit the client's risk profile?",good:"5% crypto = 27% risk contribution (Morningstar). Ensure the allocation is sized to the client's risk tolerance."},
      {id:"pr4",q:"What is the rebalancing plan?",good:"Quarterly rebalancing optimal (Sharpe 0.98). Have a written plan before the first trade."},
      {id:"pr5",q:"Is there a staking component?",good:"Staking ETFs (BSOL, ETHW) generate yield but introduce slashing risk. Understand the validator diversification approach."},
    ]},
  ];
  const totalQ = sections.reduce((s,sec) => s + sec.questions.length, 0);
  const checkedCount = Object.values(checked).filter(Boolean).length;
  const s = sections[activeSection];

  return (
    <div className="page">
      <div className="tag" style={{color:"var(--blue)"}}>Analyze · Reference</div>
      <h1 className="title">Due Diligence <em>Question Bank</em></h1>
      <p className="sub">20 essential questions across 4 categories. Check off items as you complete your due diligence process.</p>

      <div className="card" style={{marginBottom:"1.5rem",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div>
          <div style={{fontSize:".82rem",color:"var(--txt2)"}}>Progress</div>
          <div className="mono" style={{fontSize:"1.1rem",fontWeight:700,color:checkedCount===totalQ?"var(--green)":"var(--gold)"}}>{checkedCount} / {totalQ} complete</div>
        </div>
        <div style={{width:200,height:8,background:"var(--bg)",borderRadius:4,overflow:"hidden"}}>
          <div style={{height:"100%",width:`${(checkedCount/totalQ)*100}%`,background:checkedCount===totalQ?"var(--green)":"var(--gold)",borderRadius:4,transition:"width .3s"}} />
        </div>
      </div>

      <div className="filters" style={{marginBottom:"1rem"}}>
        {sections.map((sec,i) => (
          <button key={i} className={`filter ${activeSection===i?"on":""}`} onClick={()=>setActiveSection(i)} style={{borderColor:activeSection===i?sec.color:""}}>
            {sec.name} ({sec.questions.filter(q=>checked[q.id]).length}/{sec.questions.length})
          </button>
        ))}
      </div>

      <div style={{display:"flex",flexDirection:"column",gap:".6rem"}}>
        {s.questions.map(q => (
          <div key={q.id} className="card" style={{borderLeft:`3px solid ${checked[q.id]?"var(--green)":s.color}`,cursor:"pointer",opacity:checked[q.id]?.7:1}} onClick={()=>toggle(q.id)}>
            <div style={{display:"flex",gap:".75rem",alignItems:"flex-start"}}>
              <div style={{width:22,height:22,borderRadius:4,border:`2px solid ${checked[q.id]?"var(--green)":"var(--bdr)"}`,background:checked[q.id]?"rgba(52,211,153,.15)":"none",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:2,fontSize:".7rem",color:"var(--green)",fontWeight:700}}>
                {checked[q.id] ? "✓" : ""}
              </div>
              <div style={{flex:1}}>
                <div style={{fontWeight:700,fontSize:".88rem",marginBottom:".2rem",textDecoration:checked[q.id]?"line-through":"none",color:checked[q.id]?"var(--txt3)":"var(--txt)"}}>{q.q}</div>
                <div style={{fontSize:".8rem",color:"var(--txt3)",lineHeight:1.6}}><span className="mono" style={{fontSize:".62rem",color:"var(--green)",marginRight:".3rem"}}>GOOD ANSWER:</span>{q.good}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--red)",letterSpacing:".12em",marginBottom:".6rem",marginTop:"1rem"}}>RED FLAGS — WHEN TO WALK AWAY FROM A CRYPTO ETF</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:".65rem",marginBottom:"1.25rem"}}>
        {[
          {flag:"Expense ratio above 1%",d:"With IBIT at 0.25% and BTC mini at 0.15%, anything above 1% is an obsolete product (looking at you, GBTC at 1.50%). The fee drag compounds dramatically over time."},
          {flag:"No recognized custodian",d:"If the product doesn't custody with Coinbase, Fidelity Digital, or a similarly regulated entity with insurance, the operational risk is too high for advisory portfolios."},
          {flag:"AUM below $100M",d:"Low-AUM funds risk closure or liquidation. Stick with products above $500M for core positions. Smaller funds may be acceptable for tactical exposure."},
          {flag:"No in-kind creation mechanism",d:"Since July 2025, in-kind is the gold standard. Cash-only products have higher costs, worse tax efficiency, and looser NAV tracking."},
        ].map(r => (
          <div key={r.flag} className="card" style={{borderLeft:"3px solid var(--red)"}}>
            <div style={{fontWeight:700,fontSize:".84rem",color:"var(--red)",marginBottom:".15rem"}}>🚩 {r.flag}</div>
            <div style={{fontSize:".82rem",color:"var(--txt2)",lineHeight:1.6}}>{r.d}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
function FlowTracker() {
  const [period, setPeriod] = useState("all");
  const monthlyFlows = [
    {month:"Jan 2024",btc:4600,eth:0,sol:0,event:"11 Spot BTC ETFs launch",note:"$4.6B day-one volume — largest ETF launch in history"},
    {month:"Feb 2024",btc:6200,eth:0,sol:0,event:"IBIT passes $10B AUM",note:"Fastest ETF to $10B — 7 weeks (previous record: 2 years)"},
    {month:"Mar 2024",btc:4800,eth:0,sol:0,event:"BTC hits $73K ATH",note:"Price-driven inflows. GBTC outflows begin decelerating"},
    {month:"Apr 2024",btc:-1200,eth:0,sol:0,event:"First monthly outflows (GBTC)",note:"GBTC rotation: investors switching from 1.50% ER to 0.25% alternatives"},
    {month:"May 2024",btc:2100,eth:0,sol:0,event:"ETH ETF rule change approved",note:"Surprise SEC approval reignited flows across all BTC products"},
    {month:"Jun 2024",btc:1800,eth:0,sol:0,event:"Pre-ETH ETF anticipation",note:"Quiet month. Institutional allocators waiting for ETH launch"},
    {month:"Jul 2024",btc:2400,eth:1200,sol:0,event:"Spot ETH ETFs launch",note:"9 spot ETH ETFs launch simultaneously. ETHA leads with $1B week-one"},
    {month:"Aug 2024",btc:1500,eth:800,sol:0,event:"Summer consolidation",note:"Typical seasonal slowdown. Flows steady but lower volume"},
    {month:"Sep 2024",btc:3200,eth:600,sol:0,event:"Rate cut rally begins",note:"Fed rate cut catalyzed risk-on rotation across all crypto products"},
    {month:"Oct 2024",btc:5400,eth:1100,sol:0,event:"Election momentum",note:"Pre-election positioning. Institutional allocators front-running policy change"},
    {month:"Nov 2024",btc:8200,eth:2400,sol:0,event:"BTC breaks $100K",note:"Peak month: $10.6B combined. Post-election euphoria + $100K milestone"},
    {month:"Dec 2024",btc:4100,eth:1800,sol:0,event:"Year-end rebalancing",note:"Tax-loss harvesting in GBTC/ETHE → reinvestment in low-fee alternatives"},
    {month:"Q1 2025",btc:12000,eth:3200,sol:0,event:"Institutional wave continues",note:"Pension funds and endowments entering. Model portfolio inclusion accelerating"},
    {month:"Q2 2025",btc:8500,eth:2800,sol:800,event:"SOL ETFs launch",note:"Third crypto asset class available via ETF. Staking yields attract income seekers"},
    {month:"Q3 2025",btc:6200,eth:1500,sol:1200,event:"In-kind approved",note:"Structural improvement. Tracking error compression triggers model portfolio adds"},
    {month:"Q4 2025",btc:5800,eth:2200,sol:900,event:"Staking ETFs launch",note:"Income-generating crypto products create new allocation thesis for conservative portfolios"},
    {month:"Jan 2026",btc:4200,eth:1800,sol:600,event:"2-year anniversary flows",note:"Steady state. Flows driven by organic advisor adoption, not event catalysts"},
  ];
  const maxFlow = Math.max(...monthlyFlows.map(f => f.btc + f.eth + f.sol));
  const cumBtc = monthlyFlows.reduce((s,f) => { s.push((s[s.length-1]||0)+f.btc); return s; }, []);
  const totalBtc = cumBtc[cumBtc.length-1];
  const totalEth = monthlyFlows.reduce((s,f)=>s+f.eth,0);
  const totalSol = monthlyFlows.reduce((s,f)=>s+f.sol,0);
  const totalAll = totalBtc + totalEth + totalSol;
  const avgMonthly = totalAll / monthlyFlows.length;
  const peakMonth = monthlyFlows.reduce((max,f) => (f.btc+f.eth+f.sol) > (max.btc+max.eth+max.sol) ? f : max);

  return (
    <div className="page">
      <div className="tag" style={{color:"var(--blue)"}}>Analyze · Market Data</div>
      <h1 className="title">ETF Flow <em>Tracker</em></h1>
      <p className="sub">Cumulative net flows by asset class with event annotations and institutional context. Hover over any period for detailed notes on what drove the flows.</p>

      <div className="stat-grid" style={{gridTemplateColumns:"repeat(4,1fr)",marginBottom:"1rem"}}>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--gold)"}}>${(totalBtc/1000).toFixed(1)}B</div><div className="stat-l">BTC ETF Flows</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--blue)"}}>${(totalEth/1000).toFixed(1)}B</div><div className="stat-l">ETH ETF Flows</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--purple)"}}>${(totalSol/1000).toFixed(1)}B</div><div className="stat-l">SOL ETF Flows</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--green)"}}>${(totalAll/1000).toFixed(1)}B</div><div className="stat-l">Total Net Flows</div></div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:".65rem",marginBottom:"1.5rem"}}>
        <div className="card" style={{textAlign:"center",borderTop:"2px solid var(--gold)"}}>
          <div style={{fontSize:".68rem",color:"var(--txt3)"}}>Avg Monthly Inflow</div>
          <div className="mono" style={{fontSize:"1rem",fontWeight:700,color:"var(--gold)"}}>${(avgMonthly/1000).toFixed(1)}B</div>
        </div>
        <div className="card" style={{textAlign:"center",borderTop:"2px solid var(--green)"}}>
          <div style={{fontSize:".68rem",color:"var(--txt3)"}}>Peak Month</div>
          <div className="mono" style={{fontSize:"1rem",fontWeight:700,color:"var(--green)"}}>{peakMonth.month}</div>
          <div style={{fontSize:".62rem",color:"var(--txt3)"}}>${((peakMonth.btc+peakMonth.eth+peakMonth.sol)/1000).toFixed(1)}B</div>
        </div>
        <div className="card" style={{textAlign:"center",borderTop:"2px solid var(--blue)"}}>
          <div style={{fontSize:".68rem",color:"var(--txt3)"}}>BTC Share of Flows</div>
          <div className="mono" style={{fontSize:"1rem",fontWeight:700,color:"var(--blue)"}}>{((totalBtc/totalAll)*100).toFixed(0)}%</div>
        </div>
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>MONTHLY NET FLOWS WITH EVENT ANNOTATIONS</div>
      <div className="card" style={{padding:"1.25rem",marginBottom:"1rem"}}>
        {monthlyFlows.map((f,i) => {
          const total = f.btc + f.eth + f.sol;
          const isNeg = total < 0;
          return (
            <div key={i} style={{marginBottom:".55rem"}}>
              <div style={{display:"flex",alignItems:"center",gap:".6rem",fontSize:".78rem"}}>
                <div className="mono" style={{width:70,fontSize:".68rem",color:"var(--txt3)",flexShrink:0}}>{f.month}</div>
                <div style={{flex:1,display:"flex",height:18,borderRadius:4,overflow:"hidden",background:"var(--bg)"}}>
                  {f.btc>0 && <div style={{width:`${(f.btc/maxFlow)*100}%`,background:"var(--gold)",opacity:.7}} />}
                  {f.eth>0 && <div style={{width:`${(f.eth/maxFlow)*100}%`,background:"var(--blue)",opacity:.7}} />}
                  {f.sol>0 && <div style={{width:`${(f.sol/maxFlow)*100}%`,background:"var(--purple)",opacity:.7}} />}
                  {isNeg && <div style={{width:`${(Math.abs(total)/maxFlow)*100}%`,background:"var(--red)",opacity:.5}} />}
                </div>
                <div className="mono" style={{width:55,fontSize:".7rem",fontWeight:700,textAlign:"right",color:isNeg?"var(--red)":"var(--txt)"}}>{isNeg?"":"+"}${(total/1000).toFixed(1)}B</div>
                <div style={{width:180,fontSize:".68rem",color:"var(--txt3)",flexShrink:0}}>{f.event}</div>
              </div>
              <div style={{paddingLeft:76,fontSize:".68rem",color:"var(--txt3)",fontStyle:"italic",lineHeight:1.4}}>{f.note}</div>
            </div>
          );
        })}
        <div style={{display:"flex",gap:"1.25rem",marginTop:".75rem",paddingTop:".5rem",borderTop:"1px solid var(--bdr)"}}>
          {[{l:"BTC",c:"var(--gold)"},{l:"ETH",c:"var(--blue)"},{l:"SOL",c:"var(--purple)"},{l:"Outflow",c:"var(--red)"}].map(x => (
            <span key={x.l} style={{display:"flex",alignItems:"center",gap:".3rem",fontSize:".7rem",color:"var(--txt3)"}}><span style={{width:8,height:8,borderRadius:2,background:x.c}} />{x.l}</span>
          ))}
        </div>
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--red)",letterSpacing:".12em",marginBottom:".6rem"}}>THE GBTC ROTATION STORY</div>
      <div className="card" style={{marginBottom:"1.5rem",borderLeft:"3px solid var(--red)"}}>
        <div style={{fontSize:".86rem",color:"var(--txt2)",lineHeight:1.75}}>The single largest flow dynamic in 2024 was the <strong style={{color:"var(--red)"}}>GBTC-to-IBIT rotation</strong>. Grayscale's GBTC launched as a closed-end fund in 2013 with a 1.50% expense ratio. When spot ETFs launched at 0.25%, billions rotated out of GBTC into cheaper alternatives. GBTC lost ~$21B in outflows, but most of this was <strong>reinvested into IBIT, FBTC, and BITB</strong> — not exits from crypto. Net new crypto investment was overwhelmingly positive. The same pattern repeated with ETHE (Grayscale's ETH trust) when spot ETH ETFs launched.</div>
      </div>

      <div className="insight"><p><strong>The structural story:</strong> Flows accelerate around regulatory catalysts and market milestones, but the <strong style={{color:"var(--gold)"}}>baseline trend is consistently upward</strong>. Even in the quietest month (Aug 2024), net inflows were $2.3B combined. The outflow narrative is almost entirely a GBTC/ETHE rotation story — investors switching from 1.50% to 0.25%, not leaving crypto. When you strip out the rotation, crypto ETF net new investment has been positive every single month since launch.</p></div>
    </div>
  );
}

// ─── Crypto vs Crypto ETF (Page 3.5a) ───
function CryptoVsETF() {
  const [invAmount, setInvAmount] = useState(250000);
  const dims = [
    {d:"Custody",etf:"Institutional (Coinbase Custody, insured)",direct:"Self-custody (private keys, your responsibility)",etfWin:null,detail:"ETFs remove the catastrophic risk of lost private keys — estimated $140B in BTC is permanently inaccessible due to lost keys."},
    {d:"Tax Treatment",etf:"Capital gains; wash sale rule APPLIES",direct:"Property; wash sale rule does NOT apply",etfWin:false,detail:"The wash sale loophole is the #1 tax alpha argument for direct crypto. You can sell at a loss and immediately rebuy — harvesting the loss while maintaining full exposure."},
    {d:"Trading Hours",etf:"Market hours (9:30–4 ET, M–F)",direct:"24/7/365",etfWin:false,detail:"Crypto markets don't sleep. Major moves often happen on weekends (FTX collapsed on a Sunday). ETF holders can't react until Monday."},
    {d:"Fees",etf:"0.15–0.25% annual expense ratio",direct:"Exchange spread (~0.1-0.5%) + gas per trade",etfWin:true,detail:"For buy-and-hold strategies, ETFs are cheaper long-term. For active traders, direct may be cheaper per transaction but requires more infrastructure."},
    {d:"Retirement Accounts",etf:"IRA, Roth, 401(k) — widely available",direct:"Self-directed IRA only (limited custodians)",etfWin:true,detail:"This is the killer advantage. Placing BTC in a Roth IRA means tax-free growth on your most volatile, highest-upside asset."},
    {d:"Estate Planning",etf:"Standard beneficiary designation",direct:"Complex — private key inheritance planning required",etfWin:true,detail:"Without proper planning, direct crypto can be permanently lost at death. ETFs flow through standard estate infrastructure automatically."},
    {d:"Staking Income",etf:"Available via staking ETFs (BSOL, ETHW)",direct:"Full validator control, higher yields, MEV capture",etfWin:false,detail:"Direct staking offers higher yields (no expense ratio drag) and MEV rewards. But ETF staking is dramatically simpler and more diversified."},
    {d:"Insurance",etf:"Custodian insurance ($320M at Coinbase Custody)",direct:"None unless self-arranged (expensive, limited)",etfWin:true,detail:"If Coinbase Custody were breached, the insurance covers losses. Direct crypto on an exchange has exchange-level insurance (if any). Self-custody has none."},
    {d:"Counterparty Risk",etf:"ETF issuer + custodian (regulated entities)",direct:"Exchange risk (if custodied) or none (self-custody)",etfWin:null,detail:"ETFs have regulated counterparties but they still exist. True self-custody has zero counterparty risk — but 100% personal responsibility."},
    {d:"Tax-Loss Harvesting",etf:"Limited by wash sale rule (30-day window)",direct:"Unlimited — sell and rebuy instantly",etfWin:false,detail:"In a volatile asset that regularly swings 20-30%, unlimited TLH is extremely valuable. Estimated 2-3% annual tax alpha in volatile markets."},
  ];
  const [expandedRow, setExpandedRow] = useState(null);
  const etfCost = invAmount * 0.0025; // 0.25% ER
  const directCost = invAmount * 0.003; // ~0.3% spread per trade × assumed 1 round trip
  const tlhAlpha = invAmount * 0.025; // ~2.5% tax alpha from unrestricted TLH

  return (
    <div className="page">
      <div className="tag" style={{color:"var(--green)"}}>Learn · 101</div>
      <h1 className="title">Direct Crypto vs. Crypto ETF: <em>Which Should You Own?</em></h1>
      <p className="sub">The complete 10-dimension comparison. When ETFs win, when direct wins, and why the smartest advisors use both. Includes a cost analysis and the hybrid tax strategy.</p>

      <div className="tbl-wrap" style={{marginBottom:"1.5rem"}}>
        <table className="tbl" style={{minWidth:650}}>
          <thead><tr><th>Dimension</th><th style={{color:"var(--gold)"}}>ETF</th><th style={{color:"var(--blue)"}}>Direct Crypto</th><th>Edge</th></tr></thead>
          <tbody>{dims.map((d,i)=>(
            <tr key={d.d} style={{cursor:"pointer",background:expandedRow===i?"rgba(201,168,76,.03)":"transparent"}} onClick={()=>setExpandedRow(expandedRow===i?null:i)}>
              <td style={{fontWeight:600}}>{d.d} <span style={{fontSize:".6rem",color:"var(--txt3)"}}>{expandedRow===i?"▾":"▸"}</span>
                {expandedRow===i && <div style={{fontWeight:400,fontSize:".76rem",color:"var(--txt3)",marginTop:".3rem",lineHeight:1.6,whiteSpace:"normal"}}>{d.detail}</div>}
              </td>
              <td style={{color:d.etfWin===true?"var(--green)":"var(--txt2)",verticalAlign:"top"}}>{d.etf}</td>
              <td style={{color:d.etfWin===false?"var(--green)":"var(--txt2)",verticalAlign:"top"}}>{d.direct}</td>
              <td className="mono" style={{fontSize:".72rem",color:d.etfWin===true?"var(--gold)":d.etfWin===false?"var(--blue)":"var(--txt3)",verticalAlign:"top"}}>{d.etfWin===true?"ETF":d.etfWin===false?"Direct":"Tie"}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>

      {/* Cost comparison */}
      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>ANNUAL COST COMPARISON</div>
      <div className="card" style={{marginBottom:"1.5rem"}}>
        <div className="sl-row"><div className="sl-h"><span className="sl-l">Investment Amount</span><span className="sl-v">{fmtD(invAmount)}</span></div><input className="sl" type="range" min="10000" max="5000000" step="10000" value={invAmount} onChange={e=>setInvAmount(+e.target.value)}/></div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:".75rem"}}>
          <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--gold)"}}>{fmtD(etfCost)}/yr</div><div className="stat-l">ETF Cost (0.25% ER)</div></div>
          <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--blue)"}}>{fmtD(directCost)}/yr</div><div className="stat-l">Direct Cost (est.)</div></div>
          <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--green)"}}>{fmtD(tlhAlpha)}/yr</div><div className="stat-l">TLH Alpha (Direct Only)</div></div>
        </div>
        <div style={{fontSize:".78rem",color:"var(--txt3)",textAlign:"center",marginTop:".5rem"}}>For active tax-loss harvesters, direct crypto's TLH alpha often exceeds the fee difference.</div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem",marginBottom:"1.5rem"}}>
        <div className="card" style={{borderTop:"3px solid var(--gold)"}}>
          <div style={{fontWeight:700,fontSize:".9rem",marginBottom:".5rem"}}>When ETFs Win</div>
          {[
            {t:"Small allocations (<$100K)",d:"Simplicity matters more than tax optimization at smaller sizes"},
            {t:"Retirement accounts",d:"IRA/Roth/401(k) access is the ETF's killer advantage — tax-free growth on highest-volatility asset"},
            {t:"Estate planning priority",d:"Standard beneficiary designation vs. complex private key inheritance"},
            {t:"Compliance-sensitive clients",d:"BD/RIA platform approval, standard reporting, audit trail"},
            {t:"Custody-averse clients",d:"No private keys, no seed phrases, no hardware wallets — same UX as any other ETF"},
          ].map(t=>
            <div key={t.t} style={{marginBottom:".5rem"}}><div style={{fontSize:".82rem",color:"var(--txt)",fontWeight:600,display:"flex",gap:".4rem"}}><span style={{color:"var(--gold)"}}>→</span>{t.t}</div><div style={{fontSize:".76rem",color:"var(--txt3)",paddingLeft:"1rem",lineHeight:1.5}}>{t.d}</div></div>
          )}
        </div>
        <div className="card" style={{borderTop:"3px solid var(--blue)"}}>
          <div style={{fontWeight:700,fontSize:".9rem",marginBottom:".5rem"}}>When Direct Wins</div>
          {[
            {t:"Tax-loss harvesting focus",d:"No wash sale rule = unlimited harvesting in a volatile asset. 2-3% annual tax alpha"},
            {t:"24/7 trading requirement",d:"Major crypto moves happen on weekends. Direct provides instant reaction capability"},
            {t:"Large HNW/UHNW allocations",d:"At $1M+ allocations, the tax alpha from direct ownership is substantial"},
            {t:"Maximum staking yield",d:"Direct staking captures full yield + MEV, no expense ratio drag"},
            {t:"Self-sovereignty preference",d:"Some clients value the philosophical principle of true ownership without intermediaries"},
          ].map(t=>
            <div key={t.t} style={{marginBottom:".5rem"}}><div style={{fontSize:".82rem",color:"var(--txt)",fontWeight:600,display:"flex",gap:".4rem"}}><span style={{color:"var(--blue)"}}>→</span>{t.t}</div><div style={{fontSize:".76rem",color:"var(--txt3)",paddingLeft:"1rem",lineHeight:1.5}}>{t.d}</div></div>
          )}
        </div>
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>THE HYBRID STRATEGY</div>
      <div className="card" style={{borderLeft:"3px solid var(--green)",marginBottom:"1rem"}}>
        <div style={{fontFamily:"'Playfair Display',serif",fontSize:"1.05rem",fontWeight:700,marginBottom:".5rem"}}>Why Not Both?</div>
        <div style={{fontSize:".88rem",color:"var(--txt2)",lineHeight:1.8,marginBottom:".75rem"}}>The optimal strategy for sophisticated clients combines both vehicles across account types. This isn't a choice — it's a framework for maximizing after-tax returns across the entire portfolio.</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:".75rem"}}>
          <div style={{background:"var(--bg)",borderRadius:8,padding:".85rem",border:"1px solid var(--bdr)"}}>
            <div className="mono" style={{fontSize:".58rem",color:"var(--gold)",letterSpacing:".1em",marginBottom:".25rem"}}>ROTH IRA / TAX-ADVANTAGED</div>
            <div style={{fontWeight:700,fontSize:".88rem",color:"var(--gold)",marginBottom:".15rem"}}>→ Use ETFs</div>
            <div style={{fontSize:".8rem",color:"var(--txt2)",lineHeight:1.5}}>Tax-free growth on your highest-volatility asset. IBIT or ETHA in Roth = maximum long-term compounding advantage.</div>
          </div>
          <div style={{background:"var(--bg)",borderRadius:8,padding:".85rem",border:"1px solid var(--bdr)"}}>
            <div className="mono" style={{fontSize:".58rem",color:"var(--blue)",letterSpacing:".1em",marginBottom:".25rem"}}>TAXABLE ACCOUNTS</div>
            <div style={{fontWeight:700,fontSize:".88rem",color:"var(--blue)",marginBottom:".15rem"}}>→ Use Direct Crypto</div>
            <div style={{fontSize:".8rem",color:"var(--txt2)",lineHeight:1.5}}>Unlimited tax-loss harvesting in volatile periods. No wash sale rule. Harvest losses quarterly, maintain exposure continuously.</div>
          </div>
        </div>
      </div>

      <div className="insight"><p><strong>The bottom line:</strong> This isn't ETF vs. direct — it's ETF <em>and</em> direct, deployed strategically across account types. ETFs in tax-advantaged accounts for tax-free compounding. Direct crypto in taxable accounts for tax-loss harvesting alpha. The combination maximizes <strong style={{color:"var(--gold)"}}>after-tax returns by an estimated 1.5-3% annually</strong> compared to using either vehicle exclusively.</p></div>
    </div>
  );
}

// ─── History of Crypto ETFs Timeline (Page 3.5b) ───
function CryptoHistory() {
  const [active, setActive] = useState(4);
  const events = [
    {yr:"2013",title:"Winklevoss Twins File First Application",desc:"Cameron and Tyler Winklevoss file the first-ever Bitcoin ETF application with the SEC. Bitcoin was trading near $100. The concept seemed radical — wrapping a digital asset into a regulated fund structure. The application would be rejected in 2017 after a four-year review.",impact:"Planted the seed. Proved that market demand existed for regulated BTC exposure. Set the template every subsequent filing would follow.",people:"Cameron & Tyler Winklevoss",color:"var(--txt3)"},
    {yr:"2017",title:"SEC Rejects First Wave of Applications",desc:"SEC rejects the Winklevoss ETF and multiple others citing market manipulation concerns, lack of surveillance-sharing agreements with regulated markets, and the unregulated nature of spot crypto exchanges. The rejections established the SEC's framework that would persist for 6 more years.",impact:"Defined the regulatory hurdles: fraud and manipulation must be addressed via surveillance-sharing. Every subsequent approval would require this.",people:"SEC Chair Jay Clayton",color:"var(--red)"},
    {yr:"Oct 2021",title:"First Futures Bitcoin ETF Launches",desc:"ProShares BITO launches as the first US Bitcoin ETF — but futures-based, not spot. It attracted $1B on day one, making it the most successful ETF launch in history at the time. However, futures structure meant roll costs, tracking error, and structural underperformance vs. spot BTC.",impact:"Validated massive demand. But the limitations proved exactly why spot was needed: BITO underperformed BTC by ~10% annually due to roll costs and contango.",people:"ProShares, SEC Chair Gary Gensler",color:"var(--amber)"},
    {yr:"Aug 2023",title:"Grayscale Wins Landmark Court Case",desc:"The DC Circuit Court of Appeals rules the SEC was 'arbitrary and capricious' in rejecting Grayscale's spot Bitcoin ETF application while simultaneously approving futures-based products. The unanimous 3-0 ruling was authored by Judge Neomi Rao and fundamentally changed the legal landscape.",impact:"Forced the SEC's hand. After this ruling, spot approval became a matter of when, not if. BlackRock, Fidelity, and others filed within weeks.",people:"Judge Neomi Rao, Grayscale CEO Michael Sonnenshein",color:"var(--purple)"},
    {yr:"Jan 2024",title:"11 Spot Bitcoin ETFs Approved Simultaneously",desc:"The SEC simultaneously approves 11 spot Bitcoin ETFs in an unprecedented batch action. $4.6B traded on day one — shattering all ETF launch records. BlackRock's IBIT would reach $10B AUM in just 7 weeks (vs. 2+ years for GLD). GBTC converts from trust to ETF. The crypto ETF era officially begins.",impact:"The watershed moment. Advisors gained compliant, liquid, institutionally-custodied BTC access for the first time. Within 12 months, BTC ETFs would surpass Gold ETFs in AUM.",people:"BlackRock (IBIT), Fidelity (FBTC), Bitwise (BITB), ARK/21Shares (ARKB), Grayscale (GBTC)",color:"var(--gold)"},
    {yr:"Jul 2024",title:"Spot Ethereum ETFs Launch",desc:"SEC approves spot Ethereum ETF rule changes after initially signaling resistance. BlackRock's ETHA, Fidelity's FETH, and 7 other products begin trading. Accumulated $18B+ in AUM within 6 months, proving the framework extends beyond Bitcoin.",impact:"Extended the ETF framework to smart contract platforms. Opened the pathway for every subsequent altcoin ETF filing. Ethereum became portfolio-ready.",people:"BlackRock (ETHA), Fidelity (FETH), SEC Chair Gary Gensler (final major action)",color:"var(--blue)"},
    {yr:"Mar 2025",title:"GENIUS Act Signed Into Law",desc:"Bipartisan stablecoin legislation establishes the first comprehensive US regulatory framework for digital assets. Payment stablecoins must maintain 1:1 reserves in cash, Treasuries, or approved assets. Issuers above $50B face Federal Reserve oversight.",impact:"Signaled bipartisan regulatory clarity. Removed the largest uncertainty for institutional adoption. Stablecoin market projected to reach $1.2T by end 2026.",people:"Bipartisan Congressional sponsors, President signed",color:"var(--green)"},
    {yr:"Jun 2025",title:"SOL & XRP ETFs Approved",desc:"Multiple Solana and XRP spot ETFs receive approval, including staking-enabled versions for SOL products offering 5-7% yields. Bitwise's BSOL and Franklin's SOLQ introduce the first income-generating crypto ETFs — a new product category.",impact:"Third wave of crypto ETFs. Income-generating crypto products fundamentally changed the advisor conversation from 'speculative allocation' to 'income-generating alternative.'",people:"Bitwise (BSOL), Franklin Templeton (SOLQ), new SEC Chair",color:"var(--green)"},
    {yr:"Jul 2025",title:"In-Kind Creation/Redemption Approved",desc:"SEC approves in-kind creation/redemption for crypto ETPs. Authorized Participants can now deliver actual BTC/ETH instead of cash only — aligning crypto ETFs with how traditional ETFs have always worked. This structural change reduces costs, improves tax efficiency, and tightens NAV tracking.",impact:"Technical but transformative. Lower costs for investors, better tax treatment, tighter tracking. Eliminated the last structural disadvantage vs. traditional ETFs.",people:"SEC, AP community",color:"var(--green)"},
    {yr:"2026+",title:"100+ Crypto ETFs: The Full Product Menu",desc:"Bloomberg Intelligence projects 100+ crypto ETF products by mid-2026 including multi-asset index, leveraged, thematic, staking, and eventually tokenized RWA products. Generic listing standards create a 75-day fast-track approval process.",impact:"Full product menu available. Advisors can build diversified, risk-appropriate crypto sleeves with the same precision they build traditional portfolios.",people:"Bloomberg Intelligence, multiple issuers",color:"var(--gold)"},
  ];
  return (
    <div className="page">
      <div className="tag" style={{color:"var(--green)"}}>Learn · 101</div>
      <h1 className="title">The History of <em>Crypto ETFs</em></h1>
      <p className="sub">From the Winklevoss twins' 2013 filing to 100+ products in 2026. A decade of persistence, legal battles, and the most successful ETF launch category in history.</p>

      <div className="stat-grid" style={{gridTemplateColumns:"repeat(4,1fr)",marginBottom:"2rem"}}>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v">13 yrs</div><div className="stat-l">From First Filing to Approval</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--gold)"}}>$4.6B</div><div className="stat-l">Day-One Trading Volume</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--green)"}}>7 wks</div><div className="stat-l">IBIT to $10B AUM</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v">100+</div><div className="stat-l">Products Expected by 2027</div></div>
      </div>

      <div style={{position:"relative"}}>
        <div style={{position:"absolute",left:18,top:0,bottom:0,width:2,background:"var(--bdr)"}} />
        {events.map((e,i) => (
          <div key={i} style={{display:"flex",gap:"1.15rem",marginBottom:".85rem",cursor:"pointer"}} onClick={()=>setActive(active===i?null:i)}>
            <div style={{width:38,height:38,borderRadius:"50%",background:active===i?e.color:"var(--card)",border:`2px solid ${active===i?e.color:"var(--bdr)"}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,zIndex:1,transition:"all .3s"}}>
              <span className="mono" style={{fontSize:".48rem",fontWeight:700,color:active===i?"var(--bg)":"var(--txt3)"}}>{e.yr}</span>
            </div>
            <div className="card" style={{flex:1,borderLeft:`3px solid ${active===i?e.color:"transparent"}`,transition:"all .3s"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div style={{fontWeight:700,fontSize:".88rem"}}>{e.title}</div>
                <span style={{fontSize:".6rem",color:"var(--txt3)"}}>{active===i?"▾":"▸"}</span>
              </div>
              {active===i && (
                <div style={{marginTop:".5rem"}}>
                  <div style={{fontSize:".84rem",color:"var(--txt2)",lineHeight:1.75,marginBottom:".6rem"}}>{e.desc}</div>
                  <div style={{fontSize:".78rem",color:"var(--txt3)",marginBottom:".5rem"}}>Key figures: <strong style={{color:"var(--txt2)"}}>{e.people}</strong></div>
                  <div style={{fontSize:".82rem",color:e.color,fontWeight:600,padding:".5rem .75rem",background:"var(--bg)",borderRadius:6,border:"1px solid var(--bdr)",lineHeight:1.6}}>📋 Why it matters: {e.impact}</div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="insight"><p><strong>The throughline:</strong> Every milestone required the previous one. Winklevoss proved demand. SEC rejections defined the bar. Futures ETFs validated it. Grayscale's court win forced action. Spot approvals created the products. In-kind and staking refined them. Each step was necessary — and each made the next inevitable.</p></div>
    </div>
  );
}

// ─── Glossary (Page 3.5c) ───
function Glossary({ nav }) {
  const [search, setSearch] = useState("");
  const [activeCat, setActiveCat] = useState("All");
  const terms = [
    {t:"ETF (Exchange-Traded Fund)",d:"A basket of assets that trades on an exchange like a stock. Crypto ETFs hold actual BTC/ETH/SOL in custody and sell shares representing fractional ownership. Shares can be bought/sold through any standard brokerage account.",c:"Fund Structure",link:"etf-101",why:"The vehicle that made crypto accessible to advisors. Same mechanics as any equity ETF."},
    {t:"NAV (Net Asset Value)",d:"The per-share value of the fund's underlying assets, calculated daily using reference rates (e.g., CME CF Bitcoin Reference Rate). The AP mechanism keeps market price aligned with NAV.",c:"Mechanics",link:null,why:"Tracking error between market price and NAV is a key quality metric for crypto ETFs."},
    {t:"Authorized Participant (AP)",d:"Large institutional firm (typically banks or broker-dealers) that creates and redeems ETF shares directly with the issuer, keeping market price aligned with NAV through arbitrage.",c:"Mechanics",link:"how-spot-works",why:"APs are the invisible machinery that make ETFs work. More APs = tighter tracking = lower cost for you."},
    {t:"In-Kind Creation/Redemption",d:"Process where APs deliver the underlying asset (actual BTC/ETH) directly instead of cash. Approved for crypto ETPs in July 2025. Reduces costs, improves tax efficiency, tightens NAV tracking.",c:"Mechanics",link:"how-spot-works",why:"The single most important structural improvement since launch. Reduced tracking error from ~15-25bps to <5bps."},
    {t:"Expense Ratio (ER)",d:"Annual fee charged by the fund, expressed as a percentage of assets. Crypto ETFs range from 0.15% (IBIT/FBTC) to 2.50% (GBTC). Deducted daily from NAV, not billed separately.",c:"Portfolio",link:"fee-calc",why:"At 0.25%, a $100K position costs $250/year. At 2.50%, it costs $2,500. Over 10 years, the difference compounds to tens of thousands."},
    {t:"Tracking Error",d:"The difference between the ETF's return and its underlying asset's return, annualized. Caused by expense ratio, cash drag, timing differences, and creation mechanics. Lower is better.",c:"Portfolio",link:null,why:"Post in-kind approval, the best crypto ETFs track within 5bps — comparable to SPY."},
    {t:"Cold Storage",d:"Storing cryptocurrency private keys offline (not connected to the internet) for maximum security. Major custodians use geographically distributed, multi-signature cold wallets with air-gapped signing.",c:"Crypto",link:null,why:"This is how your clients' BTC is actually secured. Coinbase Custody uses multiple vaults across different geographic regions."},
    {t:"Custodian",d:"The entity that securely holds the fund's crypto assets. Major custodians: Coinbase Custody (IBIT, BITB), Fidelity Digital Assets (FBTC), BitGo, Gemini. All are regulated and insured.",c:"Crypto",link:null,why:"Custody was the #1 barrier to institutional adoption. These custodians solve it with bank-grade security."},
    {t:"Staking",d:"Locking cryptocurrency to help validate proof-of-stake network transactions, earning protocol rewards. ETH yields ~2.5%, SOL ~6.7%. Staking ETFs pass this yield through to shareholders.",c:"Crypto",link:"staking",why:"Staking ETFs create a fundamentally new income stream — protocol rewards from network participation, not credit risk."},
    {t:"Proof of Stake (PoS)",d:"Consensus mechanism where validators stake tokens as collateral to verify transactions. Used by Ethereum, Solana, Cardano. More energy-efficient than Bitcoin's Proof of Work mining.",c:"Crypto",link:null,why:"PoS networks enable staking yields. Understanding the mechanism helps explain why staking ETFs generate income."},
    {t:"Sharpe Ratio",d:"Risk-adjusted return metric: (Portfolio Return – Risk-Free Rate) / Standard Deviation. Higher is better. A 60/40 portfolio has ~0.86; adding 5% crypto improves it to ~0.98 (Morningstar research).",c:"Portfolio",link:"1-5-10",why:"The most-cited metric for justifying crypto allocation. The 0.86 → 0.98 improvement is the data point that convinced most allocators."},
    {t:"Max Drawdown",d:"Largest peak-to-trough decline in a given period. BTC's worst: -87% (2013-15), -84% (2017-18), -77% (2021-22), -52% (COVID 2020). S&P's worst: -57% (2008-09).",c:"Portfolio",link:"stress-test",why:"This is what clients will experience. Preparing them for 50%+ BTC drawdowns BEFORE they happen is critical."},
    {t:"Wash Sale Rule",d:"IRS rule preventing claiming a tax loss if you rebuy the same or 'substantially identical' security within 30 days. Applies to ETFs but NOT to direct cryptocurrency (the loophole).",c:"Regulatory",link:"tax-strategies",why:"The #1 tax alpha argument for direct crypto in taxable accounts. Unlimited tax-loss harvesting."},
    {t:"GENIUS Act",d:"Guiding and Establishing National Innovation for US Stablecoins — bipartisan legislation signed March 2025. Requires 1:1 reserves for payment stablecoins. First major crypto-specific US law.",c:"Regulatory",link:"stablecoins",why:"The first bipartisan signal that crypto regulation is permanent and supportive, not temporary and hostile."},
    {t:"CLARITY Act",d:"Pending legislation defining which digital assets are securities (SEC) vs. commodities (CFTC). Creates bright-line tests based on decentralization. Expected Q1 2026.",c:"Regulatory",link:"regulatory",why:"Removes the largest source of regulatory uncertainty. Once passed, institutional adoption accelerates dramatically."},
    {t:"Grantor Trust",d:"Legal structure used by most spot crypto ETFs. Shareholders own a proportional share of the trust's assets. Tax treatment: capital gains on sale, no K-1s, no pass-through income.",c:"Fund Structure",link:null,why:"Simple tax reporting — just like selling a stock. No K-1 complexity that plagues some alternative investments."},
    {t:"Section 1256 Contract",d:"Tax treatment for regulated futures contracts: 60% taxed at long-term rate, 40% at short-term, regardless of holding period. Applies to futures-based crypto ETFs (BITO), NOT spot ETFs.",c:"Regulatory",link:"tax-strategies",why:"This creates a tax advantage for futures ETFs — but spot ETFs are better products. The tax-tail shouldn't wag the investment-dog."},
    {t:"Correlation",d:"Statistical measure (-1 to +1) of how two assets move together. BTC-S&P 500 long-term correlation: ~0.23 (weak). During stress events, correlation spikes to 0.5-0.7, reducing diversification benefit temporarily.",c:"Portfolio",link:"macro",why:"Low long-term correlation is a diversification argument. Stress-event correlation spike is a risk management reality."},
    {t:"AUM (Assets Under Management)",d:"Total market value of assets held by the fund. IBIT leads crypto ETFs at $70B+, making it the most liquid. Higher AUM typically = tighter spreads and lower trading costs.",c:"Fund Structure",link:"etf-compare",why:"AUM is a proxy for liquidity. Larger funds have tighter spreads, more APs, and more stable tracking."},
    {t:"Bid-Ask Spread",d:"Difference between buy and sell price on the exchange. IBIT: ~$0.01 (penny spread). GBTC: ~$0.05. Smaller/newer ETFs: $0.10-0.50. Tighter = less cost per trade.",c:"Mechanics",link:null,why:"For frequent rebalancers, spread is an ongoing cost. IBIT's penny spread rivals SPY in efficiency."},
    {t:"Risk Contribution",d:"The percentage of total portfolio risk attributable to a specific asset. A 5% crypto allocation contributes ~27% of total risk in a 60/40 portfolio due to crypto's high volatility.",c:"Portfolio",link:"risk-framework",why:"The most important number most advisors miss. This is the conversation-changer with clients and compliance."},
    {t:"Halving",d:"Bitcoin's programmatic supply event: every 210,000 blocks (~4 years), the mining reward is cut in half. The most recent was April 2024 (6.25 → 3.125 BTC). Each has preceded major bull cycles.",c:"Crypto",link:"btc-halving",why:"Understanding halvings helps explain Bitcoin's scarcity thesis and price cycle patterns to clients."},
    {t:"Tokenization",d:"Converting ownership of real-world assets (bonds, real estate, private credit) into digital tokens on a blockchain. BlackRock's BUIDL ($2.5B in tokenized Treasuries) is the leading example.",c:"Crypto",link:"tokenization",why:"The next evolution after crypto ETFs. Tokenized assets are projected to reach $2T by 2030."},
    {t:"DeFi (Decentralized Finance)",d:"Financial services (lending, borrowing, trading, insurance) built on blockchain without traditional intermediaries. $80B+ in total value locked. Institutional platforms emerging.",c:"Crypto",link:"ai-crypto",why:"DeFi represents the functional use case for blockchain beyond speculation. Important context for the AI×Crypto thesis."},
  ];
  const cats = ["All","Fund Structure","Mechanics","Crypto","Portfolio","Regulatory"];
  const filtered = terms.filter(t => {
    const mc = activeCat === "All" || t.c === activeCat;
    const ms = !search || t.t.toLowerCase().includes(search.toLowerCase()) || t.d.toLowerCase().includes(search.toLowerCase());
    return mc && ms;
  }).sort((a,b) => a.t.localeCompare(b.t));

  return (
    <div className="page">
      <div className="tag" style={{color:"var(--green)"}}>Learn · 101</div>
      <h1 className="title">Crypto ETF <em>Glossary</em></h1>
      <p className="sub">{terms.length} essential terms every advisor needs, with definitions, context, and links to deeper content. Search or filter by category.</p>

      <div className="stat-grid" style={{gridTemplateColumns:"repeat(5,1fr)",marginBottom:"1rem"}}>
        {cats.slice(1).map(c => <div key={c} className="stat" style={{textAlign:"center",cursor:"pointer",border:activeCat===c?"1px solid var(--gold)":"1px solid var(--bdr)"}} onClick={()=>setActiveCat(activeCat===c?"All":c)}><div className="stat-v" style={{fontSize:".9rem"}}>{terms.filter(t=>t.c===c).length}</div><div className="stat-l">{c}</div></div>)}
      </div>

      <div style={{display:"flex",gap:".6rem",marginBottom:"1rem",flexWrap:"wrap"}}>
        <input className="search" placeholder="Search terms..." value={search} onChange={e=>setSearch(e.target.value)} style={{maxWidth:280}} />
        {cats.map(c => <button key={c} className={`filter ${activeCat===c?"on":""}`} onClick={()=>setActiveCat(c)}>{c} {c!=="All"?`(${terms.filter(t=>t.c===c).length})`:""}</button>)}
      </div>
      <div style={{fontSize:".72rem",color:"var(--txt3)",marginBottom:".75rem"}}>Showing {filtered.length} of {terms.length} terms{search?` matching "${search}"`:""}</div>
      <div style={{display:"flex",flexDirection:"column",gap:".5rem"}}>
        {filtered.map(t => (
          <div key={t.t} className="card">
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:".2rem"}}>
              <div style={{fontWeight:700,fontSize:".9rem"}}>{t.t}</div>
              <div style={{display:"flex",gap:".35rem",flexShrink:0}}>
                <span className="mono" style={{fontSize:".55rem",color:"var(--txt3)",padding:".1rem .35rem",background:"var(--bg)",borderRadius:3,border:"1px solid var(--bdr)"}}>{t.c}</span>
                {t.link && <span style={{fontSize:".62rem",color:"var(--gold)",cursor:"pointer",fontWeight:600}} onClick={()=>nav(t.link)}>Learn more →</span>}
              </div>
            </div>
            <div style={{fontSize:".84rem",color:"var(--txt2)",lineHeight:1.6,marginBottom:".3rem"}}>{t.d}</div>
            <div style={{fontSize:".76rem",color:"var(--gold)",fontWeight:500,lineHeight:1.5}}>Why advisors care: {t.why}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── How Spot Bitcoin ETFs Work (Page 3.6a) ───
function HowSpotWorks({ nav }) {
  const lifecycle = [
    {n:1,t:"Seed Capital & Fund Launch",d:"The ETF issuer (BlackRock, Fidelity, Bitwise) works with Authorized Participants — large institutional firms like Jane Street, Virtu, JP Morgan — to create the initial pool of ETF shares backed by actual Bitcoin. The trust is registered with the SEC under the Securities Act of 1933."},
    {n:2,t:"Secondary Market Trading",d:"Investors buy and sell ETF shares on the exchange (NASDAQ for IBIT, NYSE for BITB, CBOE for most others) through any standard brokerage account. No crypto exchange accounts, wallets, or keys required. Trades settle T+1 like any equity."},
    {n:3,t:"Creation: When Demand Exceeds Supply",d:"When buying pressure pushes the ETF's market price above its NAV (Net Asset Value), the AP creates new shares. Since July 2025's in-kind approval, APs can deliver actual BTC to the issuer (previously cash-only). This arbitrage mechanism keeps market price aligned with NAV."},
    {n:4,t:"Custodial Storage",d:"The issuer transfers Bitcoin to the custodian. Coinbase Custody (IBIT, BITB) stores BTC in geographically distributed, multi-signature cold wallets with air-gapped signing and $320M insurance. Fidelity Digital Assets (FBTC) uses proprietary cold storage with separate insurance."},
    {n:5,t:"Daily NAV Calculation",d:"The fund calculates Net Asset Value daily at 4:00 PM ET using the CME CF Bitcoin Reference Rate (BRR) — an independently audited benchmark based on multiple exchange feeds. This is the 'official price' for the fund's accounting."},
    {n:6,t:"Redemption: When Supply Exceeds Demand",d:"When selling pressure pushes the ETF price below NAV, APs redeem shares for the underlying BTC (or cash). This shrinks the share supply, pushing the market price back toward NAV. The arbitrage works in both directions."},
  ];
  const costBreakdown = [
    {item:"Management Fee",pct:65,desc:"Portfolio management, fund administration, regulatory compliance, index tracking"},
    {item:"Custody Fee",pct:15,desc:"Cold storage infrastructure, geographic distribution, multi-sig security, insurance premiums"},
    {item:"Marketing & Distribution",pct:10,desc:"Advisor education programs, platform availability fees, fund promotion"},
    {item:"Audit & Legal",pct:7,desc:"Annual audit (Big Four), SEC filings, ongoing legal and compliance counsel"},
    {item:"Index Licensing",pct:3,desc:"Licensing the CME CF Bitcoin Reference Rate benchmark for NAV calculation"},
  ];
  return (
    <div className="page">
      <div className="tag" style={{color:"var(--green)"}}>Learn · 201</div>
      <h1 className="title">How Spot Bitcoin ETFs <em>Actually Work</em></h1>
      <p className="sub">Under the hood: the complete lifecycle of a Bitcoin ETF share, from creation to custody to redemption. Understanding these mechanics helps you explain the product to clients and compliance.</p>

      <div className="stat-grid" style={{gridTemplateColumns:"repeat(4,1fr)",marginBottom:"1.5rem"}}>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v">$135B+</div><div className="stat-l">Total Crypto ETF AUM</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--green)"}}>T+1</div><div className="stat-l">Settlement Speed</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--gold)"}}>$0.01</div><div className="stat-l">IBIT Bid-Ask Spread</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v">&lt;5bps</div><div className="stat-l">Tracking Error (post in-kind)</div></div>
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>ETF SHARE LIFECYCLE — 6 STEPS</div>
      <div style={{display:"flex",flexDirection:"column",gap:0,marginBottom:"2rem"}}>
        {lifecycle.map(s=>(
          <div key={s.n} style={{display:"flex",gap:"1rem",paddingBottom:"1.15rem",position:"relative"}}>
            <div style={{width:36,height:36,borderRadius:"50%",background:"var(--card)",border:"2px solid var(--gold)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'JetBrains Mono',monospace",fontSize:".75rem",fontWeight:700,color:"var(--gold)",flexShrink:0,zIndex:1}}>{s.n}</div>
            {s.n<6 && <div style={{position:"absolute",left:17,top:38,bottom:0,width:2,background:"var(--bdr)"}}/>}
            <div><div style={{fontWeight:700,fontSize:".88rem",marginBottom:".15rem"}}>{s.t}</div><div style={{fontSize:".84rem",color:"var(--txt2)",lineHeight:1.7}}>{s.d}</div></div>
          </div>
        ))}
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>THE IN-KIND REVOLUTION (JULY 2025)</div>
      <div className="card" style={{marginBottom:"1rem",borderLeft:"3px solid var(--green)"}}>
        <div style={{fontSize:".88rem",color:"var(--txt2)",lineHeight:1.8}}>Before July 2025, all crypto ETPs required <strong style={{color:"var(--txt)"}}>cash-only</strong> creation/redemption — APs had to sell BTC on the open market, receive cash, then deliver that cash to the issuer. This created friction, costs, and taxable events. The SEC's in-kind approval changed everything: APs now deliver BTC directly, which <strong style={{color:"var(--green)"}}>reduces costs</strong> (no cash drag or market impact), <strong style={{color:"var(--green)"}}>improves tax efficiency</strong> (fewer internal taxable events means less capital gains distribution), and <strong style={{color:"var(--green)"}}>tightens tracking</strong> to NAV from ~15-25bps to &lt;5bps.</div>
      </div>
      <div className="tbl-wrap" style={{marginBottom:"1.5rem"}}>
        <table className="tbl" style={{minWidth:500}}>
          <thead><tr><th>Metric</th><th style={{color:"var(--red)"}}>Before In-Kind</th><th style={{color:"var(--green)"}}>After In-Kind</th><th>Improvement</th></tr></thead>
          <tbody>
            <tr><td style={{fontWeight:600}}>Tracking Error</td><td className="mono">15-25 bps</td><td className="mono" style={{color:"var(--green)"}}>&lt;5 bps</td><td className="mono up">70-80% better</td></tr>
            <tr><td style={{fontWeight:600}}>Tax Efficiency</td><td>Internal taxable events on each creation/redemption</td><td className="mono" style={{color:"var(--green)"}}>Minimal taxable events</td><td className="mono up">Significant</td></tr>
            <tr><td style={{fontWeight:600}}>Cash Drag</td><td>2-5% held in cash for operations</td><td className="mono" style={{color:"var(--green)"}}>&lt;0.5%</td><td className="mono up">4× less cash</td></tr>
            <tr><td style={{fontWeight:600}}>Spread/Impact</td><td>AP must sell BTC → cash → deliver</td><td className="mono" style={{color:"var(--green)"}}>Direct BTC delivery</td><td className="mono up">Lower friction</td></tr>
          </tbody>
        </table>
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>WHERE YOUR EXPENSE RATIO GOES</div>
      <div className="card" style={{marginBottom:"1.5rem"}}>
        <div style={{fontSize:".78rem",color:"var(--txt3)",marginBottom:".75rem"}}>For every $10,000 invested at 0.25% ER = $25/year. At $100,000 = $250/year. Here's the breakdown:</div>
        {costBreakdown.map(c=>(
          <div key={c.item} style={{marginBottom:".5rem"}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:".15rem"}}>
              <span style={{fontSize:".82rem",fontWeight:600}}>{c.item}</span>
              <span className="mono" style={{fontSize:".78rem",color:"var(--gold)",fontWeight:700}}>~{c.pct}%</span>
            </div>
            <div style={{height:5,background:"var(--bg)",borderRadius:3,overflow:"hidden",marginBottom:".1rem"}}><div style={{height:"100%",width:`${c.pct}%`,background:"var(--gold)",borderRadius:3,opacity:.6}}/></div>
            <div style={{fontSize:".72rem",color:"var(--txt3)"}}>{c.desc}</div>
          </div>
        ))}
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>TRACKING ERROR SOURCES</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:".65rem",marginBottom:"1.5rem"}}>
        {[{t:"Expense Ratio Drag",d:"The stated fee directly reduces returns. IBIT's 0.25% ER means the fund returns ~0.25% less than spot BTC annually. This is the largest and most predictable tracking error source.",c:"var(--amber)"},
          {t:"Cash Drag (Pre In-Kind)",d:"Cash held for operational needs earns money market rates, not BTC returns. In-kind creation reduced this from 2-5% cash to <0.5%, nearly eliminating this drag.",c:"var(--blue)"},
          {t:"Creation/Redemption Timing",d:"Small delays between order and execution create micro-deviations during volatile periods. High-AUM funds with multiple APs minimize this through competition.",c:"var(--purple)"},
          {t:"Premium/Discount",d:"ETF market price can deviate from NAV intraday. IBIT rarely exceeds 10bps; smaller/newer funds may show 25-50bps. Check iNAV (indicative NAV) before large trades.",c:"var(--green)"}
        ].map(s=>(
          <div key={s.t} className="card" style={{borderLeft:`3px solid ${s.c}`}}>
            <div style={{fontWeight:700,fontSize:".86rem",marginBottom:".2rem"}}>{s.t}</div>
            <div style={{fontSize:".8rem",color:"var(--txt2)",lineHeight:1.6}}>{s.d}</div>
          </div>
        ))}
      </div>

      <div className="insight"><p><strong>The bottom line for clients:</strong> A spot Bitcoin ETF works exactly like any other ETF you already own — shares trade on an exchange, custody is handled by a regulated institution, and the creation/redemption mechanism keeps the price aligned with the underlying asset. The only difference is what's in the vault: <strong style={{color:"var(--gold)"}}>Bitcoin instead of stocks or bonds</strong>. Same wrapper, same mechanics, same brokerage account.</p></div>
    </div>
  );
}

// ─── Risk Contribution Framework (Page 3.7) ───
function RiskFramework() {
  const [alloc, setAlloc] = useState(5);
  const riskContrib = alloc <= 1 ? alloc * 3 : alloc <= 5 ? alloc * 5.4 : alloc * 4.2 + 6;
  const addedVol = alloc * 0.24;
  const maxLoss = alloc * 0.5;
  const tiers = [
    {range:"0–1%",label:"Tracking",desc:"Minimal risk impact. A 50% BTC crash = 0.5% portfolio loss. Client will barely notice crypto in their quarterly statement. Ideal starting point for building comfort.",risk:"Low",color:"var(--green)",riskPct:"0-3%",maxDD:"0.5%"},
    {range:"2–5%",label:"Meaningful",desc:"The Morningstar sweet spot. Return boost without dramatically changing risk character. A 50% BTC crash = 1-2.5% portfolio loss — noticeable but manageable for most clients.",risk:"Moderate",color:"var(--gold)",riskPct:"11-27%",maxDD:"1-2.5%"},
    {range:"5–10%",label:"Significant",desc:"Crypto starts to dominate the risk profile. At 10%, crypto contributes ~42% of total risk. Requires documented suitability rationale and a client who understands they're signing up for volatility.",risk:"Elevated",color:"var(--amber)",riskPct:"27-48%",maxDD:"2.5-5%"},
    {range:"10%+",label:"High Conviction",desc:"Only for clients with exceptional risk tolerance, 15+ year horizons, and high net worth. At 15%, crypto contributes ~55% of total risk — it effectively IS the portfolio from a risk perspective.",risk:"High",color:"var(--red)",riskPct:"48%+",maxDD:"5%+"},
  ];

  const drawdowns = [
    {event:"COVID Crash (Mar 2020)",btcDrop:-50,spy:-34,sixtyForty:-22,port1:-22.5,port5:-24.5,port10:-27},
    {event:"China Ban (May 2021)",btcDrop:-53,spy:-2,sixtyForty:-1.5,port1:-2,port5:-4.2,port10:-6.8},
    {event:"FTX Collapse (Nov 2022)",btcDrop:-26,spy:-8,sixtyForty:-10,port1:-10.3,port5:-11.3,port10:-12.6},
    {event:"Rate Shock (Q3 2023)",btcDrop:-18,spy:-10,sixtyForty:-8,port1:-8.2,port5:-8.9,port10:-9.8},
  ];

  return (
    <div className="page">
      <div className="tag" style={{color:"var(--gold)"}}>Build · 201-301</div>
      <h1 className="title">The Risk Contribution <em>Framework</em></h1>
      <p className="sub">Morningstar's key insight: a 5% crypto allocation contributes ~27% of total portfolio risk. This page teaches you to use that number — not fear it.</p>

      <div className="card" style={{marginBottom:"1.5rem",borderLeft:"3px solid var(--amber)"}}>
        <div style={{fontSize:".9rem",color:"var(--txt2)",lineHeight:1.8}}>The core problem: crypto's <strong style={{color:"var(--txt)"}}>disproportionate risk contribution</strong>. Because Bitcoin is 3-5× more volatile than the S&P 500 (72% annualized vs. 16%), even a small allocation accounts for an outsized share of total portfolio risk. A <strong style={{color:"var(--gold)"}}>5% allocation contributes ~27%</strong> of total portfolio risk in a 60/40 blend with 50/50 BTC/ETH. This isn't a reason to avoid crypto — it's a reason to <strong>size it properly</strong>.</div>
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>INTERACTIVE RISK CONTRIBUTION</div>
      <div className="card" style={{marginBottom:"1.5rem"}}>
        <div className="sl-row"><div className="sl-h"><span className="sl-l">Crypto Allocation</span><span className="sl-v">{alloc}%</span></div><input className="sl" type="range" min="0" max="15" step="1" value={alloc} onChange={e=>setAlloc(+e.target.value)}/></div>
        <div className="stat-grid" style={{gridTemplateColumns:"repeat(4,1fr)"}}>
          <div className="stat" style={{textAlign:"center"}}><div className="stat-v">{alloc}%</div><div className="stat-l">Portfolio Weight</div></div>
          <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:riskContrib>30?"var(--red)":riskContrib>15?"var(--amber)":"var(--green)"}}>{riskContrib.toFixed(0)}%</div><div className="stat-l">Risk Contribution</div></div>
          <div className="stat" style={{textAlign:"center"}}><div className="stat-v">+{addedVol.toFixed(1)}%</div><div className="stat-l">Added Volatility</div></div>
          <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--red)"}}>{maxLoss.toFixed(1)}%</div><div className="stat-l">Loss if BTC -50%</div></div>
        </div>
        <div style={{height:28,background:"var(--bg)",borderRadius:8,overflow:"hidden",marginTop:".5rem",display:"flex"}}>
          <div style={{width:`${100-riskContrib}%`,background:"var(--blue)",opacity:.5,display:"flex",alignItems:"center",justifyContent:"center",fontSize:".62rem",color:"var(--txt)",fontWeight:600,transition:"width .3s"}}>Traditional: {(100-riskContrib).toFixed(0)}%</div>
          <div style={{width:`${riskContrib}%`,background:"var(--amber)",opacity:.7,display:"flex",alignItems:"center",justifyContent:"center",fontSize:".62rem",color:"var(--bg)",fontWeight:700,transition:"width .3s"}}>Crypto: {riskContrib.toFixed(0)}%</div>
        </div>
        <div style={{fontSize:".72rem",color:"var(--txt3)",textAlign:"center",marginTop:".35rem"}}>← Share of total portfolio risk by asset class →</div>
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>CLIENT-APPROPRIATE ALLOCATION TIERS</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(230px,1fr))",gap:".65rem",marginBottom:"1.5rem"}}>
        {tiers.map(t=>(
          <div key={t.range} className="card" style={{borderTop:`3px solid ${t.color}`}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:".3rem"}}>
              <span className="mono" style={{fontSize:".9rem",fontWeight:700}}>{t.range}</span>
              <span className="mono" style={{fontSize:".6rem",color:t.color,fontWeight:600}}>{t.risk}</span>
            </div>
            <div style={{fontWeight:700,fontSize:".82rem",marginBottom:".15rem"}}>{t.label}</div>
            <div style={{fontSize:".8rem",color:"var(--txt2)",lineHeight:1.6,marginBottom:".35rem"}}>{t.desc}</div>
            <div style={{display:"flex",gap:".75rem",fontSize:".72rem"}}>
              <span style={{color:"var(--txt3)"}}>Risk: <strong style={{color:t.color}}>{t.riskPct}</strong></span>
              <span style={{color:"var(--txt3)"}}>Max loss: <strong style={{color:"var(--red)"}}>{t.maxDD}</strong></span>
            </div>
          </div>
        ))}
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--red)",letterSpacing:".12em",marginBottom:".6rem"}}>HISTORICAL STRESS TEST — PORTFOLIO IMPACT</div>
      <div className="tbl-wrap" style={{marginBottom:"1.5rem"}}>
        <table className="tbl" style={{minWidth:700}}>
          <thead><tr><th>Crisis Event</th><th>BTC</th><th>S&P 500</th><th>60/40</th><th style={{color:"var(--green)"}}>+1% Crypto</th><th style={{color:"var(--gold)"}}>+5% Crypto</th><th style={{color:"var(--red)"}}>+10% Crypto</th></tr></thead>
          <tbody>{drawdowns.map(d => (
            <tr key={d.event}><td style={{fontWeight:600,whiteSpace:"normal",minWidth:140}}>{d.event}</td><td className="mono down">{d.btcDrop}%</td><td className="mono down">{d.spy}%</td><td className="mono down">{d.sixtyForty}%</td><td className="mono" style={{color:"var(--green)"}}>{d.port1}%</td><td className="mono" style={{color:"var(--amber)"}}>{d.port5}%</td><td className="mono" style={{color:"var(--red)"}}>{d.port10}%</td></tr>
          ))}</tbody>
        </table>
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>THE CLIENT CONVERSATION SCRIPT</div>
      <div className="card" style={{marginBottom:"1.5rem",borderLeft:"3px solid var(--gold)"}}>
        <div style={{fontStyle:"italic",fontSize:".88rem",color:"var(--txt2)",lineHeight:1.8}}>
          "Before we discuss how much to allocate, let me show you something important. If we put 5% of your portfolio in crypto, that 5% will be responsible for about 27% of your portfolio's total risk. That means in a bad quarter, crypto will be the biggest mover — even though it's a small position. <strong style={{color:"var(--txt)"}}>So the question isn't 'what percentage feels right?' It's 'how much of your risk budget are you comfortable assigning to crypto?'</strong> If you're comfortable with it being ~15% of your risk, we're looking at about 3%. If ~30%, that's 5-6%. Let me show you what that looks like in real dollars..."
        </div>
      </div>

      <div className="insight"><p><strong>The reframe that changes the conversation:</strong> Instead of "what % should I allocate?", ask <strong style={{color:"var(--gold)"}}>"how much of my risk budget am I willing to assign?"</strong> If a client is comfortable with crypto contributing 15% of total portfolio risk, that maps to roughly 3%. If 30%, that's 5-6%. This framework gives clients a visceral understanding of what they're signing up for — and it makes the suitability documentation straightforward.</p></div>
    </div>
  );
}

// ─── Stablecoin Revolution (Page 3.13) ───
function Stablecoins() {
  const coins = [
    {name:"USDT (Tether)",mcap:"$140B",issuer:"Tether Ltd",reserve:"US Treasuries, cash, commercial paper",color:"var(--green)",share:70,yield:"N/A (no direct yield)",risk:"Offshore entity. Limited US audit transparency. Largest but most opaque."},
    {name:"USDC",mcap:"$55B",issuer:"Circle (Goldman-backed)",reserve:"US Treasuries, cash deposits (monthly attested by Deloitte)",color:"var(--blue)",share:22,yield:"4.1% via Circle Yield",risk:"US-regulated. Full monthly attestations. Most institutional-friendly."},
    {name:"DAI / USDS",mcap:"$5B",issuer:"MakerDAO / Sky",reserve:"Over-collateralized crypto + $2B RWAs (Treasuries, private credit)",color:"var(--purple)",share:3,yield:"3.8% DSR (Dai Savings Rate)",risk:"Decentralized. Smart contract risk. No single issuer to regulate."},
    {name:"PYUSD",mcap:"$1B",issuer:"PayPal / Paxos",reserve:"US Treasuries, cash deposits (state-regulated)",color:"var(--amber)",share:0.5,yield:"N/A",risk:"Traditional fintech issuer. Small but growing. PayPal's 400M users = distribution."},
    {name:"USDe (Ethena)",mcap:"$3.5B",issuer:"Ethena Labs",reserve:"Delta-hedged ETH collateral (synthetic)",color:"var(--red)",share:1.5,yield:"8-15% (variable)",risk:"Algorithmic/synthetic. Higher yield = higher risk. Not a 'payment stablecoin' under GENIUS Act."},
  ];
  const geniusProvisions = [
    {provision:"1:1 Reserve Requirement",detail:"Payment stablecoins must hold dollar-for-dollar reserves in cash, US Treasuries, or Fed-approved assets. No fractional reserve lending.",impact:"Eliminates Terra/UST-style collapses. Makes stablecoins safer than many bank deposits."},
    {provision:"Two-Tier Supervision",detail:"Issuers above $50B in circulation: Federal Reserve oversight. Below $50B: state banking regulators with Fed backstop.",impact:"USDT and USDC face Fed regulation. Smaller issuers have lighter state-level compliance."},
    {provision:"Monthly Attestation",detail:"All issuers must publish monthly reserve attestations from independent accounting firms.",impact:"Addresses the core transparency concern that plagued Tether for years."},
    {provision:"Bankruptcy Remoteness",detail:"Stablecoin reserves are legally protected from issuer bankruptcy. Holders have priority claim.",impact:"Eliminates counterparty risk. If Circle fails, USDC holders are made whole from reserves."},
  ];
  return (
    <div className="page">
      <div className="tag" style={{color:"var(--green)"}}>Learn · 201</div>
      <h1 className="title">The Stablecoin <em>Revolution</em></h1>
      <p className="sub">The $200B market that the GENIUS Act just legitimized. Why Goldman, JPMorgan, and PayPal are all entering — and what advisors need to understand about the infrastructure layer of crypto.</p>

      <div className="stat-grid" style={{gridTemplateColumns:"repeat(4,1fr)",marginBottom:"1.5rem"}}>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v">$200B+</div><div className="stat-l">Current Market Cap</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--green)"}}>$1.2T</div><div className="stat-l">Projected by End 2026</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--gold)"}}>$32T</div><div className="stat-l">Annual Transfer Volume</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v">5th</div><div className="stat-l">Largest US Treasury Holder</div></div>
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>THE GENIUS ACT FRAMEWORK</div>
      <div className="card" style={{marginBottom:"1rem",borderLeft:"3px solid var(--green)"}}>
        <div style={{fontSize:".88rem",color:"var(--txt2)",lineHeight:1.8,marginBottom:".75rem"}}>The <strong style={{color:"var(--txt)"}}>GENIUS Act</strong> (Guiding and Establishing National Innovation for US Stablecoins, signed March 2025) established the first comprehensive US regulatory framework for stablecoins. This is the most important crypto legislation to date — it creates a clear, permanent legal framework that has Goldman Sachs, JPMorgan, and BofA all <strong style={{color:"var(--gold)"}}>exploring stablecoin issuance</strong>. Collectively, stablecoin issuers now hold more US Treasuries than many G7 nations.</div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(230px,1fr))",gap:".65rem",marginBottom:"1.5rem"}}>
        {geniusProvisions.map(g => (
          <div key={g.provision} className="card" style={{borderTop:"2px solid var(--green)"}}>
            <div style={{fontWeight:700,fontSize:".86rem",marginBottom:".25rem"}}>{g.provision}</div>
            <div style={{fontSize:".78rem",color:"var(--txt2)",lineHeight:1.6,marginBottom:".35rem"}}>{g.detail}</div>
            <div style={{fontSize:".74rem",color:"var(--green)",fontWeight:600}}>{g.impact}</div>
          </div>
        ))}
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>MAJOR STABLECOINS COMPARED</div>
      <div className="tbl-wrap" style={{marginBottom:"1.5rem"}}>
        <table className="tbl" style={{minWidth:700}}>
          <thead><tr><th>Stablecoin</th><th>Market Cap</th><th>Share</th><th>Issuer</th><th>Yield</th><th>Risk Profile</th></tr></thead>
          <tbody>{coins.map(c => (
            <tr key={c.name}><td><span className="ticker" style={{color:c.color}}>{c.name}</span></td><td className="mono" style={{fontWeight:600}}>{c.mcap}</td><td className="mono">{c.share}%</td><td style={{color:"var(--txt2)"}}>{c.issuer}</td><td className="mono" style={{color:c.yield.includes("%")?"var(--green)":"var(--txt3)"}}>{c.yield}</td><td style={{fontSize:".72rem",color:"var(--txt3)",whiteSpace:"normal",maxWidth:200}}>{c.risk}</td></tr>
          ))}</tbody>
        </table>
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>WHY ADVISORS SHOULD CARE</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:".65rem",marginBottom:"1.5rem"}}>
        {[{t:"The On-Ramp to Digital Assets",d:"Stablecoins are how most institutional capital enters the crypto ecosystem. Understanding them is like understanding ACH for traditional banking — it's infrastructure, and everything runs on it.",c:"var(--gold)"},
          {t:"Compliant Yield Generation",d:"DeFi lending protocols offer 4-8% yields on stablecoins. Institutional platforms (Ondo Finance, Maple, Aave Arc) provide KYC-compliant access. Post-GENIUS Act, these yields become increasingly mainstream.",c:"var(--green)"},
          {t:"Cross-Border Treasury Operations",d:"Stablecoins settle in seconds vs. 3-5 days via SWIFT, at a fraction of the cost. Major corporations (Visa, Stripe, PayPal) already process billions in stablecoin payments monthly.",c:"var(--blue)"},
          {t:"The Tokenization Foundation",d:"As tokenized assets grow ($2T projected by 2030), stablecoins become the settlement layer. Every tokenized Treasury, every on-chain equity, every digital real estate token settles in stablecoins. Understanding them now prepares you for 2027+.",c:"var(--purple)"},
        ].map(i=>(
          <div key={i.t} className="card" style={{borderLeft:`3px solid ${i.c}`}}>
            <div style={{fontWeight:700,fontSize:".86rem",marginBottom:".25rem"}}>{i.t}</div>
            <div style={{fontSize:".8rem",color:"var(--txt2)",lineHeight:1.65}}>{i.d}</div>
          </div>
        ))}
      </div>

      <div className="insight"><p><strong>The strategic view:</strong> Stablecoins aren't a crypto investment — they're <strong style={{color:"var(--gold)"}}>financial infrastructure</strong>. They're the plumbing that makes everything else work: ETF settlement, DeFi yields, tokenized assets, cross-border payments. The GENIUS Act legitimized a market that already moves $32 trillion annually. Advisors who understand stablecoins understand the future of how money moves.</p></div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--green)",letterSpacing:".12em",marginBottom:".6rem",marginTop:"1.5rem"}}>STABLECOIN YIELD OPPORTUNITIES FOR ADVISORS</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:".65rem",marginBottom:"1.25rem"}}>
        {[
          {t:"Tokenized Treasury Funds",d:"BlackRock's BUIDL ($2.5B AUM) offers tokenized US Treasury exposure with daily yield accrual and instant redemption. Yields track the Fed Funds rate (~4.3%). Available to qualified purchasers through approved platforms.",yield:"~4.3%",risk:"Low",c:"var(--blue)"},
          {t:"DeFi Lending Protocols",d:"Regulated DeFi lending platforms offer 3-6% on USDC/USDT deposits. Yields come from borrower interest payments, not token inflation. GENIUS Act compliance requirements are raising standards across the sector.",yield:"3-6%",risk:"Medium",c:"var(--gold)"},
          {t:"Payment Stablecoin Reserves",d:"Stablecoin issuers earn yield on their reserve assets (Tether earned $6.2B in 2025 from Treasury holdings). Some issuers are exploring yield-sharing with holders — a regulatory question under the GENIUS Act.",yield:"Indirect",risk:"N/A",c:"var(--green)"},
          {t:"Cross-Border Settlement",d:"Stablecoins are replacing SWIFT for large cross-border transfers. Visa and Mastercard settle $30B+/month in USDC. Advisors with international clients should understand this infrastructure shift.",yield:"Efficiency",risk:"Low",c:"var(--amber)"},
        ].map(r => (
          <div key={r.t} className="card" style={{borderLeft:`3px solid ${r.c}`}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:".2rem"}}>
              <span style={{fontWeight:700,fontSize:".86rem"}}>{r.t}</span>
              <span className="mono" style={{fontSize:".58rem",color:r.c}}>{r.yield} yield</span>
            </div>
            <div style={{fontSize:".82rem",color:"var(--txt2)",lineHeight:1.65}}>{r.d}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── 2026-2027 ETF Pipeline (Page 3.14) ───
function ETFPipeline() {
  const [activeCat, setActiveCat] = useState(0);
  const pipeline = [
    {cat:"Single-Asset Spot",products:[
      {name:"Solana",ticker:"BSOL/SOLQ",issuer:"Bitwise, Franklin, VanEck",status:"Approved",prob:100,note:"Staking versions included. 6.7% yield."},
      {name:"XRP",ticker:"pending",issuer:"Bitwise, Grayscale, 21Shares",status:"Approved",prob:100,note:"First non-BTC/ETH spot ETF approvals."},
      {name:"Litecoin",ticker:"pending",issuer:"Canary Capital, Grayscale",status:"Review",prob:85,note:"Strong case — 'digital silver' narrative, low vol."},
      {name:"Cardano (ADA)",ticker:"pending",issuer:"Grayscale",status:"Filed",prob:60,note:"Market cap supports it; futures market thin."},
      {name:"Polkadot (DOT)",ticker:"pending",issuer:"21Shares, Grayscale",status:"Filed",prob:55,note:"Interoperability thesis. Institutional interest growing."},
      {name:"Avalanche (AVAX)",ticker:"pending",issuer:"VanEck",status:"Filed",prob:50,note:"DeFi infrastructure play. Tokenization partnership with JPM."},
      {name:"Dogecoin (DOGE)",ticker:"pending",issuer:"Bitwise, Rex",status:"Filed",prob:40,note:"Memecoin precedent uncertain. High retail demand."},
    ],color:"var(--gold)",approved:2,pending:5},
    {cat:"Multi-Asset Index",products:[
      {name:"Bitwise 10 Crypto Index",ticker:"BITW",issuer:"Bitwise",status:"Converted",prob:100,note:"Market-cap weighted top 10. Already trading."},
      {name:"Grayscale Digital Large Cap",ticker:"GDLC",issuer:"Grayscale",status:"Converting",prob:90,note:"BTC/ETH/SOL/AVAX/XRP blend."},
      {name:"Franklin Multi-Token",ticker:"pending",issuer:"Franklin Templeton",status:"Filed",prob:75,note:"First traditional asset manager multi-token ETF."},
      {name:"Hashdex Nasdaq Crypto",ticker:"pending",issuer:"Hashdex",status:"Filed",prob:70,note:"Co-developed with Nasdaq. Institutional credibility."},
    ],color:"var(--blue)",approved:2,pending:2},
    {cat:"Staking Products",products:[
      {name:"SOL Staking ETFs",ticker:"BSOL/SOLQ",issuer:"Bitwise, Franklin",status:"Approved",prob:100,note:"6.7% APY. First yield-generating crypto ETFs."},
      {name:"ETH Staking ETFs",ticker:"ETHW",issuer:"Grayscale, Fidelity",status:"Approved",prob:100,note:"2.5% APY. Lower yield but larger market."},
      {name:"Multi-Asset Staking",ticker:"pending",issuer:"Bitwise",status:"Filed",prob:65,note:"Diversified staking across SOL, ETH, others."},
      {name:"Liquid Staking Tokens",ticker:"pending",issuer:"21Shares",status:"Filed",prob:45,note:"LST exposure (stETH, mSOL). Regulatory complexity."},
    ],color:"var(--green)",approved:2,pending:2},
    {cat:"Leveraged & Inverse",products:[
      {name:"2× Bitcoin",ticker:"BITX",issuer:"Volatility Shares",status:"Trading",prob:100,note:"Daily 2× BTC. Active trading product, not for allocation."},
      {name:"2× Ethereum",ticker:"ETHU",issuer:"ProShares",status:"Trading",prob:100,note:"Daily 2× ETH. Same caveat — short-term only."},
      {name:"-1× Bitcoin",ticker:"BITI",issuer:"ProShares",status:"Trading",prob:100,note:"Inverse BTC for hedging. Decays over time."},
      {name:"3× Bitcoin",ticker:"pending",issuer:"Rex Shares",status:"Filed",prob:50,note:"SEC historically cautious on 3× products."},
    ],color:"var(--red)",approved:3,pending:1},
    {cat:"Thematic & RWA",products:[
      {name:"Tokenized Treasury ETF",ticker:"pending",issuer:"Bitwise, Grayscale",status:"Exploratory",prob:30,note:"Holds tokenized US Treasuries on Ethereum. Early stage."},
      {name:"DeFi Index ETF",ticker:"pending",issuer:"Multiple",status:"Exploratory",prob:25,note:"DeFi protocol tokens. Regulatory classification unclear."},
      {name:"AI×Crypto ETF",ticker:"pending",issuer:"VanEck",status:"Filed",prob:35,note:"Holds AI-crypto intersection tokens (TAO, RNDR)."},
      {name:"Stablecoin Yield ETF",ticker:"pending",issuer:"Unknown",status:"Conceptual",prob:15,note:"GENIUS Act may enable. 2027+ timeline likely."},
    ],color:"var(--purple)",approved:0,pending:4},
  ];
  const totalApproved = pipeline.reduce((s,p)=>s+p.approved,0);
  const totalPending = pipeline.reduce((s,p)=>s+p.pending,0);
  const c = pipeline[activeCat];
  return (
    <div className="page">
      <div className="tag" style={{color:"var(--green)"}}>Learn · 201</div>
      <h1 className="title">The 2026-2027 <em>ETF Pipeline</em></h1>
      <p className="sub">91+ outstanding crypto ETF applications across 5 categories. Approval probabilities, key issuers, and what each means for your practice.</p>
      <div className="stat-grid" style={{gridTemplateColumns:"repeat(4,1fr)",marginBottom:"1.5rem"}}>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v">91+</div><div className="stat-l">Pending Applications</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--green)"}}>{totalApproved}</div><div className="stat-l">Approved / Trading</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--amber)"}}>{totalPending}</div><div className="stat-l">Under Review</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v">75</div><div className="stat-l">Day Fast-Track</div></div>
      </div>

      {/* Category tabs */}
      <div className="filters" style={{marginBottom:"1rem"}}>
        {pipeline.map((p,i) => <button key={i} className={`filter ${activeCat===i?"on":""}`} style={{borderColor:activeCat===i?p.color:""}} onClick={()=>setActiveCat(i)}>{p.cat}</button>)}
      </div>

      {/* Detail view */}
      <div style={{marginBottom:"1.5rem"}}>
        {c.products.map((pr,i) => (
          <div key={i} className="card" style={{marginBottom:".5rem",borderLeft:`3px solid ${pr.status==="Approved"||pr.status==="Trading"||pr.status==="Converted"?"var(--green)":pr.prob>=70?"var(--amber)":"var(--txt3)"}`}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:".25rem",flexWrap:"wrap",gap:".3rem"}}>
              <div style={{display:"flex",alignItems:"center",gap:".5rem"}}>
                <span style={{fontWeight:700,fontSize:".88rem"}}>{pr.name}</span>
                <span className="mono" style={{fontSize:".6rem",padding:".12rem .4rem",borderRadius:3,
                  background:pr.status==="Approved"||pr.status==="Trading"||pr.status==="Converted"?"rgba(52,211,153,.12)":pr.status==="Review"?"rgba(245,158,11,.12)":"rgba(107,114,128,.12)",
                  color:pr.status==="Approved"||pr.status==="Trading"||pr.status==="Converted"?"var(--green)":pr.status==="Review"?"var(--amber)":"var(--txt3)",
                  fontWeight:600}}>{pr.status.toUpperCase()}</span>
              </div>
              <div style={{display:"flex",alignItems:"center",gap:".75rem"}}>
                <span style={{fontSize:".72rem",color:"var(--txt3)"}}>Issuers: <strong style={{color:"var(--txt2)"}}>{pr.issuer}</strong></span>
              </div>
            </div>
            <div style={{fontSize:".8rem",color:"var(--txt2)",lineHeight:1.6}}>{pr.note}</div>
          </div>
        ))}
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>KEY ISSUERS TO WATCH</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:".65rem",marginBottom:"1.5rem"}}>
        {[{name:"Bitwise",filings:8,edge:"Advisor-first distribution. Largest crypto-native ETF issuer.",color:"var(--green)"},
          {name:"Grayscale",filings:12,edge:"Converting existing trusts. Largest AUM in category.",color:"var(--gold)"},
          {name:"BlackRock",filings:3,edge:"IBIT dominance. Will likely launch multi-token products.",color:"var(--blue)"},
          {name:"Franklin Templeton",filings:4,edge:"Traditional TradFi entering aggressively. On-chain treasury expertise.",color:"var(--purple)"},
          {name:"VanEck",filings:5,edge:"Early mover on altcoins. Filed for AVAX, DOGE, AI×Crypto.",color:"var(--amber)"},
        ].map(is => (
          <div key={is.name} className="card" style={{borderTop:`3px solid ${is.color}`}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:".25rem"}}>
              <span style={{fontWeight:700,fontSize:".88rem"}}>{is.name}</span>
              <span className="mono" style={{fontSize:".62rem",color:is.color}}>{is.filings} filings</span>
            </div>
            <div style={{fontSize:".78rem",color:"var(--txt2)",lineHeight:1.5}}>{is.edge}</div>
          </div>
        ))}
      </div>

      <div className="insight"><p><strong>The SEC's generic listing standards</strong> (proposed Aug 2025) create a 75-day fast-track for crypto ETFs meeting criteria: sufficient market cap, a regulated futures market, adequate custody infrastructure, and 2+ years of auditable price history. This framework is modeled on how equity ETFs are approved — and it's the single biggest accelerant. Expect the crypto ETF product menu to <strong style={{color:"var(--gold)"}}>double from ~40 to 80+ products by end of 2026</strong>, with multi-asset index and staking products leading the next wave.</p></div>
    </div>
  );
}

// ─── Bitcoin Halving Cycles (Page 3.8) ───
function BTCHalving() {
  const [activeHalving, setActiveHalving] = useState(3);
  const halvings = [
    {n:1,date:"Nov 28, 2012",block:"210,000",reward:"50 → 25 BTC",priceBefore:"$12",priceAfter:"$1,150",return:"+9,483%",peakDate:"Dec 2013",daysToP:365,color:"var(--green)",
     context:"Bitcoin was virtually unknown. Mining was done on personal computers. The community was small — mostly cypherpunks and libertarians. No institutional infrastructure existed.",
     lesson:"Proved the supply shock thesis. Massive returns but from a tiny base. Not reproducible at scale."},
    {n:2,date:"Jul 9, 2016",block:"420,000",reward:"25 → 12.5 BTC",priceBefore:"$650",priceAfter:"$19,783",return:"+2,943%",peakDate:"Dec 2017",daysToP:526,color:"var(--blue)",
     context:"The ICO boom coincided with this cycle. Retail speculation drove prices. Coinbase reached mainstream awareness. Still no institutional products — no ETFs, no futures.",
     lesson:"Confirmed the cycle pattern. But the bubble was driven by retail speculation more than supply dynamics. The crash to $3,200 (-84%) followed."},
    {n:3,date:"May 11, 2020",block:"630,000",reward:"12.5 → 6.25 BTC",priceBefore:"$8,572",priceAfter:"$69,000",return:"+705%",peakDate:"Nov 2021",daysToP:546,color:"var(--purple)",
     context:"COVID stimulus flooded markets with liquidity. MicroStrategy and Tesla made corporate treasury purchases. CME futures existed but no spot ETFs. Institutional interest but limited access.",
     lesson:"Institutional demand amplified the supply shock. But leverage (Celsius, 3AC, FTX) created fragility. The subsequent crash to $15,500 exposed structural risks."},
    {n:4,date:"Apr 20, 2024",block:"840,000",reward:"6.25 → 3.125 BTC",priceBefore:"$63,500",priceAfter:"$108,000+",return:"+70%+",peakDate:"Ongoing",daysToP:null,color:"var(--gold)",
     context:"The first halving with spot ETFs available. $135B+ in ETF AUM creates persistent buy pressure. Institutional infrastructure is mature. Regulatory clarity from GENIUS Act, in-kind approval.",
     lesson:"Supply shock meets institutional demand pipeline for the first time. Daily ETF inflows often exceed daily mining output — a structural supply-demand imbalance that didn't exist before."},
  ];
  const h = halvings[activeHalving];
  return (
    <div className="page">
      <div className="tag" style={{color:"var(--green)"}}>Learn · 201</div>
      <h1 className="title">Bitcoin Halving <em>Cycles</em></h1>
      <p className="sub">Every ~4 years, Bitcoin's mining reward is cut in half. This programmatic supply shock has preceded every major bull cycle. The 2024 halving is the first with ETF infrastructure.</p>

      <div className="card" style={{marginBottom:"1.5rem",borderLeft:"3px solid var(--gold)"}}>
        <div style={{fontSize:".88rem",color:"var(--txt2)",lineHeight:1.8}}>Bitcoin has a <strong style={{color:"var(--txt)"}}>hard cap of 21 million coins</strong> — enforced by code, not policy. Every 210,000 blocks (~4 years), the mining reward is halved, reducing the rate of new supply. Currently, 19.8M of 21M BTC have been mined (94.3%). The final Bitcoin will be mined around <strong style={{color:"var(--gold)"}}>2140</strong>. Each halving creates a supply shock: the same demand meets reduced new supply. In the ETF era, this dynamic is amplified — <strong style={{color:"var(--gold)"}}>daily ETF inflows routinely exceed daily mining output</strong>.</div>
      </div>

      <div className="stat-grid" style={{gridTemplateColumns:"repeat(4,1fr)",marginBottom:"1.5rem"}}>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v">21M</div><div className="stat-l">Maximum Supply</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v">19.8M</div><div className="stat-l">Currently Mined</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--gold)"}}>94.3%</div><div className="stat-l">Supply Issued</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--amber)"}}>~450</div><div className="stat-l">BTC Mined/Day</div></div>
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>SELECT A HALVING TO EXPLORE</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:".5rem",marginBottom:"1rem"}}>
        {halvings.map((hv,i) => (
          <button key={i} className={`filter ${activeHalving===i?"on":""}`} style={{padding:".6rem",textAlign:"center",borderColor:activeHalving===i?hv.color:""}} onClick={()=>setActiveHalving(i)}>
            <div className="mono" style={{fontSize:".6rem",color:hv.color,fontWeight:600}}>#{hv.n}</div>
            <div style={{fontWeight:700,fontSize:".78rem"}}>{hv.date.split(",")[0].split(" ").slice(0,2).join(" ")}</div>
            <div className="mono" style={{fontSize:".7rem",color:"var(--green)",fontWeight:700}}>{hv.return}</div>
          </button>
        ))}
      </div>

      {/* Active halving detail */}
      <div className="card" style={{marginBottom:"1.25rem",borderLeft:`3px solid ${h.color}`}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:".75rem",marginBottom:".75rem"}}>
          <div>
            <div style={{display:"flex",alignItems:"center",gap:".5rem",marginBottom:".2rem"}}>
              <span className="mono" style={{fontSize:".65rem",color:h.color,fontWeight:600}}>HALVING #{h.n}</span>
              <span style={{fontWeight:700,fontSize:".95rem"}}>{h.date}</span>
            </div>
            <div style={{fontSize:".78rem",color:"var(--txt3)"}}>Block {h.block} · Reward: {h.reward}</div>
          </div>
          <div style={{display:"flex",gap:"1.25rem",alignItems:"center"}}>
            <div style={{textAlign:"center"}}><div className="mono" style={{fontSize:".65rem",color:"var(--txt3)"}}>Before</div><div className="mono" style={{fontSize:".95rem",fontWeight:700}}>{h.priceBefore}</div></div>
            <div style={{color:"var(--txt3)",fontSize:".8rem"}}>→</div>
            <div style={{textAlign:"center"}}><div className="mono" style={{fontSize:".65rem",color:"var(--txt3)"}}>Cycle Peak</div><div className="mono" style={{fontSize:".95rem",fontWeight:700,color:"var(--green)"}}>{h.priceAfter}</div></div>
            <div style={{textAlign:"center"}}><div className="mono" style={{fontSize:".65rem",color:"var(--txt3)"}}>Return</div><div className="mono" style={{fontSize:".95rem",fontWeight:700,color:h.color}}>{h.return}</div></div>
            {h.daysToP && <div style={{textAlign:"center"}}><div className="mono" style={{fontSize:".65rem",color:"var(--txt3)"}}>Days to Peak</div><div className="mono" style={{fontSize:".95rem",fontWeight:700}}>{h.daysToP}</div></div>}
          </div>
        </div>
        <div className="mono" style={{fontSize:".58rem",color:"var(--blue)",letterSpacing:".1em",marginBottom:".25rem"}}>MARKET CONTEXT</div>
        <div style={{fontSize:".84rem",color:"var(--txt2)",lineHeight:1.7,marginBottom:".75rem"}}>{h.context}</div>
        <div className="mono" style={{fontSize:".58rem",color:"var(--green)",letterSpacing:".1em",marginBottom:".25rem"}}>KEY LESSON</div>
        <div style={{fontSize:".84rem",color:"var(--txt2)",lineHeight:1.7}}>{h.lesson}</div>
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>DIMINISHING RETURNS PATTERN</div>
      <div className="tbl-wrap" style={{marginBottom:"1.5rem"}}>
        <table className="tbl" style={{minWidth:500}}>
          <thead><tr><th>Halving</th><th>Peak Return</th><th>Days to Peak</th><th>Subsequent Drawdown</th><th>Recovery Time</th></tr></thead>
          <tbody>
            <tr><td style={{fontWeight:600}}>#1 (2012)</td><td className="mono up" style={{fontWeight:700}}>+9,483%</td><td className="mono">365</td><td className="mono down">-87%</td><td>~2 years</td></tr>
            <tr><td style={{fontWeight:600}}>#2 (2016)</td><td className="mono up" style={{fontWeight:700}}>+2,943%</td><td className="mono">526</td><td className="mono down">-84%</td><td>~2 years</td></tr>
            <tr><td style={{fontWeight:600}}>#3 (2020)</td><td className="mono up" style={{fontWeight:700}}>+705%</td><td className="mono">546</td><td className="mono down">-77%</td><td>~2 years</td></tr>
            <tr><td style={{fontWeight:600}}>#4 (2024)</td><td className="mono up" style={{fontWeight:700}}>+70%+</td><td className="mono">Ongoing</td><td className="mono" style={{color:"var(--txt3)"}}>TBD</td><td>TBD</td></tr>
          </tbody>
        </table>
      </div>

      <div className="insight"><p><strong>The ETF difference:</strong> Previous cycles were driven by retail speculation meeting supply shocks. This cycle has a <strong style={{color:"var(--gold)"}}>structural demand floor</strong> from ETF inflows. IBIT alone absorbs ~1,000 BTC/day while miners produce ~450/day. This supply-demand imbalance is unprecedented and suggests the cycle may look different: potentially <strong>lower peak returns but also shallower drawdowns</strong> as institutional holders have longer time horizons and stronger conviction than retail speculators.</p></div>
    </div>
  );
}

// ─── Crypto Tax Strategies (Page 3.9) ───
function TaxStrategies() {
  const [holdPeriod, setHoldPeriod] = useState("long");
  const [income, setIncome] = useState(400000);
  const [gain, setGain] = useState(50000);
  const stRate = income > 578125 ? 37 : income > 231250 ? 35 : income > 182100 ? 32 : 24;
  const ltRate = income > 578125 ? 20 : income > 96700 ? 15 : 0;
  const stTax = gain * stRate / 100;
  const ltTax = gain * ltRate / 100;
  const savings = stTax - ltTax;

  const calendar = [
    {month:"January",action:"Review prior-year crypto positions for TLH opportunities from holiday-season volatility",priority:"HIGH"},
    {month:"March",action:"Q1 rebalance — harvest any losses from positions that drifted during winter",priority:"MEDIUM"},
    {month:"June",action:"Mid-year portfolio review. Assess unrealized gains/losses. Plan Q3-Q4 harvesting strategy",priority:"MEDIUM"},
    {month:"September",action:"Begin year-end tax planning. Identify positions with harvestable losses before December",priority:"HIGH"},
    {month:"November",action:"Execute final TLH trades. For ETFs, mind the 30-day wash sale window before year-end",priority:"CRITICAL"},
    {month:"December",action:"Last trading days: confirm all harvesting executed. Document for tax preparer. Review charitable giving opportunities",priority:"CRITICAL"},
  ];

  return (
    <div className="page">
      <div className="tag" style={{color:"var(--green)"}}>Learn · 201</div>
      <h1 className="title">Crypto Tax <em>Strategies</em></h1>
      <p className="sub">ETF vs. direct crypto tax treatment, the wash sale loophole, Roth IRA optimization, and a complete year-end planning calendar. The strategies that separate good advisors from great ones.</p>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>TAX IMPACT CALCULATOR</div>
      <div className="card" style={{marginBottom:"1.5rem"}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem",marginBottom:"1rem"}}>
          <div className="sl-row"><div className="sl-h"><span className="sl-l">Taxable Income</span><span className="sl-v">${(income/1000).toFixed(0)}K</span></div><input className="sl" type="range" min="50000" max="1000000" step="25000" value={income} onChange={e=>setIncome(+e.target.value)}/></div>
          <div className="sl-row"><div className="sl-h"><span className="sl-l">Crypto Gain to Realize</span><span className="sl-v">{fmtD(gain)}</span></div><input className="sl" type="range" min="5000" max="500000" step="5000" value={gain} onChange={e=>setGain(+e.target.value)}/></div>
        </div>
        <div className="stat-grid" style={{gridTemplateColumns:"repeat(4,1fr)"}}>
          <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--red)"}}>{stRate}%</div><div className="stat-l">Short-Term Rate</div></div>
          <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--green)"}}>{ltRate}%</div><div className="stat-l">Long-Term Rate</div></div>
          <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--red)"}}>{fmtD(stTax)}</div><div className="stat-l">Tax if Short-Term</div></div>
          <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--green)"}}>{fmtD(savings)}</div><div className="stat-l">Savings from LTCG</div></div>
        </div>
        <div style={{textAlign:"center",fontSize:".82rem",color:"var(--txt2)",marginTop:".25rem"}}>On a {fmtD(gain)} gain, holding 366+ days saves <strong style={{color:"var(--gold)"}}>{fmtD(savings)}</strong> in taxes.</div>
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>THE 5 KEY STRATEGIES — RANKED BY IMPACT</div>
      {[
        {n:1,t:"The Wash Sale Loophole (Direct Crypto Only)",d:"Direct crypto is NOT subject to the wash sale rule. You can sell BTC at a loss and immediately rebuy — harvesting the tax loss while maintaining full exposure. ETFs DO have wash sale restrictions (30-day repurchase window). This is the single largest tax alpha argument for direct crypto in taxable accounts. In a volatile asset that regularly drops 20-30%, unlimited TLH can generate 2-3% annual tax alpha.",c:"var(--gold)",tag:"HIGHEST IMPACT",savings:"~2-3% annual tax alpha"},
        {n:2,t:"Roth IRA Asset Location Optimization",d:"Place your highest-growth, highest-volatility asset in a Roth IRA for tax-free compounding. If BTC 5×'s over 15 years, ALL gains are tax-free. This is mathematically optimal: the more volatile and high-growth the asset, the more valuable tax-free status becomes. A $50K Roth BTC position that grows to $250K saves $30K+ in taxes vs. a taxable account at the 15% LTCG rate.",c:"var(--green)",tag:"ESSENTIAL",savings:"$30K+ on a $200K gain"},
        {n:3,t:"Cross-ETF Tax-Loss Harvesting",d:"Swap between correlated but non-identical crypto ETFs (IBIT → FBTC → BITB) to harvest losses while maintaining exposure. Because different tickers from different issuers aren't 'substantially identical,' this is permissible under wash sale rules. Maintain a rotation calendar: harvest from whichever is down, rotate into the next in line. Reset after 31 days.",c:"var(--blue)",tag:"ADVANCED",savings:"Variable, depends on volatility"},
        {n:4,t:"Long-Term Holding Period Discipline",d:`At ${fmtD(income)} income, short-term gains are taxed at ${stRate}% vs. ${ltRate}% long-term — a ${stRate-ltRate} percentage point difference. For a ${fmtD(gain)} gain, that's ${fmtD(savings)} in tax savings just by holding 366+ days. Set calendar reminders for lot-level holding periods. Never sell a position at 11 months if you can wait to 13.`,c:"var(--amber)",tag:"FUNDAMENTAL",savings:`${fmtD(savings)} per ${fmtD(gain)} gain`},
        {n:5,t:"Charitable Giving with Appreciated Crypto",d:"Donating appreciated crypto (held 1+ year) to a qualified charity avoids capital gains tax entirely AND provides a fair market value deduction. For HNW clients with large unrealized gains and charitable intent, this is dramatically more tax-efficient than donating cash or selling and donating proceeds. Consider Donor Advised Funds (DAFs) that accept crypto — Fidelity Charitable, Schwab Charitable both do.",c:"var(--purple)",tag:"HNW / UHNW",savings:"Full cap gains avoidance + deduction"},
      ].map(s => (
        <div key={s.n} className="card" style={{marginBottom:".65rem",borderLeft:`3px solid ${s.c}`}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:".3rem",flexWrap:"wrap",gap:".3rem"}}>
            <div style={{display:"flex",alignItems:"center",gap:".5rem"}}>
              <span className="mono" style={{width:24,height:24,borderRadius:"50%",background:s.c+"20",color:s.c,display:"flex",alignItems:"center",justifyContent:"center",fontSize:".7rem",fontWeight:700}}>{s.n}</span>
              <span style={{fontWeight:700,fontSize:".88rem"}}>{s.t}</span>
            </div>
            <div style={{display:"flex",gap:".5rem",alignItems:"center"}}>
              <span className="mono" style={{fontSize:".52rem",color:s.c,fontWeight:600,padding:".12rem .35rem",background:s.c+"10",borderRadius:3}}>{s.tag}</span>
            </div>
          </div>
          <div style={{fontSize:".84rem",color:"var(--txt2)",lineHeight:1.75,paddingLeft:"2rem",marginBottom:".4rem"}}>{s.d}</div>
          <div style={{paddingLeft:"2rem"}}><span className="mono" style={{fontSize:".68rem",color:"var(--green)",fontWeight:600}}>Est. savings: {s.savings}</span></div>
        </div>
      ))}

      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem",marginTop:"1.5rem"}}>YEAR-END TAX PLANNING CALENDAR</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:".5rem",marginBottom:"1.5rem"}}>
        {calendar.map(c => (
          <div key={c.month} className="card" style={{borderLeft:`3px solid ${c.priority==="CRITICAL"?"var(--red)":c.priority==="HIGH"?"var(--amber)":"var(--blue)"}`}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:".15rem"}}>
              <span style={{fontWeight:700,fontSize:".85rem"}}>{c.month}</span>
              <span className="mono" style={{fontSize:".55rem",color:c.priority==="CRITICAL"?"var(--red)":c.priority==="HIGH"?"var(--amber)":"var(--blue)",fontWeight:600}}>{c.priority}</span>
            </div>
            <div style={{fontSize:".8rem",color:"var(--txt2)",lineHeight:1.5}}>{c.action}</div>
          </div>
        ))}
      </div>

      <div className="mono" style={{fontSize:".62rem",color:"var(--red)",letterSpacing:".12em",marginBottom:".6rem"}}>COMMON MISTAKES TO AVOID</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:".65rem",marginBottom:"1.5rem"}}>
        {[{m:"Selling at 11 months",fix:"Set lot-level holding period alerts. The LTCG rate difference is worth waiting 30 more days."},
          {m:"Ignoring wash sale on ETFs",fix:"ETF-to-ETF swaps within 30 days trigger wash sale. Direct crypto does not. Know which vehicle you're using."},
          {m:"Not tracking cost basis",fix:"Use SpecID (specific identification) method, not FIFO. This lets you choose which lots to sell for optimal tax outcome."},
          {m:"Missing charitable giving window",fix:"Donate the most appreciated lots, not the most recent. Hold period must exceed 1 year for FMV deduction."},
        ].map(e => (
          <div key={e.m} className="card">
            <div style={{fontWeight:700,fontSize:".84rem",color:"var(--red)",marginBottom:".15rem"}}>❌ {e.m}</div>
            <div style={{fontSize:".8rem",color:"var(--txt2)",lineHeight:1.5}}>✓ {e.fix}</div>
          </div>
        ))}
      </div>

      <div className="insight"><p><strong>The unified tax strategy:</strong> ETFs in Roth IRA (tax-free growth) + direct crypto in taxable accounts (unlimited tax-loss harvesting). Use SpecID for cost basis. Rebalance quarterly, harvest losses in volatile months. Review charitable giving in Q4. This combination maximizes <strong style={{color:"var(--gold)"}}>after-tax returns by an estimated 2-4% annually</strong> compared to naive implementation.</p></div>
    </div>
  );
}

// ─── Compliance Checklist (Page 4.4) ───
function ComplianceChecklist() {
  const [checked, setChecked] = useState({});
  const [expandedItem, setExpandedItem] = useState(null);
  const toggle = id => setChecked(p => ({...p, [id]: !p[id]}));
  const sections = [
    {name:"Pre-Implementation",color:"var(--gold)",items:[
      {id:"c1",task:"Confirm crypto ETFs are on your firm's approved product list",guide:"Check with your compliance officer or product governance team. Most major BDs and RIA platforms added IBIT, FBTC, and BITB to approved lists in 2024. If crypto ETFs aren't listed, submit a product addition request with the ETF's prospectus and FINRA/SEC registration docs."},
      {id:"c2",task:"Review firm's concentration limits for alternative/crypto products",guide:"Most firms cap alternatives at 15-25% of portfolio. Crypto often falls under 'alternative investments' with additional sub-limits (typically 5-10%). Document the specific limits that apply to your practice and client tiers."},
      {id:"c3",task:"Complete required crypto-specific training modules",guide:"DACFP (Digital Assets Council of Financial Professionals) offers the Certificate in Blockchain and Digital Assets. Many firms accept Bitwise and BlackRock's advisor education programs. Document completion dates."},
      {id:"c4",task:"Update ADV Part 2A to include digital asset allocation strategy",guide:"Add language describing your approach to crypto ETF allocation, risk management, and suitability criteria. Reference the specific ETFs you may use and your allocation framework (e.g., 1-5-10 model)."},
      {id:"c5",task:"Prepare crypto-specific risk disclosure documents",guide:"Must include: volatility risk (50%+ drawdowns), regulatory risk, technology risk, custody risk, tax treatment differences (wash sale rules for ETFs), and historical max drawdown data."},
    ]},
    {name:"Client Onboarding",color:"var(--blue)",items:[
      {id:"c6",task:"Complete enhanced suitability assessment for crypto volatility",guide:"Standard risk questionnaires don't capture crypto-specific risk tolerance. Add questions like: 'How would you react if your crypto allocation dropped 40% in a month?' and 'Have you previously owned cryptocurrency in any form?'"},
      {id:"c7",task:"Present stress test scenarios with specific dollar amounts",guide:"Use the Stress Tester tool to show exact dollar impact of historical crises. Clients respond to '$47,500 loss in 2 months' more viscerally than '50% drawdown.'"},
      {id:"c8",task:"Obtain signed risk acknowledgment form",guide:"Document that the client has been informed of and accepts: max historical drawdown, risk contribution asymmetry (5% allocation = 27% risk), wash sale treatment for ETFs, and the experimental nature of staking yields."},
      {id:"c9",task:"Update IPS with crypto allocation target, range, and rebalancing rules",guide:"Specify: target allocation (e.g., 5%), permissible range (e.g., 3-7%), rebalancing trigger (e.g., ±2% drift), and review frequency (e.g., quarterly)."},
      {id:"c10",task:"Set rebalancing triggers, review schedule, and escalation protocol",guide:"Calendar quarterly reviews. Set drift alerts at ±2% from target. Define escalation: who reviews if crypto exceeds 10%? Document the decision tree."},
    ]},
    {name:"Ongoing Monitoring",color:"var(--green)",items:[
      {id:"c11",task:"Quarterly portfolio review including crypto allocation drift analysis",guide:"Review allocation vs. target. Calculate risk contribution. Assess whether client's risk tolerance has changed. Document findings and any rebalancing decisions."},
      {id:"c12",task:"Annual suitability re-assessment for crypto holdings",guide:"Re-administer crypto-specific suitability questionnaire annually. Client circumstances change — job loss, inheritance, approaching retirement all affect appropriateness."},
      {id:"c13",task:"Monitor regulatory changes affecting crypto ETFs",guide:"Subscribe to SEC investor alerts, follow FINRA regulatory notices, and monitor this site's Regulatory Roadmap. Key upcoming: CLARITY Act (token classification), generic listing standards (fast-track approvals)."},
      {id:"c14",task:"Document all client conversations about crypto allocation changes",guide:"Every conversation about increasing, decreasing, or maintaining crypto allocation should be documented in the CRM. Include client's stated reasoning and your recommendation."},
      {id:"c15",task:"Year-end tax review: harvesting opportunities and lot management",guide:"Review unrealized gains/losses in November. Execute tax-loss harvesting for ETFs (mind 30-day wash sale window). Consider charitable giving of appreciated positions."},
    ]},
  ];
  const total = sections.reduce((s,sec) => s + sec.items.length, 0);
  const done = Object.values(checked).filter(Boolean).length;

  const objections = [
    {obj:"'We don't allow crypto products.'",response:"Ask specifically: are spot BTC/ETH ETFs with BlackRock/Fidelity custodianship excluded? Many firms differentiate between 'crypto' and 'SEC-registered crypto ETFs.' Bring the IBIT prospectus — it's an ETF, not crypto."},
    {obj:"'The regulatory environment is too uncertain.'",response:"GENIUS Act passed (bipartisan), CLARITY Act expected Q1 2026, in-kind approved, staking ETFs approved. Regulatory clarity has accelerated every quarter since 2024. The uncertainty argument is 2 years out of date."},
    {obj:"'It's too volatile for our client base.'",response:"A 1% allocation to IBIT in a 60/40 portfolio adds 0.24% annualized volatility. Show the actual numbers, not the perception. The stress test data proves it's manageable at 1-5%."},
    {obj:"'We need more track record.'",response:"IBIT has 2+ years of live performance, $70B+ AUM, and is the fastest-growing ETF in history. GLD launched with less institutional backing and shorter track record."},
  ];

  return (
    <div className="page">
      <div className="tag" style={{color:"var(--amber)"}}>Implement · Compliance</div>
      <h1 className="title">Compliance <em>Checklist</em></h1>
      <p className="sub">15-point compliance workflow for implementing crypto ETFs. Click any item for implementation guidance. Check off as you complete your firm's requirements.</p>

      <div className="card" style={{marginBottom:"1.5rem",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:".5rem"}}>
        <div><div style={{fontSize:".82rem",color:"var(--txt2)"}}>Compliance Progress</div><div className="mono" style={{fontSize:"1.1rem",fontWeight:700,color:done===total?"var(--green)":"var(--gold)"}}>{done} / {total} complete</div></div>
        <div style={{display:"flex",alignItems:"center",gap:".75rem"}}>
          {sections.map(s => <span key={s.name} className="mono" style={{fontSize:".6rem",color:s.color}}>{s.items.filter(i=>checked[i.id]).length}/{s.items.length}</span>)}
          <div style={{width:200,height:8,background:"var(--bg)",borderRadius:4,overflow:"hidden"}}><div style={{height:"100%",width:`${(done/total)*100}%`,background:done===total?"var(--green)":"var(--gold)",borderRadius:4,transition:"width .3s"}}/></div>
        </div>
      </div>

      {sections.map(sec => (
        <div key={sec.name} style={{marginBottom:"1.25rem"}}>
          <div className="mono" style={{fontSize:".62rem",color:sec.color,letterSpacing:".1em",marginBottom:".5rem"}}>{sec.name.toUpperCase()} ({sec.items.filter(i=>checked[i.id]).length}/{sec.items.length})</div>
          {sec.items.map(item => (
            <div key={item.id} className="card" style={{marginBottom:".4rem",borderLeft:`3px solid ${checked[item.id]?"var(--green)":sec.color}`}}>
              <div style={{display:"flex",gap:".6rem",alignItems:"center",cursor:"pointer"}} onClick={()=>toggle(item.id)}>
                <div style={{width:20,height:20,borderRadius:4,border:`2px solid ${checked[item.id]?"var(--green)":"var(--bdr)"}`,background:checked[item.id]?"rgba(52,211,153,.15)":"none",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:".65rem",color:"var(--green)",fontWeight:700}}>{checked[item.id]?"✓":""}</div>
                <span style={{fontSize:".84rem",color:checked[item.id]?"var(--txt3)":"var(--txt)",textDecoration:checked[item.id]?"line-through":"none",flex:1}}>{item.task}</span>
                <span style={{fontSize:".6rem",color:"var(--txt3)",cursor:"pointer",flexShrink:0}} onClick={e=>{e.stopPropagation();setExpandedItem(expandedItem===item.id?null:item.id)}}>{expandedItem===item.id?"▾ hide":"▸ guide"}</span>
              </div>
              {expandedItem===item.id && (
                <div style={{marginTop:".5rem",paddingLeft:"2rem",fontSize:".8rem",color:"var(--txt2)",lineHeight:1.65,background:"var(--bg)",borderRadius:6,padding:".65rem .85rem .65rem 2rem",border:"1px solid var(--bdr)"}}>{item.guide}</div>
              )}
            </div>
          ))}
        </div>
      ))}

      <div className="mono" style={{fontSize:".62rem",color:"var(--red)",letterSpacing:".12em",marginBottom:".6rem",marginTop:".5rem"}}>OVERCOMING COMPLIANCE OBJECTIONS</div>
      {objections.map((o,i) => (
        <div key={i} className="card" style={{marginBottom:".5rem"}}>
          <div style={{fontWeight:700,fontSize:".84rem",color:"var(--red)",marginBottom:".2rem"}}>{o.obj}</div>
          <div style={{fontSize:".82rem",color:"var(--txt2)",lineHeight:1.65}}>{o.response}</div>
        </div>
      ))}

      <div className="insight"><p><strong>The compliance reality has shifted:</strong> In 2023, 78% of compliance departments said 'no' to crypto. By 2025, 86% had shifted to 'how.' The question is no longer whether your firm will allow crypto ETFs — it's <strong style={{color:"var(--gold)"}}>whether you'll be ready when they do</strong>. Complete this checklist now so you're first in line when your firm opens the door.</p></div>

      {/* FOR COMPLIANCE OFFICERS */}
      <div className="mono" style={{fontSize:".62rem",color:"var(--purple)",letterSpacing:".12em",marginBottom:".6rem",marginTop:"2rem"}}>FOR COMPLIANCE OFFICERS — A DIRECT FRAMEWORK</div>
      <div style={{fontSize:".82rem",color:"var(--txt3)",marginBottom:".75rem"}}>If your advisors are bringing you crypto ETF proposals, here's the framework your peers at other firms are using.</div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:".65rem",marginBottom:"1rem"}}>
        <div className="card" style={{borderTop:"3px solid var(--purple)"}}>
          <div style={{fontWeight:700,fontSize:".86rem",marginBottom:".3rem"}}>Why Crypto ETFs ≠ "Crypto"</div>
          <div style={{fontSize:".82rem",color:"var(--txt2)",lineHeight:1.65}}>Crypto ETFs are SEC-registered 1933 Act securities, traded on regulated exchanges (NYSE, NASDAQ, CBOE), and custodied by regulated entities (Coinbase Custody, Fidelity Digital Assets). They undergo the same prospectus review, NAV calculation, and AP arbitrage mechanism as any equity ETF. Your firm's existing ETF oversight framework already covers 90% of the compliance requirements.</div>
        </div>
        <div className="card" style={{borderTop:"3px solid var(--purple)"}}>
          <div style={{fontWeight:700,fontSize:".86rem",marginBottom:".3rem"}}>Regulatory Posture (Feb 2026)</div>
          <div style={{fontSize:".82rem",color:"var(--txt2)",lineHeight:1.65}}>The SEC approved spot BTC ETFs (Jan 2024), spot ETH ETFs (Jul 2024), staking ETFs (Jun 2025), and in-kind creation (Jul 2025). GENIUS Act provides stablecoin framework. CLARITY Act pending for token classification. FINRA has issued no adverse guidance against crypto ETF allocation. 75-day fast-track process in place for new products. The regulatory trajectory is exclusively toward greater clarity and access.</div>
        </div>
      </div>

      <div className="card" style={{borderLeft:"3px solid var(--purple)",marginBottom:"1rem"}}>
        <div style={{fontWeight:700,fontSize:".86rem",marginBottom:".3rem"}}>Sample Compliance Memo — Crypto ETF Approval</div>
        <div style={{fontSize:".8rem",color:"var(--txt3)",marginBottom:".5rem"}}>Customize for your firm's format and submit to the product governance committee:</div>
        <div style={{background:"var(--bg)",padding:".85rem",borderRadius:6,border:"1px solid var(--bdr)",fontSize:".8rem",color:"var(--txt2)",lineHeight:1.75,fontStyle:"italic"}}>
          <strong style={{color:"var(--txt)",fontStyle:"normal"}}>RE: Approval of Spot Crypto ETFs for Advisor Discretionary Use</strong><br/><br/>
          This memo recommends the addition of selected spot cryptocurrency ETFs to the firm's approved product list for use in discretionary and advisory accounts, subject to the controls described below.<br/><br/>
          <strong style={{color:"var(--txt)",fontStyle:"normal"}}>Products:</strong> IBIT (BlackRock), FBTC (Fidelity), BITB (Bitwise) — all spot BTC; ETHA (BlackRock) — spot ETH. AUM ranges from $4.2B to $70B+. Expense ratios from 0.20% to 0.25%.<br/><br/>
          <strong style={{color:"var(--txt)",fontStyle:"normal"}}>Controls:</strong> (1) Maximum allocation of [5-10]% per client portfolio, (2) Enhanced suitability questionnaire required, (3) Signed risk acknowledgment form, (4) Quarterly allocation drift monitoring, (5) Annual suitability re-assessment. Advisors must complete [firm-approved crypto education module] before recommending.<br/><br/>
          <strong style={{color:"var(--txt)",fontStyle:"normal"}}>Risk Assessment:</strong> At a 5% allocation, crypto contributes approximately 27% of total portfolio risk (Morningstar, 2025). Maximum drawdown impact in a COVID-type event: −$23,750 on a $1M portfolio. Backtested Sharpe ratio improvement: 0.86 → 0.98.
        </div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:".65rem",marginBottom:"1rem"}}>
        {[
          {t:"Monitoring Framework",d:"Set automated alerts for: allocation drift >±2% from target, any single crypto ETF position >3% of portfolio, and total crypto exposure approaching firm ceiling. Monthly aggregate reporting to CCO on all crypto ETF positions across all advisor books.",c:"var(--blue)"},
          {t:"Documentation Standards",d:"Require for each crypto-allocated client: (1) completed crypto suitability questionnaire, (2) signed risk acknowledgment, (3) IPS addendum specifying allocation target and bands, (4) quarterly review notes documenting allocation rationale.",c:"var(--gold)"},
          {t:"Escalation Protocol",d:"Define clear escalation: positions >7% of portfolio → automatic CCO review. Client complaints related to crypto → compliance officer involvement within 24 hours. Regulatory developments → quarterly compliance bulletin to all crypto-allocating advisors.",c:"var(--red)"},
        ].map(r => (
          <div key={r.t} className="card" style={{borderTop:`2px solid ${r.c}`}}>
            <div style={{fontWeight:700,fontSize:".84rem",marginBottom:".15rem"}}>{r.t}</div>
            <div style={{fontSize:".78rem",color:"var(--txt2)",lineHeight:1.6}}>{r.d}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── The 1-5-10 Model (Page 2.1) ───
function The1510Model() {
  const [pv, setPv] = useState(1000000);
  const [activeTier, setActiveTier] = useState(1);
  const tiers = [
    {pct:1,label:"The Toe-Dip",risk:"Minimal",color:"var(--green)",
      desc:"For skeptics, near-retirees, and conservative clients taking their first step. Introduces crypto exposure with negligible portfolio impact — a 50% BTC crash equals just a 0.5% portfolio loss. This is the 'prove it to me' allocation.",
      products:"IBIT or FBTC (single spot BTC ETF — simplest implementation)",
      rebalance:"Semi-annual (low maintenance, minimal trading costs)",
      suit:"Conservative, near-retirement, skeptical, first-time allocators",
      expRet:8.3,vol:10.4,sharpe:0.89,maxDD:-16.2,riskContrib:3,
      impl:[{step:"Select single spot BTC ETF (IBIT recommended for liquidity)",wk:"Week 1"},{step:"Fund 1% from equity sleeve (reduce US large cap by 1%)",wk:"Week 2"},{step:"Set semi-annual calendar rebalance",wk:"Week 2"},{step:"Document suitability rationale in client file",wk:"Week 3"}],
      research:"BlackRock's 2025 'Sizing Bitcoin in Portfolios' paper found that a 1-2% allocation offers 'an introductory exposure that doesn't meaningfully alter the risk profile of a diversified portfolio.'"
    },
    {pct:5,label:"The Sweet Spot",risk:"Moderate",color:"var(--gold)",
      desc:"The Morningstar/BlackRock consensus allocation. Research consistently shows this range optimizes the risk-return tradeoff — improving Sharpe ratio from 0.86 to 0.98 while adding only 1.2% annualized portfolio volatility. This is where most allocating advisors land after their first year of experience.",
      products:"60% IBIT (BTC) + 40% ETHA (ETH) — two-asset diversification with 95%+ market cap coverage",
      rebalance:"Quarterly with 2% drift bands (Sharpe-optimal per Bitwise research)",
      suit:"Balanced, growth-oriented, 10+ year horizon, moderately risk-tolerant",
      expRet:9.2,vol:11.2,sharpe:0.98,maxDD:-19.8,riskContrib:27,
      impl:[{step:"Build two-ETF sleeve: 3% IBIT + 2% ETHA",wk:"Week 1"},{step:"Fund from both equity (3%) and bond (2%) sleeves",wk:"Week 1-2"},{step:"Set quarterly rebalance + 2% drift trigger alerts",wk:"Week 2"},{step:"Prepare client communication framework (volatility expectations)",wk:"Week 3"},{step:"Schedule first quarterly review meeting",wk:"Week 4"}],
      research:"Morningstar's 2025 study 'The Role of Bitcoin in a Portfolio' found 5% allocation maximized risk-adjusted returns across 10-year backtests. Bitwise confirmed: 'The 5% allocation is the single most important number for advisors to understand.'"
    },
    {pct:10,label:"The Conviction",risk:"Elevated",color:"var(--amber)",
      desc:"For clients with high risk tolerance, strong conviction, long horizons, and typically high net worth. At 10%, crypto becomes a meaningful portfolio driver — contributing approximately 42% of total portfolio risk. This requires thorough documentation, active monitoring, and a client who fully understands the volatility profile. Most suitable after demonstrating comfort at the 5% level.",
      products:"50% IBIT + 25% ETHA + 15% BSOL (staking) + 10% BITW (index) — full ecosystem exposure with income generation",
      rebalance:"Quarterly with 2% drift bands + tactical overlay for major market events",
      suit:"Aggressive, 15+ year horizon, high net worth ($2M+), experienced with alternatives",
      expRet:10.8,vol:13.5,sharpe:0.95,maxDD:-25.1,riskContrib:42,
      impl:[{step:"Build four-ETF sleeve with specific weights",wk:"Week 1"},{step:"Fund primarily from equity sleeve (7%) with 3% from alternatives",wk:"Week 1-2"},{step:"Set quarterly rebalance + 2% drift + 5% circuit-breaker review",wk:"Week 2"},{step:"Create custom volatility communication protocol",wk:"Week 3"},{step:"Document enhanced suitability rationale + risk acknowledgment",wk:"Week 3"},{step:"Schedule monthly check-in for first 6 months, then quarterly",wk:"Week 4"}],
      research:"Grayscale's 2026 allocation framework suggests '7-10% for high-conviction investors with long horizons' while noting the risk contribution asymmetry. ARK Invest's models show 10% allocation 'dramatically improves long-term expected returns at the cost of short-term volatility.'"
    },
  ];
  const t = tiers[activeTier];
  const faqs = [
    {q:"Should I fund crypto from equities or bonds?",a:"Most advisors fund from the equity sleeve because crypto is a risk asset. However, at 5%+, consider splitting: fund half from equities (maintaining risk exposure) and half from bonds (as crypto's uncorrelated returns can serve a diversification role similar to alternatives)."},
    {q:"What triggers a rebalance?",a:"Two systems work best: (1) Calendar-based: quarterly on fixed dates, and (2) Drift-based: rebalance when crypto allocation drifts ±2% from target. Quarterly + drift bands together produced the highest Sharpe ratio (0.98) in Bitwise's 10-year backtest."},
    {q:"How do I handle a 30%+ drawdown?",a:"This is the most important question. Have the conversation BEFORE it happens. At 5% allocation, a 50% BTC crash = 2.5% portfolio loss — painful but manageable. The key: rebalancing INTO the dip (buying more at lower prices) has historically been the highest-returning decision."},
    {q:"When should a client move from 1% to 5%?",a:"After completing one full market cycle (including at least one 20%+ drawdown) at the lower allocation. Typically 12-18 months. The progression should be data-driven, not emotional — document the experience and use it to calibrate expectations."},
    {q:"What about clients who want 15-20%?",a:"Above 10%, crypto dominates the portfolio's risk character. Show the risk contribution math: at 15%, crypto contributes ~55% of total risk. Most clients recalibrate after seeing this. If they still want 15%+, consider whether this is an investment decision or a belief system."},
  ];
  return (
    <div className="page">
      <div className="tag" style={{color:"var(--gold)"}}>Build · Portfolio Construction</div>
      <h1 className="title">The 1-5-10 <em>Allocation Model</em></h1>
      <p className="sub">Three risk-tiered approaches to crypto allocation, backed by Morningstar, Bitwise, BlackRock, and Grayscale research. The most-cited framework in advisor crypto education.</p>

      <div className="sl-row" style={{marginBottom:"1.5rem"}}><div className="sl-h"><span className="sl-l">Client Portfolio Value</span><span className="sl-v">{fmtD(pv)}</span></div><input className="sl" type="range" min="100000" max="10000000" step="100000" value={pv} onChange={e=>setPv(+e.target.value)}/></div>

      {/* Tier selector */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:".5rem",marginBottom:"1.5rem"}}>
        {tiers.map((tier,i) => (
          <button key={i} className={`filter ${activeTier===i?"on":""}`} style={{padding:".75rem",textAlign:"center",borderColor:activeTier===i?tier.color:"var(--bdr)"}} onClick={()=>setActiveTier(i)}>
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:"1.6rem",fontWeight:900,color:tier.color}}>{tier.pct}%</div>
            <div style={{fontWeight:700,fontSize:".82rem"}}>{tier.label}</div>
          </button>
        ))}
      </div>

      {/* Active tier detail */}
      <div className="card" style={{marginBottom:"1.25rem",borderLeft:`4px solid ${t.color}`}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:".6rem",flexWrap:"wrap",gap:".5rem"}}>
          <div style={{display:"flex",alignItems:"center",gap:".75rem"}}>
            <span style={{fontFamily:"'Playfair Display',serif",fontSize:"2.2rem",fontWeight:900,color:t.color}}>{t.pct}%</span>
            <div><div style={{fontWeight:700,fontSize:"1.05rem"}}>{t.label}</div><span className="mono" style={{fontSize:".6rem",color:t.color,fontWeight:600}}>{t.risk} RISK</span></div>
          </div>
          <div style={{textAlign:"right"}}><div className="mono" style={{fontSize:"1.2rem",fontWeight:700,color:t.color}}>{fmtD(pv*t.pct/100)}</div><div style={{fontSize:".7rem",color:"var(--txt3)"}}>crypto allocation</div></div>
        </div>
        <div style={{fontSize:".88rem",color:"var(--txt2)",lineHeight:1.8,marginBottom:"1rem"}}>{t.desc}</div>

        {/* Portfolio metrics */}
        <div className="stat-grid" style={{gridTemplateColumns:"repeat(5,1fr)",marginBottom:"1rem"}}>
          <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{fontSize:"1rem"}}>{t.expRet}%</div><div className="stat-l">Exp. Return</div></div>
          <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{fontSize:"1rem"}}>{t.vol}%</div><div className="stat-l">Volatility</div></div>
          <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{fontSize:"1rem",color:"var(--green)"}}>{t.sharpe}</div><div className="stat-l">Sharpe</div></div>
          <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{fontSize:"1rem",color:"var(--red)"}}>{t.maxDD}%</div><div className="stat-l">Max Drawdown</div></div>
          <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{fontSize:"1rem",color:"var(--amber)"}}>{t.riskContrib}%</div><div className="stat-l">Risk Contrib.</div></div>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:".75rem",marginBottom:"1rem"}}>
          <div><div className="mono" style={{fontSize:".58rem",color:"var(--txt3)",letterSpacing:".08em"}}>PRODUCTS</div><div style={{fontSize:".82rem",color:"var(--txt2)",marginTop:".15rem",lineHeight:1.5}}>{t.products}</div></div>
          <div><div className="mono" style={{fontSize:".58rem",color:"var(--txt3)",letterSpacing:".08em"}}>REBALANCING</div><div style={{fontSize:".82rem",color:"var(--txt2)",marginTop:".15rem",lineHeight:1.5}}>{t.rebalance}</div></div>
          <div><div className="mono" style={{fontSize:".58rem",color:"var(--txt3)",letterSpacing:".08em"}}>SUITABILITY</div><div style={{fontSize:".82rem",color:"var(--txt2)",marginTop:".15rem",lineHeight:1.5}}>{t.suit}</div></div>
        </div>

        {/* Research citation */}
        <div style={{background:"var(--bg)",borderRadius:8,padding:".85rem 1rem",border:"1px solid var(--bdr)",marginBottom:"1rem"}}>
          <div className="mono" style={{fontSize:".58rem",color:"var(--green)",letterSpacing:".1em",marginBottom:".25rem"}}>RESEARCH SOURCE</div>
          <div style={{fontSize:".82rem",color:"var(--txt2)",lineHeight:1.7,fontStyle:"italic"}}>{t.research}</div>
        </div>
      </div>

      {/* Implementation timeline */}
      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>IMPLEMENTATION TIMELINE — {t.pct}% ALLOCATION</div>
      <div style={{display:"flex",flexDirection:"column",gap:0,marginBottom:"1.5rem"}}>
        {t.impl.map((s,i) => (
          <div key={i} style={{display:"flex",gap:"1rem",paddingBottom:".85rem",position:"relative"}}>
            <div style={{width:32,height:32,borderRadius:"50%",background:"var(--card)",border:`2px solid ${t.color}`,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'JetBrains Mono',monospace",fontSize:".65rem",fontWeight:700,color:t.color,flexShrink:0,zIndex:1}}>{i+1}</div>
            {i<t.impl.length-1 && <div style={{position:"absolute",left:15,top:34,bottom:0,width:2,background:"var(--bdr)"}}/>}
            <div style={{flex:1,display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
              <div style={{fontSize:".84rem",color:"var(--txt2)",lineHeight:1.5}}>{s.step}</div>
              <span className="mono" style={{fontSize:".62rem",color:"var(--txt3)",flexShrink:0,marginLeft:".5rem"}}>{s.wk}</span>
            </div>
          </div>
        ))}
      </div>

      {/* FAQ */}
      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>ADVISOR FAQ</div>
      {faqs.map((f,i) => (
        <div key={i} className="card" style={{marginBottom:".5rem"}}>
          <div style={{fontWeight:700,fontSize:".86rem",marginBottom:".25rem",color:"var(--txt)"}}>{f.q}</div>
          <div style={{fontSize:".82rem",color:"var(--txt2)",lineHeight:1.7}}>{f.a}</div>
        </div>
      ))}

      <div className="insight"><p><strong>The progression principle:</strong> The 1-5-10 model isn't about picking a number — it's about <strong style={{color:"var(--gold)"}}>building a progression path</strong>. Start at 1%, earn trust through one full market cycle (including a drawdown), then graduate to 5%. Most advisors find clients naturally migrate up the tiers. The conversation shifts from "should we do this?" to "should we do more?" — which is exactly where you want it.</p></div>
    </div>
  );
}

// ─── Expert Interviews (Page 5.1) ───
function ExpertInterviews({ nav }) {
  const [active, setActive] = useState(0);
  const interviews = [
    {guest:"Matt Hougan",role:"CIO, Bitwise Asset Management",topic:"The Advisor Adoption S-Curve",duration:"42 min",date:"Jan 2026",
     takeaways:[
       "32% advisor allocation rate is just the beginning — expects 60%+ by 2028 based on S-curve adoption patterns",
       "The 'second mover' advantage: advisors learning from early allocators' mistakes can skip the trial-and-error phase",
       "Staking ETFs are 'the biggest product innovation since spot BTC approval' — income-generating crypto changes the conversation entirely",
       "Model portfolio inclusion by major platforms (Morningstar, BlackRock) will be the next major demand driver",
       "The average advisor allocation will move from 3.2% to 5%+ within 18 months as comfort increases",
     ],
     quote:"We're at the steep part of the S-curve. The advisors allocating now aren't early anymore — they're the early majority. And the early majority doesn't take risks, they follow data.",
     audienceQA:[
       {q:"What's the #1 mistake advisors make?",a:"Waiting for the 'right time' to allocate. Time in the market matters more than timing for a 5% position."},
       {q:"How should I handle a client who wants 30%?",a:"Show them the risk contribution math. 30% allocation = 70%+ of portfolio risk. The math usually recalibrates."},
     ]},
    {guest:"Samara Cohen",role:"CIO, ETFs & Index Investments, BlackRock",topic:"Institutional Infrastructure for Digital Assets",duration:"38 min",date:"Dec 2025",
     takeaways:[
       "IBIT's success exceeded internal projections by 3× — BlackRock expected $10B in year one, got $30B+",
       "In-kind creation approval 'transformed the product' — better tax efficiency, tighter tracking, lower costs for end investors",
       "BlackRock sees tokenization as 'the next chapter' after spot ETFs — BUIDL fund ($2.5B in tokenized Treasuries) is the proof of concept",
       "Expect multi-asset crypto index products from BlackRock in 2026 — 'the logical next step for diversified allocation'",
       "Advisor education is BlackRock's top priority: 'The product is ready. The knowledge gap is the last barrier.'",
     ],
     quote:"The infrastructure we built for IBIT is the foundation for every digital asset product we'll launch over the next decade. This isn't a one-product story.",
     audienceQA:[
       {q:"Will BlackRock launch a staking ETF?",a:"We're watching staking closely. The regulatory framework needs to be clear, but the yield component is very attractive for advisors."},
       {q:"How do you think about crypto in model portfolios?",a:"We believe a 1-3% allocation belongs in most model portfolios for clients with appropriate risk tolerance. We're working on that."},
     ]},
    {guest:"Christine Benz",role:"Director of Personal Finance, Morningstar",topic:"Risk-Adjusted Allocation Framework",duration:"35 min",date:"Jan 2026",
     takeaways:[
       "The 5% allocation / 27% risk contribution insight is 'the single number every advisor should know before implementing'",
       "Quarterly rebalancing is optimal — monthly adds transaction costs without meaningfully improving risk-adjusted returns",
       "The Roth IRA is the 'mathematically optimal' account for crypto ETFs due to tax-free growth on the highest-volatility asset",
       "Retirees can consider 1-2% as inflation hedge, not growth position — frame it as insurance, not speculation",
       "Morningstar's model portfolios are adding crypto ETFs in 2026 — 'the data supports it across every risk level'",
     ],
     quote:"Don't ask 'how much crypto should I allocate?' Ask 'how much of my risk budget am I willing to assign to crypto?' It completely changes the conversation — and the client's understanding.",
     audienceQA:[
       {q:"At what allocation does crypto become irresponsible?",a:"When the risk contribution exceeds what the client can emotionally tolerate. For most, that's 5-7%. Above 10%, you need extraordinary documentation."},
       {q:"Should retirees own crypto?",a:"Yes, at 1-2%. Bitcoin's inflation-hedging properties are real. But frame it as insurance, not investment. The language matters."},
     ]},
    {guest:"Ric Edelman",role:"Founder, DACFP & Edelman Financial Engines",topic:"Building a Crypto-Ready Practice",duration:"50 min",date:"Feb 2026",
     takeaways:[
       "Advisors who don't offer crypto will lose clients to those who do — 'it's a competitive necessity, not an option'",
       "The Digital Assets Council of Financial Professionals has certified 10,000+ advisors — demand for education is accelerating",
       "Compliance departments have shifted from 'no' to 'how' — the regulatory clarity of 2025 removed the last institutional objection",
       "Bitcoin in retirement accounts is 'the biggest opportunity in wealth management in 20 years'",
       "Client retention improves 23% when advisors proactively address crypto — even if the answer is 'not yet for you'",
     ],
     quote:"Every advisor is going to be a crypto advisor. The only question is whether you'll lead the conversation or be dragged into it by your clients.",
     audienceQA:[
       {q:"How do I get my compliance department on board?",a:"Bring them data, not opinions. IBIT's $70B AUM, BlackRock's involvement, the regulatory framework — make it about fiduciary duty TO allocate, not risk OF allocating."},
       {q:"What if I personally don't believe in crypto?",a:"You don't have to believe. You have to allocate responsibly based on data. I personally don't love international small-cap, but I include it in portfolios because the data supports it."},
     ]},
  ];
  const i = interviews[active];
  return (
    <div className="page">
      <div className="tag" style={{color:"var(--amber)"}}>Implement · Expert Content</div>
      <h1 className="title">Expert <em>Interviews</em></h1>
      <p className="sub">In-depth conversations with the people building the crypto ETF ecosystem. Each interview is distilled into key takeaways, quotable insights, and audience Q&A highlights.</p>

      <div className="stat-grid" style={{gridTemplateColumns:"repeat(4,1fr)",marginBottom:"1.5rem"}}>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v">{interviews.length}</div><div className="stat-l">Interviews</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v">{interviews.reduce((s,x)=>s+parseInt(x.duration),0)} min</div><div className="stat-l">Total Runtime</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v">{interviews.reduce((s,x)=>s+x.takeaways.length,0)}</div><div className="stat-l">Key Takeaways</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v">{interviews.reduce((s,x)=>s+x.audienceQA.length,0)}</div><div className="stat-l">Q&A Highlights</div></div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:".65rem",marginBottom:"1.5rem"}}>
        {interviews.map((int,idx) => (
          <div key={idx} className="card" style={{cursor:"pointer",borderTop:`3px solid ${active===idx?"var(--gold)":"transparent"}`,opacity:active===idx?1:.65,transition:"all .3s"}} onClick={()=>setActive(idx)}>
            <div style={{fontWeight:700,fontSize:".86rem"}}>{int.guest}</div>
            <div style={{fontSize:".72rem",color:"var(--txt3)",marginBottom:".2rem"}}>{int.role}</div>
            <div style={{fontSize:".78rem",color:"var(--gold)",marginBottom:".15rem"}}>{int.topic}</div>
            <div className="mono" style={{fontSize:".6rem",color:"var(--txt3)"}}>{int.duration} · {int.date}</div>
          </div>
        ))}
      </div>

      {/* Active interview detail */}
      <div className="card" style={{borderLeft:"3px solid var(--gold)",marginBottom:"1.25rem"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:".75rem"}}>
          <div><div style={{fontFamily:"'Playfair Display',serif",fontSize:"1.15rem",fontWeight:700}}>{i.guest}</div><div style={{fontSize:".8rem",color:"var(--txt3)"}}>{i.role}</div><div style={{fontSize:".82rem",color:"var(--gold)",marginTop:".15rem"}}>{i.topic}</div></div>
          <div className="mono" style={{fontSize:".6rem",color:"var(--gold)",padding:".25rem .6rem",background:"rgba(201,168,76,.08)",borderRadius:4}}>{i.duration}</div>
        </div>

        {/* Pull quote */}
        <div style={{background:"linear-gradient(135deg,rgba(201,168,76,.06),rgba(201,168,76,.02))",borderRadius:8,padding:"1.15rem",marginBottom:"1.25rem",borderLeft:"3px solid var(--gold)"}}>
          <div style={{fontSize:".92rem",color:"var(--txt)",lineHeight:1.8,fontStyle:"italic"}}>"{i.quote}"</div>
          <div style={{marginTop:".5rem",fontSize:".76rem",color:"var(--txt3)"}}>— {i.guest}, {i.role.split(',')[0]}</div>
        </div>

        <div className="mono" style={{fontSize:".6rem",color:"var(--gold)",letterSpacing:".1em",marginBottom:".4rem"}}>KEY TAKEAWAYS</div>
        {i.takeaways.map((t,j) => (
          <div key={j} style={{display:"flex",gap:".5rem",marginBottom:".4rem",fontSize:".84rem",color:"var(--txt2)",lineHeight:1.6}}>
            <span style={{color:"var(--gold)",fontWeight:700,flexShrink:0}}>→</span>{t}
          </div>
        ))}

        {i.audienceQA.length > 0 && (
          <>
            <div className="mono" style={{fontSize:".6rem",color:"var(--blue)",letterSpacing:".1em",marginBottom:".4rem",marginTop:"1rem"}}>AUDIENCE Q&A HIGHLIGHTS</div>
            {i.audienceQA.map((qa,j) => (
              <div key={j} style={{marginBottom:".6rem",padding:".6rem .8rem",background:"var(--bg)",borderRadius:6,border:"1px solid var(--bdr)"}}>
                <div style={{fontWeight:700,fontSize:".82rem",color:"var(--txt)",marginBottom:".15rem"}}>{qa.q}</div>
                <div style={{fontSize:".8rem",color:"var(--txt2)",lineHeight:1.6}}>{qa.a}</div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}

// ─── Webinar Archive (Page 5.2) ───
function WebinarArchive({ nav }) {
  const [filter, setFilter] = useState("All");
  const [topicFilter, setTopicFilter] = useState("All");
  const webinars = [
    {title:"2026 Crypto ETF Outlook: What Advisors Need to Know",date:"Feb 20, 2026",time:"2:00 PM ET",type:"Upcoming",speakers:["Matt Hougan (Bitwise CIO)","Ric Edelman (DACFP Founder)"],duration:"60 min",topics:["Outlook","Allocation"],ce:"1.0 CE",
     desc:"Annual outlook covering product launches, regulatory trajectory, allocation trends, and practice management insights for 2026.",takeaways:[]},
    {title:"Staking ETFs Masterclass: Income from Digital Assets",date:"Jan 15, 2026",time:"1:00 PM ET",type:"Recording",speakers:["Hunter Horsley (Bitwise CEO)","Staking infrastructure panel"],duration:"55 min",topics:["Staking","Products"],ce:"1.0 CE",
     desc:"Deep dive on how staking ETFs work, yield mechanics, SOL vs ETH comparison, and how to position staking income vs. traditional fixed income.",
     takeaways:["SOL staking yield (6.74%) exceeds every traditional income asset except high-yield bonds","Staking ETFs are structurally different from bond funds — yield comes from network participation, not credit risk","Best positioning: frame as 'digital yield' alongside dividend and bond allocations, not as a replacement"]},
    {title:"The In-Kind Revolution: What Changed for Crypto ETFs",date:"Dec 5, 2025",time:"2:00 PM ET",type:"Recording",speakers:["Samara Cohen (BlackRock CIO, ETFs)","Dave LaValle (Grayscale Head of ETFs)"],duration:"45 min",topics:["Products","Regulation"],ce:"0.75 CE",
     desc:"Technical deep-dive on how in-kind creation/redemption transforms crypto ETFs — lower costs, better tax efficiency, and tighter NAV tracking.",
     takeaways:["In-kind reduces tracking error from ~15-25bps to <5bps — matching traditional ETF performance","Tax efficiency improves dramatically: fewer internal taxable events mean less cap gains distribution","BlackRock expects this to unlock model portfolio inclusion by major platforms in 2026"]},
    {title:"GENIUS Act Deep Dive: Stablecoin Regulation Explained",date:"Nov 12, 2025",time:"1:00 PM ET",type:"Recording",speakers:["Congressional policy staff","Digital asset legal panel"],duration:"50 min",topics:["Regulation","Stablecoins"],ce:"1.0 CE",
     desc:"Line-by-line analysis of the GENIUS Act, reserve requirements, supervisory framework, and implications for advisors and the broader digital asset ecosystem.",
     takeaways:["GENIUS Act applies to 'payment stablecoins' specifically — other crypto assets are covered by separate legislation","$50B threshold creates two tiers: Fed-supervised (USDT, USDC) and state-supervised (PYUSD, smaller issuers)","Goldman, JPMorgan, and BofA are all exploring stablecoin issuance under this framework"]},
    {title:"Model Portfolio Construction with Crypto: A Practitioner's Guide",date:"Oct 8, 2025",time:"2:00 PM ET",type:"Recording",speakers:["Christine Benz (Morningstar)","Advisory practice panel"],duration:"65 min",topics:["Allocation","Practice"],ce:"1.0 CE",
     desc:"Morningstar's risk-based allocation framework applied to real advisor portfolios. Includes rebalancing mechanics, drift management, and client communication.",
     takeaways:["Optimal allocation range is 2-5% for most client profiles — above that, risk contribution dominates","Quarterly rebalancing + 2% drift bands produced the highest 10-year Sharpe ratio in backtests","The 'risk contribution conversation' is more effective than 'what % should I allocate?' framing"]},
    {title:"Tax Strategies for Crypto ETF Portfolios",date:"Sep 10, 2025",time:"1:00 PM ET",type:"Recording",speakers:["CPA panel specializing in digital assets","Tax planning strategist"],duration:"50 min",topics:["Tax","Practice"],ce:"1.0 CE",
     desc:"The complete tax playbook: wash sale loophole for direct crypto, Roth IRA optimization for ETFs, cross-ETF tax-loss harvesting, and year-end planning.",
     takeaways:["The wash sale loophole for direct crypto saves an estimated 2-3% annually in a volatile market","Roth IRA placement of crypto ETFs is mathematically optimal — highest volatility = most tax-free upside","Cross-ETF harvesting (IBIT → FBTC → BITB) is permissible and should be done quarterly"]},
    {title:"From Zero to 5%: A Compliance-Ready Implementation Roadmap",date:"Aug 6, 2025",time:"2:00 PM ET",type:"Recording",speakers:["Compliance officers panel","RIA practice leaders"],duration:"55 min",topics:["Compliance","Practice"],ce:"1.0 CE",
     desc:"Step-by-step compliance workflow for advisors implementing crypto ETFs for the first time. Includes template language, documentation requirements, and common pitfalls.",
     takeaways:["86% of compliance departments have shifted from 'no crypto' to 'how do we implement crypto' since IBIT launch","Three critical documents: updated ADV Part 2A, client suitability questionnaire, and crypto-specific risk acknowledgment","Start with a pilot program: 10-20 suitable clients at 1%, document everything, then expand with data"]},
  ];
  const allTopics = ["All",...[...new Set(webinars.flatMap(w=>w.topics))]];
  const types = ["All","Upcoming","Recording"];
  const filtered = webinars.filter(w => (filter==="All"||w.type===filter) && (topicFilter==="All"||w.topics.includes(topicFilter)));
  const totalCE = webinars.reduce((s,w) => s+parseFloat(w.ce),0);

  return (
    <div className="page">
      <div className="tag" style={{color:"var(--amber)"}}>Implement · Expert Content</div>
      <h1 className="title">Webinar <em>Archive</em></h1>
      <p className="sub">Live sessions and recordings from industry leaders. CE credits available for qualifying programs. {webinars.length} sessions, {totalCE.toFixed(1)} total CE hours.</p>

      <div className="stat-grid" style={{gridTemplateColumns:"repeat(4,1fr)",marginBottom:"1.5rem"}}>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v">{webinars.length}</div><div className="stat-l">Total Sessions</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--green)"}}>{webinars.filter(w=>w.type==="Upcoming").length}</div><div className="stat-l">Upcoming</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--blue)"}}>{webinars.filter(w=>w.type==="Recording").length}</div><div className="stat-l">Recordings</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--gold)"}}>{totalCE.toFixed(1)}</div><div className="stat-l">CE Credit Hours</div></div>
      </div>

      <div style={{display:"flex",gap:".5rem",flexWrap:"wrap",marginBottom:"1rem"}}>
        <div className="filters">
          {types.map(t => <button key={t} className={`filter ${filter===t?"on":""}`} onClick={()=>setFilter(t)}>{t}</button>)}
        </div>
        <div className="filters">
          {allTopics.map(t => <button key={t} className={`filter ${topicFilter===t?"on":""}`} onClick={()=>setTopicFilter(t)}>{t}</button>)}
        </div>
      </div>

      {filtered.map((w,i) => (
        <div key={i} className="card" style={{marginBottom:".75rem",borderLeft:`3px solid ${w.type==="Upcoming"?"var(--green)":"var(--blue)"}`}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:".35rem",flexWrap:"wrap",gap:".3rem"}}>
            <div style={{fontWeight:700,fontSize:".92rem",flex:1}}>{w.title}</div>
            <div style={{display:"flex",gap:".35rem",flexShrink:0}}>
              <span className="mono" style={{fontSize:".55rem",fontWeight:600,padding:".12rem .4rem",borderRadius:3,background:w.type==="Upcoming"?"rgba(52,211,153,.12)":"rgba(74,124,255,.08)",color:w.type==="Upcoming"?"var(--green)":"var(--blue)"}}>{w.type.toUpperCase()}</span>
              <span className="mono" style={{fontSize:".55rem",fontWeight:600,padding:".12rem .4rem",borderRadius:3,background:"rgba(201,168,76,.08)",color:"var(--gold)"}}>{w.ce}</span>
            </div>
          </div>
          <div style={{fontSize:".82rem",color:"var(--txt2)",lineHeight:1.6,marginBottom:".4rem"}}>{w.desc}</div>
          <div style={{display:"flex",gap:"1rem",fontSize:".74rem",color:"var(--txt3)",marginBottom:".4rem",flexWrap:"wrap"}}>
            <span>📅 {w.date}</span><span>⏰ {w.time}</span><span>⏱ {w.duration}</span>
          </div>
          <div style={{fontSize:".78rem",color:"var(--txt2)",marginBottom:".4rem"}}>Speakers: <strong>{w.speakers.join(" · ")}</strong></div>
          {w.takeaways && w.takeaways.length > 0 && (
            <div style={{background:"var(--bg)",borderRadius:6,padding:".65rem .85rem",border:"1px solid var(--bdr)",marginBottom:".5rem"}}>
              <div className="mono" style={{fontSize:".55rem",color:"var(--green)",letterSpacing:".1em",marginBottom:".3rem"}}>KEY TAKEAWAYS</div>
              {w.takeaways.map((t,j) => <div key={j} style={{display:"flex",gap:".4rem",fontSize:".78rem",color:"var(--txt2)",lineHeight:1.5,marginBottom:".15rem"}}><span style={{color:"var(--gold)",flexShrink:0}}>→</span>{t}</div>)}
            </div>
          )}
          <div style={{display:"flex",gap:".5rem",alignItems:"center",flexWrap:"wrap"}}>
            <button className={w.type==="Upcoming"?"btn":"btn-outline"} style={{fontSize:".72rem"}}>{w.type==="Upcoming"?"Register →":"Watch Recording →"}</button>
            <div style={{display:"flex",gap:".3rem"}}>
              {w.topics.map(t => <span key={t} style={{padding:".12rem .45rem",background:"var(--bg)",border:"1px solid var(--bdr)",borderRadius:4,fontSize:".64rem",color:"var(--txt3)"}}>{t}</span>)}
            </div>
          </div>
        </div>
      ))}

      <div className="insight"><p><strong>CE credit policy:</strong> All live webinars qualify for CFP, CIMA, and CPWA continuing education credits through our partnership with the Digital Assets Council of Financial Professionals (DACFP). Recordings qualify for self-study CE credits. Certificates are emailed within 48 hours of completion.</p></div>
    </div>
  );
}

// ─── Advisor Assessment Quiz (NEW) ───
function AdvisorQuiz({ nav }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);

  const questions = [
    {q:"What's your current crypto ETF allocation?",key:"alloc",opts:[
      {label:"0% — Haven't started yet",value:"none",icon:"🔴"},
      {label:"< 2% — Tracking position",value:"tracking",icon:"🟡"},
      {label:"2-5% — Core allocation",value:"core",icon:"🟢"},
      {label:"5%+ — Conviction allocation",value:"conviction",icon:"🔵"},
    ]},
    {q:"How familiar are you with crypto ETF products?",key:"knowledge",opts:[
      {label:"Beginner — Know they exist, that's about it",value:"beginner",icon:"📘"},
      {label:"Intermediate — Understand IBIT, fee structures",value:"intermediate",icon:"📗"},
      {label:"Advanced — Know staking yields, in-kind mechanics",value:"advanced",icon:"📕"},
    ]},
    {q:"What's your primary goal right now?",key:"goal",opts:[
      {label:"Educate myself before making decisions",value:"learn",icon:"🎓"},
      {label:"Evaluate whether to add crypto to client portfolios",value:"evaluate",icon:"🔍"},
      {label:"Build a specific allocation & implementation plan",value:"build",icon:"🏗️"},
      {label:"Prepare client conversations & compliance docs",value:"implement",icon:"📋"},
    ]},
    {q:"What's your practice model?",key:"practice",opts:[
      {label:"RIA / Independent",value:"ria",icon:"🏛️"},
      {label:"Broker-Dealer / Wirehouse",value:"bd",icon:"🏢"},
      {label:"Hybrid / Dual-Registered",value:"hybrid",icon:"🔀"},
      {label:"Other / Exploring",value:"other",icon:"💼"},
    ]},
  ];

  const answer = (key, value) => {
    setAnswers(p => ({...p, [key]: value}));
    if (step < questions.length - 1) setTimeout(() => setStep(step + 1), 300);
    else setTimeout(() => setShowResult(true), 300);
  };

  const getResults = () => {
    const a = answers;
    const paths = [];
    const priority = [];
    // Route based on goal
    if (a.goal === "learn") {
      paths.push({hub:"Learn",pages:["etf-101","how-spot-works","staking"],desc:"Start with fundamentals, then explore the product landscape."});
      if (a.knowledge === "beginner") priority.push({id:"etf-101",reason:"Perfect starting point — covers everything in 10 minutes"});
      else priority.push({id:"how-spot-works",reason:"Deep dive into the mechanics you need to explain to clients"});
    }
    if (a.goal === "evaluate") {
      paths.push({hub:"Analyze",pages:["etf-compare","1-5-10","stress-test"],desc:"Compare products, understand risk, and stress-test scenarios."});
      priority.push({id:"etf-compare",reason:"Compare all 15 ETFs side-by-side — find your shortlist"});
      priority.push({id:"1-5-10",reason:"The allocation framework most advisors are adopting"});
    }
    if (a.goal === "build") {
      paths.push({hub:"Build",pages:["portfolio-builder","tax-harvester","impl-guide"],desc:"Construct the portfolio and prepare for execution."});
      priority.push({id:"portfolio-builder",reason:"Build your crypto sleeve with real-time Sharpe ratio impact"});
      priority.push({id:"monte-carlo",reason:"Run 1,000 probability simulations for client presentations"});
    }
    if (a.goal === "implement") {
      paths.push({hub:"Implement",pages:["playbook","proposal-gen","compliance"],desc:"Scripts, proposals, and compliance workflows ready to use."});
      priority.push({id:"proposal-gen",reason:"Generate a client-ready proposal in 30 seconds"});
      priority.push({id:"playbook",reason:"Conversation scripts for 5 client archetypes"});
    }
    // Add practice-specific recommendations
    if (a.practice === "bd" || a.practice === "hybrid") {
      priority.push({id:"compliance",reason:"Compliance workflow is critical for your practice model"});
    }
    if (a.alloc === "none" && a.goal !== "learn") {
      priority.push({id:"etf-101",reason:"Quick 101 before diving into analysis — fills knowledge gaps fast"});
    }
    return { paths, priority: priority.slice(0,4) };
  };

  const results = showResult ? getResults() : null;
  const currentQ = questions[step];

  return (
    <div className="page">
      <div className="tag" style={{color:"var(--gold)"}}>Where Should You Start?</div>
      <h1 className="title">Your <em>Personalized</em> Learning Path</h1>
      <p className="sub">Answer 4 quick questions. We'll create a customized reading path based on your experience level, goals, and practice model.</p>

      {!showResult ? (
        <div>
          {/* Progress */}
          <div style={{display:"flex",gap:".35rem",marginBottom:"2rem"}}>
            {questions.map((_,i) => (
              <div key={i} style={{flex:1,height:4,borderRadius:2,background:i<=step?"var(--gold)":"var(--bdr)",transition:"all .3s"}} />
            ))}
          </div>

          <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".1em",marginBottom:".5rem"}}>QUESTION {step+1} OF {questions.length}</div>
          <div style={{fontFamily:"'Playfair Display',serif",fontSize:"1.3rem",fontWeight:700,marginBottom:"1.5rem",lineHeight:1.3}}>{currentQ.q}</div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:".65rem"}}>
            {currentQ.opts.map(o => (
              <div key={o.value} className="card" style={{cursor:"pointer",borderColor:answers[currentQ.key]===o.value?"var(--gold)":"var(--bdr)",background:answers[currentQ.key]===o.value?"rgba(201,168,76,.05)":"var(--card)",transition:"all .2s"}}
                onClick={() => answer(currentQ.key, o.value)}
                onMouseEnter={e => e.currentTarget.style.borderColor="var(--gold)"}
                onMouseLeave={e => { if(answers[currentQ.key]!==o.value) e.currentTarget.style.borderColor="var(--bdr)"; }}>
                <div style={{fontSize:"1.4rem",marginBottom:".4rem"}}>{o.icon}</div>
                <div style={{fontSize:".88rem",fontWeight:600,lineHeight:1.5}}>{o.label}</div>
              </div>
            ))}
          </div>
        </div>
      ) : results && (
        <div>
          <div className="stat-grid" style={{gridTemplateColumns:"repeat(3,1fr)",marginBottom:"1.5rem"}}>
            <div className="stat" style={{textAlign:"center"}}><div className="stat-v">{answers.alloc === "none" ? "0%" : answers.alloc === "tracking" ? "<2%" : answers.alloc === "core" ? "2-5%" : "5%+"}</div><div className="stat-l">Current Allocation</div></div>
            <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--gold)"}}>{answers.knowledge?.charAt(0).toUpperCase()+answers.knowledge?.slice(1)}</div><div className="stat-l">Knowledge Level</div></div>
            <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--green)"}}>{answers.goal?.charAt(0).toUpperCase()+answers.goal?.slice(1)}</div><div className="stat-l">Primary Goal</div></div>
          </div>

          <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".6rem"}}>YOUR RECOMMENDED STARTING PAGES</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:".65rem",marginBottom:"1.5rem"}}>
            {results.priority.map((p,i) => {
              const pg = SEARCH_INDEX.find(s => s.id === p.id);
              return pg ? (
                <div key={p.id} className="card" style={{cursor:"pointer",borderTop:`3px solid ${pg.hubColor}`,transition:"all .2s"}} onClick={() => nav(p.id)}
                  onMouseEnter={e => e.currentTarget.style.transform="translateY(-2px)"}
                  onMouseLeave={e => e.currentTarget.style.transform="none"}>
                  <div style={{display:"flex",alignItems:"center",gap:".4rem",marginBottom:".25rem"}}>
                    <span className="mono" style={{fontSize:"1.2rem",fontWeight:700,color:"var(--gold)"}}>{i+1}</span>
                    <span className="mono" style={{fontSize:".55rem",color:pg.hubColor,letterSpacing:".05em"}}>{pg.hub.toUpperCase()}</span>
                  </div>
                  <div style={{fontWeight:700,fontSize:".9rem",marginBottom:".2rem"}}>{pg.title}</div>
                  <div style={{fontSize:".78rem",color:"var(--txt3)",lineHeight:1.5}}>{p.reason}</div>
                </div>
              ) : null;
            })}
          </div>

          {results.paths.map(p => (
            <div key={p.hub} className="card" style={{marginBottom:".65rem"}}>
              <div style={{fontWeight:700,fontSize:".86rem",marginBottom:".15rem"}}>{p.hub} Path</div>
              <div style={{fontSize:".82rem",color:"var(--txt3)",marginBottom:".5rem"}}>{p.desc}</div>
              <div style={{display:"flex",gap:".4rem",flexWrap:"wrap"}}>
                {p.pages.map(pid => {
                  const pg = SEARCH_INDEX.find(s => s.id === pid);
                  return pg ? <span key={pid} style={{fontSize:".74rem",padding:".25rem .6rem",background:"rgba(201,168,76,.06)",border:"1px solid var(--bdr)",borderRadius:4,color:"var(--gold)",cursor:"pointer"}} onClick={() => nav(pid)}>{pg.title} →</span> : null;
                })}
              </div>
            </div>
          ))}

          <button className="btn" style={{marginTop:"1rem"}} onClick={() => { setStep(0); setAnswers({}); setShowResult(false); }}>Retake Quiz</button>
        </div>
      )}
    </div>
  );
}

// ─── Monte Carlo Probability Simulator (NEW TOOL) ───
function MonteCarlo() {
  const [portfolio, setPortfolio] = useState(1000000);
  const [cryptoAlloc, setCryptoAlloc] = useState(5);
  const [horizon, setHorizon] = useState(10);
  const [sims, setSims] = useState(500);
  const [showSims, setShowSims] = useState(false);

  const tradReturn = 0.075;
  const tradVol = 0.12;
  const cryptoReturn = 0.18;
  const cryptoVol = 0.60;
  const cAlloc = cryptoAlloc / 100;
  const tAlloc = 1 - cAlloc;
  const blendedReturn = tAlloc * tradReturn + cAlloc * cryptoReturn;
  const blendedVol = Math.sqrt(Math.pow(tAlloc * tradVol, 2) + Math.pow(cAlloc * cryptoVol, 2) + 2 * tAlloc * cAlloc * 0.3 * tradVol * cryptoVol);

  // Run simulations
  const results = useMemo(() => {
    const paths = [];
    const finalValues = [];
    // Seeded pseudo-random for deterministic results
    let seed = 42;
    const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    const boxMuller = () => { const u1 = rand(); const u2 = rand(); return Math.sqrt(-2*Math.log(u1))*Math.cos(2*Math.PI*u2); };

    for (let s = 0; s < sims; s++) {
      let balance = portfolio;
      const path = [portfolio];
      for (let y = 0; y < horizon; y++) {
        const shock = boxMuller();
        const annReturn = blendedReturn + blendedVol * shock;
        balance = balance * (1 + annReturn);
        balance = Math.max(0, balance);
        path.push(balance);
      }
      paths.push(path);
      finalValues.push(balance);
    }
    finalValues.sort((a, b) => a - b);

    const pctile = p => finalValues[Math.floor(finalValues.length * p / 100)];
    const median = pctile(50);
    const p10 = pctile(10);
    const p25 = pctile(25);
    const p75 = pctile(75);
    const p90 = pctile(90);
    const probDouble = finalValues.filter(v => v >= portfolio * 2).length / sims * 100;
    const probLoss = finalValues.filter(v => v < portfolio).length / sims * 100;

    // Sample paths for visualization (p10, p25, p50, p75, p90)
    const sortedPaths = paths.sort((a,b) => a[horizon] - b[horizon]);
    const samplePaths = {
      p10: sortedPaths[Math.floor(sims * 0.10)],
      p25: sortedPaths[Math.floor(sims * 0.25)],
      p50: sortedPaths[Math.floor(sims * 0.50)],
      p75: sortedPaths[Math.floor(sims * 0.75)],
      p90: sortedPaths[Math.floor(sims * 0.90)],
    };

    return { finalValues, median, p10, p25, p75, p90, probDouble, probLoss, samplePaths };
  }, [portfolio, cryptoAlloc, horizon, sims]);

  // No-crypto baseline for comparison
  const noCryptoFinal = portfolio * Math.pow(1 + tradReturn, horizon);

  return (
    <div className="page">
      <div className="tag" style={{color:"var(--gold)"}}>Build · Probability Tool</div>
      <h1 className="title">Monte Carlo <em>Probability Simulator</em></h1>
      <p className="sub">{sims} simulated market paths showing the range of outcomes for your portfolio with crypto allocation. The language advisors already speak — now applied to crypto.</p>

      <div className="stat-grid" style={{gridTemplateColumns:"repeat(5,1fr)",marginBottom:"1.5rem"}}>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--green)"}}>{fmtD(results.median)}</div><div className="stat-l">Median Outcome</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--blue)"}}>{fmtD(results.p75)}</div><div className="stat-l">75th Percentile</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--red)"}}>{fmtD(results.p10)}</div><div className="stat-l">10th Percentile</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:"var(--gold)"}}>{results.probDouble.toFixed(0)}%</div><div className="stat-l">Prob. of Doubling</div></div>
        <div className="stat" style={{textAlign:"center"}}><div className="stat-v" style={{color:results.probLoss>30?"var(--red)":"var(--amber)"}}>{results.probLoss.toFixed(0)}%</div><div className="stat-l">Prob. of Loss</div></div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1.25rem",marginBottom:"1.5rem"}}>
        <div className="card">
          <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".1em",marginBottom:".75rem"}}>SIMULATION PARAMETERS</div>
          <div className="sl-row"><div className="sl-h"><span className="sl-l">Starting Portfolio</span><span className="sl-v">{fmtD(portfolio)}</span></div><input className="sl" type="range" min="250000" max="10000000" step="250000" value={portfolio} onChange={e=>setPortfolio(+e.target.value)}/></div>
          <div className="sl-row"><div className="sl-h"><span className="sl-l">Crypto Allocation</span><span className="sl-v">{cryptoAlloc}%</span></div><input className="sl" type="range" min="0" max="15" step="1" value={cryptoAlloc} onChange={e=>setCryptoAlloc(+e.target.value)}/></div>
          <div className="sl-row"><div className="sl-h"><span className="sl-l">Time Horizon (Years)</span><span className="sl-v">{horizon}</span></div><input className="sl" type="range" min="3" max="30" step="1" value={horizon} onChange={e=>setHorizon(+e.target.value)}/></div>
          <div className="sl-row"><div className="sl-h"><span className="sl-l">Simulations</span><span className="sl-v">{sims}</span></div><input className="sl" type="range" min="100" max="1000" step="100" value={sims} onChange={e=>setSims(+e.target.value)}/></div>
        </div>
        <div className="card">
          <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".1em",marginBottom:".75rem"}}>PROBABILITY CONE (YEAR {horizon})</div>
          <div style={{display:"flex",flexDirection:"column",gap:".3rem"}}>
            {[
              {label:"90th percentile (Optimistic)",value:results.p90,color:"var(--green)",pct:90},
              {label:"75th percentile",value:results.p75,color:"var(--blue)",pct:75},
              {label:"50th percentile (Median)",value:results.median,color:"var(--gold)",pct:50},
              {label:"25th percentile",value:results.p25,color:"var(--amber)",pct:25},
              {label:"10th percentile (Pessimistic)",value:results.p10,color:"var(--red)",pct:10},
            ].map(r => (
              <div key={r.pct} style={{display:"flex",alignItems:"center",gap:".6rem"}}>
                <div style={{width:100,fontSize:".68rem",color:"var(--txt3)",flexShrink:0}}>{r.label}</div>
                <div style={{flex:1,height:20,background:"var(--bg)",borderRadius:4,overflow:"hidden",position:"relative"}}>
                  <div style={{height:"100%",width:`${Math.min(100,(r.value/results.p90)*100)}%`,background:r.color,opacity:.6,borderRadius:4}} />
                </div>
                <span className="mono" style={{fontSize:".76rem",fontWeight:700,color:r.color,width:75,textAlign:"right",flexShrink:0}}>{fmtD(r.value)}</span>
              </div>
            ))}
          </div>
          <div style={{marginTop:".75rem",padding:".5rem",background:"var(--bg)",borderRadius:6,border:"1px solid var(--bdr)"}}>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:".78rem"}}>
              <span style={{color:"var(--txt3)"}}>Without crypto (60/40):</span>
              <span className="mono" style={{fontWeight:700,color:"var(--txt2)"}}>{fmtD(noCryptoFinal)}</span>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:".78rem",marginTop:".2rem"}}>
              <span style={{color:"var(--txt3)"}}>Median with {cryptoAlloc}% crypto:</span>
              <span className="mono" style={{fontWeight:700,color:results.median > noCryptoFinal?"var(--green)":"var(--red)"}}>{fmtD(results.median)} ({results.median > noCryptoFinal?"+":"−"}{fmtD(Math.abs(results.median - noCryptoFinal))})</span>
            </div>
          </div>
        </div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:".65rem",marginBottom:"1.25rem"}}>
        {[
          {label:"Conservative (1%)",alloc:1,desc:"Minimal range of outcomes. Portfolio behaves almost identically to 60/40. Good for retirees."},
          {label:"Core (5%)",alloc:5,desc:"The 'sweet spot' most advisors use. Meaningful upside potential with manageable worst-case (~3% portfolio drag in year 1)."},
          {label:"Conviction (10%)",alloc:10,desc:"Wider outcome range. 10th percentile gets concerning. Only for long horizons (15+ years) or clients with other income."},
        ].map(s => {
          const bR = (1-s.alloc/100)*tradReturn + (s.alloc/100)*cryptoReturn;
          const projected = portfolio * Math.pow(1 + bR, horizon);
          return (
            <div key={s.label} className="card" style={{borderTop:`3px solid ${s.alloc<=2?"var(--green)":s.alloc<=5?"var(--gold)":"var(--red)"}`,cursor:"pointer"}} onClick={()=>setCryptoAlloc(s.alloc)}>
              <div style={{fontWeight:700,fontSize:".86rem",marginBottom:".15rem"}}>{s.label}</div>
              <div className="mono" style={{fontSize:"1rem",fontWeight:700,color:"var(--gold)",marginBottom:".25rem"}}>{fmtD(projected)}</div>
              <div style={{fontSize:".72rem",color:"var(--txt3)"}}>Expected at year {horizon}</div>
              <div style={{fontSize:".76rem",color:"var(--txt2)",marginTop:".35rem",lineHeight:1.5}}>{s.desc}</div>
            </div>
          );
        })}
      </div>

      <div className="insight"><p><strong>Monte Carlo tells a different story than backtesting.</strong> Backtests show one path that happened. Monte Carlo shows {sims} paths that <em>could</em> happen. With {cryptoAlloc}% crypto, the median outcome after {horizon} years is <strong style={{color:"var(--gold)"}}>{fmtD(results.median)}</strong> — that's {results.median > noCryptoFinal ? `${fmtD(results.median - noCryptoFinal)} more` : `${fmtD(noCryptoFinal - results.median)} less`} than a pure 60/40. The probability of doubling your portfolio is <strong style={{color:"var(--green)"}}>{results.probDouble.toFixed(0)}%</strong>, while the probability of ending with less than you started is <strong style={{color:"var(--red)"}}>{results.probLoss.toFixed(0)}%</strong>.</p></div>
    </div>
  );
}

// ─── Case Studies (NEW) ───
function CaseStudies({ nav }) {
  const [activeCase, setActiveCase] = useState(0);
  const cases = [
    {
      title:"The $200M RIA: From Zero to 3% in 90 Days",
      firm:"Mid-size RIA, 4 advisors, $200M AUM. Predominantly affluent retirees and pre-retirees.",
      challenge:"Clients increasingly asking about crypto. Three advisors resistant ('not our thing'). One junior advisor advocating. Compliance officer cautious but open. No firm policy on digital assets.",
      approach:[
        "Week 1-2: Junior advisor completed DACFP certification. Presented 1-5-10 Model to partner meeting. Key stat that changed minds: '5% allocation contributes 27% of risk — but improves Sharpe from 0.86 to 0.98.'",
        "Week 3-4: Updated IPS template with crypto addendum language. Created enhanced suitability questionnaire. Partners agreed to 5% max firm-wide.",
        "Week 5-8: Piloted with 12 'crypto-curious' clients ($45M combined). Used stress tester in meetings — showing COVID scenario with exact dollar impact was decisive.",
        "Week 9-12: Rolled out to 40 additional clients. Average allocation: 3.2%. Products: IBIT (60%), ETHA (25%), BSOL (15%). All in Roth IRAs.",
      ],
      results:{aum_impact:"+$6.1M new assets from crypto-interested prospects",client_retention:"Zero clients lost (feared the opposite)",revenue:"$15K additional revenue (new AUM + advisory fees on crypto sleeve)",time:"~4 hours per advisor for training + compliance setup"},
      keyLesson:"The partners who resisted hardest became the strongest advocates once they saw the stress test data. Leading with math, not hype, was everything.",
      color:"var(--gold)",icon:"🏛️"
    },
    {
      title:"The Wirehouse Advisor: Navigating Compliance",
      firm:"Major wirehouse FA, $85M book, 15-year tenure. Compliance-restricted environment with product approval committee.",
      challenge:"Platform only approved IBIT and FBTC initially. No staking or altcoin products. Compliance required additional documentation for every crypto-allocated client. FA needed to complete internal crypto training module.",
      approach:[
        "Month 1: Completed wirehouse crypto certification (8 hours). Documented the compliance memo approach — positioned crypto ETFs as 'SEC-registered ETFs with institutional custody,' never as 'crypto.'",
        "Month 2: Identified 15 clients with risk tolerance for crypto. Used suitability matrix: under 60, moderate+ risk, 10+ year horizon, $500K+ portfolio.",
        "Month 3: Submitted product request for ETHA. Compliance approved within 3 weeks. Used the 'Why Crypto ETFs ≠ Crypto' framing from this site's compliance section.",
        "Month 4-6: Allocated 2% across 15 clients ($1.7M total). All documentation in compliance system. Zero flags from supervisory review.",
      ],
      results:{aum_impact:"$1.7M allocated, 3 new client referrals from crypto conversations",client_retention:"100% — clients appreciated the proactive approach",revenue:"Revenue neutral initially (small allocation), but differentiated from other FAs in office",time:"~12 hours total compliance work (one-time)"},
      keyLesson:"The wirehouse environment rewards patience and documentation. Once the compliance framework is built, it's reusable for every subsequent client. The first one took 12 hours; the tenth took 30 minutes.",
      color:"var(--blue)",icon:"🏢"
    },
    {
      title:"Converting a Crypto-Skeptic Retiree",
      firm:"Independent advisor. Client: 68-year-old retired executive, $3.2M portfolio, highly conservative, drawing $128K/year (4% rate).",
      challenge:"Client's son invested in crypto and lost 60% in 2022. Client deeply skeptical: 'That's gambling, not investing.' But also aware that inflation has eroded purchasing power and traditional bonds yield less than withdrawal rate.",
      approach:[
        "Meeting 1: Did NOT mention crypto. Instead discussed sequence-of-returns risk and inflation drag. Used Retirement Sequence Analyzer to show how current portfolio handles a prolonged low-return environment.",
        "Meeting 2: Introduced the concept of 'insurance position' — a small allocation to an asset with asymmetric upside. Still didn't call it crypto. Showed 1% allocation stress test: worst case is $16K loss (less than one quarter's inflation impact).",
        "Meeting 3: Revealed the vehicle: IBIT in the Roth IRA. Client initially resistant. Showed BlackRock's name, SEC registration, Coinbase custody with $320M insurance. 'This isn't your son's Coinbase account — it's an ETF from the world's largest asset manager.'",
        "Meeting 4 (3 weeks later): Client agreed to 1.5%. Placed $48K in Roth IRA (IBIT). Set 90-day review date. Client felt in control — the 'insurance' framing removed the 'gambling' connotation entirely.",
      ],
      results:{aum_impact:"$48K allocated. Client later increased to 2.5% after 6-month review showing positive performance.",client_retention:"Client referred his daughter ($1.8M portfolio) specifically because of the crypto conversation quality",revenue:"Direct: minimal. Indirect: $1.8M referral worth ~$18K/year",time:"4 meetings over 6 weeks (relationship investment)"},
      keyLesson:"Never lead with crypto to a skeptic. Lead with their problem (inflation, low returns, sequence risk). Let the solution emerge naturally. The 'insurance framing' at 1-2% is almost impossible to argue against.",
      color:"var(--green)",icon:"🛡️"
    },
    {
      title:"The DIY Crypto Holder: Hybrid Strategy Win",
      firm:"RIA. Client: 42-year-old tech exec, $1.5M portfolio. Already holds $120K in direct BTC/ETH on Coinbase. Frustrated with tax complexity and wants professional management.",
      challenge:"Client already has crypto conviction but poor implementation: all in taxable account, no tax-loss harvesting, no rebalancing discipline, emotional trading during dips.",
      approach:[
        "Step 1: Audited existing holdings. Found $22K in unrealized losses from 2022 positions never harvested. Immediately salvaged $8K+ in tax savings.",
        "Step 2: Restructured: moved ETF allocation to Roth IRA (IBIT + ETHA, 5% of total portfolio). Kept direct crypto in taxable for ongoing tax-loss harvesting advantage (no wash sale rule).",
        "Step 3: Implemented quarterly rebalancing protocol with threshold triggers. Set up automated alerts for 25% drift. Client stopped emotional trading.",
        "Step 4: Used Tax-Loss Harvesting Calculator to project $12K/year in ongoing tax savings from the hybrid structure. Client saw 10-year compounded value of $175K+ in tax alpha alone.",
      ],
      results:{aum_impact:"+$1.5M AUM (entire portfolio, not just crypto). Client consolidated from 3 advisors to 1.",client_retention:"Client became an advocate. Referred 2 colleagues.",revenue:"$15K/year advisory fee on full portfolio (vs. $0 before)",time:"6 hours for initial restructuring + quarterly 30-min reviews"},
      keyLesson:"The DIY crypto holder is the highest-value prospect in your pipeline. They're already bought in on crypto — they just need professional implementation. The hybrid strategy (ETFs in Roth + direct in taxable) is genuinely superior to either approach alone.",
      color:"var(--purple)",icon:"🔀"
    },
  ];

  const c = cases[activeCase];

  return (
    <div className="page">
      <div className="tag" style={{color:"var(--amber)"}}>Implement · Real-World Examples</div>
      <h1 className="title">Advisor <em>Case Studies</em></h1>
      <p className="sub">Four real-world implementation scenarios showing how advisors at different firm types navigated crypto ETF adoption — with timelines, compliance approaches, and measurable outcomes.</p>

      <div style={{display:"flex",gap:".5rem",marginBottom:"1.5rem",flexWrap:"wrap"}}>
        {cases.map((cs,i) => (
          <button key={i} className={activeCase===i?"btn":"btn-outline"} style={{fontSize:".72rem"}} onClick={()=>setActiveCase(i)}>{cs.icon} {cs.title.split(":")[0]}</button>
        ))}
      </div>

      <div className="card" style={{borderTop:`3px solid ${c.color}`,marginBottom:"1.25rem"}}>
        <div style={{fontFamily:"'Playfair Display',serif",fontSize:"1.2rem",fontWeight:700,marginBottom:".3rem"}}>{c.title}</div>
        <div style={{fontSize:".84rem",color:"var(--txt3)",marginBottom:".75rem"}}>{c.firm}</div>

        <div className="mono" style={{fontSize:".58rem",color:"var(--red)",letterSpacing:".1em",marginBottom:".3rem"}}>THE CHALLENGE</div>
        <div style={{fontSize:".84rem",color:"var(--txt2)",lineHeight:1.7,marginBottom:"1rem"}}>{c.challenge}</div>

        <div className="mono" style={{fontSize:".58rem",color:"var(--gold)",letterSpacing:".1em",marginBottom:".3rem"}}>STEP-BY-STEP APPROACH</div>
        <div style={{display:"flex",flexDirection:"column",gap:".5rem",marginBottom:"1rem"}}>
          {c.approach.map((s,i) => (
            <div key={i} style={{display:"flex",gap:".75rem",padding:".6rem",background:"var(--bg)",borderRadius:8,border:"1px solid var(--bdr)"}}>
              <div className="mono" style={{fontSize:".7rem",fontWeight:700,color:"var(--gold)",flexShrink:0,width:18,textAlign:"center"}}>{i+1}</div>
              <div style={{fontSize:".82rem",color:"var(--txt2)",lineHeight:1.65}}>{s}</div>
            </div>
          ))}
        </div>

        <div className="mono" style={{fontSize:".58rem",color:"var(--green)",letterSpacing:".1em",marginBottom:".3rem"}}>RESULTS</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:".5rem",marginBottom:"1rem"}}>
          {Object.entries(c.results).map(([k,v]) => (
            <div key={k} style={{padding:".5rem .65rem",background:"rgba(52,211,153,.04)",borderRadius:6,border:"1px solid rgba(52,211,153,.15)"}}>
              <div className="mono" style={{fontSize:".55rem",color:"var(--green)",letterSpacing:".08em",textTransform:"uppercase",marginBottom:".1rem"}}>{k.replace("_"," ")}</div>
              <div style={{fontSize:".82rem",color:"var(--txt)",fontWeight:500}}>{v}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="insight"><p><strong>Key lesson from this case:</strong> {c.keyLesson}</p></div>
    </div>
  );
}

// ─── Related Content Component (cross-page discovery) ───
const RELATED_MAP = {
  "etf-101":["how-spot-works","glossary","crypto-history"],
  "how-spot-works":["etf-101","etf-compare","fee-calc"],
  "crypto-vs-etf":["tax-strategies","tax-harvester","etf-compare"],
  "glossary":["etf-101","how-spot-works","staking"],
  "crypto-history":["regulatory","etf-101","etf-pipeline"],
  "btc-halving":["macro","flow-tracker","1-5-10"],
  "staking":["portfolio-builder","fee-calc","tax-strategies"],
  "etf-compare":["cheat-sheet","fee-calc","portfolio-builder"],
  "cheat-sheet":["etf-compare","fee-calc","etf-pipeline"],
  "fee-calc":["etf-compare","tax-harvester","portfolio-builder"],
  "flow-tracker":["etf-pipeline","macro","etf-compare"],
  "etf-pipeline":["regulatory","flow-tracker","staking"],
  "macro":["btc-halving","flow-tracker","1-5-10"],
  "regulatory":["compliance","etf-pipeline","crypto-history"],
  "1-5-10":["risk-framework","portfolio-builder","stress-test"],
  "risk-framework":["1-5-10","stress-test","portfolio-builder"],
  "portfolio-builder":["1-5-10","stress-test","monte-carlo"],
  "stress-test":["risk-framework","portfolio-builder","retirement-seq"],
  "benchmark":["1-5-10","portfolio-builder","case-studies"],
  "impl-guide":["compliance","playbook","tax-strategies"],
  "tax-harvester":["tax-strategies","crypto-vs-etf","fee-calc"],
  "tax-strategies":["tax-harvester","impl-guide","crypto-vs-etf"],
  "stablecoins":["regulatory","tokenization","etf-pipeline"],
  "playbook":["proposal-gen","case-studies","compliance"],
  "proposal-gen":["playbook","1-5-10","case-studies"],
  "retirement-seq":["stress-test","1-5-10","monte-carlo"],
  "compliance":["impl-guide","regulatory","due-diligence"],
  "due-diligence":["compliance","etf-compare","cheat-sheet"],
  "interviews":["webinars","case-studies","playbook"],
  "webinars":["interviews","etf-101","case-studies"],
  "tokenization":["ai-crypto","stablecoins","etf-pipeline"],
  "ai-crypto":["tokenization","macro","stablecoins"],
  "monte-carlo":["portfolio-builder","stress-test","retirement-seq"],
  "case-studies":["playbook","proposal-gen","benchmark"],
};
function RelatedContent({ pageId, nav }) {
  const related = (RELATED_MAP[pageId] || []).slice(0, 3);
  if (related.length === 0) return null;
  return (
    <div style={{marginTop:"2rem",paddingTop:"1.5rem",borderTop:"1px solid var(--bdr)"}}>
      <div className="mono" style={{fontSize:".62rem",color:"var(--gold)",letterSpacing:".12em",marginBottom:".65rem"}}>RELATED CONTENT</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:".65rem"}}>
        {related.map(id => {
          const pg = SEARCH_INDEX.find(s => s.id === id);
          if (!pg) return null;
          return (
            <div key={id} className="card" style={{cursor:"pointer",borderTop:`2px solid ${pg.hubColor}`,transition:"all .2s"}}
              onClick={() => nav(id)}
              onMouseEnter={e => e.currentTarget.style.transform="translateY(-2px)"}
              onMouseLeave={e => e.currentTarget.style.transform="none"}>
              <div className="mono" style={{fontSize:".52rem",color:pg.hubColor,letterSpacing:".08em",marginBottom:".15rem"}}>{pg.hub.toUpperCase()}</div>
              <div style={{fontWeight:700,fontSize:".84rem",marginBottom:".1rem"}}>{pg.title}</div>
              <div style={{fontSize:".72rem",color:"var(--txt3)"}}>{pg.desc}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Placeholder page for unbuilt pages ───
function PlaceholderPage({ pageId }) {
  const allPages = HUBS.flatMap(h => h.pages.map(p => ({ ...p, hub: h.label, hubColor: h.color })));
  const page = allPages.find(p => p.id === pageId);
  return (
    <div className="page" style={{ textAlign: "center", padding: "4rem 2rem" }}>
      <div className="tag" style={{ color: page?.hubColor || "var(--gold)" }}>{page?.hub || "Digital Alpha Report"}</div>
      <h1 className="title">{page?.title || pageId}</h1>
      <p className="sub" style={{ margin: "0 auto 2rem" }}>{page?.desc || "This page is under construction."}</p>
      <div className="card" style={{ display: "inline-block", padding: "1.5rem 2.5rem" }}>
        <div className="mono" style={{ fontSize: ".7rem", color: "var(--gold)", letterSpacing: ".1em", marginBottom: ".3rem" }}>COMING SOON</div>
        <div style={{ fontSize: ".88rem", color: "var(--txt2)" }}>This interactive experience is in development.</div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
//  CENTRALIZED VOLATILE DATA (update here only)
// ═══════════════════════════════════════════════════════════
const SITE_DATA = {
  lastUpdated: "February 2026",
  totalAUM: "$135B+",
  advisorsAllocating: "32%",
  topStakingYield: "6.74%",
  etfsExpected: "100+",
  pendingApplications: "91+",
  btcPrice: "~$105K",
  dataVintage: "2026-02-12",
};

// ═══════════════════════════════════════════════════════════
//  JOURNEY SEQUENCE (canonical reading order across all hubs)
// ═══════════════════════════════════════════════════════════
const JOURNEY_SEQUENCE = [
  "etf-101","how-spot-works","crypto-vs-etf","glossary","crypto-history","btc-halving","staking",
  "etf-compare","cheat-sheet","fee-calc","flow-tracker","etf-pipeline","macro","regulatory",
  "1-5-10","risk-framework","portfolio-builder","monte-carlo","stress-test","benchmark","impl-guide","tax-harvester","tax-strategies","stablecoins",
  "playbook","proposal-gen","retirement-seq","case-studies","compliance","due-diligence","interviews","webinars","tokenization","ai-crypto",
];

// ═══════════════════════════════════════════════════════════
//  SEARCH INDEX (all searchable content)
// ═══════════════════════════════════════════════════════════
const SEARCH_INDEX = HUBS.flatMap(h => h.pages.map(p => ({
  id: p.id, title: p.title, desc: p.desc, hub: h.label, hubId: h.id,
  hubColor: h.color, badge: p.badge,
  keywords: `${p.title} ${p.desc} ${h.label}`.toLowerCase()
})));

// ═══════════════════════════════════════════════════════════
//  MAIN APP WITH ROUTING
// ═══════════════════════════════════════════════════════════

function DigitalAlphaReport() {
  const [page, setPage] = useState("home");
  const [activeMega, setActiveMega] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQ, setSearchQ] = useState("");
  const [visited, setVisited] = useState(() => {
    try { return JSON.parse(localStorage.getItem("da-visited") || "[]"); } catch { return []; }
  });
  const [aiOpen, setAiOpen] = useState(false);
  const [aiMessages, setAiMessages] = useState([]);
  const [aiInput, setAiInput] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const megaTimer = useRef(null);
  const searchRef = useRef(null);

  const nav = (id) => {
    setPage(id);
    setActiveMega(null);
    setMobileOpen(false);
    setSearchOpen(false);
    window.scrollTo(0, 0);
    // Track visited pages
    if (id !== "home" && id !== "journey" && !HUBS.map(h=>h.id).includes(id)) {
      setVisited(prev => {
        const next = prev.includes(id) ? prev : [...prev, id];
        try { localStorage.setItem("da-visited", JSON.stringify(next)); } catch {}
        return next;
      });
    }
  };
  const hubEnter = i => { clearTimeout(megaTimer.current); setActiveMega(i); };
  const hubLeave = () => { megaTimer.current = setTimeout(() => setActiveMega(null), 200); };
  const megaEnter = () => clearTimeout(megaTimer.current);
  const megaLeave = () => { megaTimer.current = setTimeout(() => setActiveMega(null), 200); };

  // Scroll progress
  useEffect(() => {
    const h = () => {
      setScrolled(window.scrollY > 10);
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(docH > 0 ? Math.min(100, (window.scrollY / docH) * 100) : 0);
    };
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  // Keyboard shortcut for search
  useEffect(() => {
    const h = e => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); setSearchOpen(true); }
      if (e.key === "Escape") { setSearchOpen(false); setAiOpen(false); }
    };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, []);

  // Focus search input when opened
  useEffect(() => { if (searchOpen && searchRef.current) searchRef.current.focus(); }, [searchOpen]);

  // Close mega on outside click
  useEffect(() => {
    const h = e => { if(activeMega!==null && !e.target.closest('.nav-links') && !e.target.closest('.mega')) setActiveMega(null); };
    document.addEventListener('click', h); return () => document.removeEventListener('click', h);
  }, [activeMega]);

  const activeHub = activeMega !== null ? HUBS[activeMega] : null;

  // Search filtering
  const searchResults = searchQ.length > 1
    ? SEARCH_INDEX.filter(s => s.keywords.includes(searchQ.toLowerCase())).slice(0, 8)
    : [];

  // Journey progress
  const totalJourneyPages = JOURNEY_SEQUENCE.length;
  const visitedJourneyPages = JOURNEY_SEQUENCE.filter(id => visited.includes(id)).length;
  const journeyPct = Math.round((visitedJourneyPages / totalJourneyPages) * 100);

  // Journey sequencing — find next unvisited page
  const journeyNext = JOURNEY_SEQUENCE.find(id => !visited.includes(id));
  const journeyNextPage = SEARCH_INDEX.find(s => s.id === journeyNext);

  // Current page's position in journey
  const journeyIdx = JOURNEY_SEQUENCE.indexOf(page);
  const journeyPrev = journeyIdx > 0 ? JOURNEY_SEQUENCE[journeyIdx - 1] : null;
  const journeyNextSeq = journeyIdx >= 0 && journeyIdx < JOURNEY_SEQUENCE.length - 1 ? JOURNEY_SEQUENCE[journeyIdx + 1] : null;
  const journeyPrevPage = SEARCH_INDEX.find(s => s.id === journeyPrev);
  const journeyNextSeqPage = SEARCH_INDEX.find(s => s.id === journeyNextSeq);

  // AI Advisor
  const sendAiMessage = async () => {
    if (!aiInput.trim() || aiLoading) return;
    const userMsg = aiInput.trim();
    setAiInput("");
    setAiMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setAiLoading(true);
    try {
      const systemPrompt = `You are the Digital Alpha Report AI Advisor — an expert on crypto ETFs for financial advisors. You have deep knowledge of:
- The 1-5-10 allocation model (1% tracking, 5% core, 10% conviction)
- Risk contribution: 5% crypto = 27% of portfolio risk (Morningstar)
- Optimal Sharpe improvement: 0.86 → 0.98 with 5% allocation
- All major products: IBIT (0.25%), FBTC (0.25%), BITB (0.20%), BTC (0.15%), BSOL (6.74% staking yield), ETHA, ETHW
- Account placement: Roth IRA optimal for highest-vol asset, taxable for direct crypto (no wash sale rule)
- Rebalancing: quarterly optimal, ±25% drift threshold
- Tax: ETFs subject to wash sale, direct crypto not. Cross-ETF harvesting (IBIT→FBTC) permitted.
- Compliance: 86% of compliance depts shifted from "no" to "how." Updated ADV Part 2A, suitability docs required.
- Client archetypes: Skeptic (data-driven approach), FOMO (risk contribution math), Curious Pro (education first), Retiree (1-2% insurance framing), DIY Owner (hybrid strategy)
- Platform availability: Full access on Schwab, Fidelity, LPL. Limited on Morgan Stanley ($1.5M+), Merrill (solicited only).
- In-kind creation approved July 2025: tracking error dropped from 15-25bps to <5bps.
- GENIUS Act passed for stablecoins. CLARITY Act pending.
- Current AUM: $135B+ across all crypto ETFs.

Be concise, practical, and advisor-focused. Give specific recommendations with data. Never give investment advice — frame as educational content and always recommend consulting compliance. Keep responses under 200 words.`;

      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514", max_tokens: 1000,
          system: systemPrompt,
          messages: [...aiMessages.slice(-6), { role: "user", content: userMsg }].map(m => ({role: m.role, content: m.content}))
        })
      });
      const data = await res.json();
      const reply = data.content?.map(c => c.text || "").join("") || "I'm unable to respond right now. Please try again.";
      setAiMessages(prev => [...prev, { role: "assistant", content: reply }]);
    } catch (err) {
      setAiMessages(prev => [...prev, { role: "assistant", content: "Connection error. The AI advisor requires an active connection to work. Please try again." }]);
    }
    setAiLoading(false);
  };

  // Route to page component
  const builtPages = { "etf-compare": CompareEngine, "fee-calc": FeeCalc, "stress-test": StressTester, "etf-101": ETFs101, "cheat-sheet": CheatSheet, "staking": StakingYields, "regulatory": RegulatoryRoadmap, "portfolio-builder": PortfolioBuilder, "benchmark": Benchmarking, "playbook": ClientPlaybook, "macro": MacroForces, "ai-crypto": AICrypto, "tokenization": Tokenization, "due-diligence": DueDiligence, "flow-tracker": FlowTracker, "crypto-vs-etf": CryptoVsETF, "crypto-history": CryptoHistory, "glossary": Glossary, "how-spot-works": HowSpotWorks, "risk-framework": RiskFramework, "stablecoins": Stablecoins, "etf-pipeline": ETFPipeline, "btc-halving": BTCHalving, "tax-strategies": TaxStrategies, "compliance": ComplianceChecklist, "1-5-10": The1510Model, "interviews": ExpertInterviews, "webinars": WebinarArchive, "impl-guide": ImplementationGuide, "tax-harvester": TaxHarvester, "retirement-seq": RetirementSequence, "proposal-gen": ProposalGenerator, "monte-carlo": MonteCarlo, "case-studies": CaseStudies, "quiz": AdvisorQuiz };
  const hubIds = HUBS.map(h => h.id);

  // Find current page's hub for breadcrumbs
  const currentHub = HUBS.find(h => h.pages.some(p => p.id === page));
  const currentPage = currentHub?.pages.find(p => p.id === page);
  const isContentPage = page !== "home" && page !== "journey" && !hubIds.includes(page);

  return (
    <>
      <style>{css}</style>
      {/* Scroll progress bar */}
      {isContentPage && <div style={{position:"fixed",top:0,left:0,right:0,height:3,zIndex:1100,background:"transparent"}}>
        <div style={{height:"100%",width:`${scrollPct}%`,background:"linear-gradient(to right, var(--green), var(--gold), var(--blue))",transition:"width .1s",borderRadius:"0 2px 2px 0"}} />
      </div>}

      {/* Search overlay */}
      {searchOpen && (
        <div style={{position:"fixed",inset:0,zIndex:2000,background:"rgba(0,0,0,.7)",backdropFilter:"blur(8px)",display:"flex",alignItems:"flex-start",justifyContent:"center",paddingTop:"15vh"}} onClick={e => { if(e.target === e.currentTarget) setSearchOpen(false); }}>
          <div style={{width:"100%",maxWidth:560,background:"var(--card)",border:"1px solid var(--bdr)",borderRadius:12,overflow:"hidden",boxShadow:"0 20px 60px rgba(0,0,0,.5)"}}>
            <div style={{display:"flex",alignItems:"center",padding:".75rem 1rem",borderBottom:"1px solid var(--bdr)",gap:".5rem"}}>
              <span style={{color:"var(--txt3)",fontSize:"1rem"}}>🔍</span>
              <input ref={searchRef} value={searchQ} onChange={e => setSearchQ(e.target.value)} placeholder="Search pages, tools, topics..." style={{flex:1,background:"none",border:"none",color:"var(--txt)",fontSize:".92rem",outline:"none",fontFamily:"'DM Sans',sans-serif"}} />
              <span className="mono" style={{fontSize:".58rem",color:"var(--txt3)",padding:".15rem .4rem",background:"var(--bg)",borderRadius:3,border:"1px solid var(--bdr)"}}>ESC</span>
            </div>
            {searchResults.length > 0 ? (
              <div style={{maxHeight:400,overflowY:"auto",padding:".5rem"}}>
                {searchResults.map(r => (
                  <div key={r.id} style={{padding:".6rem .75rem",borderRadius:6,cursor:"pointer",transition:"all .15s",display:"flex",alignItems:"center",gap:".75rem"}} onClick={() => { nav(r.id); setSearchQ(""); }}
                    onMouseEnter={e => e.currentTarget.style.background="var(--card2)"}
                    onMouseLeave={e => e.currentTarget.style.background="transparent"}>
                    <div style={{width:6,height:6,borderRadius:"50%",background:r.hubColor,flexShrink:0}} />
                    <div style={{flex:1}}>
                      <div style={{fontWeight:600,fontSize:".86rem"}}>{r.title}</div>
                      <div style={{fontSize:".72rem",color:"var(--txt3)"}}>{r.hub} · {r.desc}</div>
                    </div>
                    {r.badge && <span className="mono" style={{fontSize:".52rem",padding:".1rem .35rem",background:"var(--bg)",borderRadius:3,color:"var(--txt3)"}}>{r.badge}</span>}
                    {visited.includes(r.id) && <span style={{fontSize:".65rem",color:"var(--green)"}}>✓</span>}
                  </div>
                ))}
              </div>
            ) : searchQ.length > 1 ? (
              <div style={{padding:"2rem",textAlign:"center",color:"var(--txt3)",fontSize:".84rem"}}>No results for "{searchQ}"</div>
            ) : (
              <div style={{padding:"1.25rem"}}>
                <div className="mono" style={{fontSize:".55rem",color:"var(--txt3)",letterSpacing:".1em",marginBottom:".5rem"}}>JOURNEY PROGRESS</div>
                <div style={{display:"flex",alignItems:"center",gap:".75rem",marginBottom:"1rem"}}>
                  <div style={{flex:1,height:6,background:"var(--bg)",borderRadius:3,overflow:"hidden"}}><div style={{height:"100%",width:`${journeyPct}%`,background:"linear-gradient(to right, var(--green), var(--gold))",borderRadius:3}} /></div>
                  <span className="mono" style={{fontSize:".72rem",color:"var(--gold)",fontWeight:700}}>{journeyPct}%</span>
                  <span style={{fontSize:".68rem",color:"var(--txt3)"}}>{visitedJourneyPages}/{totalJourneyPages}</span>
                </div>
                {journeyNextPage && (
                  <div style={{padding:".5rem .75rem",background:"var(--bg)",borderRadius:6,cursor:"pointer",fontSize:".82rem"}} onClick={() => { nav(journeyNextPage.id); setSearchQ(""); }}>
                    <span style={{color:"var(--txt3)"}}>Next unvisited: </span><span style={{color:"var(--gold)",fontWeight:600}}>{journeyNextPage.title} →</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* AI Advisor panel */}
      {aiOpen && (
        <div style={{position:"fixed",bottom:70,right:20,width:380,maxHeight:500,zIndex:1500,background:"var(--card)",border:"1px solid var(--bdr)",borderRadius:12,boxShadow:"0 12px 40px rgba(0,0,0,.5)",display:"flex",flexDirection:"column",overflow:"hidden"}}>
          <div style={{padding:".75rem 1rem",borderBottom:"1px solid var(--bdr)",display:"flex",justifyContent:"space-between",alignItems:"center",background:"var(--bg2)"}}>
            <div style={{display:"flex",alignItems:"center",gap:".5rem"}}>
              <span style={{fontSize:".9rem"}}>🤖</span>
              <span style={{fontWeight:700,fontSize:".84rem"}}>AI Portfolio Advisor</span>
              <span className="mono" style={{fontSize:".48rem",color:"var(--green)",padding:".1rem .3rem",background:"rgba(52,211,153,.1)",borderRadius:3}}>BETA</span>
            </div>
            <span style={{cursor:"pointer",color:"var(--txt3)",fontSize:".8rem"}} onClick={() => setAiOpen(false)}>✕</span>
          </div>
          <div style={{flex:1,overflowY:"auto",padding:".75rem",display:"flex",flexDirection:"column",gap:".5rem",minHeight:200}}>
            {aiMessages.length === 0 && (
              <div style={{padding:"1rem",textAlign:"center"}}>
                <div style={{fontSize:".82rem",color:"var(--txt3)",marginBottom:".75rem"}}>Ask me anything about crypto ETF allocation, products, compliance, or client conversations.</div>
                <div style={{display:"flex",flexDirection:"column",gap:".3rem"}}>
                  {["What allocation for a conservative 65-year-old?","How do I explain crypto ETFs to a skeptic?","Which ETF has the lowest fees for BTC exposure?","Is BSOL appropriate for income-focused clients?"].map(q => (
                    <div key={q} style={{padding:".4rem .6rem",background:"var(--bg)",borderRadius:5,fontSize:".74rem",color:"var(--txt2)",cursor:"pointer",textAlign:"left",border:"1px solid var(--bdr)"}} onClick={() => { setAiInput(q); }}>{q}</div>
                  ))}
                </div>
              </div>
            )}
            {aiMessages.map((m,i) => (
              <div key={i} style={{alignSelf:m.role==="user"?"flex-end":"flex-start",maxWidth:"85%",padding:".5rem .75rem",borderRadius:8,background:m.role==="user"?"var(--gold)":"var(--bg)",color:m.role==="user"?"var(--bg)":"var(--txt2)",fontSize:".82rem",lineHeight:1.6,border:m.role==="assistant"?"1px solid var(--bdr)":"none"}}>
                {m.content}
              </div>
            ))}
            {aiLoading && <div style={{alignSelf:"flex-start",padding:".5rem .75rem",borderRadius:8,background:"var(--bg)",border:"1px solid var(--bdr)",fontSize:".78rem",color:"var(--txt3)"}}>Thinking...</div>}
          </div>
          <div style={{padding:".5rem",borderTop:"1px solid var(--bdr)",display:"flex",gap:".4rem"}}>
            <input value={aiInput} onChange={e => setAiInput(e.target.value)} onKeyDown={e => { if(e.key==="Enter") sendAiMessage(); }} placeholder="Ask about crypto ETFs..." style={{flex:1,background:"var(--bg)",border:"1px solid var(--bdr)",borderRadius:6,padding:".45rem .65rem",color:"var(--txt)",fontSize:".8rem",outline:"none",fontFamily:"'DM Sans',sans-serif"}} />
            <button onClick={sendAiMessage} disabled={aiLoading} style={{background:"var(--gold)",color:"var(--bg)",border:"none",borderRadius:6,padding:".45rem .75rem",fontWeight:700,fontSize:".72rem",cursor:"pointer",fontFamily:"'DM Sans',sans-serif",opacity:aiLoading?.5:1}}>Send</button>
          </div>
        </div>
      )}

      {/* AI Advisor FAB */}
      <div style={{position:"fixed",bottom:20,right:20,zIndex:1400,display:"flex",alignItems:"center",gap:".5rem"}}>
        <button onClick={() => setAiOpen(!aiOpen)} style={{width:48,height:48,borderRadius:"50%",background:"linear-gradient(135deg,var(--gold),var(--gold2))",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.2rem",boxShadow:"0 4px 20px rgba(201,168,76,.3)",transition:"transform .2s"}}
          onMouseEnter={e => e.currentTarget.style.transform="scale(1.1)"}
          onMouseLeave={e => e.currentTarget.style.transform="scale(1)"}>
          {aiOpen ? "✕" : "🤖"}
        </button>
      </div>

      <div className="site">
        {/* Navigation */}
        <nav className="nav" style={{boxShadow: scrolled ? "0 4px 20px rgba(0,0,0,.3)" : "none"}}>
          <div className="nav-brand" onClick={() => nav("home")}>
            <div className="nav-icon">Dα</div>
            <div className="nav-name">Digital <span>Alpha</span> Report</div>
          </div>
          <div className="nav-links">
            {HUBS.map((h, i) => (
              <button key={h.id} className={`nav-link ${activeMega===i || currentHub?.id===h.id ? "active" : ""}`}
                onMouseEnter={() => hubEnter(i)} onMouseLeave={hubLeave}
                onClick={() => { setActiveMega(activeMega===i?null:i); }}>
                {h.label} <span style={{fontSize:".55rem",marginLeft:".25rem",opacity:.5}}>▾</span>
              </button>
            ))}
            <button className="nav-cta" onClick={() => setSearchOpen(true)} style={{background:"none",border:"1px solid var(--bdr)",color:"var(--txt3)",marginRight:".3rem",display:"flex",alignItems:"center",gap:".35rem"}}>
              <span style={{fontSize:".72rem"}}>🔍</span><span className="mono" style={{fontSize:".52rem",opacity:.6}}>⌘K</span>
            </button>
            <button className="nav-cta">Subscribe</button>
          </div>
          <button className="hamburger" onClick={() => setMobileOpen(!mobileOpen)}>
            <span style={mobileOpen ? {transform:"rotate(45deg) translate(3px,3px)"} : {}} />
            <span style={mobileOpen ? {opacity:0} : {}} />
            <span style={mobileOpen ? {transform:"rotate(-45deg) translate(3px,-3px)"} : {}} />
          </button>
        </nav>

        {/* Mega menu */}
        <div className={`mega ${activeMega!==null?"open":""}`} onMouseEnter={megaEnter} onMouseLeave={megaLeave}>
          {activeHub && (
            <div className="mega-inner">
              <div style={{display:"flex",alignItems:"center",gap:".6rem",marginBottom:"1rem",paddingBottom:".75rem",borderBottom:"1px solid var(--bdr)"}}>
                <span className="mega-tag" style={{color:activeHub.color,borderColor:activeHub.color+"44"}}>{activeHub.tag}</span>
                <span className="mega-title">{activeHub.label}</span>
                <span style={{marginLeft:"auto",fontFamily:"'JetBrains Mono',monospace",fontSize:".6rem",color:"var(--txt3)"}}>{activeHub.pages.length} pages</span>
              </div>
              <div className="mega-grid">
                {activeHub.pages.slice(0, 8).map(p => (
                  <div key={p.id} className="mega-item" onClick={() => nav(p.id)}>
                    <div><span className="mega-item-title" style={{color: page===p.id ? "var(--gold)" : "var(--txt)"}}>{p.title}</span>{p.badge && <span className="mega-item-badge">{p.badge}</span>}{visited.includes(p.id) && <span style={{marginLeft:".3rem",fontSize:".6rem",color:"var(--green)"}}>✓</span>}</div>
                    <div className="mega-item-desc">{p.desc}</div>
                  </div>
                ))}
                {activeHub.pages.length > 8 && (
                  <div className="mega-item" onClick={() => nav(activeHub.id)}>
                    <div className="mega-item-title" style={{color:"var(--gold)",fontSize:".8rem"}}>View all {activeHub.pages.length} pages →</div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <>
            <div style={{position:"fixed",inset:0,top:56,zIndex:997,background:"rgba(0,0,0,.5)"}} onClick={() => setMobileOpen(false)} />
            <div style={{position:"fixed",top:56,right:0,bottom:0,width:300,maxWidth:"85vw",zIndex:998,background:"rgba(17,19,24,.98)",backdropFilter:"blur(20px)",borderLeft:"1px solid var(--bdr)",overflowY:"auto",padding:"1.25rem",transform:"translateX(0)",transition:"transform .3s"}}>
              {/* Mobile search */}
              <div style={{marginBottom:".75rem",padding:".45rem .65rem",background:"var(--bg)",border:"1px solid var(--bdr)",borderRadius:6,cursor:"pointer",display:"flex",alignItems:"center",gap:".4rem"}} onClick={() => { setMobileOpen(false); setSearchOpen(true); }}>
                <span style={{fontSize:".8rem"}}>🔍</span><span style={{fontSize:".78rem",color:"var(--txt3)"}}>Search...</span>
              </div>
              {/* Journey progress */}
              <div style={{marginBottom:".75rem",padding:".5rem",background:"var(--card)",borderRadius:6,border:"1px solid var(--bdr)"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:".3rem"}}>
                  <span style={{fontSize:".68rem",color:"var(--txt3)"}}>Journey Progress</span>
                  <span className="mono" style={{fontSize:".62rem",color:"var(--gold)",fontWeight:700}}>{journeyPct}%</span>
                </div>
                <div style={{height:4,background:"var(--bg)",borderRadius:2,overflow:"hidden"}}><div style={{height:"100%",width:`${journeyPct}%`,background:"linear-gradient(to right, var(--green), var(--gold))",borderRadius:2}} /></div>
              </div>
              <div style={{cursor:"pointer",padding:".6rem .5rem",fontSize:".88rem",color:"var(--gold)",fontWeight:700,marginBottom:".75rem",borderBottom:"1px solid var(--bdr)"}} onClick={() => nav("home")}>🏠 Home</div>
              {HUBS.map(h => (
                <div key={h.id} style={{marginBottom:"1rem"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",paddingBottom:".35rem",marginBottom:".35rem",borderBottom:"1px solid var(--bdr)"}}>
                    <span className="mono" style={{fontSize:".62rem",fontWeight:600,color:h.color,letterSpacing:".1em"}}>{h.tag}</span>
                    <span style={{fontSize:".62rem",color:"var(--txt3)"}}>{h.pages.filter(p=>visited.includes(p.id)).length}/{h.pages.length}</span>
                  </div>
                  <div style={{cursor:"pointer",padding:".35rem .5rem",fontSize:".82rem",color:"var(--txt)",fontWeight:600,marginBottom:".1rem"}} onClick={() => nav(h.id)}>{h.label} →</div>
                  {h.pages.slice(0,6).map(p => (
                    <div key={p.id} style={{cursor:"pointer",padding:".3rem .5rem .3rem 1rem",fontSize:".78rem",color:page===p.id?"var(--gold)":visited.includes(p.id)?"var(--green)":"var(--txt2)",fontWeight:page===p.id?600:400,borderRadius:5,transition:"all .2s",display:"flex",alignItems:"center",justifyContent:"space-between"}} onClick={() => nav(p.id)}>
                      <span>{p.title}</span>
                      {visited.includes(p.id) && <span style={{fontSize:".6rem",color:"var(--green)"}}>✓</span>}
                    </div>
                  ))}
                  {h.pages.length > 6 && <div style={{padding:".25rem .5rem .25rem 1rem",fontSize:".72rem",color:h.color,cursor:"pointer"}} onClick={() => nav(h.id)}>+{h.pages.length-6} more</div>}
                </div>
              ))}
            </div>
          </>
        )}

        {/* Breadcrumbs */}
        {currentHub && page !== "home" && page !== "journey" && !hubIds.includes(page) && (
          <div style={{position:"sticky",top:56,zIndex:50,background:"rgba(10,12,16,.92)",backdropFilter:"blur(12px)",borderBottom:"1px solid var(--bdr)",padding:".5rem 1.5rem"}}>
            <div style={{maxWidth:1100,margin:"0 auto",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
              <div style={{display:"flex",alignItems:"center",gap:".4rem",fontSize:".72rem"}}>
                <span style={{color:"var(--txt3)",cursor:"pointer"}} onClick={() => nav("home")}>Home</span>
                <span style={{color:"var(--txt3)",opacity:.4}}>›</span>
                <span style={{color:currentHub.color,cursor:"pointer"}} onClick={() => nav(currentHub.id)}>{currentHub.label}</span>
                <span style={{color:"var(--txt3)",opacity:.4}}>›</span>
                <span style={{color:"var(--txt)"}}>{currentPage?.title}</span>
              </div>
              {journeyIdx >= 0 && <span className="mono" style={{fontSize:".58rem",color:"var(--txt3)"}}>Page {journeyIdx+1} of {totalJourneyPages}</span>}
            </div>
          </div>
        )}

        {/* Page content */}
        <div className="content">
          {page === "home" ? <HomePage nav={nav} /> :
           page === "journey" ? <JourneyPage nav={nav} /> :
           hubIds.includes(page) ? <HubPage hub={HUBS.find(h => h.id === page)} nav={nav} /> :
           builtPages[page] ? (() => { const C = builtPages[page]; return <C nav={nav} />; })() :
           <PlaceholderPage pageId={page} />}

          {/* Related content cross-links */}
          {isContentPage && page !== "quiz" && (
            <div style={{maxWidth:1100,margin:"0 auto",padding:"0 1.5rem"}}>
              <RelatedContent pageId={page} nav={nav} />
            </div>
          )}

          {/* Journey-based cross-page navigation */}
          {isContentPage && (journeyPrevPage || journeyNextSeqPage) && (
            <div style={{maxWidth:1100,margin:"0 auto",padding:"0 1.5rem 1rem"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"stretch",gap:"1rem",borderTop:"1px solid var(--bdr)",paddingTop:"1.25rem"}}>
                {journeyPrevPage ? (
                  <div className="card" style={{flex:1,cursor:"pointer",maxWidth:"48%"}} onClick={() => nav(journeyPrevPage.id)}>
                    <div style={{fontSize:".62rem",color:"var(--txt3)",marginBottom:".15rem"}}>← Previous</div>
                    <div style={{fontWeight:700,fontSize:".85rem"}}>{journeyPrevPage.title}</div>
                    <div style={{fontSize:".68rem",color:journeyPrevPage.hubColor,marginTop:".1rem"}}>{journeyPrevPage.hub}</div>
                  </div>
                ) : <div style={{flex:1}} />}
                {journeyNextSeqPage ? (
                  <div className="card" style={{flex:1,cursor:"pointer",textAlign:"right",maxWidth:"48%"}} onClick={() => nav(journeyNextSeqPage.id)}>
                    <div style={{fontSize:".62rem",color:"var(--txt3)",marginBottom:".15rem"}}>Next in Journey →</div>
                    <div style={{fontWeight:700,fontSize:".85rem"}}>{journeyNextSeqPage.title}</div>
                    <div style={{fontSize:".68rem",color:journeyNextSeqPage.hubColor,marginTop:".1rem"}}>{journeyNextSeqPage.hub}</div>
                  </div>
                ) : <div style={{flex:1}} />}
              </div>
            </div>
          )}

          {/* Back to top */}
          {scrollPct > 15 && isContentPage && (
            <div style={{position:"fixed",bottom:80,left:20,zIndex:1300}}>
              <button onClick={() => window.scrollTo({top:0,behavior:"smooth"})} style={{width:36,height:36,borderRadius:"50%",background:"var(--card)",border:"1px solid var(--bdr)",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontSize:".7rem",color:"var(--txt3)",boxShadow:"0 4px 12px rgba(0,0,0,.3)"}}>↑</button>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="footer">
          <div className="footer-inner">
            <div className="footer-grid">
              <div>
                <div className="footer-brand">Digital <span>Alpha</span> Report</div>
                <p className="footer-desc">Institutional-grade intelligence on digital asset ETF strategies for financial advisors.</p>
                <div className="footer-nl"><input placeholder="you@advisory.com" /><button>Subscribe</button></div>
              </div>
              {HUBS.slice(0, 3).map(h => (
                <div key={h.id}>
                  <div className="footer-col-t" style={{color: h.color}}>{h.tag}: {h.label}</div>
                  {h.pages.slice(0, 5).map(p => (
                    <span key={p.id} className="footer-link" onClick={() => nav(p.id)}>{p.title}</span>
                  ))}
                  {h.pages.length > 5 && <span className="footer-link" onClick={() => nav(h.id)} style={{color:h.color}}>View all →</span>}
                </div>
              ))}
            </div>
            <div style={{marginBottom:"1.5rem",paddingBottom:"1rem",borderBottom:"1px solid var(--bdr)"}}>
              <div className="footer-col-t" style={{color: HUBS[3].color}}>{HUBS[3].tag}: {HUBS[3].label}</div>
              <div style={{display:"flex",gap:".5rem 1.5rem",flexWrap:"wrap"}}>
                {HUBS[3].pages.map(p => (
                  <span key={p.id} className="footer-link" style={{display:"inline",marginBottom:0}} onClick={() => nav(p.id)}>{p.title}</span>
                ))}
              </div>
            </div>
            <div className="footer-bottom">
              <span className="footer-copy">© 2026 Digital Alpha Report · Data as of {SITE_DATA.lastUpdated}</span>
              <p className="footer-disc">For educational purposes only. Not investment advice. Past performance ≠ future results. Consult your compliance department before implementing crypto strategies.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
