import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Moon, Sun, Search, Languages } from "lucide-react";
import { cn } from "@/lib/utils";
import { SCHOOL } from "@/lib/school-data";

const NAV = [
  { to: "/", label: "Home", mr: "मुख्यपृष्ठ" },
  { to: "/about", label: "About", mr: "आमच्याविषयी" },
  { to: "/academics", label: "Academics", mr: "शैक्षणिक" },
  { to: "/student-corner", label: "Student Corner", mr: "विद्यार्थी" },
  { to: "/digital-learning", label: "Digital Learning", mr: "डिजिटल" },
  { to: "/gallery", label: "Gallery", mr: "छायाचित्रे" },
  { to: "/staff", label: "Staff", mr: "शिक्षक" },
  { to: "/admissions", label: "Admissions", mr: "प्रवेश" },
  { to: "/achievements", label: "Achievements", mr: "यश" },
  { to: "/internship", label: "Internship", mr: "इंटर्नशिप" },
  { to: "/contact", label: "Contact", mr: "संपर्क" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [mr, setMr] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all",
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border shadow-[var(--shadow-soft)]"
          : "bg-background",
      )}
    >
      {/* Top government strip */}
      <div className="gradient-brand text-white text-xs">
        <div className="container-page flex items-center justify-between py-1.5">
          <span className="hidden sm:inline">
            Government of Maharashtra • Zilla Parishad, Jalgaon
          </span>
          <span className="sm:hidden">Z.P. Jalgaon</span>
          <div className="flex items-center gap-3">
            <span className="hidden md:inline">UDISE: {SCHOOL.udise}</span>
            <span>{SCHOOL.phone}</span>
          </div>
        </div>
      </div>

      <div className="container-page flex items-center justify-between py-3 gap-4">
        <Link to="/" className="flex items-center gap-3 min-w-0">
          <div className="h-11 w-11 rounded-full gradient-brand grid place-items-center text-white font-bold shrink-0 shadow-[var(--shadow-soft)]">
            ZP
          </div>
          <div className="min-w-0">
            <div className="font-display font-semibold text-sm sm:text-base leading-tight truncate">
              {SCHOOL.name}
            </div>
            <div className="text-[11px] sm:text-xs text-muted-foreground truncate">
              {SCHOOL.village}, Tal. {SCHOOL.taluka}, Dist. {SCHOOL.district}
            </div>
          </div>
        </Link>

        <nav className="hidden xl:flex items-center gap-1">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              activeProps={{ className: "text-primary bg-accent" }}
              className="px-3 py-2 rounded-md text-sm font-medium text-foreground/80 hover:text-primary hover:bg-accent transition-colors"
            >
              {mr ? n.mr : n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <button
            aria-label="Toggle language"
            onClick={() => setMr((v) => !v)}
            className="hidden sm:inline-flex items-center gap-1 px-2 py-1.5 rounded-md text-xs font-semibold border border-border hover:bg-accent"
            title="Switch English / Marathi"
          >
            <Languages className="h-3.5 w-3.5" />
            {mr ? "EN" : "मराठी"}
          </button>
          <button
            aria-label="Search"
            className="p-2 rounded-md hover:bg-accent"
            onClick={() => alert("Search coming soon — try the site navigation.")}
          >
            <Search className="h-4 w-4" />
          </button>
          <button
            aria-label="Toggle dark mode"
            onClick={() => setDark((v) => !v)}
            className="p-2 rounded-md hover:bg-accent"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <Link
            to="/admin"
            className="hidden md:inline-flex items-center px-3 py-1.5 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90"
          >
            Admin
          </Link>
          <button
            aria-label="Menu"
            className="xl:hidden p-2 rounded-md hover:bg-accent"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="xl:hidden border-t border-border bg-background">
          <div className="container-page py-2 grid grid-cols-2 gap-1">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: n.to === "/" }}
                activeProps={{ className: "text-primary bg-accent" }}
                className="px-3 py-2 rounded-md text-sm font-medium hover:bg-accent"
              >
                {mr ? n.mr : n.label}
              </Link>
            ))}
            <Link
              to="/admin"
              onClick={() => setOpen(false)}
              className="col-span-2 mt-1 px-3 py-2 rounded-md bg-primary text-primary-foreground text-sm font-semibold text-center"
            >
              Admin Login
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
