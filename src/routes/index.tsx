import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Users, GraduationCap, School, Monitor, BookOpen, CheckCircle2,
  Calendar, Award, ArrowRight, Sparkles, Target, Eye, Quote,
} from "lucide-react";
import { Layout } from "@/components/site/Layout";
import { SCHOOL, STATS, ANNOUNCEMENTS } from "@/lib/school-data";
import heroImg from "@/assets/school-hero.jpg";
import principalImg from "@/assets/principal.jpg";
import classroomImg from "@/assets/classroom.jpg";
import communityImg from "@/assets/community.jpg";
import computerImg from "@/assets/computer-lab.jpg";

export const Route = createFileRoute("/")({
  component: Home,
});

const ICONS: Record<string, typeof Users> = {
  users: Users, graduation: GraduationCap, school: School, monitor: Monitor,
  book: BookOpen, check: CheckCircle2, calendar: Calendar, award: Award,
};

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const dur = 1200; const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.round(value * (0.2 + 0.8 * (1 - Math.pow(1 - p, 3)))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <span>{n.toLocaleString("en-IN")}{suffix}</span>;
}

function Home() {
  const slides = [heroImg, classroomImg, computerImg, communityImg];
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 4500);
    return () => clearInterval(t);
  }, [slides.length]);

  return (
    <Layout>
      {/* Hero slider */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          {slides.map((s, idx) => (
            <img
              key={idx}
              src={s}
              alt=""
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${idx === i ? "opacity-100" : "opacity-0"}`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30" />
        </div>
        <div className="container-page relative py-24 md:py-36 text-white">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur px-3 py-1 text-xs font-semibold border border-white/20 animate-fade-up">
            <Sparkles className="h-3.5 w-3.5" />
            Zilla Parishad, Jalgaon • Established {SCHOOL.established}
          </div>
          <h1 className="mt-4 text-4xl md:text-6xl font-bold max-w-3xl leading-tight animate-fade-up">
            {SCHOOL.name}, <span className="text-gradient-brand bg-gradient-to-r from-emerald-300 to-sky-300 bg-clip-text text-transparent">{SCHOOL.village}</span>
          </h1>
          <p className="mt-4 max-w-2xl text-white/85 text-lg animate-fade-up">
            Community engagement and educational development through digital transformation.
            शिक्षण, संस्कार आणि डिजिटल परिवर्तनाचा संगम.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 animate-fade-up">
            <Link to="/admissions" className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 shadow-[var(--shadow-elevated)]">
              Apply for Admission <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/internship" className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/10 backdrop-blur border border-white/25 text-white font-semibold hover:bg-white/20">
              Rural Internship
            </Link>
          </div>

          <div className="mt-10 flex gap-1.5">
            {slides.map((_, idx) => (
              <button
                key={idx}
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setI(idx)}
                className={`h-1.5 rounded-full transition-all ${idx === i ? "w-8 bg-white" : "w-3 bg-white/40"}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Intro + Vision */}
      <section className="container-page py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <div className="text-xs uppercase tracking-widest text-primary font-semibold">About the School</div>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold">Learning that grows with the village.</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            For over six decades, {SCHOOL.name} has been the educational heart of {SCHOOL.village},
            nurturing generations of curious minds. Today we blend Marathi-medium foundations
            with digital classrooms, computer literacy, and active community programs.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-border bg-card">
              <Target className="h-5 w-5 text-primary" />
              <div className="mt-2 font-semibold">Our Mission</div>
              <p className="text-sm text-muted-foreground mt-1">Quality primary education for every rural child.</p>
            </div>
            <div className="p-4 rounded-xl border border-border bg-card">
              <Eye className="h-5 w-5 text-secondary" />
              <div className="mt-2 font-semibold">Our Vision</div>
              <p className="text-sm text-muted-foreground mt-1">A digitally empowered, self-reliant village school.</p>
            </div>
          </div>
        </div>
        <div className="relative">
          <img src={classroomImg} alt="Smart classroom" width={1200} height={800} loading="lazy" className="rounded-2xl shadow-[var(--shadow-elevated)]" />
          <div className="absolute -bottom-6 -left-6 hidden md:block bg-card border border-border rounded-2xl p-4 shadow-[var(--shadow-soft)] animate-float">
            <div className="text-2xl font-bold text-primary">94%</div>
            <div className="text-xs text-muted-foreground">Attendance</div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-muted/40 border-y border-border">
        <div className="container-page py-14">
          <div className="text-center max-w-2xl mx-auto">
            <div className="text-xs uppercase tracking-widest text-primary font-semibold">At a Glance</div>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold">School Dashboard</h2>
          </div>
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map((s) => {
              const Icon = ICONS[s.icon] ?? Users;
              return (
                <div key={s.label} className="p-5 rounded-2xl bg-card border border-border hover:shadow-[var(--shadow-soft)] transition-shadow group">
                  <div className="h-10 w-10 rounded-xl gradient-brand grid place-items-center text-white group-hover:scale-110 transition-transform">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="mt-3 text-3xl font-bold"><Counter value={s.value} suffix={s.suffix ?? ""} /></div>
                  <div className="text-sm text-muted-foreground">{s.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Principal */}
      <section className="container-page py-16 grid md:grid-cols-[280px_1fr] gap-10 items-start">
        <div className="mx-auto">
          <img src={principalImg} alt="Principal" width={800} height={800} loading="lazy" className="w-64 h-64 md:w-72 md:h-72 object-cover rounded-2xl shadow-[var(--shadow-elevated)]" />
          <div className="mt-3 text-center">
            <div className="font-semibold">Shri. Ramesh V. Patil</div>
            <div className="text-xs text-muted-foreground">Headmaster / Principal</div>
          </div>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-primary font-semibold">Principal's Message</div>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold">A word from our Headmaster</h2>
          <Quote className="h-8 w-8 text-primary/40 mt-4" />
          <p className="mt-2 text-lg text-foreground/80 leading-relaxed">
            "Education is not merely about textbooks — it is about lighting the lamp of curiosity
            in every child of our village. At {SCHOOL.village}, we are proud to bring
            digital classrooms, computer literacy, and modern learning practices to our
            students, while staying rooted in our Marathi cultural values. My warm regards
            to every parent and well-wisher who supports this journey."
          </p>
          <div className="mt-4 text-sm text-muted-foreground">— Shri. Ramesh V. Patil</div>
        </div>
      </section>

      {/* Announcements */}
      <section className="container-page py-10">
        <div className="flex items-end justify-between mb-6">
          <div>
            <div className="text-xs uppercase tracking-widest text-primary font-semibold">Latest</div>
            <h2 className="text-3xl font-bold">Announcements & Notices</h2>
          </div>
          <Link to="/student-corner" className="text-sm text-primary font-semibold hover:underline">View all →</Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ANNOUNCEMENTS.map((a) => (
            <article key={a.title} className="p-5 rounded-2xl border border-border bg-card hover:shadow-[var(--shadow-soft)] transition-shadow">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="px-2 py-0.5 rounded-full bg-accent text-accent-foreground font-semibold">{a.tag}</span>
                <time>{new Date(a.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</time>
              </div>
              <h3 className="mt-2 font-semibold leading-snug">{a.title}</h3>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-page py-16">
        <div className="rounded-3xl gradient-hero text-white p-10 md:p-14 relative overflow-hidden">
          <div className="absolute -right-16 -bottom-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="relative max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold">Support our Rural Internship initiative</h2>
            <p className="mt-3 text-white/85">
              Discover how our B.Tech CSE interns are helping bring digital transformation to
              rural education — from smart classrooms to community awareness drives.
            </p>
            <Link to="/internship" className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white text-primary font-semibold hover:opacity-90">
              Learn more <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
