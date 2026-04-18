/* AEROSYNTH — shared components */
const { useState, useEffect, useRef, useMemo } = React;

// ---------- Logo mark ----------
function LogoMark({size=28}){
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} fill="none">
      <path d="M16 2 L29 26 L16 20 L3 26 Z" stroke="var(--accent)" strokeWidth="1.4" strokeLinejoin="miter"/>
      <path d="M16 2 L16 20" stroke="var(--accent)" strokeWidth="1.4"/>
      <circle cx="16" cy="20" r="2" fill="var(--accent)"/>
      <path d="M6 28 L26 28" stroke="var(--accent)" strokeWidth="1" opacity="0.5"/>
    </svg>
  );
}

// ---------- Nav ----------
function Nav(){
  return (
    <nav className="top">
      <div className="logo">
        <div className="mark"><LogoMark/></div>
        <div className="wm">AEROSYNTH</div>
        <span className="label" style={{marginLeft:10, borderLeft:'1px solid var(--line)', paddingLeft:10}}>v4.12 // OPERATIONAL</span>
      </div>
      <ul>
        <li><a href="#platform">Platform</a></li>
        <li><a href="#capabilities">Capabilities</a></li>
        <li><a href="#control">Mission Control</a></li>
        <li><a href="#ops">Operations</a></li>
        <li><a href="#tiers">Deployment</a></li>
        <li><a href="#docs">Field Manual</a></li>
      </ul>
      <div className="auth">
        <div className="chip"><span className="dot ok pulse"></span>SYS.ONLINE</div>
        <a className="btn btn-ghost" style={{padding:'10px 16px', fontSize:10}} href="#">Secure Login <span className="arr">↗</span></a>
      </div>
    </nav>
  );
}

// ---------- Feature icons (inline SVG, consistent stroke style) ----------
const I = {
  nav: <svg viewBox="0 0 32 32" fill="none"><path d="M6 26 L16 4 L26 26 L16 20 Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="miter"/><path d="M16 4 L16 20" stroke="currentColor" strokeWidth="1.4"/><circle cx="16" cy="20" r="1.6" fill="currentColor"/></svg>,
  tele: <svg viewBox="0 0 32 32" fill="none"><path d="M4 22 L10 16 L14 20 L20 10 L28 18" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="miter"/><circle cx="10" cy="16" r="1.5" fill="currentColor"/><circle cx="20" cy="10" r="1.5" fill="currentColor"/><circle cx="28" cy="18" r="1.5" fill="currentColor"/><path d="M4 28 L28 28" stroke="currentColor" strokeWidth="1" opacity=".5"/></svg>,
  swarm: <svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="3" stroke="currentColor" strokeWidth="1.4"/><circle cx="6" cy="8" r="2" stroke="currentColor" strokeWidth="1.4"/><circle cx="26" cy="8" r="2" stroke="currentColor" strokeWidth="1.4"/><circle cx="6" cy="24" r="2" stroke="currentColor" strokeWidth="1.4"/><circle cx="26" cy="24" r="2" stroke="currentColor" strokeWidth="1.4"/><path d="M8 9 L14 14 M24 9 L18 14 M8 23 L14 18 M24 23 L18 18" stroke="currentColor" strokeWidth="1" opacity=".6"/></svg>,
  lock: <svg viewBox="0 0 32 32" fill="none"><rect x="7" y="14" width="18" height="14" stroke="currentColor" strokeWidth="1.4"/><path d="M11 14 V9 A5 5 0 0 1 21 9 V14" stroke="currentColor" strokeWidth="1.4"/><path d="M16 19 V23" stroke="currentColor" strokeWidth="1.4"/><circle cx="16" cy="19" r="1.5" fill="currentColor"/></svg>,
  pred: <svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="10" stroke="currentColor" strokeWidth="1.4"/><path d="M16 8 V16 L22 20" stroke="currentColor" strokeWidth="1.4"/><path d="M4 16 H7 M25 16 H28 M16 4 V7 M16 25 V28" stroke="currentColor" strokeWidth="1"/></svg>,
  replay: <svg viewBox="0 0 32 32" fill="none"><path d="M16 6 A10 10 0 1 1 6 16" stroke="currentColor" strokeWidth="1.4"/><path d="M6 16 L10 12 M6 16 L10 20" stroke="currentColor" strokeWidth="1.4"/><rect x="13" y="13" width="6" height="6" stroke="currentColor" strokeWidth="1.4"/></svg>,
  check: <svg viewBox="0 0 16 16" fill="none"><path d="M3 8 L7 12 L13 4" stroke="currentColor" strokeWidth="1.6"/></svg>,
  x: <svg viewBox="0 0 16 16" fill="none"><path d="M4 4 L12 12 M12 4 L4 12" stroke="currentColor" strokeWidth="1.4"/></svg>,
  arrow: <svg viewBox="0 0 20 20" fill="none"><path d="M4 10 H16 M12 6 L16 10 L12 14" stroke="currentColor" strokeWidth="1.4"/></svg>,
  play: <svg viewBox="0 0 20 20" fill="none"><path d="M6 4 L16 10 L6 16 Z" stroke="currentColor" strokeWidth="1.4" fill="currentColor"/></svg>,
  drone: <svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="3" stroke="currentColor" strokeWidth="1.2"/><path d="M16 13 V6 M16 19 V26 M13 16 H6 M19 16 H26" stroke="currentColor" strokeWidth="1.2"/><circle cx="6" cy="6" r="2.5" stroke="currentColor" strokeWidth="1"/><circle cx="26" cy="6" r="2.5" stroke="currentColor" strokeWidth="1"/><circle cx="6" cy="26" r="2.5" stroke="currentColor" strokeWidth="1"/><circle cx="26" cy="26" r="2.5" stroke="currentColor" strokeWidth="1"/></svg>,
};

