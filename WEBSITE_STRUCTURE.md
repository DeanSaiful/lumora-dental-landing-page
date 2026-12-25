# Lumora Dental — Website Structure

**Version:** 1.1  
**Status:** Approved for implementation planning  
**Website Type:** Single-page landing website  
**Design Direction:** Fresh & Refined — Natural Elegance  
**Primary Objective:** Generate appointment enquiries and establish patient trust.

---

# 1. Project Overview

## 1.1 Website Purpose

The Lumora Dental website should serve as the clinic's primary digital presence.

It should help prospective patients:

- Discover the clinic.
- Understand available dental treatments.
- Get to know the dental team.
- Learn about the clinic's environment and approach.
- Read patient experiences.
- Find clinic information.
- Contact the clinic and book appointments.

## 1.2 Primary Goals

1. Build trust through professional presentation.
2. Communicate the clinic's services clearly.
3. Create a welcoming first impression.
4. Make appointment enquiries convenient.
5. Improve the clinic's online visibility.
6. Provide an excellent mobile browsing experience.

## 1.3 Target Audience

Primary:
- Individuals looking for dental treatment.
- Families searching for a dental clinic.
- First-time dental patients.
- Patients interested in cosmetic dentistry.
- Existing patients looking for clinic information.

Secondary:
- People comparing nearby dental clinics.
- Visitors discovering the clinic through social media or advertisements.

---

# 2. Website Architecture

The website will use a single-page structure with anchor-based navigation.

## 2.1 Main Navigation

Navigation items:

1. Home
2. About
3. Treatments
4. Our Team
5. Reviews
6. Contact

Primary CTA:
- Book Appointment

Navigation behaviour:
- Sticky navigation.
- Smooth scrolling to sections.
- Active navigation state based on the visible section.
- Responsive mobile navigation.
- Booking CTA remains accessible.

## 2.2 Page Structure

The homepage will contain the following sections in order:

| No. | Section | Purpose |
|---|---|---|
| 01 | Navigation | Website navigation |
| 02 | Hero | First impression and booking |
| 03 | Why Choose Us (absorbs the Trust Bar) | Immediate reassurance after the hero |
| 04 | About | Introduce the clinic |
| 05 | Treatments | Showcase dental services |
| 06 | Our Team | Introduce dental professionals |
| 07 | Patient Reviews | Build social trust |
| 08 | Clinic Gallery | Showcase the physical environment |
| 09 | FAQ | Answer common questions |
| 10 | Contact | Location and appointment enquiries |
| 11 | Footer | Supporting information |

**v1.1 changes (implementation):**
- Trust Bar and Why Choose Us carried the same four points, so they are one section placed directly after the hero, on Warm Sand.
- Eyebrow labels (the small uppercase lines above headings) are not rendered: the design avoids uppercase labels. The headings carry each section.
- The FAQ drops "Where is the clinic?" and "Can I contact you on WhatsApp?": the Contact section answers both.
- Treatment "Learn More" links become "Ask about this", opening WhatsApp with the treatment named, until treatment pages exist.
- Section 03 (Trust Bar) and Section 06 (Why Choose Us) below describe the merged section.

---

# 3. Detailed Section Specifications

## SECTION 01 — Navigation

### Objective

Provide simple navigation and convenient access to appointment booking.

### Layout

Desktop:
- Logo on the left.
- Navigation links in the centre or towards the right.
- Appointment button on the far right.

Mobile:
- Logo on the left.
- Hamburger menu on the right.
- Expandable navigation menu.
- Appointment CTA within the menu.

### Visual Direction

- Background: Porcelain Ivory.
- Text: Deep Olive.
- Border: Subtle Beige.
- Button: Deep Olive with Ivory text.

### Interactions

- Sticky navigation on scroll.
- Smooth anchor scrolling.
- Hover transitions.
- Mobile menu toggle.
- Close mobile menu after selecting a navigation link.

---

## SECTION 02 — Hero

