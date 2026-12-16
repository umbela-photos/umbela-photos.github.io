import { Download } from "lucide-react";
import { Link } from "react-router-dom";
import { APP_REPO, Callout, Code, Page, PageHero, SERVER_REPO, Step } from "@/components/site-chrome";
import { useDocumentTitle } from "@/hooks/use-document-title";

const latest = `${SERVER_REPO}/releases/latest`;

const downloads = [
  { os: "Linux", note: "x86-64 · tar.gz", href: `${latest}/download/umbela-cli-linux-amd64.tar.gz` },
  { os: "Raspberry Pi / Linux ARM", note: "ARM64 · tar.gz", href: `${latest}/download/umbela-cli-linux-arm64.tar.gz` },
  { os: "macOS", note: "Apple Silicon · tar.gz", href: `${latest}/download/umbela-cli-darwin-arm64.tar.gz` },
  { os: "Windows", note: "x86-64 · zip, everything included", href: `${latest}/download/umbela-cli-windows-amd64.zip` },
];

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
        <Step n={1} title="Install the server on your computer">
          <p>Download it for your system:</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {downloads.map((d) => (
              <a
                key={d.os}
                href={d.href}
                className="flex items-center gap-3 rounded-2xl border border-border bg-card/70 p-4 transition-colors hover:bg-accent/40"
              >
                <Download className="h-5 w-5 shrink-0 text-primary" />
                <span className="min-w-0">
                  <span className="block font-semibold text-primary-deep">{d.os}</span>
                  <span className="block text-xs">{d.note}</span>
                </span>
              </a>
            ))}
          </div>
          <p>
            There are also <code>.deb</code>, <code>.rpm</code> and Arch packages on the{" "}
            <a href={latest} className={link}>releases page</a>, which bring libvips and Tor with them. Each file
            shows its SHA-256 there, so you can check your download before running it.
          </p>
          <p>
            The exact steps for each system are in the{" "}
            <a href={`${SERVER_REPO}/blob/main/docs/install.md`} className={link}>installation guide</a>. On Linux
            and macOS the tarballs need libvips and Tor installed. The macOS and Windows builds are not signed
            yet, so your system will ask you to confirm.
          </p>
        </Step>

        <Step n={2} title="Create your Vault">
          <p>This asks for a username and a password. Your encryption key is made from them.</p>
          <Code>umbela-cli create</Code>
          <Callout warning title="Choose a password you won't lose">
            <p>
              Use a long one and save it in a password manager. Umbela will also show you a recovery key: write it down.
              If you lose both, you lose the photos in Umbela.
            </p>
          </Callout>
        </Step>

        <Step n={3} title="Add your photos">
          <p>Point it at a folder. They are encrypted on your computer as they are imported.</p>
          <Code>umbela-cli add ~/Pictures</Code>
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
          <p>Then show the pairing QR on your computer and scan it with the app:</p>
          <Code>umbela-cli pair</Code>
          <Callout warning title="Keep the QR to yourself">
            <p>It contains the key that lets a phone reach your server. Don't screenshot it or send it to anyone.</p>
          </Callout>
        </Step>

        <Step n={5} title="Start the server">
          <Code>umbela-cli start</Code>
          <p>
            Open the app and type the username and password of your Vault. The first start usually takes 1 to 3
            minutes while Tor publishes your address. After that, you can close the terminal.
          </p>
          <p>If you want it to start by itself every time you log in in your computer:</p>
          <Code>{`umbela-cli stop
umbela-cli startup`}</Code>
          <Callout title="If you use startup, don't use start">
            <p>
              <code>start</code> generates a new key, so your server would no longer start by itself. If it's off, run{" "}
              <code>umbela-cli stop</code> and then <code>umbela-cli startup</code>.
            </p>
          </Callout>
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
