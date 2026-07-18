import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/site/Layout";

export const Route = createFileRoute("/academics")({
  head: () => ({ meta: [{ title: "Academics | Z.P. Shala Kothali" }, { name: "description", content: "Curriculum, subjects and class-wise information." }] }),
  component: Academics,
});

const CLASSES = [
  { c: "Std. I", subj: ["Marathi", "Maths", "EVS", "Drawing"], students: 48 },
  { c: "Std. II", subj: ["Marathi", "Maths", "EVS", "English"], students: 46 },
  { c: "Std. III", subj: ["Marathi", "Maths", "EVS", "English", "Hindi"], students: 52 },
  { c: "Std. IV", subj: ["Marathi", "Maths", "EVS", "English", "Hindi"], students: 50 },
  { c: "Std. V", subj: ["Marathi", "Maths", "Science", "English", "Hindi", "SST"], students: 54 },
  { c: "Std. VI", subj: ["Marathi", "Maths", "Science", "English", "Hindi", "SST", "Computer"], students: 55 },
  { c: "Std. VII", subj: ["Marathi", "Maths", "Science", "English", "Hindi", "SST", "Computer"], students: 53 },
  { c: "Std. VIII", subj: ["Marathi", "Maths", "Science", "English", "Hindi", "SST", "Computer"], students: 54 },
];

function Academics() {
  return (
    <Layout>
      <PageHeader title="Academics" marathi="शैक्षणिक विभाग" subtitle="Maharashtra State Board syllabus in Marathi medium, Std. I to VIII." />
      <section className="container-page py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {CLASSES.map((c) => (
            <div key={c.c} className="p-5 rounded-2xl border border-border bg-card hover:shadow-[var(--shadow-soft)] transition-shadow">
              <div className="flex items-center justify-between">
                <div className="text-lg font-bold">{c.c}</div>
                <span className="text-xs px-2 py-0.5 rounded-full bg-accent text-accent-foreground font-semibold">{c.students} students</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {c.subj.map((s) => (
                  <span key={s} className="text-[11px] px-2 py-0.5 rounded-md bg-muted text-foreground/80">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 grid md:grid-cols-2 gap-8">
          <div className="p-8 rounded-2xl border border-border bg-card">
            <h2 className="text-2xl font-bold">Curriculum Approach</h2>
            <p className="mt-3 text-muted-foreground">
              Our teaching follows the Maharashtra State Council of Educational Research
              and Training (SCERT) syllabus, blending textbook learning with activity-based
              methods, storytelling, and digital content from the DIKSHA portal.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-foreground/80 list-disc pl-5">
              <li>Continuous & comprehensive evaluation (CCE)</li>
              <li>Weekly reading & writing improvement periods</li>
              <li>Monthly parent progress cards</li>
              <li>Remedial classes for slow learners</li>
            </ul>
          </div>
          <div className="p-8 rounded-2xl gradient-brand text-white">
            <h2 className="text-2xl font-bold">Co-curricular Activities</h2>
            <ul className="mt-4 space-y-2 text-white/90 text-sm list-disc pl-5">
              <li>Weekly assembly with student-led news reading</li>
              <li>Drawing, music, drama and dance competitions</li>
              <li>Kabaddi, kho-kho, cricket and athletics</li>
              <li>Science exhibitions and essay competitions</li>
              <li>Yoga and meditation sessions every morning</li>
            </ul>
          </div>
        </div>
      </section>
    </Layout>
  );
}