### Objective

Communicate the clinic's value proposition and encourage visitors to explore treatments or book an appointment.

### Layout

Desktop:
- Two-column composition.
- Left: Headline, supporting description and CTA buttons.
- Right: Large clinic or dentist photograph.

Mobile:
- Headline and supporting text first.
- CTA buttons below.
- Photography underneath.

### Content Direction

Eyebrow:
YOUR SMILE, OUR PRIORITY

Headline:
A brighter smile begins with a little care.

Supporting description:

Experience thoughtful dental care in a welcoming environment. Our team is here to make every visit comfortable and help you feel confident about your smile.

Primary CTA:
Book an Appointment

Secondary CTA:
Explore Treatments

### Visual Direction

- Background: Porcelain Ivory.
- Heading: Deep Olive.
- Body text: Soft Charcoal.
- Primary button: Deep Olive.
- Accent: Muted Sage.
- Image: Authentic clinic interior or professional dental photography.

### Image Recommendation

Prioritise the actual Lumora Dental reception interior photograph supplied for this project.

The image should communicate:
- Warmth.
- Cleanliness.
- Comfort.
- Professionalism.

### Interactions

- CTA opens WhatsApp booking.
- Secondary CTA scrolls to Treatments.
- Subtle entrance animation.
- No aggressive or distracting animation.

---

## SECTION 03 — Trust Bar

### Objective

Provide immediate reassurance after the hero section.

### Layout

A horizontal row of three or four trust indicators.

Possible content:
- Professional dental care.
- Patient-centred approach.
- Comfortable clinic environment.
- Modern dental facilities.

Use verified information only if displaying numerical statistics, qualifications or professional credentials.

### Visual Direction

- Background: Warm Sand.
- Text: Deep Olive.
- Minimal icons.
- Subtle dividers.

### Interactions

No complex interactions required.

---

## SECTION 04 — About Lumora Dental

### Objective

Introduce the clinic, its philosophy and the patient experience.

### Layout

Desktop:
- Two-column layout.
- Clinic photograph on one side.
- Editorial text on the other.

Mobile:
- Image followed by text.

### Suggested Content

Eyebrow:
GET TO KNOW US

Heading:
A little more care in every smile.

Description:

At Lumora Dental, we believe that a positive dental experience begins with feeling comfortable and cared for.

Our aim is to provide thoughtful dental services in a welcoming environment where patients can feel confident throughout their dental journey.

Supporting points:
- Welcoming environment.
- Patient-focused approach.
- Professional dental team.

CTA:
Discover Our Clinic

### Visual Direction

- Background: Porcelain Ivory.
- Supporting image: Actual reception or clinic interior.
- Heading: Deep Olive.
- Decorative details: Muted Sage.

### Important

The final clinic introduction must be approved by the clinic. Do not invent its history, mission, experience or credentials.

---

## SECTION 05 — Treatments

### Objective

Help visitors discover the dental treatments available at the clinic.

### Layout

Desktop:
- Responsive three-column card grid.
- Consistent card proportions.
- Clear treatment titles and descriptions.

Tablet:
- Two-column grid.

Mobile:
- Single-column layout or compact two-column layout where readable.

### Content Structure

Eyebrow:
OUR SERVICES

Heading:
Complete care for healthier, happier smiles.

Description:

Explore our dental services and find the care that suits your needs.

### Treatment Categories

Use the clinic's verified service list as the source of truth.

Potential categories to organise services include:

1. General Dentistry
2. Cosmetic Dentistry
3. Orthodontics
4. Teeth Whitening
5. Restorative Dentistry
6. Preventive Dentistry

These are suggested categories, not confirmation that every treatment is offered by Lumora Dental.

### Treatment Card Structure

Each card should contain:
- Treatment image or icon.
- Treatment name.
- Short description.
- Learn More link.

### Visual Direction

