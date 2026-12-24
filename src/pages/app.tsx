import { CalendarDays, CloudUpload, Download, FolderHeart, GitFork, MapPin, Trash2, Users } from "lucide-react";
import { APP_REPO, Cards, Page, PageHero, Phones, PillLink, Split } from "@/components/site-chrome";
import { useDocumentTitle } from "@/hooks/use-document-title";

const features = [
  { icon: CalendarDays, title: "Timeline", body: "All your photos by date. It opens at once, because the app keeps your library's index on the phone." },
  { icon: CloudUpload, title: "Backup", body: "New photos are encrypted and sent to your computer, only on Wi-Fi." },
  { icon: FolderHeart, title: "Albums and favorites", body: "Group a trip into an album, or heart the ones you always come back to." },
  { icon: MapPin, title: "Places", body: "See your photos on a map. Even the map is downloaded through Tor." },
  { icon: Trash2, title: "Trash", body: "Deleted the wrong photo? Restore it." },
  { icon: Users, title: "More than one profile", body: "Keep a profile for your place and another for your parents'. Each has its own keys." },
];

export default function AppPage() {
  useDocumentTitle("The app · Umbela");

  return (
    <Page>
      <PageHero actions={<>
        <PillLink variant="light" href={`${APP_REPO}/releases/latest`}>
          <Download className="h-4 w-4" /> Download the app
        </PillLink>
        <PillLink to="/get-started" variant="light">
          Setup guide
        </PillLink>
        <PillLink href={APP_REPO} variant="light">
          <GitFork className="h-4 w-4" /> View on GitHub
        </PillLink>
      </>} badge="Umbela App" title={<>Your whole library, in your pocket</>}>
        A photo app that works like you expect, except that the photos come from your own computer and nobody
        else can see them.
      </PageHero>

      <Split
        label="Search"
        title="Find it by describing it"
        image="screenshots/app-search-cities.jpg"
        alt="Searching for cities in the Umbela app"
        second={{ image: "screenshots/app-search.jpg", alt: "The Umbela app showing cat photos found with a text search" }}
      >
        <p>
          You don't remember the date or the file name. You remember there was a cat. Type that, and Umbela finds
          the photos by what's in them, in several languages.
        </p>
        <p>You can narrow it down to one person, and search albums, places and dates too. It all runs on the phone.</p>
      </Split>

      <Cards title="Everything you use every day" items={features} />

      <section className="mx-auto max-w-6xl px-5 py-14">
        <Phones
          shots={[
            { src: "app-photos.jpg", caption: "Your timeline" },
            { src: "app-albums.jpg", caption: "Albums" },
            { src: "app-places.jpg", caption: "Places" },
            { src: "app-info.jpg", caption: "Every detail of a photo" },
          ]}
        />
      </section>

      <Split
        flip
        phone
        label="Setup"
        title="No accounts. Just a QR code."
        image="screenshots/app-login.jpg"
        alt="First sign in on the app, after scanning the QR"
      >
        <p>
          There's no sign-up, no email confirmation and no server address to type. Scan the code your computer shows
          you, enter your password, and you're in.
        </p>
        <p>
          Tor is built into the app, so there is no VPN or second app to install. And what the app does is up to
          you: each AI model can be turned off from its settings.
        </p>
      </Split>

      <section className="mx-auto max-w-4xl px-5 py-14 pb-24 text-center">
        <h2 className="text-3xl font-light sm:text-4xl">And if you lose your phone</h2>
        <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-muted-foreground">
          Lock the app with your fingerprint or face, so it closes itself when you leave it. If the phone is gone,
          remove it in <strong>Phones</strong> on your computer and it can't reach your server anymore. Your photos
          stay where they are.
        </p>
        <div className="mt-8">
          <PillLink to="/security" variant="ghost">
            Read about security
          </PillLink>
        </div>
      </section>
    </Page>
  );
}
