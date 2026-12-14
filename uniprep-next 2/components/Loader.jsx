"use client";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";

export default function Loader({ nextPath = "/explore" }) {
  const ref = useRef(null);
  const router = useRouter();

  useEffect(() => {
    const el = ref.current;
    const finish = () => {
      sessionStorage.setItem("uniprep-startup-loader-done", "1");
      router.push(nextPath);
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }

    const next = () =>
      gsap.fromTo(
        "#curtain",
        { yPercent: 0 },
        {
          yPercent: -100,
          duration: 0.6,
          ease: "power3.inOut",
          onComplete: finish,
        },
      );
    const n = { v: 0 };
    const out = el.querySelector(".ld-n");
    const tl = gsap.timeline({ onComplete: next });
    tl.from(el.querySelectorAll(".ld-icon path"), {
      strokeDashoffset: 1,
      duration: 1.1,
      stagger: 0.2,
      ease: "power2.inOut",
    })
      .to(
        n,
        {
          v: 100,
          duration: 2,
          ease: "power1.inOut",
          onUpdate: () => (out.textContent = Math.round(n.v)),
        },
        0,
      )
      .to(el.querySelector(".ld-bar i"), { scaleX: 1, duration: 2, ease: "power1.inOut" }, 0)
      .to(
        el.querySelectorAll(".ld-in"),
        { yPercent: -120, opacity: 0, duration: 0.45, stagger: 0.05, ease: "power2.in" },
        ">+0.15",
      );

    return () => tl.kill();
  }, [router, nextPath]);

  return (
    <div className="loader" ref={ref} role="status" aria-label="Loading UniPrep AI">
      <div className="ld-in"><svg className="ld-icon" width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#d9a66e" strokeWidth="1.2" strokeLinejoin="round">
        <path pathLength="1" strokeDasharray="1" d="M3 20h18v-4H3z" /><path pathLength="1" strokeDasharray="1" d="M4.5 16v-4h15v4" /><path pathLength="1" strokeDasharray="1" d="M6 12V8h12v4" /><path pathLength="1" strokeDasharray="1" d="M8 8V5h8v3" />
      </svg></div>
      <div className="ld-in logo">UniPrep<i>.</i>ai</div>
      <div className="ld-in ld-bar"><i /></div>
      <div className="ld-in ld-count"><span className="ld-n">0</span>%</div>
    </div>
  );
}
