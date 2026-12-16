import { Page, PageHero, PillLink } from "@/components/site-chrome";
import { useDocumentTitle } from "@/hooks/use-document-title";

export default function NotFoundPage() {
  useDocumentTitle("Page not found · Umbela");

  return (
    <Page>
      <PageHero badge="404" title="Page not found">
        The page you're looking for doesn't exist or has been moved.
      </PageHero>
      <div className="pb-20 text-center">
        <PillLink to="/">Go home</PillLink>
      </div>
    </Page>
  );
}