- Background: Light Sage or Porcelain Ivory.
- Cards: Pure White.
- Border: Border Beige.
- Heading: Deep Olive.
- Icons: Deep Olive or Muted Sage.

### Interactions

- Subtle hover elevation.
- Image zoom on hover, if applicable.
- Learn More action.

Treatment details may be presented using an expandable section or individual treatment pages in a future version.

---

## SECTION 06 — Why Choose Lumora Dental

### Objective

Explain what makes the clinic a comfortable and trustworthy choice.

### Layout

Editorial heading followed by three or four feature blocks.

### Suggested Features

01 — Patient-Centred Care

Every patient deserves to feel heard, understood and comfortable.

02 — Welcoming Environment

A thoughtfully designed clinic environment that helps patients feel at ease.

03 — Professional Care

A dedicated dental team committed to providing appropriate dental care.

04 — Convenient Appointments

Easy access to appointment enquiries through WhatsApp.

### Visual Direction

- Background: Warm Sand.
- Text: Deep Olive.
- Feature icons: Muted Sage.
- Minimal card styling.

### Important

Only include claims that the clinic can substantiate.

---

## SECTION 07 — Meet Our Dental Team

### Objective

Introduce the people behind the clinic and build patient confidence.

### Layout

Desktop:
- Two or three-column profile grid, depending on the number of dentists.

Mobile:
- Single-column profile cards.

### Content Structure

Eyebrow:
THE PEOPLE BEHIND YOUR SMILE

Heading:
Meet the team who care.

Each profile should contain:

- Professional portrait.
- Dentist's full name.
- Professional designation.
- Qualifications.
- Areas of expertise.

Optional:
- Short professional introduction.
- Professional registration details where appropriate.

### Visual Direction

- Background: Porcelain Ivory.
- Cards: Warm Sand or Pure White.
- Portrait photography: Consistent crop and lighting.
- Typography: DM Serif Display and DM Sans.

### Interactions

- Optional profile expansion.
- Subtle image hover effect.

### Important

Do not invent dentist names, qualifications, professional registrations or experience.

---

## SECTION 08 — Patient Reviews

### Objective

Build trust through genuine patient experiences.

### Layout

- Editorial heading.
- Review cards.
- Optional carousel on mobile.
- Review source attribution.

### Content

Eyebrow:
PATIENT EXPERIENCES

Heading:
Kind words from our patients.

Use genuine reviews collected from approved sources.

Each review card may contain:
- Patient review.
- Reviewer name or approved display name.
- Rating, if verified.
- Review source.

### Visual Direction

- Background: Light Sage.
- Cards: Pure White.
- Text: Soft Charcoal.
- Accent: Champagne Gold.

### Interactions

- Optional review carousel.
- Previous and next controls.
- Touch-friendly mobile swipe.

### Important

Never fabricate patient testimonials or ratings.

---

## SECTION 09 — Clinic Gallery

### Objective

Showcase the actual clinic environment and facilities.

### Layout

Editorial image grid with varying image sizes.

Suggested photographs:

1. Reception area.
2. Waiting area.
3. Treatment room.
4. Dental equipment.
5. Clinic interior details.

### Visual Direction

- Background: Porcelain Ivory.
- Large image compositions.
- Consistent aspect ratios where appropriate.
- Minimal borders and shadows.
- Natural colour grading.

### Interactions

- Image lightbox.
- Previous and next image navigation.
- Close lightbox control.
- Keyboard accessibility.

### Asset Priority

Use actual Lumora Dental photographs.

The supplied reception interior image should be one of the main visual assets.

Do not present generated or stock clinic imagery as photographs of the actual clinic.

---

## SECTION 10 — Frequently Asked Questions

### Objective

Answer common questions and reduce friction before booking.

### Layout

- Editorial heading.
- Accordion list.
- Clear question-and-answer structure.

### Suggested Questions

1. How do I book an appointment?
2. Where is Lumora Dental located?
3. What are the clinic's opening hours?
4. What dental treatments are available?
5. Can I contact the clinic through WhatsApp?
6. What should I bring for my first appointment?
7. How can I enquire about treatment costs?

