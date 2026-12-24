import { Cpu, Download, GitFork, HardDrive, KeyRound, Power, Users, Wifi } from "lucide-react";
import { Page, PageHero, PillLink, SERVER_REPO, Split } from "@/components/site-chrome";
import { useDocumentTitle } from "@/hooks/use-document-title";
import bulbAsset from "@/assets/umbelaServer.png";

const systems = [
  { name: "Windows", body: "Unzip it and open umbela-desktop.exe. Everything is inside, Tor included. Nothing else to install." },
  { name: "Ubuntu, Debian, Fedora, Arch", body: "Install the umbela and umbela-desktop packages and your package manager brings the rest. On Debian and Ubuntu we recommend adding the Tor Project's repository first." },
  { name: "Raspberry Pi", body: "Works on a Pi 3, 4 or 5 with the 64-bit Raspberry Pi OS." },
  { name: "macOS", body: "Apple Silicon. Move Umbela.app to Applications and install two things with Homebrew: brew install vips tor." },
];

const details = [
  { icon: Wifi, title: "Reachable from anywhere", body: "It publishes itself as a Tor onion service. You don't touch your router, buy a domain or set up a VPN." },
  { icon: Power, title: "Starts with your computer", body: "Turn on start at login, or run umbela-cli startup, and it comes back by itself every time you log in in your computer." },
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
        <PillLink href={SERVER_REPO} variant="light">
          <GitFork className="h-4 w-4" /> View on GitHub
        </PillLink>
      </>} badge="Umbela Server" title={<>One download. No Docker.</>}>
        Most self-hosted apps start with an afternoon of containers, ports and config files. Umbela is a single
        program that you run.
      </PageHero>

      <Split
        label="Umbela Desktop"
        title="Your library, in one window"
        image="screenshots/desktop-library.png"
        alt="Library section of Umbela Desktop"
      >
        <p>
          Add folders of photos or your Google Takeout ZIPs, and they are encrypted on your computer. From here you
          also analyze them for faces and search, add your own AI models and export your originals.
        </p>
      </Split>

      <Split
        flip
        label="Always there"
        title="It keeps running when you close it"
        image="screenshots/desktop-running.png"
        alt="Umbela Desktop with the server running and one paired phone"
      >
        <p>
          The server runs in the background. You see which phones can reach it and remove any of them, have it start
          every time you log in, choose where new photos are stored or give it a new address and keys.
        </p>
      </Split>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 lg:grid-cols-[1fr_18rem]">
        <div>
          <p className="uppercase text-primary">Umbela CLI</p>
          <h2 className="mt-3 text-3xl font-light sm:text-4xl">No screen? Same server</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            <code>umbela-cli</code> does the same from a terminal, on the same library, so it fits a computer in a
            closet that you reach over SSH. The{" "}
            <a href={`${SERVER_REPO}/blob/main/docs/usage.md`} className="font-semibold text-primary underline underline-offset-4">
              usage guide
            </a>{" "}
            explains every command.
          </p>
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
