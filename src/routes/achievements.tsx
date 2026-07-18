import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/site/Layout";
import { ACHIEVEMENTS } from "@/lib/school-data";
import { Trophy } from "lucide-react";

export const Route = createFileRoute("/achievements")({
  head: () => ({ meta: [{ title: "Achievements | Z.P. Shala Kothali" }, { name: "description", content: "Student, teacher and school achievements over the years." }] }),
  component: Achievements,
});

function Achievements() {
  return (
    <Layout>
      <PageHeader title="Achievements & Awards" marathi="यश आणि पुरस्कार" subtitle="Recognition earned by our students, teachers and the institution." />
      <section className="container-page py-12">
        <div className="relative border-l-2 border-primary/30 pl-8 space-y-8">
          {ACHIEVEMENTS.map((a) => (
            <div key={a.title} className="relative">
              <div className="absolute -left-[41px] h-8 w-8 rounded-full gradient-brand text-white grid place-items-center shadow-[var(--shadow-soft)]">
                <Trophy className="h-4 w-4" />
              </div>
              <div className="p-5 rounded-2xl border border-border bg-card">
                <div className="text-xs font-semibold text-primary">{a.year}</div>
                <div className="mt-1 font-bold text-lg">{a.title}</div>
                <div className="text-sm text-muted-foreground mt-1">{a.who}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-4">
          {[
            { n: "42+", l: "Student awards" },
            { n: "8", l: "Teacher recognitions" },
            { n: "5", l: "Institutional awards" },
          ].map((x) => (
            <div key={x.l} className="p-8 rounded-2xl gradient-brand text-white text-center">
              <div className="text-4xl font-bold">{x.n}</div>
              <div className="text-white/85 mt-1">{x.l}</div>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
