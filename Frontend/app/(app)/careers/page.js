"use client";
import { useState } from "react";
import { useApp } from "../../../components/AppShell";
import { Head, Page } from "../../../components/Parts";
import * as D from "../../../lib/data";

function OpportunityDetails({ opportunity }) {
  const { activity, toggleOpportunity } = useApp();
  const saved = activity.savedOpportunities.includes(opportunity.name);
  return (<div><p>{opportunity.desc}</p><p><b>Type:</b> {opportunity.type}<br /><b>Duration:</b> {opportunity.duration}</p><p className="muted">This local opportunity board lets you save listings to revisit. Verify the employer's site before applying.</p><button className="btn" onClick={() => toggleOpportunity(opportunity.name)}>{saved ? "Remove from saved" : "Save opportunity"}</button></div>);
}

export default function CareersPage() {
  const { activity, openModal } = useApp();
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const list = D.careers.filter((opportunity) => (filter === "All" || filter === opportunity.type || (filter === "Saved" && activity.savedOpportunities.includes(opportunity.name))) && opportunity.name.toLowerCase().includes(query.toLowerCase()));
  return (<Page><Head title="Career & Opportunities" sub="Find internships, jobs, scholarships and government opportunities."><input className="search" placeholder="Search opportunities..." value={query} onChange={(event) => setQuery(event.target.value)} /></Head>
    <div className="toolbar">{[["All", "All"], ["Internship", "Internships"], ["Job", "Jobs"], ["Saved", `Saved (${activity.savedOpportunities.length})`]].map(([key, label]) => <button key={key} className={`btn secondary${filter === key ? " selected-control" : ""}`} onClick={() => setFilter(key)}>{label}</button>)}</div>
    <div className="grid two">{list.map((opportunity) => <div className="card" key={opportunity.name}><div className="stat"><span className="tag">{opportunity.type}</span><span>💼</span></div><h3>{opportunity.name}</h3><p>{opportunity.desc}</p><small className="muted">{opportunity.duration}</small><div style={{ marginTop: 12 }}><button className="btn" onClick={() => openModal(opportunity.name, <OpportunityDetails opportunity={opportunity} />)}>View details →</button></div></div>)}</div>
    {!list.length && <p className="muted">No opportunities match this view.</p>}
  </Page>);
}
