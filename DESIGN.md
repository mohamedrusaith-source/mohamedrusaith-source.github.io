---
name: "rusaith.me — Cloud & VPS Security Readiness Sprint"
description: "Cool mineral slate-paper editorial engineering authority for independent cloud and VPS security audits."
colors:
  primary: "#16487a"
  primary-deep: "#0f3459"
  primary-tint: "#dce7f3"
  ground: "#f2f5f8"
  surface: "#e7ecf2"
  surface-elevated: "#f8fafc"
  ink: "#131b26"
  ink-muted: "#3f4b5c"
  ink-subtle: "#526072"
  border: "#cbd4df"
  border-strong: "#94a3b8"
  signal-ok: "#165b41"
  signal-ok-tint: "#dff0e8"
  signal-warn: "#8f3812"
  signal-warn-tint: "#f7e7df"
  code-surface: "#151d28"
  code-ink: "#e8eef5"
  code-accent: "#7eb8f7"
  code-ok: "#7ee0b4"
typography:
  display:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "3.25rem"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.028em"
  headline:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "2.125rem"
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: "-0.02em"
  headline-mobile:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.62
    letterSpacing: "0em"
  body-compact:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  label:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.01em"
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
rounded:
  none: "0px"
  sm: "4px"
  md: "6px"
  lg: "8px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "40px"
  xl: "64px"
  2xl: "96px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface-elevated}"
    rounded: "{rounded.sm}"
    padding: "13px 22px"
  button-primary-hover:
    backgroundColor: "{colors.primary-deep}"
  button-secondary:
    backgroundColor: "{colors.surface-elevated}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "13px 22px"
---

# Design System: rusaith.me

## Overview

**Creative North Star: "The Technical Audit Dossier"**

The visual system is built around the clarity and rigor of an engineering security dossier printed on cool mineral slate paper. Rather than dark-mode hacker aesthetics or generic SaaS templates, the surface relies on high-contrast ink typography, disciplined tabular layout, crisp 1px structural rules, and asymmetric editorial proportions that signal independent engineering competence from the first viewport.

Every design choice serves comprehension under technical scrutiny: CTOs, founders, and platform engineers must verify how the Zero-Persistence Read-Only Execution model works, inspect fixed pricing and deliverables, and check verifiable credentials within seconds.

**Key Characteristics:**
- Cool mineral slate paper (`#f2f5f8`) paired with deep ink (`#131b26`) and Blueprint Cobalt (`#16487a`) rather than dark terminal themes or warm cream defaults.
- Asymmetric 12-column editorial grid with explicit execution boundary tables and live code/output workflow steps.
- Self-hosted Scandinavian editorial sans (`Schibsted Grotesk`), utility body sans (`Public Sans`), and `JetBrains Mono` reserved strictly for CLI commands, Terraform HCL, and verification IDs.
- Flat structural layering separated by 1px hairline rules and tonal shifts (`#e7ecf2` and `#f8fafc`), never heavy drop shadows or nested cards.

## Colors

The palette uses a restrained, high-contrast mineral slate ground with one primary Blueprint Cobalt accent and two restrained semantic verification tones (Forest for read-only/verified states, Copper for internet exposure/blast-radius highlights).

### Primary
- **Blueprint Cobalt** (`#16487a`): Primary CTA buttons, active workflow step indicators, inline focus rings, and interactive links.
- **Deep Cobalt** (`#0f3459`): Hover and active states on primary buttons and links.
- **Soft Cobalt Wash** (`#dce7f3`): Active workflow tab backgrounds and subtle emphasis chips paired with `#16487a` or `#131b26` ink.

### Secondary
- **Verified Forest** (`#165b41`) / **Verified Wash** (`#dff0e8`): Read-only execution tags and "never requested" safety boundary markers.
- **Exposure Copper** (`#8f3812`) / **Exposure Wash** (`#f7e7df`): Blast-radius and exposed-socket indicator tags inside technical specimens.

### Neutral
- **Mineral Slate Paper** (`#f2f5f8`): Primary page ground across the document.
- **Cool Slate Band** (`#e7ecf2`): Alternating section bands and quiet structural containers.
- **Elevated Paper Sheet** (`#f8fafc`): Interactive workflow panel, boundary ledger, and pricing tier surfaces.
- **Deep Ink Slate** (`#131b26`): Headings, primary body prose, and primary table values.
- **Muted Slate Ink** (`#3f4b5c`): Supporting paragraphs, descriptions, and secondary table cells.
- **Caption Slate Ink** (`#526072`): Metadata timestamps, credential IDs, and footer legal line.
- **Hairline Slate Rule** (`#cbd4df`) / **Strong Rule** (`#94a3b8`): 1px structural dividers, table rules, and component outlines.
- **Terminal Slate** (`#151d28`) / **Terminal Ink** (`#e8eef5`): Reserved strictly for `<pre><code>` blocks showing Prowler v5, Linux socket commands, and `DRY_RUN=true` Terraform/Bash snippets.

### Named Rules
**The Paper-Not-Neon Rule.** Dark backgrounds (`#151d28`) are permitted exclusively inside `<pre><code>` blocks for literal terminal commands and HCL output. Page sections remain on mineral slate paper.
**The No-Pure-Extremes Rule.** Never use `#000000` or `#ffffff` anywhere in the stylesheet.

## Typography

