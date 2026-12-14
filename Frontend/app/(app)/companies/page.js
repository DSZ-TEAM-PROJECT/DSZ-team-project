"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useApp } from "../../../components/AppShell";
import { Head, Page } from "../../../components/Parts";
import * as D from "../../../lib/data";

function CompanyTrack({ company }) {
  const router = useRouter();
  const { activity, closeModal, startCompanyTrack, startTest } = useApp();
  const added = activity.companyTracks.includes(company.name);
  const openCoding = () => { startCompanyTrack(company.name); closeModal(); router.push("/coding"); };
  return (<div>
    <p>{company.name}'s preparation track includes coding questions, aptitude practice, and interview preparation.</p>
    <div className="list-item"><span>⌘</span><div className="course-info"><strong>Coding practice</strong><small>{company.problems} curated problems</small></div><button className="btn secondary" onClick={openCoding}>Practice</button></div>
    <div className="list-item"><span>☑</span><div className="course-info"><strong>Assessment</strong><small>Timed placement-style quiz</small></div><button className="btn secondary" onClick={() => startTest(`${company.name} placement mock`)}>Start</button></div>
    <div className="toolbar"><button className="btn" disabled={added} onClick={() => startCompanyTrack(company.name)}>{added ? "Track added" : "Add preparation track"}</button></div>
  </div>);
}

export default function CompaniesPage() {
  const { activity, openModal } = useApp();
  const [type, setType] = useState("All");
  const [level, setLevel] = useState("All levels");
  const [query, setQuery] = useState("");
  const list = D.companies.filter((company) => (type === "All" || company.type === type) && (level === "All levels" || company.level === level) && company.name.toLowerCase().includes(query.toLowerCase()));
  return (<Page><Head title="Company Preparation" sub="Practice company-wise DSA, aptitude, interview and placement papers."><input className="search" placeholder="Search companies..." value={query} onChange={(event) => setQuery(event.target.value)} /></Head>
    <div className="toolbar"><select className="select" value={type} onChange={(event) => setType(event.target.value)} aria-label="Company type">{["All", "Product", "Service"].map((item) => <option key={item}>{item}</option>)}</select><select className="select" value={level} onChange={(event) => setLevel(event.target.value)} aria-label="Level">{["All levels", "Beginner", "Intermediate", "Advanced"].map((item) => <option key={item}>{item}</option>)}</select><span className="muted small">{activity.companyTracks.length} track{activity.companyTracks.length === 1 ? "" : "s"} saved</span></div>
    <div className="grid four">{list.map((company) => <div className="card cream" key={company.name}><div style={{ fontSize: 30 }}>{company.icon}</div><h3>{company.name}</h3><span className="tag">{company.type}</span><p>{company.pages} practice sets · {company.problems} problems</p><small>{company.level}</small><div style={{ marginTop: 12 }}><button className="btn" onClick={() => openModal(`${company.name} Preparation`, <CompanyTrack company={company} />)}>Explore →</button></div></div>)}</div>
    {!list.length && <p className="muted">No companies match these filters.</p>}
  </Page>);
}
