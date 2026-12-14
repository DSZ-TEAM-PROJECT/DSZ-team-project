"use client";
import { useEffect, useRef, useState } from "react";
import { useApp, NAV } from "../../../components/AppShell";import TLink from "../../../components/TLink";import { Page, Head, CourseRow } from "../../../components/Parts";import * as D from "../../../lib/data";
function answer(q) { const l = q.toLowerCase();
  if (l.includes("dbms")) return "DBMS (Database Management System) stores and manages structured data. Start with keys, normalization, SQL, transactions and indexing.";
  if (l.includes("dsa") || l.includes("array")) return "For DSA, practise arrays first: traversal, searching, sorting, two pointers and hash maps. Solve a few problems daily and analyse time complexity.";
  if (l.includes("os") || l.includes("operating")) return "Important OS topics include processes, threads, CPU scheduling, synchronization, deadlocks, memory management and virtual memory.";
  if (l.includes("plan") || l.includes("study")) return "Try a focused 2-hour block: 45 min lecture, 45 min notes and examples, then 30 min active recall or practice questions.";
  return "Good question! Break the topic into its definition, working, a small example and common exam questions. Tell me your subject and I can make the explanation more specific."; }
export default function P() {
  const [m, setM] = useState([{ me: false, t: "👋 Hello! I'm your UniPrep study assistant. Ask me to explain a concept, create a study plan, or generate practice questions." }]); const [t, setT] = useState(""); const box = useRef(null);
  useEffect(() => { box.current.scrollTop = box.current.scrollHeight; }, [m]);
  const send = () => { const q = t.trim(); if (!q) return; setM((x) => [...x, { me: true, t: q }, { me: false, t: answer(q) }]); setT(""); };
  return (<Page><Head title="AI Learning Assistant" sub="Ask questions about your course materials, professor notes, or any subject."><span className="tag">Demo assistant</span></Head>
    <div className="card"><div className="chat-box" ref={box} aria-live="polite">{m.map((x, i) => <div key={i} className={"bubble" + (x.me ? " me" : "")}>{x.t}</div>)}</div>
      <div className="chat-send"><input className="field" style={{margin:0}} value={t} onChange={(e) => setT(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Ask anything from your study materials..." aria-label="Your question" /><button className="btn" onClick={send}>Send ➤</button></div>
      <p className="small muted">This local study helper works without an external AI service. Its guidance is based on the subject keywords you enter.</p></div></Page>);
}
