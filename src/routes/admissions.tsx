import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/site/Layout";
import { Download, CheckCircle2, FileCheck2 } from "lucide-react";

export const Route = createFileRoute("/admissions")({
  head: () => ({ meta: [{ title: "Admissions | Z.P. Shala Kothali" }, { name: "description", content: "Admission process, eligibility, documents and forms." }] }),
  component: Admissions,
});

const STEPS = [
  "Collect the admission form from the school office or download online.",
  "Fill in student, parent and address details in Marathi/English.",
  "Attach required documents (self-attested photocopies).",
  "Submit at the school office between 10 AM – 3 PM (Mon – Sat).",
  "Attend a brief interaction with the class teacher.",
  "Confirmation letter is issued within 3 working days.",
];

const DOCS = [
  "Birth Certificate (Municipal / Gram Panchayat)",
  "Aadhaar Card (student & parent)",
  "Previous school Transfer Certificate (if any)",
  "Caste Certificate (if applicable)",
  "Passport-size photographs (4 nos.)",
  "Residence proof",
];

function Admissions() {
  return (
    <Layout>
      <PageHeader title="Admissions 2026 – 27" marathi="प्रवेश प्रक्रिया" subtitle="Now open for Std. I to VIII. Admissions are free under the RTE Act." />

      <section className="container-page py-12 grid lg:grid-cols-2 gap-8">
        <div className="p-8 rounded-2xl border border-border bg-card">
          <h2 className="text-2xl font-bold">Eligibility</h2>
          <ul className="mt-4 space-y-3">
            {[
              "Age 6+ years for Std. I on 30th September of admission year.",
              "Residence within Kothali village / neighbouring habitations.",
              "For higher classes, previous school leaving certificate required.",
              "No admission fee — school follows RTE norms.",
            ].map((e) => (
              <li key={e} className="flex gap-3 text-sm"><CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />{e}</li>
            ))}
          </ul>
        </div>
        <div className="p-8 rounded-2xl gradient-brand text-white">
          <h2 className="text-2xl font-bold">Required Documents</h2>
          <ul className="mt-4 space-y-3">
            {DOCS.map((d) => (
              <li key={d} className="flex gap-3 text-sm"><FileCheck2 className="h-5 w-5 shrink-0 mt-0.5" />{d}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page pb-6">
        <h2 className="text-2xl font-bold mb-6">Admission Process</h2>
        <ol className="grid md:grid-cols-3 gap-4">
          {STEPS.map((s, i) => (
            <li key={i} className="p-5 rounded-2xl border border-border bg-card">
              <div className="h-8 w-8 rounded-full gradient-brand text-white grid place-items-center font-bold">{i + 1}</div>
              <p className="mt-3 text-sm text-foreground/80">{s}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-page py-10">
        <div className="p-8 rounded-2xl border-2 border-dashed border-primary/40 bg-accent/30 text-center">
          <h3 className="text-2xl font-bold">Download Admission Form</h3>
          <p className="mt-2 text-muted-foreground">Available in Marathi and English (PDF, 210 KB)</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <a href="#" onClick={(e) => e.preventDefault()} className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-primary text-primary-foreground font-semibold">
              <Download className="h-4 w-4" /> Marathi Form
            </a>
            <a href="#" onClick={(e) => e.preventDefault()} className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-secondary text-secondary-foreground font-semibold">
              <Download className="h-4 w-4" /> English Form
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
