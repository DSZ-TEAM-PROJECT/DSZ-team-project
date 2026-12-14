"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "../../../components/AppShell";
import { Head, Page } from "../../../components/Parts";

export default function ProfilePage() {
  const { profile, saveProfile, settings, updateSettings, logout, isAuthenticated, toast } = useApp();
  const router = useRouter();
  const [form, setForm] = useState(profile);
  useEffect(() => setForm(profile), [profile]);
  const set = (key) => (event) => setForm({ ...form, [key]: event.target.value });
  const signOut = () => { logout(); router.push("/login"); toast("You have been logged out."); };
  return (<Page><Head title="Profile & Settings" sub="Manage your profile, preferences and account settings." />
    <div className="grid two">
      <div className="card"><div className="profile"><div className="avatar">👨‍🎓</div><div><h2>{profile.name}</h2><p>{profile.email}</p></div></div><hr style={{ borderColor: "#79543b", margin: "20px 0" }} />
        <label className="label">Full name</label><input className="field" value={form.name} onChange={set("name")} />
        <label className="label">Email</label><input className="field" type="email" value={form.email} onChange={set("email")} />
        <label className="label">College / University</label><input className="field" placeholder="Your college" value={form.college} onChange={set("college")} />
        <label className="label">Branch</label><select className="field" value={form.branch} onChange={set("branch")}>{["CSE", "IT", "ECE", "Other"].map((item) => <option key={item}>{item}</option>)}</select>
        <button className="btn" onClick={() => saveProfile(form)}>Save profile</button></div>
      <div className="card"><h3>Preferences</h3><label className="label">Theme</label><select className="field" value={settings.light ? "light" : "warm"} onChange={(event) => { const light = event.target.value === "light"; updateSettings({ light }); toast(light ? "Light theme enabled." : "Warm dark theme enabled."); }}><option value="warm">Warm dark (default)</option><option value="light">Light cream</option></select>
        <label className="label">Notifications</label>
        <div className="list-item"><span>🔔</span><div className="course-info"><strong>Study reminders</strong><small>Get reminders for your learning goals</small></div><input type="checkbox" checked={settings.studyReminders} onChange={(event) => updateSettings({ studyReminders: event.target.checked })} aria-label="Study reminders" /></div>
        <div className="list-item"><span>📩</span><div className="course-info"><strong>Placement updates</strong><small>Company and internship alerts</small></div><input type="checkbox" checked={settings.placementUpdates} onChange={(event) => updateSettings({ placementUpdates: event.target.checked })} aria-label="Placement updates" /></div>
        {isAuthenticated ? <button className="btn secondary" style={{ marginTop: 16 }} onClick={signOut}>Log out</button> : <button className="btn secondary" style={{ marginTop: 16 }} onClick={() => router.push("/login")}>Log in</button>}
      </div>
    </div>
  </Page>);
}