**Display Font:** Schibsted Grotesk (self-hosted WOFF2, weights 500, 600, 700)
**Body Font:** Public Sans (self-hosted WOFF2, weights 400, 500, 600)
**Mono Font:** JetBrains Mono (self-hosted WOFF2, weights 400, 500)

**Character:** Schibsted Grotesk brings tight Scandinavian newsroom authority to technical headlines without feeling decorative; Public Sans maintains high legibility across dense audit specifications and pricing matrices; JetBrains Mono appears only where literal shell syntax, ARNs, or certification IDs are shown.

### Hierarchy
- **Display** (700, `clamp(2.25rem, 4.2vw, 3.25rem)`, line-height `1.08`, tracking `-0.028em`): Primary page `<h1>` only.
- **Headline** (700, `clamp(1.625rem, 2.6vw, 2.125rem)`, line-height `1.18`, tracking `-0.02em`): Section `<h2>` headings.
- **Title** (600, `1.25rem`, line-height `1.3`, tracking `-0.01em`): Deliverable titles, tier names, and panel titles (`<h3>`).
- **Body** (400, `1.0625rem` desktop / `1rem` mobile, line-height `1.62`, max-width `66ch`): Prose descriptions and explanatory copy.
- **Label** (600, `0.875rem`, line-height `1.4`, tracking `0.01em`): Buttons, navigation links, table headers, and inline metadata tags.
- **Mono** (400, `0.875rem`, line-height `1.55`): Shell commands, Terraform HCL snippets, and certification IDs.

### Named Rules
**The Direct Heading Rule.** Headings never carry tiny uppercase eyebrows or kickers above them. The heading carries its own weight.
**The Honest Mono Rule.** Monospace is used solely for literal code, commands, network sockets, and IDs, never as decorative labeling on prose headings.

## Layout

Content lives in a centered `1180px` max-width editorial container with `clamp(16px, 4vw, 40px)` inline padding. Sections alternate cleanly between Mineral Slate Paper (`#f2f5f8`) and Cool Slate Band (`#e7ecf2`) separated by `1px solid #cbd4df` rules, using generous vertical section spacing (`64px` mobile, `88px`–`96px` desktop) while keeping related heading-to-content pairs tight (`12px`–`16px`).

The first viewport uses an asymmetric 12-column split (7 columns thesis and actions, 5 columns Execution Boundary ledger) balanced in height so neither column overflows past the fold. Below 900px, columns stack cleanly in reading order with full-width interactive panels and horizontal scroll guards on wide comparison tables.

## Elevation & Depth

Surfaces are flat by default and communicate hierarchy through tonal shifts (`#f2f5f8` -> `#e7ecf2` -> `#f8fafc`) and crisp `1px solid #cbd4df` borders rather than heavy drop shadows. Subtle neutral shadows are reserved solely for sticky header separation on scroll or focused interactive states.

### Named Rules
**The Flat-Ledger Rule.** Borders and surface tone separate regions; never stack shadow-heavy cards inside other cards.

## Shapes

Sharp engineering geometry with tight `4px` (`sm`) radius on buttons and inline tags, `6px` (`md`) radius on code blocks and step selectors, and `8px` (`lg`) radius on primary panels and pricing tiers. Full 1px borders enclose interactive containers; one-sided accent bars on rounded boxes are banned.

## Components

### Buttons
- **Shape:** `4px` radius (`rounded.sm`), `min-height: 44px` for touch accessibility.
- **Primary:** `#16487a` background, `#f8fafc` text, `13px 22px` padding, `600` weight.
- **Hover / Focus:** `#0f3459` background; `2px solid #16487a` focus ring with `2px` offset.
- **Secondary:** `#f8fafc` background, `#131b26` text, `1px solid #94a3b8` border, shifts to `#e7ecf2` on hover.

### Navigation
- Single-row sticky bar (`64px`–`72px` height) with `1px solid #cbd4df` bottom rule, brand wordmark + custom 20px SVG mark on left, 4 anchor links and 1 primary action button on right. Collapses to an accessible disclosure menu below `860px`.

### Interactive Workflow Panel
- Asymmetric 4-col step selector list paired with an 8-col live execution view (`#f8fafc` shell containing step summary + `#151d28` code specimen). Active step uses `#dce7f3` fill and `#16487a` full `1.5px` outline.

### Pricing Tiers & Matrix
- Three equal-height top-aligned columns (`#f8fafc` background, `1px solid #cbd4df` border, `8px` radius; Standard tier highlighted with `2px solid #16487a` full border), followed by a crisp full-width `<table>` with `tabular-nums` alignment.

## Do's and Don'ts

### Do:
- **Do** keep all body copy at `16px`–`17px` (`line-height: 1.62`) and functional UI labels at `>= 13px`.
- **Do** theme browser chrome (`::selection`, `:focus-visible`, `text-underline-offset`, `tabular-nums`) from the Blueprint Cobalt & Slate palette.
- **Do** preserve strict factual accuracy with zero invented logos, testimonials, or unverified metrics.

### Don't:
- **Don't** place kickers or eyebrows above headings.
- **Don't** use one-sided `border-left` accent tabs on rounded boxes, nested cards, gradient text, or purple/cyan dark-mode glows.
- **Don't** use pure `#000000` or `#ffffff` or warm cream (`#faf7f2`) backgrounds.
