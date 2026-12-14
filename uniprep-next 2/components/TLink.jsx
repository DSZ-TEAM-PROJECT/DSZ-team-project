"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";

// Route links use the curtain when motion is enabled, while preserving normal link behaviour.
export default function TLink({ href, children, onClick = undefined, target = undefined, ...rest }) {
  const router = useRouter();
  const path = usePathname();
  const transitioning = useRef(false);
  useEffect(() => { transitioning.current = false; }, [path]);

  const navigate = (event) => {
    onClick?.(event);
    if (event.defaultPrevented || typeof href !== "string" || !href.startsWith("/") || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || target === "_blank" || href === path) return;
    event.preventDefault();
    if (transitioning.current) return;
    transitioning.current = true;
    const curtain = document.getElementById("curtain");
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (!curtain || reducedMotion) {
      router.push(href);
      return;
    }
    gsap.killTweensOf(curtain);
    gsap.fromTo(curtain, { yPercent: 0 }, { yPercent: -100, duration: 0.6, ease: "power3.inOut", onComplete: () => router.push(href) });
  };

  return <Link href={href} target={target} {...rest} onClick={navigate}>{children}</Link>;
}
