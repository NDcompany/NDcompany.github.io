---
title: "Hide Email Address From Spammers: 16 Ways Tested | N&D Co."
description: "We tested 16 ways to hide an email address on a website with our own crawler and a headless browser. Which ones bots read, and what we would use."
url: "https://ndcompany.in/blogs/hide-email-address-from-spammers"
type: "BlogPosting"
author: "Nakshatra Ranjan Saha"
published: "2026-12-07T00:00:00+05:30"
modified: "2026-12-07T00:00:00+05:30"
image: "https://ndcompany.in/assets/blog/hide-email-address-from-spammers-16x9.png"
---

[Websites](https://ndcompany.in/blogs/topic/websites) · Guide

# How to hide your email address from spam bots: 16 methods tested

A contact form is the only method that puts no address on the page. We tested 16 ways to show an email address against our open-source crawler and a headless browser: 10 leaked to one, 7 to the other, and only 3 beat both.

By [Nakshatra Ranjan Saha](https://ndcompany.in/team/nakshatra-ranjan-saha), Founder, CEO & Managing Director

Published 7 December 2026

12 min read

![Illustration of a small robot with coral eyes scanning a web page of five rows, three marked with coral crosses and two with teal ticks, beside an envelope and a padlock](data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%201600%20900'%3e%3cpath%20d='M80%20812h1440'%20stroke='%23e6e6e6'%20stroke-width='4'%20fill='none'/%3e%3crect%20x='560'%20y='110'%20width='640'%20height='680'%20rx='22'%20fill='%23090814'/%3e%3crect%20x='580'%20y='130'%20width='600'%20height='640'%20rx='12'%20fill='%23ffffff'/%3e%3cg%20fill='%23cccccc'%3e%3ccircle%20cx='616'%20cy='164'%20r='10'/%3e%3ccircle%20cx='650'%20cy='164'%20r='10'/%3e%3ccircle%20cx='684'%20cy='164'%20r='10'/%3e%3c/g%3e%3cg%20fill='%23f2f2f2'%20stroke='%23d6d6e3'%20stroke-width='3'%3e%3crect%20x='620'%20y='210'%20width='520'%20height='92'%20rx='14'/%3e%3crect%20x='620'%20y='322'%20width='520'%20height='92'%20rx='14'/%3e%3crect%20x='620'%20y='434'%20width='520'%20height='92'%20rx='14'/%3e%3crect%20x='620'%20y='546'%20width='520'%20height='92'%20rx='14'/%3e%3crect%20x='620'%20y='658'%20width='520'%20height='92'%20rx='14'/%3e%3c/g%3e%3cg%20fill='none'%20stroke-width='9'%3e%3ccircle%20cx='672'%20cy='256'%20r='22'%20stroke='%23e76f51'/%3e%3ccircle%20cx='672'%20cy='368'%20r='22'%20stroke='%23e76f51'/%3e%3ccircle%20cx='672'%20cy='480'%20r='22'%20stroke='%232a9d8f'/%3e%3ccircle%20cx='672'%20cy='592'%20r='22'%20stroke='%23e76f51'/%3e%3ccircle%20cx='672'%20cy='704'%20r='22'%20stroke='%232a9d8f'/%3e%3c/g%3e%3cg%20fill='%23cccccc'%3e%3crect%20x='720'%20y='246'%20width='250'%20height='20'%20rx='10'/%3e%3crect%20x='720'%20y='358'%20width='210'%20height='20'%20rx='10'/%3e%3crect%20x='720'%20y='582'%20width='230'%20height='20'%20rx='10'/%3e%3c/g%3e%3cg%20fill='%233f3d56'%3e%3crect%20x='720'%20y='470'%20width='80'%20height='20'%20rx='10'/%3e%3crect%20x='812'%20y='470'%20width='60'%20height='20'%20rx='10'/%3e%3crect%20x='884'%20y='470'%20width='90'%20height='20'%20rx='10'/%3e%3crect%20x='720'%20y='686'%20width='200'%20height='36'%20rx='6'/%3e%3c/g%3e%3cpath%20d='M732%20704l20%2010%2020-10'%20stroke='%23ffffff'%20stroke-width='4'%20fill='none'/%3e%3cg%20stroke='%23e76f51'%20stroke-width='7'%20stroke-linecap='round'%3e%3cpath%20d='M1060%20236l40%2040M1100%20236l-40%2040M1060%20348l40%2040M1100%20348l-40%2040M1060%20572l40%2040M1100%20572l-40%2040'/%3e%3c/g%3e%3cg%20stroke='%232a9d8f'%20stroke-width='7'%20fill='none'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M1060%20482l16%2016%2028-32M1060%20706l16%2016%2028-32'/%3e%3c/g%3e%3cg%20fill='%233f3d56'%3e%3crect%20x='140'%20y='330'%20width='230'%20height='180'%20rx='40'/%3e%3crect%20x='250'%20y='270'%20width='10'%20height='64'/%3e%3ccircle%20cx='255'%20cy='262'%20r='16'/%3e%3crect%20x='170'%20y='510'%20width='40'%20height='120'%20rx='14'/%3e%3crect%20x='300'%20y='510'%20width='40'%20height='120'%20rx='14'/%3e%3c/g%3e%3cg%20fill='%23ffffff'%3e%3ccircle%20cx='210'%20cy='410'%20r='24'/%3e%3ccircle%20cx='300'%20cy='410'%20r='24'/%3e%3c/g%3e%3cg%20fill='%23e76f51'%3e%3ccircle%20cx='210'%20cy='410'%20r='10'/%3e%3ccircle%20cx='300'%20cy='410'%20r='10'/%3e%3c/g%3e%3cpath%20d='M370%20400c80-10%20120-60%20190-80M370%20440c80%2020%20140%2060%20200%2070'%20stroke='%23ccc'%20stroke-width='5'%20stroke-dasharray='2%2016'%20stroke-linecap='round'%20fill='none'/%3e%3cpath%20d='M1320%20330h220v170h-220z'%20fill='%23e6e6e6'/%3e%3cpath%20d='M1320%20330l110%2090%20110-90'%20stroke='%233f3d56'%20stroke-width='7'%20fill='none'%20stroke-linejoin='round'/%3e%3cpath%20d='M1380%20560h100v-50a50%2050%200%200%200-100%200z'%20fill='none'%20stroke='%23333446'%20stroke-width='14'/%3e%3crect%20x='1360'%20y='560'%20width='140'%20height='110'%20rx='14'%20fill='%23333446'/%3e%3ccircle%20cx='1430'%20cy='608'%20r='14'%20fill='%23ffffff'/%3e%3cpath%20d='M1430%20612v26'%20stroke='%23ffffff'%20stroke-width='8'%20stroke-linecap='round'/%3e%3c/svg%3e)

The best way to hide your email address from spammers is a contact form, because a form puts no address on the page at all. If you must show one, the methods that work are the ones a bot cannot undo without seeing the page as a person does. We tested 16 ways of showing an address on a test page on 1 December 2026. Our own open-source crawler, MailGrab, found 10 of them. A headless Chrome reading the finished page found 7. Only 3 methods were missed by both.

Key takeaways

- A crawler that reads page source found 10 of 16 placements in our test, including addresses in an HTML comment, in structured data and in image alt text.
- A headless browser found 7 of 16, including the address JavaScript built and the one written in HTML entities, which fooled the source reader.
- 3 of 16 beat both readers: a contact form, an image with a plain description as its alt text, and reversed text flipped back by CSS. Two of those 3 hurt real visitors.
- No method stops a bot that reads pages like a person. A role address such as hello@ and a good spam filter do most of the work.

This guide is for business owners and developers who put a contact address on their website and now get spam to it. Every test below ran on a page we built for the purpose, on our own computer, using addresses at the reserved .test domain that cannot receive mail. We never point MailGrab at a site we do not own, and you should not either.

## How spam bots find email addresses on a website

A spam bot is a program that fetches web pages and copies out anything shaped like an email address. The simplest kind downloads the HTML source of a page and searches it with a pattern for text, then an @, then a domain. It also reads every `mailto:` link. Smarter ones decode common tricks, such as "name at domain dot com". The most capable run a real browser, so they see the page after JavaScript has run, exactly as a visitor does. In 2026, running a headless browser is free and takes a few lines of code, so you should assume some bots do.

Harvesting is also against the law in some places. For example, the US CAN-SPAM Act treats it as an aggravated violation. According to the [FTC's CAN-SPAM compliance guide for business](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business), the law sets criminal penalties for:

> "harvesting email addresses or generating them through a dictionary attack"
>
> Federal Trade Commission, [CAN-SPAM Act: A Compliance Guide for Business](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business).

That does not stop people who send spam from abroad, so the practical question is which methods still make the address hard to collect.

## The test: 16 ways to show one address

Our test page is a single HTML file with a table of 16 rows. Each row shows one address in one way, and each address has its own name, such as plain@hide.test or script@hide.test, so we could tell which method leaked. We served it from our own computer with Python's built-in web server, at 127.0.0.1, so it was never on the internet. The .test domain is reserved for testing by [RFC 2606](https://www.rfc-editor.org/rfc/rfc2606), so publishing these addresses here sends no spam to anyone.

*The test page as a visitor sees it, 1 December 2026. Rows 14 and 15 show nothing, because the address sits in the page source only.*

The 16 methods are the ones the top guides recommend, plus four ways an address leaks by accident. For example, row 4 is a `mailto:` link written entirely in HTML entities, the kind several of the guides we read suggest. Row 13 copies the markup that Cloudflare's email obfuscation writes into a page. Row 15 is the `email` field of an Organization in JSON-LD structured data, which a theme or plugin can add to every page without you noticing.

## Which methods MailGrab found

MailGrab is a free, open-source email crawler in Python that our founder wrote. It is built for checking which addresses your own website exposes. Its [open-source project page](https://ndcompany.in/open-source/mailgrab) explains how it works. It reads the HTML source of each page, searches it for addresses, reads `mailto:` links, and decodes two common tricks: words such as [at] and [dot], and Cloudflare's encoded form. We ran it from its GitHub repository (version 2.0.0) on Python 3.13, limited to 5 pages on the same host with half a second between requests.

*MailGrab's run on the test page, unchanged apart from the banner and the system details it prints at the end. The second URL is the link in Cloudflare's markup, which the local server answered with a 404.*

We found that MailGrab listed 10 of the 16 placements. One of them came out as percent%40hide.test, because the link used %40 in place of the @. That is not real protection, since decoding %40 takes one line in any language. The table below lists every method, what MailGrab found, and what the second reader in the next section found.

**Which methods each reader found, test of 1 December 2026**

| Method | MailGrab (page source) | Headless Chrome (finished page) |
| --- | --- | --- |
| Plain text | Found | Found |
| mailto: link | Found | Found |
| HTML entities in the text | Missed | Found |
| HTML entities in a mailto: link | Found | Found |
| Percent-encoded mailto: link | Found, as %40 | Found |
| Words: at and dot | Found | Missed |
| Brackets: [at] and [dot] | Found | Missed |
| Hidden decoy text inside | Missed | Found |
| Reversed text, flipped by CSS | Missed | Missed |
| Built by JavaScript | Missed | Found |
| Image, descriptive alt text | Missed | Missed |
| Image, address in the alt text | Found | Missed |
| Cloudflare's obfuscation markup | Found, decoded | Missed here (see below) |
| Left in an HTML comment | Found | Missed |
| In structured data (JSON-LD) | Found | Missed |
| Contact form, no address | Nothing to find | Nothing to find |

MailGrab saves the same results as a CSV file, one row for each address and the page it was found on. This is the start of the `_emails.csv` it wrote:

```plaintext
email,found_on_url
brackets@hide.test,http://127.0.0.1:8765/
cloudflare@hide.test,http://127.0.0.1:8765/
comment@hide.test,http://127.0.0.1:8765/
entityhref@hide.test,http://127.0.0.1:8765/
imagealt@hide.test,http://127.0.0.1:8765/
```

## Page source vs a headless browser: two kinds of bot

A source reader and a browser see different things, so we also opened the same page in headless Chrome on 1 December 2026. Our short script took the text the finished page shows, plus every `mailto:` link, and ran the same address pattern over it. It found 7 of the 16. In contrast to MailGrab, it caught the address JavaScript built, the entity-encoded text and the hidden decoy. However, it missed everything that never reaches the visible text: comments, structured data and alt text.

The main difference is when each reader looks. A source reader sees the file the server sends, so anything assembled later stays hidden from it. A browser sees the page after the HTML has been decoded and every script has run, so tricks that only change the source fall apart. A bot that does both, which is not hard to write, would have found 13 of our 16 placements. Therefore, judge a method by the stronger of the two readers, not the weaker.

The Cloudflare row needs care. Our copy of its markup had no decoder, so Chrome showed only "[email protected]". On a real site the decoder runs in the browser. According to [Cloudflare's documentation on email address obfuscation](https://developers.cloudflare.com/waf/tools/scrape-shield/email-address-obfuscation/), the feature adds a small script to the page that turns the address back into text for visitors:

> "Cloudflare injects a small decode script (email-decode.min.js) into the page using the defer attribute."
>
> Cloudflare Docs, [Email Address Obfuscation](https://developers.cloudflare.com/waf/tools/scrape-shield/email-address-obfuscation/).

So a headless browser on a Cloudflare site would most likely read the decoded address, and MailGrab decoded it without a browser at all. The same page also says Cloudflare leaves addresses inside `script` and `head` tags alone, which means a JSON-LD email field stays readable with the feature on.

## Method by method: what works and what it costs

### Plain text and mailto: links

Plain text is what every bot looks for first, and a `mailto:` link is just as easy to read. Both readers found both. Encoding the link in HTML entities or %40 changed nothing in our test, because a page parser decodes entities before anything else. These are still the friendliest options for people, since a visitor can tap the link on a phone. That trade-off is why we accept some spam on ours and filter it.

### Words, brackets and entities

"name at domain dot com" and "name [at] domain [dot] com" fooled our browser reader only because it used a plain pattern. MailGrab decodes both, and a harvester only needs two more patterns to do the same. Entities in the text worked the other way round: they hid the address from the source search, yet the browser showed it in full. In practice, none of these three is worth the cost of a visitor having to retype the address.

### JavaScript and hidden decoys

Building the address with JavaScript, or hiding a decoy word inside it with CSS, beat MailGrab in our test. A headless browser read both, because it runs the script and leaves out hidden text. The JavaScript address also disappears for anyone who has JavaScript turned off. We found that they stop the simplest source-reading bots only.

### Images and reversed text

An image of the address, with a plain description as its alt text, beat both readers. However, it is also unreadable for screen reader users and cannot be copied or tapped. According to [MDN's guide to the WCAG perceivable criteria](https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Understanding_WCAG/Perceivable), success criterion 1.4.5 says images should not present content where text would do the job, and our [study of small business website accessibility](https://ndcompany.in/blogs/small-business-website-accessibility-study) shows how often images already lack good alt text. Putting the address in the alt text, the "accessible" fix, leaked it to MailGrab straight away.

Reversed text flipped back by CSS also beat both readers, but at a cost we measured. When we selected the text in Chrome and checked what would be copied, it came out backwards as tset.edih@desrever, and the accessibility tree, which screen readers use, held the same backwards text. A visitor who copies the address gets a wrong one, and a screen reader reads gibberish. The row looks fine on screen, so the problem is easy to miss.

### Accidental leaks: comments, structured data and alt text

Three of the addresses MailGrab found were never meant to be shown at all. An old address left in an HTML comment, an `email` field in structured data, and an address typed into an image's alt text are all in the source, so any source reader takes them. These leaks are the ones site owners miss, because nothing appears on the page. If you have hidden your visible address carefully, check your theme's JSON-LD and your page source for the same address before you trust the result.

## What we recommend, and what we do

No method in our test stopped both kinds of bot without hurting real visitors. So we would not spend long on obfuscation. In practice, these five steps do more:

1. Publish a role address, such as hello@ or info@, rather than a person's own address, so spam lands somewhere you can filter and change.
2. Offer a contact form next to it, with server-side spam checks, for visitors who prefer one.
3. Leave the address as a working `mailto:` link, so people on phones can tap it.
4. Check your page source, structured data and alt text for addresses you did not mean to publish.
5. Run a check on your own site now and then, to see what a crawler sees.

That is what we do on ndcompany.in. We publish one address, hello@ndcompany.in, in plain text on every page. On 24 November 2026 MailGrab read 30 pages of our site and found that address and no other, which is what we intended. We also keep Cloudflare's email obfuscation switched off, because its decoder script is blocked by our Content-Security-Policy, which lets only our own scripts run. Our [study of Dutch website security headers](https://ndcompany.in/blogs/dutch-website-security) explains what that policy does. If a phishing or "partnership" email does reach your inbox, our guides to the [Quatgio scam email](https://ndcompany.in/blogs/quatgio-scam-email) and to [unsolicited Shopify expert offers](https://ndcompany.in/blogs/shopify-expert-email-offers) show how to spot one.

## Using MailGrab responsibly

MailGrab is meant for one job: checking which addresses your own websites, or a client's with permission, expose. An email address that belongs to a person is personal data under laws such as India's DPDP Act 2023 and the EU's GDPR, and a published address is not consent to be emailed. Run it with a delay, on the same domain, and keep the results only as long as you need them. The [MailGrab page](https://ndcompany.in/open-source/mailgrab) has a full responsible use section with links to the laws, and it is not legal advice.

If you would rather have someone check your site for you, our [SEO service](https://ndcompany.in/services/seo-services) covers page source, structured data and crawl checks like these. We also fix what we find through our [website design and development service](https://ndcompany.in/services/website-design-development). For a whole-site crawl you can run yourself, our guide on how to [find broken links on your website for free](https://ndcompany.in/blogs/find-broken-links) shows a crawler at work on our own site.

## Questions people ask

### Does email obfuscation still work in 2026?

Partly. In our December 2026 test, tricks that change only the page source stopped MailGrab but not a headless browser, and tricks that change only the visible text did the reverse. Only 3 of 16 methods beat both, and two of those hurt real visitors.

### What is the best way to hide an email address on a website?

A contact form, because it puts no address on the page. If you need a visible address, use a role address such as hello@ and filter the spam, rather than an image or reversed text that screen reader users cannot read or copy.

### Does Cloudflare's email obfuscation stop spam bots?

It stops bots that only search page source for plain addresses. MailGrab decodes its format, and the decoder script it adds reveals the address to any headless browser. Cloudflare's documentation also says it leaves addresses inside script and head tags alone, which includes JSON-LD.

### Is a mailto link safe from spammers?

No. Both readers in our test found the plain mailto link, the one written in HTML entities and the one using %40. A mailto link is still worth having for visitors on phones, so we keep ours and rely on a spam filter.

### How can I check which email addresses my site shows?

Search your page source for "@", including structured data and alt text, or run a crawler such as MailGrab against your own site only. On 24 November 2026 it read 30 of our pages and listed every address with the page it was on.

## Our methodology

We tested on 1 December 2026 on a Windows PC. The test page was one HTML file with 16 rows, built by us and served only on 127.0.0.1 with Python's built-in server, using addresses at the reserved .test domain. We ran MailGrab from its GitHub repository (version 2.0.0, Python 3.13) with a depth of 5 pages, the same domain only and a 0.5 second delay. The second reader was headless Chrome, driven by a short script of our own that took the page's visible text and its mailto links after loading, and searched them with the same address pattern MailGrab uses.

### Limitations of this test

MailGrab is one simple crawler and our browser script is another, so "missed by both" does not mean safe. A bot could read images with text recognition, decode words and comments, or run Cloudflare's decoder, and some harvesters do. The test used 16 rows on one page, not real sites, and our copy of Cloudflare's markup had no decoder script. Although the results show which methods are weak, they cannot prove any method strong.

- [Website security](https://ndcompany.in/tags/website-security)
- [Web accessibility](https://ndcompany.in/tags/web-accessibility)

## Share this post

- [Share on X](https://twitter.com/intent/tweet?text=How%20to%20hide%20your%20email%20address%20from%20spam%20bots%3A%2016%20methods%20tested&url=https%3A%2F%2Fndcompany.in%2Fblogs%2Fhide-email-address-from-spammers&via=NDCoofficial)
- [Share on Facebook](https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fndcompany.in%2Fblogs%2Fhide-email-address-from-spammers)
- [Share on LinkedIn](https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fndcompany.in%2Fblogs%2Fhide-email-address-from-spammers)
- [Share on WhatsApp](https://wa.me/?text=How%20to%20hide%20your%20email%20address%20from%20spam%20bots%3A%2016%20methods%20tested%20https%3A%2F%2Fndcompany.in%2Fblogs%2Fhide-email-address-from-spammers)
- [Share on Telegram](https://t.me/share/url?url=https%3A%2F%2Fndcompany.in%2Fblogs%2Fhide-email-address-from-spammers&text=How%20to%20hide%20your%20email%20address%20from%20spam%20bots%3A%2016%20methods%20tested)
- [Share on Reddit](https://www.reddit.com/submit?url=https%3A%2F%2Fndcompany.in%2Fblogs%2Fhide-email-address-from-spammers&title=How%20to%20hide%20your%20email%20address%20from%20spam%20bots%3A%2016%20methods%20tested)
- [Share on Threads](https://www.threads.net/intent/post?text=How%20to%20hide%20your%20email%20address%20from%20spam%20bots%3A%2016%20methods%20tested%20https%3A%2F%2Fndcompany.in%2Fblogs%2Fhide-email-address-from-spammers)
- [Share on Bluesky](https://bsky.app/intent/compose?text=How%20to%20hide%20your%20email%20address%20from%20spam%20bots%3A%2016%20methods%20tested%20https%3A%2F%2Fndcompany.in%2Fblogs%2Fhide-email-address-from-spammers)
- [Share on Pinterest](https://www.pinterest.com/pin/create/button/?url=https%3A%2F%2Fndcompany.in%2Fblogs%2Fhide-email-address-from-spammers&media=https%3A%2F%2Fndcompany.in%2Fassets%2Fblog%2Fhide-email-address-from-spammers-16x9.png&description=How%20to%20hide%20your%20email%20address%20from%20spam%20bots%3A%2016%20methods%20tested)
- [Share by email](mailto:?subject=How%20to%20hide%20your%20email%20address%20from%20spam%20bots%3A%2016%20methods%20tested&body=We%20tested%2016%20ways%20to%20hide%20an%20email%20address%20on%20a%20website%20with%20our%20own%20crawler%20and%20a%20headless%20browser.%20Which%20ones%20bots%20read%2C%20and%20what%20we%20would%20use.%0A%0Ahttps%3A%2F%2Fndcompany.in%2Fblogs%2Fhide-email-address-from-spammers)

![Nakshatra Ranjan Saha, founder of N&D Co.](https://ndcompany.in/assets/images/team/nakshatra-ranjan-saha-head-112.webp)

[Nakshatra Ranjan Saha](https://ndcompany.in/team/nakshatra-ranjan-saha)

Founder, CEO & Managing Director of N&D Co., a brand and growth agency in Barrackpore, Kolkata. Nakshatra has more than 5 years of freelance experience in code and writing, since January 2021, has worked in SEO since July 2025 and writes our guides on SEO, websites and branding.

Our monthly newsletter

One email a month: our newest study, new guides and free tools. Unsubscribe any time.

## Keep reading

Websites

Guide · 23 Dec 2026

### [How much does Shopify cost per month? Plans, fees and 25,572 apps](https://ndcompany.in/blogs/shopify-monthly-cost)

Shopify Basic is a $39-a-month plan in the US, and card fees start at 2.9% + 30 cents. The middle paid app starts at $9.99. We read 25,572 app pages in the Shopify App Store and every theme price to show the real monthly bill.

Read the guide

Websites

Insight · 13 Dec 2026

### [How secure is your website? What 76,158 homepages show](https://ndcompany.in/blogs/website-security-study)

Website security is the set of protections a site gives its visitors. In November 2026 we read 76,158 homepages: 88% load over HTTPS, yet 47% send none of six security headers, and the platform is the biggest factor, from 0.2% of Wix sites to 62% of WordPress sites.

Read the post

Websites

Guide · 9 Dec 2026

### [How to stop contact form spam: what 31,017 website forms use](https://ndcompany.in/blogs/contact-form-spam)

In November 2026 we read 76,158 random homepages: 40.7% have a form, and only 14.1% of those load a captcha script. A hidden trap field is the first fix, and this is what we built for our own form on a static site.

Read the guide

[More on Websites](https://ndcompany.in/blogs/topic/websites)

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
      "@id": "https://ndcompany.in/blogs/hide-email-address-from-spammers#article",
      "headline": "How to hide your email address from spam bots: 16 methods tested",
      "description": "We tested 16 ways to hide an email address on a website with our own crawler and a headless browser. Which ones bots read, and what we would use.",
      "image": [
        {
          "@type": "ImageObject",
          "url": "https://ndcompany.in/assets/blog/hide-email-address-from-spammers-16x9.png",
          "width": 1200,
          "height": 675
        },
        {
          "@type": "ImageObject",
          "url": "https://ndcompany.in/assets/blog/hide-email-address-from-spammers-4x3.png",
          "width": 1200,
          "height": 900
        },
        {
          "@type": "ImageObject",
          "url": "https://ndcompany.in/assets/blog/hide-email-address-from-spammers-1x1.png",
          "width": 1200,
          "height": 1200
        }
      ],
      "datePublished": "2026-12-07T00:00:00+05:30",
      "dateModified": "2026-12-07T00:00:00+05:30",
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
        "@id": "https://ndcompany.in/blogs/hide-email-address-from-spammers#webpage"
      },
      "isPartOf": {
        "@id": "https://ndcompany.in/blogs#blog"
      },
      "articleSection": "Websites",
      "keywords": "Website security, Web accessibility",
      "genre": "Guide",
      "wordCount": 2585,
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
      "@id": "https://ndcompany.in/blogs/hide-email-address-from-spammers#webpage",
      "url": "https://ndcompany.in/blogs/hide-email-address-from-spammers",
      "name": "Hide Email Address From Spammers: 16 Ways Tested | N&D Co.",
      "description": "We tested 16 ways to hide an email address on a website with our own crawler and a headless browser. Which ones bots read, and what we would use.",
      "isPartOf": {
        "@id": "https://ndcompany.in/#website"
      },
      "breadcrumb": {
        "@id": "https://ndcompany.in/blogs/hide-email-address-from-spammers#breadcrumb"
      },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://ndcompany.in/assets/blog/hide-email-address-from-spammers-16x9.png",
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
      "@id": "https://ndcompany.in/blogs/hide-email-address-from-spammers#breadcrumb",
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
          "name": "Websites",
          "item": "https://ndcompany.in/blogs/topic/websites"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Hide your email address"
        }
      ]
    }
  ]
}
```
