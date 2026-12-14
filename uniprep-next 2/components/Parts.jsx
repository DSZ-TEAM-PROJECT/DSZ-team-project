"use client";
import { useApp } from "./AppShell";
export const Page = ({ children }) => <section className="page active">{children}</section>;
export const Head = ({ title, sub, children }) => (
  <div className="page-head"><div><h1>{title}</h1><p className="sub">{sub}</p></div>{children}</div>
);
export function CourseRow({ c }) {
  const { openCourse } = useApp();
  return (
    <div className="course searchable"><div className="course-icon">{c.icon}</div>
      <div className="course-info"><strong>{c.name}</strong><small>{c.modules} Modules · {c.notes} Notes · {c.branch} · {c.semester} Semester</small>
        <div className="progress"><i style={{ width: c.progress + "%" }} /></div></div>
      <b>{c.progress}%</b><button className="btn secondary" aria-label={"Open " + c.name} onClick={() => openCourse(c)}>›</button></div>
  );
}
