"use client";
import { useRouter } from "next/navigation";
import { useApp, NAV } from "../../../components/AppShell";import TLink from "../../../components/TLink";import { Page, Head, CourseRow } from "../../../components/Parts";import * as D from "../../../lib/data";
export default function P() {
  const { profile, courses, activity, startTest } = useApp(); const router = useRouter();
  const go = (e) => { if (e.key !== "Enter") return; const t = e.target.value.toLowerCase(); const m = NAV.find((n) => n[2].toLowerCase().includes(t)); if (t && m) router.push("/" + m[0]); };
  return (<Page>
    <Head title={<>Good evening, {profile.name.split(" ")[0]}! 👋</>} sub="Keep going! Your progress is looking great."><input className="search" placeholder="⌕ Search a page and press Enter..." onKeyDown={go} aria-label="Search pages" /></Head>
    <div className="grid four">
      {[["Learning progress",`${Math.round(courses.reduce((sum, course) => sum + course.progress, 0) / courses.length)}%`,`🎓`],["Problems solved",activity.problemsSolved,"🏆"],["Mock tests",activity.testsTaken,"📋"],["Company tracks",activity.companyTracks.length,"👤"]].map(([l,v,i]) => (
        <div className="card cream stat" key={l}><div><span className="eyebrow">{l}</span><strong>{v}</strong></div><span style={{fontSize:28}}>{i}</span></div>))}
    </div>
    <div className="grid two" style={{marginTop:16}}>
      <div className="card"><div className="stat"><h3>Your next goal</h3><span className="tag">This week</span></div><h2>🏆 Complete Data Structures</h2><p>Finish arrays, linked lists and stack practice.</p><div className="progress"><i style={{width:"70%"}} /></div><small className="muted">70% completed</small><div><TLink className="btn" href="/learning">Continue learning →</TLink></div></div>
      <div className="card"><h3>Upcoming</h3>
        <div className="list-item"><div className="course-icon">📝</div><div className="course-info"><strong>Mock Test — DSA (Medium)</strong><small>Tomorrow, 7:00 PM</small></div><button className="btn secondary" onClick={() => startTest("DSA Mock Test")}>Prepare</button></div>
        <div className="list-item"><div className="course-icon">💼</div><div className="course-info"><strong>Company Prep — Amazon</strong><small>Dec 12, 6:00 PM</small></div><TLink className="btn secondary" href="/companies">View</TLink></div></div>
    </div>
    <div className="card" style={{marginTop:16}}><div className="stat"><h3>Continue learning</h3><TLink className="btn secondary" href="/learning">View all →</TLink></div>{courses.slice(0,3).map((c) => <CourseRow key={c.name} c={c} />)}</div>
  </Page>);
}
