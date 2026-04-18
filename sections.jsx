/* AEROSYNTH — section components */
const { useState: useS, useEffect: useE, useRef: useR, useMemo: useM } = React;

// ---------- HERO ----------
function Hero(){
  const [variant, setVariant] = useS(window.__TWEAKS__.heroVariant || 'grid');
  useE(()=>{
    const h = (e)=> setVariant(e.detail);
    window.addEventListener('hero-variant', h);
    return ()=> window.removeEventListener('hero-variant', h);
  },[]);
  return (
    <section id="hero" className="hero scanlines">
      <HeroBackdrop variant={variant}/>

      {/* Floating coordinate readouts */}
      <div className="coord" style={{top:100,left:40}}>38.8977°N / 077.0365°W</div>
      <div className="coord" style={{top:100,right:40}}>AZ 284° · EL +12.4°</div>
      <div className="coord" style={{bottom:120,left:40}}>UTC 18.04.2026 — 14:27:08Z</div>
      <div className="coord" style={{bottom:120,right:40}}>SYS ▣ SECURE · TIER-4</div>

      <div className="sec-wrap" style={{position:'relative',zIndex:5,width:'100%'}}>
        <div style={{display:'grid',gridTemplateColumns:'1.35fr .9fr',gap:60,alignItems:'center'}}>
          {/* LEFT: copy */}
          <div className="reveal">
            <div className="label accent" style={{display:'inline-flex',gap:10,alignItems:'center',border:'1px solid var(--accent-40)',padding:'7px 12px',marginBottom:28}}>
              <span className="dot pulse"/> AEROSYNTH // FLEET OPERATIONS PLATFORM v4.12
            </div>
            <h1 className="display" style={{fontSize:'clamp(56px, 7.2vw, 104px)',lineHeight:0.92,letterSpacing:'0.02em',marginBottom:24}}>
              COMMAND<br/>
              <span style={{color:'var(--accent)', textShadow:'0 0 40px var(--accent-40)'}}>THE SKIES</span>
            </h1>
            <p style={{fontSize:16,color:'var(--muted-2)',maxWidth:540,lineHeight:1.7,marginBottom:36}}>
              Real-time coordination of autonomous drone fleets across contested airspace.
              Sub-60ms command telemetry. Encrypted swarm intelligence. Zero-latency failover.
              Deployed by tactical operators in 142 countries.
            </p>
            <div style={{display:'flex',gap:14,flexWrap:'wrap',marginBottom:48}}>
              <button className="btn btn-primary">Deploy Fleet <span className="arr">▸▸</span></button>
              <button className="btn btn-ghost">{I.play} Watch Live Demo</button>
            </div>

            {/* Floating drone stat counters */}
            <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:0,border:'1px solid var(--line)',background:'rgba(6,13,20,0.55)',backdropFilter:'blur(4px)'}}>
              <HeroStat label="Active Drones" value="12,847" delta="+214 24H" pulse/>
              <HeroStat label="Missions Complete" value="3.2M" delta="99.97% SUCCESS" border/>
              <HeroStat label="Coverage Area" value="8.4M km²" delta="142 COUNTRIES"/>
            </div>
          </div>

          {/* RIGHT: HUD tactical readout */}
          <div className="reveal" style={{position:'relative',transitionDelay:'120ms'}}>
            <TacticalHud/>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroStat({label,value,delta,pulse,border}){
  return (
    <div style={{padding:'20px 22px', borderLeft: border?'1px solid var(--line)':'none', borderRight: border?'1px solid var(--line)':'none', position:'relative'}}>
      <div className="label" style={{marginBottom:8, display:'flex',alignItems:'center',gap:6}}>
        {pulse && <span className="dot pulse"/>} {label}
      </div>
      <div className="display" style={{fontSize:28, color:'var(--text)', letterSpacing:'0.02em'}}>{value}</div>
      <div style={{fontSize:10,color:'var(--accent)',letterSpacing:'0.22em',marginTop:6}}>{delta}</div>
    </div>
  );
}

