---
title: "Check Redirect Chains and Loops on a Whole Site | N&D Co."
description: "How to check redirect chains and loops on a whole website, free: our own site move as the example, real hop counts, and how to fix each chain."
url: "https://ndcompany.in/blogs/check-redirect-chains"
type: "BlogPosting"
author: "Nakshatra Ranjan Saha"
published: "2026-12-11T00:00:00+05:30"
modified: "2026-12-11T00:00:00+05:30"
image: "https://ndcompany.in/assets/blog/check-redirect-chains-16x9.png"
---

[SEO](https://ndcompany.in/blogs/topic/seo) · Guide

# How to check redirect chains and loops on a whole website

A redirect chain is a redirect that leads to another redirect before the page. How to find every chain and loop on a site for free, with our own October 2026 site move as the worked example and the hop counts we measured.

By [Nakshatra Ranjan Saha](https://ndcompany.in/team/nakshatra-ranjan-saha), Founder, CEO & Managing Director

Published 11 December 2026

10 min read

![Illustration of three grey pages linked by dark arrows in a chain to a final browser page, a teal arrow going straight from the first page to the last, and a coral circular arrow with a cross for a loop](data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%201600%20900'%3e%3cpath%20d='M80%20812h1440'%20stroke='%23e6e6e6'%20stroke-width='4'%20fill='none'/%3e%3cg%20fill='%23f2f2f2'%20stroke='%23d6d6e3'%20stroke-width='3'%3e%3crect%20x='100'%20y='200'%20width='230'%20height='290'%20rx='18'/%3e%3crect%20x='460'%20y='120'%20width='230'%20height='290'%20rx='18'/%3e%3crect%20x='820'%20y='200'%20width='230'%20height='290'%20rx='18'/%3e%3c/g%3e%3crect%20x='1180'%20y='160'%20width='300'%20height='370'%20rx='20'%20fill='%23090814'/%3e%3crect%20x='1196'%20y='176'%20width='268'%20height='338'%20rx='12'%20fill='%23ffffff'/%3e%3cg%20fill='%23cccccc'%3e%3crect%20x='140'%20y='240'%20width='150'%20height='18'%20rx='9'/%3e%3crect%20x='140'%20y='276'%20width='110'%20height='14'%20rx='7'/%3e%3crect%20x='500'%20y='160'%20width='150'%20height='18'%20rx='9'/%3e%3crect%20x='500'%20y='196'%20width='110'%20height='14'%20rx='7'/%3e%3crect%20x='860'%20y='240'%20width='150'%20height='18'%20rx='9'/%3e%3crect%20x='860'%20y='276'%20width='110'%20height='14'%20rx='7'/%3e%3c/g%3e%3cg%20fill='%233f3d56'%3e%3crect%20x='1230'%20y='216'%20width='200'%20height='24'%20rx='12'/%3e%3c/g%3e%3cg%20fill='%23e6e6e6'%3e%3crect%20x='1230'%20y='270'%20width='190'%20height='14'%20rx='7'/%3e%3crect%20x='1230'%20y='300'%20width='160'%20height='14'%20rx='7'/%3e%3crect%20x='1230'%20y='330'%20width='180'%20height='14'%20rx='7'/%3e%3crect%20x='1230'%20y='400'%20width='200'%20height='80'%20rx='10'/%3e%3c/g%3e%3cg%20fill='none'%20stroke='%233f3d56'%20stroke-width='8'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M330%20300c50-80%2090-110%20130-110'/%3e%3cpath%20d='M445%20172l17%2018-20%2015'/%3e%3cpath%20d='M690%20260c60%200%2090%2020%20130%2050'/%3e%3cpath%20d='M800%20288l22%2024-28%208'/%3e%3cpath%20d='M1050%20330c50%200%2090-20%20130-20'/%3e%3cpath%20d='M1158%20290l22%2020-24%2016'/%3e%3c/g%3e%3ccircle%20cx='575'%20cy='320'%20r='34'%20fill='%23e9c46a'/%3e%3ccircle%20cx='935'%20cy='400'%20r='34'%20fill='%23e9c46a'/%3e%3ccircle%20cx='215'%20cy='400'%20r='34'%20fill='%23e9c46a'/%3e%3cpath%20d='M215%20490c0%20180%20400%20250%20965%2050'%20stroke='%232a9d8f'%20stroke-width='10'%20fill='none'%20stroke-linecap='round'/%3e%3cpath%20d='M1150%20528l32%2012-24%2026'%20stroke='%232a9d8f'%20stroke-width='10'%20fill='none'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3ccircle%20cx='1330'%20cy='690'%20r='70'%20fill='none'%20stroke='%23e76f51'%20stroke-width='12'%20stroke-dasharray='330%20110'/%3e%3cpath%20d='M1390%20640l10%2040-40-6'%20stroke='%23e76f51'%20stroke-width='12'%20fill='none'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M1300%20664l56%2052M1356%20664l-56%2052'%20stroke='%23e76f51'%20stroke-width='10'%20stroke-linecap='round'/%3e%3c/svg%3e)

To check redirect chains and loops on a whole website, list every old address and every spelling of it, then let a crawler follow each one to the end and report the ones that take more than one hop. A redirect chain is a redirect that leads to another redirect before it reaches the page. A redirect loop is a chain that never reaches a page. We checked our own site, ndcompany.in, on 1 December 2026, using the addresses from our 23 October 2026 site move. ShoutingToad found 7 chains in 36 addresses and no loops.

Key takeaways

- Google follows up to 10 redirect hops, according to Google Search Central, but each hop slows visitors down. Aim for one.
- On our site, 30 old addresses each took 1 hop, except one that took 2. The same addresses typed with www took 2 hops, and with http and www they took 3.
- Chains are often built from rules that are each correct on their own: HTTPS, www to the bare domain, then the old address.
- We kept one 2-hop chain on purpose, because the shorter rule could have caught a live page and looped.

It is written for anyone who has moved or redesigned a site, changed domains, or switched to HTTPS, and wants to know whether the old addresses still lead somewhere in one step. It shows the method with free tools, and it uses our own move as the worked example, with the real hop counts. If you are still planning a move, start with our [technical SEO checklist](https://ndcompany.in/blogs/technical-seo-checklist).

## What redirect chains and loops are

A redirect is the server's answer that a page now lives at another address, usually with status 301 (moved for good) or 302 (moved for now). A chain is two or more redirects in a row, such as A to B to C. Each hop is one more request the browser waits for, and on a slow phone network that adds up. According to [Google Search Central's page on HTTP status codes](https://developers.google.com/search/docs/crawling-indexing/http-network-errors), Googlebot stops after a set number of hops:

> "Googlebot generally follows 10 redirect hops when crawling for general web content."
>
> Google Search Central, [How HTTP status codes, and network and DNS errors affect Google Search](https://developers.google.com/search/docs/crawling-indexing/http-network-errors).

A loop is a chain that comes back to an address it already visited, so it never ends. Browsers stop it and show an error such as "too many redirects", and search engines get nothing. The HTTP standard expects every client to watch for this. According to [RFC 9110, the HTTP Semantics standard](https://www.rfc-editor.org/rfc/rfc9110.html#name-redirection-3xx):

> "A client SHOULD detect and intervene in cyclical redirections (i.e., "infinite" redirection loops)."
>
> IETF, RFC 9110, [HTTP Semantics, section 15.4 Redirection 3xx](https://www.rfc-editor.org/rfc/rfc9110.html#name-redirection-3xx).

## Redirect chain vs redirect loop

The main difference is that a chain still works and a loop does not. A chain of 2 or 3 hops is a speed and housekeeping problem, and a loop is an outage for every address caught in it.

**Redirect chain vs redirect loop**

|  | Redirect chain | Redirect loop |
| --- | --- | --- |
| What happens | A to B to C, then the page loads | A to B to A, forever |
| What visitors see | The page, a little later | A browser error |
| What Google does | Follows up to 10 hops | Gives up; the page cannot be indexed |
| Typical cause | Several rules that each add a hop | Two rules that send each other's addresses back |
| How urgent | Fix when you can | Fix now |

## Our worked example: the 23 October 2026 site move

On 23 October 2026 we replaced our old hand-written site with the current one, which our post on [React SEO for single-page apps](https://ndcompany.in/blogs/react-seo-single-page-apps) describes. Some old addresses, such as /contact.html and /portfolio.html, still had visitors in Google Analytics, and a few came from typos in links elsewhere. We keep a list of them in our build script, 15 old addresses each mapped to a new page, and each has two spellings, with and without .html. That makes 30 addresses to check.

Our host, GitHub Pages, cannot send a 301. So at first each old address was a tiny HTML page with an instant meta refresh and a canonical link to the new page. According to [Google Search Central's guide to redirects](https://developers.google.com/search/docs/crawling-indexing/301-redirects), Google treats an instant meta refresh as a permanent redirect, so this worked for search. Each of those pages looks like this:

```html
<link rel="canonical" href="https://ndcompany.in/cookies-policy">
<meta http-equiv="refresh" content="0; url=/cookies-policy">
<p>This page has moved to <a href="https://ndcompany.in/cookies-policy">Cookies policy</a>.</p>
```

On 28 November 2026 we added real 301s in front of them. Cloudflare, the network that sits in front of our host, now answers every old address with a 301 from a Bulk Redirects list of 27 entries, before the request reaches GitHub Pages. As a result, the HTML pages stay in the build only as a fallback. Cloudflare's [Bulk Redirects parameters](https://developers.cloudflare.com/rules/url-forwarding/bulk-redirects/reference/parameters/) include subpath matching and keeping the query string, and we used both where they were safe.

## How to check redirect chains on a whole site

A whole-site check is a crawl, not a single-address test. Single-address checkers in a browser are fine for one link, but they miss the spellings nobody thought of. This is the method we used, and it works with any crawler that reports hops:

1. List every old address: your redirect rules, the old sitemap, analytics landing pages and Search Console's list of pages.
2. Add the spellings people really use: with and without .html, with and without a trailing slash, http and https, www and the bare domain.
3. Run the list through a crawler that follows each redirect to the end and records every hop. ShoutingToad's list mode does this.
4. If you have a redirect map of old and new addresses, check that each old one lands on its mapped page in one hop.
5. Crawl the live site too, to find internal links that point at a redirect instead of the final page.
6. Fix the chains, then run the same list again.

With ShoutingToad, steps 3 and 4 are two commands. The first audits only the addresses in a file. The second takes a CSV of old and new addresses and lists every one that does not 301 straight to its page:

```bash
shouting-toad list old_urls.txt --out list1 --threads 2 --delay 300 --no-external --no-resources
shouting-toad validate-redirects redirect_map.csv --out vr1

Redirect map: 27 OK, 3 with problems (details in vr1\redirect_validation.csv)
  https://ndcompany.in/tools/RankGuru -> https://ndcompany.in/tools/rankguru: redirect chain (2 hops)
  https://ndcompany.in/contact.html -> https://ndcompany.in/#contact: redirects to a different URL than mapped
  https://ndcompany.in/contact -> https://ndcompany.in/#contact: redirects to a different URL than mapped
```

## What ShoutingToad found on ndcompany.in

We found that 27 of our 30 mapped addresses went to their page in exactly 1 hop with a 301. The list run, with the www and http spellings added, flagged 7 of 36 addresses as redirect chains and found no loops. ShoutingToad lists them under its Redirects category, as an Issue with the URL count, and writes each one with its hops and final page to `redirects.csv`.

*ShoutingToad's report on our 36 old addresses: 7 redirect chains, and 37 permanent redirects in all, counting the hops inside the chains.*

**Hops measured for our old addresses, 1 December 2026**

| Address typed | Hops | Path |
| --- | --- | --- |
| https://ndcompany.in/cookies.html | 1 | 301 to /cookies-policy |
| https://www.ndcompany.in/cookies.html | 2 | www to the bare domain, then the old-address rule |
| http://www.ndcompany.in/cookies.html | 3 | http to https, www to bare, then the old-address rule |
| https://ndcompany.in/tools/RankGuru | 2 | GitHub Pages adds a slash, then the rule for /tools/RankGuru/ |
| https://ndcompany.in/contact.html | 1 | 301 to /#contact (flagged by mistake, see below) |

### Chains built from correct rules

Three of the chains are the same pattern: an old address typed with www, and the same three with http as well. Each rule in the path is correct on its own. The first turns http into https, the next sends www to the bare domain, and the last sends the old address to its new page. Together they make 3 hops, which is well inside Google's 10. Consequently, any site that has changed its address rules more than once can build the same pattern without noticing. We left these as they are, because none of our pages link to the www spelling of an old address. Adding those spellings to the redirect list would bring each one down to 1 hop.

### The chain we kept on purpose

/tools/RankGuru, the old address of our free [on-page checker](https://ndcompany.in/tools/rankguru), takes 2 hops: GitHub Pages first adds a slash, then our list sends /tools/RankGuru/ to /tools/rankguru. We could have listed the spelling without the slash and made it 1 hop. However, if Cloudflare's matching ignored case, that entry would also catch the live address /tools/rankguru and send it to itself, which is a loop. In practice, a 2-hop chain on an old address beats any risk of a loop on a live page, so we left that spelling out of the list.

### A false alarm: the #contact redirect

The two /contact addresses were flagged as going to "a different URL than mapped", but our curl check on 1 December 2026 showed both answer with exactly the mapped target. ShoutingToad 1.0 drops the #contact part before it compares the two, so a correct redirect to a section of a page reads as wrong. It is a known gap in version 1.0, listed for a later release. Meanwhile, recheck any flagged redirect to a `#` address by hand:

```bash
curl -sI https://ndcompany.in/contact.html | grep -i "^HTTP\|^location"
HTTP/1.1 301 Moved Permanently
Location: https://ndcompany.in/#contact
```

## How to fix a redirect chain or a loop

The fix is the same for every chain: send the first address straight to the final page. On a client site we would work in this order:

- Update internal links that point at a redirect, so your own pages never start a chain. Our crawl of 2,082 addresses on 1 December 2026 found no internal redirects on ndcompany.in, because our build stops on a link to an address the site does not have.
- Rewrite each rule so the old address points at the final page, not at another old address. This matters most after a second or third move.
- Put the HTTPS and www rules first, and include the final page in them where your host allows it.
- For a loop, find the two rules that send each other's addresses back, and change one of them. Test with a browser and with curl before and after.
- Use 301 or 308 for moves that are for good. According to Google Search Central, both mean that a page has permanently moved to a new location.

If you are fixing broken links at the same time, our guide on how to [find broken links on your website for free](https://ndcompany.in/blogs/find-broken-links) uses the same crawler on the same site. If you would rather hand it over, our [SEO service](https://ndcompany.in/services/seo-services) covers redirect maps and migration checks, and our [website design and development service](https://ndcompany.in/services/website-design-development) handles site moves end to end. ShoutingToad itself is free and open source, with the source code and downloads on its [project page](https://ndcompany.in/open-source/shoutingtoad).

## Questions people ask

### What is a redirect chain?

A redirect chain is two or more redirects in a row before a page loads, such as http to https, then www to the bare domain, then an old address to its new page. On our site, http://www.ndcompany.in/cookies.html took 3 hops on 1 December 2026.

### How many redirect hops does Google follow?

Googlebot generally follows 10 redirect hops when crawling general web content, according to Google Search Central. After that it stops. For visitors, every hop is another request, so one hop is the goal and two or three are acceptable on rarely used spellings.

### Are redirect chains bad for SEO?

Short chains still work: Google follows up to 10 hops and processes the final page. They do slow visitors down and make every later move harder, so fix chains on addresses people and links really use, and leave rare spellings for later.

### How do I find a redirect loop?

Crawl your old addresses and every spelling of them with a tool that records each hop and flags a loop. ShoutingToad's redirects.csv has a Loop column for each address. A browser shows "too many redirects", and curl with -L stops with an error after its limit.

### Is a meta refresh a redirect for SEO?

Yes, if it is instant. Google Search Central says it treats an instant meta refresh as a permanent redirect. We used them for our old addresses for five weeks, from 23 October to 28 November 2026, until Cloudflare's 301s replaced them.

## Our methodology

We built ShoutingToad 1.0.0 from its source code and ran it on 1 December 2026 from a Windows PC in India. The list run used 36 addresses: the 30 spellings of the 15 old addresses in our build script, plus the www and http-with-www spellings of three of them, with 2 threads and a 300 millisecond delay. The validation run used a CSV of the 30 spellings and their mapped pages. We checked the hop paths by hand with curl the same day, and took the site-wide internal redirect count from a full crawl of 2,082 addresses.

### Limitations of this check

Our site is small and has moved once, so its chains are short and easy to explain. A site that has moved three times, or changed domains, will have longer and stranger chains. We also tested only the spellings we listed, and an address nobody listed is never checked. Although the counts are real, they describe one site on one day.

- [Technical SEO](https://ndcompany.in/tags/technical-seo)
- [SEO audits](https://ndcompany.in/tags/seo-audits)

## Share this post

- [Share on X](https://twitter.com/intent/tweet?text=How%20to%20check%20redirect%20chains%20and%20loops%20on%20a%20whole%20website&url=https%3A%2F%2Fndcompany.in%2Fblogs%2Fcheck-redirect-chains&via=NDCoofficial)
- [Share on Facebook](https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fndcompany.in%2Fblogs%2Fcheck-redirect-chains)
- [Share on LinkedIn](https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fndcompany.in%2Fblogs%2Fcheck-redirect-chains)
- [Share on WhatsApp](https://wa.me/?text=How%20to%20check%20redirect%20chains%20and%20loops%20on%20a%20whole%20website%20https%3A%2F%2Fndcompany.in%2Fblogs%2Fcheck-redirect-chains)
- [Share on Telegram](https://t.me/share/url?url=https%3A%2F%2Fndcompany.in%2Fblogs%2Fcheck-redirect-chains&text=How%20to%20check%20redirect%20chains%20and%20loops%20on%20a%20whole%20website)
- [Share on Reddit](https://www.reddit.com/submit?url=https%3A%2F%2Fndcompany.in%2Fblogs%2Fcheck-redirect-chains&title=How%20to%20check%20redirect%20chains%20and%20loops%20on%20a%20whole%20website)
- [Share on Threads](https://www.threads.net/intent/post?text=How%20to%20check%20redirect%20chains%20and%20loops%20on%20a%20whole%20website%20https%3A%2F%2Fndcompany.in%2Fblogs%2Fcheck-redirect-chains)
- [Share on Bluesky](https://bsky.app/intent/compose?text=How%20to%20check%20redirect%20chains%20and%20loops%20on%20a%20whole%20website%20https%3A%2F%2Fndcompany.in%2Fblogs%2Fcheck-redirect-chains)
- [Share on Pinterest](https://www.pinterest.com/pin/create/button/?url=https%3A%2F%2Fndcompany.in%2Fblogs%2Fcheck-redirect-chains&media=https%3A%2F%2Fndcompany.in%2Fassets%2Fblog%2Fcheck-redirect-chains-16x9.png&description=How%20to%20check%20redirect%20chains%20and%20loops%20on%20a%20whole%20website)
- [Share by email](mailto:?subject=How%20to%20check%20redirect%20chains%20and%20loops%20on%20a%20whole%20website&body=How%20to%20check%20redirect%20chains%20and%20loops%20on%20a%20whole%20website%2C%20free%3A%20our%20own%20site%20move%20as%20the%20example%2C%20real%20hop%20counts%2C%20and%20how%20to%20fix%20each%20chain.%0A%0Ahttps%3A%2F%2Fndcompany.in%2Fblogs%2Fcheck-redirect-chains)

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

Guide · 5 Dec 2026

### [How to find broken links on your website, free, with no page limit](https://ndcompany.in/blogs/find-broken-links)

A broken link is a link whose target answers with an error or not at all. How to find every one on your site for free with an open-source crawler, what it found on ours, and the false alarms that are not broken at all.

Read the guide

[More on SEO](https://ndcompany.in/blogs/topic/seo)

## How we can help

If you would rather have this handled for you, these are the services that cover it.

![Google logo](https://ndcompany.in/assets/brands/google.svg)

![Google Analytics logo](https://ndcompany.in/assets/brands/googleAnalytics.svg)

![Semrush logo](https://ndcompany.in/assets/brands/semrush.svg)

### [SEO Services](https://ndcompany.in/services/seo-services)

A technical audit, keyword research, on-page fixes, content and link building, with a report on what changed each month.

Learn more

![WordPress logo](https://ndcompany.in/assets/brands/wordpress.svg)

![Shopify logo](https://ndcompany.in/assets/brands/shopify.svg)

![React logo](https://ndcompany.in/assets/brands/react.svg)

### [Website Design & Development](https://ndcompany.in/services/website-design-development)

Business websites, WordPress builds and landing pages, designed for phones first and set up for search before launch.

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
      "@id": "https://ndcompany.in/blogs/check-redirect-chains#article",
      "headline": "How to check redirect chains and loops on a whole website",
      "description": "How to check redirect chains and loops on a whole website, free: our own site move as the example, real hop counts, and how to fix each chain.",
      "image": [
        {
          "@type": "ImageObject",
          "url": "https://ndcompany.in/assets/blog/check-redirect-chains-16x9.png",
          "width": 1200,
          "height": 675
        },
        {
          "@type": "ImageObject",
          "url": "https://ndcompany.in/assets/blog/check-redirect-chains-4x3.png",
          "width": 1200,
          "height": 900
        },
        {
          "@type": "ImageObject",
          "url": "https://ndcompany.in/assets/blog/check-redirect-chains-1x1.png",
          "width": 1200,
          "height": 1200
        }
      ],
      "datePublished": "2026-12-11T00:00:00+05:30",
      "dateModified": "2026-12-11T00:00:00+05:30",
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
        "@id": "https://ndcompany.in/blogs/check-redirect-chains#webpage"
      },
      "isPartOf": {
        "@id": "https://ndcompany.in/blogs#blog"
      },
      "articleSection": "SEO",
      "keywords": "Technical SEO, SEO audits",
      "genre": "Guide",
      "wordCount": 2218,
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
      "@id": "https://ndcompany.in/blogs/check-redirect-chains#webpage",
      "url": "https://ndcompany.in/blogs/check-redirect-chains",
      "name": "Check Redirect Chains and Loops on a Whole Site | N&D Co.",
      "description": "How to check redirect chains and loops on a whole website, free: our own site move as the example, real hop counts, and how to fix each chain.",
      "isPartOf": {
        "@id": "https://ndcompany.in/#website"
      },
      "breadcrumb": {
        "@id": "https://ndcompany.in/blogs/check-redirect-chains#breadcrumb"
      },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://ndcompany.in/assets/blog/check-redirect-chains-16x9.png",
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
      "@id": "https://ndcompany.in/blogs/check-redirect-chains#breadcrumb",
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
          "name": "Redirect chains"
        }
      ]
    }
  ]
}
```
