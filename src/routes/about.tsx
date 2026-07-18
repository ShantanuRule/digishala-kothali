import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/site/Layout";
import { SCHOOL, FACILITIES } from "@/lib/school-data";
import { Award, BookOpen, Building2, Target } from "lucide-react";
import schoolImg from "@/assets/school-hero.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About the School | Z.P. Shala Kothali" }, { name: "description", content: "History, profile, objectives and facilities of Z.P. Uchcha Prathamik Marathi Shala, Kothali." }] }),
  component: About,
});

function About() {
  return (
    <Layout>
      <PageHeader title="About Our School" marathi="आमच्याविषयी" subtitle="Six decades of service to the children of Kothali village." />
      <section className="container-page py-14 grid md:grid-cols-2 gap-10 items-center">
        <img src={schoolImg} alt="School" width={1920} height={1080} loading="lazy" className="rounded-2xl shadow-[var(--shadow-elevated)]" />
        <div>
          <h2 className="text-3xl font-bold">Our History</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Established in {SCHOOL.established} under the Zilla Parishad, Jalgaon,
            {" "}{SCHOOL.name} began with a single classroom and 32 students. Today, it
            proudly educates over 400 children from Std. I to VIII, with digital classrooms,
            a computer lab, a well-stocked library, and dedicated teaching staff.
          </p>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            The school is recognized under the RTE Act and follows the Maharashtra State
            Board curriculum in Marathi medium, with English and Hindi as additional languages.
          </p>
        </div>
      </section>

      <section className="container-page py-8">
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { icon: Building2, label: "UDISE Code", value: SCHOOL.udise },
            { icon: BookOpen, label: "Medium", value: "Marathi" },
            { icon: Award, label: "Established", value: String(SCHOOL.established) },
          ].map((s) => (
            <div key={s.label} className="p-6 rounded-2xl border border-border bg-card">
              <s.icon className="h-6 w-6 text-primary" />
              <div className="mt-3 text-2xl font-bold">{s.value}</div>
              <div className="text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page py-14 grid md:grid-cols-2 gap-8">
        <div className="p-8 rounded-2xl gradient-brand text-white">
          <Target className="h-8 w-8" />
          <h3 className="mt-3 text-2xl font-bold">Our Objectives</h3>
          <ul className="mt-4 space-y-2 text-white/90 text-sm">
            <li>• Deliver quality Marathi-medium primary education aligned with NEP 2020.</li>
            <li>• Bridge the digital divide through smart classrooms and computer literacy.</li>
            <li>• Encourage moral values, hygiene, sports and cultural awareness.</li>
            <li>• Foster active parent and village community participation.</li>
            <li>• Achieve 100% enrollment, retention and learning outcomes.</li>
          </ul>
        </div>
        <div className="p-8 rounded-2xl border border-border bg-card">
          <h3 className="text-2xl font-bold">School Profile</h3>
          <dl className="mt-4 divide-y divide-border text-sm">
            {[
              ["Board", "Maharashtra State Board (SSC)"],
              ["Classes", "Std. I to VIII"],
              ["Sections", "2 per standard"],
              ["Working Days", "Mon – Sat"],
              ["Timing", "10:00 AM – 4:30 PM"],
              ["Language", "Marathi (primary), English & Hindi"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between py-2.5"><dt className="text-muted-foreground">{k}</dt><dd className="font-medium">{v}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container-page py-10">
        <h2 className="text-3xl font-bold">Infrastructure & Facilities</h2>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FACILITIES.map((f) => (
            <div key={f.title} className="p-5 rounded-2xl border border-border bg-card hover:-translate-y-1 transition-transform">
              <div className="h-10 w-10 rounded-xl bg-accent text-accent-foreground grid place-items-center font-bold">
                {f.title[0]}
              </div>
              <div className="mt-3 font-semibold">{f.title}</div>
              <p className="text-sm text-muted-foreground mt-1">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
