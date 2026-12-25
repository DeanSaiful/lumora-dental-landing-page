# Lumora Dental — Implementation Plan

**Version:** 1.0  
**Status:** Ready for development  
**Project:** Lumora Dental Website Redesign  
**Design Direction:** Fresh & Refined — Natural Elegance

---

# 1. Project Overview

## 1.1 Objective

Develop a modern, responsive and conversion-focused website for Lumora Dental.

The implementation must follow the approved design direction and website architecture.

The website should reflect the physical clinic's interior through:
- Warm neutral colours.
- Deep olive interface elements.
- Muted sage accents.
- Subtle champagne-gold details.
- Authentic clinic photography.
- Editorial typography.
- Generous whitespace.

## 1.2 Development Philosophy

Development will follow a milestone-based approach.

Claude Code must:
1. Understand the project documentation.
2. Establish the technical foundation.
3. Build reusable components.
4. Implement sections progressively.
5. Test functionality after each milestone.
6. Review visual consistency.
7. Optimise and prepare the website for deployment.

Do not implement the entire website in one large operation.

## 1.3 Source of Truth

The following documents define the project requirements.

| Document | Responsibility |
|---|---|
| DESIGN_SYSTEM.md | Visual identity and design rules |
| WEBSITE_STRUCTURE.md | Website sections and functionality |
| IMPLEMENTATION.md | Development workflow and milestones |

If implementation decisions conflict with the design system, follow DESIGN_SYSTEM.md unless an explicit design revision is approved.

---

# 2. Technical Stack

Use the following technology stack.

| Category | Technology |
|---|---|
| Framework | Next.js |
| Language | TypeScript |
| Styling | Plain CSS with design tokens (CSS variables) |
| Icons | Lucide |
| Animation | CSS transitions (respects reduced motion) |
| Typography | DM Sans + DM Serif Display |
| Image optimisation | Next.js Image |
| Deployment | Vercel |
| Version control | Git + GitHub |

## 2.1 Technical Requirements

- Use the Next.js App Router.
- Use TypeScript for application code.
- Use reusable React components.
- Use the CSS tokens in `src/app/tokens.css` for every colour and font.
- Keep design tokens centralised.
- Use semantic HTML.
- Avoid unnecessary dependencies.
- Prefer Server Components by default.
- Use Client Components only when interactivity requires them.

## 2.2 Project Setup

Initialise the project using the appropriate Next.js setup.

Recommended configuration:
- TypeScript enabled.
- App Router enabled.
- Source code organised inside `src/`.
- Import aliases configured.

Before installing additional dependencies, check whether equivalent functionality already exists.

---

