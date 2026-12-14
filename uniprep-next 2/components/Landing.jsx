"use client";
import { useEffect, useRef } from "react";
import Link from "./TLink";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Stack3D from "./Stack3D";
import Icon from "./Icon";
import { WordmarkFooter } from "./ui/wordmark-footer";

const steps = [
  ["Semester 1", "Notes, professor slides and recorded lectures for your own college, sorted by semester."],
  ["Semester 4", "Ask the AI assistant a question and get an answer drawn from your syllabus and your professors' notes."],
  ["Pre-final year", "Adaptive tests find the topics you keep missing and line up what to study next."],
  ["Placement season", "Company-wise papers, coding practice and AI mock interviews with feedback."],
  ["Offer letter", "Government jobs, off-campus drives, internships and hackathons reach you as you become ready."],
];
const pillars = [
  ["Learn", "College-wise, semester-wise material", "Professor notes, our own notes and lectures, organised by your university and branch."],
  ["Ask", "A study assistant that knows your syllabus", "Answers are retrieved from your course content, so they match what your exams cover."],
  ["Test", "Assessments that adapt", "Each test adjusts to your answers and shows which topics need work."],
  ["Improve", "Performance insights", "See weak areas and get recommended notes, lectures and practice sets for each one."],
  ["Prepare", "Placement preparation", "Courses, mock tests and AI mock interviews for product and service companies."],
  ["Discover", "Opportunities, updated regularly", "Government jobs, off-campus openings, internships, hackathons and college technical programs."],
];
const links = { Learn: "/learning", Ask: "/ai", Test: "/assessments", Improve: "/analytics", Prepare: "/companies", Discover: "/careers" };
const glow = (e) => {
  const b = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", e.clientX - b.left + "px");
  e.currentTarget.style.setProperty("--y", e.clientY - b.top + "px");
};
const weak = [["Normalization", 38, true], ["Deadlocks", 46, true], ["Graphs", 71], ["SQL joins", 88]];

