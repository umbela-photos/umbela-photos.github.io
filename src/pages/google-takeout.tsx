import { Link } from "react-router-dom";
import { Callout, Code, Page, PageHero, Shot, Step, Terminal } from "@/components/site-chrome";
import { useDocumentTitle } from "@/hooks/use-document-title";

const link = "font-semibold text-primary underline underline-offset-4";

export default function GoogleTakeoutPage() {
  useDocumentTitle("Move from Google Photos with Google Takeout · Umbela");

  return (
    <Page>
      <PageHero badge="Guide" title={<>How to take your photos out of Google Photos</>}>
        Google Takeout gives you a copy of everything you have in Google Photos. This is how to request it and
        import it into Umbela. Your part takes about ten minutes; Google can take hours or days to prepare the
        files.
      </PageHero>

      <div className="mx-auto max-w-3xl space-y-6 px-5 pb-20">
        <Callout warning title="Don't delete anything from Google yet">
          <p>
            Umbela is in early development. Keep your Google Photos library and the Takeout ZIPs until you have
            checked the result, and keep another copy afterwards. In the current version:
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>Videos are not imported.</li>
          </ul>
        </Callout>

        <Step n={1} title="Open Google Takeout">
          <p>
            Go to <a href="https://takeout.google.com" className={link}>takeout.google.com</a> and sign in with
            the account that has your photos.
          </p>
        </Step>

        <Step n={2} title="Select only Google Photos">
          <p>
            By default every Google product is selected. Click <strong>Deselect all</strong>, scroll down to{" "}
            <strong>Google Photos</strong> and check it.
          </p>
          <p>
            If you only want some years or albums, click <strong>All photo albums included</strong> and pick them.
            Then click <strong>Next step</strong> at the bottom of the page.
          </p>
        </Step>

        <Step n={3} title="Choose how you get the files">
          <ul className="list-disc space-y-2 pl-5">
            <li><strong>Destination:</strong> send download link via email.</li>
            <li><strong>Frequency:</strong> export once.</li>
            <li><strong>File type:</strong> <code>.zip</code>. Umbela does not read <code>.tgz</code>.</li>
            <li>
              <strong>File size:</strong> the largest one your disk and connection can handle. Bigger files means
              fewer ZIPs to download.
            </li>
          </ul>
          <p>Click <strong>Create export</strong>.</p>
        </Step>

        <Step n={4} title="Wait for the email and download every part">
          <p>
            Google emails you when the export is ready. If you can't receive emails, you can manually check on the same page: <a href="https://takeout.google.com" className={link}>takeout.google.com</a>. 
          </p>
          <p>
            A big library comes split in several files
            (<code>-001.zip</code>, <code>-002.zip</code>…). Download <strong>all of them</strong>: a photo and the
            file with its date and location can be in different parts.
          </p>
          <p>The download links expire after about a week.</p>
        </Step>

        <Step n={5} title="Put the ZIPs in one folder">
          <p>
            Create an empty folder and move all the parts into it. <strong>Don't unzip them</strong>, Umbela reads
            them as they are.
          </p>
          <Code>{`takeout/
├── takeout-20261215T101500Z-001.zip
├── takeout-20261215T101500Z-002.zip
└── takeout-20261215T101500Z-003.zip`}</Code>
          <p>
            You'll need free space for the ZIPs and for the encrypted library. Around twice the size of the export
            is a safe amount.
          </p>
        </Step>

        <Step n={6} title="Import the folder">
          <p>
            If you haven't created your Vault yet, do the first two steps of{" "}
            <Link to="/get-started" className={link}>Get started</Link>. Then, in Umbela Desktop, go to{" "}
            <strong>Library</strong>, press <strong>Add photos</strong> and choose the <strong>folder</strong>.
          </p>
          <Shot src="desktop-add-folder.png" alt="Choosing the folder with the photos in Umbela Desktop" />
          <p>
            Each folder of the export becomes an album, including Google's "Photos from 2024" type of folders. If you
            don't want albums, uncheck <strong>Create albums from folders</strong>.
          </p>
          <p>
            It can take a while: every photo is resized, encrypted and analyzed for search and people. Photos that
            are already in your Vault are skipped, so it's safe to run it again.
          </p>
          <Terminal>
            <Code>umbela-cli add ~/Downloads/takeout</Code>
            <p>And without albums:</p>
            <Code>umbela-cli add --no-albums ~/Downloads/takeout</Code>
          </Terminal>
        </Step>

        <Step n={7} title="Check it on your phone">
          <p>
            Press <strong>Start server</strong> and open the app. Look at a few old photos, their dates and their
            places, and compare the number of photos with what you expected.
          </p>
          <Terminal>
            <Code>umbela-cli start</Code>
          </Terminal>
          <p>
            Once you're happy, move the ZIPs to a backup drive or delete them. They are an unencrypted copy of
            your whole library.
          </p>
        </Step>
      </div>
    </Page>
  );
}
