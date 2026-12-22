---
title: "Stop Contact Form Spam Without Annoying People | N&D Co."
description: "We checked 76,158 homepages: 31,017 have a form and only 14% of those load a captcha. How to stop contact form spam without a puzzle, from our own form."
url: "https://ndcompany.in/blogs/contact-form-spam"
type: "BlogPosting"
author: "Nakshatra Ranjan Saha"
published: "2026-12-09T00:00:00+05:30"
modified: "2026-12-09T00:00:00+05:30"
image: "https://ndcompany.in/assets/blog/contact-form-spam-16x9.png"
---

[Websites](https://ndcompany.in/blogs/topic/websites) · Guide

# How to stop contact form spam: what 31,017 website forms use

In November 2026 we read 76,158 random homepages: 40.7% have a form, and only 14.1% of those load a captcha script. A hidden trap field is the first fix, and this is what we built for our own form on a static site.

By [Nakshatra Ranjan Saha](https://ndcompany.in/team/nakshatra-ranjan-saha), Founder, CEO & Managing Director

Published 9 December 2026

18 min read

![Illustration of a website contact form with a crossed-out hidden field, two small robots turned away by a shield with a tick, and an inbox tray holding a teal message and a coral one marked with a flag](data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%201600%20900'%3e%3cpath%20d='M80%20812h1440'%20stroke='%23e6e6e6'%20stroke-width='4'%20fill='none'/%3e%3crect%20x='140'%20y='110'%20width='600'%20height='690'%20rx='22'%20fill='%23090814'/%3e%3crect%20x='160'%20y='130'%20width='560'%20height='650'%20rx='12'%20fill='%23ffffff'/%3e%3cg%20fill='%23cccccc'%3e%3ccircle%20cx='196'%20cy='164'%20r='10'/%3e%3ccircle%20cx='230'%20cy='164'%20r='10'/%3e%3ccircle%20cx='264'%20cy='164'%20r='10'/%3e%3c/g%3e%3cg%20fill='%23f2f2f2'%20stroke='%23d6d6e3'%20stroke-width='3'%3e%3crect%20x='200'%20y='215'%20width='225'%20height='56'%20rx='10'/%3e%3crect%20x='455'%20y='215'%20width='225'%20height='56'%20rx='10'/%3e%3crect%20x='200'%20y='300'%20width='480'%20height='56'%20rx='10'/%3e%3crect%20x='200'%20y='385'%20width='480'%20height='150'%20rx='10'/%3e%3c/g%3e%3cg%20fill='%23cccccc'%3e%3crect%20x='222'%20y='236'%20width='110'%20height='14'%20rx='7'/%3e%3crect%20x='477'%20y='236'%20width='90'%20height='14'%20rx='7'/%3e%3crect%20x='222'%20y='321'%20width='200'%20height='14'%20rx='7'/%3e%3crect%20x='222'%20y='408'%20width='380'%20height='14'%20rx='7'/%3e%3crect%20x='222'%20y='440'%20width='320'%20height='14'%20rx='7'/%3e%3crect%20x='222'%20y='472'%20width='260'%20height='14'%20rx='7'/%3e%3c/g%3e%3crect%20x='200'%20y='565'%20width='480'%20height='50'%20rx='10'%20stroke='%23ccc'%20stroke-width='4'%20stroke-dasharray='14%2010'%20fill='none'/%3e%3cpath%20d='M420%20574l32%2032M452%20574l-32%2032'%20stroke='%23e76f51'%20stroke-width='8'%20stroke-linecap='round'/%3e%3crect%20x='200'%20y='650'%20width='220'%20height='70'%20rx='35'%20fill='%23333446'/%3e%3cpath%20d='M280%20685h60m-16-16l16%2016-16%2016'%20stroke='%23ffffff'%20stroke-width='7'%20fill='none'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cg%20fill='%233f3d56'%3e%3crect%20x='800'%20y='150'%20width='110'%20height='90'%20rx='18'/%3e%3crect%20x='852'%20y='118'%20width='6'%20height='34'/%3e%3ccircle%20cx='855'%20cy='114'%20r='10'/%3e%3crect%20x='960'%20y='210'%20width='90'%20height='74'%20rx='16'/%3e%3crect%20x='1002'%20y='182'%20width='6'%20height='30'/%3e%3ccircle%20cx='1005'%20cy='178'%20r='9'/%3e%3c/g%3e%3cg%20fill='%23ffffff'%3e%3ccircle%20cx='832'%20cy='192'%20r='12'/%3e%3ccircle%20cx='878'%20cy='192'%20r='12'/%3e%3ccircle%20cx='986'%20cy='245'%20r='10'/%3e%3ccircle%20cx='1024'%20cy='245'%20r='10'/%3e%3c/g%3e%3cpath%20d='M900%20260c-40%2060-120%20110-180%20120'%20stroke='%23e76f51'%20stroke-width='6'%20stroke-dasharray='4%2014'%20stroke-linecap='round'%20fill='none'/%3e%3cpath%20d='M1000%20330l110%2040v100c0%2070-50%20120-110%20150-60-30-110-80-110-150V370z'%20fill='%23333446'/%3e%3cpath%20d='M955%20480l32%2032%2060-66'%20stroke='%23ffffff'%20stroke-width='14'%20fill='none'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M430%20685c160%200%20300-40%20440-150M1110%20520c90%200%20150%2030%20200%20100'%20stroke='%23ccc'%20stroke-width='5'%20stroke-dasharray='2%2016'%20stroke-linecap='round'%20fill='none'/%3e%3cpath%20d='M1180%20640h340v150a10%2010%200%200%201-10%2010h-320a10%2010%200%200%201-10-10z'%20fill='%23f2f2f2'/%3e%3cpath%20d='M1180%20640h340'%20stroke='%233f3d56'%20stroke-width='6'/%3e%3crect%20x='1230'%20y='560'%20width='150'%20height='100'%20rx='8'%20fill='%232a9d8f'/%3e%3cpath%20d='M1230%20568l75%2052%2075-52'%20stroke='%23ffffff'%20stroke-width='6'%20fill='none'%20stroke-linejoin='round'/%3e%3crect%20x='1395'%20y='600'%20width='110'%20height='76'%20rx='8'%20fill='%23e76f51'/%3e%3cpath%20d='M1395%20606l55%2038%2055-38'%20stroke='%23ffffff'%20stroke-width='5'%20fill='none'%20stroke-linejoin='round'/%3e%3cpath%20d='M1488%20600V520'%20stroke='%233f3d56'%20stroke-width='5'/%3e%3cpath%20d='M1488%20520h44l-12%2016%2012%2016h-44z'%20fill='%23e76f51'/%3e%3c/svg%3e)

Contact form spam is unwanted messages that bots and spammers send through your website's form. To stop it without annoying the people who write to you, check every message on your server in several small ways. Keep any visible puzzle for the rare visitor who looks like a bot. A hidden trap field, field checks and an invisible check from a service such as Cloudflare Turnstile catch most automated spam, and nobody has to pick out traffic lights. We counted what real websites do on 28 and 29 November 2026. Of 76,158 random homepages, 31,017 (40.7%) had a contact or enquiry form, and only 14.1% of those loaded a captcha script in their HTML. The rest rely on whatever their platform does behind the scenes, or on nothing.

Key takeaways

- 40.7% of the 76,158 homepages we read have a form that is not a search box. 14.1% of those form pages load a captcha script.
- reCAPTCHA is on 3,946 form pages, Cloudflare Turnstile on 330 and hCaptcha on 43. A few load two at once.
- On WordPress, 19.9% of form pages load a captcha. On Wix and GoDaddy's builder almost none do in the HTML, so whatever those builders do happens out of sight.
- A puzzle can cost you real enquiries and shuts out some disabled visitors. A hidden trap field, server checks and an invisible check stop most bots without one.
- Check every token on your server and keep your own record of used tokens. In October 2026 Cloudflare's check accepted one of our tokens twice, a few seconds apart.
- Flag likely spam instead of deleting it, and save each message before you show the thank-you note, so a real enquiry is never lost.

## Our methodology

We took a random sample of websites from [Common Crawl](https://commoncrawl.org/), which is the open archive of the web. The sample is 1 in 40 of the registered domains in its December 2025 crawl, from pages it tagged as English. On 28 and 29 November 2026 we read one homepage per site with [ShoutingToad](https://ndcompany.in/open-source/shoutingtoad), our own open-source crawler. ShoutingToad is the crawler we built for studies like this one. It made one ordinary request per page, obeyed robots.txt and ran no scripts. 76,158 homepages answered with a page. We counted a form when the HTML had a form that was not a search box, a form plugin by its file names, and a captcha by the script it loads. We then fetched 20 random flagged homepages again for each check and confirmed them with a second parser. All 20 reCAPTCHA pages and all 20 Turnstile pages were right, and 18 of 20 pages we had marked as having no captcha script really had none.

### Ethics

We only read public homepages. Our crawler named itself in its user agent and sent one ordinary request per page. It never filled in or sent a form. It obeyed robots.txt, so the 525 homepages that keep it out are not in the data. Our CSV holds totals only and names no website.

### Limitations of this data

One caveat shapes everything below. We see the HTML a site sends in 2026, not what runs later. A form that loads its check when someone starts typing, as ours does, counts as having no captcha script. That is why 13,567 homepages mention a captcha somewhere in their code but only 5,915 load one up front. Read our figures as what a site does before anyone touches the form. The sample also began with pages Common Crawl tagged as English, so it holds no .nl sites. For the Netherlands we ran a separate, mostly Dutch-language sample with the same method, shown under Dutch websites vs the main sample.

Each share also carries sampling error. As 95% confidence intervals, worked out with the Wilson score method from the counts in our CSV, the 40.7% of 76,158 homepages with a form runs from 40.4% to 41.1%, and the 14.1% of 31,017 form pages that load a captcha script runs from 13.7% to 14.4%. reCAPTCHA alone, at 12.7%, runs from 12.4% to 13.1%, and WordPress form pages load a captcha on 19.9% of 16,414 (19.3% to 20.6%).

## How many websites protect their contact forms?

A web form is any box a visitor fills in and sends, and forms are common. 31,017 of the 76,158 homepages, 40.7%, carry a form that is not a search box. That includes a contact form, a quote request, a newsletter sign-up or a login. Only 4,359 of those 31,017 form pages, 14.1%, load a captcha script in the HTML.

**Which captcha script the 31,017 homepages with a form load, 28 to 29 November 2026**

| Captcha script in the HTML | Form pages | Share of form pages |
| --- | --- | --- |
| None | 26,658 | 85.9% |
| reCAPTCHA | 3,946 | 12.7% |
| Cloudflare Turnstile | 330 | 1.1% |
| hCaptcha | 43 | 0.1% |
| Two at once (reCAPTCHA with Turnstile or hCaptcha) | 37 | 0.1% |
| Friendly Captcha | 3 | under 0.1% |

The platform made the biggest difference. On WordPress the owner picks a form plugin and adds a captcha, and our data shows about one in five form pages had one. Website builders run their forms their own way, and almost none of their pages load a captcha.

Homepages with a form that load a captcha script, by platform

**Homepages with a form that load a captcha script, by platform**

| Category | Value (%) |
| --- | --- |
| WordPress (16,414 form pages) | 19.9 |
| Drupal (104) | 11.5 |
| Other or unknown (9,414) | 11.2 |
| Joomla (111) | 6.3 |
| GoDaddy builder (1,343) | 0.3 |
| Wix (3,423) | 0 |

*Share of each platform's homepages with a non-search form that load reCAPTCHA, Turnstile, hCaptcha or Friendly Captcha in their HTML. Drupal and Joomla are small samples. Source: N&D Co. study of 76,158 homepages, read 28 to 29 November 2026.*

Wix is a website builder that runs its own forms, so do not read the Wix and GoDaddy figures as unprotected forms. A builder can check entries on its own servers or load a check only when someone starts to type, although our crawl sees neither. What the figures do show is that on a builder the spam protection is the builder's choice. On WordPress it is yours, and four in five WordPress form pages load no captcha script.

Plain http is the unencrypted form of https. 9,007 of the homepages still load over plain http, and 2,018 of those have a form. Anything typed into them travels unencrypted, for example a name, an email address or a phone number. According to [the Chromium blog on Chrome's security indicators](https://blog.chromium.org/2018/05/evolving-chromes-security-indicators.html), Chrome marks such pages "Not secure". If your site is one of them, moving to https comes before any spam work. Our [technical SEO checklist](https://ndcompany.in/blogs/technical-seo-checklist) covers the move.

### Dutch websites vs the main sample

The Dutch sample is a second run of this study on .nl domains, because the main sample held none. It used the same December 2025 crawl and the same 1 in 40 rule but any language, so most of its 13,827 homepages are in Dutch and the main sample is mostly English. We read them on 30 November 2026. Forms were about as common in the Dutch sample, on 41.5% of homepages against 40.7%. Dutch form pages loaded a captcha script more often, though: 20.8% of them did, against 14.1% in the main sample, and so did 24.8% of Dutch WordPress form pages. Our post on [how secure Dutch websites are](https://ndcompany.in/blogs/dutch-website-security) covers the rest of that sample.

**Main sample vs Dutch (.nl) sample, homepages read 28 to 30 November 2026**

| Measure | Main sample (76,158 homepages) | Dutch sample (13,827 homepages) |
| --- | --- | --- |
| Homepages with a form that is not a search box | 31,017 (40.7%) | 5,733 (41.5%) |
| Form pages that load a captcha script | 4,359 (14.1%) | 1,193 (20.8%) |
| Form pages with reCAPTCHA | 3,946 (12.7%) | 1,080 (18.8%) |
| Form pages with Cloudflare Turnstile | 330 (1.1%) | 84 (1.5%) |
| Form pages with hCaptcha | 43 (0.1%) | 21 (0.4%) |
| WordPress form pages that load a captcha script | 19.9% | 24.8% |
| Homepages with a known form tool | 10,474 (13.8%) | 2,603 (18.8%) |
| Homepages with Contact Form 7 | 7,612 | 1,957 |
| Known form tool pages that load a captcha script | 30.7% | 41.5% |
| Plain http homepages with a form | 2,018 of 9,007 | 283 of 1,186 |

Plain http is rarer in the Dutch sample: 1,186 of the 13,827 homepages (8.6%) still load over it, against 11.8% in the main sample, and 283 of those have a form. Our hand check of the Dutch set confirmed all 19 reCAPTCHA pages that still answered, and 20 of 20 pages each for Turnstile, Contact Form 7 and forms that are not a search box. Of 20 pages we had marked as having no captcha script, 18 really had none, the same result as in the main sample.

## Why a visible captcha costs you enquiries

A captcha is a test that asks a visitor to prove they are human before they can send a form. Each step between a visitor and the Send button is a point where they can give up. Anyone who gives up sends nothing, so you never find out what the captcha cost you.

Puzzles are also hard for some disabled visitors. The W3C is the body that writes the web's accessibility standards, and it has a whole note on this problem. According to its note [Inaccessibility of CAPTCHA on w3.org](https://www.w3.org/TR/turingtest/), published in 2021, traditional captchas remain a problem for people with disabilities and are also getting easier for bots to beat. The note puts the problem this way:

> "Unfortunately the very nature of the interactive task inherently excludes many people with disabilities, resulting in a denial of service to these users."
>
> W3C, [Inaccessibility of CAPTCHA, Group Draft Note, 16 December 2021](https://www.w3.org/TR/turingtest/).

It asks site owners to weigh whether a captcha does its job at all. The same note suggests a hidden honeypot field as an approach that is easy to add and should be considered.

The newer checks mostly avoid the puzzle. According to [Cloudflare's Turnstile documentation](https://developers.cloudflare.com/turnstile/), Managed mode shows a checkbox only when a visitor looks risky, and other modes never ask anything. Google's [reCAPTCHA v3 guide](https://developers.google.com/recaptcha/docs/v3) gives each request a score without asking the visitor to do anything and leaves the decision to your site. [hCaptcha's developer guide](https://docs.hcaptcha.com/) works the same way, with a token your server checks. Each check still sends some of the visitor's data, such as their IP address, to a third party, so your privacy policy has to name it.

Each of the three includes a free option. Turnstile is on Cloudflare's [Turnstile Free plan](https://developers.cloudflare.com/turnstile/plans/). reCAPTCHA is now part of Google Cloud Fraud Defense, whose [Essentials tier is free up to 10,000 assessments a month](https://cloud.google.com/recaptcha/docs/compare-tiers) but needs a Google Cloud billing account. hCaptcha lists a free plan on [hCaptcha's pricing page](https://www.hcaptcha.com/pricing). We checked all three pages on 30 November 2026.

## How to stop contact form spam without a puzzle

No single check stops all spam. Several cheap ones in a row do most of the work, and none of them asks a real visitor to do anything. This is the best practice we follow, in the order a message meets each check.

1. **A hidden trap field.** A trap field is an extra field that people never see. Many bots fill in every field they find, so a message with that field filled in almost certainly came from one. Hide it from screen readers as well as from the eye, take it out of the tab order and switch off autofill, or a real visitor's browser may fill it in and lose their message.
2. **Checks on the fields themselves.** Field checks are the cheapest layer. Give every field a maximum length, check the email address has a valid shape and refuse a name that holds a web link or an email address. A real person's name never does, and when you refuse it, tell the visitor why so they can fix it.
3. **An invisible human check, verified on your server.** Turnstile, reCAPTCHA v3 and hCaptcha all give the browser a token, which is a short code your server checks. That token proves nothing until your server sends it to the provider and gets a yes. A check that runs only in the browser stops nothing, because a bot simply skips it.
4. **Origin and rate limits.** An origin check is a test of which page sent the message. Accept a message only from your own website's pages, and limit how many messages one visitor can send in a short time. [Cloudflare's rate limiting rules](https://developers.cloudflare.com/waf/rate-limiting-rules/) can do the second without any code.
5. **Flag doubtful messages, do not drop them.** Some spam is written by people, and no check can tell it from a real enquiry with certainty. Mark a message that looks like spam, for example in the email subject, and let a person decide.
6. **Save first, then say thank you.** This step is the one that protects real enquiries. Store every message before your page tells the visitor it was sent. An email can fail, and the visitor will never send the message again.

If spam still gets through after all six, a spam filtering service that reads the message text is the next step. The trade-off is that it sends your messages to another company. On WordPress the best known is [Akismet, Automattic's spam filter](https://akismet.com/). Add a visible challenge last, and only for visitors who already look like bots, which is what Turnstile's Managed mode does on its own.

## What we built for our own contact form

Our site is a static site: the pages are plain files with no server of our own behind them. So [the contact form on our homepage](https://ndcompany.in/#contact) sends each message to a small program on Cloudflare, a Worker, which checks it, saves it and emails it to us. We built it in October 2026 to replace our old site's form, a Google Form. That form had collected the usual spam: links stuffed into the name field and the same few offers again and again.

The Worker's checks, in the order they run, are below. We do not publish the exact limits or word lists, because they would help the people we are keeping out. As a result, the list says what each check does, not how strict it is.

- Turnstile is Cloudflare's human check. In Managed mode, it loads only when a visitor first clicks or tabs into the form. Nobody who just reads the page downloads it, and the page stays fast. Most visitors never see it; it shows a checkbox only when it is unsure.
- A hidden trap field sits in the form, hidden from people and screen readers and is never reached with the Tab key. When it is filled in, the Worker answers as if the message was sent and stores nothing, so a bot learns nothing.
- Each Turnstile token is checked twice. Cloudflare's documentation says a Turnstile token is meant for one use. On 20 October 2026, as we tested the form, Cloudflare's check accepted the same token twice, a few seconds apart. That fits what Cloudflare now writes in its [Turnstile server-side validation guide](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/): the reuse check is eventually consistent, and requests close together may both succeed. So after Cloudflare says yes, our Worker checks its own record: it keeps a fingerprint of each token it accepts for a day and refuses a second use itself.
- A name with a link or an email address in it is refused, and the form asks the visitor for just their name.
- Likely spam is marked, never refused. A message that looks like the spam our old form received is still saved and emailed, with "[Likely spam]" at the start of the subject and a line saying why. A real enquiry can mention the same things, and we would rather read one spam message than lose one client. Marked messages also do not count as leads in our analytics.
- The database is the first stop for every message. Only when that works does the visitor see "Thank you". If the email to us fails, the message waits in the database.
- Links in the message arrive in our inbox as text that cannot be clicked, and the monthly backup file marks any cell that starts like a spreadsheet formula, so opening a spam message cannot run anything.

We also limit how many requests one visitor can send in a few seconds, using a Cloudflare rate limit rule in front of the Worker. Cloudflare's own guide explains why our second token check matters:

> "Turnstile tokens are intended for single use, but token-reuse detection is eventually consistent."
>
> Cloudflare, [Turnstile server-side validation](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/).

The form stores no IP address. The visitor's IP goes only to Turnstile's check, which needs it. Our [privacy policy](https://ndcompany.in/privacy) names each service the form uses.

## Form service vs your own function on a static website

A static site is a set of plain files with no server to receive a form. That is true whether it is built with a static site generator, exported from a builder or written by hand. You have two practical options.

- A form service is a hosted tool: you point the form at the service's address and it emails you each message. It is the quickest route. Formspree is a form service of this kind, and it was on 37 homepages in our sample. Before you choose one, check where it stores messages, how long it keeps them and what spam checks its plan includes.
- A small function of your own is the other route: a Cloudflare Worker or a similar function, like ours, gives you every check in the list above and keeps the messages in your own account. It needs a developer to set up. Cloudflare's free Workers plan covers our form.

Either way, the human check must be verified on the service or your function, never in the page. A static page can show the Turnstile widget, but only the server side can tell whether the token is real.

## Which form plugins load a captcha

A form plugin is an add-on that draws the form on a WordPress page. Most of the forms we could identify were WordPress plugins: 10,290 of the 10,474 homepages with a known form tool. How often a captcha appears depends a lot on the plugin.

**Homepages with each form plugin or embedded form service that also load a captcha script, 28 to 29 November 2026**

| Form plugin or service | Homepages | With a captcha script |
| --- | --- | --- |
| Contact Form 7 | 7,612 | 2,303 (30.3%) |
| Gravity Forms | 1,071 | 574 (53.6%) |
| WPForms | 918 | 196 (21.4%) |
| Formidable | 294 | 58 (19.7%) |
| Fluent Forms | 246 | 39 (15.9%) |
| Ninja Forms | 149 | 31 (20.8%) |
| HubSpot forms | 115 | 8 (7.0%) |
| Formspree | 37 | 0 |

A low share is not a verdict on a plugin. A plugin with its own hidden field, or a service such as HubSpot that checks messages on its own servers, needs no captcha script in the page. Our hand check also found that one of 20 pages we had counted as Contact Form 7 used something else. So treat the table as a picture of what owners switch on, and look up what your own plugin does before you add another layer.

If your form plugin lacks the human check you want, a separate plugin can add it. The free [hCaptcha for WP plugin on WordPress.org](https://wordpress.org/plugins/hcaptcha-for-forms-and-more/) lists Contact Form 7 among the plugins it works with. Its page says it can wait for a visitor to interact with the page before it loads the hCaptcha script, so people who only read the page never download it. We have not tested it ourselves.

## A checklist for your contact form

This checklist is a quick test. Go through it on your own site, or ask whoever built it. Each one takes minutes to check.

1. The page with the form loads over https, with no warning in the browser.
2. Send yourself a test message. It arrives, and so does a reply to it.
3. There is a hidden trap field, and it is hidden from screen readers too.
4. If you use Turnstile, reCAPTCHA or hCaptcha, its token is checked on the server. That check needs the provider's secret key, so if your setup never asked for one, find out how the token is checked.
5. Nobody has to solve a puzzle unless the check is unsure about them.
6. Messages are saved somewhere besides your inbox: in the plugin, the form service or a database.
7. Doubtful messages are marked or held for review, not deleted without a trace.
8. Your privacy policy names the form service and the human check.
9. The form works with a keyboard alone, and every field has a label a screen reader announces. Our [study of small business website accessibility](https://ndcompany.in/blogs/small-business-website-accessibility-study) lists the failures we found most often.

Some messages that get past all of this are not ordinary spam. A fake client brief is one example: agencies in particular get messages that pose as client briefs and lead to a fake sign-in page. We wrote up one we received in [the Quatgio scam email](https://ndcompany.in/blogs/quatgio-scam-email). A form cannot stop those, so read an unexpected brief carefully before you click its links.

If you would rather have someone build or fix your form, it is part of our [website design and development service](https://ndcompany.in/services/website-design-development). If you are planning a new site, put the form's checks into the brief from the start: our guide to [planning a business website](https://ndcompany.in/blogs/plan-a-business-website) shows what else belongs there.

## Frequently asked questions

### How do I stop spam on my contact form without a captcha?

Add a hidden trap field, check every field on your server and verify an invisible human check such as Cloudflare Turnstile on your server. Save every message and flag doubtful ones. In 2026 we counted 31,017 homepages with a form, and 85.9% of them loaded no captcha script. So most sites already rely on checks like these, or on nothing.

### What is a honeypot field?

A honeypot field is a form field that people never see but many bots fill in. A message with that field filled in almost certainly came from a bot. The W3C's 2021 note on captcha accessibility suggests it as an approach that is easy to add. Hide it from screen readers and switch off autofill.

### reCAPTCHA vs Turnstile: which is better for a small website?

Both can check visitors without a puzzle, and both have a free option. In our 2026 sample, reCAPTCHA was on 3,946 form pages and Turnstile on 330. reCAPTCHA's free Essentials tier needs a Google Cloud billing account. Turnstile's Managed mode shows a checkbox only to visitors who look risky.

### How do I add a contact form to a static website?

Point the form at a form service that emails you each message, or at a small function of your own, such as a Cloudflare Worker. Our own form runs on a Worker that checks, saves and emails each message. Formspree was on 37 homepages in our 2026 sample. Verify the human check on the server, never in the page.

### Do captchas cost you enquiries?

A visible puzzle can. Each extra step before the Send button is a point where a visitor can give up, and you never see the messages that were not sent. The W3C's 2021 note also says traditional captchas exclude many people with disabilities. An invisible check avoids most of that cost.

## The data

The data file is a CSV with the counts behind every figure in this post. Download the [CSV file of forms and captchas by platform, connection and form plugin](https://ndcompany.in/assets/data/contact-forms-captchas-2026.csv). It holds aggregate counts only and names no website. The study read each homepage once, on 28 or 29 November 2026, so a site may have changed since.

How to cite this study

N&D Co. (2026). "How to stop contact form spam: what 31,017 website forms use". Data collected November 2026. https://ndcompany.in/blogs/contact-form-spam. Data: https://doi.org/10.5281/zenodo.25358309

The data is free to reuse under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) with credit and a link to this page. [Download the study data (CSV)](https://ndcompany.in/assets/data/contact-forms-captchas-2026.csv).

Also archived for good on Zenodo, with the DOI [10.5281/zenodo.25358309](https://doi.org/10.5281/zenodo.25358309).

- [Website security](https://ndcompany.in/tags/website-security)
- [Web accessibility](https://ndcompany.in/tags/web-accessibility)

## Share this post

- [Share on X](https://twitter.com/intent/tweet?text=How%20to%20stop%20contact%20form%20spam%3A%20what%2031%2C017%20website%20forms%20use&url=https%3A%2F%2Fndcompany.in%2Fblogs%2Fcontact-form-spam&via=NDCoofficial)
- [Share on Facebook](https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fndcompany.in%2Fblogs%2Fcontact-form-spam)
- [Share on LinkedIn](https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fndcompany.in%2Fblogs%2Fcontact-form-spam)
- [Share on WhatsApp](https://wa.me/?text=How%20to%20stop%20contact%20form%20spam%3A%20what%2031%2C017%20website%20forms%20use%20https%3A%2F%2Fndcompany.in%2Fblogs%2Fcontact-form-spam)
- [Share on Telegram](https://t.me/share/url?url=https%3A%2F%2Fndcompany.in%2Fblogs%2Fcontact-form-spam&text=How%20to%20stop%20contact%20form%20spam%3A%20what%2031%2C017%20website%20forms%20use)
- [Share on Reddit](https://www.reddit.com/submit?url=https%3A%2F%2Fndcompany.in%2Fblogs%2Fcontact-form-spam&title=How%20to%20stop%20contact%20form%20spam%3A%20what%2031%2C017%20website%20forms%20use)
- [Share on Threads](https://www.threads.net/intent/post?text=How%20to%20stop%20contact%20form%20spam%3A%20what%2031%2C017%20website%20forms%20use%20https%3A%2F%2Fndcompany.in%2Fblogs%2Fcontact-form-spam)
- [Share on Bluesky](https://bsky.app/intent/compose?text=How%20to%20stop%20contact%20form%20spam%3A%20what%2031%2C017%20website%20forms%20use%20https%3A%2F%2Fndcompany.in%2Fblogs%2Fcontact-form-spam)
- [Share on Pinterest](https://www.pinterest.com/pin/create/button/?url=https%3A%2F%2Fndcompany.in%2Fblogs%2Fcontact-form-spam&media=https%3A%2F%2Fndcompany.in%2Fassets%2Fblog%2Fcontact-form-spam-16x9.png&description=How%20to%20stop%20contact%20form%20spam%3A%20what%2031%2C017%20website%20forms%20use)
- [Share by email](mailto:?subject=How%20to%20stop%20contact%20form%20spam%3A%20what%2031%2C017%20website%20forms%20use&body=We%20checked%2076%2C158%20homepages%3A%2031%2C017%20have%20a%20form%20and%20only%2014%25%20of%20those%20load%20a%20captcha.%20How%20to%20stop%20contact%20form%20spam%20without%20a%20puzzle%2C%20from%20our%20own%20form.%0A%0Ahttps%3A%2F%2Fndcompany.in%2Fblogs%2Fcontact-form-spam)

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

Guide · 7 Dec 2026

### [How to hide your email address from spam bots: 16 methods tested](https://ndcompany.in/blogs/hide-email-address-from-spammers)

A contact form is the only method that puts no address on the page. We tested 16 ways to show an email address against our open-source crawler and a headless browser: 10 leaked to one, 7 to the other, and only 3 beat both.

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
      "@id": "https://ndcompany.in/blogs/contact-form-spam#article",
      "headline": "How to stop contact form spam: what 31,017 website forms use",
      "description": "We checked 76,158 homepages: 31,017 have a form and only 14% of those load a captcha. How to stop contact form spam without a puzzle, from our own form.",
      "image": [
        {
          "@type": "ImageObject",
          "url": "https://ndcompany.in/assets/blog/contact-form-spam-16x9.png",
          "width": 1200,
          "height": 675
        },
        {
          "@type": "ImageObject",
          "url": "https://ndcompany.in/assets/blog/contact-form-spam-4x3.png",
          "width": 1200,
          "height": 900
        },
        {
          "@type": "ImageObject",
          "url": "https://ndcompany.in/assets/blog/contact-form-spam-1x1.png",
          "width": 1200,
          "height": 1200
        }
      ],
      "datePublished": "2026-12-09T00:00:00+05:30",
      "dateModified": "2026-12-09T00:00:00+05:30",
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
        "@id": "https://ndcompany.in/blogs/contact-form-spam#webpage"
      },
      "isPartOf": {
        "@id": "https://ndcompany.in/blogs#blog"
      },
      "articleSection": "Websites",
      "keywords": "Website security, Web accessibility",
      "genre": "Guide",
      "wordCount": 3854,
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
      "@id": "https://ndcompany.in/blogs/contact-form-spam#webpage",
      "url": "https://ndcompany.in/blogs/contact-form-spam",
      "name": "Stop Contact Form Spam Without Annoying People | N&D Co.",
      "description": "We checked 76,158 homepages: 31,017 have a form and only 14% of those load a captcha. How to stop contact form spam without a puzzle, from our own form.",
      "isPartOf": {
        "@id": "https://ndcompany.in/#website"
      },
      "breadcrumb": {
        "@id": "https://ndcompany.in/blogs/contact-form-spam#breadcrumb"
      },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://ndcompany.in/assets/blog/contact-form-spam-16x9.png",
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
      "@type": "Dataset",
      "@id": "https://ndcompany.in/blogs/contact-form-spam#dataset",
      "name": "How to stop contact form spam: what 31,017 website forms use",
      "description": "We checked 76,158 homepages: 31,017 have a form and only 14% of those load a captcha. How to stop contact form spam without a puzzle, from our own form. Sample: 76,158 homepages, Worldwide, collected November 2026.",
      "url": "https://ndcompany.in/blogs/contact-form-spam",
      "creator": {
        "@id": "https://ndcompany.in/#ndco-organization"
      },
      "publisher": {
        "@id": "https://ndcompany.in/#ndco-organization"
      },
      "license": "https://creativecommons.org/licenses/by/4.0/",
      "isAccessibleForFree": true,
      "keywords": [
        "Website security",
        "Web accessibility"
      ],
      "temporalCoverage": "2026-11",
      "spatialCoverage": "Worldwide",
      "distribution": [
        {
          "@type": "DataDownload",
          "encodingFormat": "text/csv",
          "contentUrl": "https://ndcompany.in/assets/data/contact-forms-captchas-2026.csv"
        }
      ],
      "subjectOf": {
        "@id": "https://ndcompany.in/blogs/contact-form-spam#article"
      },
      "isPartOf": {
        "@type": "Dataset",
        "@id": "https://doi.org/10.5281/zenodo.25358309",
        "name": "N&D Co. research data: web, agency and pricing studies, 2026",
        "description": "The data files behind the studies N&D Co. has published on websites, agencies and prices, one CSV per study, free to reuse under CC BY 4.0.",
        "creator": {
          "@id": "https://ndcompany.in/#ndco-organization"
        },
        "license": "https://creativecommons.org/licenses/by/4.0/",
        "identifier": "https://doi.org/10.5281/zenodo.25358309",
        "url": "https://doi.org/10.5281/zenodo.25358309"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://ndcompany.in/blogs/contact-form-spam#breadcrumb",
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
          "name": "Contact form spam"
        }
      ]
    }
  ]
}
```
