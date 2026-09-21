import { Download, ShieldCheck, GlobeCode } from "lucide-react";
import {
  GITHUB,
  SiteHeader,
  SiteFooter,
  PillLink,
  desktopDownloads,
  mobileDownloads,
} from "@/components/site-chrome";
import { useDocumentTitle } from "@/hooks/use-document-title";
import bulbAsset from "@/assets/umbelaServer.png";
import flowersAsset from "@/assets/umbelaApp.png";

export default function DownloadsPage() {
  useDocumentTitle("Downloads —Umbela Core &Umbela Mobile");

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <section className="mx-auto max-w-6xl px-5 pb-10 pt-16 text-center">
        <span className="glass-card gradient-ring inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
          Version 1.0.0 · Latest release
        </span>
        <h1 className="mx-auto mt-6 max-w-3xl text-balance text-4xl font-extrabold leading-[1.08] sm:text-5xl">
          Download <span className="text-bloom">Umbela Photos</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-pretty text-muted-foreground">
          One binary for your server, one app for your pocket. No containers, no accounts, no telemetry.
        </p>
      </section>

      {/* Core */}
      <section className="mx-auto max-w-6xl px-5 py-10">
        <div className="glass-card gradient-ring rounded-3xl p-7 sm:p-10">
          <div className="flex flex-wrap items-center gap-5">
            <img src={bulbAsset} alt="umbela Core bulb illustration" loading="lazy" className="h-20 w-auto" />
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">Umbela Core — Server</h2>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                A single static Go binary with embedded Tor. Runs on old laptops, mini PCs and NAS boxes in
                under 150 MB of RAM.
              </p>
            </div>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {desktopDownloads.map((d) => (
              <a
                key={d.os}
                href={d.href}
                className="glass-card gradient-ring group rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <div
                  className="grid h-11 w-11 place-items-center rounded-2xl text-primary-foreground"
                  style={{ backgroundImage: "var(--gradient-bloom)" }}
                >
                  <d.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold">{d.os}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{d.note}</p>
                <p className="mt-4 break-all font-mono text-[11px] text-primary-deep">{d.file}</p>
                <p className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  <Download className="h-4 w-4" /> Download · {d.size}
                </p>
              </a>
            ))}
          </div>
          <div className="mt-8 rounded-2xl bg-primary-deep p-5 font-mono text-[11px] leading-relaxed text-primary-foreground/90 sm:text-xs">
            <p className="text-primary-foreground/60"># or install with one line</p>
            <p>$ curl -fsSL https://get.umbelaphotos.org | sh</p>
            <p>$umbela serve --encrypt</p>
          </div>
        </div>
      </section>

      {/* Mobile */}
      <section className="mx-auto max-w-6xl px-5 py-10">
        <div className="glass-card gradient-ring rounded-3xl p-7 sm:p-10">
          <div className="flex flex-wrap items-center gap-5">
            <img
              src={flowersAsset}
              alt="umbela mobile blooms illustration"
              loading="lazy"
              className="h-20 w-auto"
            />
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">Umbela Mobile — Blooms</h2>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                React Native app with an embedded Tor daemon, BlurHash placeholders, offline cache and a
                remote key-purge kill switch.
              </p>
            </div>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {mobileDownloads.map((m) => (
              <a
                key={m.store}
                href={m.href}
                className="glass-card gradient-ring group rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <div
                  className="grid h-11 w-11 place-items-center rounded-2xl text-primary-foreground"
                  style={{ backgroundImage: "var(--gradient-bloom)" }}
                >
                  <m.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold">{m.store}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{m.note}</p>
                <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  <Download className="h-4 w-4" /> Get the app
                </p>
              </a>
            ))}
          </div>
          <p className="mt-6 inline-flex items-start gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            Every release is reproducible and signed. Verify checksums with the published{" "}
            <code className="font-mono">SHA256SUMS.asc</code> file before installing.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 pt-6 text-center">
        <PillLink href={`${GITHUB}umbela-core/releases`} variant="ghost">
          <GlobeCode className="h-4 w-4" /> Browse all releases &amp; changelogs
        </PillLink>
      </section>

      <SiteFooter />
    </div>
  );
}
