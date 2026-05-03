// src/components/ItemCard.jsx
import { useState } from "react";

export default function ItemCard({ item, onSelect }) {
  const [hover, setHover] = useState(false);
  const [press, setPress] = useState(false);
  return (
    <button
      onClick={() => onSelect(item)}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => { setHover(false); setPress(false); }}
      onMouseDown={() => setPress(true)}  onMouseUp={() => setPress(false)}
      onTouchStart={() => setPress(true)} onTouchEnd={() => setPress(false)}
      style={{
        background: press ? `${item.color}28` : hover ? `${item.color}18` : "rgba(255,255,255,0.04)",
        border: `2px solid ${hover||press ? item.color+"70" : "rgba(255,255,255,0.08)"}`,
        borderRadius: "20px", padding: "18px 10px 14px",
        cursor: "pointer", textAlign: "center", position: "relative", overflow: "hidden",
        transition: "all 0.22s cubic-bezier(0.34,1.56,0.64,1)",
        transform: press ? "scale(0.93)" : hover ? "translateY(-6px) scale(1.04)" : "scale(1)",
        boxShadow: hover ? `0 18px 40px ${item.color}28, 0 0 0 1px ${item.color}22` : "0 2px 10px rgba(0,0,0,0.35)",
      }}>
      {/* top colour strip */}
      <div style={{ position:"absolute",top:0,left:0,right:0,height:"3px",background:`linear-gradient(90deg,transparent,${item.color},transparent)`,opacity:hover?1:0,transition:"opacity 0.3s" }} />
      {/* 3D badge */}
      {item.has3D && (
        <div style={{ position:"absolute",top:"7px",right:"7px",background:`${item.color}22`,border:`1px solid ${item.color}55`,borderRadius:"7px",padding:"2px 5px",fontSize:"0.54rem",color:item.color,fontWeight:800,letterSpacing:"0.5px" }}>3D</div>
      )}
      <div style={{ fontSize:"2.8rem",lineHeight:1,marginBottom:"10px",display:"block",filter:hover?`drop-shadow(0 4px 14px ${item.color}90)`:"none",transform:hover?"scale(1.18)":"scale(1)",transition:"all 0.25s" }}>
        {item.emoji}
      </div>
      <div style={{ fontFamily:"'Fredoka One',cursive",fontSize:"0.82rem",color:hover?"white":"#ccc",lineHeight:1.3,transition:"color 0.2s" }}>
        {item.name}
      </div>
    </button>
  );
}
