import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function Layout({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {loading && (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-background">
          <div className="flex flex-col items-center gap-4 animate-fade-up">
            <div className="loader-ring" />
            <div className="text-sm text-muted-foreground">Loading…</div>
          </div>
        </div>
      )}
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export function PageHeader({ title, subtitle, marathi }: { title: string; subtitle?: string; marathi?: string }) {
  return (
    <section className="gradient-hero text-white">
      <div className="container-page py-14 md:py-20">
        {marathi && <div className="text-white/80 text-sm mb-2">{marathi}</div>}
        <h1 className="text-3xl md:text-5xl font-bold animate-fade-up">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-white/85 animate-fade-up">{subtitle}</p>}
      </div>
    </section>
  );
}
