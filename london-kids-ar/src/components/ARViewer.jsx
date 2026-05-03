// src/components/ARViewer.jsx
// Bottom-sheet card: shows realistic 3D preview using model-viewer,
// with full PBR rendering. User can then tap "Open in AR Camera".

import { useEffect, useRef, useState, useCallback } from "react";
import { modelUrl, BASE_CDN } from "../data/arData";
import { useSpeech } from "../hooks/useSpeech";

export default function ARViewer({ item, onClose, onLaunchAR }) {
  const { speak, stop } = useSpeech();
  const mvRef           = useRef(null);
  const [tab, setTab]   = useState("view");    // view | info
  const [ready, setReady] = useState(false);
  const [loadPct, setLoadPct] = useState(0);

  const has3D    = !!item.glbPath;
  const src      = has3D ? modelUrl(item.glbPath) : null;
  const sndUrl   = item.soundPath ? `${BASE_CDN}/${item.soundPath}` : null;
  const soundRef = useRef(null);

  useEffect(() => {
    speak(`${item.name}! ${item.fact}`);
    return () => { stop(); if (soundRef.current) soundRef.current.pause(); };
  }, [item]);

  // Wire model-viewer progress
  useEffect(() => {
    const mv = mvRef.current; if (!mv) return;
    const onProg = e => {
      const p = Math.round((e.detail?.totalProgress ?? 0) * 100);
      setLoadPct(p);
      if (p >= 100) setReady(true);
    };
    const onLoad = () => { setReady(true); setLoadPct(100); };
    mv.addEventListener("progress", onProg);
    mv.addEventListener("load", onLoad);
    return () => { mv.removeEventListener("progress", onProg); mv.removeEventListener("load", onLoad); };
  }, [has3D]);

  const playSound = useCallback(() => {
    if (soundRef.current) { soundRef.current.pause(); soundRef.current = null; }
    if (sndUrl) {
      const a = new Audio(sndUrl); a.volume = 0.9; a.play().catch(() => {});
      soundRef.current = a;
    } else {
      speak(`${item.name}! ${item.sound}! ${item.fact}`);
    }
  }, [item, sndUrl, speak]);

  return (
    <div style={S.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={S.sheet}>
        {/* Drag pill */}
        <div style={S.pill} />

        {/* ── HEADER ── */}
        <div style={{ ...S.header, borderBottom:`2px solid ${item.color}38` }}>
          <div style={{ ...S.emojiBox, background:`${item.color}1A` }}>{item.emoji}</div>
          <div style={S.hdrInfo}>
            <div style={S.hdrName}>{item.name}</div>
            <div style={{ color:item.color, fontSize:"0.72rem", fontWeight:800 }}>
              {has3D ? "✦ Realistic 3D Model" : "✦ AR Ready"} · Ages {item.age}
            </div>
          </div>
          <button style={S.xBtn} onClick={onClose}>✕</button>
        </div>

        {/* ── TABS ── */}
        <div style={S.tabs}>
          {[["view","🌐 3D View"],["info","📖 Learn"]].map(([id,lbl]) => (
            <button key={id} onClick={() => setTab(id)} style={{
              ...S.tab,
              background: tab===id ? item.color : "transparent",
              color: tab===id ? "white" : "#555",
            }}>{lbl}</button>
          ))}
        </div>

        {/* ════════════════════════════════
             3D VIEW TAB
        ════════════════════════════════ */}
        {tab === "view" && (
          <div style={S.body}>
            {/* 3D model viewport */}
            <div style={S.viewport}>
              {/* Loading progress ring */}
              {!ready && (
                <div style={S.viewportLoader}>
                  <svg viewBox="0 0 56 56" style={{ width:56, height:56 }}>
                    <circle cx="28" cy="28" r="22" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="5"/>
                    <circle cx="28" cy="28" r="22" fill="none" stroke={item.color} strokeWidth="5"
                      strokeDasharray={`${loadPct*1.38} 138`} strokeLinecap="round"
                      transform="rotate(-90 28 28)" style={{ transition:"stroke-dasharray 0.3s" }}/>
                  </svg>
                  <div style={{ color:"white", fontFamily:"'Nunito',sans-serif", fontSize:"0.82rem", marginTop:"8px" }}>
                    {has3D ? `Loading 3D model… ${loadPct}%` : item.name}
                  </div>
                </div>
              )}

              {has3D ? (
                /*
                 * model-viewer: same exact attributes as Google uses.
                 * This renders the GLB with:
                 *   - PBR materials (metallic/roughness/normal maps)
                 *   - IBL lighting from neutral.hdr environment
                 *   - Real shadows
                 *   - DRACO decompression
                 *   - Animation playback
                 */
                <model-viewer
                  ref={mvRef}
                  src={src}
                  alt={item.name}
                  camera-controls
                  touch-action="pan-y"
                  auto-rotate
                  auto-rotate-delay="500"
                  rotation-per-second="22deg"
                  environment-image="https://modelviewer.dev/shared-assets/environments/neutral.hdr"
                  shadow-intensity="1"
                  shadow-softness="0.75"
                  exposure="1.2"
                  tone-mapping="aces"
                  camera-orbit="0deg 80deg 105%"
                  min-camera-orbit="auto auto 50%"
                  max-camera-orbit="auto auto 250%"
                  field-of-view="32deg"
                  style={{
                    width:"100%", height:"100%",
                    backgroundColor:"transparent",
                    "--poster-color":"transparent",
                    opacity: ready ? 1 : 0,
                    transition:"opacity 0.5s ease",
                  }}
                />
              ) : (
                /* Emoji with animated glow for non-3D items */
                <div style={S.emojiStage}>
                  <div style={{ fontSize:"7rem", lineHeight:1, filter:`drop-shadow(0 0 28px ${item.color}90)`, animation:"mvFloat 3s ease-in-out infinite" }}>
                    {item.emoji}
                  </div>
                </div>
              )}

              {/* Drag hint */}
              {ready && has3D && (
                <div style={S.dragHint}>👆 Drag to rotate · Pinch to zoom</div>
              )}
            </div>

            {/* ── AR LAUNCH BUTTON ── */}
            <button
              style={{ ...S.arLaunch, background:`linear-gradient(135deg, ${item.color}F0, ${item.color}99)` }}
              onClick={onLaunchAR}>
              <span style={{ fontSize:"2rem", flexShrink:0 }}>📷</span>
              <div style={{ flex:1, textAlign:"left" }}>
                <div style={{ fontWeight:900, fontSize:"1.05rem" }}>Open in AR Camera</div>
                <div style={{ opacity:0.82, fontSize:"0.73rem", marginTop:"2px" }}>
                  See {item.name} floating in your real space
                </div>
              </div>
              <span style={{ fontSize:"1.2rem", opacity:0.7, flexShrink:0 }}>→</span>
            </button>

            {/* Sound button */}
            <button style={S.soundBtn} onClick={playSound}>
              🔊 &nbsp;<span style={{ color: item.color }}>{item.sound}</span>
              &nbsp;— Tap to hear!
            </button>
          </div>
        )}

        {/* ════════════════════════════════
             INFO TAB
        ════════════════════════════════ */}
        {tab === "info" && (
          <div style={S.body}>
            <div style={{ ...S.factCard, borderLeft:`4px solid ${item.color}` }}>
              <div style={S.factLbl}>💡 Fun Fact</div>
              <div style={S.factTxt}>{item.fact}</div>
            </div>

            <div style={S.infoGrid}>
              {[
                { icon:item.emoji, val:item.name,        lbl:"Name" },
                { icon:"🎂",        val:`Ages ${item.age}`, lbl:"For" },
                { icon:"🔊",        val:item.sound,      lbl:"Sound",  accent:item.color },
                { icon:has3D?"✦":"✨", val:has3D?"Realistic 3D":"AR Ready", lbl:"Type", accent:item.color },
              ].map(c => (
                <div key={c.lbl} style={S.infoTile}>
                  <div style={{ fontSize:"1.5rem" }}>{c.icon}</div>
                  <div style={{ ...S.tileVal, color:c.accent||"white" }}>{c.val}</div>
                  <div style={S.tileLbl}>{c.lbl}</div>
                </div>
              ))}
            </div>

            <button
              style={{ ...S.arLaunch, background:`linear-gradient(135deg, ${item.color}F0, ${item.color}99)` }}
              onClick={onLaunchAR}>
              <span style={{ fontSize:"2rem", flexShrink:0 }}>📷</span>
              <div style={{ flex:1, textAlign:"left" }}>
                <div style={{ fontWeight:900, fontSize:"1.05rem" }}>Launch AR Camera</div>
                <div style={{ opacity:0.82, fontSize:"0.73rem" }}>
                  Float anywhere — walls, sky, air, anywhere you point!
                </div>
              </div>
              <span style={{ fontSize:"1.2rem", opacity:0.7 }}>→</span>
            </button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes mvSlide  { from{transform:translateY(100%)} to{transform:translateY(0)} }
        @keyframes mvDim    { from{opacity:0} to{opacity:1} }
        @keyframes mvSpin   { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes mvFloat  { 0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(-14px) scale(1.06)} }
      `}</style>
    </div>
  );
}

const S = {
  overlay: { position:"fixed",inset:0,zIndex:9000,background:"rgba(0,0,0,0.84)",backdropFilter:"blur(12px)",display:"flex",alignItems:"flex-end",justifyContent:"center",animation:"mvDim 0.25s ease" },
  sheet:   { background:"#0D0D1C",borderRadius:"28px 28px 0 0",width:"100%",maxWidth:"520px",maxHeight:"90vh",overflowY:"auto",border:"1px solid rgba(255,255,255,0.09)",animation:"mvSlide 0.38s cubic-bezier(0.34,1.56,0.64,1)",paddingBottom:"env(safe-area-inset-bottom,0px)" },
  pill:    { width:"40px",height:"4px",background:"rgba(255,255,255,0.14)",borderRadius:"2px",margin:"10px auto 0" },
  header:  { display:"flex",alignItems:"center",gap:"14px",padding:"16px 20px" },
  emojiBox:{ width:"54px",height:"54px",borderRadius:"16px",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"2rem" },
  hdrInfo: { flex:1 },
  hdrName: { fontFamily:"'Fredoka One',cursive",fontSize:"1.4rem",color:"white",lineHeight:1 },
  xBtn:    { width:"34px",height:"34px",borderRadius:"50%",background:"rgba(255,255,255,0.08)",border:"none",color:"#888",cursor:"pointer",fontSize:"1rem",flexShrink:0 },
  tabs:    { display:"flex",borderBottom:"1px solid rgba(255,255,255,0.07)" },
  tab:     { flex:1,padding:"11px 0",border:"none",cursor:"pointer",fontFamily:"'Fredoka One',cursive",fontSize:"0.9rem",transition:"all 0.2s" },
  body:    { padding:"16px 20px 28px",display:"flex",flexDirection:"column",gap:"12px" },

  viewport: {
    position:"relative", height:"290px", borderRadius:"22px",
    overflow:"hidden", background:"#080818",
    boxShadow:"inset 0 0 40px rgba(0,0,0,0.6)",
  },
  viewportLoader: {
    position:"absolute",inset:0,zIndex:5,
    display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",
    background:"#080818",
  },
  emojiStage: { width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center",background:"radial-gradient(ellipse at center, #12083A 0%, #080818 100%)" },
  dragHint: { position:"absolute",bottom:"10px",left:"50%",transform:"translateX(-50%)",background:"rgba(0,0,0,0.55)",backdropFilter:"blur(6px)",borderRadius:"14px",padding:"5px 14px",fontSize:"0.7rem",color:"rgba(255,255,255,0.7)",fontFamily:"'Nunito',sans-serif",whiteSpace:"nowrap",pointerEvents:"none" },

  arLaunch:{ display:"flex",alignItems:"center",gap:"14px",width:"100%",border:"none",borderRadius:"20px",padding:"18px 20px",cursor:"pointer",color:"white",boxShadow:"0 8px 30px rgba(0,0,0,0.4)",fontFamily:"'Nunito',sans-serif",transition:"transform 0.15s" },
  soundBtn:{ background:"rgba(255,255,255,0.06)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:"14px",padding:"12px",color:"white",fontFamily:"'Fredoka One',cursive",fontSize:"0.95rem",cursor:"pointer",width:"100%",transition:"background 0.2s" },

  factCard:{ background:"rgba(255,255,255,0.04)",borderRadius:"16px",padding:"14px 16px" },
  factLbl: { fontSize:"0.7rem",color:"#555",fontWeight:800,textTransform:"uppercase",letterSpacing:"1px",marginBottom:"6px" },
  factTxt: { color:"#ddd",fontFamily:"'Nunito',sans-serif",fontSize:"0.95rem",lineHeight:1.62 },
  infoGrid:{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"10px" },
  infoTile:{ background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.07)",borderRadius:"16px",padding:"14px",textAlign:"center" },
  tileVal: { fontFamily:"'Fredoka One',cursive",fontSize:"0.88rem",marginTop:"5px" },
  tileLbl: { fontSize:"0.62rem",color:"#444",marginTop:"3px" },
};
