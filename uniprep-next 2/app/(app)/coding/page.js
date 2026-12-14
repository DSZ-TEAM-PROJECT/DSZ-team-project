"use client";
import { useState } from "react";
import { useApp, NAV } from "../../../components/AppShell";import TLink from "../../../components/TLink";import { Page, Head, CourseRow } from "../../../components/Parts";import * as D from "../../../lib/data";
export default function P() {
  const [code, setCode] = useState(D.starterCode), [out, setOut] = useState("Output will appear here.");
  const run = () => { try { const logs = []; const c = { log: (...a) => logs.push(a.map((x) => typeof x === "object" ? JSON.stringify(x) : String(x)).join(" ")), error: (...a) => logs.push(a.join(" ")) };
    new Function("console", code)(c); setOut(logs.join("\n") || "Code executed successfully (no output)."); } catch (e) { setOut("Error: " + e.message); } };
  return (<Page><Head title="Live Coding Arena" sub="Practice coding problems and run JavaScript in your browser."><span className="tag">JavaScript runner</span></Head>
    <div className="grid two">
      <div className="card"><div className="eyebrow">Problem of the day</div><h2>Two Sum <span className="tag">Medium</span></h2><p>Given an array of integers and a target, return the indices of the two numbers that add up to the target.</p><h3>Example</h3><div className="output">Input: nums = [2,7,11,15], target = 9{"\n"}Output: [0,1]</div><p className="small">Tip: Try using a hash map to improve time complexity.</p></div>
      <div className="card"><div className="stat"><h3>Code editor</h3><select className="select"><option>JavaScript</option></select></div>
        <textarea className="editor" spellCheck={false} value={code} onChange={(e) => setCode(e.target.value)} aria-label="Code editor" />
        <div className="toolbar"><button className="btn" onClick={run}>▶ Run Code</button><button className="btn secondary" onClick={() => { setCode(D.starterCode); setOut("Output will appear here."); }}>Reset</button></div>
        <div className="output">{out}</div></div></div></Page>);
}
