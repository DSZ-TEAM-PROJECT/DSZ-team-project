"use client";
import { useState } from "react";
import { useApp, NAV } from "../../../components/AppShell";import TLink from "../../../components/TLink";import { Page, Head, CourseRow } from "../../../components/Parts";import * as D from "../../../lib/data";
function AddCourse() {
  const { addCourse } = useApp();
  const [form, setForm] = useState({ name: "", branch: "CSE", semester: "5th" });
  const set = (key) => (event) => setForm({ ...form, [key]: event.target.value });
  return (<><label className="label">Course name</label><input className="field" value={form.name} onChange={set("name")} placeholder="e.g. Computer Networks" autoFocus />
    <label className="label">Branch</label><select className="field" value={form.branch} onChange={set("branch")}>{["CSE", "IT", "ECE", "Other"].map((item) => <option key={item}>{item}</option>)}</select>
    <label className="label">Semester</label><select className="field" value={form.semester} onChange={set("semester")}>{["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th"].map((item) => <option key={item}>{item}</option>)}</select>
    <button className="btn" onClick={() => addCourse(form)}>Add course</button></>);
}
export default function P() {
  const { courses, openModal } = useApp(); const [b, setB] = useState("All"), [s, setS] = useState("All"), [q, setQ] = useState("");
  const list = courses.filter((c) => (b === "All" || c.branch === b) && (s === "All" || c.semester === s) && c.name.toLowerCase().includes(q.toLowerCase()));
  return (<Page>
    <Head title="Learning" sub="Courses, notes, lectures and your study material."><input className="search" placeholder="Search courses, notes, lectures..." value={q} onChange={(e) => setQ(e.target.value)} /></Head>
    <div className="toolbar">
      <select className="select" value={b} onChange={(e) => setB(e.target.value)} aria-label="Branch"><option value="All">Branch: All</option>{["CSE","ECE","IT"].map((x) => <option key={x}>{x}</option>)}</select>
      <select className="select" value={s} onChange={(e) => setS(e.target.value)} aria-label="Semester"><option value="All">Semester: All</option>{["1st","2nd","3rd","4th","5th","6th","7th","8th"].map((x) => <option key={x}>{x}</option>)}</select>
      <button className="btn" onClick={() => openModal("Add a course", <AddCourse />)}>＋ Add Course</button></div>
    <div className="grid two">{list.map((c) => <CourseRow key={c.name} c={c} />)}{!list.length && <p className="muted">No courses match these filters.</p>}</div>
  </Page>);
}
