"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "../../../components/AppShell";
import TLink from "../../../components/TLink";
import { Page } from "../../../components/Parts";

export default function SignupPage() {
  const { register, toast } = useApp();
  const router = useRouter();
  const [form, setForm] = useState({ name: "", college: "", email: "", password: "" });
  const set = (key) => (event) => setForm({ ...form, [key]: event.target.value });
  const submit = (event) => {
    event.preventDefault();
    const result = register(form);
    toast(result.message);
    if (result.ok) router.push("/dashboard");
  };
  return (<Page><div className="auth-wrap"><div className="auth-card"><div className="brand">🎓 UniPrep AI</div><h1 style={{ marginTop: 18 }}>Create Your Account</h1><p className="muted">Start your university learning journey. Your account stays on this device.</p>
    <form onSubmit={submit}><label className="label">Full name</label><input className="field" placeholder="Full name" value={form.name} onChange={set("name")} required autoComplete="name" />
      <label className="label">University / College</label><input className="field" placeholder="Your university" value={form.college} onChange={set("college")} autoComplete="organization" />
      <label className="label">Email</label><input className="field" type="email" placeholder="you@example.com" value={form.email} onChange={set("email")} required autoComplete="email" />
      <label className="label">Password</label><input className="field" type="password" placeholder="At least 6 characters" value={form.password} onChange={set("password")} required minLength="6" autoComplete="new-password" />
      <button className="btn" type="submit">Sign Up</button>
    </form><div className="auth-switch">Already have an account? <TLink className="link" href="/login">Login</TLink></div></div></div></Page>);
}
