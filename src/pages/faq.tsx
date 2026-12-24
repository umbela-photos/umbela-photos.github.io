import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { Page, PageHero, PillLink, SERVER_REPO } from "@/components/site-chrome";
import { useDocumentTitle } from "@/hooks/use-document-title";

const link = "font-semibold text-primary underline underline-offset-4";

const groups: { title: string; items: { q: string; a: React.ReactNode }[] }[] = [
  {
    title: "The basics",
    items: [
      { q: "What is Umbela?", a: "A photo library that runs on your own computer, plus a phone app to browse it from anywhere. The photos are end-to-end encrypted and the connection goes over Tor." },
      { q: "Is it free?", a: "Yes. It's free software under the AGPL-3.0. There are no plans, accounts or subscriptions. You bring the computer and the disk." },
      { q: "Is it ready to be my only photo library?", a: "No. It's in early development and the code hasn't been audited. Use it, try it, but keep another copy of your photos." },
      { q: "Does it support videos?", a: "Not yet, only photos. The server imports .jpg, .jpeg, .png, .heic and .webp." },
    ],
  },
  {
    title: "Setup",
    items: [
      { q: "What computer do I need?", a: "Linux (x86-64 or ARM64), Windows x86-64 or a Mac with Apple Silicon. A Raspberry Pi 3, 4 or 5 with the 64-bit OS works. Intel Macs have to build from source." },
      { q: "Does my computer have to be on all the time?", a: "It has to be on, with the server running, when you want to reach it. What you have already seen is cached on the phone." },
      { q: "Do I need to know about Tor?", a: "No. The server launches and configures Tor for you, and the app has it built in." },
      { q: "Do I need to use the terminal?", a: "No. umbela-desktop does the same as umbela-cli in a window, with the same library." },
      { q: "Do I need a domain, a static IP or to open ports on my router?", a: "No. The server is published as an onion service, which works through outbound connections only." },
      { q: "Can I use Docker?", a: "You don't need it. The server is a single Go executable plus a few libraries, with packages for Debian, Ubuntu, Fedora and Arch." },
      { q: "How do I bring my photos from Google Photos?", a: <>There's a step-by-step <Link to="/guides/google-takeout" className={link}>Google Takeout guide</Link>.</> },
    ],
  },
  {
    title: "Using it",
    items: [
      { q: "Isn't Tor slow?", a: "It's slower than a normal connection, and the first connection takes a while. Umbela uses one-hop mode by default to shorten the route, loads small versions of your photos first and keeps what you've seen on the phone. One-hop mode doesn't hide your server's IP; you can turn it off." },
      { q: "Tor is blocked in my country or network. Can I still use it?", a: "You can add plain bridges (IP:port FINGERPRINT) from the app's security sheet. obfs4, snowflake and meek are not supported yet." },
      { q: "Can I pair more than one phone?", a: "Yes. Press Pair a phone once per phone (or run umbela-cli pair), then restart the server. Each phone gets its own key." },
      { q: "Can my family use the same computer?", a: "Yes. Each person presses Create account (or runs umbela-cli create) and gets a separate Vault, with its own password, address and paired phones." },
      { q: "Does the AI send my photos anywhere?", a: "No. Search, faces and your own models run on your phone or on your computer. The app downloads the models from your own server." },
    ],
  },
  {
    title: "When things go wrong",
    items: [
      { q: "The app can't connect right after I started the server.", a: "Give it a few minutes. Tor has to publish your address, which usually takes 1 to 3 minutes. Also remember that a phone paired while the server was running only works after a stop and a start." },
      { q: "I forgot my password.", a: "When you created your library, Umbela showed you a recovery key. Press Forgot your password? (or run umbela-cli recover), type that key and choose a new password. Without your password and without that key, your photos can't be recovered." },
      { q: "I lost my phone.", a: "In Phones, press Remove next to it (or run umbela-cli remove-phone). That phone can't reach your server anymore, and your other phones stay paired. If it was stolen, change your password too, in Account or with umbela-cli change-password." },
      { q: "Someone saw my pairing QR.", a: "Without your password they can't read your photos, but they can reach your server and try passwords against it. If you finished pairing with that QR, remove that phone in Phones (or with umbela-cli remove-phone)." },
      { q: "How do I back up Umbela itself?", a: <>Copy the whole <code>~/.umbela</code> folder, including the hidden <code>.salt</code> file. Without that file no password can open your library.</> },
      { q: "Can I get my photos back out?", a: "Yes. In Library, press Export and choose an empty folder (or run umbela-cli takeout). It saves your original photos there, each with a .json file with its date, place and albums." },
    ],
  },
];

export default function FaqPage() {
  useDocumentTitle("Common questions · Umbela");

  return (
    <Page>
      <PageHero badge="FAQ" title={<>Common questions</>}>
        Short answers, including the ones that don't make us look great.
      </PageHero>

      <div className="mx-auto max-w-3xl space-y-12 px-5 pb-20">
        {groups.map((g) => (
          <section key={g.title}>
            <h2 className="text-2xl font-light">{g.title}</h2>
            <div className="mt-5 space-y-3">
              {g.items.map((i) => (
                <details key={i.q} className="panel group rounded-2xl">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold text-primary-deep [&::-webkit-details-marker]:hidden">
                    {i.q}
                    <ChevronDown className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{i.a}</div>
                </details>
              ))}
            </div>
          </section>
        ))}

        <div className="text-center">
          <p className="text-sm text-muted-foreground">Didn't find your question?</p>
          <div className="mt-4">
            <PillLink href={`${SERVER_REPO}/issues`} variant="ghost">
              Open an issue on GitHub
            </PillLink>
          </div>
        </div>
      </div>
    </Page>
  );
}
