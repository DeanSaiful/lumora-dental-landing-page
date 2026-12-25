# Lumora Dental — Design System

**Version:** 1.0  
**Status:** Approved  
**Design Direction:** Fresh & Refined — Natural Elegance

---

## 1. Brand Foundation

### 1.1 Brand Identity

Lumora Dental is a modern dental clinic that combines professional dental care with a warm, welcoming environment.

The website should communicate:

- Trust and professionalism.
- Comfort and approachability.
- Modern dental care.
- Natural elegance.
- Patient-centred experiences.

### 1.2 Design Philosophy

**Natural Elegance**

The digital experience should reflect the clinic's physical interior.

The existing interior features:
- Warm beige walls.
- Natural wood flooring.
- White reception counter.
- Champagne-gold illuminated branding.
- Indoor greenery.
- Warm ambient lighting.

Translate these elements into a digital identity through warm neutral backgrounds, muted green accents, deep olive typography and subtle gold details.

Avoid conventional corporate dental website aesthetics.

### 1.3 Design Principles

1. Warm over clinical: Create a welcoming experience rather than a cold medical atmosphere.
2. Minimal over decorative: Use whitespace and typography instead of unnecessary visual elements.
3. Photography over illustration: Prioritise authentic clinic, dentist and patient photography.
4. Clear over complicated: Make treatments and appointment booking easy to understand.
5. Consistency over experimentation: Maintain consistent colours, spacing, components and interactions.

---

## 2. Colour System

### 2.1 Primary Palette

| Token | Hex | Usage |
|---|---|---|
| Porcelain Ivory | #F8F6F1 | Primary background |
| Warm Sand | #E7DDD0 | Secondary sections |
| Muted Sage | #A8B8A2 | Accent and decorative elements |
| Deep Olive | #35483B | Primary brand and interface colour |
| Champagne Gold | #C5A46D | Small premium accents |
| Soft Charcoal | #30352F | Body text |

### 2.2 Extended Colours

| Token | Hex | Usage |
|---|---|---|
| Pure White | #FFFFFF | Cards and contrast surfaces |
| Light Sage | #E8EEE5 | Subtle backgrounds |
| Dark Olive | #27372D | Hover states and dark sections |
| Warm Grey | #8C877E | Secondary text (implemented as #6B675F: #8C877E fails WCAG AA for small text on ivory) |
| Border Beige | #E5DED3 | Borders and dividers |
| Success | #477A59 | Success feedback |
| Error | #B64B45 | Error feedback |

### 2.3 CSS Variables

```css
:root {
  /* Brand */
  --color-ivory: #F8F6F1;
  --color-sand: #E7DDD0;
  --color-sage: #A8B8A2;
  --color-olive: #35483B;
  --color-gold: #C5A46D;
  --color-charcoal: #30352F;

  /* Extended */
  --color-white: #FFFFFF;
  --color-light-sage: #E8EEE5;
  --color-dark-olive: #27372D;
  --color-warm-grey: #8C877E;
  --color-border: #E5DED3;

  /* Semantic */
  --color-background: var(--color-ivory);
  --color-surface: var(--color-white);
  --color-primary: var(--color-olive);
  --color-secondary: var(--color-sand);
  --color-accent: var(--color-gold);
  --color-text: var(--color-charcoal);
  --color-text-muted: var(--color-warm-grey);

  --color-success: #477A59;
  --color-error: #B64B45;
}
```

### 2.4 Colour Distribution

Follow the 60–30–10 principle.

- 60%: Porcelain Ivory and other light neutral surfaces.
- 30%: Deep Olive, Warm Sand and supporting section colours.
- 10%: Champagne Gold and Muted Sage accents.

This is a visual guideline, not a strict mathematical requirement.

**Important:**
- Deep Olive is the primary digital interface colour.
- Champagne Gold should remain a restrained accent.
- Do not use gold for large text blocks.
- Do not use Muted Sage for small text on light backgrounds where contrast is insufficient.
- Maintain accessible text contrast.

---

## 3. Typography System

### 3.1 Font Families

**Display Font: DM Serif Display**

Usage:
- Hero headlines.
- Section headings.
- Editorial statements.
- Highlighted brand messages.

**Body Font: DM Sans**

Usage:
- Paragraphs.
- Navigation.
- Buttons.
- Forms.
- Labels.
- Descriptions.

### 3.2 Font Import

```css
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display&display=swap');
```

### 3.3 Typography Scale

| Element | Desktop | Mobile |
|---|---:|---:|
| Hero heading | 64px | 40px |
| H1 | 56px | 38px |
| H2 | 42px | 32px |
| H3 | 30px | 26px |
| H4 | 22px | 20px |
| Body large | 18px | 17px |
| Body | 16px | 15px |
| Small | 14px | 13px |
| Caption | 12px | 12px |

### 3.4 Typography Rules

