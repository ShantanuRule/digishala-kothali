import { Link } from "@tanstack/react-router";
import { Facebook, Twitter, Youtube, Instagram, Mail, Phone, MapPin } from "lucide-react";
import { SCHOOL } from "@/lib/school-data";

const LINKS = [
  { to: "/about", label: "About School" },
  { to: "/academics", label: "Academics" },
  { to: "/admissions", label: "Admissions" },
  { to: "/gallery", label: "Gallery" },
  { to: "/staff", label: "Staff" },
  { to: "/student-corner", label: "Student Corner" },
  { to: "/digital-learning", label: "Digital Learning" },
  { to: "/internship", label: "Rural Internship" },
  { to: "/achievements", label: "Achievements" },
  { to: "/contact", label: "Contact" },
] as const;

const GOV_LINKS = [
  { href: "https://www.india.gov.in", label: "Government of India" },
  { href: "https://www.maharashtra.gov.in", label: "Government of Maharashtra" },
  { href: "https://education.maharashtra.gov.in", label: "Dept. of Education" },
  { href: "https://diksha.gov.in", label: "DIKSHA Portal" },
  { href: "https://scholarships.gov.in", label: "National Scholarship" },
];

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-gradient-to-b from-background to-muted/40">
      <div className="container-page py-12 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full gradient-brand grid place-items-center text-white font-bold">
              ZP
            </div>
            <div>
              <div className="font-display font-semibold">{SCHOOL.name}</div>
              <div className="text-xs text-muted-foreground">Estd. {SCHOOL.established} • UDISE {SCHOOL.udise}</div>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-md">
            A Zilla Parishad primary school in {SCHOOL.village}, committed to community
            engagement and educational development through digital transformation.
          </p>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 text-primary" /><span>{SCHOOL.address}</span></div>
            <div className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /><span>{SCHOOL.phone}</span></div>
            <div className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /><span>{SCHOOL.email}</span></div>
          </div>
          <div className="mt-5 flex items-center gap-2">
            {[Facebook, Twitter, Youtube, Instagram].map((Icon, i) => (
              <a key={i} href="#" aria-label="social" className="h-9 w-9 grid place-items-center rounded-full border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-sm mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-muted-foreground hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-sm mb-3">Government Portals</h4>
          <ul className="space-y-2 text-sm">
            {GOV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noreferrer noopener" className="text-muted-foreground hover:text-primary">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-2">
            {["Digital India", "Swachh Bharat", "Beti Bachao", "Samagra Shiksha"].map((g) => (
              <span key={g} className="text-[10px] px-2 py-1 rounded-full bg-accent text-accent-foreground font-medium">
                {g}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-page py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} {SCHOOL.name}, {SCHOOL.village}. All rights reserved.</div>
          <div>Developed as part of B.Tech CSE Rural Internship Project.</div>
        </div>
      </div>
    </footer>
  );
}
