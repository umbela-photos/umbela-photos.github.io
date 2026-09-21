import { Link } from "react-router-dom";
import { useState } from "react";
import {
  GlobeCode,
  BookOpen,
  ShieldCheck,
  Cpu,
  Network,
  ScanFace,
  Terminal,
  Smartphone,
  Menu,
  X,
  ArrowRight,
  Download,
} from "lucide-react";
import { GITHUB, desktopDownloads, mobileDownloads } from "@/components/site-chrome";
import { useDocumentTitle } from "@/hooks/use-document-title";
import bulbAsset from "@/assets/umbelaServer.png";
import flowersAsset from "@/assets/umbelaApp.png";
import plantAsset from "@/assets/umbela.png";

const nav = [
  { label: "Features", href: "#features" },
  { label: "Architecture", href: "#architecture" },
  { label: "How it Works", to: "/how-it-works" },
  { label: "Downloads", to: "/downloads" },
  { label: "Contribute", to: "/contribute" },
  { label: "GitHub", href: GITHUB },
];

const differentiators = [
  {
    icon: Network,
    title: "Zero Network Friction",
    body: "No Docker, no port forwarding, no CGNAT issues. Connects instantly via Tor v3 Onion Services and P2P hole punching.",
  },
  {
    icon: Cpu,
    title: "Low-Resource Optimization",
    body: "Written in Go with worker pools and streaming buffers. Processes 50+ GB of photos using under 150MB of RAM — perfect for old laptops and NAS boxes.",
  },
  {
    icon: ShieldCheck,
    title: "Zero-Knowledge Encryption",
    body: "AES-256-GCM hardware-accelerated encryption at rest. Master keys live only in RAM, with a remote mobile kill switch.",
  },
  {
    icon: ScanFace,
    title: "Privacy-First AI",
    body: "Local face detection and CLIP search run entirely on your hardware. Your biometric data never leaves your home.",
  },
];

const architecture = [
  {
    tag: "Root / Bulb",
    title: "Backend Server",
    body: "Built with Go. Handles SHA-256 streaming, SQLite/PostgreSQL storage, local AI models and AES-256-GCM encryption.",
    image: bulbAsset,
    alt: "Illustration of a purple onion bulb with roots representing the Umbela core server",
  },
  {
    tag: "Stem / Network",
    title: "Tor & P2P",
    body: "A secure, encrypted routing layer connecting server to client without ever exposing a public IP address.",
    image: plantAsset,
    alt: "Illustration of a fullUmbela plant representing the encrypted network layer",
  },
  {
    tag: "Flowers / Blooms",
    title: "Mobile App",
    body: "React Native app with local cache, instant sync, multi-account support and remote key-purge controls.",
    image: flowersAsset,
    alt: "Illustration of purpleUmbela flowers representing the mobile applications",
  },
];

const specs = [
  { label: "Memory Footprint", value: "< 150 MB RAM", detail: "Under sustained heavy ingest load" },
  { label: "Batch Performance", value: "50 GB in ~4–6 min", detail: "Streaming SHA-256 with worker pools" },
  { label: "Encryption", value: "AES-256-GCM", detail: "Per-file unique nonces, keys held in RAM" },
  { label: "Traffic", value: "100% End-to-End", detail: "Encrypted over Tor v3 / P2P transport" },
  { label: "Cost", value: "$0 / month", detail: "Forever. Your hardware, your rules." },
];

function Logo() {
  return (
    <a href="#top" className="flex min-w-0 items-center gap-2.5">
      <img
        src={plantAsset}
        alt="umbela Photos logo"
        className="h-10 w-10 shrink-0 rounded-xl object-cover"
      />
      <span className="truncate font-display text-lg font-bold text-primary-deep"></span>
    </a>
  );
}

function PillLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 active:scale-[0.98]";
  const styles =
    variant === "primary"
      ? "text-primary-foreground shadow-[var(--shadow-bloom)] hover:-translate-y-0.5 hover:brightness-110 [background-image:var(--gradient-bloom)]"
      : "glass-card gradient-ring text-primary-deep hover:-translate-y-0.5 hover:bg-white/90";
  return (
    <a href={href} className={`${base} ${styles} ${className}`}>
      {children}
    </a>
  );
}

