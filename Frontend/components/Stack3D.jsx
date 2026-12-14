"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const COVERS = ["#d9a66e", "#a95b32", "#f1dfc3", "#72513d", "#d9a66e"];
const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// A stack of five books, one per stage of the journey. Scroll turns the stack and fans the books apart;
// the pointer tilts it. It drops in when the explore page mounts.
export default function Stack3D() {
  const host = useRef(null);
  useEffect(() => {
    const el = host.current;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let r;
    try { r = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch { return; }
    r.setPixelRatio(Math.min(devicePixelRatio, 2));
    el.appendChild(r.domElement);
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
    cam.position.set(0, 1.6, 11); cam.lookAt(0, 0, 0);
    scene.add(new THREE.HemisphereLight(0xf1dfc3, 0x211713, 1.1));
    const key = new THREE.DirectionalLight(0xffffff, 2); key.position.set(4, 7, 6); scene.add(key);

    const geos = [], mats = [], group = new THREE.Group(); scene.add(group);
    const pageMat = new THREE.MeshStandardMaterial({ color: "#ead8bd", roughness: 0.9 }); mats.push(pageMat);
    const books = COVERS.map((c, i) => {
      const w = 3.4 - i * 0.18, d = 2.3 - i * 0.1, b = new THREE.Group();
      const cm = new THREE.MeshStandardMaterial({ color: c, roughness: 0.5 }); mats.push(cm);
      const add = (g, m, x, y) => { geos.push(g); const mesh = new THREE.Mesh(g, m); mesh.position.set(x, y, 0); b.add(mesh); };
      add(new THREE.BoxGeometry(w, 0.07, d), cm, 0, 0.215);
      add(new THREE.BoxGeometry(w, 0.07, d), cm, 0, -0.215);
      add(new THREE.BoxGeometry(0.09, 0.5, d), cm, -w / 2, 0);
      add(new THREE.BoxGeometry(w - 0.1, 0.36, d - 0.08), pageMat, 0.05, 0);
      group.add(b); return b;
    });

    const s = { intro: reduce ? 1 : 0, t: 0, target: 0, mx: 0, my: 0, cx: 0, cy: 0 };
    const size = () => { r.setSize(innerWidth, innerHeight); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); };
    size();
    const move = (e) => { s.mx = e.clientX / innerWidth - 0.5; s.my = e.clientY / innerHeight - 0.5; };
    addEventListener("resize", size); addEventListener("pointermove", move);
    const trig = ScrollTrigger.create({ trigger: ".stage", start: "top top", end: "bottom bottom", onUpdate: (st) => (s.target = st.progress) });

    const drop = () => gsap.to(s, { intro: 1, duration: 2, ease: "power3.out" });
    if (!reduce) drop();

    const tick = (time) => {
      s.t += (s.target - s.t) * 0.08; s.cx += (s.mx - s.cx) * 0.06; s.cy += (s.my - s.cy) * 0.06;
      const a = s.intro, f = ss(0.3, 1, s.t);
      books.forEach((b, i) => {
        const away = 1 - a;
        b.position.set(away * (i % 2 ? 6 : -6), (i - 2) * 0.6 * (1 + f * 0.9) + away * (i + 2) * 1.5 + (reduce ? 0 : Math.sin(time * 0.9 + i) * 0.04), 0);
        b.rotation.set(away * i * 0.7, away * i * 1.1 + f * (i - 2) * 0.32, away * (i % 2 ? 0.6 : -0.6));
      });
      group.position.set(innerWidth > 900 ? 2.7 : 0, -s.t * 0.5, 0);
      group.rotation.set(s.cy * 0.3, 0.55 + s.t * Math.PI * 2 + s.cx * 0.5, 0);
      r.render(scene, cam);
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick); trig.kill();
      removeEventListener("resize", size); removeEventListener("pointermove", move);
      geos.forEach((g) => g.dispose()); mats.forEach((m) => m.dispose()); r.dispose(); r.domElement.remove();
    };
  }, []);
  return <div className="stage3d" ref={host} aria-hidden="true" />;
}
