import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Layout, PageHeader } from "@/components/site/Layout";
import { GALLERY } from "@/lib/school-data";
import { MapPin } from "lucide-react";
import heroImg from "@/assets/school-hero.jpg";
import classroomImg from "@/assets/classroom.jpg";
import computerImg from "@/assets/computer-lab.jpg";
import libraryImg from "@/assets/library.jpg";
import communityImg from "@/assets/community.jpg";
import assemblyImg from "@/assets/assembly.jpg";
import playgroundImg from "@/assets/playground.jpg";

const IMG: Record<string, string> = {
  "school-hero": heroImg, classroom: classroomImg, "computer-lab": computerImg,
  library: libraryImg, community: communityImg, assembly: assemblyImg, playground: playgroundImg,
};

export const Route = createFileRoute("/gallery")({
  head: () => ({ meta: [{ title: "Gallery | Z.P. Shala Kothali" }, { name: "description", content: "Geo-tagged photos of school events, campus and rural internship activities." }] }),
  component: Gallery,
});

const TAGS = ["All", "Campus", "Digital", "Activity", "Community", "Event", "Sports"];

function Gallery() {
  const [tag, setTag] = useState("All");
  const items = GALLERY.filter((g) => tag === "All" || g.tag === tag);
  return (
    <Layout>
      <PageHeader title="Photo Gallery" marathi="छायाचित्र दालन" subtitle="Every image is geo-tagged with the exact location of the activity." />
      <section className="container-page py-10">
        <div className="flex flex-wrap gap-2 mb-6">
          {TAGS.map((t) => (
            <button
              key={t}
              onClick={() => setTag(t)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-colors ${
                tag === t ? "gradient-brand text-white border-transparent" : "bg-card border-border hover:bg-accent"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((g, i) => (
            <figure key={i} className="group relative overflow-hidden rounded-2xl border border-border">
              <img src={IMG[g.src]} alt={g.caption} width={1200} height={800} loading="lazy" className="h-64 w-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 to-transparent text-white">
                <div className="flex items-center justify-between">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-white/20 backdrop-blur">{g.tag}</span>
                  <span className="text-[10px] flex items-center gap-1 opacity-90"><MapPin className="h-3 w-3" />{g.geo}</span>
                </div>
                <div className="mt-1 font-semibold text-sm">{g.caption}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </Layout>
  );
}
