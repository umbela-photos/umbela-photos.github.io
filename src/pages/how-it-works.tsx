import { Network, Cpu, Smartphone, ShieldCheck, ArrowDown } from "lucide-react";
import { SiteHeader, SiteFooter, PillLink } from "@/components/site-chrome";
import { useDocumentTitle } from "@/hooks/use-document-title";
import bulbAsset from "@/assets/umbelaServer.png";
import plantAsset from "@/assets/umbela.png";
import flowersAsset from "@/assets/umbelaApp.png";

type Block = { heading?: string; paragraphs: string[]; code?: string };

type Layer = {
  icon: typeof Network;
  n: string;
  tag: string;
  title: string;
  image?: string;
  alt?: string;
  blocks: Block[];
};

const layers: Layer[] = [
  {
    icon: Network,
    n: "1",
    tag: "Stem / Network",
    title: "The Network Layer: Tor v3 Onion Services & P2P Hole Punching",
    image: plantAsset,
    alt: "Illustration of the Umbela plant representing the encrypted network layer",
    blocks: [
      {
        paragraphs: [
          "Traditional self-hosted media servers require opening ports on your home router (port forwarding), setting up Dynamic DNS, or renting a VPS to route traffic. This exposes your home network to public port scanners and fails entirely if your ISP uses CGNAT (Carrier-Grade NAT).",
          "umbela solves network visibility by leveraging Tor v3 Onion Services natively inside both the server and the app.",
        ],
      },
      {
        heading: "Server-Side Onion Host",
        paragraphs: [
          "When you launch the Umbela Go server on your home PC or old laptop, it automatically initializes an embedded Tor instance. It generates an ephemeral or persistent .onion address (a 56-character cryptographic public key) and registers an inbound onion service.",
        ],
      },
      {
        heading: "No Inbound Open Ports",
        paragraphs: [
          "The server creates outbound-only connections to the Tor network overlay. Because the network establishes rendezvous points inside the Tor overlay, your router's firewall blocks all direct inbound traffic from the clearweb while allowing the app to reach the server.",
        ],
      },
      {
        heading: "Direct P2P Hole Punching (WebRTC/STUN)",
        paragraphs: [
          "For local network transfers or high-bandwidth syncs,Umbela uses Tor solely for the initial cryptographic handshake — exchanging SDP offers and answers. Once authenticated, it attempts local P2P NAT traversal (hole punching) to establish a direct, encrypted WebRTC socket on your LAN for maximum transfer speed.",
        ],
      },
    ],
  },
  {
    icon: Cpu,
    n: "2",
    tag: "Root / Bulb",
    title: "The Backend Engine: Idiomatic Go & Concurrency",
    image: bulbAsset,
    alt: "Illustration of the Umbela bulb representing the Go backend server",
    blocks: [
      {
        paragraphs: [
          "The backend is built in Go to achieve a low memory footprint (under 150 MB RAM) while processing high-throughput media operations across multi-core CPUs.",
        ],
      },
      {
        heading: "Worker Pools & Goroutines",
        paragraphs: [
          "When importing a massive library (50+ GB of photos),Umbela avoids spawning an unbounded number of concurrent threads. Instead, it initializes a fixed-size worker pool bounded by runtime.NumCPU(). Goroutines pull incoming file paths from a shared Go channel (chan FileJob), executing EXIF extraction, hash calculation and image resizing in parallel without exhausting system memory.",
        ],
        code: "workers := runtime.NumCPU()\njobs := make(chan FileJob, workers*4)\nfor i := 0; i < workers; i++ {\n    go ingestWorker(ctx, jobs)\n}",
      },
      {
        heading: "Zero-Allocation I/O Streaming",
        paragraphs: [
          "Rather than loading multi-megabyte RAW images or 4K videos entirely into RAM,Umbela utilizes Go's io.Reader and io.Writer interfaces:",
          "Files are read from disk in small memory buffers (typically 32 KB). Data streams simultaneously into a sha256.New() hash calculator and the crypto/cipher AES-GCM encrypter via an io.MultiWriter. This guarantees O(1) memory consumption regardless of file size.",
        ],
        code: "h := sha256.New()\nw := io.MultiWriter(h, encrypter)\n_, err := io.CopyBuffer(w, src, make([]byte, 32*1024))",
      },
      {
        heading: "Decoupled Processing Pipeline",
        paragraphs: [
          "Ingestion channel: streaming SHA-256 generation for instant duplicate detection. Metadata extraction: parsing EXIF/JSON structures to populate the local database. Thumbnail generation: creating WebP thumbnails and calculating BlurHash strings for immediate UI placeholders. Encryption pipeline: encrypting bytes before writing to persistent disk storage.",
        ],
      },
    ],
  },
  {
    icon: Smartphone,
    n: "3",
    tag: "Flowers / Blooms",
    title: "Mobile Architecture: React Native & Native Tor Bindings",
    image: flowersAsset,
    alt: "Illustration of the Umbela flowers representing the React Native mobile app",
    blocks: [
      {
        paragraphs: [
          "TheUmbela companion app is built using React Native, delivering native mobile UI performance while maintaining a single cross-platform codebase for iOS and Android.",
        ],
      },
      {
        heading: "Embedding Tor natively",
        paragraphs: [
          "Standard mobile HTTP clients (fetch or axios) cannot resolve .onion web addresses out of the box.Umbela embeds a native Tor daemon binary directly into the mobile application package using Go Mobile / C-bindings (libtor).",
        ],
      },
      {
        heading: "SOCKS5 Proxy Tunneling",
        paragraphs: [
          "When the app starts, it spins up a lightweight, isolated local SOCKS5 proxy on 127.0.0.1 inside the phone's memory. All HTTP requests from the React Native JavaScript thread are intercepted and tunneled through this native SOCKS5 proxy, routing all app traffic securely over the Tor circuit directly to your server's .onion address.",
        ],
      },
      {
        heading: "Responsive UI with BlurHash & Local Caching",
        paragraphs: [
          "To bypass the latency inherent to Tor overlay networks,Umbela stores BlurHash strings in a lightweight local mobile database (SQLite/WatermelonDB). When opening the app, low-resolution vector placeholders render instantaneously while full-resolution WebP images stream in the background over Tor.",
          "Frequently viewed media items are stored in a persistent LRU (Least Recently Used) disk cache on the mobile device.",
        ],
      },
    ],
  },
  {
    icon: ShieldCheck,
    n: "4",
    tag: "Security",
    title: "Zero-Knowledge Security & Memory Key Management",
    blocks: [
      {
        paragraphs: [
          "umbela is architected under strict zero-knowledge principles, ensuring that even if physical access to your server's hard drive is compromised, your photos remain unreadable.",
        ],
      },
      {
        heading: "AES-256-GCM Encryption at Rest",
        paragraphs: [
          "Every photo, video and thumbnail stored on the host file system is encrypted using AES-256 in Galois/Counter Mode (GCM). This provides both confidentiality and authenticated integrity checks, ensuring files cannot be tampered with offline.",
        ],
      },
      {
        heading: "Unique Cryptographic Nonces",
        paragraphs: [
          "A cryptographically secure 96-bit nonce (crypto/rand) is generated for every single file operation, preventing cryptographic replay attacks and pattern recognition across encrypted media files.",
        ],
        code: "nonce := make([]byte, 12) // 96-bit, per file\nif _, err := rand.Read(nonce); err != nil {\n    return err\n}\nciphertext := gcm.Seal(nil, nonce, plaintext, nil)",
      },
      {
        heading: "Keys Live in RAM Only",
        paragraphs: [
          "The master key is derived in memory at startup and never written to disk. If the server is powered off or seized, the encrypted media on the drive is indistinguishable from random noise. The mobile kill switch can remotely trigger a key purge over the onion service.",
        ],
      },
    ],
  },
];

