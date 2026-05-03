// src/components/TeacherPanel.jsx
// ── API KEY: Set REACT_APP_OPENAI_API_KEY in your .env.local file ──

import { useState } from "react";

const QUICK = [
  "🦁 Jungle Animals","🐬 Sea Creatures","🍎 Healthy Fruits",
  "🥦 Vegetables","🔢 Counting 1-10","⭐ Shapes",
  "🔤 The Alphabet","🚀 Outer Space","🚗 Vehicles","🦋 Insects",
  "🦕 Dinosaurs","🌈 Colours & Rainbows",
];

// Reads API key from env variable (set in .env.local) or localStorage fallback
function getApiKey() {
  return process.env.REACT_APP_OPENAI_API_KEY ||
         localStorage.getItem("lk_openai_key") || "";
}

export default function TeacherPanel({ onClose }) {
  const [topic,   setTopic]   = useState("");
  const [lesson,  setLesson]  = useState("");
  const [loading, setLoading] = useState(false);
  const [keyInput, setKeyInput] = useState(localStorage.getItem("lk_openai_key") || "");
  const [showKey, setShowKey] = useState(!getApiKey());

  function saveKey(k) {
    localStorage.setItem("lk_openai_key", k.trim());
    setKeyInput(k.trim());
    setShowKey(false);
  }

  async function generate(topicOverride) {
    const t = (topicOverride || topic).replace(/^[^\w]+/, "").trim();
    if (!t) return;
    setLoading(true); setLesson("");

    const key = getApiKey();
    const prompt = `You are a warm, enthusiastic British preschool teacher at London Kids AR Preschool for children aged 1-6.
Create a short, joyful AR-based lesson plan for the topic: "${t}"
Keep all language very simple (for toddlers and young children).
Format with emojis. Include:
1. 🎯 Learning Goal (1 short sentence)
2. 📷 AR Activity (how to use the AR camera for this topic — point anywhere!)
3. 🌟 3 Amazing Fun Facts (super simple, one sentence each)
4. 🎵 Short Song or Rhyme (4 lines, very catchy)
5. 🙋 2 Questions to Ask the Children
6. ⭐ Star Reward Idea
Use British English. Keep it under 220 words. Be very enthusiastic and fun!`;

    try {
      if (key) {
        const res = await fetch("https://api.openai.com/v1/chat/completions", {
          method:"POST",
          headers:{ "Content-Type":"application/json", "Authorization":`Bearer ${key}` },
          body: JSON.stringify({
            model:"gpt-4o-mini",
            messages:[{ role:"user", content:prompt }],
            max_tokens:600, temperature:0.85,
          }),
        });
        const data = await res.json();
        const text = data.choices?.[0]?.message?.content;
        if (text) { setLesson(text); setLoading(false); return; }
      }
      // Built-in fallback — no API key needed
      setLesson(builtIn(t));
    } catch {
      setLesson(builtIn(t));
    }
    setLoading(false);
  }

  return (
    <div style={P.overlay} onClick={e => e.target===e.currentTarget && onClose()}>
      <div style={P.panel}>
        <div style={P.pill} />

        {/* Header */}
        <div style={P.hdr}>
          <div style={P.hdrIcon}>👩‍🏫</div>
          <div>
            <div style={P.hdrTitle}>Teacher's Studio</div>
            <div style={P.hdrSub}>AI-Powered AR Lesson Planner</div>
          </div>
          <button style={P.xBtn} onClick={onClose}>✕</button>
        </div>

        <div style={P.body}>
          {/* ── API Key Section ── */}
          {showKey && (
            <div style={P.keyBox}>
              <div style={P.keyTitle}>🔑 OpenAI API Key</div>
              <div style={P.keyDesc}>
                Add your key for AI-generated lesson plans.<br/>
                <strong>Or leave blank</strong> — built-in templates work great too!<br/>
                <span style={{ color:"#666", fontSize:"0.72rem" }}>
                  Get a key at platform.openai.com/api-keys
                </span>
              </div>
              <div style={{ display:"flex", gap:"8px", marginTop:"10px" }}>
                <input
                  type="password"
                  id="lk-key-inp"
                  defaultValue={keyInput}
                  placeholder="sk-... (optional)"
                  style={P.keyInp}
                  onKeyDown={e => e.key==="Enter" && saveKey(e.target.value)}
                />
                <button style={P.saveKeyBtn}
                  onClick={() => saveKey(document.getElementById("lk-key-inp").value)}>
                  Save
                </button>
              </div>
              <div style={{ fontSize:"0.7rem", color:"#444", marginTop:"6px" }}>
                Key is stored only in your browser. Never shared. You can also set it in <code>.env.local</code>: <code>REACT_APP_OPENAI_API_KEY=sk-...</code>
              </div>
            </div>
          )}

          {/* ── Topic input ── */}
          <div style={P.inputRow}>
            <input value={topic} onChange={e=>setTopic(e.target.value)}
              placeholder="Enter a topic, e.g. 'tigers' or 'counting'..."
              onKeyDown={e=>e.key==="Enter"&&generate()}
              style={P.topicInp} />
            <button onClick={()=>generate()} disabled={loading||!topic.trim()} style={P.genBtn}>
              {loading?"⏳":"✨ Plan"}
            </button>
          </div>

          {/* ── Quick topics ── */}
          <div style={P.quickWrap}>
            {QUICK.map(q => (
              <button key={q} onClick={()=>{ setTopic(q); generate(q); }} style={P.quickBtn}
                onMouseEnter={e=>e.currentTarget.style.background="rgba(108,63,207,0.25)"}
                onMouseLeave={e=>e.currentTarget.style.background="rgba(255,255,255,0.06)"}>
                {q}
              </button>
            ))}
          </div>

          {/* ── Loading ── */}
          {loading && (
            <div style={P.loadWrap}>
              <div style={P.loadSpin}/><span style={{ color:"#888",fontSize:"0.88rem" }}>Crafting lesson…</span>
            </div>
          )}

          {/* ── Lesson output ── */}
          {lesson && !loading && (
            <div style={P.lessonBox}>
              <div style={P.lessonHdr}>
                ✅ Lesson: {topic}
                <button style={P.copyBtn}
                  onClick={()=>navigator.clipboard?.writeText(lesson)}>📋 Copy</button>
              </div>
              <div style={P.lessonTxt}>{lesson}</div>
            </div>
          )}

          {/* ── Toggle key ── */}
          <button style={P.toggleKey} onClick={()=>setShowKey(v=>!v)}>
            {showKey ? "▲ Hide API key setup" : "⚙️ Configure OpenAI API key"}
          </button>
        </div>
      </div>
      <style>{`@keyframes tpSlide{from{transform:translateY(100%)}to{transform:translateY(0)}} @keyframes tpDim{from{opacity:0}to{opacity:1}} @keyframes tpSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}

function builtIn(t) {
  return `🎯 Learning Goal
Today we discover all about ${t} using our magical AR camera!

📷 AR Activity
Tap any ${t} card → press "Open in AR Camera" → point your camera anywhere (walls, air, sky!) and watch ${t} appear right in front of you in full 3D!

🌟 3 Amazing Fun Facts
⭐ There are many wonderful ${t} in the world to discover!
⭐ You can see ${t} up close in AR — even life-size!
⭐ Learning about ${t} helps us understand our amazing world!

🎵 Let's Sing!
"I can see ${t} in AR today,
Floating in the room as I point and play!
Big or small, near or far —
London Kids AR is a bright shining star!"

🙋 Ask the Children
1. What did you see in the AR camera? Can you describe it?
2. What's the most amazing thing about ${t}?

⭐ Star Reward
Every child who spots ${t} in AR camera gets a gold star sticker and a round of applause! 🌟👏`;
}

const P = {
  overlay:{ position:"fixed",inset:0,zIndex:9000,background:"rgba(0,0,0,0.84)",backdropFilter:"blur(12px)",display:"flex",alignItems:"flex-end",justifyContent:"center",animation:"tpDim 0.25s ease" },
  panel:  { background:"#0D0D1C",borderRadius:"28px 28px 0 0",width:"100%",maxWidth:"520px",maxHeight:"90vh",overflowY:"auto",border:"1px solid rgba(255,255,255,0.09)",animation:"tpSlide 0.35s cubic-bezier(0.34,1.56,0.64,1)",paddingBottom:"env(safe-area-inset-bottom,0px)" },
  pill:   { width:"40px",height:"4px",background:"rgba(255,255,255,0.14)",borderRadius:"2px",margin:"10px auto 0" },
  hdr:    { display:"flex",alignItems:"center",gap:"14px",padding:"16px 20px",borderBottom:"2px solid rgba(108,63,207,0.3)" },
  hdrIcon:{ width:"48px",height:"48px",borderRadius:"14px",background:"linear-gradient(135deg,#6C3FCF,#9B59B6)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.6rem",flexShrink:0 },
  hdrTitle:{ fontFamily:"'Fredoka One',cursive",fontSize:"1.3rem",color:"white" },
  hdrSub:  { fontSize:"0.72rem",color:"#888",marginTop:"2px" },
  xBtn:    { width:"34px",height:"34px",borderRadius:"50%",background:"rgba(255,255,255,0.08)",border:"none",color:"#888",cursor:"pointer",fontSize:"1rem",marginLeft:"auto",flexShrink:0 },
  body:    { padding:"18px 20px 24px",display:"flex",flexDirection:"column",gap:"14px" },
  keyBox:  { background:"rgba(255,215,0,0.06)",border:"1px solid rgba(255,215,0,0.2)",borderRadius:"16px",padding:"14px 16px" },
  keyTitle:{ color:"#FFD700",fontWeight:800,fontSize:"0.88rem",marginBottom:"6px" },
  keyDesc: { color:"#aaa",fontSize:"0.82rem",lineHeight:1.55 },
  keyInp:  { flex:1,background:"rgba(255,255,255,0.07)",border:"1px solid rgba(255,255,255,0.15)",borderRadius:"10px",padding:"10px 14px",color:"white",fontFamily:"'Nunito',sans-serif",fontSize:"0.88rem",outline:"none" },
  saveKeyBtn:{ background:"linear-gradient(135deg,#6C3FCF,#9B59B6)",border:"none",borderRadius:"10px",padding:"10px 16px",color:"white",cursor:"pointer",fontFamily:"'Fredoka One',cursive",fontSize:"0.9rem",whiteSpace:"nowrap" },
  inputRow:{ display:"flex",gap:"10px" },
  topicInp:{ flex:1,background:"rgba(255,255,255,0.07)",border:"2px solid rgba(108,63,207,0.35)",borderRadius:"14px",padding:"12px 16px",color:"white",fontFamily:"'Nunito',sans-serif",fontSize:"0.95rem",outline:"none" },
  genBtn:  { background:"linear-gradient(135deg,#6C3FCF,#9B59B6)",border:"none",borderRadius:"14px",padding:"12px 18px",color:"white",cursor:"pointer",fontFamily:"'Fredoka One',cursive",fontSize:"0.95rem",whiteSpace:"nowrap" },
  quickWrap:{ display:"flex",flexWrap:"wrap",gap:"7px" },
  quickBtn: { background:"rgba(255,255,255,0.06)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:"10px",padding:"7px 12px",color:"#ccc",cursor:"pointer",fontSize:"0.8rem",fontFamily:"'Nunito',sans-serif",transition:"background 0.2s" },
  loadWrap: { display:"flex",alignItems:"center",justifyContent:"center",gap:"12px",padding:"20px 0" },
  loadSpin: { width:"28px",height:"28px",borderRadius:"50%",border:"2px solid rgba(255,255,255,0.1)",borderTop:"2px solid #6C3FCF",animation:"tpSpin 0.7s linear infinite",flexShrink:0 },
  lessonBox:{ background:"rgba(108,63,207,0.1)",border:"1px solid rgba(108,63,207,0.28)",borderRadius:"18px",overflow:"hidden" },
  lessonHdr:{ background:"rgba(108,63,207,0.22)",padding:"10px 16px",color:"#A78BFA",fontWeight:700,fontSize:"0.82rem",display:"flex",justifyContent:"space-between",alignItems:"center" },
  copyBtn:  { background:"rgba(255,255,255,0.1)",border:"none",borderRadius:"8px",padding:"3px 10px",color:"white",cursor:"pointer",fontSize:"0.75rem" },
  lessonTxt:{ padding:"16px",color:"#ddd",fontFamily:"'Nunito',sans-serif",fontSize:"0.88rem",lineHeight:1.75,whiteSpace:"pre-line" },
  toggleKey:{ background:"none",border:"none",color:"#444",cursor:"pointer",fontSize:"0.73rem",textAlign:"center" },
};
