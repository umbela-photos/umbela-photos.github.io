import { Download } from "lucide-react";
import { Link } from "react-router-dom";
import { APP_REPO, Callout, Code, Page, PageHero, SERVER_REPO, Shot, Step, Terminal } from "@/components/site-chrome";
import { useDocumentTitle } from "@/hooks/use-document-title";

const latest = `${SERVER_REPO}/releases/latest`;

const systems = [
  { os: "Linux", note: "x86-64", desktop: "linux-amd64.tar.gz", cli: "linux-amd64.tar.gz" },
  { os: "Raspberry Pi / Linux ARM", note: "ARM64", desktop: "linux-arm64.tar.gz", cli: "linux-arm64.tar.gz" },
  { os: "macOS", note: "Apple Silicon", desktop: "darwin-arm64.zip", cli: "darwin-arm64.tar.gz" },
  { os: "Windows", note: "x86-64", desktop: "windows-amd64.zip", cli: "windows-amd64.zip" },
];

function Downloads({ program }: { program: "desktop" | "cli" }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {systems.map((s) => (
        <a
          key={s.os}
          href={`${latest}/download/umbela-${program}-${s[program]}`}
          className="flex items-center gap-3 rounded-2xl border border-border bg-card/70 p-4 transition-colors hover:bg-accent/40"
        >
          <Download className="h-5 w-5 shrink-0 text-primary" />
          <span className="min-w-0">
            <span className="block font-semibold text-primary-deep">{s.os}</span>
            <span className="block text-xs">{s.note}</span>
          </span>
        </a>
      ))}
    </div>
  );
}

const link = "font-semibold text-primary underline underline-offset-4";

export default function GetStartedPage() {
  useDocumentTitle("Get started · Umbela");

  return (
    <Page>
      <PageHero badge="Get started" title={<>Set up Umbela</>}>
        You need two things: a computer that will keep your photos and stay on when you want to see them, and
        your phone.
      </PageHero>

      <div className="mx-auto max-w-3xl space-y-6 px-5 pb-20">
        <Step n={1} title="Install Umbela on your computer">
          <p>
            <strong>Umbela Desktop</strong> is the easiest way: everything is done with buttons. Download it for your
            system:
          </p>
          <Downloads program="desktop" />
          <p>
            On Windows everything is included. On macOS install libvips and Tor with{" "}
            <code>brew install vips tor</code>. On Linux these files need libvips, Tor and <code>zenity</code> installed,
            while the <code>.deb</code>, <code>.rpm</code> and Arch packages on the{" "}
            <a href={latest} className={link}>releases page</a> bring them: install both <code>umbela</code> and{" "}
            <code>umbela-desktop</code>.
          </p>
          <Terminal>
            <p>
              If you'd rather type commands, or your computer has no screen, download <code>umbela-cli</code> instead:
            </p>
            <Downloads program="cli" />
          </Terminal>
          <p>
            The exact steps for each system are in the{" "}
            <a href={`${SERVER_REPO}/blob/main/docs/install.md`} className={link}>installation guide</a>. The macOS and
            Windows builds are not signed yet, so your system will ask you to confirm. Each file on the{" "}
            <a href={latest} className={link}>releases page</a> shows its SHA-256, so you can check your download before
            running it.
          </p>
        </Step>

        <Step n={2} title="Create your Vault">
          <p>
            Open Umbela and press <strong>Create account</strong>. Choose a username and a password: your encryption key
            is made from them.
          </p>
          <Shot src="desktop-login.png" alt="Sign in screen of Umbela Desktop, with the Create account button" />
          <Terminal>
            <Code>umbela-cli create</Code>
          </Terminal>
          <Callout warning title="Choose a password you won't lose">
            <p>
              Use a long one and save it in a password manager. Umbela will also show you a recovery key: write it down.
              If you lose both, you lose the photos in Umbela.
            </p>
          </Callout>
        </Step>

        <Step n={3} title="Add your photos">
          <p>
            In <strong>Library</strong>, press <strong>Add photos</strong> and choose a folder. They are encrypted on
            your computer as they are imported.
          </p>
          <Shot src="desktop-add-folder.png" alt="Choosing the folder with the photos in Umbela Desktop" />
          <Shot src="desktop-adding.png" alt="Progress of adding photos: 23 processed, 0 errors" />
          <Terminal>
            <Code>umbela-cli add ~/Pictures</Code>
          </Terminal>
          <p>
            Coming from Google Photos? Follow the{" "}
            <Link to="/guides/google-takeout" className={link}>Google Takeout guide</Link>. You can also skip this
            step and back up from your phone later.
          </p>
        </Step>

        <Step n={4} title="Install the app and pair it">
          <p>
            Get the app from its <a href={`${APP_REPO}/releases/latest`} className={link}>releases page</a>, or{" "}
            <a href={`${APP_REPO}#build-from-source`} className={link}>build it from source</a>. Tor is built in,
            there is nothing else to install on the phone.
          </p>
          <p>
            Then, in <strong>Phones</strong>, press <strong>Pair a phone</strong> and scan the QR with the app.
          </p>
          <Shot src="desktop-pair.png" alt="QR code to pair a phone in Umbela Desktop (the one shown is not real)" />
          <Terminal>
            <Code>umbela-cli pair</Code>
          </Terminal>
          <Callout warning title="Keep the QR to yourself">
            <p>It contains the key that lets a phone reach your server. Don't screenshot it or send it to anyone.</p>
          </Callout>
        </Step>

        <Step n={5} title="Start the server">
          <p>
            Press <strong>Start server</strong>. Open the app and type the username and password of your Vault. The
            first start usually takes 1 to 3 minutes while Tor publishes your address. After that, you can close the
            window.
          </p>
          <div className="flex flex-col items-center gap-4 py-2 sm:flex-row">
            <img
              src="screenshots/desktop-running.png"
              alt="Server running, with one paired phone"
              loading="lazy"
              className="w-full min-w-0 sm:flex-[1.42]"
            />
            <img
              src="screenshots/app-login.jpg"
              alt="First sign in on the app, after scanning the QR"
              loading="lazy"
              className="w-full min-w-0 max-w-[220px] rounded-3xl border border-border sm:flex-[0.5]"
            />
          </div>
          <p>
            If you want it to start by itself every time you log in in your computer, go to <strong>Server</strong>, check{" "}
            <strong>Start the server every time I log in</strong> and press <strong>Save</strong>.
          </p>
          <Terminal>
            <Code>umbela-cli start</Code>
            <p>And to start it at every login:</p>
            <Code>{`umbela-cli stop
umbela-cli startup`}</Code>
            <Callout title="If you use startup, don't use start">
              <p>
                <code>start</code> generates a new key, so your server would no longer start by itself. If it's off, run{" "}
                <code>umbela-cli stop</code> and then <code>umbela-cli startup</code>.
              </p>
            </Callout>
          </Terminal>
        </Step>

        <p className="pt-4 text-center text-sm text-muted-foreground">
          Every command is explained in the{" "}
          <a href={`${SERVER_REPO}/blob/main/docs/usage.md`} className={link}>usage guide</a>. Stuck? Check the{" "}
          <Link to="/faq" className={link}>FAQ</Link>.
        </p>
      </div>
    </Page>
  );
}
