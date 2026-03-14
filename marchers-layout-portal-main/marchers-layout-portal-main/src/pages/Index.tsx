import { useState } from "react";
import { Search, LayoutGrid, Phone, Mail, MapPin } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import PlotCard from "@/components/PlotCard";
import { Plot } from "@/data/plots";
import { usePlots } from "@/hooks/use-plots";

const Index = () => {
  const { plots } = usePlots();
  const [filter, setFilter] = useState<"all" | "available" | "sold" | "hold">("all");
  const [searchId, setSearchId] = useState("");

  const sold = plots.filter((p) => p.status === "sold").length;
  const hold = plots.filter((p) => p.status === "hold").length;
  const available = plots.filter((p) => p.status === "available").length;

  const filtered = plots
    .filter((p) => {
      if (filter === "sold") return p.status === "sold";
      if (filter === "hold") return p.status === "hold";
      if (filter === "available") return p.status === "available";
      return true;
    })
    .filter((p) => {
      if (!searchId.trim()) return true;
      return p.id.toString().includes(searchId.trim());
    });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur-md">
        <div className="container mx-auto flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="gradient-gold flex h-10 w-10 items-center justify-center rounded-lg shadow-gold">
              <span className="font-display text-xl font-extrabold text-accent-foreground">M</span>
            </div>
            <div>
              <span className="font-display text-base font-bold leading-tight text-foreground">
                Marcherla Layouts
              </span>
              <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                DTCP Approved
              </p>
            </div>
          </div>
          <a
            href="tel:+917675063336"
            className="flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-transform hover:scale-105"
          >
            <Phone className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Call Now</span>
          </a>
        </div>
      </header>

      {/* Hero with embedded stats */}
      <HeroSection total={plots.length} sold={sold} hold={hold} available={available} />

      {/* Plot Grid Section */}
      <section className="container mx-auto px-4 py-10">
        {/* Section header + controls */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-foreground">
              <LayoutGrid className="mr-2 inline-block h-6 w-6 text-gold" />
              Plot Layout Map
            </h2>
            <p className="mt-1 font-body text-sm text-muted-foreground">
              Click any plot to toggle status • {filtered.length} plots shown
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search plot #"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                className="h-9 w-32 rounded-lg border border-input bg-background pl-8 pr-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            {/* Filters */}
            {(["all", "available", "hold", "sold"] as const).map((f) => {
              const count =
                f === "all"
                  ? plots.length
                  : f === "sold"
                    ? sold
                    : f === "hold"
                      ? hold
                      : available;
              return (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-2 font-body text-xs font-semibold capitalize transition-all ${filter === f
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "border border-border bg-card text-muted-foreground hover:bg-muted"
                    }`}
                >
                  {f === "available" && <span className="h-2 w-2 rounded-full bg-available" />}
                  {f === "hold" && <span className="h-2 w-2 rounded-full bg-hold" />}
                  {f === "sold" && <span className="h-2 w-2 rounded-full bg-sold" />}
                  {f} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Legend */}
        <div className="mb-5 flex flex-wrap items-center gap-5 rounded-lg border border-border bg-card px-4 py-3">
          <span className="font-body text-xs font-semibold uppercase tracking-wider text-muted-foreground">Legend:</span>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-5 w-8 items-center justify-center rounded border-2 border-available/50 bg-available/10 text-[8px] font-bold text-available">✓</span>
            <span className="font-body text-xs text-foreground">Available for Purchase</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-5 w-8 items-center justify-center rounded border-2 border-hold/50 bg-hold/10 text-[8px] font-bold text-hold">✉</span>
            <span className="font-body text-xs text-foreground">On Hold</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-5 w-8 items-center justify-center rounded border-2 border-sold/50 bg-sold/10 text-[8px] font-bold text-sold">✗</span>
            <span className="font-body text-xs text-foreground">Sold Out</span>
          </div>
          <div className="ml-auto hidden font-body text-xs text-muted-foreground sm:block">
            {available} available • {hold} on hold • {sold} sold
          </div>
        </div>

        {/* Grid */}
        <div className="rounded-xl border border-border bg-card/50 p-4">
          {filtered.length === 0 ? (
            <p className="py-12 text-center font-body text-sm text-muted-foreground">
              No plots found matching your criteria.
            </p>
          ) : (
            <div className="grid grid-cols-5 gap-2 sm:grid-cols-7 md:grid-cols-10 lg:grid-cols-13 xl:grid-cols-15">
              {filtered.map((plot) => (
                <PlotCard key={plot.id} plot={plot} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section className="border-t border-border bg-card">
        <div className="container mx-auto px-4 py-12">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-2xl font-bold text-foreground">
              Interested in a Plot?
            </h2>
            <p className="mt-2 font-body text-sm text-muted-foreground">
              Contact us today to book your dream plot in Marcherla's most prestigious layout.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <a
                href="tel:+917675063336"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-body text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
              >
                <Phone className="h-4 w-4" />
                Call: +91 76750 63336
              </a>
              <a
                href="mailto:info@marcherlalayouts.com"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-6 py-3 font-body text-sm font-semibold text-foreground transition-colors hover:bg-muted"
              >
                <Mail className="h-4 w-4" />
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="gradient-hero py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
            <div>
              <p className="font-display text-lg font-bold text-primary-foreground">
                Marcherla's First Biggest Approved Layout
              </p>
              <div className="mt-1 flex items-center gap-1.5 text-primary-foreground/50">
                <MapPin className="h-3 w-3" />
                <span className="font-body text-xs">Marcherla, Andhra Pradesh, India</span>
              </div>
            </div>
            <p className="font-body text-xs text-primary-foreground/40">
              © 2026 All rights reserved. DTCP Approved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