export default function Landing() {
  const root = useRef(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const q = (s) => root.current.querySelectorAll(s);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ paused: true, defaults: { ease: "power4.out" } });
      tl.from(q(".line > span"), { yPercent: 110, duration: 1.1, stagger: 0.12 })
        .from(q(".lead, .hero-cta"), { opacity: 0, y: 16, duration: 0.7, stagger: 0.1 }, "-=0.5");
      const go = () => tl.play();
      go();

      // Readiness report fills in when it scrolls into view.
      const once = { trigger: q(".panel")[0], start: "top 75%", once: true };
      gsap.to(q(".readiness-ring circle.val"), { strokeDashoffset: 339.3 * 0.28, duration: 1.6, ease: "power3.out", scrollTrigger: once });
      gsap.to(q(".weak .bar i"), { width: (i, el) => el.dataset.w + "%", duration: 1.1, stagger: 0.12, scrollTrigger: once });
      gsap.from(q(".counter"), { textContent: 0, duration: 1.6, snap: { textContent: 1 }, ease: "power3.out", scrollTrigger: once });

      // Journey line and stages.
      gsap.to(q(".track i"), { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".steps", start: "top 60%", end: "bottom 60%", scrub: true } });
      q(".step").forEach((el) => ScrollTrigger.create({ trigger: el, start: "top 62%", onEnter: () => el.classList.add("on"), onLeaveBack: () => el.classList.remove("on") }));

    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      q(".step").forEach((el) => el.classList.add("on"));
      q(".track i").forEach((el) => (el.style.transform = "scaleY(1)"));
      q(".readiness-ring circle.val").forEach((el) => (el.style.strokeDashoffset = 339.3 * 0.28));
      q(".weak .bar i").forEach((el) => (el.style.width = el.dataset.w + "%"));
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={root}>
      <Stack3D />
      <div className="stage">
        <div className="wrap">
          <nav className="nav">
            <Link href="/" className="logo">UniPrep<i>.</i>ai</Link>
            <div className="nav-links"><a href="#journey">How it works</a><a href="#platform">What's inside</a></div>
            <div style={{ display: "flex", gap: 10 }}>
              <Link href="/login" className="btn ghost">Sign in</Link>
              <Link href="/signup" className="btn">Register</Link>
            </div>
          </nav>
          <header className="hero">
            <div>
              <h1>
                <span className="line"><span>Study for your college.</span></span>
                <span className="line"><span>Prepare for your</span></span>
                <span className="line"><span>placement.</span></span>
              </h1>
              <p className="lead">UniPrep AI brings your semester notes, an AI study assistant, adaptive tests and company-wise placement prep into one place, and shows you exactly what to work on next.</p>
              <div className="hero-cta">
                <Link href="/signup" className="btn">Create your account</Link>
                <a href="#journey" className="btn ghost">See the journey</a>
              </div>
            </div>
          </header>
        </div>

        <section className="journey" id="journey">
          <div className="wrap">
            <h2>From first semester to first offer.</h2>
            <p className="jl">One platform follows you through college. Scroll to turn the books: each one is a stage.</p>
            <div className="steps">
              <div className="track"><i /></div>
              {steps.map(([t, d]) => (<div className="step" key={t}><h3>{t}</h3><p>{d}</p></div>))}
            </div>
          </div>
        </section>
      </div>

      <section className="report">
        <div className="wrap report-grid">
          <div>
            <h2>See what to work on next.</h2>
            <p className="jl">Every test and practice session updates your report. Weak topics go to the top of your queue with notes and questions attached.</p>
          </div>
          <aside className="panel" aria-label="Sample readiness report">
            <div className="ring-row">
              <div className="readiness-ring">
                <svg width="132" height="132" viewBox="0 0 132 132" aria-hidden="true">
                  <circle cx="66" cy="66" r="54" fill="none" stroke="#211713" strokeWidth="12" />
                  <circle className="val" cx="66" cy="66" r="54" fill="none" stroke="#d9a66e" strokeWidth="12" strokeLinecap="round" strokeDasharray="339.3" strokeDashoffset="339.3" />
                </svg>
                <b><span className="counter">72</span>%</b>
              </div>
              <div><h3>Placement readiness</h3><small>Sample report for a 5th-semester CSE student</small></div>
            </div>
            <div className="weak">
              {weak.map(([t, v, low]) => (<div key={t}><span>{t}</span><span className="bar"><i className={low ? "low" : ""} data-w={v} /></span><span>{v}%</span></div>))}
            </div>
            <p style={{ margin: "22px 0 0", color: "var(--dim)", fontSize: 14 }}>Gold bars are weak topics. We queue notes and practice for these first.</p>
          </aside>
        </div>
      </section>

      <section className="pillars" id="platform">
        <div className="wrap">
          <h2>Everything a student needs, in one ecosystem.</h2>
          <div className="pillar-list">
            {pillars.map(([k, t, d]) => (
            <Link href={links[k]} className="pillar" key={k} onPointerMove={glow}>
                <Icon name={k} /><span>{k}</span><h3>{t}</h3><p>{d}</p><b className="go" aria-hidden="true">→</b>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="wrap">
          <h2>See where you stand today.</h2>
          <p>Sign in to see your progress, ask the assistant a question or browse company prep.</p>
          <div className="hero-cta" style={{ justifyContent: "center" }}>
            <Link href="/signup" className="btn">Create your account</Link>
            <Link href="/login" className="btn ghost">Sign in</Link>
          </div>
        </div>
      </section>
      <WordmarkFooter
        className="!py-0"
        name="UniPrep"
        legalName="UniPrep AI"
        year={2026}
        description="Learn smarter, practise better, get placed. College notes, an AI study assistant, adaptive tests and placement prep in one place."
        columns={[
          { title: "Explore", links: [{ label: "How it works", href: "#journey" }, { label: "What's inside", href: "#platform" }] },
          { title: "Account", links: [{ label: "Sign in", href: "/login" }, { label: "Register", href: "/signup" }] },
          { title: "Learn", links: [{ label: "Assessments", href: "/assessments" }, { label: "Coding Arena", href: "/coding" }, { label: "Placements", href: "/companies" }] },
        ]}
      />
    </div>
  );
}
