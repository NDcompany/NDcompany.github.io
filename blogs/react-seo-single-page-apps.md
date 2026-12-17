---
title: "React SEO for Single-Page Apps: How We Score 100 | N&D Co."
description: "Is React bad for SEO? How our client-rendered React site sends crawlable HTML and scores 100 on Lighthouse, and what React sites score on phones."
url: "https://ndcompany.in/blogs/react-seo-single-page-apps"
type: "BlogPosting"
author: "Nakshatra Ranjan Saha"
published: "2026-12-04T00:00:00+05:30"
modified: "2026-12-04T00:00:00+05:30"
image: "https://ndcompany.in/assets/blog/react-seo-single-page-apps-16x9.png"
---

[SEO](https://ndcompany.in/blogs/topic/seo) · Guide

# SEO for React and single-page apps: how our React site scores 100

Our site is a client-rendered React app that scores 100 on Lighthouse. How we send crawlable HTML for every page, when a plain single-page app is fine, and what React, Next.js, Vue and Angular sites score on real phones.

By [Nakshatra Ranjan Saha](https://ndcompany.in/team/nakshatra-ranjan-saha), Founder, CEO & Managing Director

Published 4 December 2026

16 min read

![Illustration of an empty browser window with a faint atom inside a dashed box, a camera on an arrow pointing to a second browser window full of headings, text lines and pictures under a magnifying glass, with a green tick in a full ring at its corner](data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%201600%20900'%3e%3cpath%20d='M80%20812h1440'%20stroke='%23e6e6e6'%20stroke-width='4'%20fill='none'/%3e%3crect%20x='110'%20y='230'%20width='500'%20height='540'%20rx='22'%20fill='%23090814'/%3e%3crect%20x='128'%20y='248'%20width='464'%20height='504'%20rx='12'%20fill='%23ffffff'/%3e%3cg%20fill='%23cccccc'%3e%3ccircle%20cx='160'%20cy='280'%20r='9'/%3e%3ccircle%20cx='190'%20cy='280'%20r='9'/%3e%3ccircle%20cx='220'%20cy='280'%20r='9'/%3e%3c/g%3e%3crect%20x='160'%20y='320'%20width='400'%20height='400'%20rx='12'%20stroke='%23cccccc'%20stroke-width='5'%20stroke-dasharray='16%2012'%20fill='none'/%3e%3cg%20stroke='%234a7fd4'%20stroke-width='10'%20fill='none'%20opacity='.45'%3e%3cellipse%20cx='360'%20cy='520'%20rx='120'%20ry='44'/%3e%3cellipse%20cx='360'%20cy='520'%20rx='120'%20ry='44'%20transform='rotate(60%20360%20520)'/%3e%3cellipse%20cx='360'%20cy='520'%20rx='120'%20ry='44'%20transform='rotate(-60%20360%20520)'/%3e%3c/g%3e%3ccircle%20cx='360'%20cy='520'%20r='18'%20fill='%234a7fd4'%20opacity='.45'/%3e%3cpath%20d='M650%20500h240'%20stroke='%233f3d56'%20stroke-width='10'%20stroke-linecap='round'%20fill='none'/%3e%3cpath%20d='M870%20466l44%2034-44%2034z'%20fill='%233f3d56'/%3e%3crect%20x='700'%20y='372'%20width='140'%20height='100'%20rx='16'%20fill='%233f3d56'/%3e%3crect%20x='730'%20y='352'%20width='50'%20height='28'%20rx='6'%20fill='%233f3d56'/%3e%3ccircle%20cx='770'%20cy='422'%20r='34'%20fill='%23ffffff'/%3e%3ccircle%20cx='770'%20cy='422'%20r='20'%20fill='%234a7fd4'/%3e%3ccircle%20cx='815'%20cy='392'%20r='7'%20fill='%23e6e6e6'/%3e%3crect%20x='960'%20y='130'%20width='520'%20height='640'%20rx='22'%20fill='%23090814'/%3e%3crect%20x='978'%20y='148'%20width='484'%20height='604'%20rx='12'%20fill='%23ffffff'/%3e%3cg%20fill='%23cccccc'%3e%3ccircle%20cx='1010'%20cy='180'%20r='9'/%3e%3ccircle%20cx='1040'%20cy='180'%20r='9'/%3e%3ccircle%20cx='1070'%20cy='180'%20r='9'/%3e%3c/g%3e%3crect%20x='1010'%20y='214'%20width='420'%20height='40'%20rx='8'%20fill='%23333446'/%3e%3crect%20x='1010'%20y='284'%20width='300'%20height='30'%20rx='8'%20fill='%233f3d56'/%3e%3cg%20fill='%23dfdfe0'%3e%3crect%20x='1010'%20y='336'%20width='420'%20height='16'%20rx='8'/%3e%3crect%20x='1010'%20y='366'%20width='390'%20height='16'%20rx='8'/%3e%3crect%20x='1010'%20y='396'%20width='410'%20height='16'%20rx='8'/%3e%3crect%20x='1010'%20y='590'%20width='420'%20height='16'%20rx='8'/%3e%3crect%20x='1010'%20y='620'%20width='360'%20height='16'%20rx='8'/%3e%3crect%20x='1010'%20y='650'%20width='400'%20height='16'%20rx='8'/%3e%3c/g%3e%3crect%20x='1010'%20y='430'%20width='200'%20height='132'%20rx='10'%20fill='%23f2f2f2'/%3e%3cpath%20d='M1030%20542l52-62%2038%2040%2026-24%2044%2046z'%20fill='%23cccccc'/%3e%3crect%20x='1230'%20y='430'%20width='200'%20height='132'%20rx='10'%20fill='%23f2f2f2'/%3e%3ccircle%20cx='1330'%20cy='496'%20r='40'%20fill='%234a7fd4'/%3e%3ccircle%20cx='1440'%20cy='730'%20r='100'%20fill='%23ffffff'/%3e%3ccircle%20cx='1440'%20cy='730'%20r='80'%20stroke='%23e6e6e6'%20stroke-width='22'%20fill='none'/%3e%3ccircle%20cx='1440'%20cy='730'%20r='80'%20stroke='%232a9d8f'%20stroke-width='22'%20fill='none'/%3e%3cpath%20d='M1404%20732l26%2026%2048-54'%20stroke='%232a9d8f'%20stroke-width='16'%20stroke-linecap='round'%20stroke-linejoin='round'%20fill='none'/%3e%3ccircle%20cx='1150'%20cy='380'%20r='62'%20stroke='%233f3d56'%20stroke-width='14'%20fill='%23ffffff'%20fill-opacity='.35'/%3e%3cpath%20d='M1106%20424l-56%2056'%20stroke='%233f3d56'%20stroke-width='22'%20stroke-linecap='round'%20fill='none'/%3e%3c/svg%3e)

React is not bad for SEO, but sending search engines an empty page is. A plain React single-page app is a site that sends an almost empty HTML file and builds the page in the browser with JavaScript. Google can run that JavaScript, according to Google Search Central, but only in a second pass that waits in a queue. Many other crawlers do not run it at all. The fix is to send real HTML for every address, either rendered on the server or saved at build time. Our own site, ndcompany.in, is a client-rendered React app. A build step saves each of its pages as static HTML, and in 2026 it scores 100 on all four Lighthouse categories on phones.

Key takeaways

- Google runs JavaScript in a headless Chromium after it crawls a page. A page waits in a queue for a few seconds or longer. Google itself says server-side rendering or prerendering is still a great idea because not all bots can run JavaScript.
- A plain single-page app is fine behind a login or for a tool nobody searches for. Pages you want found need their text, title, canonical and robots tag in the HTML the server sends.
- In October 2026, [HTTP Archive](https://httparchive.org/reports/techreport/tech?tech=ALL,React,Next.js,Gatsby,Vue.js,Nuxt.js,Angular&geo=ALL&rank=ALL) showed 44% of React sites passing Core Web Vitals on phones worldwide, against 53% of all websites. Angular sites passed least often, at 17%.
- We kept our site client-rendered and added a prerender step. A real Chrome saves each route as HTML at build time, and the build stops if a page's canonical or robots tag is wrong.
- Most of our speed work went into keeping the app's own code out of the first paint. Loading it after the first paint took our mobile Lighthouse score from 89 to 100.

This post is for founders and developers who already have a React, Vue or Angular site, or are about to build one (our guide on [how to plan a business website](https://ndcompany.in/blogs/plan-a-business-website) helps before you pick a framework). React is the most common of the three: in October 2026 it was on 15% of the websites HTTP Archive tested on phones. If you want the wider list first, our [technical SEO checklist](https://ndcompany.in/blogs/technical-seo-checklist) covers crawling, indexing and sitemaps for any kind of site.

## How Google handles a JavaScript site

According to Google's guide to [JavaScript SEO basics on Google Search Central](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics), Google processes a JavaScript site in three phases: crawling, rendering and indexing. Googlebot first fetches the HTML and reads the links in it. Every page that answers with a 200 status then goes into a rendering queue. There, a headless Chromium runs the JavaScript once Google has the resources. Google says a page may wait there for a few seconds, but it can take longer. Only after rendering does Google read the links and content that your JavaScript added. The official documentation states the rule:

> "Googlebot queues all pages with a 200 HTTP status code for rendering, unless a robots meta tag or header tells Google not to index the page."
>
> Google Search Central, [Understand the JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics).

For a client-rendered single-page app, the first fetch finds very little. For example, this is roughly everything a default React build sends:

```html
<body>
  <div id="root"></div>
  <script type="module" src="/assets/index-4f2a.js"></script>
</body>
```

There is no heading, text or link in that file. Google can still see the page once it has rendered it. However, three things go wrong more often than people expect.

- Many other crawlers read only the HTML. In the same guide, Google writes that prerendering is still a great idea because it makes a site faster and "not all bots can run JavaScript." According to a December 2024 study by the hosting company [Vercel on how AI crawlers fetch pages](https://vercel.com/blog/the-rise-of-the-ai-crawler), none of the major AI crawlers it measured rendered JavaScript. That includes the crawlers of OpenAI, Anthropic and Perplexity. An empty shell gives them nothing to read or quote.
- Missing pages can look like real ones. A single-page app usually answers every address with the same HTML and a 200 status, then shows "not found" in the browser. A soft 404 is a missing page that answers as if it exists, and Google calls these soft 404s. It suggests a JavaScript redirect to an address that returns a real 404, or a robots `noindex` tag on the error page.
- Head tags change after the first fetch. You can set the title, description and canonical with JavaScript. However, Google says you should not use JavaScript to change the canonical to a different address from the one in the original HTML. If the HTML has no canonical at all, the rendered one is the only signal, and it arrives late.

## When a plain single-page app is fine, and when it is not

Not every React app needs prerendering. An app behind a login is the clearest example. The main difference is whether anyone should find the page in a search engine or an AI answer.

**When a client-rendered single-page app is fine for search**

| Kind of page | Plain client-rendered app | Why |
| --- | --- | --- |
| Dashboard or account area behind a login | Fine | Crawlers cannot sign in, so there is nothing to index. |
| Internal tool or admin panel | Fine | Nobody should find it in search. Add a `noindex` and block it. |
| A free tool page people search for | Needs HTML | The tool can run in the browser, but its heading, explanation and FAQ should be in the HTML. |
| Marketing pages, service pages, blog posts | Needs HTML | These are the pages you want ranked and quoted. Every crawler should get the text on the first fetch. |
| Product and category pages in a store | Needs HTML | Prices and stock change, so server-side rendering usually fits better than a build-time snapshot. |

Most business sites are in the bottom three rows. A product with a login usually has both kinds. The app behind the login can stay client-rendered, and the public pages in front of it should be HTML.

## What React, Next.js, Vue and Angular sites score on real phones

[Core Web Vitals](https://ndcompany.in/blogs/core-web-vitals-explained) are the speed and stability measures Google takes from real Chrome visits. JavaScript-heavy sites tend to do worse there. We pulled the October 2026 figures from the [HTTP Archive Technology Report](https://httparchive.org/reports/techreport/tech?tech=ALL,React,Next.js,Gatsby,Vue.js,Nuxt.js,Angular&geo=ALL&rank=ALL). According to HTTP Archive, the report matches the technologies it detects on millions of home pages with data from the Chrome UX Report.

Websites that passed Core Web Vitals on phones, October 2026

**Websites that passed Core Web Vitals on phones, October 2026**

| Category | Worldwide (%) | United States (%) |
| --- | --- | --- |
| All websites | 53 | 64 |
| React | 44 | 57 |
| Gatsby | 44 | 45 |
| Next.js | 37 | 53 |
| Vue.js | 36 | 52 |
| Nuxt.js | 28 | 49 |
| Angular | 17 | 21 |

*Share of websites whose real Chrome visits on phones were good for LCP, INP and CLS at the 75th percentile. HTTP Archive counts a site under every technology it detects, so Next.js and Gatsby sites also count as React and Nuxt sites as Vue, and a site with one React widget counts as React. Results also reflect hosting and build quality, not the framework alone. Source: [HTTP Archive Technology Report (Chrome UX Report data), October 2026](https://httparchive.org/reports/techreport/tech?tech=ALL,React,Next.js,Gatsby,Vue.js,Nuxt.js,Angular&geo=ALL&rank=ALL).*

Our data shows React on 1,298,021 of the 8,466,939 websites HTTP Archive tested on phones in October 2026, about 15%. In the United States it is 268,757 of 1,264,304, about 21%. Next.js is on 424,877 sites worldwide, Vue on 602,889, Angular on 118,130, Nuxt on 96,533 and Gatsby on 8,888. Compared to the web as a whole, every framework here passes less often. In particular, Angular sites pass on phones about a third as often.

Server-side rendering alone does not fix speed. Next.js and Nuxt sites usually render on the server or at build time, and in October 2026 they still sat below the 53% average. What decides the result is how much JavaScript a phone has to download and run before the page responds. That is the part we spent most of our time on.

## What we did on ndcompany.in

Our site is built with Vite, React and React Router, and it is a client-rendered app. No server renders its pages. They are static files on GitHub Pages behind Cloudflare, which is the network in front of our host. Rewriting it for a server framework was not needed. We added one build step, a prerender, and then worked through what Lighthouse flagged until every page reached 100 in October 2026.

### 1. Save every route as HTML at build time

A prerender is a build step that saves pages as HTML. After `vite build`, our script starts a local preview server. It opens each route in a real Chrome set up like a phone. It waits until the page's meta description and structured data are in place, then saves the whole document as an HTML file. GitHub Pages serves `/services` from `services.html`, so every address answers with full text, headings and links on the first fetch. You can check it yourself without a browser:

```bash
curl -s https://ndcompany.in/services | grep -o '<h1>[^<]*</h1>'
# <h1>Services</h1>
```

According to the web.dev guide to [rendering on the web](https://web.dev/articles/rendering-on-the-web), this is prerendering: running a client-side app at build time to capture its first state as static HTML. Anything random or timed on a page renders in its settled form during the snapshot, such as a rotating word or twinkling stars. The saved page therefore looks like the app's first frame.

When the app's code loads, React does not reuse the saved HTML. It renders the page again from scratch and replaces it. The reason is that our first render is not identical every time. Swapping in the same layout does no harm. The saved HTML exists for crawlers, link previews and the first paint.

### 2. Put titles, canonicals and robots tags in the HTML, and check them

Each page sets its title, description, canonical, robots tag, Open Graph tags and JSON-LD with react-helmet-async, which is a library for head tags in React. The snapshot captures them all. The build then checks every page against the route list. A page must have exactly one canonical and one robots tag, and the canonical must be its own address. Also, `noindex` must appear exactly on the pages left out of the sitemap. If any of that is wrong, the build stops. In practice, this is the check we would add first to any React site, because a wrong canonical is silent until traffic drops.

Missing pages get a real 404, and the not-found page is part of the build. The script also saves the not-found page as `404.html`, with a `noindex` tag, and GitHub Pages sends that file with a 404 status for any address it does not have. An address that does not exist on our site answers 404 before any JavaScript runs, so there is no soft 404 for Google to guess about.

### 3. Keep the app's code out of the first paint

A prerendered page still loads its JavaScript. On a phone that JavaScript competes with the page for bandwidth and the main thread. We replaced the usual script tag with a small inline loader. It adds the app's code only after the browser reports the first contentful paint. It also waits until the page's main image has loaded and painted, with a three second limit. Those files are also requested at low priority, so they never compete with the main image.

This was the largest change in our scores. Lighthouse is the lab test built into Chrome, and it counts a JavaScript module that finished downloading before the largest paint as blocking it, however late the module runs. Moving the app's code behind the first paint took our mobile Lighthouse performance score from 89 to 97 in October 2026. It then reached 98, then 100, as each part of it went in.

### 4. Inline only the CSS the page uses

Critical CSS is the set of rules a page needs for its first paint. Every page's stylesheets are written into the HTML, cut down to the rules that match an element on that page. That includes both themes and every screen width. The full stylesheets load later, at low priority. That made every page's HTML 10 to 13 KB lighter after compression, and a blog post went from 51 KB to 39 KB. The first paint now needs only the HTML, with no stylesheet request in the way.

### 5. Cut the fonts down and let them be optional

Our two main web fonts are cut to the 117 characters the site uses. That leaves Inter at 24 KB and Syne at 19 KB, and both are preloaded. Since 24 October 2026 they load with `font-display: optional`. If a font has not arrived within about 100 milliseconds, the page keeps the fallback for that page view instead of swapping it in. The fallback fonts are resized to match the real ones, so a line wraps at the same place in both. With `swap`, a heading that re-wrapped when the real font landed became a new, later largest paint. Our live mobile scores then moved between 92 and 99 from run to run.

### 6. Do not lay out what nobody can see yet

We measured 70 to 95 milliseconds for the first layout of a long page on a desktop processor. Lighthouse slows the processor down further for its phone test. On phones, the prerender marks every block that starts more than 1,100 pixels down the page. Each one gets `content-visibility: auto`, which is a CSS property that lets the browser skip off-screen work, with its measured height. As a result, the browser skips laying it out until the reader scrolls near it. The app carries the same marks over when it takes over the page, so React's first render is not one long task either.

### 7. Build the sitemap and Markdown copies from the same route list

The route list is the single source for both jobs. It drives the snapshots and also writes the sitemaps, so a page cannot be in one and missing from the other. Each address gets a `lastmod` from the date its source file last changed in git, or for a post the date it was last really updated. We leave out `priority` and `changefreq`, which Google's [guide to building a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) says it ignores.

Markdown is a plain text format that AI tools read easily. Since 21 October 2026 the same pass also saves a Markdown copy of each indexable page's main content, linked from the page's head. It also writes one file with the full text of our content pages. That is for AI tools and agents that read text rather than pages, and our guide on [how to optimize content for LLMs](https://ndcompany.in/blogs/optimize-content-for-llms) covers the writing side. If you are weighing whether to let AI crawlers in at all, our [study of which sites block AI crawlers](https://ndcompany.in/blogs/ai-crawler-blocking-study) shows what other sites decided.

### 8. Lock the scripts down

A Content-Security-Policy is the header that tells a browser which scripts may run. Static files on GitHub Pages cannot send their own security headers, so each page carries a strict policy in a `meta` tag. It lists a hash of each inline script and uses `strict-dynamic`, so only scripts those trusted ones add can run. This is part of the Best Practices score. It has a side effect, though. Any tool that injects its own script into the page is blocked and logs an error, and some of Cloudflare's optional features do that. So we keep those switched off.

## Server-side rendering vs prerendering vs client-side rendering

According to Google's page on [dynamic rendering on Google Search Central](https://developers.google.com/search/docs/crawling-indexing/javascript/dynamic-rendering), dynamic rendering is only a workaround. Google recommends server-side rendering, static rendering or hydration instead:

> "Dynamic rendering is a workaround and not a recommended solution, because it creates additional complexities and resource requirements."
>
> Google Search Central, [Dynamic rendering as a workaround](https://developers.google.com/search/docs/crawling-indexing/javascript/dynamic-rendering).

Here is how the main options compare for a React site.

**Rendering options for a React site**

| Option | What the crawler gets first | Good for | Cost |
| --- | --- | --- | --- |
| Client-side rendering only | An empty shell | Apps behind a login | Weak for search and AI tools |
| Prerendering at build time (static rendering) | Full HTML per route | Marketing sites and blogs whose content changes when you deploy | A build step; pages are only as fresh as the last build |
| Server-side rendering | Full HTML per request | Stores and pages with prices, stock or user-specific content | A server or edge functions to run and pay for |
| Server or static rendering with hydration | Full HTML, then the app attaches to it | Most framework sites (Next.js, Nuxt, Gatsby) | The phone still downloads and runs the app's code |
| Dynamic rendering | HTML for bots, an app for people | Nothing new: Google calls it a workaround | Two versions of every page to keep in step |

If you are starting from scratch, a framework with static or server rendering built in saves you from writing a prerender script. If you already have a working client-rendered React app, as we did, a prerender step gets you most of the search benefit without a rewrite. The trade-off is a build step to maintain. Either way, the speed work in the steps above still applies, and it is the best practice we would follow on any framework.

## How to check your own React site

1. Fetch a page without JavaScript, with `curl` as above or with your browser's "view source". If the heading and main text are not there, crawlers that do not run JavaScript see an empty page.
2. Check that the title, description, canonical and robots tag are in that same source, and that the canonical is the page's own address.
3. Open an address that does not exist. It should answer with a 404 status, or at least carry a `noindex` tag.
4. In Google Search Console, run URL Inspection on a few pages and compare the rendered HTML with what you expect.
5. Run Lighthouse on a production build, not on the development server, and look at what the page loads before its largest paint.
6. Check your Core Web Vitals field data for phones, which is what Google uses, rather than one lab test.

Our free [on-page checker](https://ndcompany.in/tools/rankguru) is a tool that reads a page's HTML the way a crawler does and lists what is missing. For a full review, our [free SEO audit](https://ndcompany.in/blogs/free-seo-audit-how-it-works) covers the technical side and more.

We build websites and web apps in React and other frameworks, prerendered or server-rendered depending on the job. See our [website design and development service](https://ndcompany.in/services/website-design-development) for new builds, or our [SEO service](https://ndcompany.in/services/seo-services) if you have a React site that is not being found.

## Frequently asked questions

### Is React bad for SEO?

React is a JavaScript library, and it is not bad for SEO by itself. The problem is an empty HTML shell. Google renders JavaScript in a second pass, and a December 2024 Vercel study found that none of the major AI crawlers it measured ran JavaScript. Send real HTML for every public page and React ranks like any other site.

### What is prerendering?

Prerendering is running a client-side app at build time and saving each page as static HTML, as the web.dev guide to rendering describes. Our build saves every route of ndcompany.in this way in a real Chrome. Every crawler gets full text on the first fetch, and the page still scores 100 on Lighthouse in 2026.

### Does Google run JavaScript?

Yes. According to Google Search Central, Googlebot queues every page that answers with a 200 status for rendering, unless a robots tag tells it not to index the page. A headless Chromium then runs the JavaScript once Google has the resources. The wait is often a few seconds in 2026, but it can take longer.

### Next.js vs a plain React app: which is better for SEO?

Next.js renders pages on the server or at build time, so crawlers get HTML without extra work. A plain React app needs a prerender step to match it. Speed is a separate question: in October 2026, [HTTP Archive](https://httparchive.org/reports/techreport/tech?tech=ALL,React,Next.js,Gatsby,Vue.js,Nuxt.js,Angular&geo=ALL&rank=ALL) showed 37% of Next.js sites passing Core Web Vitals on phones worldwide, against 44% of React sites.

### Do AI crawlers run JavaScript?

Most do not. Vercel's December 2024 study found that none of the major AI crawlers it measured rendered JavaScript, including those of OpenAI, Anthropic and Perplexity. An AI tool that reads only the HTML of a client-rendered page gets an empty shell, so it has nothing to quote from that page.

## Our methodology

We pulled the framework figures from the HTTP Archive Technology Report API on 30 November 2026. The rows cover React, Next.js, Gatsby, Vue.js, Nuxt.js, Angular and all websites, worldwide and in the United States, for October 2026. The pass rate is the share of each technology's websites whose real Chrome visits on phones were good for LCP, INP and CLS. Our own site's figures come from Lighthouse runs on production builds of ndcompany.in, which we measured as we made each change.

### Limitations of this data

HTTP Archive counts a site in the October 2026 data under every technology it detects, so Next.js and Gatsby sites also count as React, and Nuxt sites as Vue. A site with one React widget counts as React too. The pass rates also reflect hosting and build quality, not the framework alone. Although our Lighthouse scores come from lab runs, real visitors' devices vary, which is why the field data above matters.

- [Technical SEO](https://ndcompany.in/tags/technical-seo)
- [Core Web Vitals](https://ndcompany.in/tags/core-web-vitals)
- [AI search](https://ndcompany.in/tags/ai-search)

## Share this post

- [Share on X](https://twitter.com/intent/tweet?text=SEO%20for%20React%20and%20single-page%20apps%3A%20how%20our%20React%20site%20scores%20100&url=https%3A%2F%2Fndcompany.in%2Fblogs%2Freact-seo-single-page-apps&via=NDCoofficial)
- [Share on Facebook](https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fndcompany.in%2Fblogs%2Freact-seo-single-page-apps)
- [Share on LinkedIn](https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fndcompany.in%2Fblogs%2Freact-seo-single-page-apps)
- [Share on WhatsApp](https://wa.me/?text=SEO%20for%20React%20and%20single-page%20apps%3A%20how%20our%20React%20site%20scores%20100%20https%3A%2F%2Fndcompany.in%2Fblogs%2Freact-seo-single-page-apps)
- [Share on Telegram](https://t.me/share/url?url=https%3A%2F%2Fndcompany.in%2Fblogs%2Freact-seo-single-page-apps&text=SEO%20for%20React%20and%20single-page%20apps%3A%20how%20our%20React%20site%20scores%20100)
- [Share on Reddit](https://www.reddit.com/submit?url=https%3A%2F%2Fndcompany.in%2Fblogs%2Freact-seo-single-page-apps&title=SEO%20for%20React%20and%20single-page%20apps%3A%20how%20our%20React%20site%20scores%20100)
- [Share on Threads](https://www.threads.net/intent/post?text=SEO%20for%20React%20and%20single-page%20apps%3A%20how%20our%20React%20site%20scores%20100%20https%3A%2F%2Fndcompany.in%2Fblogs%2Freact-seo-single-page-apps)
- [Share on Bluesky](https://bsky.app/intent/compose?text=SEO%20for%20React%20and%20single-page%20apps%3A%20how%20our%20React%20site%20scores%20100%20https%3A%2F%2Fndcompany.in%2Fblogs%2Freact-seo-single-page-apps)
- [Share on Pinterest](https://www.pinterest.com/pin/create/button/?url=https%3A%2F%2Fndcompany.in%2Fblogs%2Freact-seo-single-page-apps&media=https%3A%2F%2Fndcompany.in%2Fassets%2Fblog%2Freact-seo-single-page-apps-16x9.png&description=SEO%20for%20React%20and%20single-page%20apps%3A%20how%20our%20React%20site%20scores%20100)
- [Share by email](mailto:?subject=SEO%20for%20React%20and%20single-page%20apps%3A%20how%20our%20React%20site%20scores%20100&body=Is%20React%20bad%20for%20SEO%3F%20How%20our%20client-rendered%20React%20site%20sends%20crawlable%20HTML%20and%20scores%20100%20on%20Lighthouse%2C%20and%20what%20React%20sites%20score%20on%20phones.%0A%0Ahttps%3A%2F%2Fndcompany.in%2Fblogs%2Freact-seo-single-page-apps)

![Nakshatra Ranjan Saha, founder of N&D Co.](https://ndcompany.in/assets/images/team/nakshatra-ranjan-saha-head-112.webp)

[Nakshatra Ranjan Saha](https://ndcompany.in/team/nakshatra-ranjan-saha)

Founder, CEO & Managing Director of N&D Co., a brand and growth agency in Barrackpore, Kolkata. Nakshatra has more than 5 years of freelance experience in code and writing, since January 2021, has worked in SEO since July 2025 and writes our guides on SEO, websites and branding.

Our monthly newsletter

One email a month: our newest study, new guides and free tools. Unsubscribe any time.

## Keep reading

SEO

Guide · 18 Dec 2026

### [How to check which AI crawlers your robots.txt lets in](https://ndcompany.in/blogs/check-ai-crawlers-robots-txt)

A robots.txt file is a plain text file that asks crawlers which pages they may fetch. How to check, bot by bot, which AI crawlers yours lets in and which rule decides each one, with our own file as the worked example.

Read the guide

SEO

Insight · 16 Dec 2026

### [Multilingual website mistakes: what 5,783 sites get wrong](https://ndcompany.in/blogs/multilingual-website-mistakes)

Hreflang is the tag that links translations. We read 13,614 language versions on 5,783 multilingual homepages: about 1 in 4 sites got one wrong, most often a translation that names the main page as its canonical.

Read the post

SEO

Guide · 11 Dec 2026

### [How to check redirect chains and loops on a whole website](https://ndcompany.in/blogs/check-redirect-chains)

A redirect chain is a redirect that leads to another redirect before the page. How to find every chain and loop on a site for free, with our own October 2026 site move as the worked example and the hop counts we measured.

Read the guide

[More on SEO](https://ndcompany.in/blogs/topic/seo)

## How we can help

If you would rather have this handled for you, these are the services that cover it.

![WordPress logo](https://ndcompany.in/assets/brands/wordpress.svg)

![Shopify logo](https://ndcompany.in/assets/brands/shopify.svg)

![React logo](https://ndcompany.in/assets/brands/react.svg)

### [Website Design & Development](https://ndcompany.in/services/website-design-development)

Business websites, WordPress builds and landing pages, designed for phones first and set up for search before launch.

Learn more

![Google logo](https://ndcompany.in/assets/brands/google.svg)

![Google Analytics logo](https://ndcompany.in/assets/brands/googleAnalytics.svg)

![Semrush logo](https://ndcompany.in/assets/brands/semrush.svg)

### [SEO Services](https://ndcompany.in/services/seo-services)

A technical audit, keyword research, on-page fixes, content and link building, with a report on what changed each month.

Learn more

## Have a question about your own business?

Send a few lines about your business and what you are trying to fix. We will reply with questions or a quote.

[Get started](https://ndcompany.in/#contact)

## Structured data

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": "https://ndcompany.in/blogs/react-seo-single-page-apps#article",
      "headline": "SEO for React and single-page apps: how our React site scores 100",
      "description": "Is React bad for SEO? How our client-rendered React site sends crawlable HTML and scores 100 on Lighthouse, and what React sites score on phones.",
      "image": [
        {
          "@type": "ImageObject",
          "url": "https://ndcompany.in/assets/blog/react-seo-single-page-apps-16x9.png",
          "width": 1200,
          "height": 675
        },
        {
          "@type": "ImageObject",
          "url": "https://ndcompany.in/assets/blog/react-seo-single-page-apps-4x3.png",
          "width": 1200,
          "height": 900
        },
        {
          "@type": "ImageObject",
          "url": "https://ndcompany.in/assets/blog/react-seo-single-page-apps-1x1.png",
          "width": 1200,
          "height": 1200
        }
      ],
      "datePublished": "2026-12-04T00:00:00+05:30",
      "dateModified": "2026-12-04T00:00:00+05:30",
      "author": {
        "@type": "Person",
        "@id": "https://ndcompany.in/#founder",
        "name": "Nakshatra Ranjan Saha",
        "jobTitle": "Founder, CEO & Managing Director",
        "url": "https://ndcompany.in/team/nakshatra-ranjan-saha",
        "sameAs": [
          "https://www.linkedin.com/in/nakshatra-ranjan-saha-93a31b262/",
          "https://github.com/OCEANOFANYTHING",
          "https://x.com/oceanofanything",
          "https://www.instagram.com/oceanofanything/",
          "https://www.facebook.com/nakshatra.ranjan.saha",
          "https://dev.to/oceanofanythingofficial",
          "https://buddymite.in/team/nakshatra-ranjan-saha/",
          "https://orcid.org/0009-0005-1033-3823"
        ]
      },
      "publisher": {
        "@id": "https://ndcompany.in/#ndco-organization"
      },
      "mainEntityOfPage": {
        "@id": "https://ndcompany.in/blogs/react-seo-single-page-apps#webpage"
      },
      "isPartOf": {
        "@id": "https://ndcompany.in/blogs#blog"
      },
      "articleSection": "SEO",
      "keywords": "Technical SEO, Core Web Vitals, AI search",
      "genre": "Guide",
      "wordCount": 3453,
      "inLanguage": "en-IN",
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".blog-post-hero h1",
          ".svc-lead"
        ]
      }
    },
    {
      "@type": "WebPage",
      "@id": "https://ndcompany.in/blogs/react-seo-single-page-apps#webpage",
      "url": "https://ndcompany.in/blogs/react-seo-single-page-apps",
      "name": "React SEO for Single-Page Apps: How We Score 100 | N&D Co.",
      "description": "Is React bad for SEO? How our client-rendered React site sends crawlable HTML and scores 100 on Lighthouse, and what React sites score on phones.",
      "isPartOf": {
        "@id": "https://ndcompany.in/#website"
      },
      "breadcrumb": {
        "@id": "https://ndcompany.in/blogs/react-seo-single-page-apps#breadcrumb"
      },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://ndcompany.in/assets/blog/react-seo-single-page-apps-16x9.png",
        "width": 1200,
        "height": 675
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "Blog",
      "@id": "https://ndcompany.in/blogs#blog",
      "url": "https://ndcompany.in/blogs",
      "name": "N&D Co. Blogs",
      "publisher": {
        "@id": "https://ndcompany.in/#ndco-organization"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://ndcompany.in/blogs/react-seo-single-page-apps#breadcrumb",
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
          "name": "Blogs",
          "item": "https://ndcompany.in/blogs"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "SEO",
          "item": "https://ndcompany.in/blogs/topic/seo"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "React SEO"
        }
      ]
    }
  ]
}
```