// ---------- Live ticker ----------
function Ticker(){
  // deterministic fake fleet records
  const items = useMemo(()=>{
    const zones = ['ZULU-09','TANGO-02','ALPHA-11','KILO-07','DELTA-04','SIERRA-18','BRAVO-06','NOVEMBER-03','OSCAR-15','PAPA-01','ECHO-12','HOTEL-08'];
    const statuses = [['TRANSIT','cyan'],['ENGAGED','red'],['STANDBY','ok'],['RETURN','cyan'],['PATROL','ok'],['INTERCEPT','red'],['SURVEY','cyan'],['CHARGE','ok']];
    const out = [];
    for(let i=0;i<24;i++){
      const id = `DRN-${String(1024 + i*37 % 9000).padStart(4,'0')}`;
      const lat = (30 + (i*7.31 % 20) + Math.random()*0).toFixed(4);
      const lon = (-(80 + (i*13.17 % 40))).toFixed(4);
      const bat = 34 + (i*11 % 62);
      const alt = 120 + (i*53 % 2400);
      const spd = 42 + (i*9 % 80);
      const [st, cls] = statuses[i % statuses.length];
      const zone = zones[i % zones.length];
      out.push({id, lat, lon, bat, alt, spd, st, cls, zone});
    }
    return out;
  },[]);
  const row = items.map((d,i)=> (
    <span key={i} className={`tk-item ${d.cls}`}>
      <span className="dot" style={{background:'var(--amber)',boxShadow:'0 0 8px var(--amber)'}}></span>
      <span className="lbl">UNIT</span><span className="val">{d.id}</span>
      <span className="sep">│</span>
      <span className="lbl">LAT</span><span>{d.lat}</span>
      <span className="lbl">LON</span><span>{d.lon}</span>
      <span className="sep">│</span>
      <span className="lbl">BAT</span><span style={{color: d.bat<40?'var(--danger)':'var(--amber)'}}>{d.bat}%</span>
      <span className="lbl">ALT</span><span>{d.alt}m</span>
      <span className="lbl">SPD</span><span>{d.spd}kt</span>
      <span className="sep">│</span>
      <span className="lbl">ZN</span><span>{d.zone}</span>
      <span className="lbl">ST</span><span className="val">{d.st}</span>
      <span className="sep" style={{color:'var(--line-2)'}}>◆</span>
    </span>
  ));
  return (
    <div className="ticker">
      <div className="ticker-track">
        {row}
        {row}
      </div>
    </div>
  );
}