export default function Index() {
  useDocumentTitle("Umbela Photos — Self-Hosted, Zero-Knowledge Photo Management");
  const [open, setOpen] = useState(false);

  return (
    <div id="top" className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-3.5 lg:flex lg:justify-between">
          <Logo />
          <nav className="hidden items-center gap-7 lg:flex">
            {nav.map((n) =>
              n.to ? (
                <Link
                  key={n.label}
                  to={n.to}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                >
                  {n.label}
                </Link>
              ) : (
                <a
                  key={n.label}
                  href={n.href}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                >
                  {n.label}
                </a>
              ),
            )}
          </nav>
          <div className="hidden lg:block">
            <PillLink href={GITHUB}>
              <GlobeCode className="h-4 w-4" /> Get Started on GitHub
            </PillLink>
          </div>
          <button
            aria-label="Toggle navigation"
            onClick={() => setOpen((v) => !v)}
            className="glass-card grid h-10 w-10 shrink-0 place-items-center rounded-full text-primary-deep lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {open && (
          <div className="border-t border-border/60 bg-background/95 px-5 py-4 lg:hidden">
            <div className="flex flex-col gap-4">
              {nav.map((n) =>
                n.to ? (
                  <Link
                    key={n.label}
                    to={n.to}
                    onClick={() => setOpen(false)}
                    className="text-sm font-medium text-muted-foreground"
                  >
                    {n.label}
                  </Link>
                ) : (
                  <a
                    key={n.label}
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="text-sm font-medium text-muted-foreground"
                  >
                    {n.label}
                  </a>
                ),
              )}
              <PillLink href={`${GITHUB}`} className="w-full">
                <GlobeCode className="h-4 w-4" /> Get Started on GitHub
              </PillLink>
              <Link
                to="/downloads"
                onClick={() => setOpen(false)}
                className="glass-card gradient-ring inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-primary-deep"
              >
                <Download className="h-4 w-4" /> Downloads
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 pb-16 pt-16 sm:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="glass-card gradient-ring inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            Open source · Self-hosted
          </span>
          <h1 className="mt-6 text-balance text-4xl font-extrabold leading-[1.05] sm:text-6xl">
            Your Memories. <span className="text-bloom">Completely Sovereign.</span> No Cloud Required.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            An open-source, privacy-first alternative to Google Photos. Zero Docker, zero port-forwarding,
            local AI face detection, and true zero-knowledge encryption.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <PillLink href={GITHUB}>
              <GlobeCode className="h-4 w-4" /> View GitHub Repository
            </PillLink>
            <PillLink href={`${GITHUB}#readme`} variant="ghost">
              <BookOpen className="h-4 w-4" /> Read the Docs
            </PillLink>
          </div>
        </div>

        {/* Visual mockup */}
        <div className="relative mt-16 grid items-stretch gap-6 md:grid-cols-[1fr_auto_1fr]">
          {/* Server */}
          <div className="glass-card gradient-ring overflow-hidden rounded-3xl p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
              <Terminal className="h-4 w-4 text-primary" />Umbela-core · onion bulb
            </div>
            <div className="mt-4 rounded-2xl bg-primary-deep p-4 font-mono text-[11px] leading-relaxed text-primary-foreground/90 sm:text-xs">
              <p>$umbela serve --encrypt</p>
              <p className="text-primary-foreground/60">▸ index: 52,481 photos · 51.2 GB</p>
              <p className="text-primary-foreground/60">▸ ram: 142 MB · workers: 8</p>
              <p className="text-primary-foreground/60">▸ aes-256-gcm: keys in memory only</p>
              <p>▸ onion: umbelaxr7...q3ad.onion ✓</p>
            </div>
            <img
              src={bulbAsset}
              alt="Purple onion bulb illustration representing the self-hosted core server"
              loading="lazy"
              className="animate-float mx-auto mt-4 h-36 w-auto object-contain"
            />
            <div className="mt-4 grid gap-2 sm:grid-cols-3">
              {desktopDownloads.map((d) => (
                <a
                  key={d.os}
                  href={d.href}
                  className="glass-card gradient-ring inline-flex items-center justify-center gap-2 rounded-full px-3 py-2 text-xs font-semibold text-primary-deep transition-transform hover:-translate-y-0.5"
                >
                  <d.icon className="h-4 w-4 text-primary" /> {d.os}
                </a>
              ))}
            </div>
          </div>

          {/* Connector */}
          <div className="flex items-center justify-center">
            <svg viewBox="0 0 160 24" className="h-6 w-40 rotate-90 md:rotate-0" aria-hidden="true">
              <line
                x1="4"
                y1="12"
                x2="156"
                y2="12"
                stroke="currentColor"
                className="animate-dash text-primary-glow"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="2 12"
              />
            </svg>
          </div>

          {/* Mobile */}
          <div className="glass-card gradient-ring overflow-hidden rounded-3xl p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
              <Smartphone className="h-4 w-4 text-primary" />Umbela mobile · blooms
            </div>
            <div className="mt-4 rounded-2xl bg-white/80 p-4 shadow-[var(--shadow-soft)]">
              <div className="grid grid-cols-3 gap-2">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div
                    key={i}
                    className="aspect-square rounded-lg"
                    style={{
                      background: `linear-gradient(140deg, color-mix(in oklab, var(--primary-glow) ${
                        18 + i * 7
                      }%, white), color-mix(in oklab, var(--accent) 70%, white))`,
                    }}
                  />
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between text-[11px] font-medium text-muted-foreground">
                <span>Synced just now</span>
                <span className="text-primary">E2E encrypted</span>
              </div>
            </div>
            <img
              src={flowersAsset}
              alt="PurpleUmbela flowers illustration representing the mobile apps"
              loading="lazy"
              className="animate-float mx-auto mt-4 h-36 w-auto object-contain"
            />
            <div className="mt-4 grid gap-2 sm:grid-cols-3">
              {mobileDownloads.map((m) => (
                <a
                  key={m.store}
                  href={m.href}
                  className="glass-card gradient-ring inline-flex items-center justify-center gap-2 rounded-full px-3 py-2 text-xs font-semibold text-primary-deep transition-transform hover:-translate-y-0.5"
                >
                  <m.icon className="h-4 w-4 text-primary" /> {m.store}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Differentiators */}
      <section id="features" className="mx-auto max-w-6xl px-5 py-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold sm:text-4xl">WhyUmbela?</h2>
          <p className="mt-3 text-muted-foreground">
            Everything Immich and Google Photos ask of you — containers, ports, trust — removed.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {differentiators.map((d) => (
            <article
              key={d.title}
              className="glass-card gradient-ring group rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1"
            >
              <div
                className="grid h-11 w-11 place-items-center rounded-2xl text-primary-foreground"
                style={{ backgroundImage: "var(--gradient-bloom)" }}
              >
                <d.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-xl font-bold">{d.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Architecture */}
      <section id="architecture" className="mx-auto max-w-6xl px-5 py-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold sm:text-4xl">The Umbela Architecture</h2>
          <p className="mt-3 text-muted-foreground">
            One plant, three layers: the bulb stays buried and private, the stem carries encrypted traffic,
            the blooms are what you actually touch.
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {architecture.map((a, i) => (
            <article key={a.title} className="glass-card gradient-ring rounded-3xl p-7">
              <div className="flex items-center gap-3">
                <span
                  className="grid h-8 w-8 place-items-center rounded-full text-xs font-bold text-primary-foreground"
                  style={{ backgroundImage: "var(--gradient-bloom)" }}
                >
                  {i + 1}
                </span>
                <span className="text-xs font-semibold uppercase tracking-widest text-primary">{a.tag}</span>
              </div>
              <img
                src={a.image}
                alt={a.alt}
                loading="lazy"
                className="mx-auto my-6 h-40 w-auto object-contain"
              />
              <h3 className="text-xl font-bold">{a.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Specs */}
      <section id="specs" className="mx-auto max-w-6xl px-5 py-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold sm:text-4xl">Technical Performance</h2>
          <p className="mt-3 text-muted-foreground">Real benchmarks from commodity hardware.</p>
        </div>
        <div className="glass-card gradient-ring mt-10 overflow-hidden rounded-3xl">
          {specs.map((s) => (
            <div
              key={s.label}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-border/50 px-6 py-5 transition-colors last:border-0 hover:bg-accent/40 sm:grid-cols-[220px_1fr_auto]"
            >
              <p className="min-w-0 text-sm font-semibold text-primary-deep">{s.label}</p>
              <p className="col-span-2 order-3 min-w-0 text-sm text-muted-foreground sm:order-none sm:col-span-1">
                {s.detail}
              </p>
              <p className="whitespace-nowrap font-display text-lg font-bold text-bloom">{s.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div
          className="relative overflow-hidden rounded-[2rem] px-7 py-16 text-center"
          style={{ backgroundImage: "var(--gradient-bloom)" }}
        >
          <h2 className="text-balance text-3xl font-extrabold text-primary-foreground sm:text-5xl">
            Give your old hardware a second life.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-primary-foreground/80">
            Reduce e-waste and take back control of your digital memories today.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={GITHUB}
              className="inline-flex items-center gap-2 rounded-full bg-card px-6 py-3 text-sm font-semibold text-primary-deep transition-transform hover:-translate-y-0.5"
            >
              <GlobeCode className="h-4 w-4" /> Get Started on GitHub
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/60 bg-card/50">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-2">
          <div>
            <Logo />
            <p className="mt-3 max-w-sm text-sm text-muted-foreground">
              Privacy-first, self-hosted photo management. Written in Go, encrypted end to end, owned entirely
              by you.
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm sm:justify-end">
            <a href={GITHUB} className="text-muted-foreground transition-colors hover:text-primary">
              GitHub
            </a>
            <a href={`${GITHUB}#readme`} className="text-muted-foreground transition-colors hover:text-primary">
              Documentation
            </a>
            <Link to="/downloads" className="text-muted-foreground transition-colors hover:text-primary">
              Downloads
            </Link>
            <Link to="/how-it-works" className="text-muted-foreground transition-colors hover:text-primary">
              How it Works
            </Link>
            <Link to="/contribute" className="text-muted-foreground transition-colors hover:text-primary">
              Contribute
            </Link>
            <a href="https://nlnet.nl/NGI0/" className="text-muted-foreground transition-colors hover:text-primary">
              NLnet NGI Grant
            </a>
          </nav>
        </div>
        <div className="mx-auto max-w-6xl px-5 pb-8 text-xs text-muted-foreground">
          © {new Date().getFullYear()}. Open source, forever.
        </div>
      </footer>
    </div>
  );
}
