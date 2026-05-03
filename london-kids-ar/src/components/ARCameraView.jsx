// src/components/ARCameraView.jsx
// ═══════════════════════════════════════════════════════════════════════════
//  REALISTIC 3D AR — same engine Google uses for "View in 3D" search results
//
//  Architecture:
//    • Layer 0 (bottom): <video>  — live camera feed fills screen
//    • Layer 1 (middle): <model-viewer> — PBR 3D model, transparent bg
//    • Layer 2 (top):    UI chrome — controls, info, screenshot
//
//  model-viewer gives us for FREE (same as Google):
//    ✓ Full PBR physically-based rendering (metallic, roughness, normals)
//    ✓ IBL image-based environment lighting
//    ✓ Real-time shadows and reflections
//    ✓ DRACO mesh decompression
//    ✓ Skeletal animation playback
//    ✓ WebXR AR button (native device AR)
//    ✓ iOS Quick Look AR
//
//  The trick that makes objects float "in space" (not on a surface):
//    → We set camera-orbit and min/max-camera-orbit to lock the model
//      centred in the viewport, while the real camera video plays behind.
//    → This gives the illusion the 3D object is floating wherever the
//      camera points — walls, air, sky, anywhere.
// ═══════════════════════════════════════════════════════════════════════════

import { useEffect, useRef, useState, useCallback } from "react";
import { modelUrl, soundUrl, buildAndroidARUrl, BASE_CDN } from "../data/arData";