// ---------- Animated counter ----------
function Counter({to, duration=1800, decimals=0, suffix=''}){
  const [v, setV] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(()=>{
    const io = new IntersectionObserver((es)=>{
      es.forEach(e=>{
        if(e.isIntersecting && !started.current){
          started.current = true;
          const t0 = performance.now();
          const tick = (t)=>{
            const p = Math.min(1, (t - t0)/duration);
            const eased = 1 - Math.pow(1-p, 3);
            setV(to * eased);
            if(p<1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      });
    },{threshold:0.3});
    if(ref.current) io.observe(ref.current);
    return ()=>io.disconnect();
  },[to, duration]);
  const fmt = (n)=>{
    const f = n.toFixed(decimals);
    const [i, d] = f.split('.');
    return d ? i.replace(/\B(?=(\d{3})+(?!\d))/g,',') + '.' + d : i.replace(/\B(?=(\d{3})+(?!\d))/g,',');
  };
  return <span ref={ref}>{fmt(v)}<span className="suff">{suffix}</span></span>;
}

// ---------- Hero backdrop variants ----------
function HeroBackdrop({variant='grid'}){
  if(variant==='radar') return <RadarBg/>;
  if(variant==='terrain') return <TerrainBg/>;
  return <GridBg/>;
}

function GridBg(){
  return (
    <>
      <div className="hero-bg"/>
      <div className="hudgrid"/>
      <svg className="rings" viewBox="0 0 1100 1100">
        <circle cx="550" cy="550" r="120"/>
        <circle cx="550" cy="550" r="240" className="dashed"/>
        <circle cx="550" cy="550" r="360"/>
        <circle cx="550" cy="550" r="480" className="dashed"/>
        <line x1="550" y1="70" x2="550" y2="1030" stroke="var(--accent)" strokeWidth="0.5" opacity="0.2"/>
        <line x1="70" y1="550" x2="1030" y2="550" stroke="var(--accent)" strokeWidth="0.5" opacity="0.2"/>
        <line x1="200" y1="200" x2="900" y2="900" stroke="var(--accent)" strokeWidth="0.5" opacity="0.1"/>
        <line x1="200" y1="900" x2="900" y2="200" stroke="var(--accent)" strokeWidth="0.5" opacity="0.1"/>
      </svg>
      <div className="scan-sweep"/>
      <div className="vignette"/>
    </>
  );
}

function RadarBg(){
  return (
    <>
      <div className="hero-bg"/>
      <svg className="rings" viewBox="0 0 1100 1100" style={{opacity:0.55}}>
        {[100,200,320,460,540].map(r=>(
          <circle key={r} cx="550" cy="550" r={r} fill="none" stroke="var(--accent)" strokeWidth="1" opacity={r%2?0.2:0.35}/>
        ))}
        <defs>
          <linearGradient id="sweepg" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.6"/>
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0"/>
          </linearGradient>
        </defs>
        <g style={{transformOrigin:'550px 550px', animation:'radar 5s linear infinite'}}>
          <path d="M550 550 L1090 550 A540 540 0 0 0 793 84 Z" fill="url(#sweepg)" opacity="0.55"/>
        </g>
        {[[330,200],[780,310],[420,740],[880,640],[260,480],[620,430]].map(([x,y],i)=>(
          <g key={i}>
            <circle cx={x} cy={y} r="3" fill="var(--accent)"/>
            <circle cx={x} cy={y} r="8" fill="none" stroke="var(--accent)" strokeWidth="1" opacity="0.5"/>
          </g>
        ))}
      </svg>
      <style>{`@keyframes radar{from{transform:rotate(0)}to{transform:rotate(360deg)}}`}</style>
      <div className="scan-sweep"/>
      <div className="vignette"/>
    </>
  );
}

function TerrainBg(){
  // stacked horizontal wireframe bands
  const lines = [];
  for(let i=0;i<26;i++){
    const y = 50 + i*20;
    let path = `M 0 ${y}`;
    for(let x=0;x<=1200;x+=20){
      const d = Math.sin((x/120)+i*0.6)* (6 + i*0.6) + Math.cos(x/200 + i)*(3+i*0.2);
      path += ` L ${x} ${y - d}`;
    }
    lines.push(<path key={i} d={path} stroke="var(--accent)" strokeWidth="0.7" fill="none" opacity={0.15 + i*0.022}/>);
  }
  return (
    <>
      <div className="hero-bg"/>
      <svg viewBox="0 0 1200 600" preserveAspectRatio="none" style={{position:'absolute',inset:0,width:'100%',height:'100%',opacity:0.85}}>
        {lines}
      </svg>
      <div className="hudgrid" style={{opacity:0.18}}/>
      <div className="scan-sweep"/>
      <div className="vignette"/>
    </>
  );
}

Object.assign(window, { LogoMark, Nav, Ticker, Counter, HeroBackdrop, I });
