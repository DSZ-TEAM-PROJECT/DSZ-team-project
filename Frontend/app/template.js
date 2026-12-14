"use client";
import { useEffect } from "react";
import gsap from "gsap";

export default function Template({ children }) {
  useEffect(() => {
    const curtain = document.getElementById("curtain");
    if (!curtain || Number(gsap.getProperty(curtain, "yPercent")) > -99) return;
    const tween = gsap.to(curtain, { yPercent: -200, duration: 0.7, delay: 0.1, ease: "power3.inOut", onComplete: () => gsap.set(curtain, { yPercent: 0 }) });
    return () => tween.kill();
  }, []);
  return children;
}
