# SAFFRON & STONE — Premium Restaurant Website (NEXORA Client Demo #3)

> **A Taste Worth Remembering.**
> A fictional modern Indian fine-dining restaurant, built as a portfolio demo for the NEXORA digital agency.

**Phone (used site-wide, tap-to-call):** [+91 82874 42290](tel:+918287442290)

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run start
```

Stack: Next.js (App Router) · TypeScript · Tailwind CSS v4 · React · lucide-react · `next/image` · `next/font`.
No database is used by the website itself (the template's `/api/health` route and Drizzle config are left untouched).

## Pages

`/` Home · `/about` Our Story · `/menu` Digital Menu · `/menu/[slug]` Dish detail (21 dishes) · `/chefs` · `/gallery` ·
`/reservations` · `/private-dining` · `/events` · `/reviews` · `/contact` · `/faq` · `/privacy` · `/terms` · custom 404 ·
`/sitemap.xml` · `/robots.txt`

## Structure

```
src/
  app/            routes, layout, sitemap, robots, icon, 404
  components/
    layout/       AnnouncementBar, Header (dropdowns + mobile menu), Footer
    sections/     Hero, BrandIntro, SignatureDishes, Experience, ChefSection, GalleryPreview, CTAs, ReviewsSection, FAQPreview
    menu/         MenuBrowser (search / filter / sort), MenuCard, CopyLinkButton
    gallery/      GalleryBrowser + Lightbox (keyboard + swipe)
    forms/        ReservationForm, ContactForm, EnquiryForm, Field, SuccessPanel, useDemoForm
    ui/           Logo, Button, Accordion, Toast, BackToTop, Reveal, Common (PageHero, SectionHeading, PhoneLink, DemoNotice…), Legal
  data/           menu, gallery, content (chefs, reviews, FAQs)
  lib/            site config, metadata helper, validation, utils
public/images/    locally hosted photography (Pexels, illustrative)
```

## Demo-content rules followed

- Fictional brand, chefs, reviews, prices — all labelled as demo/illustrative.
- No invented address, email, opening hours, social accounts, awards or certifications (clearly labelled placeholders instead).
- Forms validate in the browser only; nothing is sent or stored. No fake booking/confirmation number is shown.
- Reservation notice: "Demo Reservation: This form is for demonstration purposes only. No real table has been booked."

## Deploying

Netlify detects Next.js automatically (build command `npm run build`). Set `NEXT_PUBLIC_SITE_URL` to the live URL so the sitemap, robots and Open Graph URLs are correct.

Photography is stock imagery from Pexels, used for illustration only.
