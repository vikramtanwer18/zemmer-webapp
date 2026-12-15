import { solutionsNav } from "@/content/site";
import { LOGIN_URL, signupUrl } from "@/lib/links";
import { HeaderNav } from "./header-nav";

/** Main navigation. Modules are shown on the home page (#features) rather than in a menu. */
export function SiteHeader() {
  return (
    <HeaderNav
      links={[
        { label: "Features", href: "/#features" },
        { label: "Pricing", href: "/pricing" },
        { label: "Why Zemmer", href: "/why-zemmer" },
        { label: "Security", href: "/security" },
      ]}
      solutions={solutionsNav}
      loginHref={LOGIN_URL}
      signupHref={signupUrl({ location: "header" })}
      mobileSignupHref={signupUrl({ location: "header-mobile" })}
    />
  );
}
