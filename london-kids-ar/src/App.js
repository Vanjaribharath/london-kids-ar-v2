// src/App.js
import { useState, useEffect } from "react";
import { CATEGORIES, AR_ITEMS, getAllItems } from "./data/arData";
import ARViewer    from "./components/ARViewer";
import ARCameraView from "./components/ARCameraView";
import ItemCard    from "./components/ItemCard";
import TeacherPanel from "./components/TeacherPanel";
import ParticleField from "./components/ParticleField";

const SCHOOL = process.env.REACT_APP_SCHOOL_NAME || "London Kids";

export default function App() {
  const [screen,   setScreen]   = useState("home");   // home | learn
  const [cat,      setCat]      = useState("animals");
  const [preview,  setPreview]  = useState(null);     // ARViewer item
  const [arItem,   setArItem]   = useState(null);     // ARCameraView item
  const [teacher,  setTeacher]  = useState(false);
  const [search,   setSearch]   = useState("");
  const [showSrch, setShowSrch] = useState(false);
  const [stars,    setStars]    = useState(() => +( localStorage.getItem("lk_stars")    || 0));
  const [explored, setExplored] = useState(() => JSON.parse(localStorage.getItem("lk_explored") || "[]"));

  useEffect(() => { localStorage.setItem("lk_stars",    stars);              }, [stars]);
  useEffect(() => { localStorage.setItem("lk_explored", JSON.stringify(explored)); }, [explored]);

  function openItem(item) {
    setPreview(item);
    if (!explored.includes(item.id)) { setExplored(p=>[item.id,...p]); setStars(s=>s+1); }
  }
  function launchAR(item) { setPreview(null); setArItem(item); }

  const catDef  = CATEGORIES.find(c=>c.id===cat);
  const catItems = AR_ITEMS[cat] || [];
  const searchResults = search.trim().length > 1
    ? getAllItems().filter(i=>i.name.toLowerCase().includes(search.toLowerCase()))
    : null;
  const displayItems = searchResults || catItems;

  // Full-screen AR camera — no chrome
  if (arItem) return <ARCameraView item={arItem} onClose={()=>setArItem(null)} />;

  return (
    <div style={A.root}>
      <ParticleField />

      {/* ══ TOPBAR ══ */}
      <header style={A.topbar}>
        <button style={A.logoBtn} onClick={()=>{ setScreen("home"); setShowSrch(false); setSearch(""); }}>
          <div style={A.logoMark}>🦁</div>
          <div>
            <div style={A.logoMain}>{SCHOOL}</div>
            <div style={A.logoSub}>AR Preschool</div>
          </div>
        </button>

        <div style={{ display:"flex",alignItems:"center",gap:"8px" }}>
          <div style={A.starBadge}>⭐ {stars}</div>
          <button style={A.iconBtn} onClick={()=>{ setShowSrch(v=>!v); setSearch(""); if(!showSrch) setScreen("learn"); }}>🔍</button>
          <button style={A.teachBtn} onClick={()=>setTeacher(true)}>👩‍🏫</button>
        </div>
      </header>

      {/* ── Search bar ── */}
      {showSrch && (
        <div style={A.srchWrap}>
          <input autoFocus value={search} onChange={e=>setSearch(e.target.value)}
            placeholder="Search tiger, apple, letter A, circle..."
            style={A.srchInp} />
          {search && <button style={A.srchClear} onClick={()=>setSearch("")}>×</button>}
        </div>
      )}

      {/* ════════════════ HOME ════════════════ */}
      {screen==="home" && !showSrch && (
        <main style={A.main}>

          {/* Hero */}
          <div style={A.hero}>
            <div style={A.heroGlow1}/><div style={A.heroGlow2}/>
            <div style={A.heroFloats}>
              {"🦁🍎🐬🦋🚀🦒".split("").map((e,i)=>(
                <span key={i} style={{ animationDelay:`${i*0.55}s`,fontSize:"1.3rem",display:"inline-block" }}>{e}</span>
              ))}
            </div>
            <div style={{ position:"relative",zIndex:2 }}>
              <div style={A.heroBadge}>📍 Realistic 3D · Float anywhere · Real camera</div>
              <h1 style={A.heroTitle}>
                See Animals<br/>
                <span style={A.heroGrad}>in Real Life AR!</span>
              </h1>
              <p style={A.heroDesc}>
                Tap any animal or object → press <strong>Open in AR Camera</strong> → 
                a real, lifelike 3D model floats in front of you wherever you point. 
                Walls, sky, air — anywhere! 🌟
              </p>
              <button style={A.heroBtn} onClick={()=>setScreen("learn")}>
                🚀 Start Exploring
              </button>
            </div>
          </div>

          {/* Stats */}
          <div style={A.stats}>
            {[{icon:"📚",val:getAllItems().length,lbl:"Items"},{icon:"🎯",val:explored.length,lbl:"Explored"},{icon:"⭐",val:stars,lbl:"Stars"}].map(s=>(
              <div key={s.lbl} style={A.statCard}>
                <div style={{fontSize:"1.3rem"}}>{s.icon}</div>
                <div style={A.statVal}>{s.val}</div>
                <div style={A.statLbl}>{s.lbl}</div>
              </div>
            ))}
          </div>

          {/* Quick AR strip */}
          <div style={A.secHdr}><h2 style={A.secTitle}>📷 Try AR Now — Tap to Launch!</h2></div>
          <div style={A.arStrip}>
            {(AR_ITEMS.animals||[]).slice(0,8).map(item=>(
              <button key={item.id} style={A.arChip}
                onClick={()=>launchAR(item)}
                onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-5px) scale(1.06)"; e.currentTarget.style.borderColor=item.color+"80";}}
                onMouseLeave={e=>{e.currentTarget.style.transform="scale(1)"; e.currentTarget.style.borderColor="rgba(255,255,255,0.1)";}}>
                <div style={{fontSize:"2.2rem"}}>{item.emoji}</div>
                <div style={{fontFamily:"'Fredoka One',cursive",fontSize:"0.68rem",color:"#ccc",marginTop:"5px"}}>{item.name}</div>
                <div style={{fontSize:"0.58rem",color:item.color,fontWeight:800,marginTop:"2px"}}>📷 AR</div>
              </button>
            ))}
          </div>

          {/* Categories */}
          <div style={A.secHdr}><h2 style={A.secTitle}>📖 All Topics</h2></div>
          <div style={A.catGrid}>
            {CATEGORIES.map(c=>(
              <button key={c.id} style={A.catCard}
                onClick={()=>{ setCat(c.id); setScreen("learn"); }}
                onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-5px) scale(1.03)"; e.currentTarget.style.borderColor=c.color+"80";}}
                onMouseLeave={e=>{e.currentTarget.style.transform="scale(1)"; e.currentTarget.style.borderColor="rgba(255,255,255,0.08)";}}>
                <div style={{fontSize:"2.6rem",marginBottom:"8px"}}>{c.emoji}</div>
                <div style={{fontFamily:"'Fredoka One',cursive",fontSize:"0.88rem",color:c.color}}>{c.label}</div>
                <div style={{fontSize:"0.6rem",color:"#444",marginTop:"3px"}}>{AR_ITEMS[c.id]?.length} items</div>
              </button>
            ))}
          </div>

          {/* Recently explored */}
          {explored.length>0 && (<>
            <div style={A.secHdr}>
              <h2 style={A.secTitle}>⭐ Recently Explored</h2>
              <button style={A.clearBtn} onClick={()=>{setExplored([]);setStars(0);}}>Reset</button>
            </div>
            <div style={A.recentRow}>
              {explored.slice(0,10).map(id=>{
                const item=getAllItems().find(i=>i.id===id); if(!item) return null;
                return (
                  <button key={id} onClick={()=>openItem(item)} style={A.recentChip}
                    onMouseEnter={e=>e.currentTarget.style.borderColor=item.color}
                    onMouseLeave={e=>e.currentTarget.style.borderColor="rgba(255,255,255,0.1)"}>
                    <span style={{fontSize:"1.3rem"}}>{item.emoji}</span>
                    <span style={{fontFamily:"'Fredoka One',cursive",fontSize:"0.68rem",color:"#bbb"}}>{item.name}</span>
                  </button>
                );
              })}
            </div>
          </>)}

          <div style={{height:"24px"}}/>
        </main>
      )}

      {/* ════════════════ LEARN ════════════════ */}
      {(screen==="learn"||showSrch) && (
        <main style={A.main}>
          {/* Cat tabs */}
          {!searchResults && (
            <div style={A.catTabs}>
              {CATEGORIES.map(c=>(
                <button key={c.id} onClick={()=>setCat(c.id)} style={{
                  ...A.catTab,
                  background: cat===c.id ? `linear-gradient(135deg,${c.color},${c.color}BB)` : "rgba(255,255,255,0.06)",
                  color: cat===c.id ? "white" : "#666",
                  boxShadow: cat===c.id ? `0 4px 14px ${c.color}40` : "none",
                  border: cat===c.id ? "none" : "1px solid rgba(255,255,255,0.08)",
                }}>
                  {c.emoji} {c.label}
                </button>
              ))}
            </div>
          )}

          <div style={A.learnHdr}>
            {searchResults
              ? <h2 style={A.learnTitle}>🔍 "{search}"</h2>
              : <h2 style={{...A.learnTitle,color:catDef?.color}}>{catDef?.emoji} {catDef?.label}</h2>
            }
            <span style={A.learnCount}>{displayItems.length} items</span>
          </div>

          {displayItems.length>0 ? (
            <div style={A.grid}>
              {displayItems.map(item=>(
                <ItemCard key={item.id} item={item} onSelect={openItem}/>
              ))}
            </div>
          ) : (
            <div style={A.empty}>
              <div style={{fontSize:"3rem"}}>🔍</div>
              <div style={{fontFamily:"'Fredoka One',cursive",color:"#444",fontSize:"1.1rem",marginTop:"10px"}}>Nothing found for "{search}"</div>
            </div>
          )}
          <div style={{height:"24px"}}/>
        </main>
      )}

      {/* ── Bottom Nav ── */}
      <nav style={A.nav}>
        {[
          {lbl:"Home",   icon:"🏠", fn:()=>{setScreen("home");setShowSrch(false);setSearch("");}},
          {lbl:"Animals",icon:"🦁", fn:()=>{setScreen("learn");setCat("animals");setShowSrch(false);}},
          {lbl:"Fruits", icon:"🍎", fn:()=>{setScreen("learn");setCat("fruits"); setShowSrch(false);}},
          {lbl:"Numbers",icon:"🔢", fn:()=>{setScreen("learn");setCat("numbers");setShowSrch(false);}},
          {lbl:"Teacher",icon:"👩‍🏫",fn:()=>setTeacher(true)},
        ].map(n=>(
          <button key={n.lbl} style={A.navBtn} onClick={n.fn}>
            <span style={{fontSize:"1.35rem"}}>{n.icon}</span>
            <span style={{fontSize:"0.58rem",color:"#555",marginTop:"2px"}}>{n.lbl}</span>
          </button>
        ))}
      </nav>

      {/* ── Modals ── */}
      {preview  && <ARViewer     item={preview}  onClose={()=>setPreview(null)} onLaunchAR={()=>launchAR(preview)} />}
      {teacher  && <TeacherPanel onClose={()=>setTeacher(false)} />}

      <style>{CSS}</style>
    </div>
  );
}

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@400;600;700;800;900&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
  :root{color-scheme:dark}
  body{background:#080814;overflow-x:hidden}
  ::-webkit-scrollbar{width:3px;height:3px}
  ::-webkit-scrollbar-thumb{background:#1E1840;border-radius:4px}
  @keyframes hFloat{0%,100%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(-18px) rotate(6deg)}}
`;

const A = {
  root:{ minHeight:"100vh",background:"#080814",color:"white",fontFamily:"'Nunito',sans-serif",position:"relative",overflowX:"hidden",paddingBottom:"76px" },
  topbar:{ position:"sticky",top:0,zIndex:100,height:"62px",background:"rgba(8,8,20,0.95)",backdropFilter:"blur(20px)",borderBottom:"1px solid rgba(255,255,255,0.06)",display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 14px" },
  logoBtn:{ background:"none",border:"none",cursor:"pointer",display:"flex",alignItems:"center",gap:"10px" },
  logoMark:{ width:"38px",height:"38px",borderRadius:"12px",background:"linear-gradient(135deg,#FF6B35,#6C3FCF)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.3rem",boxShadow:"0 3px 12px rgba(108,63,207,0.5)" },
  logoMain:{ fontFamily:"'Fredoka One',cursive",fontSize:"1.1rem",color:"white",lineHeight:1 },
  logoSub: { fontSize:"0.6rem",color:"#6C3FCF",fontWeight:800,letterSpacing:"1px",textTransform:"uppercase" },
  starBadge:{ background:"linear-gradient(135deg,#F39C12,#E67E22)",borderRadius:"20px",padding:"5px 11px",fontFamily:"'Fredoka One',cursive",fontSize:"0.9rem",boxShadow:"0 2px 8px rgba(243,156,18,0.4)" },
  iconBtn:{ background:"rgba(255,255,255,0.08)",border:"none",borderRadius:"50%",width:"34px",height:"34px",cursor:"pointer",fontSize:"0.9rem",display:"flex",alignItems:"center",justifyContent:"center" },
  teachBtn:{ background:"linear-gradient(135deg,#27AE60,#2ECC71)",border:"none",borderRadius:"12px",padding:"5px 12px",cursor:"pointer",fontSize:"1rem",boxShadow:"0 2px 8px rgba(39,174,96,0.4)" },
  srchWrap:{ padding:"10px 14px",background:"rgba(8,8,20,0.97)",borderBottom:"1px solid rgba(255,255,255,0.06)",position:"relative" },
  srchInp:{ width:"100%",background:"rgba(255,255,255,0.07)",border:"2px solid rgba(108,63,207,0.4)",borderRadius:"14px",padding:"11px 36px 11px 16px",color:"white",fontFamily:"'Nunito',sans-serif",fontSize:"0.95rem",outline:"none" },
  srchClear:{ position:"absolute",right:"22px",top:"50%",transform:"translateY(-50%)",background:"none",border:"none",color:"#666",cursor:"pointer",fontSize:"1.4rem" },

  main:{ position:"relative",zIndex:1 },

  hero:{ position:"relative",overflow:"hidden",margin:"14px",borderRadius:"24px",background:"linear-gradient(135deg,#0C0730 0%,#180A40 50%,#0C1A42 100%)",border:"1px solid rgba(108,63,207,0.25)",padding:"34px 22px 38px",minHeight:"290px" },
  heroGlow1:{ position:"absolute",top:"-50px",right:"-50px",width:"200px",height:"200px",borderRadius:"50%",background:"radial-gradient(ellipse,rgba(108,63,207,0.45),transparent 70%)",pointerEvents:"none" },
  heroGlow2:{ position:"absolute",bottom:"-40px",left:"8%",width:"170px",height:"170px",borderRadius:"50%",background:"radial-gradient(ellipse,rgba(255,107,53,0.3),transparent 70%)",pointerEvents:"none" },
  heroFloats:{ position:"absolute",top:"10px",right:"10px",display:"flex",flexWrap:"wrap",gap:"5px",width:"78px",opacity:0.28,animation:"hFloat 4s ease-in-out infinite" },
  heroBadge:{ display:"inline-block",background:"rgba(108,63,207,0.3)",border:"1px solid rgba(108,63,207,0.5)",borderRadius:"20px",padding:"5px 14px",fontSize:"0.73rem",fontWeight:700,color:"#A78BFA",marginBottom:"12px" },
  heroTitle:{ fontFamily:"'Fredoka One',cursive",fontSize:"clamp(1.9rem,6vw,2.9rem)",color:"white",lineHeight:1.1,marginBottom:"12px" },
  heroGrad:{ background:"linear-gradient(135deg,#FF6B35,#FF85C2,#6C3FCF)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text" },
  heroDesc:{ color:"rgba(255,255,255,0.62)",fontSize:"0.9rem",lineHeight:1.62,marginBottom:"22px",maxWidth:"340px" },
  heroBtn:{ background:"linear-gradient(135deg,#6C3FCF,#FF6B35)",border:"none",borderRadius:"16px",padding:"13px 26px",color:"white",cursor:"pointer",fontFamily:"'Fredoka One',cursive",fontSize:"1.05rem",boxShadow:"0 6px 20px rgba(108,63,207,0.5)" },

  stats:{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"10px",margin:"14px" },
  statCard:{ background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.07)",borderRadius:"16px",padding:"14px 10px",textAlign:"center" },
  statVal:{ fontFamily:"'Fredoka One',cursive",fontSize:"1.5rem",color:"white",marginTop:"4px" },
  statLbl:{ fontSize:"0.62rem",color:"#444",marginTop:"2px",fontWeight:700 },

  secHdr:{ display:"flex",alignItems:"center",justifyContent:"space-between",padding:"18px 14px 10px" },
  secTitle:{ fontFamily:"'Fredoka One',cursive",fontSize:"1.15rem",color:"#ccc" },
  clearBtn:{ background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:"8px",padding:"4px 10px",color:"#555",cursor:"pointer",fontSize:"0.74rem" },

  arStrip:{ display:"flex",gap:"10px",overflowX:"auto",padding:"0 14px 6px",scrollbarWidth:"none" },
  arChip:{ flexShrink:0,background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:"18px",padding:"14px 12px",cursor:"pointer",textAlign:"center",width:"88px",transition:"all 0.22s cubic-bezier(0.34,1.56,0.64,1)",boxShadow:"0 3px 12px rgba(0,0,0,0.4)" },

  catGrid:{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(120px,1fr))",gap:"10px",padding:"0 14px 16px" },
  catCard:{ background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:"20px",padding:"18px 10px 14px",cursor:"pointer",textAlign:"center",transition:"all 0.22s cubic-bezier(0.34,1.56,0.64,1)",boxShadow:"0 2px 8px rgba(0,0,0,0.4)" },

  recentRow:{ display:"flex",gap:"8px",overflowX:"auto",padding:"0 14px 4px",scrollbarWidth:"none" },
  recentChip:{ flexShrink:0,background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:"14px",padding:"9px 12px",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:"3px",transition:"border-color 0.2s" },

  catTabs:{ display:"flex",gap:"7px",overflowX:"auto",padding:"12px 14px",scrollbarWidth:"none" },
  catTab:{ flexShrink:0,padding:"7px 14px",border:"none",borderRadius:"20px",cursor:"pointer",fontFamily:"'Fredoka One',cursive",fontSize:"0.82rem",transition:"all 0.2s" },
  learnHdr:{ display:"flex",alignItems:"center",justifyContent:"space-between",padding:"2px 14px 12px" },
  learnTitle:{ fontFamily:"'Fredoka One',cursive",fontSize:"1.3rem",color:"white" },
  learnCount:{ background:"rgba(255,255,255,0.07)",borderRadius:"10px",padding:"2px 10px",fontSize:"0.72rem",color:"#666" },
  grid:{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(120px,1fr))",gap:"10px",padding:"0 14px 20px" },
  empty:{ textAlign:"center",padding:"60px 20px",display:"flex",flexDirection:"column",alignItems:"center" },

  nav:{ position:"fixed",bottom:0,left:0,right:0,background:"rgba(8,8,20,0.97)",backdropFilter:"blur(20px)",borderTop:"1px solid rgba(255,255,255,0.06)",display:"flex",alignItems:"center",height:"70px",paddingBottom:"env(safe-area-inset-bottom,0px)",zIndex:200 },
  navBtn:{ flex:1,background:"none",border:"none",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"100%",gap:"2px",fontFamily:"'Nunito',sans-serif",fontWeight:700,color:"white" },
};
