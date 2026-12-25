---
title: "AI crawler checker: test robots.txt for AI bots | N&D Co."
description: "Paste your robots.txt and see which AI crawlers it blocks: GPTBot, ClaudeBot, Google-Extended, ChatGPT search, Perplexity and more, with the rule behind each."
url: "https://ndcompany.in/tools/ai-crawler-checker"
type: "WebPage"
published: "2026-12-01"
modified: "2026-12-01"
image: "https://ndcompany.in/assets/share/ai-crawler-checker.png"
---

Free tool

# AI crawler checker for robots.txt

Paste your robots.txt and see, crawler by crawler, which AI bots it lets read your site: the ones that collect pages to train AI models, the ones behind AI search answers, and Google and Bing for comparison. It shows the rule behind each answer and spots files written by Cloudflare and website builders. It runs in your browser and needs no account.

Updated 1 December 2026

Paste your robots.txt

Open yourdomain.com/robots.txt in a new tab, select everything, copy it and paste it here.

Path to test (optional)

The results appear here as soon as you paste a file.

## How to use it

### Open your robots.txt

Go to yourdomain.com/robots.txt in a new tab. Every site that has one shows it at that address.

### Paste it in

Copy the whole file and paste it into the box. Nothing is sent anywhere.

### Read the result

See which crawlers can read the page, which rule decided it and what each crawler is used for.

### Decide what to change

Keep the search crawlers you want answers from, and block the training crawlers you do not want, if any.

## Training crawlers and search crawlers are not the same

Most AI companies now run separate crawlers for separate jobs, and robots.txt treats each one on its own. Blocking the wrong one can take you out of AI search answers while doing nothing about training.

### Training crawlers

GPTBot, ClaudeBot and meta-externalagent collect pages to help train AI models. Google-Extended and Applebot-Extended are not crawlers at all: they are robots.txt names that Google and Apple read to decide whether pages their normal crawlers fetched may be used for AI training. Blocking them does not remove a site from Google Search, AI Overviews or Apple search results. See [Google's list of its crawlers](https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers).

### AI search crawlers

OAI-SearchBot decides whether a site can appear in ChatGPT search answers: OpenAI says a site that blocks it will not be shown there, though it can still appear as a plain link. PerplexityBot finds and links sites for Perplexity's search results, and Anthropic says Claude-SearchBot crawls to improve the search results Claude gives. See [OpenAI's page on its crawlers](https://developers.openai.com/api/docs/bots).

### Fetches a person asks for

ChatGPT-User, Claude-User and Perplexity-User fetch a page when someone asks about it. OpenAI says robots.txt may not apply to ChatGPT-User and Perplexity says Perplexity-User generally ignores it, while Anthropic says its bots, Claude-User included, follow robots.txt. See [Anthropic's page on its crawlers](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler).

### Files you did not write

Cloudflare can add its own block of rules to the top of your robots.txt when its AI crawler settings are switched on, and Squarespace, Wix, Shopify and WordPress write files of their own. In our study of 4,564 small business websites, 3.4% of the sites that let Google in blocked at least one AI crawler, and 68% of those blocks came from Cloudflare's managed robots.txt rather than from the business. See [our study of robots.txt on 4,564 small business websites](https://ndcompany.in/blogs/ai-crawler-blocking-study).

### robots.txt is a request

Crawlers that follow the standard obey it, but it does not lock anything. To stop a crawler that ignores it, you need a firewall rule at your host or CDN. See [the robots.txt standard, RFC 9309](https://www.rfc-editor.org/rfc/rfc9309).

## Frequently asked questions

**How do I check if my site blocks AI crawlers?**

Open yourdomain.com/robots.txt, copy the file and paste it into the checker. It lists every AI crawler it knows, whether the file lets it read the page you name and which rule decided it.

**Should I block GPTBot?**

That is your choice. Blocking GPTBot asks OpenAI not to use your pages to train its models, and it does not affect ChatGPT search, which uses OAI-SearchBot. If you want to appear in ChatGPT search answers, leave OAI-SearchBot allowed.

**Does blocking Google-Extended remove my site from Google?**

No. Google says Google-Extended does not affect inclusion or ranking in Google Search, and AI Overviews are part of Search. Only rules for Googlebot and snippet settings change what Search shows.

**Why does my robots.txt block AI bots when I never set that up?**

Your host, CDN or website builder may have written it. Cloudflare adds a block of rules marked BEGIN Cloudflare Managed content when its AI crawler settings ask for it, and the checker points that out.

**Why can the checker not fetch my robots.txt by itself?**

Browsers do not let one website read files from another, so you paste the file in. That also means nothing you paste leaves your browser.

**Is the checker free?**

Yes. It runs in your browser, needs no account and sends nothing you paste to us or anyone else.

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

### [Color palette contrast checker](https://ndcompany.in/tools/color-palette-contrast-checker)

Add your brand colors and see every text and background pair that passes WCAG contrast, with the nearest passing shade for each color that fails.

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
      "@id": "https://ndcompany.in/tools/ai-crawler-checker#webpage",
      "url": "https://ndcompany.in/tools/ai-crawler-checker",
      "name": "AI crawler checker: test robots.txt for AI bots | N&D Co.",
      "description": "Paste your robots.txt and see which AI crawlers it blocks: GPTBot, ClaudeBot, Google-Extended, ChatGPT search, Perplexity and more, with the rule behind each.",
      "isPartOf": {
        "@id": "https://ndcompany.in/#website"
      },
      "publisher": {
        "@id": "https://ndcompany.in/#ndco-organization"
      },
      "breadcrumb": {
        "@id": "https://ndcompany.in/tools/ai-crawler-checker#breadcrumb"
      },
      "isAccessibleForFree": true,
      "inLanguage": "en-IN",
      "datePublished": "2026-12-01",
      "dateModified": "2026-12-01",
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://ndcompany.in/assets/share/ai-crawler-checker.png",
        "width": 1200,
        "height": 675
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://ndcompany.in/tools/ai-crawler-checker#breadcrumb",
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
          "name": "AI crawler checker"
        }
      ]
    }
  ]
}
```
