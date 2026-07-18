import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Layout, PageHeader } from "@/components/site/Layout";
import { SCHOOL } from "@/lib/school-data";
import { MapPin, Phone, Mail, Send, Clock } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact Us | Z.P. Shala Kothali" }, { name: "description", content: "Address, phone, email and contact form." }] }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(6).max(20),
  message: z.string().trim().min(5).max(1000),
});

function Contact() {
  const [status, setStatus] = useState<"idle" | "ok" | "err">("idle");
  const [errs, setErrs] = useState<Record<string, string>>({});

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const r = schema.safeParse(data);
    if (!r.success) {
      const es: Record<string, string> = {};
      r.error.issues.forEach((i) => (es[String(i.path[0])] = i.message));
      setErrs(es); setStatus("err"); return;
    }
    setErrs({}); setStatus("ok");
    e.currentTarget.reset();
  };

  return (
    <Layout>
      <PageHeader title="Get in Touch" marathi="संपर्क" subtitle="We'd love to hear from parents, well-wishers and the community." />
      <section className="container-page py-12 grid lg:grid-cols-2 gap-8">
        <div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { i: MapPin, t: "Address", v: SCHOOL.address },
              { i: Phone, t: "Phone", v: SCHOOL.phone },
              { i: Mail, t: "Email", v: SCHOOL.email },
              { i: Clock, t: "Timings", v: "Mon – Sat, 10 AM – 4:30 PM" },
            ].map(({ i: Icon, t, v }) => (
              <div key={t} className="p-5 rounded-2xl border border-border bg-card">
                <Icon className="h-5 w-5 text-primary" />
                <div className="mt-2 text-sm font-semibold">{t}</div>
                <div className="text-sm text-muted-foreground mt-1">{v}</div>
              </div>
            ))}
          </div>
          <div className="mt-6 aspect-video rounded-2xl overflow-hidden border border-border">
            <iframe
              title="School Location"
              src="https://www.google.com/maps?q=Kothali,+Muktainagar,+Jalgaon,+Maharashtra&output=embed"
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <form onSubmit={onSubmit} className="p-6 md:p-8 rounded-2xl border border-border bg-card">
          <h3 className="text-2xl font-bold">Send us a message</h3>
          {status === "ok" && <div className="mt-3 p-3 rounded-lg bg-primary/10 text-primary text-sm">Thank you! We will get back to you soon.</div>}
          <div className="mt-5 grid gap-4">
            {[
              { n: "name", l: "Full Name", type: "text" },
              { n: "email", l: "Email", type: "email" },
              { n: "phone", l: "Phone", type: "tel" },
            ].map((f) => (
              <label key={f.n} className="block">
                <span className="text-sm font-medium">{f.l}</span>
                <input name={f.n} type={f.type} className="mt-1 w-full px-3 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring" />
                {errs[f.n] && <span className="text-xs text-destructive">{errs[f.n]}</span>}
              </label>
            ))}
            <label className="block">
              <span className="text-sm font-medium">Message</span>
              <textarea name="message" rows={4} className="mt-1 w-full px-3 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring" />
              {errs.message && <span className="text-xs text-destructive">{errs.message}</span>}
            </label>
            <button type="submit" className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90">
              <Send className="h-4 w-4" /> Send Message
            </button>
          </div>
        </form>
      </section>
    </Layout>
  );
}