Answers must be verified by the clinic before publication.

### Visual Direction

- Background: Warm Sand or Porcelain Ivory.
- Accordion borders: Border Beige.
- Question text: Deep Olive.
- Answer text: Soft Charcoal.

### Interactions

- Expand and collapse.
- Smooth transition.
- Keyboard accessible.
- Appropriate ARIA attributes.

---

## SECTION 11 — Contact & Appointment

### Objective

Convert interested visitors into appointment enquiries.

This is the most important conversion section after the hero.

### Layout

Desktop:
- Two-column layout.
- Left: Contact information.
- Right: Google Maps embed or location information.

Mobile:
- Contact details.
- Booking CTA.
- Map below.

### Content

Eyebrow:
LET'S GET IN TOUCH

Heading:
Your next smile starts here.

Supporting text:

Have questions or ready to schedule your visit? Get in touch with our team and we'll be happy to assist.

### Contact Information

Display verified clinic information:

- Clinic address.
- Phone number.
- WhatsApp number.
- Opening hours.
- Google Maps location.
- Social media links.

### Booking CTA

Book an Appointment

WhatsApp integration:

Use a configurable clinic WhatsApp number.

URL structure:

https://wa.me/601XXXXXXXXX?text=Hello%20Lumora%20Dental%2C%20I%20would%20like%20to%20enquire%20about%20an%20appointment.

Replace the placeholder with the verified clinic number.

### Visual Direction

- Background: Deep Olive.
- Heading: Porcelain Ivory.
- Body: Light neutral.
- Button: Porcelain Ivory with Deep Olive text.
- Map: Responsive embed.

### Interactions

- WhatsApp opens in a new tab or application.
- Phone number uses tel: link.
- Map links to Google Maps.
- Social media links open their respective platforms.

---

## SECTION 12 — Footer

### Objective

Provide supporting information and a final navigation point.

### Layout

Desktop:
- Multi-column footer.

Mobile:
- Stacked footer sections.

### Content

Column 1 — Branding
- Lumora Dental logo.
- Short clinic description.

Column 2 — Navigation
- Home.
- About.
- Treatments.
- Our Team.
- Contact.

Column 3 — Contact
- Address.
- Phone.
- WhatsApp.
- Opening hours.

Column 4 — Social
- Instagram.
- Facebook.
- Other verified social channels.

Bottom:
- Copyright notice.
- Privacy policy.
- Terms and conditions, if applicable.

### Visual Direction

- Background: Deep Olive.
- Text: Porcelain Ivory.
- Links: Muted Sage.
- Dividers: Subtle transparent white.

---

# 4. Global Interaction Requirements

## 4.1 Navigation

- Sticky header.
- Smooth scrolling.
- Active section indication.
- Responsive mobile menu.
- Accessible keyboard controls.

## 4.2 WhatsApp Booking

WhatsApp is the primary conversion channel.

Implement a reusable WhatsApp CTA component.

Requirements:
- Configurable phone number.
- Pre-filled enquiry message.
- Consistent button styling.
- Appropriate external link handling.

Optional:
- Floating WhatsApp button on desktop and mobile.
- Avoid overlapping content or other important controls.

## 4.3 FAQ Accordion

- Expand and collapse answers.
- Clear open and closed states.
- Keyboard accessible.
- Smooth transitions.

## 4.4 Image Gallery

- Responsive image grid.
- Lightbox interaction.
- Keyboard navigation.
- Close button.
- Touch-friendly mobile behaviour.

## 4.5 Scroll Behaviour

- Smooth anchor navigation.
- Appropriate scroll offset for sticky header.
- Subtle entrance animations.
- Respect reduced-motion settings.

---

# 5. Content and Asset Requirements

The website must be built with authentic clinic information and photographs wherever possible.

## 5.1 Required Assets