// Right-side tactical HUD box
function TacticalHud(){
  const [tick, setTick] = useS(0);
  useE(()=>{ const t=setInterval(()=>setTick(x=>x+1), 1200); return ()=>clearInterval(t); },[]);
  const targets = [
    {id:'DRN-0471', bat:84, st:'ENGAGED', cls:'danger'},
    {id:'DRN-0118', bat:62, st:'PATROL',  cls:'ok'},
    {id:'DRN-2044', bat:41, st:'TRANSIT', cls:'accent'},
    {id:'DRN-0889', bat:28, st:'RTB',     cls:'amber'},
  ];
  return (
    <div className="panel" style={{padding:20, background:'rgba(6,13,20,0.78)', backdropFilter:'blur(6px)'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:14, paddingBottom:12, borderBottom:'1px solid var(--line)'}}>
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <span className="dot pulse"/>
          <span className="label accent">TAC.FEED // LIVE</span>
        </div>
        <div className="label" style={{color:'var(--muted)'}}>CH-04 / ENC</div>
      </div>

      {/* mini radar */}
      <div style={{position:'relative',height:180, border:'1px solid var(--line)', marginBottom:14, overflow:'hidden', background:'radial-gradient(ellipse at center, rgba(0,80,110,0.35), transparent 70%)'}}>
        <svg viewBox="0 0 300 180" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}>
          {/* grid */}
          {[...Array(10)].map((_,i)=>(<line key={'v'+i} x1={i*30} y1="0" x2={i*30} y2="180" stroke="var(--accent)" strokeWidth="0.5" opacity="0.15"/>))}
          {[...Array(7)].map((_,i)=>(<line key={'h'+i} x1="0" y1={i*30} x2="300" y2={i*30} stroke="var(--accent)" strokeWidth="0.5" opacity="0.15"/>))}
          {/* crosshair */}
          <line x1="150" y1="0" x2="150" y2="180" stroke="var(--accent)" strokeWidth="0.5" opacity="0.4" strokeDasharray="2 4"/>
          <line x1="0" y1="90" x2="300" y2="90" stroke="var(--accent)" strokeWidth="0.5" opacity="0.4" strokeDasharray="2 4"/>
          <circle cx="150" cy="90" r="60" fill="none" stroke="var(--accent)" strokeWidth="0.5" opacity="0.4"/>
          <circle cx="150" cy="90" r="30" fill="none" stroke="var(--accent)" strokeWidth="0.5" opacity="0.4"/>
          {/* targets */}
          {[[80,50],[220,40],[240,130],[100,140],[180,95]].map(([x,y],i)=>(
            <g key={i}>
              <circle cx={x} cy={y} r="3" fill="var(--accent)"/>
              <circle cx={x} cy={y} r="8" fill="none" stroke="var(--accent)" opacity="0.5"/>
              <text x={x+12} y={y+3} fill="var(--accent)" fontSize="8" fontFamily="IBM Plex Mono">DRN-0{471+i*37}</text>
            </g>
          ))}
          {/* hostile */}
          <g>
            <path d="M 200 70 L 204 74 L 200 78 L 196 74 Z" stroke="var(--danger)" fill="none" strokeWidth="1"/>
            <text x="210" y="73" fill="var(--danger)" fontSize="8" fontFamily="IBM Plex Mono">UNK-H7</text>
          </g>
        </svg>
        <div style={{position:'absolute',top:6,left:8}} className="label amber">SECTOR 7-G · 1:50k</div>
        <div style={{position:'absolute',bottom:6,right:8}} className="label" style={{color:'var(--accent)',fontSize:9}}>◉ {5 + tick%3} CONTACTS</div>
      </div>

      {/* target list */}
      <div style={{display:'flex',flexDirection:'column',gap:6}}>
        {targets.map((t,i)=>(
          <div key={i} style={{display:'grid', gridTemplateColumns:'auto 1fr auto auto', gap:12, padding:'8px 10px', border:'1px solid var(--line)', fontSize:11, alignItems:'center', background:i===0?'rgba(255,45,85,0.04)':'transparent'}}>
            <span className={`dot ${t.cls==='danger'?'danger':t.cls==='ok'?'ok':t.cls==='amber'?'amber':''} ${t.cls==='danger'?'pulse':''}`}/>
            <span className="mono" style={{color:'var(--text)'}}>{t.id}</span>
            <span className="mono" style={{color:t.bat<40?'var(--danger)':'var(--muted-2)'}}>{t.bat}%</span>
            <span className="label" style={{color:t.cls==='danger'?'var(--danger)':t.cls==='ok'?'var(--ok)':'var(--accent)'}}>{t.st}</span>
          </div>
        ))}
      </div>

      <div style={{marginTop:14, paddingTop:12, borderTop:'1px solid var(--line)', display:'flex',justifyContent:'space-between',fontSize:10,color:'var(--muted)',letterSpacing:'0.2em'}}>
        <span>UPLINK ▣ 42ms</span>
        <span>PKT.LOSS 0.02%</span>
        <span>AES-256 ✓</span>
      </div>
    </div>
  );
}