- Display headings: DM Serif Display, regular weight.
- Body text: DM Sans, regular weight.
- Buttons: DM Sans, semibold.
- Navigation: DM Sans, medium.
- Use line-height between 1.5 and 1.7 for body text.
- Use line-height between 1.05 and 1.2 for large headings.
- Avoid excessive uppercase text.
- Keep paragraphs relatively short for readability.

---

## 4. Layout and Spacing

### 4.1 Container

```css
:root {
  --container-max: 1280px;
  --container-padding: 24px;
  --section-spacing: 112px;
}
```

Recommended container widths:

- Desktop: 1280px maximum.
- Tablet: 100% with 32px horizontal padding.
- Mobile: 100% with 20px horizontal padding.

### 4.2 Spacing Scale

Use a consistent spacing system based on 4px increments.

| Token | Value |
|---|---:|
| space-1 | 4px |
| space-2 | 8px |
| space-3 | 12px |
| space-4 | 16px |
| space-5 | 20px |
| space-6 | 24px |
| space-8 | 32px |
| space-10 | 40px |
| space-12 | 48px |
| space-16 | 64px |
| space-20 | 80px |
| space-24 | 96px |
| space-28 | 112px |

### 4.3 Section Spacing

Desktop:
- Standard section padding: 112px vertical.
- Compact section padding: 80px vertical.

Mobile:
- Standard section padding: 72px vertical.
- Compact section padding: 48px vertical.

Do not force every section to have identical spacing. Use visual hierarchy to determine section density.

---

## 5. Component Design

### 5.1 Navigation

Design:
- Sticky navigation.
- Porcelain Ivory background.
- Deep Olive logo and navigation text.
- Minimal layout.
- Subtle bottom border.
- Primary booking CTA.

Desktop:
- Logo aligned left.
- Navigation links centred or aligned right.
- Booking button on the right.

Mobile:
- Logo on the left.
- Hamburger menu on the right.
- Full-screen or dropdown navigation.
- Clearly visible appointment CTA.

### 5.2 Buttons

Primary Button:
- Background: Deep Olive.
- Text: Porcelain Ivory.
- Border radius: 999px.
- Padding: 14px 24px.
- Font: DM Sans, semibold.

Hover:
- Background: Dark Olive.
- Slight upward movement.
- Transition: 200ms ease.

Secondary Button:
- Transparent background.
- Deep Olive border.
- Deep Olive text.

Text Button:
- No background.
- Deep Olive text.
- Optional directional arrow.

WhatsApp CTA:
- Use a recognisable WhatsApp icon.
- Keep the brand button visually consistent.
- Use a real clinic contact number.

### 5.3 Cards

General card styling:
- Background: Pure White or Light Sage.
- Border: 1px solid Border Beige.
- Border radius: 16px.
- Padding: 24px.
- Avoid excessive shadows.

Service cards:
- Minimal treatment icon or photograph.
- Treatment name.
- Short description.
- Learn more link.

Dentist cards:
- Authentic portrait photography.
- Dentist name.
- Professional designation.
- Qualifications and expertise.
- Optional profile link.

### 5.4 Image Treatment

Photography is an important part of the brand.

Prioritise:
- Actual clinic interior.
- Actual reception area.
- Dental professionals.
- Treatment rooms.
- Patient experiences with consent.
- Authentic clinic environment.

Image treatment:
- Natural lighting.
- Warm colour temperature.
- Balanced exposure.
- Minimal filters.
- Consistent image aspect ratios.

Avoid:
- Overly saturated stock photography.
- Cartoon tooth illustrations.
- Artificial-looking AI dental photographs presented as real clinic photography.
- Inconsistent image treatments.

---

## 6. Website Section Styling

### 6.1 Hero

Background: Porcelain Ivory.

Layout:
- Two-column desktop layout.
- Text on one side.
- Large clinic or patient photography on the other.
- Stacked layout on mobile.

Content:
- Short eyebrow label.
- Main headline.
- Supporting description.
- Primary appointment CTA.
- Secondary treatments CTA.

Suggested headline:

"A brighter smile begins with a little care."

### 6.2 Trust Indicators

Background: Warm Sand or Light Sage.

Display verified information only:
- Patient reviews.
- Google rating.
- Dentist credentials.
- Years of experience.
- Relevant professional accreditations.

Do not invent statistics or credentials.

### 6.3 About Section

Background: Porcelain Ivory.

Use:
- Authentic clinic photographs.
- Editorial heading.
- Short clinic introduction.
- Supporting paragraphs.
- Optional learn-more CTA.

### 6.4 Treatments

Background: Light Sage or Porcelain Ivory.

Use a clear treatment grid.

Each treatment should contain:
- Name.
- Short explanation.
- Supporting icon or image.
- Learn more link.

Keep the content easy to scan.

### 6.5 Dental Team

Background: Warm Sand.

Use consistent portrait photography and structured dentist information.

### 6.6 Testimonials

Background: Light Sage.

Use:
- Real patient reviews.
- Appropriate attribution.
- Minimal quotation styling.

Do not fabricate testimonials.

### 6.7 Clinic Gallery

Background: Porcelain Ivory.