| Asset | Priority |
|---|---|
| Lumora Dental logo | Critical |
| Reception interior photograph | Available |
| Clinic exterior | High |
| Waiting area | High |
| Treatment room | High |
| Dentist portraits | High |
| Dental team photographs | High |
| Treatment photographs | Medium |
| Patient testimonials | High |
| Clinic gallery photographs | High |

## 5.2 Required Information

Before final production, obtain:

- Official clinic address.
- Verified WhatsApp number.
- Phone number.
- Opening hours.
- Complete treatment list.
- Dentist names and qualifications.
- Approved clinic introduction.
- Genuine patient reviews.
- Official social media URLs.
- Google Maps location.

## 5.3 Missing Information Strategy

Do not invent missing information.

Use clearly identified placeholders during development.

Examples:

[CLINIC_ADDRESS]

[WHATSAPP_NUMBER]

[OPENING_HOURS]

[DENTIST_NAME]

[VERIFIED_TREATMENT_LIST]

[GOOGLE_MAPS_URL]

Keep these values centralised so they can be updated without editing multiple components.

---

# 6. SEO Requirements

## 6.1 Basic SEO

Implement:
- Descriptive page title.
- Meta description.
- Canonical URL.
- Open Graph metadata.
- Social sharing image.
- Favicon.
- Semantic HTML.
- Descriptive image alt text.

Suggested title:

Lumora Dental | Thoughtful Dental Care

Suggested description:

Discover Lumora Dental. Explore our dental services, meet our team and contact us to enquire about an appointment.

## 6.2 Local SEO

Prepare appropriate local SEO information:

- Consistent clinic name.
- Verified address.
- Verified contact number.
- Relevant dental service keywords.
- Google Maps integration.
- Dentist and clinic information.

Implement appropriate LocalBusiness or Dentist structured data only after verifying the required details.

Do not invent business ratings or review data in structured markup.

---

# 7. Responsive Requirements

## Mobile

- Prioritise mobile-first implementation.
- Compact navigation.
- Clear CTA buttons.
- Readable typography.
- Optimised image loading.
- No horizontal overflow.
- Touch-friendly controls.
- Properly stacked sections.

## Tablet

- Flexible grid layouts.
- Adjusted typography.
- Appropriate image proportions.
- Balanced spacing.

## Desktop

- Maximum content width of 1280px.
- Generous whitespace.
- Editorial section layouts.
- High-quality photography.
- Clear visual hierarchy.

---

# 8. Technical Implementation Guidance

The implementation should follow the agreed project technology stack.

Stack as built:

- Framework: Next.js (App Router), Node.js runtime.
- Language: TypeScript.
- Styling: plain CSS with the DESIGN_SYSTEM.md tokens as CSS variables (no Tailwind: the design is token-driven and one stylesheet covers it).
- Icons: Lucide (menu, close, arrows); the WhatsApp mark is an inline SVG.
- Animation: CSS only (one scroll reveal, hero entrance, hover states); no Framer Motion.
- Interactions: native `<details>` for the FAQ and native `<dialog>` for the gallery lightbox.
- Deployment: Vercel.

## 8.1 Project Structure (as built)

```text
dental-clinic-landing-page/
├── public/images/            clinic/, team/, gallery/ (the clinic's own photographs)
├── src/
│   ├── app/
│   │   ├── layout.tsx        fonts, metadata (title, description, canonical, Open Graph)
│   │   ├── page.tsx          section order
│   │   ├── tokens.css        design tokens from DESIGN_SYSTEM.md
│   │   ├── base.css          reset and base rules
│   │   ├── globals.css       all component and section styles
│   │   ├── icon.svg          favicon
│   │   └── opengraph-image.tsx  social sharing image
│   ├── components/
│   │   ├── Navbar.tsx        sticky nav, mobile menu, active section (client)
│   │   ├── Gallery.tsx       gallery grid and lightbox (client)
│   │   ├── Reveal.tsx        scroll reveal (client)
│   │   ├── ui.tsx            WhatsAppLink, PhotoSlot, Fact, ExtLink, SectionHead
│   │   └── sections/         Hero, WhyChooseUs, About, Treatments, Team,
│   │                         Testimonials, ClinicGallery, FAQ, Contact, Footer
│   ├── data/clinic.ts        every piece of clinic content and placeholder
│   └── lib/whatsapp.ts       WhatsApp URL builder (+ whatsapp.test.ts)
├── DESIGN_SYSTEM.md · WEBSITE_STRUCTURE.md · IMPLEMENTATION.md
├── README.md
└── package.json
```

