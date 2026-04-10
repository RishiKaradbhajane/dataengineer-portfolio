# Design Brief

## Direction
Premium tech professional. Refined minimalism with understated sophistication—luxury through restraint. Recruiter-optimized showcase leveraging cool authority palette and geometric precision.

## Tone & Differentiation
Geometric precision + Swiss typography. Deep navy primary signals trust/tech credibility; electric cyan accent provides energetic highlights. Smooth fade-in animations on scroll establish premium feel. Dark mode as primary; high-contrast light mode for accessibility.

## Palette

| Token              | Light OKLCH              | Dark OKLCH            | Usage                               |
| :----------------- | :----------------------- | :-------------------- | :---------------------------------- |
| **Primary**        | 0.35 0.15 258 (Navy)     | 0.75 0.18 258         | Buttons, links, emphasis            |
| **Accent**         | 0.65 0.22 220 (Cyan)     | 0.72 0.25 220         | Active states, highlights, CTAs     |
| **Background**     | 0.98 0 0 (White)         | 0.11 0.01 258         | Page background                     |
| **Card**           | 0.99 0 0 (Off-white)     | 0.14 0.01 258         | Card surfaces, elevated sections    |
| **Foreground**     | 0.15 0.02 258 (Charcoal) | 0.95 0.01 258         | Body text, primary content          |
| **Muted**          | 0.92 0.01 0 (Gray)       | 0.2 0.01 258          | Secondary text, disabled states     |
| **Border**         | 0.88 0.01 0 (Light Gray) | 0.22 0.02 258         | Subtle dividers, input borders      |
| **Destructive**    | 0.55 0.22 25 (Red)       | 0.65 0.19 22          | Error states, danger actions        |

## Typography

| Layer      | Font            | Size/Weight | Usage                                  |
| :--------- | :-------------- | :---------- | :------------------------------------- |
| **Display** | Space Grotesk   | 32–56px     | Hero headline, section titles          |
| **Body**   | Inter           | 14–16px     | Body copy, descriptions, labels        |
| **Mono**   | JetBrains Mono  | 12–14px     | Code snippets, technical references    |

## Structural Zones

| Zone        | Background            | Treatment                               | Purpose                          |
| :---------- | :-------------------- | :-------------------------------------- | :------------------------------- |
| **Header**  | card (navy/charcoal)   | `shadow-subtle`, sticky top, nav items  | Navigation, logo, dark-mode toggle |
| **Hero**    | background            | Full-width statement; accent accent     | Eye-catching headline + CTA      |
| **Sections** | Alternating bg/card   | 16px padding, `shadow-subtle`           | Content blocks w/ rhythm         |
| **Footer**  | card + muted border-t  | Centered, compact spacing               | Links, copyright info            |

## Spacing & Rhythm
Base 16px grid. Sections: 64px top/bottom. Content padding: 16px cards, 32px containers. Gap between cards: 24px. Consistent density across all breakpoints.

## Component Patterns
- **Buttons**: Primary (navy bg, white text), Secondary (transparent border), Accent (cyan bg on hover/active)
- **Cards**: `bg-card shadow-subtle rounded-md`, 12px internal padding, border-top accent stripe (4px) on projects
- **Forms**: Light input backgrounds, accent focus rings, validation via color + subtle icons
- **Links**: Accent color, underline on hover, icon suffix for external links

## Motion & Animations
- **Entrance**: fade-in-up 0.6s on scroll (staggered 100ms delays per card)
- **Interactive**: 0.3s smooth transitions on hover/focus states
- **Feedback**: Subtle accent color change on button press; no bounces

## Dark Mode
Primary theme. Navy-based backgrounds (11% lightness), white text (95% lightness), cyan accent lifted to 0.72L for visibility. Light mode as secondary for accessibility.

## Constraints
No gradients. No shadows beyond subtle/elevated palette. No rounded corners > 8px. Max 3–5 colors per screen. Geometric precision over organic shapes.

## Signature Detail
Minimal accent stripe (4px) on project cards using cyan accent color—signals premium craftsmanship without decoration.

## Responsive Design
Mobile-first. Hero font scales 28px→56px. Section padding 12px→32px. Grid: 1 col mobile, 2–3 cols tablet/desktop. All sections reflow seamlessly.