Use an editorial image grid with varying image proportions.

Prioritise real photographs of the clinic.

### 6.8 FAQ

Background: Warm Sand or Porcelain Ivory.

Use accordion interactions.

Keep questions short and answers informative.

### 6.9 Contact

Background: Deep Olive.

Use:
- Ivory typography.
- Clinic address.
- Opening hours.
- Phone number.
- WhatsApp booking.
- Google Maps.

### 6.10 Footer

Background: Deep Olive.

Use:
- Logo.
- Clinic information.
- Navigation links.
- Social media.
- Contact details.
- Copyright and relevant policies.

---

## 7. Border Radius and Shadows

### 7.1 Border Radius

```css
:root {
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 24px;
  --radius-2xl: 32px;
  --radius-full: 999px;
}
```

Use rounded elements selectively.

Avoid making every component excessively rounded.

### 7.2 Shadows

```css
:root {
  --shadow-sm: 0 2px 8px rgba(48, 53, 47, 0.04);

  --shadow-md: 0 8px 24px rgba(48, 53, 47, 0.07);

  --shadow-lg: 0 16px 40px rgba(48, 53, 47, 0.10);
}
```

Prefer subtle shadows and clear borders.

---

## 8. Motion and Interactions

Animation should feel smooth, subtle and purposeful.

### 8.1 Animation Principles

- No excessive movement.
- Avoid distracting looping animations.
- Use transitions to communicate interaction.
- Respect reduced-motion preferences.

### 8.2 Recommended Animations

| Element | Animation |
|---|---|
| Hero | Subtle fade and upward entrance |
| Navigation | Background transition on scroll |
| Cards | Slight upward movement on hover |
| Images | Gentle reveal on scroll |
| Buttons | Colour transition and subtle movement |
| FAQ | Smooth expand and collapse |
| Section content | Subtle fade-in |

### 8.3 Motion Tokens

```css
:root {
  --duration-fast: 150ms;
  --duration-normal: 250ms;
  --duration-slow: 450ms;

  --ease-standard: cubic-bezier(0.2, 0, 0, 1);
}
```

### 8.4 Accessibility

Implement:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 9. Responsive Design

### Breakpoints

| Device | Width |
|---|---:|
| Mobile | 360px–767px |
| Tablet | 768px–1023px |
| Desktop | 1024px–1439px |
| Large desktop | 1440px+ |

### Responsive Requirements

Mobile:
- Single-column content layouts where appropriate.
- Readable typography.
- Full-width primary CTA where useful.
- Optimised image sizes.
- Touch-friendly controls.
- No horizontal overflow.
- Compact navigation.

Tablet:
- Flexible two-column layouts.
- Adjusted section spacing.
- Responsive service grids.

Desktop:
- Generous whitespace.
- Strong editorial layouts.
- Large imagery.
- Maximum container width of 1280px.

---

## 10. Accessibility and Usability

Follow WCAG 2.2 AA as the accessibility target.

Requirements:
- Sufficient colour contrast.
- Semantic HTML.
- Proper heading hierarchy.
- Keyboard-accessible navigation.
- Visible focus states.
- Descriptive image alt text.
- Accessible form labels.
- Touch-friendly interactive elements.
- Appropriate error and success messages.

Do not rely on colour alone to communicate important information.

---

## 11. Brand Consistency Rules

### Always Do

- Use warm neutral backgrounds.
- Use Deep Olive for primary interface elements.
- Maintain consistent typography.
- Use authentic clinic photography.
- Preserve whitespace.
- Use gold sparingly.
- Keep booking actions easy to find.
- Prioritise mobile usability.

### Never Do

- Introduce bright electric blue as a dominant colour.
- Use excessive gradients.
- Use too many different font families.
- Use heavy shadows everywhere.
- Use cartoon dental illustrations as the main visual identity.
- Invent clinic statistics, reviews or dentist qualifications.
- Use generic medical dashboard aesthetics.
- Overuse animations.

---

## 12. Implementation Guidance for Claude Code

Treat this document as the single source of truth for the website's visual identity.

### Implementation Priorities

1. Establish CSS variables and design tokens first.
2. Configure DM Serif Display and DM Sans.
3. Build reusable buttons, cards and navigation components.
4. Implement consistent section spacing.
5. Develop desktop and mobile layouts together.
6. Use the actual Lumora Dental interior photograph as a visual reference.
7. Use real clinic assets whenever available.
8. Maintain consistent colours throughout every section.
9. Implement accessible interactions.
10. Test the complete website at mobile, tablet and desktop sizes.

### Technical Expectations

- Use reusable components.
- Avoid duplicated styling.
- Keep design tokens centralised.
- Use semantic HTML.
- Optimise images.
- Maintain accessible contrast.
- Avoid unnecessary dependencies.

### Final Design Objective

The finished website should feel like an extension of the physical Lumora Dental clinic.

A patient should experience the same warmth, comfort, natural elegance and professionalism online that they would experience when entering the clinic.

**Design identity: Fresh & Refined — Natural Elegance.**