Adjust the structure if necessary, but maintain component separation and reusable design patterns.

---

# 9. Performance and Quality Requirements

- Optimise images using modern image formats.
- Use Next.js image optimisation.
- Lazy-load below-the-fold images.
- Avoid unnecessary JavaScript.
- Prevent layout shifts.
- Use semantic HTML.
- Maintain accessibility.
- Test all external links.
- Verify WhatsApp integration.
- Test responsive navigation.
- Test the website on real mobile viewport sizes.

Target Core Web Vitals:
- LCP: 2.5 seconds or less.
- INP: 200ms or less.
- CLS: 0.1 or less.

---

# 10. Implementation Priorities

## Phase 1 — Foundation

- Set up Next.js.
- Configure Tailwind CSS.
- Implement design tokens.
- Configure typography.
- Establish global layout.
- Build reusable UI components.

## Phase 2 — Main Website

Implement sections in this order:

1. Navigation.
2. Hero.
3. Trust Bar.
4. About.
5. Treatments.
6. Why Choose Us.
7. Team.
8. Testimonials.
9. Gallery.
10. FAQ.
11. Contact.
12. Footer.

## Phase 3 — Interactions

- Responsive navigation.
- WhatsApp integration.
- FAQ accordion.
- Gallery lightbox.
- Scroll animations.
- Active navigation states.

## Phase 4 — Finalisation

- Replace placeholders with verified clinic information.
- Add authentic clinic photographs.
- Complete SEO metadata.
- Test mobile responsiveness.
- Test accessibility.
- Optimise performance.
- Deploy to Vercel.

---

# 11. Acceptance Criteria

The website is considered complete when:

- [ ] All 12 sections are implemented.
- [ ] The design follows DESIGN_SYSTEM.md.
- [ ] The website reflects the physical clinic interior.
- [ ] The website works on mobile, tablet and desktop.
- [ ] Navigation functions correctly.
- [ ] WhatsApp booking works.
- [ ] FAQ accordion functions correctly.
- [ ] Gallery lightbox functions correctly.
- [ ] All clinic details are verified.
- [ ] No fabricated testimonials or credentials exist.
- [ ] No broken images or links.
- [ ] Accessibility requirements are addressed.
- [ ] SEO metadata is implemented.
- [ ] Performance is tested.
- [ ] Deployment is successful.

---

# 12. Instructions for Claude Code

Before implementation:

1. Read DESIGN_SYSTEM.md.
2. Read WEBSITE_STRUCTURE.md.
3. Review all available clinic assets.
4. Understand the visual identity and section hierarchy.
5. Identify missing information and assets.
6. Establish reusable components and design tokens.

During implementation:

- Follow the approved design system.
- Do not introduce a different colour palette.
- Do not invent clinic information.
- Do not replace authentic clinic photographs with unrelated stock imagery.
- Maintain a consistent visual language.
- Build mobile and desktop experiences together.
- Prioritise user experience and conversion.

Do not start by creating every section with generic cards.

Build a distinctive editorial layout with deliberate variation between sections.

The website should look professionally designed, not like a generic dental website template.

**Final Objective:**

Create a modern, welcoming and trustworthy digital experience that translates the physical Lumora Dental clinic into an elegant online presence.

**Brand Direction: Fresh & Refined — Natural Elegance.**