"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import TLink from "./TLink";
import { courses0 } from "../lib/data";

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);
export const NAV = [["dashboard", "▦", "Dashboard"], ["learning", "▤", "Learning"], ["assessments", "☑", "Assessments"], ["coding", "⌘", "Coding Arena"], ["ai", "✧", "AI Learning"], ["careers", "♧", "Career & Jobs"], ["companies", "▣", "Placements"], ["analytics", "◔", "Analytics"], ["profile", "⚙", "Settings"]];

const defaultProfile = { name: "Student Name", email: "student@example.com", college: "", branch: "CSE" };
const defaultSettings = { light: false, studyReminders: true, placementUpdates: true };
const defaultActivity = { testsTaken: 6, averageScore: 72, problemsSolved: 148, learningSessions: 0, companyTracks: [], savedOpportunities: [], assessmentHistory: [] };
const questionBank = [
  { question: "Which data structure follows the LIFO principle?", options: ["Queue", "Stack", "Tree"], answer: "Stack" },
  { question: "What is the average lookup time of a hash map?", options: ["O(1)", "O(n)", "O(n²)"], answer: "O(1)" },
  { question: "Which SQL clause filters grouped results?", options: ["WHERE", "HAVING", "ORDER BY"], answer: "HAVING" },
];

const storage = {
  get(key, fallback) { try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} },
};

function Quiz({ name, onComplete }) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const current = questionBank[index];
  const selected = answers[index] || "";
  const choose = (value) => setAnswers((all) => { const next = [...all]; next[index] = value; return next; });
  const next = () => {
    if (!selected) return;
    if (index < questionBank.length - 1) return setIndex((value) => value + 1);
    onComplete(answers.filter((answer, itemIndex) => answer === questionBank[itemIndex].answer).length, questionBank.length);
  };
  return (<div className="quiz">
    <p className="muted">{name} · Question {index + 1} of {questionBank.length}</p>
    <div className="progress"><i style={{ width: `${((index + 1) / questionBank.length) * 100}%` }} /></div>
    <p><b>{current.question}</b></p>
    <div className="quiz-options">{current.options.map((option) => <label className={selected === option ? "selected" : ""} key={option}><input type="radio" name={`question-${index}`} checked={selected === option} onChange={() => choose(option)} /> {option}</label>)}</div>
    <div className="toolbar">{index > 0 && <button className="btn secondary" onClick={() => setIndex((value) => value - 1)}>Back</button>}<button className="btn" disabled={!selected} onClick={next}>{index === questionBank.length - 1 ? "Finish test" : "Next question"}</button></div>
  </div>);
}

function CourseWorkspace({ courseName }) {
  const { courses, completeCourseActivity } = useApp();
  const course = courses.find((item) => item.name === courseName);
  if (!course) return <p>This course is no longer available.</p>;
  return (<div>
    <p><b>{course.modules}</b> modules · <b>{course.notes}</b> notes · <b>{course.progress}%</b> complete</p>
    <div className="progress"><i style={{ width: `${course.progress}%` }} /></div>
    <p className="muted">Each completed activity updates your course progress and analytics.</p>
    <div className="toolbar"><button className="btn" onClick={() => completeCourseActivity(courseName, "lecture")}>▶ Complete lecture</button><button className="btn secondary" onClick={() => completeCourseActivity(courseName, "notes")}>📄 Read notes</button><button className="btn secondary" onClick={() => completeCourseActivity(courseName, "practice")}>✍ Finish practice</button></div>
  </div>);
}

