"use client";
import { useState } from "react";
import { useApp, NAV } from "../../../components/AppShell";import TLink from "../../../components/TLink";import { Page, Head, CourseRow } from "../../../components/Parts";import * as D from "../../../lib/data";
export default function P() {
  const { startTest } = useApp(); const [f, setF] = useState("All");
  return (<Page><Head title="Assessments & Mock Tests" sub="Test your knowledge, track your performance and improve your skills." />
    <div className="toolbar">{[["All","All tests"],["MCQ","MCQ"],["Coding","Coding"],["Subject","Subject tests"]].map(([k,l]) => <button key={k} className="btn secondary" onClick={() => setF(k)}>{l}</button>)}</div>
    <div className="grid two">{D.tests.filter((t) => f === "All" || t.type === f).map((t) => (
      <div className="card" key={t.name}><div className="stat"><span className="tag">{t.type}</span><span>📝</span></div><h3>{t.name}</h3><p>{t.detail}</p><button className="btn" onClick={() => startTest(t.name)}>Start Test →</button></div>))}</div>
  </Page>);
}
