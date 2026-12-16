import { BookOpen, Bug, Code2, FlaskConical, GitFork } from "lucide-react";
import { APP_REPO, Code, Page, PageHero, PillLink, SERVER_REPO } from "@/components/site-chrome";
import { useDocumentTitle } from "@/hooks/use-document-title";

const ways = [
  { icon: FlaskConical, title: "Try it and tell us", body: "Run it on your hardware, with your library. Where it was confusing, slow or broken is the most useful thing we can hear." },
  { icon: Bug, title: "Report bugs", body: "Open an issue in the server or app repository with your system, the version and the steps to reproduce it. Security problems go to the maintainers in private." },
  { icon: BookOpen, title: "Improve the docs", body: "Install notes for a distribution we don't cover, a clearer guide, a question that should be in the FAQ." },
  { icon: Code2, title: "Write code", body: "The server is Go and the app is Flutter. Pull requests are welcome. For something big, open an issue first so we can talk about it." },
];

const repos = [
  {
    name: "Umbela Server",
    stack: "Go · SQLite · Tor · ONNX Runtime",
    href: SERVER_REPO,
    code: `git clone https://github.com/umbela-photos/umbela-server
cd umbela-server
# needs a C compiler, pkg-config and libvips
CGO_ENABLED=1 go build -o umbela-cli ./cmd/umbela-cli
go test ./...`,
  },
  {
    name: "Umbela App",
    stack: "Flutter · Dart · Arti",
    href: APP_REPO,
    code: `git clone https://github.com/umbela-photos/umbela-app
cd umbela-app
tool/sync_tor_plugin.sh
flutter pub get
flutter run
flutter test --dart-define=USE_MOCK=true`,
  },
];

export default function ContributePage() {
  useDocumentTitle("Contribute · Umbela");

  return (
    <Page>
      <PageHero badge="Open source · AGPL-3.0" title={<>Help Umbela grow</>}>
        Umbela is developed in the open and it's still early, so a small contribution goes a long way.
      </PageHero>

      <div className="mx-auto max-w-6xl space-y-20 px-5 pb-20">
        <div className="grid gap-5 sm:grid-cols-2">
          {ways.map((w) => (
            <article key={w.title} className="panel rounded-3xl p-7">
              <div
                className="grid h-11 w-11 place-items-center rounded-2xl text-primary-foreground bg-primary"
                
              >
                <w.icon className="h-5 w-5" />
              </div>
              <h2 className="mt-5 text-xl font-light">{w.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.body}</p>
            </article>
          ))}
        </div>

        <section>
          <h2 className="text-3xl font-light sm:text-4xl">Run it locally</h2>
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {repos.map((r) => (
              <article key={r.name} className="panel min-w-0 rounded-3xl p-6 sm:p-7">
                <h3 className="text-xl font-bold">{r.name}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{r.stack}</p>
                <Code>{r.code}</Code>
                <div className="mt-5">
                  <PillLink href={r.href} variant="ghost">
                    <GitFork className="h-4 w-4" /> Repository
                  </PillLink>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </Page>
  );
}