export default function AppShell({ children }) {
  const path = usePathname();
  const router = useRouter();
  const root = useRef(null);
  const timer = useRef();
  const [courses, setCourses] = useState(courses0);
  const [profile, setProfile] = useState(defaultProfile);
  const [settings, setSettings] = useState(defaultSettings);
  const [activity, setActivity] = useState(defaultActivity);
  const [accountEmail, setAccountEmail] = useState("");
  const [hydrated, setHydrated] = useState(false);
  const [modal, setModal] = useState(null);
  const [msg, setMsg] = useState("");

  const toast = useCallback((message) => { setMsg(message); clearTimeout(timer.current); timer.current = setTimeout(() => setMsg(""), 2600); }, []);
  const closeModal = useCallback(() => setModal(null), []);
  const openModal = useCallback((title, body) => setModal({ title, body }), []);

  useEffect(() => {
    const legacyUser = storage.get("uniprepDemoUser", null);
    const existingUsers = storage.get("uniprepUsers", []);
    if (legacyUser && !existingUsers.some((user) => user.email === legacyUser.email)) storage.set("uniprepUsers", [...existingUsers, { ...legacyUser, email: legacyUser.email.toLowerCase(), branch: legacyUser.branch || "CSE" }]);
    const savedCourses = storage.get("uniprepCourses", courses0);
    const savedProfile = storage.get("uniprepProfile", defaultProfile);
    const savedSettings = storage.get("uniprepSettings", defaultSettings);
    const savedActivity = storage.get("uniprepActivity", defaultActivity);
    const sessionEmail = localStorage.getItem("uniprepSession") || sessionStorage.getItem("uniprepSession");
    const users = storage.get("uniprepUsers", []);
    const activeUser = users.find((user) => user.email === sessionEmail);
    setCourses(Array.isArray(savedCourses) ? savedCourses : courses0);
    setSettings({ ...defaultSettings, ...savedSettings });
    setActivity({ ...defaultActivity, ...savedActivity });
    if (activeUser) {
      const nextProfile = { ...defaultProfile, ...activeUser };
      setProfile(nextProfile); storage.set("uniprepProfile", nextProfile); setAccountEmail(activeUser.email);
    } else setProfile({ ...defaultProfile, ...savedProfile });
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated || accountEmail || path === "/login" || path === "/signup") return;
    router.replace("/login");
  }, [hydrated, accountEmail, path, router]);

  useEffect(() => {
    const closeOnEscape = (event) => event.key === "Escape" && closeModal();
    addEventListener("keydown", closeOnEscape);
    return () => { removeEventListener("keydown", closeOnEscape); clearTimeout(timer.current); };
  }, [closeModal]);

  useEffect(() => {
    if (!hydrated || !accountEmail || path === "/login" || path === "/signup" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".page .card", { opacity: 0, y: 18, duration: 0.5, stagger: 0.05, ease: "power3.out", clearProps: "all", delay: 0.15 });
      gsap.from(".page .progress i", { width: 0, duration: 0.9, ease: "power3.out", delay: 0.3 });
      gsap.from(".page .bar-chart .bar", { height: 0, duration: 0.9, stagger: 0.07, ease: "power3.out", delay: 0.3 });
    }, root);
    return () => ctx.revert();
  }, [path, hydrated, accountEmail]);

  const persistCourses = (next) => { setCourses(next); storage.set("uniprepCourses", next); };
  const persistActivity = (next) => { setActivity(next); storage.set("uniprepActivity", next); };
  const persistProfile = (next) => { setProfile(next); storage.set("uniprepProfile", next); };
  const updateSettings = (partial) => { const next = { ...settings, ...partial }; setSettings(next); storage.set("uniprepSettings", next); };

  const saveProfile = (input) => {
    const next = { ...profile, ...input, name: input.name?.trim() || "Student Name", email: input.email?.trim().toLowerCase() || profile.email };
    if (!/^\S+@\S+\.\S+$/.test(next.email)) { toast("Enter a valid email address."); return false; }
    if (accountEmail) {
      const users = storage.get("uniprepUsers", []);
      if (next.email !== accountEmail && users.some((user) => user.email === next.email)) { toast("An account already uses that email address."); return false; }
      storage.set("uniprepUsers", users.map((user) => user.email === accountEmail ? { ...user, ...next } : user));
      if (next.email !== accountEmail) { localStorage.setItem("uniprepSession", next.email); sessionStorage.removeItem("uniprepSession"); setAccountEmail(next.email); }
    }
    persistProfile(next); toast("Profile saved on this device."); return true;
  };

  const register = (input) => {
    const user = { name: input.name.trim(), college: input.college.trim(), email: input.email.trim().toLowerCase(), password: input.password, branch: "CSE" };
    if (!user.name || !/^\S+@\S+\.\S+$/.test(user.email) || user.password.length < 6) return { ok: false, message: "Enter your name, a valid email and a password of 6+ characters." };
    const users = storage.get("uniprepUsers", []);
    if (users.some((item) => item.email === user.email)) return { ok: false, message: "An account with that email already exists. Please log in." };
    storage.set("uniprepUsers", [...users, user]); localStorage.setItem("uniprepSession", user.email);
    persistProfile({ ...defaultProfile, ...user }); setAccountEmail(user.email);
    return { ok: true, message: "Account created. Welcome to UniPrep AI!" };
  };

  const login = (email, password, remember = true) => {
    const user = storage.get("uniprepUsers", []).find((item) => item.email === email.trim().toLowerCase() && item.password === password);
    if (!user) return { ok: false, message: "We could not find an account with those credentials." };
    const target = remember ? localStorage : sessionStorage; const other = remember ? sessionStorage : localStorage;
    target.setItem("uniprepSession", user.email); other.removeItem("uniprepSession");
    persistProfile({ ...defaultProfile, ...user }); setAccountEmail(user.email);
    return { ok: true, message: `Welcome back, ${user.name.split(" ")[0]}!` };
  };

  const resetPassword = (email, password) => {
    const normalized = email.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(normalized) || password.length < 6) return { ok: false, message: "Enter a valid account email and a new password of 6+ characters." };
    const users = storage.get("uniprepUsers", []);
    if (!users.some((user) => user.email === normalized)) return { ok: false, message: "No local account exists for that email address." };
    storage.set("uniprepUsers", users.map((user) => user.email === normalized ? { ...user, password } : user));
    return { ok: true, message: "Password updated. You can log in now." };
  };

  const logout = () => { localStorage.removeItem("uniprepSession"); sessionStorage.removeItem("uniprepSession"); setAccountEmail(""); persistProfile(defaultProfile); };

  const addCourse = (input) => {
    const name = typeof input === "string" ? input.trim() : input.name.trim();
    if (!name) return toast("Enter a course name first.");
    if (courses.some((course) => course.name.toLowerCase() === name.toLowerCase())) return toast("That course is already in your workspace.");
    const next = [...courses, { name, icon: "📘", branch: input.branch || "CSE", semester: input.semester || "5th", modules: 8, notes: 0, progress: 0 }];
    persistCourses(next); closeModal(); toast("Course added to your workspace.");
  };

  const completeCourseActivity = (courseName, type) => {
    const increments = { lecture: 5, notes: 3, practice: 7 };
    const nextCourses = courses.map((course) => course.name === courseName ? { ...course, progress: Math.min(100, course.progress + increments[type]) } : course);
    const course = nextCourses.find((item) => item.name === courseName);
    persistCourses(nextCourses);
    persistActivity({ ...activity, learningSessions: activity.learningSessions + 1, problemsSolved: activity.problemsSolved + (type === "practice" ? 5 : 0) });
    toast(course.progress === 100 ? `${courseName} is complete!` : `${type === "lecture" ? "Lecture" : type === "notes" ? "Notes" : "Practice"} recorded — ${course.progress}% complete.`);
  };

  const recordAssessment = (name, correct, total) => {
    const score = Math.round((correct / total) * 100);
    const history = [...activity.assessmentHistory, { name, score, date: new Date().toISOString() }].slice(-12);
    const testsTaken = activity.testsTaken + 1;
    const averageScore = Math.round(((activity.averageScore * activity.testsTaken) + score) / testsTaken);
    persistActivity({ ...activity, testsTaken, averageScore, assessmentHistory: history });
    closeModal(); toast(`Test complete: ${correct}/${total} correct (${score}%).`);
  };

  const startTest = (name) => openModal(name, <Quiz name={name} onComplete={(correct, total) => recordAssessment(name, correct, total)} />);
  const openCourse = (course) => openModal(course.name, <CourseWorkspace courseName={course.name} />);
  const startCompanyTrack = (company) => {
    if (activity.companyTracks.includes(company)) return toast(`${company} preparation is already in your workspace.`);
    persistActivity({ ...activity, companyTracks: [...activity.companyTracks, company] }); toast(`${company} preparation track added to your workspace.`);
  };
  const toggleOpportunity = (opportunity) => {
    const saved = activity.savedOpportunities.includes(opportunity) ? activity.savedOpportunities.filter((item) => item !== opportunity) : [...activity.savedOpportunities, opportunity];
    persistActivity({ ...activity, savedOpportunities: saved }); toast(saved.includes(opportunity) ? "Opportunity saved." : "Opportunity removed from saved items.");
  };

  const first = profile.name.split(" ")[0] || "Student";
  const value = { profile, saveProfile, courses, addCourse, completeCourseActivity, openCourse, activity, startTest, recordAssessment, startCompanyTrack, toggleOpportunity, openModal, closeModal, toast, settings, updateSettings, hydrated, register, login, resetPassword, logout, isAuthenticated: Boolean(accountEmail) };
  return (
    <Ctx.Provider value={value}>
      {hydrated && (accountEmail || path === "/login" || path === "/signup") && (
        <div className={`uapp${settings.light ? " light" : ""}`} ref={root}>
          <div className="app"><header className="topbar"><TLink className="brand" href="/dashboard"><span className="brand-mark">🎓</span> UniPrep AI</TLink><div className="top-actions"><span className="small muted">Welcome, {first}</span><TLink className="pill secondary" href="/profile">Profile</TLink>{accountEmail ? <button className="pill" onClick={() => { logout(); router.push("/login"); toast("You have been logged out."); }}>Log out</button> : <TLink className="pill" href="/login">Log in</TLink>}</div></header>
            <div className="layout"><aside className="sidebar"><div className="side-brand">✦ YOUR WORKSPACE</div>{NAV.map(([id, icon, label]) => <TLink key={id} href={`/${id}`} className={`nav-btn${path === `/${id}` ? " active" : ""}`}><span>{icon}</span><span>{label}</span></TLink>)}</aside><main>{children}<div className="footer">© 2026 UniPrep AI · Learn smarter. Practice better. Get placed.</div></main></div>
          </div>
          {modal && <div className="modal-backdrop show" onMouseDown={(event) => event.target === event.currentTarget && closeModal()}><div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div className="modal-head"><h2 id="modal-title">{modal.title}</h2><button className="close" aria-label="Close" onClick={closeModal}>×</button></div><div>{modal.body}</div></div></div>}
          {msg && <div className="toast show" role="status">{msg}</div>}
        </div>
      )}
    </Ctx.Provider>
  );
}
