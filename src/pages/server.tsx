import { Cpu, Download, HardDrive, KeyRound, Power, Users, Wifi } from "lucide-react";
import { Code, Page, PageHero, PillLink, SERVER_REPO } from "@/components/site-chrome";
import { useDocumentTitle } from "@/hooks/use-document-title";
import bulbAsset from "@/assets/umbelaServer.png";

const commands = [
  { title: "Create your library", code: "umbela-cli create", body: "Choose a username and a password. Only once." },
  { title: "Add your photos", code: "umbela-cli add ~/Pictures", body: "They're encrypted as they come in. Run it again whenever you have more." },
  { title: "Connect your phone", code: "umbela-cli pair", body: "A QR code appears. Scan it with the app." },
  { title: "Turn it on", code: "umbela-cli start", body: "That's it. It runs in the background, so you can close the window." },
];

const systems = [
  { name: "Windows", body: "Unzip it. Everything is inside, Tor included. Nothing else to install." },
  { name: "Ubuntu, Debian, Fedora, Arch", body: "Install the package and your package manager brings the rest. On Debian and Ubuntu we recommend adding the Tor Project's repository first." },
  { name: "Raspberry Pi", body: "Works on a Pi 3, 4 or 5 with the 64-bit Raspberry Pi OS." },
  { name: "macOS", body: "Apple Silicon. Download it and install two things with Homebrew: brew install vips tor." },
];

const details = [
  { icon: Wifi, title: "Reachable from anywhere", body: "It publishes itself as a Tor onion service. You don't touch your router, buy a domain or set up a VPN." },
  { icon: Power, title: "Starts with your computer", body: "Run umbela-cli startup and it comes back by itself every time you log in in your computer." },
  { icon: HardDrive, title: "One folder", body: "Your whole library lives in ~/.umbela. To back it up, copy that folder, hidden files included." },
  { icon: KeyRound, title: "It can't see your photos", body: "What it stores is end-to-end encrypted. The server never has the key to open it." },
  { icon: Users, title: "One per person", body: "Everyone at home can have their own Vault, with a separate password." },
  { icon: Cpu, title: "No database to manage", body: "It uses SQLite, which is just a file. There's no Postgres or Redis to install or update." },
];

export default function ServerPage() {
  useDocumentTitle("The server · Umbela");

  return (
    <Page>
      <PageHero actions={<>
        <PillLink to="/get-started" variant="light">
          <Download className="h-4 w-4" /> Download the server
        </PillLink>
        <PillLink href={`${SERVER_REPO}/blob/main/docs/usage.md`} variant="light">
          Read the docs
        </PillLink>
      </>} badge="Umbela Server" title={<>One download. No Docker.</>}>
        Most self-hosted apps start with an afternoon of containers, ports and config files. Umbela is a single
        program that you run.
      </PageHero>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-[1fr_18rem]">
        <div>
          <h2 className="text-3xl font-light sm:text-4xl">The whole manual fits here</h2>
          <ol className="mt-8 space-y-4">
            {commands.map((c, i) => (
              <li key={c.code} className="panel rounded-3xl p-6">
                <div className="flex items-center gap-4">
                  <span
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-bold text-primary-foreground bg-primary"
                    
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold">{c.title}</h3>
                    <p className="text-sm text-muted-foreground">{c.body}</p>
                  </div>
                </div>
                <Code>{c.code}</Code>
              </li>
            ))}
          </ol>
        </div>
        <img
          src={bulbAsset}
          alt="Illustration of a purple onion bulb"
          loading="lazy"
          className="mx-auto hidden w-full rounded-3xl lg:block"
        />
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-3xl font-light sm:text-4xl">Runs on what you already have</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {systems.map((s) => (
            <article key={s.name} className="panel rounded-3xl p-7">
              <h3 className="text-xl font-bold">{s.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 pb-24">
        <h2 className="text-3xl font-light sm:text-4xl">What it takes care of</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {details.map((d) => (
            <article key={d.title} className="panel rounded-3xl p-7">
              <d.icon className="h-6 w-6 text-primary" />
              <h3 className="mt-4 text-lg font-bold">{d.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d.body}</p>
            </article>
          ))}
        </div>
      </section>
    </Page>
  );
}
