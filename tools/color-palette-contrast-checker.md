---
title: "Color palette contrast checker for brand colors | N&D Co."
description: "Check every pair in your brand color palette against WCAG contrast at once. See which pairs work for body text, large text and buttons, and how to fix the rest."
url: "https://ndcompany.in/tools/color-palette-contrast-checker"
type: "WebPage"
published: "2026-12-01"
modified: "2026-12-01"
image: "https://ndcompany.in/assets/share/color-palette-contrast-checker.png"
---

Free tool

# Color palette contrast checker

Add your brand colors, or pick them from your logo, and see every text and background pair at once: which pass WCAG for body text, large text and buttons, and the nearest shade that passes for each color that does not. It runs in your browser and needs no account.

Updated 1 December 2026

Brand palette colors

Color 1 name

Hex or RGB

Picker

Color 2 name

Hex or RGB

Picker

Color 3 name

Hex or RGB

Picker

Color 4 name

Hex or RGB

Picker

Pick colors from your logo

## Contrast grid

Rows set the text color and columns set the background color. Body text needs 4.5:1, large text and buttons 3:1 (WCAG 2.2, level AA).

**Contrast ratios between every pair in your brand palette**

| Text \ Background | Primary #11121a | Background #ffffff | Accent #6c63ff | Highlight #f2b443 |
| --- | --- | --- | --- | --- |
| Primary #11121a | Same color | 18.66:1 AAA Body text Large text | 4.32:1 Large text | 10.12:1 AAA Body text Large text |
| Background #ffffff | 18.66:1 AAA Body text Large text | Same color | 4.32:1 Large text | 1.84:1 Fails |
| Accent #6c63ff | 4.32:1 Large text | 4.32:1 Large text | Same color | 2.34:1 Fails |
| Highlight #f2b443 | 10.12:1 AAA Body text Large text | 1.84:1 Fails | 2.34:1 Fails | Same color |

### Pairs you can use

Aa Sample Text

The quick brown fox jumps over the lazy dog.

**Primary** on **Background**

#11121a on #ffffff

18.66:1

AAA

Body text

Large text

Aa Sample Text

The quick brown fox jumps over the lazy dog.

**Background** on **Primary**

#ffffff on #11121a

18.66:1

AAA

Body text

Large text

Aa Sample Text

The quick brown fox jumps over the lazy dog.

**Primary** on **Highlight**

#11121a on #f2b443

10.12:1

AAA

Body text

Large text

Aa Sample Text

The quick brown fox jumps over the lazy dog.

**Highlight** on **Primary**

#f2b443 on #11121a

10.12:1

AAA

Body text

Large text

### Fixes for failing shades

#### Background

