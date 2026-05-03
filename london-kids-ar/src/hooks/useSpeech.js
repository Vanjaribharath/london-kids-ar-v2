// src/hooks/useSpeech.js
import { useCallback } from "react";

export function useSpeech() {
  const speak = useCallback((text, opts = {}) => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang    = "en-GB";
    u.pitch   = opts.pitch  ?? 1.35;
    u.rate    = opts.rate   ?? 0.82;
    u.volume  = opts.volume ?? 1.0;
    const load = () => {
      const vs = window.speechSynthesis.getVoices();
      const v  = vs.find(v =>
        v.name.includes("Google UK English Female") ||
        v.name.includes("Karen") || v.name.includes("Samantha") ||
        (v.lang === "en-GB" && v.name.toLowerCase().includes("female"))
      );
      if (v) u.voice = v;
      window.speechSynthesis.speak(u);
    };
    if (window.speechSynthesis.getVoices().length) load();
    else window.speechSynthesis.addEventListener("voiceschanged", load, { once: true });
  }, []);

  const stop = useCallback(() => window.speechSynthesis?.cancel(), []);
  return { speak, stop };
}
