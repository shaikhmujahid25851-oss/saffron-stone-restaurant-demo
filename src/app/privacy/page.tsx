import { pageMetadata } from "@/lib/metadata";
import { LegalPage } from "@/components/ui/Legal";
import { PLACEHOLDERS, SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy Policy (Demo)",
  description:
    "Privacy policy for the SAFFRON & STONE demo website. The demo forms do not send or store visitor information.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="Demo document"
      intro="How this demonstration website handles information. In short: it doesn't collect or store any."
    >
      <div>
        <h2>1. About this website</h2>
        <p>SAFFRON &amp; STONE is a fictional restaurant created by NEXORA for portfolio demonstration. It is not a real business.</p>
      </div>
      <div>
        <h2>2. Information you enter in forms</h2>
        <p>The reservation, contact and enquiry forms on this website are demonstrations. Information typed into them is validated in your browser and then discarded. It is not transmitted to any server, emailed to any person, or stored in any database.</p>
      </div>
      <div>
        <h2>3. Cookies and analytics</h2>
        <p>This demo does not set tracking cookies and does not include advertising or analytics scripts. Your browser may store standard technical data (such as cached files) to load the site efficiently.</p>
      </div>
      <div>
        <h2>4. Phone calls</h2>
        <p>The phone number {SITE.phoneDisplay} is a clickable link. If you choose to call, your call is handled by your telephone provider and the person who answers. Please do not share sensitive information on a call made through this demo.</p>
      </div>
      <div>
        <h2>5. Third-party content</h2>
        <p>Photographs are illustrative stock images (via Pexels) hosted with this site. They do not depict a real restaurant, chef or guest.</p>
      </div>
      <div>
        <h2>6. Contact</h2>
        <p>Privacy contact email: {PLACEHOLDERS.email}</p>
        <p>Telephone: <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a></p>
      </div>
      <div>
        <h2>7. Changes</h2>
        <p>If this site is ever adapted for a real restaurant, this policy must be rewritten to reflect real data practices and applicable law.</p>
      </div>
    </LegalPage>
  );
}