export default function HowItWorksPage() {
  useDocumentTitle("HowUmbela Works — Tor, Go Concurrency & Zero-Knowledge Encryption");

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <section className="mx-auto max-w-4xl px-5 pb-8 pt-16 text-center">
        <span className="glass-card gradient-ring inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
          Technical deep dive
        </span>
        <h1 className="mt-6 text-balance text-4xl font-extrabold leading-[1.08] sm:text-5xl">
          How <span className="text-bloom">umbela</span> works, layer by layer.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-pretty text-muted-foreground">
          From a home PC with no open ports to a phone on the other side of the world — four layers, one
          guarantee: your photos never exist in plaintext anywhere but in front of your eyes.
        </p>
      </section>

      {/* TOC */}
      <nav className="mx-auto max-w-4xl px-5 pb-6">
        <ol className="glass-card gradient-ring grid gap-2 rounded-3xl p-6 sm:grid-cols-2">
          {layers.map((l) => (
            <li key={l.n}>
              <a
                href={`#layer-${l.n}`}
                className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-primary-deep transition-colors hover:bg-accent/50"
              >
                <span
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold text-primary-foreground"
                  style={{ backgroundImage: "var(--gradient-bloom)" }}
                >
                  {l.n}
                </span>
                {l.tag}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {layers.map((l) => (
        <section key={l.n} id={`layer-${l.n}`} className="mx-auto max-w-4xl scroll-mt-24 px-5 py-10">
          <div className="glass-card gradient-ring rounded-3xl p-7 sm:p-10">
            <div className="flex flex-wrap items-center gap-4">
              <span
                className="grid h-10 w-10 place-items-center rounded-full text-sm font-bold text-primary-foreground"
                style={{ backgroundImage: "var(--gradient-bloom)" }}
              >
                {l.n}
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">{l.tag}</p>
                <h2 className="text-2xl font-bold sm:text-3xl">{l.title}</h2>
              </div>
            </div>
            {l.image && (
              <img
                src={l.image}
                alt={l.alt}
                loading="lazy"
                className="animate-float mx-auto my-6 h-40 w-auto object-contain"
              />
            )}
            <div className="mt-6 space-y-6">
              {l.blocks.map((b, i) => (
                <div key={i}>
                  {b.heading && <h3 className="text-lg font-bold text-primary-deep">{b.heading}</h3>}
                  {b.paragraphs.map((p, j) => (
                    <p key={j} className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {p}
                    </p>
                  ))}
                  {b.code && (
                    <pre className="mt-4 overflow-x-auto rounded-2xl bg-primary-deep p-4 font-mono text-[11px] leading-relaxed text-primary-foreground/90 sm:text-xs">
                      <code>{b.code}</code>
                    </pre>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center py-6" aria-hidden="true">
            <ArrowDown className="h-5 w-5 text-primary-glow" />
          </div>
        </section>
      ))}

      <section className="mx-auto max-w-4xl px-5 pb-20 pt-4 text-center">
        <h2 className="text-2xl font-bold sm:text-3xl">Convinced? Plant your own.</h2>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <PillLink to="/downloads">Download Umbela</PillLink>
          <PillLink to="/contribute" variant="ghost">
            Contribute
          </PillLink>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
