---
target: yannhamonou.com homepage and inner pages
total_score: 28
p0_count: 0
p1_count: 5
timestamp: 2026-11-24T16-28-18Z
slug: src-pages-index-astro
---
# Critique: https://www.yannhamonou.com/ (Signal Poster, live 24 Nov 2026)

Scope: 10 pages at 1440 and 390 px, live site, Playwright full-page captures. Homepage is the anchor surface.

## Design health: 28/40 (Good)

| # | Heuristic | Score | Key issue |
|---|---|---|---|
| 1 | Visibility of system status | 3 | Form gives sending, success and error states |
| 2 | Match with the real world | 3 | Plain language; GEO is never spelled out on the homepage |
| 3 | User control and freedom | 3 | Cookie banner sits on the mobile call to action |
| 4 | Consistency and standards | 2 | One offer has at least 8 names; phone number in 2 formats |
| 5 | Error prevention | 2 | Native validation only; company unmarked as optional |
| 6 | Recognition over recall | 3 | Clear nav, aria-current present |
| 7 | Flexibility and efficiency | 3 | No mobile call to action once the hero scrolls away |
| 8 | Aesthetic and minimalist design | 3 | Strong system; section treatments repeat |
| 9 | Error recovery | 3 | Error keeps the values and gives the phone number |
| 10 | Help | 3 | FAQ, process, what to expect |

## Anti-patterns verdict
Hero: passes. Granite photo, one orange disc and Archivo at weight do not look generated.
Below the hero: partly. Hairline section, left heading, right list repeats; 01 to 06 on services that are not a sequence; mono body on long pages; small labels above headings on the SEO page.
CLI detector: 2 findings, both set aside. single-font is false (JetBrains Mono is set in CSS); em dashes are house style in identity/voice.md.
Browser detector: gradient-text and theater-slop are false positives from the injected script. oversized-h1 is a misread (kicker and headline share the h1; headline renders at about 77 px). line-length on /services/seo-aberdeen/ is partly real: 4 paragraphs over 75 characters when measured for a mono face.

## Priority issues
- [P1] Mobile: cookie banner covers the hero button completely on first visit (banner 652 to 828 px, button 770 to 826 px at 390x844). Fix: one-line banner with two buttons, or shorten the hero so the button clears it. (adapt)
- [P1] Mobile hero label "Based in Stonehaven / Working across Aberdeen and Scotland" prints over the spire and the sun. Fix: hide below lg or place it above the image. (adapt)
- [P1] Mobile has no call to action in view between the hero and the form, 12,000+ px on a 14,069 px page. Fix: button in the mobile header, plus one link after the proof section. (layout)
- [P1] Proof is the weakest-looking section. Four case studies are text only, though /work/ has photos for all four; one of three verified quotes is used. (layout, bolder)
- [P2] Journal covers: mixed stock graphics with baked-in text, cropped titles, on the homepage and /journal/. (bolder)
- [P2] One offer, many labels: Book a free call, Book a free consultation, Request my free review, Book the free review, Discuss your situation, Free 30-min review, Send. (clarify)
- [P2] Bug: "No posts in this category yet." always shows under the journal list. A p inside a p in src/pages/journal/index.astro:96, so the browser closes the hidden one first. (harden)
- [P1] DESIGN.md and PRODUCT.md describe the old Edge design (near-black, Space Grotesk), so any AI design session is steered wrong. (document)

## Personas
- Jordan (first visit): SEO & GEO unexplained; cannot tell what happens after Send on the homepage form.
- Casey (phone, distracted): banner hides the button; then about 14 screens to the form; 2.4 screens of service rows.
- Sceptical engineering MD: wants named proof fast; first numbers appear after six service rows and a statement band; "In today's competitive landscape" on /services/strategy/ reads as agency copy.

## Minor
- hero-marischal-college.webp: 524 KB, no srcset; about 114 KB at 800 px. It has about 40 px of empty transparent rows at the bottom, so the building floats above the hairline.
- portrait-yann.webp is 400x400 and is displayed at 287 to 367 px, so it is soft on retina screens.
- Focus ring is orange on orange for the phone link in the closing band (invisible).
- prose-signal blockquote uses a 2px orange left border.
- BowtieMaster and Incident Insight logos are far paler than Viewport3.
- Footer bottom row starts left of the footer columns.
- Scroll reveals start at "top 110%", before the section is on screen, so most are never seen.
- /services/strategy/ FAQ heading renders as a hanging "— FAQ".

## Background motion
Scroll-linked or hover only. Nothing loops: WCAG 2.2.2 wants a pause control on motion that starts by itself and runs past 5 seconds.
1. Hero sun sets behind Marischal College. 2. Inner-page half-sun sinks below the hairline. 3. One pale disc crosses the stone band. 4. Eclipse on service rows, replacing the existing slideDiscs() scroll slide (put hover on a wrapper: GSAP writes an inline transform). 5. Closing arrow draws once.
Put scroll transforms on a wrapper around .hero-sun, which already has an entrance animation. Trade: drop the identical split/rise reveal from most data-group sections, so total motion goes down.
Not on: contact form, FAQ, journal posts, case-study text.
Demo: C:\Users\yann_\Documents\YannHamonou\my yannhamonou website\background-motion-demo-2026-11-24.html

## Questions
- If the hero can be a poster, why is proof a table?
- Would a visitor miss the service photos if they were replaced by client work?
