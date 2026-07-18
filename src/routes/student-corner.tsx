import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/site/Layout";
import { STUDY_MATERIALS, TIMETABLE, NOTICES } from "@/lib/school-data";
import { Download, FileText, Award, Bell } from "lucide-react";

export const Route = createFileRoute("/student-corner")({
  head: () => ({ meta: [{ title: "Student Corner | Z.P. Shala Kothali" }, { name: "description", content: "Study materials, homework, timetable, notices and scholarship information." }] }),
  component: Corner,
});

function Corner() {
  return (
    <Layout>
      <PageHeader title="Student Corner" marathi="विद्यार्थी विभाग" subtitle="Everything students and parents need — in one place." />

      <section className="container-page py-12 grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-6 rounded-2xl border border-border bg-card">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold">Study Materials & Homework</h2>
          </div>
          <ul className="divide-y divide-border">
            {STUDY_MATERIALS.map((m) => (
              <li key={m.title} className="py-3 flex items-center justify-between gap-4">
                <div>
                  <div className="font-medium">{m.title}</div>
                  <div className="text-xs text-muted-foreground">{m.subject} • {m.size}</div>
                </div>
                <a href="#" onClick={(e) => e.preventDefault()} className="inline-flex items-center gap-1 text-primary text-sm font-semibold hover:underline">
                  <Download className="h-4 w-4" /> Download
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 rounded-2xl border border-border bg-card">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="h-5 w-5 text-secondary" />
            <h2 className="text-xl font-bold">Notices</h2>
          </div>
          <ul className="space-y-3">
            {NOTICES.map((n) => (
              <li key={n.title} className="p-3 rounded-lg bg-muted/50">
                <div className="text-xs text-muted-foreground flex justify-between">
                  <span>{new Date(n.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</span>
                  <span className="px-1.5 py-0.5 rounded-full bg-accent text-accent-foreground font-semibold text-[10px]">{n.type}</span>
                </div>
                <div className="mt-1 text-sm font-medium">{n.title}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page pb-6">
        <h2 className="text-2xl font-bold mb-4">Weekly Timetable</h2>
        <div className="overflow-x-auto rounded-2xl border border-border bg-card">
          <table className="w-full text-sm">
            <thead className="gradient-brand text-white">
              <tr>
                {["Period", "Time", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((h) => (
                  <th key={h} className="px-3 py-3 text-left font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {TIMETABLE.map((r) => (
                <tr key={r.period} className={r.period === "Break" ? "bg-muted/40" : ""}>
                  <td className="px-3 py-2.5 font-semibold">{r.period}</td>
                  <td className="px-3 py-2.5 text-muted-foreground">{r.time}</td>
                  <td className="px-3 py-2.5">{r.mon}</td>
                  <td className="px-3 py-2.5">{r.tue}</td>
                  <td className="px-3 py-2.5">{r.wed}</td>
                  <td className="px-3 py-2.5">{r.thu}</td>
                  <td className="px-3 py-2.5">{r.fri}</td>
                  <td className="px-3 py-2.5">{r.sat}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="container-page py-10">
        <div className="p-8 rounded-2xl gradient-brand text-white flex flex-col md:flex-row items-start md:items-center gap-6 justify-between">
          <div className="flex items-start gap-4">
            <Award className="h-10 w-10 shrink-0" />
            <div>
              <h3 className="text-2xl font-bold">Scholarship Information</h3>
              <p className="text-white/90 mt-2 max-w-2xl">
                Students from SC / ST / OBC / EBC / minority and merit categories are eligible for
                pre-matric scholarships via the National Scholarship Portal. Last date to apply:
                25th July.
              </p>
            </div>
          </div>
          <a href="https://scholarships.gov.in" target="_blank" rel="noreferrer noopener" className="px-5 py-3 rounded-lg bg-white text-primary font-semibold hover:opacity-90 shrink-0">
            Apply on NSP
          </a>
        </div>
      </section>
    </Layout>
  );
}
