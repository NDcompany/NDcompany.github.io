---
title: "Find Broken Links on Your Website Free, No Limit | N&D Co."
description: "How to find broken links on your website free, with no page limit: a full crawl of our own site, what it found, and the false alarms to ignore."
url: "https://ndcompany.in/blogs/find-broken-links"
type: "BlogPosting"
author: "Nakshatra Ranjan Saha"
published: "2026-12-05T00:00:00+05:30"
modified: "2026-12-05T00:00:00+05:30"
image: "https://ndcompany.in/assets/blog/find-broken-links-16x9.png"
---

[SEO](https://ndcompany.in/blogs/topic/seo) · Guide

# How to find broken links on your website, free, with no page limit

A broken link is a link whose target answers with an error or not at all. How to find every one on your site for free with an open-source crawler, what it found on ours, and the false alarms that are not broken at all.

By [Nakshatra Ranjan Saha](https://ndcompany.in/team/nakshatra-ranjan-saha), Founder, CEO & Managing Director

Published 5 December 2026

12 min read

![Illustration of a browser window with one link highlighted in coral, its line ending in a broken chain, beside four result cards marked with a green tick, a coral cross, an amber hourglass and a dark shield, and a magnifying glass](data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%201600%20900'%3e%3cpath%20d='M80%20812h1440'%20stroke='%23e6e6e6'%20stroke-width='4'%20fill='none'/%3e%3crect%20x='110'%20y='140'%20width='560'%20height='620'%20rx='22'%20fill='%23090814'/%3e%3crect%20x='130'%20y='160'%20width='520'%20height='580'%20rx='12'%20fill='%23ffffff'/%3e%3cg%20fill='%23cccccc'%3e%3ccircle%20cx='166'%20cy='194'%20r='10'/%3e%3ccircle%20cx='200'%20cy='194'%20r='10'/%3e%3ccircle%20cx='234'%20cy='194'%20r='10'/%3e%3c/g%3e%3crect%20x='180'%20y='250'%20width='300'%20height='26'%20rx='13'%20fill='%233f3d56'/%3e%3cg%20fill='%23e6e6e6'%3e%3crect%20x='180'%20y='310'%20width='420'%20height='16'%20rx='8'/%3e%3crect%20x='180'%20y='346'%20width='380'%20height='16'%20rx='8'/%3e%3crect%20x='180'%20y='474'%20width='400'%20height='16'%20rx='8'/%3e%3crect%20x='180'%20y='510'%20width='340'%20height='16'%20rx='8'/%3e%3crect%20x='180'%20y='638'%20width='380'%20height='16'%20rx='8'/%3e%3c/g%3e%3cg%20fill='%23333446'%3e%3crect%20x='180'%20y='400'%20width='190'%20height='20'%20rx='10'/%3e%3crect%20x='180'%20y='564'%20width='160'%20height='20'%20rx='10'/%3e%3c/g%3e%3crect%20x='390'%20y='400'%20width='170'%20height='20'%20rx='10'%20fill='%23e76f51'/%3e%3cg%20fill='none'%20stroke-linecap='round'%20stroke-width='8'%3e%3cpath%20d='M560%20410c120%200%20170-150%20290-150'%20stroke='%23333446'/%3e%3cpath%20d='M560%20410c110%200%20160%2040%20250%2060'%20stroke='%23e76f51'%20stroke-dasharray='4%2018'/%3e%3cpath%20d='M340%20574c200%200%20300%2060%20510%2060'%20stroke='%23333446'/%3e%3cpath%20d='M560%20410c140%200%20200%20220%20290%20220'%20stroke='%23ccc'%20stroke-dasharray='2%2016'/%3e%3c/g%3e%3cg%20transform='translate(830%20400)%20rotate(-30)'%3e%3crect%20x='-90'%20y='-28'%20width='96'%20height='56'%20rx='28'%20fill='none'%20stroke='%233f3d56'%20stroke-width='14'/%3e%3crect%20x='40'%20y='-28'%20width='96'%20height='56'%20rx='28'%20fill='none'%20stroke='%233f3d56'%20stroke-width='14'/%3e%3c/g%3e%3cpath%20d='M880%20360l20-20M900%20390h26M870%20330v-26'%20stroke='%23e76f51'%20stroke-width='7'%20stroke-linecap='round'/%3e%3cg%20fill='%23f2f2f2'%20stroke='%23d6d6e3'%20stroke-width='3'%3e%3crect%20x='1000'%20y='150'%20width='440'%20height='110'%20rx='16'/%3e%3crect%20x='1000'%20y='290'%20width='440'%20height='110'%20rx='16'/%3e%3crect%20x='1000'%20y='430'%20width='440'%20height='110'%20rx='16'/%3e%3crect%20x='1000'%20y='570'%20width='440'%20height='110'%20rx='16'/%3e%3c/g%3e%3cg%20fill='%23cccccc'%3e%3crect%20x='1040'%20y='190'%20width='220'%20height='16'%20rx='8'/%3e%3crect%20x='1040'%20y='222'%20width='150'%20height='12'%20rx='6'/%3e%3crect%20x='1040'%20y='330'%20width='240'%20height='16'%20rx='8'/%3e%3crect%20x='1040'%20y='362'%20width='170'%20height='12'%20rx='6'/%3e%3crect%20x='1040'%20y='470'%20width='200'%20height='16'%20rx='8'/%3e%3crect%20x='1040'%20y='502'%20width='140'%20height='12'%20rx='6'/%3e%3crect%20x='1040'%20y='610'%20width='230'%20height='16'%20rx='8'/%3e%3crect%20x='1040'%20y='642'%20width='160'%20height='12'%20rx='6'/%3e%3c/g%3e%3ccircle%20cx='1370'%20cy='205'%20r='34'%20fill='%232a9d8f'/%3e%3cpath%20d='M1352%20205l13%2013%2024-26'%20stroke='%23ffffff'%20stroke-width='8'%20fill='none'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3ccircle%20cx='1370'%20cy='345'%20r='34'%20fill='%23e76f51'/%3e%3cpath%20d='M1356%20331l28%2028M1384%20331l-28%2028'%20stroke='%23ffffff'%20stroke-width='8'%20stroke-linecap='round'/%3e%3ccircle%20cx='1370'%20cy='485'%20r='34'%20fill='%23e9c46a'/%3e%3cpath%20d='M1354%20465h32l-32%2040h32z'%20stroke='%23ffffff'%20stroke-width='6'%20fill='none'%20stroke-linejoin='round'/%3e%3cpath%20d='M1370%20594l30%2012v22c0%2018-13%2030-30%2038-17-8-30-20-30-38v-22z'%20fill='%233f3d56'/%3e%3cpath%20d='M1358%20627l9%209%2016-18'%20stroke='%23ffffff'%20stroke-width='5'%20fill='none'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3ccircle%20cx='1240'%20cy='770'%20r='56'%20fill='none'%20stroke='%233f3d56'%20stroke-width='14'/%3e%3cpath%20d='M1280%20810l60%2060'%20stroke='%233f3d56'%20stroke-width='18'%20stroke-linecap='round'/%3e%3c/svg%3e)

To find broken links on your website for free, with no page limit, crawl the whole site with a free crawler that follows every link, then recheck each error by hand before you fix anything. A broken link is a link whose target answers with an error, such as 404, or does not answer at all. We crawled our own site, ndcompany.in, on 1 December 2026 with ShoutingToad, our free open-source crawler. It checked 2,082 addresses in under nine minutes and flagged 35 external links. Only 1 of them was really broken.

Key takeaways

- A full crawl of our 183-page site checked 649 internal and 1,433 external addresses in 516 seconds. Every internal address answered 200.
- 35 external addresses looked broken. After a second check by hand, 1 was a real 404. The other 34 were bot checks, rate limits, connection errors and certificate problems.
- Some servers answer a HEAD request with 404 when the page works. We saw it on three Google support pages on 1 December 2026, so confirm every error with a GET.
- A 429 means "slow down", and a 403 with a `cf-mitigated` header is a bot challenge. Neither one is a dead link.

This guide is for site owners and small teams who want every broken link found, not just the first 100 or 500 that free online checkers usually stop at. It covers the method, what a real crawl of our own site found, and how to tell a broken link from a false alarm. If you want the wider list of technical checks first, our [technical SEO checklist](https://ndcompany.in/blogs/technical-seo-checklist) covers crawling, indexing and sitemaps.

## What counts as a broken link

A broken link is any link on your pages whose target cannot be loaded. The target can be another page on your own site (an internal link), a page on another site (an external link), or a file such as an image, stylesheet or PDF. Internal links matter most, because you control both ends and visitors expect them to work. According to [Google Search Central's page on HTTP status codes](https://developers.google.com/search/docs/crawling-indexing/http-network-errors), Google's crawlers treat a 404 or 410 as a sign that the content does not exist, so a link to one leads nowhere for people and search engines alike.

**What each answer means for a link check**

| Answer | Meaning | Broken? |
| --- | --- | --- |
| 200 | The page loaded | No |
| 301, 302, 307, 308 | A redirect to another address | No, but update the link if it points to an old address |
| 404, 410 | Not found, or gone for good | Yes |
| 5xx | A server error | Maybe; check again later |
| 429 | Too many requests | No: the checker was too fast |
| 403 | Forbidden | Often a bot check; open it in a browser |
| No answer | DNS, connection, timeout or certificate failure | Maybe; check again from a browser |

## How to find broken links on your website, step by step

We use this method on our own site and on client sites. Our crawl of 183 pages took under nine minutes, plus the time to recheck and fix what it found.

1. Check Google Search Console first. Its Page indexing report lists addresses on your site that Google found answering 404, which often come from old links.
2. Crawl the whole site with a crawler that follows every internal link, checks every external link and image, and has no page cap. ShoutingToad is free and runs on Windows, macOS and Linux.
3. Sort the results into internal and external, then by status code.
4. Fix every internal 404 first: change the link, or add a 301 redirect from the old address.
5. Recheck every external error with a GET request or a normal browser before you touch it, because many are false alarms.
6. Crawl again after the fixes to confirm the count is zero.

With ShoutingToad, step 2 is one command. The desktop app does the same with a Start button and an Issues panel. The default cap is 100,000 addresses, and `--max-urls` raises it, so a free crawl is limited only by your computer's memory and your patience. In practice, set `--threads` low and add `--delay` on a small or shared server so the crawl never slows your site for visitors.

```bash
shouting-toad crawl https://ndcompany.in/ --out crawl1 --threads 4 --delay 200 --no-ai-bots

Crawled 2082 URLs in 516.2s (4 URLs/s). Health score: 84/100
1 issues, 22 warnings, 20 opportunities (474 checks run)
```

## What we found on our own site

The crawl took 516 seconds with 4 threads and a 200 millisecond delay between requests. It found 649 addresses on ndcompany.in itself, including 183 HTML pages and 431 images, and every one answered 200. We found no internal broken links and no internal redirects. That is what we expected, because our build stops if a page links to an address the site does not have. On a site without such a check, internal 404s are usually the first thing to look for.

*The top of ShoutingToad's HTML report for our crawl: 649 internal addresses, all answering 200.*

The crawl also checked 1,433 external addresses, the pages our posts cite and the profiles we link. Of those, 1,059 answered 200 straight away and 334 redirected first, which is normal for external sites. The report flagged 35 that answered with an error or not at all, linked from 19 of our pages. Because it lists each finding with its count, the external ones are easy to pick out.

*The findings list, most important first. The external 403s, no-response errors, the one 404 and the one server error are the 35 links we rechecked by hand.*

We then checked each of the 35 again on 1 December 2026, one GET request each with curl, and opened the stubborn ones in headless Chrome. Only one was really broken: a launch directory's listing page for our free [on-page checker](https://ndcompany.in/tools/rankguru), which now answers 404 to every request. The rest fell into the groups in this table, and the next section explains each cause.

**The 35 flagged external links, after a second check on 1 December 2026**

| What the crawler saw | Count | What the second check showed |
| --- | --- | --- |
| 403 Forbidden | 22 | 7 loaded with a plain GET; 15 block automated requests (9 of them with Akamai's server header) |
| No answer: connection error | 8 | All 8 loaded on their own (4 Google support pages, 3 restaurant listings, 1 app) |
| No answer: certificate error | 3 | Government sites whose certificate chain the crawler could not verify; one opened in Chrome |
| 999 (not a real status) | 1 | LinkedIn's answer to automated requests; the profile exists |
| 404 Not Found | 1 | Really broken |
| Total | 35 | 1 broken, 34 false alarms |

## False alarms: links that look broken but are not

A false alarm is a link a checker reports as broken when a person in a browser would see the page. On our site, false alarms outnumbered real broken links by 34 to 1. They come from five causes. We have met most of them in our studies, which have checked tens of thousands of sites with ShoutingToad since November 2026.

### HEAD vs GET: a 404 that is not a 404

A link checker usually sends a HEAD request first, which asks for the headers without the page, because it is faster. The HTTP standard says HEAD should behave like GET, and it even names link checking as the reason HEAD exists. According to [RFC 9110, the HTTP Semantics standard](https://www.rfc-editor.org/rfc/rfc9110.html#name-head):

> "HEAD is used to obtain metadata about the selected representation without transferring its representation data, often for the sake of testing hypertext links or finding recent modifications."
>
> IETF, RFC 9110, [HTTP Semantics, section 9.3.2 HEAD](https://www.rfc-editor.org/rfc/rfc9110.html#name-head).

Not every server follows it. On 1 December 2026 we sent a HEAD and then a GET to three Google support pages. Each one answered HEAD with 404 and GET with 200 or a redirect. A checker that trusts HEAD would report all three as broken. ShoutingToad 1.0 confirms every HEAD error with a GET before it calls a link broken, and so should any checker you use.

```bash
curl -s -o /dev/null -I -w "%{http_code}" https://support.google.com/business/answer/7091
404
curl -s -o /dev/null -w "%{http_code}" https://support.google.com/business/answer/7091
200
```

### 429 and rate limits

A 429 means the server thinks you are sending too many requests and wants you to wait. It says nothing about whether the page exists. According to [RFC 6585, which defines status 429](https://www.rfc-editor.org/rfc/rfc6585#section-4), the answer may carry a Retry-After header that says how long to wait. Google treats it the same way for its own crawler:

> "Google's crawlers treat the 429 status code as a signal that the server is overloaded, and it's considered a server error."
>
> Google Search Central, [How HTTP status codes, and network and DNS errors affect Google Search](https://developers.google.com/search/docs/crawling-indexing/http-network-errors).

For example, a Shopify store we audited in November 2026 answered 429 with `Retry-After: 60` to 49 of its 2,508 addresses, even at one request every 2.5 seconds. ShoutingToad 1.0 never counts a 429 as broken. It waits and retries twice, but it caps the wait at 30 seconds, so a few addresses on a strict server can still end the crawl at 429. Recheck those later, one at a time. Our own crawl met a gentler version of the same thing: four Google support pages dropped the connection with an HTTP/2 error that named "excessive load", and all four answered 200 when we fetched them again alone.

### Bot checks: 403s from Cloudflare, Akamai and others

Many large sites put a bot check in front of their pages, and a crawler is a bot. Cloudflare's challenge page answers with a 403 and a header that says so. According to [Cloudflare's documentation on detecting a challenge page](https://developers.cloudflare.com/cloudflare-challenges/challenge-types/challenge-pages/detect-response/), the response carries `cf-mitigated: challenge`. ShoutingToad 1.0 lists that 403 but never counts it as a broken link. Other services give no such sign. In our crawl, nine 403s came from servers that send Akamai's server header, including six pages of the US Federal Trade Commission. A plain GET got a 404 from the same FTC pages, though we read one of them normally the same day. In other words, a bot check can even answer 404. Open any 403 in your own browser before you remove the link, and never try to get past the check with a faked browser.

### Connection errors and certificates

Eleven of our flagged links got no answer at all. Eight were connection errors that cleared on a second try. Three were Indian government sites whose security certificate the crawler could not verify, because the server did not send the full certificate chain. Even so, one of the three opened normally in Chrome. These are worth a second look, but they are rarely dead links.

### Odd status codes

Some sites invent their own answers. LinkedIn answered our crawler with 999, which is not a status in the HTTP standard, and the profile behind it exists. TikTok's advertising site answered 451, "Unavailable For Legal Reasons", to our requests from India, so the same link may work in another country. Four European Union law pages also answered 202 to the crawler, and the one we rechecked answered 200 to a plain request. Treat any code you do not recognise as "check by hand".

## Internal vs external broken links

The main difference is who can fix them. An internal broken link is your own mistake, and you fix it in minutes: correct the link, or redirect the old address with a 301. An external one depends on someone else's site, which may move a page, close down or block bots for a day. Specifically, fix internal 404s at once, and recheck external errors before you change anything. For an external page that has really gone, link to its new address, a replacement source or an archived copy, or remove the link.

## How to fix each kind of broken link

**How to fix each kind of broken link**

| What you found | What to do |
| --- | --- |
| Internal link to a 404 | Correct the link. If the page moved, also add a 301 from the old address. |
| Internal link to a redirect | Point the link at the final address, so visitors skip a hop. |
| Missing image or file | Restore the file, or change the address in the page. |
| External 404 or 410 | Find the new address, use another source, or remove the link. |
| External 403, 429, 999 or no answer | Open it in a browser first. Leave it if it loads. |

After the fixes, crawl again and compare the two runs, because a fix can break something else. If you would rather we did it, our [SEO service](https://ndcompany.in/services/seo-services) includes a full crawl and a fix list, and our [free SEO audit](https://ndcompany.in/blogs/free-seo-audit-how-it-works) shows what we check first. For a whole site rebuilt with working links from the start, see our [website design and development service](https://ndcompany.in/services/website-design-development).

ShoutingToad is free and open source under the AGPL-3.0 licence, and its [project page](https://ndcompany.in/open-source/shoutingtoad) has the downloads, the 474 checks it runs and the source code. You can run the same crawl on your own site with the command above.

## Questions people ask

### How do I find broken links on my website for free?

Use Google Search Console's Page indexing report for 404s Google already knows, then crawl the whole site with a free crawler such as ShoutingToad. Its default cap is 100,000 addresses, which you can raise, and it checked our 2,082 addresses in 516 seconds on 1 December 2026.

### Are broken links bad for SEO?

They waste a visitor's click and a crawler's request. Google Search Central says it does not process newly found 404 pages, so a broken internal link leads search engines nowhere. Fix internal ones first; a few broken external links matter less.

### Why does my link checker report links that work?

Usually because the other site blocked the checker, not the reader. In our crawl, 34 of 35 flagged external links were false alarms: bot checks answering 403, rate limits, connection errors, certificate problems and a 999 from LinkedIn. Open each one in a browser before you change it.

### Why does a link show 404 in a checker but open in my browser?

The checker probably sent a HEAD request, and some servers answer HEAD with 404 even when the page exists. Three Google support pages did this on 1 December 2026. A good checker confirms every error with a GET, which is what a browser sends.

### How often should I check for broken links?

After every redesign or site move, and every few months otherwise, more often on a site that links out a lot. Our own build blocks internal broken links on every deploy, and we recheck external links with a full crawl, which took under nine minutes for 2,082 addresses.

## Our methodology

We built ShoutingToad 1.0.0 from its source code and crawled ndcompany.in on 1 December 2026 from a Windows PC in India, with 4 threads, a 200 millisecond delay and the default settings otherwise, including external link checks. We took the counts from its `internal.csv` and `issue_urls.csv` exports. We then rechecked each of the 35 flagged external addresses the same day with one GET request each in curl, and opened the ones that still failed in headless Chrome. The HEAD and GET test used three Google support pages. The 429 figures come from a ShoutingToad crawl of a Shopify store in November 2026.

### Limitations of this data

One crawl of one site on one day is a small sample, and our site has no internal broken links by design, so it shows the external side better than the internal one. A site that blocks a crawler may also block it differently tomorrow, from another country or at another speed. However, every count above comes from a real crawl and a real recheck, and anyone can repeat the crawl with the same command.

- [Technical SEO](https://ndcompany.in/tags/technical-seo)
- [SEO audits](https://ndcompany.in/tags/seo-audits)

## Share this post

- [Share on X](https://twitter.com/intent/tweet?text=How%20to%20find%20broken%20links%20on%20your%20website%2C%20free%2C%20with%20no%20page%20limit&url=https%3A%2F%2Fndcompany.in%2Fblogs%2Ffind-broken-links&via=NDCoofficial)
- [Share on Facebook](https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fndcompany.in%2Fblogs%2Ffind-broken-links)
- [Share on LinkedIn](https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fndcompany.in%2Fblogs%2Ffind-broken-links)
- [Share on WhatsApp](https://wa.me/?text=How%20to%20find%20broken%20links%20on%20your%20website%2C%20free%2C%20with%20no%20page%20limit%20https%3A%2F%2Fndcompany.in%2Fblogs%2Ffind-broken-links)
- [Share on Telegram](https://t.me/share/url?url=https%3A%2F%2Fndcompany.in%2Fblogs%2Ffind-broken-links&text=How%20to%20find%20broken%20links%20on%20your%20website%2C%20free%2C%20with%20no%20page%20limit)
- [Share on Reddit](https://www.reddit.com/submit?url=https%3A%2F%2Fndcompany.in%2Fblogs%2Ffind-broken-links&title=How%20to%20find%20broken%20links%20on%20your%20website%2C%20free%2C%20with%20no%20page%20limit)
- [Share on Threads](https://www.threads.net/intent/post?text=How%20to%20find%20broken%20links%20on%20your%20website%2C%20free%2C%20with%20no%20page%20limit%20https%3A%2F%2Fndcompany.in%2Fblogs%2Ffind-broken-links)
- [Share on Bluesky](https://bsky.app/intent/compose?text=How%20to%20find%20broken%20links%20on%20your%20website%2C%20free%2C%20with%20no%20page%20limit%20https%3A%2F%2Fndcompany.in%2Fblogs%2Ffind-broken-links)
- [Share on Pinterest](https://www.pinterest.com/pin/create/button/?url=https%3A%2F%2Fndcompany.in%2Fblogs%2Ffind-broken-links&media=https%3A%2F%2Fndcompany.in%2Fassets%2Fblog%2Ffind-broken-links-16x9.png&description=How%20to%20find%20broken%20links%20on%20your%20website%2C%20free%2C%20with%20no%20page%20limit)
- [Share by email](mailto:?subject=How%20to%20find%20broken%20links%20on%20your%20website%2C%20free%2C%20with%20no%20page%20limit&body=How%20to%20find%20broken%20links%20on%20your%20website%20free%2C%20with%20no%20page%20limit%3A%20a%20full%20crawl%20of%20our%20own%20site%2C%20what%20it%20found%2C%20and%20the%20false%20alarms%20to%20ignore.%0A%0Ahttps%3A%2F%2Fndcompany.in%2Fblogs%2Ffind-broken-links)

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
      "@id": "https://ndcompany.in/blogs/find-broken-links#article",
      "headline": "How to find broken links on your website, free, with no page limit",
      "description": "How to find broken links on your website free, with no page limit: a full crawl of our own site, what it found, and the false alarms to ignore.",
      "image": [
        {
          "@type": "ImageObject",
          "url": "https://ndcompany.in/assets/blog/find-broken-links-16x9.png",
          "width": 1200,
          "height": 675
        },
        {
          "@type": "ImageObject",
          "url": "https://ndcompany.in/assets/blog/find-broken-links-4x3.png",
          "width": 1200,
          "height": 900
        },
        {
          "@type": "ImageObject",
          "url": "https://ndcompany.in/assets/blog/find-broken-links-1x1.png",
          "width": 1200,
          "height": 1200
        }
      ],
      "datePublished": "2026-12-05T00:00:00+05:30",
      "dateModified": "2026-12-05T00:00:00+05:30",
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
        "@id": "https://ndcompany.in/blogs/find-broken-links#webpage"
      },
      "isPartOf": {
        "@id": "https://ndcompany.in/blogs#blog"
      },
      "articleSection": "SEO",
      "keywords": "Technical SEO, SEO audits",
      "genre": "Guide",
      "wordCount": 2586,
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
      "@id": "https://ndcompany.in/blogs/find-broken-links#webpage",
      "url": "https://ndcompany.in/blogs/find-broken-links",
      "name": "Find Broken Links on Your Website Free, No Limit | N&D Co.",
      "description": "How to find broken links on your website free, with no page limit: a full crawl of our own site, what it found, and the false alarms to ignore.",
      "isPartOf": {
        "@id": "https://ndcompany.in/#website"
      },
      "breadcrumb": {
        "@id": "https://ndcompany.in/blogs/find-broken-links#breadcrumb"
      },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://ndcompany.in/assets/blog/find-broken-links-16x9.png",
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
      "@id": "https://ndcompany.in/blogs/find-broken-links#breadcrumb",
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
          "name": "Find broken links"
        }
      ]
    }
  ]
}
```
