import { BookOpen, Check, Minus, X } from "lucide-react";
import { Callout, Page, PageHero, PillLink, SERVER_REPO } from "@/components/site-chrome";
import { useDocumentTitle } from "@/hooks/use-document-title";

type Level = "yes" | "partly" | "no";

const levels = {
  yes: { icon: Check, label: "Protected", className: "bg-emerald-100 text-emerald-900" },
  partly: { icon: Minus, label: "Partly", className: "bg-amber-100 text-amber-900" },
  no: { icon: X, label: "Not protected", className: "bg-rose-100 text-rose-900" },
};

const threats: { situation: string; level: Level; detail: string }[] = [
  { situation: "Someone steals or copies your server's disk", level: "yes", detail: "The contents stay encrypted, as far as your password resists guessing." },
  { situation: "Someone watches or records your traffic", level: "yes", detail: "They can't read the contents. Tor also hides who is talking to whom." },
  { situation: "Someone records your traffic to decrypt it later with a quantum computer", level: "yes", detail: "For the contents, thanks to the hybrid ML-KEM key exchange. Not for the metadata." },
  { situation: "A stranger tries to connect to your server", level: "yes", detail: "Without a paired key they can't connect at all." },
  { situation: "Someone gets your pairing QR, but not your password", level: "yes", detail: "They can't read, upload or delete anything. They can try passwords against your server, so use a strong one." },
  { situation: "Someone compromises your computer while the server runs", level: "partly", detail: "The server never has the key of your library. But if you type your password on that computer, they can capture it." },
  { situation: "Someone compromises your phone, or steals it unlocked", level: "partly", detail: "With the biometric lock on, the app locks as soon as you leave it, and you can cut that phone off by removing it on your computer. But whoever gets in while it's open, or has malware on it, can see your photos." },
];

const layers = [
  { title: "Tor", role: "How your phone finds the server", body: "The server is a v3 onion service, so you can reach it from anywhere without opening ports on your router or buying a domain. The API itself listens only on 127.0.0.1." },
  { title: "Client authorization", role: "Who can connect at all", body: "Having an address on the TOR network doesn't mean anyone can get in. We implemented Client authorization so that every phone you pair gets its own key, and without one of those keys nobody can connect to your server, even if they know its .onion address." },
  { title: "TLS 1.3", role: "What someone recording the traffic sees", body: "Inside Tor, the connection is encrypted again with the hybrid post-quantum X25519MLKEM768 key exchange. The server accepts no other." },
  { title: "Identify", role: "Whether it's really your server", body: "Before anything else, the app sends a random nonce and the server answers with an HMAC over it and its TLS certificate, using a secret that was only in the pairing QR." },
  { title: "Login", role: "Whether it's really you", body: "The server sends a challenge and the app signs it with an Ed25519 key derived from your password. A valid signature gets a token that lasts 10 minutes." },
  { title: "End-to-end encryption", role: "What the server can read", body: "Originals, previews, thumbnails, names, dates, places and albums are encrypted with AES-256-GCM on your devices. The key is derived from your password with Argon2id and is never sent to the server." },
];

const algorithms = [
  ["Password to key", "Argon2id (t=3, m=64 MiB, p=4)"],
  ["Photos and metadata", "AES-256-GCM"],
  ["Photo ids", "HMAC-SHA256, keyed"],
  ["Transport", "TLS 1.3 with X25519MLKEM768"],
  ["Server authentication", "HMAC-SHA256"],
  ["Login", "Ed25519 challenge signature"],
  ["Device authorization", "Tor v3 client authorization (x25519)"],
  ["Databases on the phone", "SQLCipher"],
];

const limits = [
  "Umbela has not had an independent security audit.",
  "A copy of the disk still shows how many photos and albums you have, the size of each file and when it was written.",
  "Whoever controls the server can delete your data or serve an older version of it.",
  "In one-hop mode, which is on by default, the server's IP address is not hidden. Your phone's still is.",
  "Onion addresses and Tor circuits are not post-quantum. Only Tor can change that.",
  "On the phone, Tor keeps the client authorization key in a plain file inside the app's private storage. On iOS that file is not excluded from device backups.",
  "A photo you share to another app leaves Umbela unencrypted. Screenshots are not blocked.",
  "The map loads tiles from OpenFreeMap through Tor. They don't see your IP or your photos, but they see which areas are requested.",
];

const h2 = "text-3xl font-light sm:text-4xl";

