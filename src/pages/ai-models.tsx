import { BookOpen, ScanFace, Search, Users } from "lucide-react";
import { Callout, Cards, Code, Page, PageHero, PillLink, SERVER_REPO, Split, Terminal } from "@/components/site-chrome";
import { useDocumentTitle } from "@/hooks/use-document-title";

const included = [
  { icon: Search, title: "Search", body: "CLIP ViT-B/32 with a multilingual text model. It matches what you type with what's in your photos." },
  { icon: ScanFace, title: "Face detection", body: "YuNet, a small and fast model that finds the faces in each photo." },
  { icon: Users, title: "People", body: "AdaFace (IR-18) describes each face, so photos of the same person end up together." },
];

export default function AiModelsPage() {
  useDocumentTitle("AI models · Umbela");

  return (
    <Page>
      <PageHero badge="AI models" title={<>AI that works for you, at home</>}>
        Other photo apps make search and face grouping work by looking at your photos on their servers. Umbela runs
        the models on your own phone and computer. No photo, face or search leaves them.
      </PageHero>

      <Cards title="Included, ready to use" items={included} />

      <Split
        phone
        label="In the app"
        title="You decide what runs"
        image="screenshots/models.jpg"
        alt="The AI models screen of the Umbela app"
      >
        <p>
          Your phone downloads the models from your own server, on Wi-Fi, and checks each file before using it. There
          are no API keys and no AI subscription.
        </p>
        <p>Don't want face recognition? Turn it off, and the model is deleted from your phone.</p>
      </Split>

      <Split
        flip
        label="Bring your own"
        title="Detect whatever matters to you"
        image="screenshots/face-detection.jpg"
        alt="Three people with a box drawn around each face by a custom detector"
      >
        <p>
          Add any compatible ONNX detection model and Umbela draws its boxes on your photos. This one is a YOLO26n
          face detector that we trained ourselves: on our test set it scores 0.651 AP50, against 0.473 for YuNet.
        </p>
        <p className="text-xs">
          Test set of 6,818 images and 80,153 faces, taken from the same combined dataset used for training, which
          may favor our model.
        </p>
      </Split>

      <Split
        label="Bring your own"
        title="Or classify them"
        image="screenshots/classification.jpg"
        alt="A retina photo with the labels of two classifiers below it"
      >
        <p>
          Classification models put labels on your photos, and you can run several side by side. Run them on your
          whole library, or long-press a few photos and tap Analyze.
        </p>
        <p className="text-xs">
          The retinopathy classifiers in this screenshot are only a demo. They are not a medical device.
        </p>
      </Split>

      <section className="mx-auto max-w-3xl px-5 py-14 pb-24">
        <div className="panel rounded-3xl p-7 sm:p-10">
          <h2 className="text-2xl font-light sm:text-3xl">Add your model in two steps</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            If you trained it with Ultralytics, export it to ONNX. In Umbela Desktop, go to <strong>Library</strong>,
            press <strong>Add AI model</strong> and choose the file. It's encrypted into your library like everything
            else.
          </p>
          <Code>yolo export model=best.pt format=onnx</Code>
          <p className="mt-4 mb-4 leading-relaxed text-muted-foreground">
            To analyze the photos you already had, press <strong>Analyze</strong>.
          </p>
          <Terminal>
            <Code>umbela-cli add-ai-model best.onnx --type detection</Code>
            <p className="text-sm text-muted-foreground">
              Use <code>--type classification</code> for a classifier. To analyze the photos you already had:
            </p>
            <Code>umbela-cli apply-ai</Code>
          </Terminal>
          <Callout title="You can skip all of this">
            <p>Search and people work with the included models. Custom models are there if you want them.</p>
          </Callout>
          <div className="mt-8">
            <PillLink href={`${SERVER_REPO}/blob/main/docs/ai-models.md`} variant="ghost">
              <BookOpen className="h-4 w-4" /> Supported model formats
            </PillLink>
          </div>
        </div>
      </section>
    </Page>
  );
}
