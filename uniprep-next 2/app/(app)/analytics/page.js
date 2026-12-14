"use client";
import { useApp } from "../../../components/AppShell";
import { Head, Page } from "../../../components/Parts";

export default function AnalyticsPage() {
  const { activity, courses } = useApp();
  const progress = Math.round(courses.reduce((sum, course) => sum + course.progress, 0) / courses.length);
  const recentScores = activity.assessmentHistory.slice(-8).map((item) => item.score);
  const chart = Array.from({ length: 8 }, (_, index) => recentScores[index] ?? Math.max(20, Math.min(100, progress - 22 + index * 5)));
  const skills = [["DSA", Math.min(100, 60 + Math.round(activity.problemsSolved / 20))], ["Core CS", progress], ["Aptitude", activity.averageScore], ["Communication", Math.min(100, 58 + activity.companyTracks.length * 5)]];
  return (<Page><Head title="Analytics — Performance Intelligence" sub="Track your progress, analyse performance and identify areas to improve." />
    <div className="grid four">{[["Learning progress", `${progress}%`], ["Problems solved", activity.problemsSolved], ["Mock tests", activity.testsTaken], ["Avg. score", `${activity.averageScore}%`]].map(([label, value]) => <div className="card cream" key={label}><span className="eyebrow">{label}</span><h2>{value}</h2></div>)}</div>
    <div className="grid two" style={{ marginTop: 16 }}><div className="card"><div className="stat"><h3>Learning progress</h3><span className="small muted">Last 8 check-ins</span></div><div className="bar-chart">{chart.map((height, index) => <div className="bar" key={index} style={{ height: `${height}%` }}><span>W{index + 1}</span></div>)}</div></div>
      <div className="card"><h3>Skills-wise mastery</h3>{skills.map(([skill, value]) => <div key={skill}><p>{skill} <b style={{ float: "right" }}>{value}%</b></p><div className="progress"><i style={{ width: `${value}%` }} /></div></div>)}<p className="small muted">Complete course activities, coding practice, and tests to refresh these metrics.</p></div></div>
    {!!activity.assessmentHistory.length && <div className="card" style={{ marginTop: 16 }}><h3>Recent assessment results</h3>{activity.assessmentHistory.slice().reverse().slice(0, 5).map((result) => <div className="list-item" key={`${result.name}-${result.date}`}><div className="course-info"><strong>{result.name}</strong><small>{new Date(result.date).toLocaleDateString()}</small></div><b>{result.score}%</b></div>)}</div>}
  </Page>);
}