export default function SecurityPage() {
  useDocumentTitle("Security · Umbela");

  return (
    <Page>
      <PageHero badge="Security" title={<>What Umbela protects, and what it doesn't</>}>
        A privacy project should be easy to check and clear about its limits. This is the short version of our
        threat model. The code is open and the full document is in the repository.
      </PageHero>

      <div className="mx-auto max-w-4xl space-y-20 px-5 pb-20">
        <section>
          <h2 className={h2}>Threat model</h2>
          <div className="panel mt-8 overflow-hidden rounded-3xl">
            {threats.map((t) => {
              const l = levels[t.level];
              return (
                <div
                  key={t.situation}
                  className="grid gap-3 border-b border-border/50 p-5 last:border-0 sm:grid-cols-[1fr_auto] sm:items-start sm:p-6"
                >
                  <div>
                    <h3 className="font-semibold text-primary-deep">{t.situation}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t.detail}</p>
                  </div>
                  <span className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${l.className}`}>
                    <l.icon className="h-3.5 w-3.5" /> {l.label}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        <section>
          <h2 className={h2}>Only your paired phones can get in</h2>
          <p className="mt-3 text-muted-foreground">
            Being on Tor doesn't mean anyone on Tor can reach your server. Umbela uses Tor's client authorization:
            even someone who knows your <code>.onion</code> address can't connect without the key of a paired phone.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            <article className="panel rounded-3xl p-6">
              <h3 className="text-lg font-bold">You pair your phone</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                <strong>Pair a phone</strong> (or <code>umbela-cli pair</code>) creates a key just for that phone and
                hands it over in the QR. Your server only keeps the public half.
              </p>
            </article>
            <article className="panel rounded-3xl p-6">
              <h3 className="text-lg font-bold">Your phone connects</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                The information needed to find your server on Tor is encrypted for your paired phones. Yours decrypts
                it and connects, and then it still has to prove it knows your password.
              </p>
            </article>
            <article className="panel rounded-3xl p-6">
              <h3 className="text-lg font-bold">Everyone else is left out</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Without one of those keys, your server stays hidden inside the Tor network: they can't find it or connect
                to it. There's no login page to find, scan or attack.
              </p>
            </article>
          </div>
        </section>

        <section>
          <h2 className={h2}>Six layers</h2>
          <p className="mt-3 text-muted-foreground">From the outside in. Each one answers a different question.</p>
          <ol className="mt-8 space-y-4">
            {layers.map((l, i) => (
              <li key={l.title} className="panel flex gap-5 rounded-3xl p-6">
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-bold text-primary-foreground bg-primary"
                  
                >
                  {i + 1}
                </span>
                <div>
                  <p className="uppercase text-primary">{l.role}</p>
                  <h3 className="mt-1 text-lg font-bold">{l.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{l.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className={h2}>Algorithms</h2>
          <p className="mt-3 text-muted-foreground">No homemade primitives.</p>
          <dl className="panel mt-8 overflow-hidden rounded-3xl">
            {algorithms.map(([use, algo]) => (
              <div key={use} className="grid gap-1 border-b border-border/50 px-6 py-4 last:border-0 sm:grid-cols-[14rem_1fr] sm:gap-4">
                <dt className="text-sm font-semibold text-primary-deep">{use}</dt>
                <dd className="font-mono text-xs text-muted-foreground sm:text-sm">{algo}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2 className={h2}>Known limits</h2>
          <ul className="mt-8 space-y-3">
            {limits.map((l) => (
              <li key={l} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-glow" />
                {l}
              </li>
            ))}
          </ul>
        </section>
        <Callout warning title="Not audited yet">
          <p>
            Umbela is in early development and nobody independent has reviewed its security. Don't rely on it if a
            failure could put you in danger, and keep another copy of your photos.
          </p>
        </Callout>

        <section>
          <h2 className={h2}>If something happens</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <article className="panel rounded-3xl p-6">
              <h3 className="text-lg font-bold">From your phone: Panic</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                The server gets a new address and keys, forgets every paired phone and stops. The app erases its
                library and cache. Your photos stay on the server, encrypted.
              </p>
            </article>
            <article className="panel rounded-3xl p-6">
              <h3 className="text-lg font-bold">From your computer: Fresh start</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                With the server stopped, <strong>Reset server identity</strong> (or <code>umbela-cli fresh-start</code>)
                replaces the address and keys and forgets every paired phone. Your photos are not touched.
              </p>
            </article>
          </div>
        </section>

        <section className="text-center">
          <h2 className={h2}>Found a vulnerability?</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Please don't open a public issue. Report it privately to the maintainers so it can be fixed before
            it's disclosed.
          </p>
          <div className="mt-6">
            <PillLink href={`${SERVER_REPO}/blob/main/docs/security.md`} variant="ghost">
              <BookOpen className="h-4 w-4" /> Read the full security document
            </PillLink>
          </div>
        </section>
      </div>
    </Page>
  );
}