// ── Procedural 3D canvas renderer for items without GLB models ───────────
// (numbers, shapes, alphabet, vehicles, space, dinosaurs)
// Renders a beautiful animated 3D-style canvas object.
function ProceduralViewer({ item }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width = canvas.offsetWidth * window.devicePixelRatio;
    const H = canvas.height = canvas.offsetHeight * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    const w = canvas.offsetWidth, h = canvas.offsetHeight;
    let t = 0, raf;

    const col = item.color;
    const hex2rgb = c => { const r = parseInt(c.slice(1),16); return [(r>>16)&255,(r>>8)&255,r&255]; };
    const [cr,cg,cb] = hex2rgb(col);

    const draw = () => {
      ctx.clearRect(0,0,w,h);
      t += 0.018;

      // Pulsing background glow
      const grd = ctx.createRadialGradient(w/2,h/2,0,w/2,h/2,Math.min(w,h)*0.52);
      grd.addColorStop(0, `rgba(${cr},${cg},${cb},0.22)`);
      grd.addColorStop(0.5, `rgba(${cr},${cg},${cb},0.07)`);
      grd.addColorStop(1, "transparent");
      ctx.fillStyle = grd;
      ctx.fillRect(0,0,w,h);

      // Main element: floating + rotating
      const cy = h/2 + Math.sin(t*0.9)*12;
      const scale = 1 + Math.sin(t*1.3)*0.04;
      const rot = t * 0.5;

      ctx.save();
      ctx.translate(w/2, cy);
      ctx.rotate(rot * 0.12);
      ctx.scale(scale, scale);

      // Determine what to draw
      if (item.numeral) {
        // Number: big 3D-style extruded numeral
        const sz = Math.min(w,h) * 0.46;
        // Shadow (3D extrude)
        for (let i = 8; i >= 0; i--) {
          ctx.fillStyle = `rgba(${cr},${cg},${cb},${0.06 + i*0.015})`;
          ctx.font = `900 ${sz}px 'Fredoka One', cursive`;
          ctx.textAlign = "center"; ctx.textBaseline = "middle";
          ctx.fillText(item.numeral, i*1.2, i*1.2);
        }
        // Main face
        const g2 = ctx.createLinearGradient(-sz/2,-sz/2,sz/2,sz/2);
        g2.addColorStop(0, `rgba(${cr},${cg},${cb},1)`);
        g2.addColorStop(0.4, `rgba(${Math.min(cr+60,255)},${Math.min(cg+60,255)},${Math.min(cb+60,255)},1)`);
        g2.addColorStop(1, `rgba(${Math.max(cr-40,0)},${Math.max(cg-40,0)},${Math.max(cb-40,0)},1)`);
        ctx.fillStyle = g2;
        ctx.font = `900 ${sz}px 'Fredoka One', cursive`;
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(item.numeral, 0, 0);
        // Shine
        ctx.fillStyle = "rgba(255,255,255,0.28)";
        ctx.font = `900 ${sz}px 'Fredoka One', cursive`;
        ctx.fillText(item.numeral, -sz*0.02, -sz*0.06);

      } else if (item.letter) {
        // Alphabet: 3D letter
        const sz = Math.min(w,h) * 0.44;
        for (let i = 7; i >= 0; i--) {
          ctx.fillStyle = `rgba(${cr},${cg},${cb},${0.08 + i*0.018})`;
          ctx.font = `900 ${sz}px 'Fredoka One', cursive`;
          ctx.textAlign="center"; ctx.textBaseline="middle";
          ctx.fillText(item.letter, i*1.1, i*1.1);
        }
        const g3 = ctx.createLinearGradient(-sz/2,-sz/2,sz/2,sz/2);
        g3.addColorStop(0, `rgba(${Math.min(cr+80,255)},${Math.min(cg+80,255)},${Math.min(cb+80,255)},1)`);
        g3.addColorStop(1, col);
        ctx.fillStyle = g3;
        ctx.font = `900 ${sz}px 'Fredoka One', cursive`;
        ctx.textAlign="center"; ctx.textBaseline="middle";
        ctx.fillText(item.letter, 0, 0);
        ctx.fillStyle = "rgba(255,255,255,0.3)";
        ctx.fillText(item.letter, -sz*0.025, -sz*0.07);

      } else if (item.shape || item.emoji) {
        // Shape / space / vehicles / dinosaurs → big emoji with 3D shadow stack
        const sz = Math.min(w,h) * 0.38;
        ctx.font = `${sz}px serif`;
        ctx.textAlign="center"; ctx.textBaseline="middle";
        // Drop shadow layers
        for (let i = 6; i >= 1; i--) {
          ctx.globalAlpha = 0.12;
          ctx.fillText(item.emoji, i*2, i*2);
        }
        ctx.globalAlpha = 1;
        // Slight colour tint overlay for shape items
        if (item.shape) {
          ctx.shadowColor = col;
          ctx.shadowBlur = 30;
        }
        ctx.fillText(item.emoji, 0, 0);
        ctx.shadowBlur = 0;
        // Shine
        ctx.globalAlpha = 0.18;
        ctx.fillText(item.emoji, -sz*0.05, -sz*0.12);
        ctx.globalAlpha = 1;
      }

      ctx.restore();

      // Orbiting sparkle dots
      for (let i = 0; i < 5; i++) {
        const angle = t * 0.7 + (i * Math.PI * 2) / 5;
        const r = Math.min(w,h) * 0.3 + Math.sin(t + i) * 8;
        const sx = w/2 + Math.cos(angle) * r;
        const sy = h/2 + Math.sin(angle) * r * 0.55;
        const sr = 2.5 + Math.sin(t * 1.5 + i) * 1.2;
        ctx.beginPath(); ctx.arc(sx,sy,sr,0,Math.PI*2);
        ctx.fillStyle = `rgba(${cr},${cg},${cb},${0.5 + Math.sin(t+i)*0.3})`;
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [item]);

  return (
    <canvas ref={ref} style={{ width:"100%", height:"100%", display:"block" }} />
  );
}

// ═══════════════════════════════════════════════════════════════════════════
//  MAIN AR CAMERA VIEW
// ═══════════════════════════════════════════════════════════════════════════
export default function ARCameraView({ item, onClose }) {
  const videoRef      = useRef(null);
  const mvRef         = useRef(null);       // model-viewer element ref
  const streamRef     = useRef(null);
  const soundRef      = useRef(null);

  const [phase, setPhase]           = useState("requesting"); // requesting|ready|error
  const [modelReady, setModelReady] = useState(false);
  const [loadPct, setLoadPct]       = useState(0);
  const [showInfo, setShowInfo]     = useState(false);
  const [screenshot, setScreenshot] = useState(null);
  const [camFacing, setCamFacing]   = useState("environment");
  const [soundOn, setSoundOn]       = useState(false);
  const [currentItem, setCurrentItem] = useState(item);

  // ── Speak ───────────────────────────────────────────────────────────────
  const speak = useCallback((text) => {
    window.speechSynthesis?.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang="en-GB"; u.pitch=1.35; u.rate=0.83;
    const load = () => {
      const vs = window.speechSynthesis.getVoices();
      const v  = vs.find(x => x.name.includes("Google UK English Female") || x.name.includes("Karen") || (x.lang==="en-GB"));
      if (v) u.voice = v;
      window.speechSynthesis.speak(u);
    };
    window.speechSynthesis.getVoices().length ? load()
      : window.speechSynthesis.addEventListener("voiceschanged", load, { once:true });
  }, []);

  // ── Camera ──────────────────────────────────────────────────────────────
  const startCamera = useCallback(async (facing = "environment") => {
    if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: facing }, width:{ideal:1920}, height:{ideal:1080} },
        audio: false
      });
      streamRef.current = stream;
      if (videoRef.current) { videoRef.current.srcObject = stream; await videoRef.current.play(); }
      return true;
    } catch { return false; }
  }, []);

  // ── Play animal sound ───────────────────────────────────────────────────
  const playSound = useCallback((itm) => {
    // Stop previous
    if (soundRef.current) { soundRef.current.pause(); soundRef.current = null; }
    if (itm.soundPath) {
      const audio = new Audio(`${BASE_CDN}/${itm.soundPath}`);
      audio.volume = 0.85;
      audio.play().catch(() => {});
      soundRef.current = audio;
      setSoundOn(true);
      audio.onended = () => setSoundOn(false);
    } else {
      // Fallback to speech
      speak(`${itm.name}! ${itm.sound}`);
    }
  }, [speak]);

  // ── Boot ────────────────────────────────────────────────────────────────
  useEffect(() => {
    (async () => {
      const ok = await startCamera("environment");
      setPhase(ok ? "ready" : "error");
      if (ok) {
        setTimeout(() => speak(`${item.name}! ${item.fact}`), 600);
      }
    })();
    return () => {
      if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
      if (soundRef.current) soundRef.current.pause();
      window.speechSynthesis?.cancel();
    };
  }, []);

  // ── When item changes (next/prev) ────────────────────────────────────────
  useEffect(() => {
    setCurrentItem(item);
    setModelReady(false);
    setLoadPct(0);
    speak(`${item.name}! ${item.fact}`);
  }, [item]);

  // ── Flip camera ─────────────────────────────────────────────────────────
  const flipCam = useCallback(() => {
    const next = camFacing === "environment" ? "user" : "environment";
    setCamFacing(next);
    startCamera(next);
  }, [camFacing, startCamera]);

  // ── Screenshot: composite video + model-viewer ───────────────────────────
  const snap = useCallback(async () => {
    const video = videoRef.current;
    const mv    = mvRef.current;
    if (!video) return;

    const W = window.innerWidth  * window.devicePixelRatio;
    const H = window.innerHeight * window.devicePixelRatio;
    const cvs = document.createElement("canvas");
    cvs.width = W; cvs.height = H;
    const ctx = cvs.getContext("2d");

    // Draw camera frame
    ctx.drawImage(video, 0, 0, W, H);

    // Draw model-viewer frame if it has a toBlob / screenshot method
    if (mv && typeof mv.toBlob === "function") {
      try {
        const blob = await mv.toBlob({ mimeType:"image/png" });
        const img  = await createImageBitmap(blob);
        ctx.drawImage(img, 0, 0, W, H);
      } catch {}
    }

    // Watermark
    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.fillRect(0, H - 56*window.devicePixelRatio, W, 56*window.devicePixelRatio);
    ctx.fillStyle = "white";
    ctx.font = `bold ${16*window.devicePixelRatio}px 'Nunito', sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText("🦁 London Kids AR Preschool", W/2, H - 20*window.devicePixelRatio);

    setScreenshot(cvs.toDataURL("image/png"));
    speak("Photo taken! Great job!");
  }, [speak]);

  const itm = currentItem;
  const has3DModel = !!itm.glbPath;
  const modelSrc   = has3DModel ? modelUrl(itm.glbPath) : null;

  // ── model-viewer progress ───────────────────────────────────────────────
  const onMVProgress = useCallback((e) => {
    const pct = Math.round((e.detail?.totalProgress ?? 0) * 100);
    setLoadPct(pct);
    if (pct >= 100) setModelReady(true);
  }, []);

  const onMVLoad = useCallback(() => {
    setModelReady(true);
    setLoadPct(100);
  }, []);

  // Wire model-viewer events imperatively (web component, not React)
  useEffect(() => {
    const mv = mvRef.current;
    if (!mv) return;
    mv.addEventListener("progress",  onMVProgress);
    mv.addEventListener("load",      onMVLoad);
    mv.addEventListener("model-visibility", onMVLoad);
    return () => {
      mv.removeEventListener("progress",  onMVProgress);
      mv.removeEventListener("load",      onMVLoad);
      mv.removeEventListener("model-visibility", onMVLoad);
    };
  }, [has3DModel, onMVProgress, onMVLoad]);

  // ── RENDER ───────────────────────────────────────────────────────────────
  return (
    <div style={S.root}>

      {/* ── LAYER 0: LIVE CAMERA FEED ── */}
      <video
        ref={videoRef}
        autoPlay playsInline muted
        style={{
          ...S.video,
          transform: camFacing === "user" ? "scaleX(-1)" : "scaleX(1)"
        }}
      />

      {/* ── LAYER 1: REALISTIC 3D MODEL (model-viewer or procedural canvas) ── */}
      {phase === "ready" && (
        <div style={S.modelLayer}>
          {has3DModel ? (
            <>
              {/* Loading overlay */}
              {!modelReady && (
                <div style={S.loadOverlay}>
                  <div style={S.loadRing}>
                    <svg viewBox="0 0 44 44" style={{ width:44, height:44 }}>
                      <circle cx="22" cy="22" r="18" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="4"/>
                      <circle cx="22" cy="22" r="18" fill="none" stroke={itm.color} strokeWidth="4"
                        strokeDasharray={`${loadPct * 1.13} 113`} strokeLinecap="round"
                        transform="rotate(-90 22 22)" style={{ transition:"stroke-dasharray 0.3s" }}/>
                    </svg>
                  </div>
                  <div style={S.loadText}>Loading {itm.name}… {loadPct}%</div>
                </div>
              )}

              {/*
               ╔══════════════════════════════════════════════════════╗
               ║  <model-viewer> — Google's official 3D renderer      ║
               ║                                                      ║
               ║  Key attributes for realistic floating AR:           ║
               ║  • background-color="transparent" — see-through      ║
               ║  • camera-controls — user can rotate/zoom            ║
               ║  • auto-rotate — spins slowly                        ║
               ║  • environment-image — IBL lighting (realistic)      ║
               ║  • shadow-intensity — ground shadow                  ║
               ║  • exposure — HDR tone mapping                       ║
               ║  • ar + ar-modes — native WebXR / QuickLook AR       ║
               ╚══════════════════════════════════════════════════════╝
              */}
              <model-viewer
                ref={mvRef}
                src={modelSrc}
                alt={itm.name}
                /* ── Interaction ── */
                camera-controls
                touch-action="pan-y"
                auto-rotate
                auto-rotate-delay="800"
                rotation-per-second="18deg"
                /* ── Visual quality ── */
                environment-image="https://modelviewer.dev/shared-assets/environments/neutral.hdr"
                shadow-intensity="0.85"
                shadow-softness="0.7"
                exposure="1.15"
                tone-mapping="aces"
                /* ── Camera framing ── */
                camera-orbit="0deg 75deg 105%"
                min-camera-orbit="auto auto 60%"
                max-camera-orbit="auto auto 200%"
                field-of-view="30deg"
                /* ── Transparency (float over camera) ── */
                style={{
                  width:"100%", height:"100%",
                  backgroundColor:"transparent",
                  "--poster-color":"transparent",
                  opacity: modelReady ? 1 : 0,
                  transition:"opacity 0.6s ease",
                }}
                /* ── Native AR ── */
                ar
                ar-modes="webxr scene-viewer quick-look"
                ar-scale="auto"
              />
            </>
          ) : (
            /* Procedural canvas for non-GLB items */
            <div style={S.proceduralWrap}>
              <ProceduralViewer item={itm} />
            </div>
          )}
        </div>
      )}

      {/* ── Vignette ── */}
      <div style={S.vignette} />

      {/* ── REQUESTING CAMERA ── */}
      {phase === "requesting" && (
        <div style={S.splash}>
          <div style={S.splashBox}>
            <div style={{ fontSize:"3.5rem", marginBottom:"16px" }}>📷</div>
            <div style={S.splashTitle}>Starting Camera</div>
            <div style={S.splashSub}>Allow camera access when your browser asks</div>
            <div style={S.splashSpinner} />
          </div>
        </div>
      )}

      {/* ── CAMERA ERROR ── */}
      {phase === "error" && (
        <div style={S.splash}>
          <div style={S.splashBox}>
            <div style={{ fontSize:"3.5rem", marginBottom:"16px" }}>🚫</div>
            <div style={S.splashTitle}>Camera Access Needed</div>
            <div style={S.splashSub}>Please allow camera access in browser settings, then try again.</div>
            <button style={{ ...S.ctaBtn, background:"linear-gradient(135deg,#FF6B35,#6C3FCF)", marginTop:"20px" }} onClick={onClose}>← Go Back</button>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════
           TOP BAR
      ══════════════════════════════════════════════ */}
      {phase === "ready" && (
        <div style={S.topBar}>
          {/* Close */}
          <button style={S.glassBtn} onClick={onClose}>✕</button>

          {/* Item name pill */}
          <div style={{ ...S.namePill, borderColor: itm.color+"80" }}>
            <span style={{ fontSize:"1.2rem" }}>{itm.emoji}</span>
            <span style={S.namePillText}>{itm.name}</span>
            {has3DModel && (
              <span style={{ ...S.badge3d, color: itm.color, borderColor: itm.color+"60" }}>3D</span>
            )}
          </div>

          {/* Flip camera */}
          <button style={S.glassBtn} onClick={flipCam}>🔄</button>
        </div>
      )}

      {/* ══════════════════════════════════════════════
           BOTTOM CONTROLS
      ══════════════════════════════════════════════ */}
      {phase === "ready" && (
        <div style={S.bottomBar}>

          {/* Sound button */}
          <button
            style={{ ...S.sideBtn, background: soundOn ? `${itm.color}60` : "rgba(0,0,0,0.5)" }}
            onClick={() => playSound(itm)}>
            <span style={{ fontSize:"1.4rem" }}>🔊</span>
            <span style={S.sideBtnLbl}>Sound</span>
          </button>

          {/* SHUTTER — big centre button */}
          <button style={S.shutter} onClick={snap}>
            <div style={S.shutterInner} />
          </button>

          {/* Info */}
          <button
            style={{ ...S.sideBtn, background: showInfo ? `${itm.color}60` : "rgba(0,0,0,0.5)" }}
            onClick={() => setShowInfo(v => !v)}>
            <span style={{ fontSize:"1.4rem" }}>ℹ️</span>
            <span style={S.sideBtnLbl}>Info</span>
          </button>
        </div>
      )}

      {/* ── Gesture hint ── */}
      {phase === "ready" && modelReady && (
        <div style={S.gestureHint}>
          {has3DModel ? "👆 Drag to rotate  •  🤏 Pinch to zoom" : "Point camera anywhere — object floats in space!"}
        </div>
      )}

      {/* ══════════════════════════════════════════════
           INFO PANEL (side drawer)
      ══════════════════════════════════════════════ */}
      {showInfo && phase === "ready" && (
        <div style={S.infoPanel}>
          <div style={{ ...S.infoHeader, background:`${itm.color}22`, borderColor:`${itm.color}55` }}>
            <span style={{ fontSize:"2rem" }}>{itm.emoji}</span>
            <div>
              <div style={{ fontFamily:"'Fredoka One',cursive", color:"white", fontSize:"1.1rem" }}>{itm.name}</div>
              <div style={{ color: itm.color, fontSize:"0.75rem", fontWeight:800 }}>Ages {itm.age}</div>
            </div>
          </div>
          <div style={S.infoFact}>💡 {itm.fact}</div>
          <div style={{ ...S.infoSound, color: itm.color, borderColor:`${itm.color}40` }}>
            🔊 {itm.sound}
          </div>
          <div style={S.infoGestures}>
            {has3DModel && <div style={S.gestureRow}><span>👆</span><span>Drag to rotate</span></div>}
            {has3DModel && <div style={S.gestureRow}><span>🤏</span><span>Pinch to zoom</span></div>}
            <div style={S.gestureRow}><span>📸</span><span>Big button = photo</span></div>
            <div style={S.gestureRow}><span>🔄</span><span>Flip camera</span></div>
          </div>
          {/* Native AR button — only for 3D models */}
          {has3DModel && (
            <button
              style={S.nativeARBtn}
              onClick={() => {
                const mv = mvRef.current;
                if (mv && mv.canActivateAR) { mv.activateAR(); return; }
                // Fallback: Android intent / scene-viewer
                const url = buildAndroidARUrl(itm);
                if (url) window.location.href = url;
                else window.open(`https://arvr.google.com/scene-viewer?file=${encodeURIComponent(modelUrl(itm.glbPath))}&title=${encodeURIComponent(itm.name)}`,"_blank");
              }}>
              <span style={{ fontSize:"1.3rem" }}>📱</span>
              <span>Open in Native AR</span>
            </button>
          )}
        </div>
      )}

      {/* ══════════════════════════════════════════════
           SCREENSHOT PREVIEW
      ══════════════════════════════════════════════ */}
      {screenshot && (
        <div style={S.snapOverlay} onClick={() => setScreenshot(null)}>
          <div style={S.snapCard} onClick={e => e.stopPropagation()}>
            <img src={screenshot} alt="AR Photo" style={S.snapImg} />
            <div style={S.snapActions}>
              <a href={screenshot} download={`${itm.name}-AR.png`} style={S.snapDlBtn}>
                💾 Save Photo
              </a>
              <button style={S.snapCloseBtn} onClick={() => setScreenshot(null)}>✕ Close</button>
            </div>
          </div>
        </div>
      )}

      <style>{CSS}</style>
    </div>
  );
}

