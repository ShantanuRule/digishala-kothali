import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/site/Layout";
import { PlayCircle, BookOpen, Globe2, Monitor } from "lucide-react";

export const Route = createFileRoute("/digital-learning")({
  head: () => ({ meta: [{ title: "Digital Learning | Z.P. Shala Kothali" }, { name: "description", content: "Educational videos, eBooks and government learning portals." }] }),
  component: Digital,
});

const VIDEOS = [
  { title: "Marathi Std. V – Poem 'चांदोबा'", author: "DIKSHA", duration: "8:22" },
  { title: "Maths Std. VI – Fractions Explained", author: "e-Pathshala", duration: "12:05" },
  { title: "Science Std. VII – Water Cycle", author: "SWAYAM", duration: "9:47" },
  { title: "English Std. IV – Grammar Basics", author: "DIKSHA", duration: "7:15" },
];

const PORTALS = [
  { name: "DIKSHA", url: "https://diksha.gov.in", desc: "Digital Infrastructure for School Education" },
  { name: "e-Pathshala", url: "https://epathshala.nic.in", desc: "NCERT textbooks & audio-visual resources" },
  { name: "SWAYAM", url: "https://swayam.gov.in", desc: "Free online courses across levels" },
  { name: "PM eVidya", url: "https://pmevidya.education.gov.in", desc: "One-nation, one-digital-platform" },
];

function Digital() {
  return (
    <Layout>
      <PageHeader title="Digital Learning" marathi="डिजिटल शिक्षण" subtitle="Government-approved e-learning resources for every subject and standard." />

      <section className="container-page py-12">
        <h2 className="text-2xl font-bold flex items-center gap-2"><PlayCircle className="h-6 w-6 text-primary" /> Featured Educational Videos</h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {VIDEOS.map((v) => (
            <div key={v.title} className="rounded-2xl overflow-hidden border border-border bg-card">
              <div className="relative aspect-video gradient-brand grid place-items-center text-white">
                <PlayCircle className="h-14 w-14 opacity-90" />
                <span className="absolute bottom-2 right-2 text-[10px] bg-black/60 px-1.5 py-0.5 rounded">{v.duration}</span>
              </div>
              <div className="p-4">
                <div className="font-semibold text-sm leading-snug">{v.title}</div>
                <div className="text-xs text-muted-foreground mt-1">via {v.author}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page py-8">
        <h2 className="text-2xl font-bold flex items-center gap-2"><Globe2 className="h-6 w-6 text-primary" /> Government Learning Portals</h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PORTALS.map((p) => (
            <a key={p.name} href={p.url} target="_blank" rel="noreferrer noopener" className="p-5 rounded-2xl border border-border bg-card hover:shadow-[var(--shadow-elevated)] hover:-translate-y-1 transition-all">
              <Monitor className="h-6 w-6 text-secondary" />
              <div className="mt-3 font-bold">{p.name}</div>
              <p className="text-sm text-muted-foreground mt-1">{p.desc}</p>
              <span className="mt-3 inline-block text-primary text-sm font-semibold">Visit →</span>
            </a>
          ))}
        </div>
      </section>

      <section className="container-page py-10">
        <div className="p-8 rounded-2xl border border-border bg-card flex flex-col md:flex-row gap-6 items-start">
          <BookOpen className="h-10 w-10 text-primary shrink-0" />
          <div>
            <h3 className="text-2xl font-bold">eBook Library</h3>
            <p className="mt-2 text-muted-foreground">
              Over 300 Marathi and English eBooks are available offline in the school's
              digital library server. Students can borrow tablets during library hours.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Panchatantra", "Sane Guruji", "Vigyan Katha", "Children's Encyclopedia", "Balbharati Digital"].map((b) => (
                <span key={b} className="text-xs px-3 py-1 rounded-full bg-accent text-accent-foreground font-medium">{b}</span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
