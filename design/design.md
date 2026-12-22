---
version: alpha
name: Christmas Wish Machine
description: A playful, whimsical Christmas brand inspired by bold retro-editorial design, expressive typography, illustrated festive artwork and modern interactive motion.
colors:
  primary: "#B83B36"
  secondary: "#244B38"
  tertiary: "#A9C9D1"
  neutral: "#FAF2E3"
  surface: "#FAF2E3"
  on-surface: "#244B38"
  background: "#FAF2E3"
  text: "#244B38"
  accent: "#D6A64A"

typography:
  headline-display:
    fontFamily: "Bricolage Grotesque"
    fontSize: 144px
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.055em"
  headline-lg:
    fontFamily: "Bricolage Grotesque"
    fontSize: 92px
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.045em"
  headline-md:
    fontFamily: "Bricolage Grotesque"
    fontSize: 64px
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  headline-sm:
    fontFamily: "Bricolage Grotesque"
    fontSize: 44px
    fontWeight: 750
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  expressive:
    fontFamily: "Fraunces"
    fontSize: 42px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  body-lg:
    fontFamily: "Nunito Sans"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.65
  body-md:
    fontFamily: "Nunito Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: "Nunito Sans"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.5
  label:
    fontFamily: "Nunito Sans"
    fontSize: 12px
    fontWeight: 800
    lineHeight: 1.4
    letterSpacing: "0.12em"

rounded:
  none: 0px
  sm: 5px
  md: 10px
  lg: 18px
  xl: 30px
  full: 9999px

spacing:
  xs: 16px
  sm: 24px
  md: 40px
  lg: 72px
  xl: 128px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.neutral}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "16px 30px"
    height: 52px

  button-primary-hover:
    backgroundColor: "#D34C43"
    textColor: "{colors.neutral}"
    rounded: "{rounded.full}"

  button-secondary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.neutral}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "16px 30px"
    height: 52px

  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"

---

# Christmas Wish Machine

## Overview

A playful and magical Christmas wishing website inspired by bold retro-editorial branding, expressive typography and illustrated festive campaigns.

The experience should feel like a contemporary Christmas illustration brand rather than a conventional Christmas website template.

The visual personality is cheerful, imaginative, warm and slightly nostalgic.

## Visual identity

Build the identity around three principles:

1. Bold typography and expressive composition.
2. Playful Christmas illustrations and character-driven artwork.
3. Modern, fluid animation that makes the website feel alive.

Use oversized headlines, asymmetric layouts, organic decorative shapes, illustrated Christmas elements and generous negative space.

## Colours

- **Cranberry Red (#B83B36):** Main energetic colour for CTAs, highlights and important visual moments.
- **Evergreen (#244B38):** Main text, dark backgrounds and grounding colour.
- **Vanilla Cream (#FAF2E3):** Main canvas and visual breathing space.
- **Festive Gold (#D6A64A):** Selective ornamental details, gift accents and highlights.
- **Frost Blue (#A9C9D1):** Winter atmosphere, snow and secondary contrast.

Avoid applying every colour to every section. Each section should have a deliberate colour composition.

## Typography

Bricolage Grotesque is the primary expressive display typeface.

Use very large, heavy headlines with tight letter spacing, intentional line breaks and occasional overlapping decorative elements.

Fraunces provides an expressive secondary voice for selected italic phrases and emotional Christmas messages.

Nunito Sans is used for readable body copy, navigation and interface labels.

Do not make every heading uppercase. Use a deliberate mixture of bold display lettering, expressive italics and clean supporting typography.

## Layout

Use a flexible editorial grid with asymmetric compositions.

Do not make every section follow the same two-column or three-column template.

Allow large illustrations, decorative artwork and typography to overlap naturally.

Alternate between:
- Full-width campaign-style sections.
- Asymmetric text and illustration compositions.
- Playful card collections.
- Large typographic statements.
- Interactive feature showcases.

Keep the content spacious and visually connected.

## Illustration language

Use expressive, charming Christmas artwork rather than random generic holiday icons.

Suitable elements include:
- Santa illustrations.
- Christmas trees and ornaments.
- Gifts and ribbons.
- Snow-covered landscapes.
- Stars and hand-drawn festive details.
- Vintage-inspired stamps and postcard decorations.

Illustrations should feel like they belong to the same visual world, even when different compositions are used.

Preserve the supplied Santa PNG and existing user-provided artwork. Do not replace existing assets unnecessarily.

## Components

Buttons should feel like playful physical objects, with bold labels, pill geometry and responsive movement.

Greeting cards should feel like collectible illustrated artworks. Vary their proportions, visual compositions and artwork instead of presenting identical generic containers.

Use organic decorative shapes and occasional outlined details, but avoid turning every component into a rounded pill.

Navigation should remain compact, clear and visually connected to the brand.

## Motion and interaction

Use GSAP and ScrollTrigger for expressive animation where appropriate.

- Hero headlines enter in staggered lines.
- Illustrations use subtle floating and parallax movement.
- Decorative elements have independent, restrained motion.
- Sections reveal through varied clipping, sliding and overlapping transitions.
- Gallery cards enter with staggered movement and varied rotations.
- Card interactions use tactile lift and subtle tilt.
- Navigation uses smooth indicator movement.
- Gift unwrapping receives its own carefully choreographed animation.
- Page navigation uses short, consistent branded transitions.

Avoid repeating identical fade-up animations across the entire website.

All animations should respect reduced-motion preferences and remain performant on mobile devices.

## Elevation and depth

Keep the overall design relatively flat and graphic, like an illustrated campaign.

Use depth selectively through:
- Layered illustrations.
- Image overlaps.
- Small, soft shadows.
- Parallax.
- Paper and printed-art textures.
- Selective foreground/background separation.

Avoid excessive glassmorphism, heavy drop shadows and unnecessary glowing effects.

## Do's and Don'ts

Do:
- Preserve the bold editorial personality.
- Use distinctive illustrations and expressive typography.
- Create unexpected but balanced compositions.
- Make each section visually recognizable.
- Use animation to reinforce the character of each interaction.
- Make the experience feel cheerful, magical and handcrafted.

Don't:
- Build a generic SaaS landing page.
- Use repetitive bento layouts.
- Use generic red-green gradients.
- Overload the page with Christmas icons.
- Use identical cards everywhere.
- Add motion without purpose.
- Make the design look like a conventional Christmas template.

## Final design objective

The website should feel like a memorable Christmas campaign created by an independent creative studio.

It must balance the strong editorial identity of a modern brand with the imagination, warmth and magic of Christmas.