// ── STYLES ──────────────────────────────────────────────────────────────────
const S = {
  root: {
    position:"fixed", inset:0, zIndex:9999,
    background:"#000", overflow:"hidden",
    userSelect:"none",
  },
  video: {
    position:"absolute", inset:0, width:"100%", height:"100%",
    objectFit:"cover", zIndex:0,
  },
  modelLayer: {
    position:"absolute", inset:0, zIndex:1,
    pointerEvents:"auto",
  },
  proceduralWrap: {
    position:"absolute", inset:0, display:"flex",
    alignItems:"center", justifyContent:"center",
  },
  loadOverlay: {
    position:"absolute", inset:0, zIndex:5,
    display:"flex", flexDirection:"column",
    alignItems:"center", justifyContent:"center", gap:"14px",
    background:"rgba(0,0,0,0.35)", backdropFilter:"blur(6px)",
  },
  loadRing: { display:"flex", alignItems:"center", justifyContent:"center" },
  loadText: { color:"white", fontFamily:"'Nunito',sans-serif", fontSize:"0.9rem", fontWeight:700 },
  vignette: {
    position:"absolute", inset:0, zIndex:2, pointerEvents:"none",
    background:"radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.6) 100%)",
  },
  splash: {
    position:"absolute", inset:0, zIndex:10,
    background:"rgba(0,0,0,0.88)", backdropFilter:"blur(14px)",
    display:"flex", alignItems:"center", justifyContent:"center",
  },
  splashBox: {
    textAlign:"center", padding:"44px 32px",
    background:"rgba(255,255,255,0.05)", borderRadius:"28px",
    border:"1px solid rgba(255,255,255,0.1)", maxWidth:"320px",
  },
  splashTitle: { fontFamily:"'Fredoka One',cursive", fontSize:"1.5rem", color:"white", marginBottom:"10px" },
  splashSub:   { color:"#888", fontSize:"0.88rem", fontFamily:"'Nunito',sans-serif", lineHeight:1.6 },
  splashSpinner: {
    width:"40px", height:"40px", borderRadius:"50%", margin:"24px auto 0",
    border:"3px solid rgba(255,255,255,0.1)", borderTop:"3px solid #6C3FCF",
    animation:"arSpin 0.8s linear infinite",
  },
  ctaBtn: {
    display:"inline-flex", alignItems:"center", justifyContent:"center",
    border:"none", borderRadius:"14px", padding:"12px 24px",
    color:"white", cursor:"pointer", fontFamily:"'Fredoka One',cursive", fontSize:"1rem",
  },

  // Top bar
  topBar: {
    position:"absolute", top:0, left:0, right:0, zIndex:5,
    display:"flex", alignItems:"center", justifyContent:"space-between",
    padding:"env(safe-area-inset-top,12px) 16px 12px",
    background:"linear-gradient(to bottom, rgba(0,0,0,0.72), transparent)",
  },
  glassBtn: {
    width:"42px", height:"42px", borderRadius:"50%",
    background:"rgba(0,0,0,0.5)", backdropFilter:"blur(10px)",
    border:"1px solid rgba(255,255,255,0.2)",
    color:"white", cursor:"pointer", fontSize:"1rem",
    display:"flex", alignItems:"center", justifyContent:"center",
    flexShrink:0,
  },
  namePill: {
    display:"flex", alignItems:"center", gap:"8px",
    background:"rgba(0,0,0,0.55)", backdropFilter:"blur(12px)",
    borderRadius:"24px", padding:"7px 16px",
    border:"1px solid",
  },
  namePillText: { fontFamily:"'Fredoka One',cursive", fontSize:"1.05rem", color:"white" },
  badge3d: {
    fontSize:"0.6rem", fontWeight:900, letterSpacing:"0.5px",
    border:"1px solid", borderRadius:"6px", padding:"1px 5px",
  },

  // Bottom bar
  bottomBar: {
    position:"absolute", bottom:0, left:0, right:0, zIndex:5,
    display:"flex", alignItems:"center", justifyContent:"space-around",
    padding:"20px 32px calc(env(safe-area-inset-bottom,20px) + 20px)",
    background:"linear-gradient(to top, rgba(0,0,0,0.78), transparent)",
  },
  sideBtn: {
    display:"flex", flexDirection:"column", alignItems:"center", gap:"4px",
    border:"1px solid rgba(255,255,255,0.18)", borderRadius:"18px",
    padding:"12px 18px", cursor:"pointer", color:"white",
    backdropFilter:"blur(10px)", transition:"background 0.25s",
    minWidth:"70px",
  },
  sideBtnLbl: { fontSize:"0.68rem", fontFamily:"'Fredoka One',cursive", whiteSpace:"nowrap" },
  shutter: {
    width:"76px", height:"76px", borderRadius:"50%",
    background:"rgba(255,255,255,0.22)", backdropFilter:"blur(10px)",
    border:"4px solid rgba(255,255,255,0.55)",
    cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center",
    boxShadow:"0 0 30px rgba(255,255,255,0.25)",
    transition:"transform 0.12s",
  },
  shutterInner: {
    width:"56px", height:"56px", borderRadius:"50%",
    background:"rgba(255,255,255,0.88)",
  },

  // Gesture hint
  gestureHint: {
    position:"absolute", bottom:"130px", left:"50%",
    transform:"translateX(-50%)",
    background:"rgba(0,0,0,0.5)", backdropFilter:"blur(8px)",
    borderRadius:"20px", padding:"7px 18px",
    color:"white", fontSize:"0.76rem",
    fontFamily:"'Nunito',sans-serif", fontWeight:700,
    border:"1px solid rgba(255,255,255,0.14)",
    pointerEvents:"none", zIndex:5, whiteSpace:"nowrap",
    animation:"arFadeUp 0.5s ease",
  },

  // Info panel
  infoPanel: {
    position:"absolute", right:"14px", top:"50%",
    transform:"translateY(-50%)",
    background:"rgba(8,8,20,0.88)", backdropFilter:"blur(20px)",
    borderRadius:"22px", padding:"16px", width:"220px", zIndex:6,
    border:"1px solid rgba(255,255,255,0.12)",
    display:"flex", flexDirection:"column", gap:"10px",
    animation:"arSlideLeft 0.3s ease",
  },
  infoHeader: {
    display:"flex", alignItems:"center", gap:"10px",
    borderRadius:"14px", padding:"10px 12px", border:"1px solid",
  },
  infoFact: {
    color:"#ddd", fontSize:"0.82rem", lineHeight:1.55,
    fontFamily:"'Nunito',sans-serif",
  },
  infoSound: {
    textAlign:"center", fontFamily:"'Fredoka One',cursive", fontSize:"1.1rem",
    border:"1px dashed", borderRadius:"12px", padding:"8px",
  },
  infoGestures: { display:"flex", flexDirection:"column", gap:"5px" },
  gestureRow: {
    display:"flex", gap:"8px", alignItems:"center",
    fontSize:"0.75rem", color:"#777", fontFamily:"'Nunito',sans-serif",
  },
  nativeARBtn: {
    display:"flex", alignItems:"center", justifyContent:"center", gap:"8px",
    background:"linear-gradient(135deg, #6C3FCF, #FF6B35)",
    border:"none", borderRadius:"14px", padding:"11px",
    color:"white", cursor:"pointer",
    fontFamily:"'Fredoka One',cursive", fontSize:"0.9rem",
    boxShadow:"0 4px 16px rgba(108,63,207,0.4)",
  },

  // Screenshot
  snapOverlay: {
    position:"absolute", inset:0, zIndex:20,
    background:"rgba(0,0,0,0.92)", backdropFilter:"blur(14px)",
    display:"flex", alignItems:"center", justifyContent:"center",
    animation:"arFadeIn 0.25s ease",
  },
  snapCard: {
    display:"flex", flexDirection:"column", alignItems:"center", gap:"16px",
    animation:"arScaleIn 0.3s cubic-bezier(0.34,1.56,0.64,1)",
  },
  snapImg: {
    maxWidth:"88vw", maxHeight:"65vh", borderRadius:"18px",
    border:"2px solid rgba(255,255,255,0.18)",
    boxShadow:"0 24px 64px rgba(0,0,0,0.6)",
  },
  snapActions: { display:"flex", gap:"12px" },
  snapDlBtn: {
    background:"linear-gradient(135deg,#6C3FCF,#FF6B35)",
    border:"none", borderRadius:"14px", padding:"12px 22px",
    color:"white", fontFamily:"'Fredoka One',cursive", fontSize:"1rem",
    textDecoration:"none", cursor:"pointer",
  },
  snapCloseBtn: {
    background:"rgba(255,255,255,0.1)", border:"1px solid rgba(255,255,255,0.2)",
    borderRadius:"14px", padding:"12px 22px",
    color:"white", fontFamily:"'Fredoka One',cursive", fontSize:"1rem", cursor:"pointer",
  },
};

const CSS = `
  @keyframes arSpin      { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  @keyframes arFadeUp    { from{opacity:0;transform:translateX(-50%) translateY(20px)} to{opacity:1;transform:translateX(-50%) translateY(0)} }
  @keyframes arSlideLeft { from{opacity:0;transform:translateY(-50%) translateX(30px)} to{opacity:1;transform:translateY(-50%) translateX(0)} }
  @keyframes arFadeIn    { from{opacity:0} to{opacity:1} }
  @keyframes arScaleIn   { from{opacity:0;transform:scale(0.82)} to{opacity:1;transform:scale(1)} }
  model-viewer { --poster-color: transparent !important; }
`;
