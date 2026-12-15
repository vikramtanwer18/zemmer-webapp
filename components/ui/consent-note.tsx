import Link from "@/components/ui/link";
import { cx } from "./cx";

export const CONSENT_TEXT =
  "We use these details only to contact you about Zemmer. See our privacy policy for how we store them and your rights.";

/** One line under every form: what is collected and a link to the privacy policy (DPDP Act). */
export function ConsentNote({ className }: { className?: string }) {
  return (
    <p className={cx("text-small text-graphite", className)}>
      We use these details only to contact you about Zemmer. See our{" "}
      <Link href="/legal/privacy" className="text-link underline underline-offset-4">
        privacy policy
      </Link>{" "}
      for how we store them and your rights.
    </p>
  );
}