// ---------- FEATURES ----------
function Features(){
  const feats = [
    {n:'001', icon:I.nav, title:'Autonomous Navigation', body:'GPS-denied waypoint solving with visual-inertial odometry. Drones negotiate airspace, obstacles, and dynamic no-fly zones without operator input.'},
    {n:'002', icon:I.tele, title:'Real-Time Telemetry', body:'Sub-60ms downlink of position, attitude, altitude, battery, and payload state. Stream 2,048 concurrent drones on a single command channel.'},
    {n:'003', icon:I.swarm, title:'Swarm Intelligence', body:'Distributed consensus across the fleet. Loss of one unit triggers autonomous role-reassignment and coverage rebalancing in under 200ms.'},
    {n:'004', icon:I.lock, title:'Encrypted Comms', body:'AES-256 + post-quantum key exchange. Forward-secrecy rotation every 90 seconds. Hardened against RF jamming, spoofing, and GPS denial.'},
    {n:'005', icon:I.pred, title:'Predictive Maintenance', body:'Rotor, battery, and actuator telemetry fed to a fleet-scale anomaly model. Ground units for service 18 flight-hours before mean failure.'},
    {n:'006', icon:I.replay, title:'Mission Replay', body:'Frame-accurate replay of every mission with full sensor data. Scrub, branch, and export to AFTER-ACTION for training or incident review.'},
  ];
  return (
    <section id="capabilities" className="features">
      <div className="sec-wrap">
        <div className="sec-head reveal">
          <div>
            <div className="kicker"><span className="label accent">◈ 03</span><span className="label">// CAPABILITIES</span></div>
            <h2>Built for contested airspace.<br/>Engineered for the operator.</h2>
          </div>
          <div className="sub">
            Six integrated subsystems. One command surface. Every capability is audited to MIL-STD-882E and ships with a deterministic fail-safe path.
          </div>
        </div>
        <div className="fgrid reveal">
          {feats.map((f,i)=>(
            <div key={i} className="fcard">
              <span className="num">/ {f.n}</span>
              <div className="ficon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- MISSION CONTROL MOCKUP ----------
function MissionControl(){
  return (
    <section id="control" className="mc">
      <div className="sec-wrap">
        <div className="sec-head reveal">
          <div>
            <div className="kicker"><span className="label accent">◈ 04</span><span className="label">// MISSION CONTROL</span></div>
            <h2>One console. Ten thousand drones.</h2>
          </div>
          <div className="sub">
            AEROSYNTH.OPS — the command surface every operator sees. Pure vector UI, 4ms paint target, 2,048 concurrent unit overlay.
          </div>
        </div>

        <div className="mc-panel reveal">
          <span className="panel-corners"><i className="tr"/><i className="bl"/></span>

          {/* header */}
          <div className="mc-head">
            <div style={{display:'flex',alignItems:'center',gap:14}}>
              <span className="dot pulse danger"/>
              <span className="label danger">OPERATION // NIGHTHAWK-07</span>
              <span className="label" style={{color:'var(--muted)'}}>│ COMMANDER: MAJ. REYES, K.</span>
              <span className="label" style={{color:'var(--muted)'}}>│ 14:27:08Z</span>
            </div>
            <div className="tabs">
              <span className="tab on">TACTICAL</span>
              <span className="tab">FLEET</span>
              <span className="tab">INTEL</span>
              <span className="tab">REPLAY</span>
              <span className="tab">LOGS</span>
            </div>
          </div>

          <div className="mc-body">
            {/* LEFT: fleet list */}
            <div className="mc-side">
              <div className="label amber">◆ ACTIVE UNITS / 24</div>
              <div style={{display:'flex',flexDirection:'column',gap:4, overflow:'auto'}}>
                {[
                  ['DRN-0471','ENG','danger',87],['DRN-0118','PAT','ok',62],['DRN-2044','TRN','accent',41],
                  ['DRN-0889','RTB','amber',28],['DRN-1201','SUR','ok',71],['DRN-0340','INT','danger',55],
                  ['DRN-0662','PAT','ok',90],['DRN-1478','TRN','accent',33],['DRN-0025','CHG','ok',12],
                  ['DRN-0917','ENG','danger',76],['DRN-2210','PAT','ok',68],['DRN-0502','SUR','ok',44],
                ].map(([id,st,cls,bat],i)=>(
                  <div key={i} style={{display:'grid',gridTemplateColumns:'auto 1fr auto auto', gap:8, padding:'6px 8px', border:'1px solid transparent', borderColor: i===0?'var(--danger)':'var(--line)', fontSize:10, alignItems:'center', background:i===0?'rgba(255,45,85,0.06)':'transparent'}}>
                    <span className={`dot ${cls} ${cls==='danger'?'pulse':''}`}/>
                    <span className="mono" style={{color:'var(--text)'}}>{id}</span>
                    <span className="mono" style={{color:bat<40?'var(--danger)':'var(--muted-2)'}}>{bat}%</span>
                    <span className="label" style={{color:cls==='danger'?'var(--danger)':cls==='amber'?'var(--amber)':cls==='ok'?'var(--ok)':'var(--accent)',fontSize:9}}>{st}</span>
                  </div>
                ))}
              </div>
              <div style={{marginTop:'auto', paddingTop:12, borderTop:'1px solid var(--line)'}}>
                <div className="label" style={{color:'var(--muted-2)'}}>FLEET ∑</div>
                <div className="display" style={{fontSize:22,color:'var(--accent)'}}>24<span style={{color:'var(--muted)',fontSize:14}}> / 32</span></div>
              </div>
            </div>

            {/* CENTER: tactical map */}
            <div className="mc-map">
              <div className="topo-soft"/>
              <div className="topo"/>
              <TacticalMap/>
            </div>

            {/* RIGHT: readouts */}
            <div className="mc-right">
              <div>
                <div className="label amber">◆ SELECTED UNIT</div>
                <div className="display" style={{fontSize:20, color:'var(--danger)', marginTop:8}}>DRN-0471</div>
                <div className="label" style={{color:'var(--muted)'}}>ENGAGED / AUTONOMOUS</div>
              </div>
              <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:8}}>
                <Readout k="ALT" v="1,247m" good/>
                <Readout k="SPD" v="94 kt"/>
                <Readout k="BAT" v="87%" good/>
                <Readout k="SIG" v="−42 dBm"/>
                <Readout k="TGT" v="2.4 km" warn/>
                <Readout k="ETA" v="T+0:42"/>
              </div>
              <div>
                <div className="label" style={{marginBottom:8}}>◆ TELEMETRY</div>
                <MiniGraph/>
              </div>
              <div>
                <div className="label" style={{marginBottom:8}}>◆ PAYLOAD</div>
                <div style={{fontSize:11,color:'var(--muted-2)', lineHeight:1.7}}>
                  <div style={{display:'flex',justifyContent:'space-between'}}><span>SENSOR.A</span><span style={{color:'var(--ok)'}}>ONLINE</span></div>
                  <div style={{display:'flex',justifyContent:'space-between'}}><span>SENSOR.B</span><span style={{color:'var(--ok)'}}>ONLINE</span></div>
                  <div style={{display:'flex',justifyContent:'space-between'}}><span>IR.CAM</span><span style={{color:'var(--amber)'}}>STANDBY</span></div>
                  <div style={{display:'flex',justifyContent:'space-between'}}><span>LIDAR</span><span style={{color:'var(--ok)'}}>ONLINE</span></div>
                </div>
              </div>
              <div style={{marginTop:'auto', display:'flex', gap:6}}>
                <button className="btn btn-ghost" style={{flex:1,padding:'10px 8px',fontSize:10}}>RECALL</button>
                <button className="btn" style={{flex:1,padding:'10px 8px',fontSize:10,background:'var(--danger)',color:'#fff',border:'1px solid var(--danger)'}}>ABORT</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Readout({k,v,good,warn}){
  const col = good?'var(--ok)': warn?'var(--amber)':'var(--text)';
  return (
    <div style={{border:'1px solid var(--line)', padding:'10px 10px', background:'rgba(5,10,15,0.6)'}}>
      <div className="label" style={{fontSize:9, color:'var(--muted)'}}>{k}</div>
      <div className="mono" style={{fontSize:14, color:col, marginTop:4, letterSpacing:'0.04em'}}>{v}</div>
    </div>
  );
}

function MiniGraph(){
  const pts = useM(()=>{
    let y = 40; const arr=[];
    for(let i=0;i<=40;i++){ y += (Math.random()-0.5)*8; y = Math.max(10,Math.min(60,y)); arr.push([i*6, y]); }
    return arr;
  },[]);
  const d = pts.map((p,i)=> (i?'L':'M') + p[0]+' '+p[1]).join(' ');
  return (
    <svg viewBox="0 0 240 70" style={{width:'100%', height:70, border:'1px solid var(--line)'}}>
      {[0,20,40,60].map(y=>(<line key={y} x1="0" y1={y} x2="240" y2={y} stroke="var(--accent)" strokeWidth="0.4" opacity="0.2"/>))}
      <path d={d} stroke="var(--accent)" fill="none" strokeWidth="1.2"/>
      <path d={d + ' L 240 70 L 0 70 Z'} fill="var(--accent)" opacity="0.12"/>
      <circle cx={pts[pts.length-1][0]} cy={pts[pts.length-1][1]} r="2.5" fill="var(--accent)"/>
    </svg>
  );
}

function TacticalMap(){
  // Drone paths
  const routes = [
    {d:'M 40 380 C 120 300, 220 340, 320 260 S 520 140, 640 180', cls:'accent'},
    {d:'M 60 80 C 180 120, 240 220, 380 200 S 600 280, 720 240', cls:'amber'},
    {d:'M 720 420 C 600 380, 480 420, 380 380 S 220 460, 80 440', cls:'ok'},
  ];
  const drones = [
    {x:320,y:260,id:'DRN-0471',cls:'danger',heading:45, alt:'1247'},
    {x:380,y:200,id:'DRN-0118',cls:'ok',heading:-20, alt:'980'},
    {x:380,y:380,id:'DRN-2044',cls:'accent',heading:180, alt:'640'},
    {x:540,y:160,id:'DRN-0889',cls:'amber',heading:270, alt:'2100'},
    {x:200,y:320,id:'DRN-1201',cls:'ok',heading:60, alt:'820'},
  ];
  const zones = [
    {cx:500,cy:280,r:80,lbl:'ZONE ALPHA · CLEAR', cls:'accent'},
    {cx:680,cy:380,r:55,lbl:'HOSTILE · H7', cls:'danger'},
    {cx:140,cy:160,r:48,lbl:'LZ-02', cls:'amber'},
  ];
  const colFor = c=> c==='danger'?'var(--danger)': c==='amber'?'var(--amber)': c==='ok'?'var(--ok)':'var(--accent)';
  return (
    <svg viewBox="0 0 780 460" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}>
      {/* Topo curves */}
      <g opacity="0.35">
        <path d="M 0 120 Q 200 100 400 140 T 780 160" stroke="var(--accent)" fill="none" strokeWidth="0.6"/>
        <path d="M 0 200 Q 200 180 400 220 T 780 240" stroke="var(--accent)" fill="none" strokeWidth="0.6"/>
        <path d="M 0 300 Q 200 280 400 320 T 780 340" stroke="var(--accent)" fill="none" strokeWidth="0.6"/>
        <path d="M 0 380 Q 200 360 400 400 T 780 420" stroke="var(--accent)" fill="none" strokeWidth="0.6"/>
      </g>
      {/* Zones */}
      {zones.map((z,i)=>(
        <g key={i}>
          <circle cx={z.cx} cy={z.cy} r={z.r} fill="none" stroke={colFor(z.cls)} strokeWidth="1" strokeDasharray="4 6" opacity="0.8"/>
          <circle cx={z.cx} cy={z.cy} r={z.r-12} fill={colFor(z.cls)} opacity="0.05"/>
          <text x={z.cx} y={z.cy - z.r - 6} fill={colFor(z.cls)} fontSize="9" fontFamily="IBM Plex Mono" letterSpacing="2" textAnchor="middle">{z.lbl}</text>
        </g>
      ))}
      {/* Routes */}
      {routes.map((r,i)=>(
        <g key={i}>
          <path d={r.d} stroke={colFor(r.cls)} strokeWidth="1.2" fill="none" strokeDasharray="6 4" opacity="0.7"/>
          <path d={r.d} stroke={colFor(r.cls)} strokeWidth="1.2" fill="none" opacity="0.3">
            <animate attributeName="stroke-dashoffset" from="0" to="-20" dur="1.2s" repeatCount="indefinite"/>
          </path>
        </g>
      ))}
      {/* Altitude rings / drones */}
      {drones.map((d,i)=>{
        const col = colFor(d.cls);
        return (
          <g key={i}>
            <circle cx={d.x} cy={d.y} r="14" fill="none" stroke={col} strokeWidth="1" opacity="0.35"/>
            <circle cx={d.x} cy={d.y} r="22" fill="none" stroke={col} strokeWidth="0.6" opacity="0.2"/>
            <g transform={`translate(${d.x} ${d.y}) rotate(${d.heading})`}>
              <path d="M 0 -7 L 5 5 L 0 2 L -5 5 Z" fill={col}/>
            </g>
            <rect x={d.x+16} y={d.y-14} width="72" height="26" fill="#03090E" stroke={col} strokeWidth="0.5" opacity="0.9"/>
            <text x={d.x+20} y={d.y-3} fill={col} fontSize="8" fontFamily="IBM Plex Mono">{d.id}</text>
            <text x={d.x+20} y={d.y+7} fill="var(--muted-2)" fontSize="7" fontFamily="IBM Plex Mono">ALT {d.alt}m</text>
          </g>
        );
      })}
      {/* Crosshair on selected */}
      <g>
        <line x1="320" y1="220" x2="320" y2="300" stroke="var(--danger)" strokeWidth="0.6" strokeDasharray="2 3"/>
        <line x1="280" y1="260" x2="360" y2="260" stroke="var(--danger)" strokeWidth="0.6" strokeDasharray="2 3"/>
        <rect x="302" y="242" width="36" height="36" stroke="var(--danger)" strokeWidth="1" fill="none"/>
      </g>
      {/* Scale */}
      <g transform="translate(20 430)">
        <line x1="0" y1="0" x2="80" y2="0" stroke="var(--accent)" strokeWidth="1"/>
        <line x1="0" y1="-3" x2="0" y2="3" stroke="var(--accent)"/>
        <line x1="40" y1="-3" x2="40" y2="3" stroke="var(--accent)"/>
        <line x1="80" y1="-3" x2="80" y2="3" stroke="var(--accent)"/>
        <text x="0" y="14" fill="var(--muted-2)" fontSize="8" fontFamily="IBM Plex Mono">0</text>
        <text x="38" y="14" fill="var(--muted-2)" fontSize="8" fontFamily="IBM Plex Mono">1KM</text>
        <text x="74" y="14" fill="var(--muted-2)" fontSize="8" fontFamily="IBM Plex Mono">2KM</text>
      </g>
      {/* Compass */}
      <g transform="translate(720 40)">
        <circle r="18" fill="#03090E" stroke="var(--accent)" strokeWidth="0.8" opacity="0.9"/>
        <text x="0" y="-22" fill="var(--accent)" fontSize="8" textAnchor="middle" fontFamily="IBM Plex Mono">N</text>
        <path d="M 0 -12 L 3 2 L 0 -2 L -3 2 Z" fill="var(--accent)"/>
      </g>
    </svg>
  );
}

// ---------- STATS ----------
function Stats(){
  return (
    <section id="ops" className="stats">
      <div className="hudgrid" style={{opacity:0.3}}/>
      <div className="sec-wrap" style={{position:'relative'}}>
        <div className="reveal" style={{marginBottom:40, display:'flex', justifyContent:'space-between', alignItems:'flex-end'}}>
          <div>
            <div className="kicker"><span className="label accent">◈ 05</span><span className="label">// OPERATIONAL RECORD</span></div>
            <h2 style={{fontSize:32}}>Deployed. Proven. Cleared.</h2>
          </div>
          <div className="label" style={{color:'var(--muted)'}}>LAST AUDIT · 14 APR 2026 · DoD-CL04</div>
        </div>
        <div className="stats-grid reveal">
          <div className="stat">
            <span className="tick">/ 01</span>
            <div className="v"><Counter to={10472} suffix="+"/></div>
            <div className="l">Drones Deployed</div>
          </div>
          <div className="stat">
            <span className="tick">/ 02</span>
            <div className="v"><Counter to={99.97} decimals={2} suffix="%"/></div>
            <div className="l">Fleet Uptime</div>
          </div>
          <div className="stat">
            <span className="tick">/ 03</span>
            <div className="v"><Counter to={142}/></div>
            <div className="l">Countries Active</div>
          </div>
          <div className="stat">
            <span className="tick">/ 04</span>
            <div className="v"><Counter to={3.24} decimals={2} suffix="M"/></div>
            <div className="l">Missions Flown</div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- PRICING ----------
function Pricing(){
  const tiers = [
    {
      name:'OPERATOR', price:'$4,800', per:'/ UNIT / MO',
      tag:'Individual operators & small teams',
      feats:[
        ['Up to 16 active drones', true],
        ['Standard telemetry (250ms)', true],
        ['Encrypted comms (AES-256)', true],
        ['Mission replay · 30 days', true],
        ['Swarm intelligence', false],
        ['Predictive maintenance', false],
        ['Dedicated command channel', false],
      ]
    },
    {
      name:'COMMANDER', price:'$12,400', per:'/ UNIT / MO', featured:true,
      tag:'Tactical teams & regional operations',
      feats:[
        ['Up to 256 active drones', true],
        ['Low-latency telemetry (60ms)', true],
        ['Post-quantum key rotation', true],
        ['Mission replay · unlimited', true],
        ['Swarm intelligence v4', true],
        ['Predictive maintenance', true],
        ['24/7 ops support', true],
      ]
    },
    {
      name:'ENTERPRISE', price:'CLASSIFIED', per:'CONTACT SALES',
      tag:'National deployments & defense',
      feats:[
        ['Unlimited fleet size', true],
        ['Sub-30ms edge telemetry', true],
        ['Dedicated crypto module', true],
        ['On-prem command core', true],
        ['Custom sensor integration', true],
        ['Embedded field engineers', true],
        ['DoD-CL04 / NATO compliant', true],
      ]
    },
  ];
  return (
    <section id="tiers" className="pricing">
      <div className="sec-wrap">
        <div className="sec-head reveal">
          <div>
            <div className="kicker"><span className="label accent">◈ 06</span><span className="label">// DEPLOYMENT TIERS</span></div>
            <h2>Three tiers of clearance.<br/>One chain of command.</h2>
          </div>
          <div className="sub">
            Tiering by operational scope, not feature gating. Every tier ships with the full encrypted stack.
          </div>
        </div>

        <div className="pgrid reveal">
          {tiers.map((t,i)=>(
            <div key={i} className={'pcard '+(t.featured?'featured':'')}>
              <span className="panel-corners"><i className="tr"/><i className="bl"/></span>
              <div>
                <div className="ptier">{t.name}</div>
                <div style={{fontSize:11, color:'var(--muted-2)', marginTop:6, letterSpacing:'0.05em'}}>{t.tag}</div>
              </div>
              <div className="price">
                <span className="amt" style={{color:t.featured?'var(--accent)':'var(--text)'}}>{t.price}</span>
                <span className="per">{t.per}</span>
              </div>
              <ul>
                {t.feats.map(([f,ok],j)=>(
                  <li key={j} style={{color:ok?'var(--muted-2)':'var(--muted)',opacity:ok?1:0.55}}>
                    <span style={{color: ok?'var(--accent)':'var(--muted)'}}>{ok?I.check:I.x}</span>
                    {f}
                  </li>
                ))}
              </ul>
              <button className={'btn pbtn '+(t.featured?'btn-primary':'btn-ghost')}>
                {t.name==='ENTERPRISE'?'Request Briefing':'Begin Deployment'} <span className="arr">▸</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- FOOTER ----------
function Footer(){
  const socials = [
    ['$ github','clone aerosynth/ops'],
    ['$ linkedin','connect --ent'],
    ['$ signal','chat +1.800.SKY'],
    ['$ matrix','join #ops.hq'],
  ];
  return (
    <footer id="docs">
      <div className="sec-wrap">
        <div className="fgrid">
          <div>
            <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:14}}>
              <LogoMark size={32}/>
              <div className="display" style={{fontSize:16, letterSpacing:'0.28em'}}>AEROSYNTH</div>
            </div>
            <div style={{fontSize:12, color:'var(--muted-2)',lineHeight:1.75, maxWidth:340}}>
              Autonomous fleet coordination for defense, logistics, and critical infrastructure.
              Cleared for export under EAR 99. Proud supporter of ITAR-compliant deployments.
            </div>
            <div className="tagline">◆ CLASSIFIED SYSTEMS — AUTHORIZED ACCESS ONLY</div>
          </div>
          <div>
            <h4>Platform</h4>
            <a href="#">Fleet OS</a>
            <a href="#">Mission Control</a>
            <a href="#">Swarm Runtime</a>
            <a href="#">Telemetry API</a>
            <a href="#">Field Kit SDK</a>
          </div>
          <div>
            <h4>Operations</h4>
            <a href="#">Deploy Now</a>
            <a href="#">Integrations</a>
            <a href="#">Clearance Levels</a>
            <a href="#">Audit & Compliance</a>
            <a href="#">Status Feed ↗</a>
          </div>
          <div>
            <h4>Comms // $ secure</h4>
            <div className="term" style={{display:'flex',flexDirection:'column',gap:6}}>
              {socials.map(([c,a],i)=>(
                <a key={i} href="#" className="term" style={{padding:'4px 0'}}>
                  <span className="p" style={{color:'var(--accent)'}}>{c}</span> <span className="cmd" style={{color:'var(--muted-2)'}}>{a}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="bot">
          <div>© 2026 AEROSYNTH SYSTEMS CORP · CAGE 7X2KL</div>
          <div style={{display:'flex',gap:20}}>
            <span>EAR.99 · ITAR-COMPLIANT</span>
            <span>BUILD 4.12.241 // STABLE</span>
            <span>◉ ALL SYSTEMS NOMINAL</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Hero, Features, MissionControl, Stats, Pricing, Footer });
