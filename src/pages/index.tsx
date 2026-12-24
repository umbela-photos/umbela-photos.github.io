import { ArrowDown, ArrowRight, Check, Download, GitFork, Images, LockKeyhole, QrCode, X } from "lucide-react";
import { Link } from "react-router-dom";
import { Page, Phones, PillLink, SERVER_REPO, Split } from "@/components/site-chrome";
import { useDocumentTitle } from "@/hooks/use-document-title";

const steps = [
  { icon: Download, title: "Download Umbela", body: "Put it on a computer you already have. That old laptop in the closet is perfect." },
  { icon: Images, title: "Bring your photos", body: "Point it at a folder, or at your export from Google Photos. Albums come along." },
  { icon: QrCode, title: "Scan a code", body: "Open the app, scan the QR, type your password. Your photos are on your phone, wherever you are." },
];

const without = ["No Docker", "No monthly plan", "No domain to buy", "No router settings", "No config files"];

const ready = [
  "Photo timeline, albums, favorites and places",
  "Backup from your phone",
  "Import from folders and Google Photos",
  "Search by what's in the photo",
  "Grouping by person",
];

const notYet = [
  "Videos",
  "An independent security audit",
];

const link = "inline-flex items-center gap-1.5 font-semibold text-primary hover:underline";

export default function Index() {
  useDocumentTitle("Umbela · An easy, private alternative to Google Photos");

  return (
    <Page>
      <section className="bg-primary-deep px-5 pb-20 pt-16 text-center text-white sm:pb-28 sm:pt-24">
        <p className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-sm font-semibold">
          <LockKeyhole className="h-4 w-4" /> End-to-end encrypted
        </p>
        <h1 className="mx-auto max-w-4xl text-balance text-5xl font-light leading-tight sm:text-7xl">
          Out of Google storage?
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-pretty text-lg text-white/85 sm:text-xl">
          Got an old computer gathering dust?
        </p>
        <p className="mx-auto max-w-2xl text-pretty text-lg text-white/85 sm:text-xl">
          Turn it into your own photo cloud!
        </p>
        <p className="mx-auto mt-7 max-w-2xl text-pretty text-xl sm:text-2xl">
          Two apps, a few clicks, and you're up and running!
        </p>
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <PillLink to="/get-started" variant="light">
            Download Umbela <ArrowDown className="h-4 w-4" />
          </PillLink>
          <PillLink href={SERVER_REPO} variant="light">
            <GitFork className="h-4 w-4" /> View on GitHub
          </PillLink>
        </div>
        <p className="mt-6 text-white/75">Free and open source. Linux, Windows, macOS and Raspberry Pi.</p>
      </section>

      <Split
        flip
        label="The desktop app"
        title="One download, and your computer is your cloud"
        image="screenshots/desktop-library.png"
        alt="Umbela Desktop showing the buttons to add and analyze photos"
      >
        <p>
          No Docker, no opening ports, no VPN. Just clicks: in one window you create your library, add your photos,
          pair your phone and press Start server. Umbela Desktop takes care of the rest, including being reachable when
          you leave home.
        </p>
        <p>Running out of space? Plug in a bigger disk. That's the whole upgrade plan.</p>
        <p>
          No screen, or you prefer the terminal? <code>umbela-cli</code> does the same.
        </p>
        <Link to="/server" className={link}>
          See the server <ArrowRight className="h-4 w-4" />
        </Link>
      </Split>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="text-center">
          <h2 className="text-3xl font-light sm:text-4xl">As easy as one, two, three</h2>
          <p className="mt-3 text-muted-foreground">You don't need to be a sysadmin to own your photos.</p>
        </div>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="panel rounded-3xl p-7 text-center">
              <div
                className="mx-auto grid h-14 w-14 place-items-center rounded-full text-primary-foreground bg-primary"
                
              >
                <s.icon className="h-6 w-6" />
              </div>
              <p className="mt-5 uppercase text-primary">Step {i + 1}</p>
              <h3 className="mt-2 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
        <ul className="mt-10 flex flex-wrap justify-center gap-x-7 gap-y-3 text-sm font-semibold text-primary-deep">
          {without.map((w) => (
            <li key={w} className="inline-flex items-center gap-2">
              <Check className="h-4 w-4 text-primary" /> {w}
            </li>
          ))}
        </ul>
      </section>

      <Split
        label="The app"
        title="It feels like the gallery you already know"
        phone
        image="screenshots/app-photos.jpg"
        alt="Photo timeline in the Umbela app"
      >
        <p>
          Scroll through your years, make albums, mark your favorites, find that photo of your cat by typing
          "cats". New photos back up by themselves when you're on Wi-Fi.
        </p>
        <Link to="/app" className={link}>
          Meet the app <ArrowRight className="h-4 w-4" />
        </Link>
      </Split>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <Phones
          shots={[
            { above: "app-search-cities.jpg", src: "app-search.jpg", caption: "Search" },
            { src: "app-albums.jpg", caption: "Albums" },
            { src: "app-places.jpg", caption: "Places" },
            { src: "app-info.jpg", caption: "Every detail of a photo" },
          ]}
        />
      </section>

      <Split
        flip
        label="AI"
        title="The smart stuff, without the spying"
        image="screenshots/face-detection.jpg"
        alt="Three people at a park table with a box drawn around each face"
      >
        <p>
          Search by describing a photo and see your pictures grouped by person. It all runs on your own phone and
          computer, so nobody is looking at your family's faces but you. 
        </p>
        <p>  
          It's your own AI: add your detection and
          classification models, turn off the included ones, or change whatever you want. It's all open source.
        </p>
        <Link to="/ai-models" className={link}>
          How the AI works <ArrowRight className="h-4 w-4" />
        </Link>
      </Split>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <p className="uppercase text-primary">Private by default</p>
        <p className="mt-4 text-balance text-3xl font-light leading-snug sm:text-5xl">
          Your photos are <strong className="font-semibold text-primary">end-to-end encrypted</strong>. They're locked
          with your password before they're stored, so not even your server can see them. And only the phones you
          approve can reach it.
        </p>
        <div className="mt-9">
          <PillLink to="/security" variant="ghost">
            How we protect your photos
          </PillLink>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-light sm:text-4xl">Where we are today</h2>
          <p className="mt-3 text-muted-foreground">
            Umbela is young, and we'd rather tell you now.{" "}
            <strong className="font-semibold text-foreground">Keep another copy of your photos.</strong>
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="panel rounded-3xl p-7">
            <h3 className="text-xl font-bold">Works today</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {ready.map((r) => (
                <li key={r} className="flex gap-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {r}
                </li>
              ))}
            </ul>
          </div>
          <div className="panel rounded-3xl p-7">
            <h3 className="text-xl font-bold">Not yet</h3>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              {notYet.map((r) => (
                <li key={r} className="flex gap-3">
                  <X className="mt-0.5 h-4 w-4 shrink-0" /> {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-primary px-5 py-20 text-center text-white">
        <h2 className="text-balance text-4xl font-light sm:text-5xl">Stop renting space for your memories.</h2>
        <p className="mx-auto mt-5 max-w-xl text-pretty text-xl text-white/90">
          Umbela is free, and it runs on the computer you already own.
        </p>
        <div className="mt-9">
          <PillLink to="/get-started" variant="light">
            Download Umbela <ArrowDown className="h-4 w-4" />
          </PillLink>
        </div>
      </section>
    </Page>
  );
}