Against White (#ffffff)

Current

#ffffff

Suggested

#757575

Ratio: 4.61:1

#### Accent

Against White (#ffffff)

Current

#6c63ff

Suggested

#675eff

Ratio: 4.54:1

#### Accent

Against Primary (#11121a)

Current

#6c63ff

Suggested

#7168ff

Ratio: 4.56:1

#### Highlight

Against White (#ffffff)

Current

#f2b443

Suggested

#a06b0b

Ratio: 4.56:1

## How to use it

### Add your colors

Type or paste hex codes, use the color picker, or pick colors from your logo. Nothing is uploaded.

### Read the grid

Each cell shows one color as text on another as background, the contrast ratio and what the pair is good for.

### Fix what fails

For a color that fails, the checker suggests the nearest darker or lighter shade of the same hue that passes.

### Save the results

Copy the pairs that pass or download them as a CSV for your style guide.

## What the contrast numbers mean

The contrast ratio compares how light two colors are, from 1:1 (the same color) to 21:1 (black on white). WCAG 2.2, the W3C's accessibility standard, sets these minimums.

### Body text: 4.5 to 1

Text at normal size needs a ratio of at least 4.5:1 against its background (success criterion 1.4.3, level AA). 7:1 meets the stricter AAA level (success criterion 1.4.6). See [the W3C's explanation of minimum contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).

### Large text: 3 to 1

Large text, at least 18 point (24 pixels) or 14 point bold (about 18.7 pixels), needs 3:1. Many brand colors that fail for body copy still work for headings.

### Buttons, icons and field borders: 3 to 1

The edges of buttons and form fields, icons people need to understand and focus outlines need 3:1 against the colors next to them (success criterion 1.4.11). See [the W3C's explanation of non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).

### The most common failure we found

We tested 385 US small business homepages in November 2026, and text with too little contrast was the most common accessibility failure, on 232 of them (60%). It usually starts as a design choice, such as pale grey body text or thin text over a photo, so the palette is the cheapest place to fix it. See [our accessibility study of 385 small business homepages](https://ndcompany.in/blogs/small-business-website-accessibility-study).

### Keep the brand color, change where it goes

If your main color fails on white, keep it for large headings and for buttons, and use a darker shade of the same hue for links and body text.

## Frequently asked questions

**What is a good contrast ratio for text?**

At least 4.5:1 for normal text and 3:1 for large text, the WCAG 2.2 level AA minimums. Black on white is 21:1.

**Can I check more than two colors at once?**

Yes. Add up to 12 colors and the checker tests every pair both ways, each color as text and as background.

**Can it read the colors from my logo?**

Yes. Choose your logo file and the checker picks up to six main colors from it in your browser. The file is never uploaded.

**Do I need level AAA?**

Usually not. The W3C does not recommend requiring AAA for whole sites, because some content cannot meet it. Level AA is the level most checks test against.

**Does passing contrast make my site accessible?**

No. Contrast is one check among many, and automated checks find only some problems. Also try your site with only a keyboard, zoom it to 200% and read your image descriptions aloud.

**Is the checker free?**

Yes. It runs in your browser, needs no account and sends nothing you enter to us or anyone else.

## More free tools

### [Website cost calculator](https://ndcompany.in/tools/website-cost-calculator)

Answer a few questions about the website or online store you need and see which of our plans it fits, its starting price in your currency and what it includes.

Open the tool

### [RankGuru](https://ndcompany.in/tools/rankguru)

Checks a web page's title, description, headings, links, images and structured data, and compares its words with up to three competitor pages.

Open the tool

### [Invoice generator](https://ndcompany.in/tools/invoice-generator)

Makes an invoice, proforma invoice or quote with GST or other taxes, discounts and a UPI QR code, with a live preview, then prints it or saves it as a PDF.

Open the tool

### [Image to PDF](https://ndcompany.in/tools/image-to-pdf)

Turns JPEG, PNG, WebP and other images into one PDF, in the order you choose, on A4, Letter or image-sized pages. Your images never leave your device.

Open the tool

### [Restaurant schema generator](https://ndcompany.in/tools/restaurant-schema-generator)

Fill in your restaurant's name, address, hours, cuisine and menu link and copy schema markup (JSON-LD) that follows Google's local business guidelines.

Open the tool

### [AI crawler checker](https://ndcompany.in/tools/ai-crawler-checker)

Paste your robots.txt and see which AI crawlers it lets in, from GPTBot and ClaudeBot to the bots behind ChatGPT search and Perplexity, and which rule decides each one.

Open the tool

### [Website benchmark by industry](https://ndcompany.in/tools/website-benchmark)

Pick your industry and country, tick what your homepage shows and see how many websites in the same line of work show it too.

Open the tool

### [Brand style guide maker](https://ndcompany.in/tools/brand-style-guide-generator)

Fill in your logo, colors, fonts and voice and save a one-page brand style guide as a PDF, with a contrast check on every color. Free, no sign-up.

Open the tool

![Sketch logo](https://ndcompany.in/assets/brands/sketch.svg)

![Figma logo](https://ndcompany.in/assets/brands/figma.svg)

![InVision logo](https://ndcompany.in/assets/brands/invision.svg)

### [Brand Identity Design](https://ndcompany.in/services/brand-identity-design)

A logo with its palette, typefaces and supporting graphics, written up in a guidelines document your team can follow.

See the service

[Every free tool, and how they handle your data](https://ndcompany.in/tools)

## Need more than a tool?

Send a few lines about your business and we will reply with questions or a quote.

[Get a quote](https://ndcompany.in/#contact)

## Structured data

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://ndcompany.in/tools/color-palette-contrast-checker#webpage",
      "url": "https://ndcompany.in/tools/color-palette-contrast-checker",
      "name": "Color palette contrast checker for brand colors | N&D Co.",
      "description": "Check every pair in your brand color palette against WCAG contrast at once. See which pairs work for body text, large text and buttons, and how to fix the rest.",
      "isPartOf": {
        "@id": "https://ndcompany.in/#website"
      },
      "publisher": {
        "@id": "https://ndcompany.in/#ndco-organization"
      },
      "breadcrumb": {
        "@id": "https://ndcompany.in/tools/color-palette-contrast-checker#breadcrumb"
      },
      "isAccessibleForFree": true,
      "inLanguage": "en-IN",
      "datePublished": "2026-12-01",
      "dateModified": "2026-12-01",
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://ndcompany.in/assets/share/color-palette-contrast-checker.png",
        "width": 1200,
        "height": 675
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://ndcompany.in/tools/color-palette-contrast-checker#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://ndcompany.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Free tools",
          "item": "https://ndcompany.in/tools"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Color palette contrast checker"
        }
      ]
    }
  ]
}
```
