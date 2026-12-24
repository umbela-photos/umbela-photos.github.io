import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowDown, GitFork, Info, Menu, TriangleAlert, X } from "lucide-react";
import plantAsset from "@/assets/umbela.png";

export const GITHUB = "https://github.com/umbela-photos";
export const SERVER_REPO = `${GITHUB}/umbela-server`;
export const APP_REPO = `${GITHUB}/umbela-app`;
export const PAGE_REPO = `${GITHUB}/umbela-photos.github.io`;

const nav = [
  { label: "Get started", to: "/get-started" },
  { label: "Leave Google Photos", to: "/guides/google-takeout" },
  { label: "App", to: "/app" },
  { label: "Server", to: "/server" },
  { label: "AI models", to: "/ai-models" },
  { label: "Security", to: "/security" },
  { label: "FAQ", to: "/faq" },
];

const more = [
  { label: "How it works", to: "/how-it-works" },
  { label: "Contribute", to: "/contribute" },
];

export function Logo() {
  return (
    <Link to="/" className="flex min-w-0 items-center gap-2.5">
      <img src={plantAsset} alt="" className="h-11 w-11 shrink-0 rounded-full object-cover" />
      <span className="truncate text-2xl font-semibold text-white">Umbela</span>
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
  variant?: "primary" | "ghost" | "light";
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-md border px-5 py-2.5 text-base transition-colors";
  const styles = {
    primary: "border-primary bg-primary text-white hover:border-primary-deep hover:bg-primary-deep",
    ghost: "border-primary text-primary hover:bg-primary hover:text-white",
    light: "border-white text-white hover:bg-white hover:text-primary-deep",
  }[variant];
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
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-base text-white underline-offset-8 hover:underline ${isActive ? "underline" : ""}`;
  return (
    <header className="bg-primary-deep">
      <div className="flex items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <Logo />
        <nav className="hidden items-center gap-5 xl:flex">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} className={linkClass}>
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden xl:block">
          <PillLink to="/get-started" variant="light" className="!py-1.5">
            Download Umbela <ArrowDown className="h-4 w-4" />
          </PillLink>
        </div>
        <button
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-white text-white xl:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-white/20 px-5 py-5 xl:hidden">
          <nav className="flex flex-col gap-4" onClick={() => setOpen(false)}>
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} className={linkClass}>
                {n.label}
              </NavLink>
            ))}
            <PillLink to="/get-started" variant="light" className="w-full">
              Download Umbela <ArrowDown className="h-4 w-4" />
            </PillLink>
          </nav>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  const link = "text-white/85 underline-offset-4 hover:text-white hover:underline";
  return (
    <footer className="bg-primary-deep text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-white/85">
            A self-hosted photo library, end-to-end encrypted and served only over Tor.
          </p>
        </div>
        <nav className="flex flex-col items-start gap-2.5">
          <p className="font-semibold uppercase">Learn</p>
          {[...nav, ...more].map((n) => (
            <Link key={n.to} to={n.to} className={link}>
              {n.label}
            </Link>
          ))}
        </nav>
        <nav className="flex flex-col items-start gap-2.5">
          <p className="font-semibold uppercase">Source code</p>
          <a href={SERVER_REPO} className={`${link} inline-flex items-center gap-1.5`}>
            <GitFork className="h-4 w-4" /> Umbela Server
          </a>
          <a href={APP_REPO} className={`${link} inline-flex items-center gap-1.5`}>
            <GitFork className="h-4 w-4" /> Umbela App
          </a>
          <a href={PAGE_REPO} className={`${link} inline-flex items-center gap-1.5`}>
            <GitFork className="h-4 w-4" /> This Website!
          </a>
        </nav>
      </div>
      <div className="mx-auto max-w-6xl border-t border-white/20 px-5 py-6 text-sm text-white/70">
        Free software under the AGPL-3.0.
      </div>
    </footer>
  );
}

export function Page({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}

export function PageHero({
  badge,
  title,
  actions,
  children,
}: {
  badge: string;
  title: React.ReactNode;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-14">
      <section className="bg-primary-deep px-5 pb-16 pt-10 text-center text-white">
        <div className="mx-auto max-w-4xl">
          <p className="text-base font-semibold">{badge}</p>
          <h1 className="mt-3 text-balance text-4xl font-light leading-tight sm:text-6xl">{title}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-xl text-white/90">{children}</p>
          {actions && <div className="mt-9 flex flex-wrap justify-center gap-3">{actions}</div>}
        </div>
      </section>
    </div>
  );
}

export function Code({ children }: { children: string }) {
  return (
    <pre className="mt-4 overflow-x-auto rounded-2xl bg-primary-deep p-4 font-mono text-xs leading-relaxed text-primary-foreground/90">
      <code>{children}</code>
    </pre>
  );
}

export function Terminal({ children }: { children: React.ReactNode }) {
  return (
    <details className="rounded-2xl border border-border p-4">
      <summary className="cursor-pointer font-semibold text-primary">Prefer the terminal?</summary>
      <div className="mt-3 space-y-3">{children}</div>
    </details>
  );
}

export function Shot({ src, alt }: { src: string; alt: string }) {
  return <img src={`screenshots/${src}`} alt={alt} loading="lazy" className="mt-4 w-full" />;
}

export function Phones({ shots }: { shots: { src: string; above?: string; caption: string }[] }) {
  return (
    <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
      {shots.map((s) => (
        <figure key={s.src}>
          {/* Narrower when there are two, so the column is as tall as the others. */}
          <div className={s.above ? "mx-auto flex w-[90%] flex-col gap-3" : ""}>
            {[s.above, s.src].filter(Boolean).map((src) => (
              <img key={src} src={`screenshots/${src}`} alt={s.caption} loading="lazy" className="w-full rounded-3xl border border-border" />
            ))}
          </div>
          <figcaption className="mt-3 text-center text-sm text-muted-foreground">{s.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function Callout({
  title,
  warning = false,
  children,
}: {
  title: string;
  warning?: boolean;
  children: React.ReactNode;
}) {
  const Icon = warning ? TriangleAlert : Info;
  return (
    <aside
      className={`mt-5 flex gap-3 rounded-2xl border p-4 text-sm leading-relaxed ${
        warning ? "border-amber-300 bg-amber-50 text-amber-950" : "border-border bg-accent/40 text-foreground"
      }`}
    >
      <Icon className="mt-0.5 h-5 w-5 shrink-0" />
      <div className="min-w-0">
        <p className="font-semibold">{title}</p>
        <div className="mt-1 space-y-2">{children}</div>
      </div>
    </aside>
  );
}

export function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="panel rounded-3xl p-6 sm:p-8">
      <div className="flex items-center gap-4">
        <span
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-bold text-primary-foreground bg-primary"
          
        >
          {n}
        </span>
        <h2 className="text-xl font-light sm:text-2xl">{title}</h2>
      </div>
      <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{children}</div>
    </section>
  );
}

export function Split({
  label,
  title,
  image,
  alt,
  second,
  phone = false,
  flip = false,
  children,
}: {
  label: string;
  title: string;
  image: string;
  alt: string;
  second?: { image: string; alt: string };
  phone?: boolean;
  flip?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 lg:grid-cols-2 lg:gap-16">
      <div className={flip ? "lg:order-last" : ""}>
        <p className="uppercase text-primary">{label}</p>
        <h2 className="mt-3 text-balance text-3xl font-light sm:text-4xl">{title}</h2>
        <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">{children}</div>
      </div>
      {second ? (
        <div className="mx-auto flex w-full max-w-[320px] flex-col gap-4">
          {[{ image, alt }, second].map((s) => (
            <img key={s.image} src={s.image} alt={s.alt} loading="lazy" className="w-full rounded-3xl border border-border" />
          ))}
        </div>
      ) : phone ? (
        <div className="mx-auto w-full max-w-[260px] rounded-[2.75rem] bg-primary-deep p-2">
          <img src={image} alt={alt} loading="lazy" className="w-full rounded-[2.2rem] bg-white" />
        </div>
      ) : (
        <img src={image} alt={alt} loading="lazy" className="w-full rounded-3xl" />
      )}
    </section>
  );
}

export function Cards({
  title,
  items,
}: {
  title: string;
  items: { icon: React.ComponentType<{ className?: string }>; title: string; body: string }[];
}) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14">
      <h2 className="text-3xl font-light sm:text-4xl">{title}</h2>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((f) => (
          <article key={f.title} className="panel rounded-3xl p-7">
            <div
              className="grid h-11 w-11 place-items-center rounded-2xl text-primary-foreground bg-primary"
              
            >
              <f.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-5 text-xl font-bold">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
