"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "../../../components/AppShell";
import TLink from "../../../components/TLink";
import { Page } from "../../../components/Parts";

export default function LoginPage() {
  const { login, resetPassword, toast } = useApp();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [reset, setReset] = useState(false);
  const submit = (event) => {
    event.preventDefault();
    const result = login(email, password, remember);
    toast(result.message);
    if (result.ok) router.push("/dashboard");
  };
  const changePassword = (event) => {
    event.preventDefault();
    const result = resetPassword(email, password);
    toast(result.message);
    if (result.ok) { setReset(false); setPassword(""); }
  };
  return (<Page><div className="auth-wrap"><div className="auth-card"><div className="brand">🎓 UniPrep AI</div><h1 style={{ marginTop: 18 }}>{reset ? "Reset local password" : "Login to Your Account"}</h1><p className="muted">{reset ? "Update the password for an account stored in this browser." : "Welcome back! Continue your learning journey."}</p>
    <form onSubmit={reset ? changePassword : submit}><label className="label">Email</label><input className="field" type="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="email" />
      <label className="label">{reset ? "New password" : "Password"}</label><input className="field" type="password" placeholder={reset ? "At least 6 characters" : "Enter password"} value={password} onChange={(event) => setPassword(event.target.value)} required minLength="6" autoComplete={reset ? "new-password" : "current-password"} />
      {!reset && <div className="stat small"><label><input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} /> Remember me</label><button className="link text-button" type="button" onClick={() => setReset(true)}>Forgot password?</button></div>}
      <button className="btn" type="submit">{reset ? "Update password" : "Login"}</button>
    </form>
    {reset ? <div className="auth-switch"><button className="link text-button" onClick={() => setReset(false)}>Back to login</button></div> : <div className="auth-switch">Don't have an account? <TLink className="link" href="/signup">Sign up</TLink></div>}
  </div></div></Page>);
}
