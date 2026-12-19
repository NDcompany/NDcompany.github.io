---
title: "AI Crawler Blocking: 4,564 Small Business Sites | N&D Co."
description: "We read the robots.txt of 4,564 small business websites in 10 countries: 3.4% block an AI crawler, two thirds through Cloudflare. 20% have an llms.txt."
url: "https://ndcompany.in/blogs/ai-crawler-blocking-study"
type: "BlogPosting"
author: "Nakshatra Ranjan Saha"
published: "2026-11-14T00:00:00+05:30"
modified: "2026-12-05T00:00:00+05:30"
image: "https://ndcompany.in/assets/blog/ai-crawler-blocking-study-16x9.png"
---

[SEO](https://ndcompany.in/blogs/topic/seo) · Insight

# How many small business websites block AI crawlers? A study of 4,564 sites

Blocking AI crawlers is rare among small businesses: only 3 in 100 websites that let Google in block one, and two thirds of those blocks are the managed robots.txt from one Cloudflare setting. ChatGPT search is blocked by 3 in 1,000.

By [Nakshatra Ranjan Saha](https://ndcompany.in/team/nakshatra-ranjan-saha), Founder, CEO & Managing Director

Published 14 November 2026

Updated 5 December 2026

14 min read

![Illustration of a browser full of small business website tiles, three of them orange, beside an orange cloud over a striped barrier that stops one robot while a second robot with a magnifying glass and a green tick walks past](data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%201600%20900'%3e%3cpath%20d='M60%20812h1480'%20stroke='%23e6e6e6'%20stroke-width='4'%20fill='none'/%3e%3crect%20x='90'%20y='150'%20width='560'%20height='560'%20rx='22'%20fill='%23090814'/%3e%3crect%20x='110'%20y='190'%20width='520'%20height='500'%20rx='10'%20fill='%23ffffff'/%3e%3cg%20fill='%23cccccc'%3e%3ccircle%20cx='140'%20cy='170'%20r='8'/%3e%3ccircle%20cx='168'%20cy='170'%20r='8'/%3e%3ccircle%20cx='196'%20cy='170'%20r='8'/%3e%3c/g%3e%3cg%20fill='%23e6e6e6'%3e%3crect%20x='140'%20y='220'%20width='80'%20height='70'%20rx='8'/%3e%3crect%20x='240'%20y='220'%20width='80'%20height='70'%20rx='8'/%3e%3crect%20x='340'%20y='220'%20width='80'%20height='70'%20rx='8'/%3e%3crect%20x='440'%20y='220'%20width='80'%20height='70'%20rx='8'/%3e%3crect%20x='540'%20y='220'%20width='60'%20height='70'%20rx='8'/%3e%3crect%20x='140'%20y='310'%20width='80'%20height='70'%20rx='8'/%3e%3crect%20x='340'%20y='310'%20width='80'%20height='70'%20rx='8'/%3e%3crect%20x='440'%20y='310'%20width='80'%20height='70'%20rx='8'/%3e%3crect%20x='540'%20y='310'%20width='60'%20height='70'%20rx='8'/%3e%3crect%20x='140'%20y='400'%20width='80'%20height='70'%20rx='8'/%3e%3crect%20x='240'%20y='400'%20width='80'%20height='70'%20rx='8'/%3e%3crect%20x='340'%20y='400'%20width='80'%20height='70'%20rx='8'/%3e%3crect%20x='540'%20y='400'%20width='60'%20height='70'%20rx='8'/%3e%3crect%20x='140'%20y='490'%20width='80'%20height='70'%20rx='8'/%3e%3crect%20x='240'%20y='490'%20width='80'%20height='70'%20rx='8'/%3e%3crect%20x='340'%20y='490'%20width='80'%20height='70'%20rx='8'/%3e%3crect%20x='440'%20y='490'%20width='80'%20height='70'%20rx='8'/%3e%3crect%20x='540'%20y='490'%20width='60'%20height='70'%20rx='8'/%3e%3crect%20x='140'%20y='580'%20width='80'%20height='70'%20rx='8'/%3e%3crect%20x='240'%20y='580'%20width='80'%20height='70'%20rx='8'/%3e%3crect%20x='440'%20y='580'%20width='80'%20height='70'%20rx='8'/%3e%3crect%20x='540'%20y='580'%20width='60'%20height='70'%20rx='8'/%3e%3c/g%3e%3cg%20fill='%23f38020'%3e%3crect%20x='240'%20y='310'%20width='80'%20height='70'%20rx='8'/%3e%3crect%20x='440'%20y='400'%20width='80'%20height='70'%20rx='8'/%3e%3crect%20x='340'%20y='580'%20width='80'%20height='70'%20rx='8'/%3e%3c/g%3e%3cpath%20d='M790%20250a70%2070%200%200%201%20134-26a56%2056%200%201%201%2030%20104h-170a40%2040%200%200%201%206-78z'%20fill='%23f38020'/%3e%3crect%20x='760'%20y='400'%20width='34'%20height='412'%20rx='10'%20fill='%233f3d56'/%3e%3crect%20x='794'%20y='470'%20width='300'%20height='44'%20rx='10'%20fill='%23ffffff'%20stroke='%233f3d56'%20stroke-width='6'/%3e%3cpath%20d='M830%20470l-30%2044M890%20470l-30%2044M950%20470l-30%2044M1010%20470l-30%2044M1070%20470l-30%2044'%20stroke='%23f38020'%20stroke-width='18'/%3e%3crect%20x='900'%20y='560'%20width='150'%20height='160'%20rx='24'%20fill='%23333446'/%3e%3crect%20x='920'%20y='590'%20width='110'%20height='60'%20rx='12'%20fill='%23e6e6e6'/%3e%3ccircle%20cx='950'%20cy='620'%20r='12'%20fill='%23333446'/%3e%3ccircle%20cx='1000'%20cy='620'%20r='12'%20fill='%23333446'/%3e%3cpath%20d='M975%20560v-40'%20stroke='%23333446'%20stroke-width='8'/%3e%3ccircle%20cx='975'%20cy='512'%20r='14'%20fill='%23f38020'/%3e%3crect%20x='915'%20y='720'%20width='40'%20height='92'%20rx='10'%20fill='%233f3d56'/%3e%3crect%20x='995'%20y='720'%20width='40'%20height='92'%20rx='10'%20fill='%233f3d56'/%3e%3crect%20x='1180'%20y='540'%20width='150'%20height='180'%20rx='24'%20fill='%233f3d56'/%3e%3crect%20x='1200'%20y='570'%20width='110'%20height='60'%20rx='12'%20fill='%23e6e6e6'/%3e%3ccircle%20cx='1230'%20cy='600'%20r='12'%20fill='%233f3d56'/%3e%3ccircle%20cx='1280'%20cy='600'%20r='12'%20fill='%233f3d56'/%3e%3cpath%20d='M1255%20540v-40'%20stroke='%233f3d56'%20stroke-width='8'/%3e%3crect%20x='1195'%20y='720'%20width='40'%20height='92'%20rx='10'%20fill='%23333446'/%3e%3crect%20x='1275'%20y='720'%20width='40'%20height='92'%20rx='10'%20fill='%23333446'/%3e%3ccircle%20cx='1400'%20cy='600'%20r='44'%20fill='%23ffffff'%20stroke='%2322a06b'%20stroke-width='14'/%3e%3cpath%20d='M1430%20632l46%2046'%20stroke='%2322a06b'%20stroke-width='18'%20stroke-linecap='round'/%3e%3ccircle%20cx='1255'%20cy='440'%20r='48'%20fill='%2322a06b'/%3e%3cpath%20d='M1233%20440l15%2015%2028-30'%20stroke='%23ffffff'%20stroke-width='10'%20stroke-linecap='round'%20stroke-linejoin='round'%20fill='none'/%3e%3c/svg%3e)

Very few do. On 14 November 2026 we read the robots.txt files of 4,564 independent restaurants, cafes, dentists, law firms and hair salons in ten countries. Of the 4,482 sites that let Google's crawler in, 154 (3.4%) blocked at least one AI crawler. 105 of those 154 (68%) were not written by the business or its web designer: they were the managed robots.txt that Cloudflare adds when a site owner switches it on. ChatGPT's training crawler, GPTBot, was blocked by 3.0% of those sites. ChatGPT's search crawler, OAI-SearchBot, was blocked by 0.3%, about 3 sites in 1,000.

Key takeaways

- 3.4% of the small business sites that let Google in blocked any of the 14 AI crawlers we checked. Each training crawler was blocked by 2.7% to 3.1% of them; each AI search crawler by 0.2% to 0.3%.
- 105 of the 154 sites that blocked an AI crawler (68%) used Cloudflare's managed robots.txt, which blocks training crawlers and leaves search crawlers alone.
- 38 sites (0.8%) blocked every crawler, Google's included, and 44 (1.0%) answered the robots.txt request with a server error.
- 935 sites (20.5%) had an llms.txt file. Most were made by the website platform or an SEO plugin: 322 on Wix, 202 on Shopify and 167 from Yoast, Rank Math or All in One SEO. Google says its search does not use the file.
- 139 sites (3.0%) carried a Content-Signal line, and 106 of those came from Cloudflare's managed file.

If you want the background first, our guide to [optimizing content for LLMs](https://ndcompany.in/blogs/optimize-content-for-llms) explains what each AI company says its crawlers do and what robots.txt can and cannot control. This page is the data: what 4,564 small business websites actually ask of those crawlers in 2026.

## Our methodology

Our study is a read of two public files on 4,564 small business websites. We used the same method as our [study of 385 US small business websites](https://ndcompany.in/blogs/small-business-website-accessibility-study). The sample came from [OpenStreetMap](https://www.openstreetmap.org/), the open map anyone can edit. In ten countries (the US, the UK, Canada, Australia, Ireland, New Zealand, Germany, the Netherlands, the UAE and Singapore) we asked for every restaurant, cafe, dentist, lawyer's office and hairdresser in the main cities that lists a website and carries no brand tag, which OpenStreetMap uses to mark chains.

We dropped social media profiles and link pages, removed duplicate websites, and drew up to 120 sites at random for each country and industry, with a fixed seed so the draw can be repeated. Singapore and the UAE had fewer listed sites than that. That gave 5,144 websites. 4,564 of them answered at least one of our two requests, and every figure below is a share of those 4,564 unless it says otherwise.

We read each robots.txt the way the standard says a crawler should, [RFC 9309](https://www.rfc-editor.org/rfc/rfc9309): a crawler follows the group that names it, falls back to the `*` group only when none does, and the longest matching rule wins. We used the open-source parser Protego for this. For each site we asked whether each of 16 crawlers may fetch the homepage. Googlebot and Bingbot were our controls. For example, a site that blocks them as well as the AI crawlers is blocking everything, not making a choice about AI.

### Ethics

On 14 November 2026 we made two requests to each website, for `/robots.txt` and `/llms.txt`, and nothing else: no homepage, no forms and no logins. Our user agent named N&D Co. and this study rather than pretending to be a browser or a crawler. Both files are published for machines to read. Sites are numbered, not named, in our data and in this post, and we do not share which number is which business.

### Limitations of this data

Robots.txt is a request, not a lock, and we only read what it asks for. Cloudflare's own documentation puts it plainly:

> robots.txt compliance is voluntary. The file expresses your preferences, but it does not prevent crawlers from accessing your content at a technical level.
>
> Cloudflare documentation, Managed robots.txt

A site can block crawlers at its server or CDN with nothing in robots.txt, and our check cannot see that. We checked the homepage rule only. In addition, with 219 to 559 sites per country, a difference of a point or two between countries is not meaningful. The sample covers five kinds of business in the main cities of ten countries, so it describes them, not every small business.

The 95% confidence intervals, worked out with the Wilson score method from the counts in our study's CSV, show how far each share could move with another random draw. 3.4% of the 4,482 sites blocked any AI crawler (2.9% to 4.0%). GPTBot was blocked by 3.0% (2.6% to 3.6%) and OAI-SearchBot by 0.3% (0.2% to 0.5%). Cloudflare wrote 68.2% of the blocking files (60.5% to 75.0%). 20.5% of the 4,564 sites had an llms.txt (19.3% to 21.7%), and 0.8% blocked every crawler (0.6% to 1.1%).

## How many small business websites block AI crawlers?

About 3 in 100 in our 2026 sample. 3,483 of the 4,564 sites (76%) had a robots.txt file and 1,037 (23%) had none, which allows every crawler. Of the 4,482 sites that let Googlebot in, 154 (3.4%) disallowed at least one of the 14 AI crawlers we checked. 139 of them (90%) named the crawler in their file rather than blocking it through a general rule. So a site that blocks AI almost always names the crawler on purpose.

Sites that let Google in but block each AI crawler

**Sites that let Google in but block each AI crawler**

| Category | Value (%) |
| --- | --- |
| CCBot (Common Crawl) | 3.1 |
| GPTBot (OpenAI training) | 3 |
| Bytespider (ByteDance) | 3 |
| Google-Extended (Gemini) | 2.9 |
| meta-externalagent (Meta) | 2.9 |
| ClaudeBot (Anthropic training) | 2.8 |
| Amazonbot (Amazon) | 2.8 |
| Applebot-Extended (Apple) | 2.7 |
| ChatGPT-User (on request) | 0.4 |
| OAI-SearchBot (ChatGPT search) | 0.3 |
| PerplexityBot (Perplexity search) | 0.3 |
| Claude-SearchBot (Claude search) | 0.2 |

*Share of sites whose robots.txt disallows the crawler from the homepage under RFC 9309 rules. Claude-User and Perplexity-User were blocked by the same share as ChatGPT-User or less. Source: N&D Co. study of 4,482 small business websites that allow Googlebot, 14 November 2026.*

### Training crawlers vs search crawlers

The split between training and search is the clearest result. The crawlers that collect content to train AI models were each blocked by roughly 3% of sites. In contrast, the crawlers that fetch pages for AI search answers, and the ones that visit when a person asks a chatbot to read a page, were each blocked by well under half a percent. That difference matters because the companies say the two kinds of crawler do different jobs.

According to [OpenAI's crawler page](https://developers.openai.com/api/docs/bots), disallowing GPTBot tells OpenAI that a site's content should not be used to train its models. Search is a separate switch:

> Sites that are opted out of OAI-SearchBot will not be shown in ChatGPT search answers, though can still appear as navigational links.
>
> OpenAI, Overview of OpenAI Crawlers

[Anthropic draws the same line](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) between ClaudeBot and Claude-SearchBot. So almost every one of the 154 small businesses that block AI is saying "do not train on my site" and still letting AI search find it. Only about 3 sites in 1,000 turned AI search away.

Google-Extended is a token, not a separate crawler. According to [Google's Google-Extended page](https://developers.google.com/crawling/docs/google-extended), it does not affect a site's inclusion in Google Search, and grounding in AI Overviews and AI Mode is managed with a separate control in Search Console. Blocking it, as 2.9% of sites did in 2026, keeps content out of Gemini's training and grounding, not out of Google's AI answers.

## Why do most of the blocks come from Cloudflare?

Because Cloudflare writes them. 105 of the 154 sites that blocked an AI crawler had robots.txt files that start with Cloudflare's marker, `# BEGIN Cloudflare Managed content`. [Cloudflare's documentation](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/) says it adds this managed file only when the site owner turns on its bot preference setting and sets one of its AI policies to block; otherwise a site's robots.txt is served unchanged. When it is on, Cloudflare puts its own rules above the site's own file: a `Content-signal` line saying the site allows search but not AI training, and a `Disallow: /` group for each of eight training crawlers.

That explains the shape of our chart. 105 of the 106 Cloudflare-managed files we found blocked GPTBot, and none blocked OAI-SearchBot. Only 49 sites in the whole sample, about 1 in 90 of the sites that let Google in, blocked an AI crawler with rules that did not come from Cloudflare. The table below shows where the 154 blocking files came from.

**Sites that let Google in but block an AI crawler, by where the robots.txt came from (our 2026 sample)**

| Source of the robots.txt | Sites | Share of the 154 |
| --- | --- | --- |
| Cloudflare managed robots.txt | 105 | 68% |
| WordPress site, rules added by hand or by a plugin | 9 | 6% |
| Squarespace | 1 | 1% |
| Any other file | 39 | 25% |
| All | 154 | 100% |

Cloudflare can block AI crawlers at its network edge too, before they reach the site, and that leaves nothing in robots.txt. Since July 2025 Cloudflare [asks every new domain whether it wants to allow AI crawlers](https://www.cloudflare.com/press-releases/2025/cloudflare-just-changed-how-ai-crawlers-scrape-the-internet-at-large/), and its [AI crawler settings](https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/) can block them by request rather than by robots.txt. Sites blocked that way are not in our 3.4%, so the real share is higher than robots.txt shows. If you use Cloudflare, check its AI crawler settings: they decide more than your robots.txt does.

## Which countries block AI crawlers most?

The differences in our sample are small. Singapore had the highest share, 5.2% of sites that let Google in, and the Netherlands the lowest, 2.2%. With 219 to 559 sites per country, the two intervals overlap (3.0% to 8.8% for Singapore, 1.2% to 3.9% for the Netherlands), so even that gap rests on a dozen or so sites each. By industry the range was narrower still: cafes 4.0%, law firms 3.9%, hair salons 3.3%, dentists 3.1% and restaurants 2.9%.

Sites that let Google in but block any AI crawler, by country

**Sites that let Google in but block any AI crawler, by country**

| Category | Value (%) |
| --- | --- |
| Singapore | 5.2 |
| New Zealand | 4.4 |
| UAE | 4.2 |
| Ireland | 4.1 |
| US | 3.5 |
| Australia | 3.4 |
| Canada | 3.3 |
| UK | 3.1 |
| Germany | 2.7 |
| Netherlands | 2.2 |

*Sites per country: US 554, Germany 559, UK 551, Canada 545, Netherlands 516, Australia 486, Ireland 482, New Zealand 411, Singapore 241, UAE 219. Share of those that allow Googlebot. Source: N&D Co. study of 4,564 small business websites in ten countries, 14 November 2026.*

For a business in the UK, the figure was 3.1% of 542 sites. Our [page for UK clients](https://ndcompany.in/locations/uk) explains how we work with businesses there. No kind of business or country stands out, which fits the Cloudflare finding: most of the blocks follow one CDN setting.

## Which sites block Google too?

A small group of sites shut out every crawler, often without meaning to. 38 sites (0.8%) had a robots.txt that disallowed Googlebot and Bingbot as well as every AI crawler. The simplest way to do that is two lines, `User-agent: *` and `Disallow: /`, a rule often used during a site build and easy to forget at launch. As a result, such a site cannot have its pages crawled for Google Search at all, and its owner may never know why it does not show up.

Another 44 sites (1.0%) answered the robots.txt request with a server error, a 5xx status. RFC 9309 says that when a robots.txt is unreachable because of a server error, crawlers [must assume complete disallow](https://www.rfc-editor.org/rfc/rfc9309#section-2.3.1.4). According to [Google's robots.txt guide](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt), for the first 12 hours of such errors Google stops crawling the site, and after that it uses the last good copy of the file for up to 30 days. A missing robots.txt is fine; a broken one is not. Our [technical SEO checklist](https://ndcompany.in/blogs/technical-seo-checklist) covers Search Console's robots.txt report, which shows how Google last fetched yours.

## How many small business sites have an llms.txt?

More than we expected: 935 of 4,564 (20.5%). llms.txt is a proposed file, described at [llmstxt.org](https://llmstxt.org/), that lists a site's main pages in plain text for AI tools. We counted a file only when it answered with a normal page that was not HTML and looked like an llms.txt (a Markdown title on the first line, or a first line that names the file). Many servers answer any unknown address with their homepage or a copy of robots.txt, and we did not count those.

Few of the 935 were written by the business. The platform or an SEO plugin made most of them:

**Who made the 935 llms.txt files we found in our 2026 sample**

| Made by | Files | How we could tell |
| --- | --- | --- |
| Wix | 322 | Wix robots.txt; 96% of Wix sites in the sample had one |
| Shopify | 202 | Opens with "# Agent Instructions"; 99% of Shopify sites in the sample had one |
| Yoast SEO | 95 | The plugin's name in the file |
| Rank Math | 37 | The plugin's name in the file |
| All in One SEO | 35 | The plugin's name in the file |
| Other WordPress sites | 48 | WordPress robots.txt, no plugin named |
| Squarespace | 6 | Squarespace robots.txt |
| No known maker | 190 | Written by hand or by a tool we could not identify |

Wix's help centre says it [generates and maintains the llms.txt file automatically](https://support.wix.com/en/article/understanding-your-sites-llms-txt-file), and owners can edit it or switch it off. Shopify's developer documentation says [it manages an agents.md file for every store](https://shopify.dev/docs/storefronts/themes/architecture/templates/agents-md-liquid) and that /llms.txt mirrors it by default. Only 6 of the 373 Squarespace sites (1.6%) had one, which is what a platform that does not make the file looks like. So the 20.5% says more about which website builders small businesses use than about what they chose to publish.

Does it help? For Google, no. According to [Google's guide to AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), you do not need AI text files to appear in Google Search, and Google Search ignores them. We found no statement from OpenAI, Anthropic or Perplexity that their crawlers read it either. If your platform makes one for you, there is no reason to remove it, and no reason to pay anyone to write one.

Sites with an llms.txt file, by country

**Sites with an llms.txt file, by country**

| Category | Value (%) |
| --- | --- |
| Singapore | 29.9 |
| Canada | 25.7 |
| UAE | 25.1 |
| Australia | 24.9 |
| UK | 23.6 |
| US | 23.6 |
| New Zealand | 18.7 |
| Ireland | 15.4 |
| Germany | 12.9 |
| Netherlands | 12.2 |

*A file counted when /llms.txt answered with plain text that opened with a Markdown title or named the file. Most were made by the website platform or an SEO plugin, so the share follows which platforms are popular in each country. Source: N&D Co. study of 4,564 small business websites in ten countries, 14 November 2026.*

## Do small businesses use Content Signals?

Hardly, and mostly not by choice. [Content Signals](https://contentsignals.org/) are a line in robots.txt that says what the site allows its content to be used for: `search`, `ai-input` (answers built from the page in real time) and `ai-train`. 139 sites (3.0%) had a `Content-signal` line, and 106 of them were Cloudflare's managed file, which writes `search=yes, ai-train=no` for the site.

None of the 3,483 files used `__usage_ai-training`, the training preference token that [Google says it intends to support in early 2027](https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers) and [Microsoft says it will honour from 1 February 2027](https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding/). Neither had started on the day we checked, so a zero in November 2026 is expected. We plan to measure it again once both are live.

## What should a small business do about AI crawlers?

Make two decisions, separately, and then check that your site says what you decided.

1. **Do you want to appear in AI search answers?** If yes, let `OAI-SearchBot`, `Claude-SearchBot` and `PerplexityBot` in, and keep letting Googlebot in, since Google's AI Overviews and AI Mode use its normal Search crawl. For a restaurant or a dentist trying to be found, there is little reason to say no.
2. **Do you mind your pages being used to train AI models?** If you do, disallow the training crawlers: `GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `meta-externalagent`, `CCBot`, `Bytespider` and `Amazonbot`. This is what most of the blocking sites in our study did, and it does not take you out of AI search.
3. **Check what your site actually says.** Open `yourdomain.com/robots.txt` in a browser. If it shows `Disallow: /` under `User-agent: *` and the site is live, fix it today. If it shows Cloudflare's marker, the rules came from your Cloudflare settings, so change them there. If the address shows an error page with a 5xx code, ask whoever hosts your site to fix it.
4. **Do not pay for an llms.txt.** If your platform makes one, leave it. If it does not, it is optional, and Google says its search ignores it.

Our [free SEO audit](https://ndcompany.in/free-seo-audit) checks robots.txt, whether pages are blocked from crawlers and how ready a site is for AI search, and emails the report as a PDF. To test a site yourself, [ShoutingToad, our free and open-source SEO spider](https://ndcompany.in/open-source/shoutingtoad), requests your pages as the AI crawlers do after a crawl and shows whether robots.txt or a firewall is turning each one away.

## Questions people ask

### Should a small business block GPTBot?

Only if you object to your pages training OpenAI's models. Blocking GPTBot does not remove you from ChatGPT search, which uses OAI-SearchBot. In our 2026 sample 3.0% of small business sites blocked GPTBot, and most of them did it through a Cloudflare setting.

### Does blocking AI crawlers hurt Google rankings?

No. Google-Extended and the other AI training tokens do not affect inclusion in Google Search, according to Google's own documentation. Blocking Googlebot itself does, and 38 sites in our sample did that by accident with a `Disallow: /` rule for every crawler.

### Do I need an llms.txt file?

No. Google says Google Search ignores AI text files, and we found no AI company that says its crawler reads one. 20.5% of the sites in our 2026 sample had one, mostly made by Wix, Shopify or an SEO plugin without the owner asking.

### How do I know if Cloudflare is blocking AI crawlers on my site?

Open your robots.txt. If it starts with "# BEGIN Cloudflare Managed content", Cloudflare wrote the AI rules. Edge blocking leaves no trace in the file, so check the AI crawler settings in your Cloudflare dashboard as well.

### What percentage of websites block AI crawlers?

Among small business websites in our 2026 study, 3.4% of the sites that allow Google blocked at least one AI crawler. That figure covers independent restaurants, cafes, dentists, law firms and hair salons only, so read it as a small business figure, not a share of the whole web.

## The data

The rows for all 4,564 sites that answered are in [a CSV file (ai-crawlers-2026.csv)](https://ndcompany.in/assets/data/ai-crawlers-2026.csv): country, industry, whether the site had a robots.txt (or a server error in its place), which platform made the file when we could tell, whether it carried a Content-Signal line, whether it had an llms.txt and who made it, and for each of the 16 crawlers whether the file names it and whether it allows the homepage. We plan to repeat the study each year with the same method, so the change can be measured as Google's and Microsoft's 2027 training controls arrive.

## How to cite this study

Please cite it as: N&D Co., "How many small business websites block AI crawlers? A study of 4,564 sites", November 2026, https://ndcompany.in/blogs/ai-crawler-blocking-study, with a link to this page. If you quote a single figure, give the base with it, for example "3.4% of 4,482 small business websites that allow Googlebot", and say that it counts robots.txt rules only, not blocks at the server or CDN.

## How we can help

We are a brand and growth agency in Kolkata, India, working with clients in the US, the UK, the Netherlands, the UAE and elsewhere. Our [SEO services](https://ndcompany.in/services/seo-services) start with an audit that covers crawling and robots.txt, and we set up AI crawler rules to match what the business has decided, not a default. Businesses near us can read about our [SEO work in Kolkata](https://ndcompany.in/locations/india/west-bengal/kolkata/seo). Agencies that resell SEO under their own name can order the same audit unbranded from our [white label SEO](https://ndcompany.in/white-label/seo) page.

- [AI search](https://ndcompany.in/tags/ai-search)
- [Technical SEO](https://ndcompany.in/tags/technical-seo)

## Share this post

- [Share on X](https://twitter.com/intent/tweet?text=How%20many%20small%20business%20websites%20block%20AI%20crawlers%3F%20A%20study%20of%204%2C564%20sites&url=https%3A%2F%2Fndcompany.in%2Fblogs%2Fai-crawler-blocking-study&via=NDCoofficial)
- [Share on Facebook](https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fndcompany.in%2Fblogs%2Fai-crawler-blocking-study)
- [Share on LinkedIn](https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fndcompany.in%2Fblogs%2Fai-crawler-blocking-study)
- [Share on WhatsApp](https://wa.me/?text=How%20many%20small%20business%20websites%20block%20AI%20crawlers%3F%20A%20study%20of%204%2C564%20sites%20https%3A%2F%2Fndcompany.in%2Fblogs%2Fai-crawler-blocking-study)
- [Share on Telegram](https://t.me/share/url?url=https%3A%2F%2Fndcompany.in%2Fblogs%2Fai-crawler-blocking-study&text=How%20many%20small%20business%20websites%20block%20AI%20crawlers%3F%20A%20study%20of%204%2C564%20sites)
- [Share on Reddit](https://www.reddit.com/submit?url=https%3A%2F%2Fndcompany.in%2Fblogs%2Fai-crawler-blocking-study&title=How%20many%20small%20business%20websites%20block%20AI%20crawlers%3F%20A%20study%20of%204%2C564%20sites)
- [Share on Threads](https://www.threads.net/intent/post?text=How%20many%20small%20business%20websites%20block%20AI%20crawlers%3F%20A%20study%20of%204%2C564%20sites%20https%3A%2F%2Fndcompany.in%2Fblogs%2Fai-crawler-blocking-study)
- [Share on Bluesky](https://bsky.app/intent/compose?text=How%20many%20small%20business%20websites%20block%20AI%20crawlers%3F%20A%20study%20of%204%2C564%20sites%20https%3A%2F%2Fndcompany.in%2Fblogs%2Fai-crawler-blocking-study)
- [Share on Pinterest](https://www.pinterest.com/pin/create/button/?url=https%3A%2F%2Fndcompany.in%2Fblogs%2Fai-crawler-blocking-study&media=https%3A%2F%2Fndcompany.in%2Fassets%2Fblog%2Fai-crawler-blocking-study-16x9.png&description=How%20many%20small%20business%20websites%20block%20AI%20crawlers%3F%20A%20study%20of%204%2C564%20sites)
- [Share by email](mailto:?subject=How%20many%20small%20business%20websites%20block%20AI%20crawlers%3F%20A%20study%20of%204%2C564%20sites&body=We%20read%20the%20robots.txt%20of%204%2C564%20small%20business%20websites%20in%2010%20countries%3A%203.4%25%20block%20an%20AI%20crawler%2C%20two%20thirds%20through%20Cloudflare.%2020%25%20have%20an%20llms.txt.%0A%0Ahttps%3A%2F%2Fndcompany.in%2Fblogs%2Fai-crawler-blocking-study)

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
      "@id": "https://ndcompany.in/blogs/ai-crawler-blocking-study#article",
      "headline": "How many small business websites block AI crawlers? A study of 4,564 sites",
      "description": "We read the robots.txt of 4,564 small business websites in 10 countries: 3.4% block an AI crawler, two thirds through Cloudflare. 20% have an llms.txt.",
      "image": [
        {
          "@type": "ImageObject",
          "url": "https://ndcompany.in/assets/blog/ai-crawler-blocking-study-16x9.png",
          "width": 1200,
          "height": 675
        },
        {
          "@type": "ImageObject",
          "url": "https://ndcompany.in/assets/blog/ai-crawler-blocking-study-4x3.png",
          "width": 1200,
          "height": 900
        },
        {
          "@type": "ImageObject",
          "url": "https://ndcompany.in/assets/blog/ai-crawler-blocking-study-1x1.png",
          "width": 1200,
          "height": 1200
        }
      ],
      "datePublished": "2026-11-14T00:00:00+05:30",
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
        "@id": "https://ndcompany.in/blogs/ai-crawler-blocking-study#webpage"
      },
      "isPartOf": {
        "@id": "https://ndcompany.in/blogs#blog"
      },
      "articleSection": "SEO",
      "keywords": "AI search, Technical SEO",
      "genre": "Insight",
      "wordCount": 3080,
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
      "@id": "https://ndcompany.in/blogs/ai-crawler-blocking-study#webpage",
      "url": "https://ndcompany.in/blogs/ai-crawler-blocking-study",
      "name": "AI Crawler Blocking: 4,564 Small Business Sites | N&D Co.",
      "description": "We read the robots.txt of 4,564 small business websites in 10 countries: 3.4% block an AI crawler, two thirds through Cloudflare. 20% have an llms.txt.",
      "isPartOf": {
        "@id": "https://ndcompany.in/#website"
      },
      "breadcrumb": {
        "@id": "https://ndcompany.in/blogs/ai-crawler-blocking-study#breadcrumb"
      },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://ndcompany.in/assets/blog/ai-crawler-blocking-study-16x9.png",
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
      "@id": "https://ndcompany.in/blogs/ai-crawler-blocking-study#dataset",
      "name": "How many small business websites block AI crawlers? A study of 4,564 sites",
      "description": "We read the robots.txt of 4,564 small business websites in 10 countries: 3.4% block an AI crawler, two thirds through Cloudflare. 20% have an llms.txt. Sample: 4,564 small business websites, Ten countries, collected November 2026.",
      "url": "https://ndcompany.in/blogs/ai-crawler-blocking-study",
      "creator": {
        "@id": "https://ndcompany.in/#ndco-organization"
      },
      "publisher": {
        "@id": "https://ndcompany.in/#ndco-organization"
      },
      "license": "https://creativecommons.org/licenses/by/4.0/",
      "isAccessibleForFree": true,
      "keywords": [
        "AI search",
        "Technical SEO"
      ],
      "temporalCoverage": "2026-11",
      "spatialCoverage": "Ten countries",
      "distribution": [
        {
          "@type": "DataDownload",
          "encodingFormat": "text/csv",
          "contentUrl": "https://ndcompany.in/assets/data/ai-crawlers-2026.csv"
        }
      ],
      "subjectOf": {
        "@id": "https://ndcompany.in/blogs/ai-crawler-blocking-study#article"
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
      "@id": "https://ndcompany.in/blogs/ai-crawler-blocking-study#breadcrumb",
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
          "name": "AI crawler study"
        }
      ]
    }
  ]
}
```
