import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Layout } from "@/components/site/Layout";
import { STATS, TEACHERS, ANNOUNCEMENTS, NOTICES } from "@/lib/school-data";
import {
  LogOut, LayoutDashboard, Megaphone, Image as ImageIcon, Users, FileText,
  Bell, Calendar, Plus, Trash2, Users as UsersIcon, GraduationCap, School as SchoolIcon,
  Monitor, BookOpen, CheckCircle2, Award,
} from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin Login | Z.P. Shala Kothali" }] }),
  component: Admin,
});

const ICONS: Record<string, typeof UsersIcon> = {
  users: UsersIcon, graduation: GraduationCap, school: SchoolIcon, monitor: Monitor,
  book: BookOpen, check: CheckCircle2, calendar: Calendar, award: Award,
};

function Admin() {
  const [authed, setAuthed] = useState(false);
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");

  const login = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo credentials — this is a static prototype (no backend on this stack).
    if (user === "admin" && pass === "admin123") { setAuthed(true); setErr(""); }
    else setErr("Invalid credentials. Try admin / admin123");
  };

  if (!authed) {
    return (
      <Layout>
        <section className="container-page py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="text-xs uppercase tracking-widest text-primary font-semibold">Restricted Area</div>
            <h1 className="mt-2 text-4xl font-bold">Admin Login</h1>
            <p className="mt-3 text-muted-foreground">
              Sign in to manage announcements, gallery, teachers, notices and student records.
              This demo uses simulated JWT-style auth for the Rural Internship prototype.
            </p>
            <div className="mt-6 p-4 rounded-xl bg-accent/60 text-accent-foreground text-sm">
              <strong>Demo credentials:</strong> username <code className="px-1.5 py-0.5 rounded bg-background">admin</code> · password <code className="px-1.5 py-0.5 rounded bg-background">admin123</code>
            </div>
          </div>
          <form onSubmit={login} className="p-8 rounded-2xl border border-border bg-card shadow-[var(--shadow-elevated)]">
            <h2 className="text-2xl font-bold">Sign in</h2>
            <label className="block mt-5">
              <span className="text-sm font-medium">Username</span>
              <input value={user} onChange={(e) => setUser(e.target.value)} className="mt-1 w-full px-3 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring" />
            </label>
            <label className="block mt-4">
              <span className="text-sm font-medium">Password</span>
              <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} className="mt-1 w-full px-3 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring" />
            </label>
            {err && <div className="mt-3 text-sm text-destructive">{err}</div>}
            <button type="submit" className="mt-5 w-full px-5 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90">
              Login as Admin
            </button>
          </form>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="container-page py-10">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs uppercase tracking-widest text-primary font-semibold">Admin Dashboard</div>
            <h1 className="text-3xl font-bold">Welcome back, Principal</h1>
          </div>
          <button onClick={() => setAuthed(false)} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:bg-accent text-sm font-semibold">
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>

        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map((s) => {
            const Icon = ICONS[s.icon] ?? UsersIcon;
            return (
              <div key={s.label} className="p-5 rounded-2xl border border-border bg-card">
                <Icon className="h-5 w-5 text-primary" />
                <div className="mt-2 text-2xl font-bold">{s.value}{s.suffix ?? ""}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 grid lg:grid-cols-3 gap-6">
          <Panel icon={Megaphone} title="Announcements">
            <ul className="divide-y divide-border">
              {ANNOUNCEMENTS.slice(0, 4).map((a) => (
                <li key={a.title} className="py-2.5 flex justify-between items-center gap-2">
                  <div className="text-sm truncate">{a.title}</div>
                  <button className="text-destructive hover:bg-destructive/10 p-1.5 rounded-md" aria-label="Delete"><Trash2 className="h-4 w-4" /></button>
                </li>
              ))}
            </ul>
            <button className="mt-3 w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg gradient-brand text-white text-sm font-semibold">
              <Plus className="h-4 w-4" /> Add announcement
            </button>
          </Panel>

          <Panel icon={Users} title="Teachers">
            <ul className="divide-y divide-border">
              {TEACHERS.slice(0, 5).map((t) => (
                <li key={t.name} className="py-2.5 text-sm">
                  <div className="font-medium truncate">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.subject}</div>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel icon={Bell} title="Notices">
            <ul className="divide-y divide-border">
              {NOTICES.map((n) => (
                <li key={n.title} className="py-2.5 text-sm">
                  <div className="font-medium">{n.title}</div>
                  <div className="text-xs text-muted-foreground">{n.type}</div>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel icon={ImageIcon} title="Gallery Upload">
            <div className="border-2 border-dashed border-border rounded-xl p-6 text-center text-sm text-muted-foreground">
              Drop images here or <span className="text-primary font-semibold">browse</span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">Images are auto-geo-tagged from EXIF.</p>
          </Panel>

          <Panel icon={FileText} title="Study Materials">
            <div className="text-sm text-muted-foreground">Upload PDFs for students to download from Student Corner.</div>
            <button className="mt-3 w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-border text-sm font-semibold hover:bg-accent">
              <Plus className="h-4 w-4" /> Upload material
            </button>
          </Panel>

          <Panel icon={LayoutDashboard} title="Attendance today">
            <div className="text-4xl font-bold text-primary">94%</div>
            <div className="text-xs text-muted-foreground">387 / 412 students present</div>
            <div className="mt-3 h-2 rounded-full bg-muted overflow-hidden">
              <div className="h-full gradient-brand" style={{ width: "94%" }} />
            </div>
          </Panel>
        </div>
      </section>
    </Layout>
  );
}

function Panel({ icon: Icon, title, children }: { icon: typeof UsersIcon; title: string; children: React.ReactNode }) {
  return (
    <div className="p-6 rounded-2xl border border-border bg-card">
      <div className="flex items-center gap-2 mb-4">
        <Icon className="h-5 w-5 text-primary" />
        <h3 className="font-semibold">{title}</h3>
      </div>
      {children}
    </div>
  );
}
