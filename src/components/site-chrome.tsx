import { useState } from "react";
import { Link } from "react-router-dom";
import { GlobeCode, Menu, X, Apple, Monitor, Terminal, Smartphone, Package } from "lucide-react";
import plantAsset from "@/assets/umbela.png";

export const GITHUB = "https://github.com/UmbelaPhotos/";

export const desktopDownloads = [
  {
    os: "Windows",
    icon: Monitor,
    file: "umbela-core_1.0.0_windows_x86_64.msi",
    size: "24.8 MB",
    href: `${GITHUB}umbela-core/releases/latest`,
    note: "Windows 10 / 11 · x86_64",
  },
  {
    os: "macOS",
    icon: Apple,
    file: "umbela-core_1.0.0_darwin_universal.dmg",
    size: "26.1 MB",
    href: `${GITHUB}umbela-core/releases/latest`,
    note: "macOS 12+ · Apple Silicon & Intel",
  },
  {
    os: "Linux",
    icon: Terminal,
    file: "umbela-core_1.0.0_linux_amd64.tar.gz",
    size: "22.4 MB",
    href: `${GITHUB}umbela-core/releases/latest`,
    note: "amd64 / arm64 · .deb, .rpm, AUR",
  },
];

export const mobileDownloads = [
  {
    store: "Google Play",
    icon: Smartphone,
    href: "https://play.google.com/store/apps/details?id=photos.umbela",
    note: "Android 9.0+",
  },
  {
    store: "App Store",
    icon: Apple,
    href: "https://apps.apple.com/app/umbela-photos/id0000000000",
    note: "iOS 16+ (TestFlight beta)",
  },
  {
    store: "F-Droid",
    icon: Package,
    href: "https://f-droid.org/packages/photos.umbela/",
    note: "Fully reproducible, FOSS build",
  },
];

const nav = [
  { label: "Features", to: "/#features" },
  { label: "Architecture", to: "/#architecture" },
  { label: "How it Works", to: "/how-it-works" },
  { label: "Downloads", to: "/downloads" },
  { label: "Contribute", to: "/contribute" },
] as const;

export function Logo() {
  return (
    <Link to="/" className="flex min-w-0 items-center gap-2.5">
      <img
        src={plantAsset}
        alt="umbela Photos logo"
        className="h-10 w-10 shrink-0 rounded-xl object-cover"
      />
      <span className="truncate font-display text-lg font-bold text-primary-deep">Umbela Photos</span>
    </Link>
  );
}

export function PillLink({
  href,
  to,
  children,
  variant = "primary",
  className = "",
}: {
  href?: string;
  to?: string;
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
  const cls = `${base} ${styles} ${className}`;
  if (to) {
    return (
      <Link to={to} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={cls}>
      {children}
    </a>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-3.5 lg:flex lg:justify-between">
        <Logo />
        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.label}
              to={n.to}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block">
          <PillLink to="/downloads">Download</PillLink>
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
            {nav.map((n) => (
              <Link
                key={n.label}
                to={n.to}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-muted-foreground"
              >
                {n.label}
              </Link>
            ))}
            <PillLink to="/downloads" className="w-full">
              Download
            </PillLink>
          </div>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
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
            <span className="inline-flex items-center gap-1.5">
              <GlobeCode className="h-4 w-4" /> GitHub
            </span>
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
  );
}
