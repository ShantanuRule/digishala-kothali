import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/site/Layout";
import { INTERNSHIP_ACTIVITIES, STATS } from "@/lib/school-data";
import { Users, GraduationCap, School, Monitor, BookOpen, CheckCircle2, Calendar, Award, Clipboard, Shield, FileText, Video, Heart, Map, MapPin } from "lucide-react";
import communityImg from "@/assets/community.jpg";
import computerImg from "@/assets/computer-lab.jpg";
import classroomImg from "@/assets/classroom.jpg";

export const Route = createFileRoute("/internship")({
  head: () => ({ meta: [{ title: "Rural Internship | Z.P. Shala Kothali" }, { name: "description", content: "B.Tech CSE Rural Internship — community engagement, digital transformation and internship activities." }] }),
  component: Internship,
});

const ICONS: Record<string, typeof Users> = {
  clipboard: Clipboard, users: Users, shield: Shield, monitor: Monitor,
  file: FileText, video: Video, heart: Heart, map: Map,
};

const STAT_ICONS: Record<string, typeof Users> = {
  users: Users, graduation: GraduationCap, school: School, monitor: Monitor,
  book: BookOpen, check: CheckCircle2, calendar: Calendar, award: Award,
};

function Internship() {
  return (
    <Layout>
      <PageHeader
        title="Rural Internship Programme"
        marathi="ग्रामीण इंटर्नशिप उपक्रम"
        subtitle="Community engagement and educational development through digital transformation."
      />

      <section className="container-page py-12 grid md:grid-cols-2 gap-8 items-center">
        <img src={communityImg} alt="Community" width={1200} height={800} loading="lazy" className="rounded-2xl shadow-[var(--shadow-elevated)]" />
        <div>
          <div className="text-xs uppercase tracking-widest text-primary font-semibold">B.Tech CSE Project</div>
          <h2 className="mt-2 text-3xl font-bold">Bringing digital classrooms to the village</h2>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            Our interns work alongside teachers, students, parents and the Gram Panchayat
            of Kothali to introduce ICT tools, digitize school records, run awareness
            programmes and strengthen the school's day-to-day operations.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {STATS.slice(0, 4).map((s) => {
              const Icon = STAT_ICONS[s.icon] ?? Users;
              return (
                <div key={s.label} className="p-4 rounded-xl border border-border bg-card">
                  <Icon className="h-5 w-5 text-primary" />
                  <div className="mt-1 text-xl font-bold">{s.value}{s.suffix ?? ""}</div>
                  <div className="text-xs text-muted-foreground">{s.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Activities */}
      <section className="container-page py-6">
        <h2 className="text-3xl font-bold">Internship Activities</h2>
        <p className="text-muted-foreground mt-2">Eight structured workstreams throughout the internship period.</p>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {INTERNSHIP_ACTIVITIES.map((a) => {
            const Icon = ICONS[a.icon] ?? Users;
            return (
              <div key={a.title} className="p-5 rounded-2xl border border-border bg-card hover:-translate-y-1 hover:shadow-[var(--shadow-soft)] transition-all">
                <div className="h-10 w-10 rounded-xl gradient-brand text-white grid place-items-center">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="mt-3 font-semibold">{a.title}</div>
                <p className="text-sm text-muted-foreground mt-1">{a.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Two pillars */}
      <section className="container-page py-14 grid lg:grid-cols-2 gap-6">
        <div className="rounded-2xl overflow-hidden border border-border bg-card">
          <img src={communityImg} alt="Community engagement" width={1200} height={800} loading="lazy" className="h-56 w-full object-cover" />
          <div className="p-6">
            <h3 className="text-2xl font-bold">Community Engagement</h3>
            <ul className="mt-3 space-y-2 text-sm text-foreground/80 list-disc pl-5">
              <li>Village-level participation and Gram Sabha coordination</li>
              <li>Awareness campaigns on hygiene, education and cyber safety</li>
              <li>School development committee support</li>
              <li>Rural initiatives — tree plantation, Swachhata drives</li>
            </ul>
          </div>
        </div>
        <div className="rounded-2xl overflow-hidden border border-border bg-card">
          <img src={computerImg} alt="Digital transformation" width={1200} height={800} loading="lazy" className="h-56 w-full object-cover" />
          <div className="p-6">
            <h3 className="text-2xl font-bold">Digital Transformation</h3>
            <ul className="mt-3 space-y-2 text-sm text-foreground/80 list-disc pl-5">
              <li>Computer education for Std. VI – VIII</li>
              <li>Smart classroom setup and content curation</li>
              <li>Digitization of attendance and student records</li>
              <li>Technology adoption training for teachers</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Geo-tagged gallery preview */}
      <section className="container-page py-6">
        <div className="flex items-end justify-between">
          <h2 className="text-3xl font-bold">Geo-tagged Activity Gallery</h2>
          <span className="text-sm text-muted-foreground flex items-center gap-1"><MapPin className="h-4 w-4" />21.0122°N, 76.0812°E</span>
        </div>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[communityImg, computerImg, classroomImg].map((img, i) => (
            <figure key={i} className="relative rounded-2xl overflow-hidden border border-border">
              <img src={img} alt="Internship activity" width={1200} height={800} loading="lazy" className="h-56 w-full object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 to-transparent text-white text-xs flex items-center gap-1">
                <MapPin className="h-3 w-3" /> Kothali, Muktainagar • Day {i + 1}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </Layout>
  );
}
