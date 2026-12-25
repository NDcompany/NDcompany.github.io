---
title: "Restaurant schema generator: free JSON-LD markup | N&D Co."
description: "Free restaurant schema generator. Enter your address, hours, cuisine and menu link and copy JSON-LD markup that follows Google's local business guidelines."
url: "https://ndcompany.in/tools/restaurant-schema-generator"
type: "WebPage"
published: "2026-12-01"
modified: "2026-12-01"
image: "https://ndcompany.in/assets/share/restaurant-schema-generator.png"
---

Free tool

# Restaurant schema generator

Fill in the form and copy the code. The generator writes schema markup (JSON-LD) for a restaurant, cafe, bar or other local business, following Google's local business guidelines, and tells you which details Google requires and which it recommends. It runs in your browser and needs no account.

Updated 1 December 2026

## How to use it

### Choose the type

Pick restaurant, cafe, bar, bakery or another kind of local business. Google asks for the most specific type that fits.

### Fill in the details

Name and address are required. Add your phone, hours, cuisine, price range and menu link as well.

### Copy the code

Copy the JSON-LD or download it, and paste it into the page it describes, usually your homepage or contact page.

### Test it

Check the page with Google's Rich Results Test, then ask Search Console to crawl it again.

## What restaurant schema markup does

Schema markup is a short block of code that tells search engines the facts about your business in a form they read without guessing: what kind of place it is, where it is, when it opens and what it serves. Google uses it for local business results, and it never promises to show any of it.

### What Google requires

Two things: the business name and its address. Google asks for as much of the address as you can give. See [Google's local business structured data guide](https://developers.google.com/search/docs/appearance/structured-data/local-business).

### What Google recommends

Your phone number with the country and area code, the address of the page for this location, opening hours, a price range under 100 characters (at 100 or more Google shows none), coordinates to at least five decimal places, the cuisine you serve and, for a food place, the full address of your menu.

### Hours past midnight and closed days

Hours that run past midnight are one entry: open Saturday at 18:00, close at 03:00. A day you are closed is written with both times at 00:00. The generator does both for you.

### Keep it the same as the page

Google's rules ask that markup describes what visitors can see on the page. Whenever your hours or menu change, update the markup with them. See [Google's structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies).

### Your Business Profile comes first

Google's advice for showing up in local results starts with a complete, accurate Business Profile. Use the same name, address and phone in your profile, on your site and in this markup. See [Google's tips to improve your local ranking](https://support.google.com/business/answer/7091).

## Frequently asked questions

**What is restaurant schema?**

Code in JSON-LD format that describes a restaurant with the Restaurant type from schema.org: its name, address, hours, cuisine, price range and menu. Search engines read it. Visitors never see it.

**Where do I put the code?**

In the page it describes, inside the head or the body. On WordPress, Wix, Squarespace or Shopify, use the setting or plugin that adds custom code to one page.

**Will schema markup make my restaurant rank higher?**

Google does not describe it as a ranking boost. It helps Google read your details correctly and can make the page eligible for richer results, which Google may or may not show.

**Should I add my menu?**

Yes, if you have a menu page. Google recommends the full address of the menu for food places. A PDF menu works as the link, but a menu written as text on a web page is easier for search engines and screen readers to read.

**Can I use it for a business that is not a restaurant?**

Yes. Choose Other local business for a shop, salon, clinic or service. Google asks for the most specific type that fits, so pick a food type when you serve food or drink.

**Is the generator free?**

Yes. It runs in your browser, needs no account and sends nothing you type to us or anyone else.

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

### [Color palette contrast checker](https://ndcompany.in/tools/color-palette-contrast-checker)

Add your brand colors and see every text and background pair that passes WCAG contrast, with the nearest passing shade for each color that fails.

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

![Google logo](https://ndcompany.in/assets/brands/google.svg)

![Google Analytics logo](https://ndcompany.in/assets/brands/googleAnalytics.svg)

![Semrush logo](https://ndcompany.in/assets/brands/semrush.svg)

### [SEO Services](https://ndcompany.in/services/seo-services)

A technical audit, keyword research, on-page fixes, content and link building, with a report on what changed each month.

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
      "@id": "https://ndcompany.in/tools/restaurant-schema-generator#webpage",
      "url": "https://ndcompany.in/tools/restaurant-schema-generator",
      "name": "Restaurant schema generator: free JSON-LD markup | N&D Co.",
      "description": "Free restaurant schema generator. Enter your address, hours, cuisine and menu link and copy JSON-LD markup that follows Google's local business guidelines.",
      "isPartOf": {
        "@id": "https://ndcompany.in/#website"
      },
      "publisher": {
        "@id": "https://ndcompany.in/#ndco-organization"
      },
      "breadcrumb": {
        "@id": "https://ndcompany.in/tools/restaurant-schema-generator#breadcrumb"
      },
      "isAccessibleForFree": true,
      "inLanguage": "en-IN",
      "datePublished": "2026-12-01",
      "dateModified": "2026-12-01",
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://ndcompany.in/assets/share/restaurant-schema-generator.png",
        "width": 1200,
        "height": 675
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://ndcompany.in/tools/restaurant-schema-generator#breadcrumb",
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
          "name": "Restaurant schema generator"
        }
      ]
    }
  ]
}
```
