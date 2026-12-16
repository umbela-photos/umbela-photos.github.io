import { Link } from "react-router-dom";
import { ArrowDown } from "lucide-react";
import { Page, PageHero, PillLink } from "@/components/site-chrome";
import { useDocumentTitle } from "@/hooks/use-document-title";
import bulbAsset from "@/assets/umbelaServer.png";
import plantAsset from "@/assets/umbela.png";
import flowersAsset from "@/assets/umbelaApp.png";

const parts = [
  {
    tag: "The bulb",
    title: "A server on your computer",
    image: bulbAsset,
    alt: "Illustration of a purple onion bulb",
    paragraphs: [
      "Umbela Server is a Go program that runs on a computer you own: a desktop, an old laptop or a Raspberry Pi. It keeps your library in a folder, as a SQLite database and a set of files.",
      "What's inside is encrypted. The server can store your photos, hand them to your phone and keep devices in sync, but it can't open any of them.",
    ],
  },
  {
    tag: "The stem",
    title: "A private path over Tor",
    image: plantAsset,
    alt: "Illustration of a purple onion plant with its bulb, stem and flowers",
    paragraphs: [
      "Reaching a computer at home from outside usually means opening ports, buying a domain or renting a VPS. Umbela publishes the server as a Tor onion service instead, so it only makes outbound connections.",
      "The address is useless on its own. Only the phones you paired by scanning a QR have the key to connect, and inside Tor the traffic is encrypted again with post-quantum TLS.",
    ],
  },
  {
    tag: "The flowers",
    title: "An app on your phone",
    image: flowersAsset,
    alt: "Illustration of purple umbel flowers",
    paragraphs: [
      "The app is written in Flutter and has Tor built in. It derives your key from your password, so this is where photos are encrypted before they leave and decrypted when they arrive.",
      "It keeps an encrypted copy of your library's index, so the timeline opens at once, and caches what you've already seen. Search and face recognition run here too, on models it downloads from your server.",
    ],
  },
];

const journey = [
  "You take a photo.",
  "When you're on Wi-Fi, the app makes its thumbnail and a 1080 px version, and analyzes it for search and people.",
  "It encrypts the original, both versions and all of its data with your key.",
  "It sends them through Tor to your computer's onion address.",
  "Your server writes them to disk exactly as they came: encrypted.",
  "Later, from anywhere, your phone asks for them back and decrypts them to show you.",
];

export default function HowItWorksPage() {
  useDocumentTitle("How it works · Umbela");

  return (
    <Page>
      <PageHero badge="How it works" title={<>One plant, three parts</>}>
        Umbela is named after the umbel, the flower of the onion plant. It's also a pretty good diagram of how
        the project works.
      </PageHero>

      <div className="mx-auto max-w-5xl space-y-6 px-5">
        {parts.map((p, i) => (
          <section
            key={p.tag}
            className={`panel grid items-center gap-8 rounded-3xl p-7 sm:p-10 ${
              i % 2 ? "md:grid-cols-[1fr_14rem]" : "md:grid-cols-[14rem_1fr]"
            }`}
          >
            <img
              src={p.image}
              alt={p.alt}
              loading="lazy"
              className={`mx-auto max-h-56 w-auto rounded-3xl object-contain ${i % 2 ? "md:order-last" : ""}`}
            />
            <div className={i % 2 ? "md:-order-1" : ""}>
              <p className="uppercase text-primary">{p.tag}</p>
              <h2 className="mt-2 text-2xl font-light sm:text-3xl">{p.title}</h2>
              {p.paragraphs.map((t) => (
                <p key={t} className="mt-4 leading-relaxed text-muted-foreground">{t}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="mx-auto max-w-2xl px-5 py-24">
        <h2 className="text-center text-3xl font-light sm:text-4xl">The life of a photo</h2>
        <ol className="mt-10">
          {journey.map((j, i) => (
            <li key={j}>
              <div className="panel rounded-2xl p-5 text-center text-sm sm:text-base">{j}</div>
              {i < journey.length - 1 && (
                <ArrowDown className="mx-auto my-3 h-5 w-5 text-primary-glow" aria-hidden="true" />
              )}
            </li>
          ))}
        </ol>
        <p className="mt-10 text-center text-sm text-muted-foreground">
          Photos you import on the computer with <code>umbela-cli add</code> take the same path, minus Tor: they
          are processed and encrypted right there.
        </p>
      </section>

      <section className="mx-auto max-w-4xl px-5 pb-20 text-center">
        <div className="flex flex-wrap justify-center gap-3">
          <PillLink to="/get-started">Get started</PillLink>
          <PillLink to="/security" variant="ghost">The security details</PillLink>
        </div>
        <p className="mt-6 text-xs text-muted-foreground">
          Have a smaller doubt? It's probably in the <Link to="/faq" className="underline underline-offset-4">FAQ</Link>.
        </p>
      </section>
    </Page>
  );
}
