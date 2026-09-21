import { GlobeCode, Code2, Bug, Languages, BookOpen, HeartHandshake, MessageCircle } from "lucide-react";
import { GITHUB, SiteHeader, SiteFooter, PillLink } from "@/components/site-chrome";
import { useDocumentTitle } from "@/hooks/use-document-title";

const ways = [
  {
    icon: Code2,
    title: "Write Go or React Native",
    body: "The server lives inUmbela-core (Go 1.23, no CGO where possible) and the app inUmbela-mobile. Good first issues are labelled and scoped to a single package.",
  },
  {
    icon: Bug,
    title: "Report bugs & test builds",
    body: "Run nightly builds on odd hardware — CGNAT connections, ARM NAS boxes, ancient laptops — and file reproducible reports with logs and your topology.",
  },
  {
    icon: Languages,
    title: "Translate the app",
    body: "Strings live in a flat JSON catalogue. Adding a language is a single file plus a plural rule; no build step required.",
  },
  {
    icon: BookOpen,
    title: "Improve the docs",
    body: "Setup guides, threat-model write-ups and troubleshooting notes. If something confused you for an hour, that hour is worth documenting.",
  },
  {
    icon: HeartHandshake,
    title: "Fund the work",
    body: "umbela is partly supported by the NLnet NGI Zero fund. Recurring donations pay for hardware, CI runners and independent security audits.",
  },
  {
    icon: MessageCircle,
    title: "Help other people",
    body: "Answer questions in Matrix and Discussions. Support is a contribution, and it is the one we need most.",
  },
];

const steps = [
  { n: "01", t: "Fork & clone", d: "git clone https://github.com/UmbelaPhotos/umbela-core" },
  { n: "02", t: "Bootstrap", d: "make dev — spins up the server, embedded Tor and a seeded test library." },
  { n: "03", t: "Branch", d: "Use feat/, fix/ or docs/ prefixes. One logical change per pull request." },
  { n: "04", t: "Test", d: "go test ./... and gofmt must both be clean before you push." },
  { n: "05", t: "Open a PR", d: "Describe the user-visible impact and any threat-model implications." },
];

export default function ContributePage() {
  useDocumentTitle("Contribute to Umbela Photos — Open Source Community");

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <section className="mx-auto max-w-6xl px-5 pb-10 pt-16 text-center">
        <span className="glass-card gradient-ring inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
          AGPL-3.0 · Community owned
        </span>
        <h1 className="mx-auto mt-6 max-w-3xl text-balance text-4xl font-extrabold leading-[1.08] sm:text-5xl">
          Build the <span className="text-bloom">sovereign</span> photo stack with us.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-pretty text-muted-foreground">
         Umbela is maintained in the open by a small group of people who dislike surveillance and love old
          hardware. Every kind of help counts — not just code.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <PillLink href={GITHUB}>
            <GlobeCode className="h-4 w-4" /> Browse open issues
          </PillLink>
          <PillLink href={`${GITHUB}#community`} variant="ghost">
            <MessageCircle className="h-4 w-4" /> Join the Matrix room
          </PillLink>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12">
        <h2 className="text-3xl font-bold sm:text-4xl">Ways to contribute</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ways.map((w) => (
            <article key={w.title} className="glass-card gradient-ring rounded-3xl p-7">
              <div
                className="grid h-11 w-11 place-items-center rounded-2xl text-primary-foreground"
                style={{ backgroundImage: "var(--gradient-bloom)" }}
              >
                <w.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-xl font-bold">{w.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12">
        <h2 className="text-3xl font-bold sm:text-4xl">Your first pull request</h2>
        <div className="glass-card gradient-ring mt-8 overflow-hidden rounded-3xl">
          {steps.map((s) => (
            <div
              key={s.n}
              className="flex flex-wrap items-baseline gap-x-5 gap-y-1 border-b border-border/50 px-6 py-5 last:border-0"
            >
              <span className="font-display text-lg font-bold text-bloom">{s.n}</span>
              <p className="text-sm font-semibold text-primary-deep">{s.t}</p>
              <p className="min-w-0 flex-1 text-sm text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 pb-20">
        <div
          className="overflow-hidden rounded-[2rem] px-7 py-14 text-center"
          style={{ backgroundImage: "var(--gradient-bloom)" }}
        >
          <h2 className="text-balance text-3xl font-extrabold text-primary-foreground sm:text-4xl">
            Not a developer? Still welcome.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-primary-foreground/80">
            Test a build, translate a screen, or simply tell a friend that leaving the cloud is possible.
          </p>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
