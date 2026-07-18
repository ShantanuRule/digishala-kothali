import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/site/Layout";
import { TEACHERS } from "@/lib/school-data";
import { Mail, Phone } from "lucide-react";

export const Route = createFileRoute("/staff")({
  head: () => ({ meta: [{ title: "Staff | Z.P. Shala Kothali" }, { name: "description", content: "Teacher profiles, qualifications and responsibilities." }] }),
  component: Staff,
});

function initials(name: string) {
  return name.split(" ").filter(Boolean).slice(-2).map((s) => s[0]).join("").toUpperCase();
}

function Staff() {
  return (
    <Layout>
      <PageHeader title="Our Teaching Staff" marathi="शिक्षकवृंद" subtitle="Dedicated educators guiding every child through the journey of learning." />
      <section className="container-page py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TEACHERS.map((t) => (
            <div key={t.name} className="p-6 rounded-2xl border border-border bg-card hover:shadow-[var(--shadow-elevated)] transition-shadow">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-full gradient-brand grid place-items-center text-white text-xl font-bold shrink-0">
                  {initials(t.name)}
                </div>
                <div className="min-w-0">
                  <div className="font-semibold leading-tight">{t.name}</div>
                  <div className="text-xs text-primary font-semibold mt-0.5">{t.role}</div>
                </div>
              </div>
              <dl className="mt-4 text-sm space-y-1.5">
                <div className="flex justify-between"><dt className="text-muted-foreground">Qualification</dt><dd className="font-medium">{t.qual}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">Subject</dt><dd className="font-medium text-right">{t.subject}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">Experience</dt><dd className="font-medium">{t.years} yrs</dd></div>
              </dl>
              <div className="mt-4 pt-4 border-t border-border flex gap-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1"><Mail className="h-3 w-3" />staff@zpshalakothali.in</span>
                <span className="inline-flex items-center gap-1"><Phone className="h-3 w-3" />+91 98xxxxxx</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
