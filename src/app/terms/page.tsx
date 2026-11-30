import { pageMetadata } from "@/lib/metadata";
import { LegalPage } from "@/components/ui/Legal";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Terms & Conditions (Demo)",
  description:
    "Terms and conditions for the SAFFRON & STONE demo website, a fictional restaurant created as a NEXORA portfolio demonstration.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated="Demo document"
      intro="Plain-language terms for using this demonstration website."
    >
      <div>
        <h2>1. Demonstration purposes only</h2>
        <p>SAFFRON &amp; STONE is a fictional brand. This website exists to showcase design and development work by NEXORA. Nothing on it is an offer to provide food, services or bookings.</p>
      </div>
      <div>
        <h2>2. Reservations and enquiries</h2>
        <p>The reservation, private dining, events and contact forms are for demonstration only. Submitting a form does not book a table, hold a date, or send a message to any restaurant. No confirmation number is issued because no reservation is made.</p>
      </div>
      <div>
        <h2>3. Menu, prices and availability</h2>
        <ul>
          <li>All dishes, descriptions and prices (in INR) are illustrative.</li>
          <li>Dishes are not available at any real restaurant.</li>
          <li>Dietary and allergen information is not provided and must not be relied upon.</li>
        </ul>
      </div>
      <div>
        <h2>4. Chefs, reviews and brand history</h2>
        <p>Chef profiles, customer testimonials and the brand story are fictional demo content and do not represent real people, real customers or real awards or certifications.</p>
      </div>
      <div>
        <h2>5. Images</h2>
        <p>Photography is illustrative stock imagery sourced from Pexels and does not depict a real venue.</p>
      </div>
      <div>
        <h2>6. Contact</h2>
        <p>Questions about this demo: <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>.</p>
      </div>
      <div>
        <h2>7. Real-world use</h2>
        <p>If this site is adapted for a real business, these terms must be replaced with terms reviewed by a qualified professional.</p>
      </div>
    </LegalPage>
  );
}
