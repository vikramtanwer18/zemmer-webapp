import Link from "@/components/ui/link";
import { SiteFooter } from "@/components/layout/footer";
import { SiteHeader } from "@/components/layout/header";
import { site } from "@/content/site";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      {site.announcement.enabled && site.announcement.text ? (
        <div className="bg-plate-blue text-small text-white">
          <div className="container-site py-2">
            {site.announcement.href ? (
              <Link href={site.announcement.href} className="underline underline-offset-4">
                {site.announcement.text}
              </Link>
            ) : (
              site.announcement.text
            )}
          </div>
        </div>
      ) : null}
      <SiteHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
