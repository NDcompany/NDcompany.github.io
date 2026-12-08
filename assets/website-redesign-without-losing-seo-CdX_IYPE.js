var e=`import { Link } from 'react-router-dom';
import { Callout, Chart, Figure } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>A redesign costs you Google traffic when the addresses that earned it stop working. You can change the design, the platform and every word. Each old address that had visits or links has to keep answering, or send people straight to the page that replaced it. If it does, Google has little reason to drop you. The losses come from pages that quietly disappear. Between 27 and 30 November 2026 we checked 481,330 web pages on 94,034 websites that all worked in December 2025. A year later, 26% no longer answered at the same address. On the websites that were still online, more than half of the missing pages simply returned "not found". Only 1 in 4 sent visitors on to a replacement.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>Of 481,330 pages that worked in December 2025, 73.9% still answered at the same address in November 2026. 8.2% returned 404, 5.0% sat on a domain that no longer exists, and only 2.9% redirected to another page on the same site.</li>
                    <li>On the 74,466 sites still online, 37,346 pages had stopped answering at their own address. 54.8% of those returned "not found" and 25.0% redirected to a replacement page.</li>
                    <li>Of sites with five or more pages in the sample, 66.0% kept every page, 19.6% lost some and 14.3% lost all of them.</li>
                    <li>Export every address that earns visits or links before you change anything. Give each one a decision: keep it, redirect it to its replacement, or let it go on purpose.</li>
                    <li>Redirect in one hop, permanently, to the equivalent page, never to the homepage, and keep the redirects for at least a year.</li>
                    <li>After our own redesign on 23 October 2026, clicks went from 8 to 36 and impressions from 352 to 2,157. That compares the four weeks before with the four weeks after.</li>
                </ul>
            </Callout>
            <p>Redesigns rarely lose traffic because of the new design. They lose it at the old addresses. This guide is a mix of our 2026 study and Google Search Central's own advice. It shows what happens to those addresses across the web, then how to plan a redesign so yours keep working. Our own move is the worked example. For the wider picture of fixing a site that already has problems, our <Link to="/blogs/technical-seo-checklist">technical SEO checklist</Link> covers the rest.</p>

            <h2 id="study">What happens to a website's pages a year later?</h2>
            <p>Most pages survive, but the ones that do not mostly vanish without a forwarding address. In our 2026 recheck, 73.9% of pages still answered at the same address. We asked every page in our sample for itself again. That was about a year after <a href="https://commoncrawl.org/" target="_blank" rel="noopener noreferrer">Common Crawl</a>, which is the open archive of the web, had saved it.</p>
            <Chart
                type="bar"
                unit="%"
                title="What 481,330 pages that worked in December 2025 answered in November 2026"
                data={[
                    ['Still there, same address', 73.9],
                    ['Not found (404, 410)', 8.2],
                    ['Domain no longer exists', 5.0],
                    ['No response', 2.9],
                    ['Broken HTTPS', 2.5],
                    ['Redirect, same site', 2.9],
                    ['Redirected to another website', 1.8],
                    ['Server error (5xx)', 1.4],
                    ['Redirect ends in error', 0.3],
                    ['Redirected to the homepage', 0.7],
                    ['Other', 0.5],
                ]}
                source="N&D Co. study of 481,330 pages on 94,034 websites, checked 27 to 30 November 2026"
                note="Share of pages. 'Still there' includes pages that only moved from http to https, or gained or lost www or a trailing slash. 'Redirected to another website' includes 1,761 pages sent to another site's homepage, and many such redirects end on a parked or unrelated domain. 'Other' is soft 404s (a 'not found' page that answers 200), other 4xx codes, unusual status codes and redirects done in the page itself."
            />
            <p>Two readings of the 2026 figures matter for a redesign. First, the "still there" share includes pages whose only change was a move from http to https, or a www or trailing slash difference. Those count as the same page, because a single redirect handles them. If your site still answers on plain http, our <Link to="/blogs/website-security-study">website security study</Link> covers the move to HTTPS. Second, many of the lost pages are on websites that no longer exist at all. In particular, 5.0% sat on domains that have gone, and others on servers that do not answer or certificates that expired. Those are businesses that closed or stopped paying for hosting, not redesigns. A site that is simply down is a different problem from a redesign gone wrong, and a redirect map cannot fix it.</p>

            <h3 id="sites-still-online">On websites that are still online</h3>
            <p>To see what redesigns and tidy-ups do, look only at the 74,466 websites where at least one sampled page still answered. They held 393,016 of our pages, which is 81.7% of the study, in November 2026. 37,346 of those no longer answered at their own address. This is where they went:</p>
            <div className="blog-table" role="region" aria-label="What happened to pages that stopped answering on websites still online" tabIndex={0}>
                <table>
                    <caption>37,346 pages that stopped answering at their address, on 74,466 websites still online</caption>
                    <thead>
                        <tr><th scope="col">What the old address does now</th><th scope="col">Pages</th><th scope="col">Share</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Returns "not found" (404, 410 or a not found page that answers 200)</th><td>20,476</td><td>54.8%</td></tr>
                        <tr><th scope="row">Redirects to a replacement page on the same site</th><td>9,352</td><td>25.0%</td></tr>
                        <tr><th scope="row">Redirects to the homepage</th><td>1,996</td><td>5.3%</td></tr>
                        <tr><th scope="row">Redirects, but the redirect ends in an error</th><td>645</td><td>1.7%</td></tr>
                        <tr><th scope="row">No response, server error or broken HTTPS on that page</th><td>3,580</td><td>9.6%</td></tr>
                        <tr><th scope="row">Other (another website, domain errors, redirects done in the page, other codes)</th><td>1,297</td><td>3.5%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>When a page goes away on a live website, it is far more likely to be deleted than moved. Only 1 in 4 of those pages (25.0%) was redirected to a replacement in our 2026 sample. Some deletions are deliberate and fine, for example an old offer or a closed job advert. A redesign that drops pages people still find in Google, or that other sites link to, is a different matter. It throws away traffic that a single redirect would have kept.</p>
            <p>Across whole websites, the picture is the same. Of the 44,356 sites with five or more pages in our sample, 29,289 (66.0%) kept every page. 8,707 (19.6%) lost some and 6,360 (14.3%) lost all of them.</p>

            <h3 id="redirect-quality">When pages were redirected, were the redirects right?</h3>
            <p>Mostly, with one common fault. Leaving out moves to other websites, 18,674 pages in our sample redirected. 73.6% pointed to another page on the same site and 6.5% ended on an error, usually a 404, so the redirect led nowhere. 17.6% went to the homepage, which Google may treat as if the page were gone (more on that below). The rest were redirects done in the page itself. Chains were rare: of 25,853 redirects we could follow, 90.4% took one hop, 8.2% two and 1.4% three or more.</p>

            <h2 id="method">Our methodology</h2>
            <p>Our study is a recheck of a year-old sample of the web. We took Common Crawl's December 2025 crawl (CC-MAIN-2025-51). From 60 of its 300 index files, picked at random, we kept English HTML pages that answered normally at the time. We took a random 1 in 40 of the websites and up to 10 pages from each: 510,289 pages on 98,973 sites. Between 27 and 30 November 2026 we tested every page again with <Link to="/open-source/shoutingtoad">ShoutingToad</Link>, our own open-source crawler. It ran from a server in India, followed redirects up to 10 hops and obeyed each site's robots.txt.</p>
            <p>Each page gets one outcome, and we measured it from the crawler's own records in November 2026. A redirect counts as going to the homepage when the old address was a deeper page and the new one is the root of the site. We left out 25,142 pages that refused our crawler (403, 429 or robots.txt), because we cannot tell what happened to them. We also left out 3,817 pages whose lookups failed on our side after a retry. The shares are of the 481,330 pages left, which is 94.3% of the 510,289 we sampled.</p>
            <p>On the evening of 28 November 2026 our own server had a network fault. As a result, we rechecked every page that had failed with a local error or timed out, between 29 and 30 November. Every one of those local errors cleared on the recheck. 0.6% to 1.0% of each batch of 20,000 still had temporary lookup failures on our side. Those pages are among the 3,817 left out.</p>
            <p>Our analysis was then checked by hand: 20 random pages for each of ten outcomes, requested again with a separate tool. 176 of the 200 agreed (88%), and most of the rest had changed in the two or three days between the checks. The hand check also caught a fault in our first count. Redirects whose target the crawler had not fetched were counted as broken. We found that 13 of 20 of those pages in fact redirected to a working page. We fixed the rule before writing this post in November 2026, and every figure here uses the corrected count.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We requested only public pages that Common Crawl had already saved, up to 10 per site. ShoutingToad obeyed each site's robots.txt and named itself in its user agent, and pages that refused it were left out rather than tried again another way. Our CSV holds outcome counts only, without the page addresses, so no website is named.</p>

            <h2 id="limitations">Limitations of this data</h2>
            <p>Two outcomes are softer than the others. 5 of 20 pages that gave no response (25%) answered on the second try, so that 2.9% share is an upper bound. Our crawler does not follow a redirect onto another website, so "redirected to another website" only says where the page points. On the second check, half of those sampled ended on an error, a parked domain or a spam site.</p>
            <p>Although the sample is large, this is one check from one country, India, in November 2026. A page can work in one country and be blocked in another. A page that answers 200, as 73.9% did, is not proof it holds the same content as a year ago. Common Crawl does not sample the web evenly, as it favours sites that are linked often. In contrast to a closed business, a domain that does not resolve can also be a short DNS fault.</p>
            <p>The samples are large, so the 95% confidence intervals, worked out with the Wilson score method from the counts in our CSV, are narrow. 73.9% of pages still answered (73.8% to 74.0%) and 8.2% returned 404 (8.2% to 8.3%). On websites still online, 54.8% of the lost pages returned "not found" (54.3% to 55.3%) and 25.0% redirected to a replacement (24.6% to 25.5%). Of sites with five or more pages, 66.0% kept every page (65.6% to 66.5%). Pages from one website are not independent of each other, so read these as the narrowest likely ranges.</p>

            <h2 id="inventory">Before you change anything: list every address that matters</h2>
            <p>An address inventory is the full list of pages that bring in visits, links or impressions. In our 2026 study, 54.8% of the pages that vanished from live sites simply returned "not found". An inventory is the step that stops that happening by accident.</p>
            <p>A URL map is the list of every old address and the page that replaces it. According to Google's official documentation on <a href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" target="_blank" rel="noopener noreferrer">site moves with URL changes</a>, updated in August 2026, this is the first step. It says: "Prepare a URL mapping from the current URLs to their corresponding new format." You cannot map what you have not listed. Each source of addresses misses things the others catch, so the best practice is to use three: Google Search Console, Google Analytics and a crawl.</p>
            <ol>
                <li><strong>Search Console:</strong> Performance, then Pages, for the last 16 months. Every page with impressions is a page Google already shows. Export it.</li>
                <li><strong>Analytics:</strong> in GA4, the landing pages report. It shows pages people reach from links, email and social posts that Google never showed.</li>
                <li><strong>A crawl of the old site, plus its sitemap:</strong> pages with no traffic yet that other pages, or other websites, link to.</li>
            </ol>
            <Figure
                src="/assets/blog/website-redesign-without-losing-seo/search-console-performance-pages-16-months-export.webp"
                width={766}
                height={695}
                copies={[480, 640]}
                alt="Search Console's Performance report for ndcompany.in over 16 months, on the Pages tab, with four numbered marks: 1 on the Export button, 2 on the 16 months date button, 3 on the Pages tab and 4 on the row for the old demo page, https://ndcompany.in/webdev/Genco/, with 12 clicks and 720 impressions; the homepage row above it has 137 clicks and 2,588 impressions"
                caption="Step 1 of the inventory in our own Search Console, 3 December 2026. Export (1) saves the list, 16 months (2) is the longest range, and the Pages tab (3) lists the addresses. The old demo page (4) still had impressions, so it needed a decision. The grey band marks the part of the table cut out so the text stays readable."
            />
            <p>When we planned our own move, GA4 showed visits over the previous 12 months to /contact.html, /portfolio.html and /cookies.html. Search Console never listed those addresses. After launch, two more turned up as 404s in GA4 and Search Console. One was a misspelt link to our booking page somewhere on Facebook. The other was a link to one of our posts cut off at a line break. We added a redirect for each as it appeared. Put everything in one sheet: old address, clicks, impressions, the page that replaces it and your decision.</p>

            <h2 id="decide">Keep, redirect or drop: decide each address</h2>
            <p>Each address in the sheet gets one of three decisions. On the sites still online in our 2026 study, 25.0% of the lost pages were redirected and 54.8% simply returned "not found".</p>
            <ul>
                <li><strong>Keep:</strong> the best redirect is none. If the new site can answer at the same address, do that. Our free image to PDF tool had 696 impressions at /tools/image-to-pdf/ on the old site, and we kept that address exactly.</li>
                <li><strong>Redirect:</strong> a redirect is the instruction that sends visitors and Google from an old address to a new one. When a page moves or is merged into another, redirect it to the page that covers the same thing. Google's site move guide says several old pages can point to one new page that combines their content.</li>
                <li><strong>Drop:</strong> some pages should go. Let them return 404 or 410. We dropped an old demo page with 716 impressions and 12 clicks, because the people finding it were looking for something we do not sell. A drop should be a decision in your sheet, not an accident.</li>
            </ul>

            <h2 id="redirects">Redirects that keep their value</h2>
            <p>A good redirect is permanent, direct and specific. In our 2026 sample, 6.5% of same-site redirects ended on an error, so the rules below are worth following one by one.</p>
            <ul>
                <li>Make it permanent, with a 301 or 308. A 301 is the standard permanent redirect code. According to Google's guide to <a href="https://developers.google.com/search/docs/crawling-indexing/301-redirects" target="_blank" rel="noopener noreferrer">redirects and Google Search</a>, a permanent redirect shows the new page in results. A temporary one (302, 303 or 307) keeps showing the old address. Use temporary redirects only for moves you will undo.</li>
                <li>Use one hop. According to Google's crawling documentation, its crawlers <a href="https://developers.google.com/crawling/docs/troubleshooting/http-status-codes" target="_blank" rel="noopener noreferrer">follow up to 10 redirect hops</a>, but every extra hop is another place for the chain to break. A chain is a redirect that leads to another redirect. Point each old address straight at its final page, and run <Link to="/blogs/check-redirect-chains">our redirect chain check</Link> after launch to find the ones you missed.</li>
                <li>Do not send old pages to the homepage. Google's site move guide warns against it (quoted below), because such a redirect "might be treated as a soft 404 error". A visitor who wanted one article and lands on your homepage leaves anyway.</li>
                <li>Redirect on the server where you can. Google lists server-side redirects as the kind it is most likely to read correctly. Next is an instant meta refresh, which is a redirect written in the page itself. JavaScript is the last choice, which it advises only when neither of the others is possible. If the rebuild moves to a JavaScript framework such as React, our post on <Link to="/blogs/react-seo-single-page-apps">SEO for React and single-page apps</Link> covers how to keep its pages readable to Google.</li>
                <li>Keep them for at least a year (Google's wording is quoted below). Update your internal links and sitemap to the new addresses too, so the site itself never relies on its own redirects.</li>
            </ul>
            <blockquote cite="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes">
                <p>Don't redirect many old URLs to one irrelevant single URL destination, such as the home page of the new site.</p>
                <cite>Google Search Central, site moves with URL changes</cite>
            </blockquote>
            <blockquote cite="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes">
                <p>Keep the redirects for as long as possible, generally at least 1 year.</p>
                <cite>Google Search Central, site moves with URL changes</cite>
            </blockquote>
            <p>Our site is static files on GitHub Pages, which cannot send a 301. For our first five weeks, each old address was a small page with an instant meta refresh and a canonical tag. That is the fallback Google documents. The drawback showed when we ran our own redirect checker over them on 27 November 2026. It flagged every one as "not redirected", because the file answers 200 before the browser moves on. On 28 November we moved them to Cloudflare's free Bulk Redirects, which sit in front of the host. It is a list of 27 old spellings, each one a 301 in a single hop that keeps any query string. If your host cannot send 301s, a CDN or DNS proxy in front of it usually can.</p>

            <h2 id="our-move">What we did when we moved our own site</h2>
            <p>On 23 October 2026 ndcompany.in moved from a hand-written site, which had 5 pages showing in Google Search, to the site you are reading, on the same domain. It is now a site of well over 150 pages.</p>
            <ul>
                <li><strong>Kept:</strong> the homepage address and /tools/image-to-pdf/.</li>
                <li><strong>Redirected:</strong> the old terms and privacy pages to the new ones, and every old address GA4 or Search Console showed getting visits.</li>
                <li><strong>Dropped on purpose:</strong> the old demo page, which we also removed in Search Console.</li>
                <li><strong>An old service worker:</strong> a service worker is a script that a browser keeps and runs for a site. The old site installed one that served its homepage from each visitor's own cache, forever. A server cannot fix that on its own. We kept a worker at its old address whose only job is to clear the old cache and load the new site. Check for this if your old site could be installed as an app.</li>
            </ul>
            <Figure
                src="/assets/blog/website-redesign-without-losing-seo/search-console-removals-temporary-removal.webp"
                width={930}
                height={310}
                copies={[480, 640]}
                alt="Search Console's Removals page for ndcompany.in with three numbered marks: 1 on the New request button, 2 on a submitted request for addresses starting with https://ndcompany.in/webdev/Genco/, and 3 on its status, Temporarily removed, requested on Oct 28, 2026"
                caption="Our removal request for the old demo page, as Search Console lists it on 3 December 2026. The New request button (1) is where a request starts. The request (2) covers every address that starts with the old demo path, and its status (3) reads Temporarily removed. We only looked at this screen for the screenshot."
            />
            <div className="blog-table" role="region" aria-label="Our Search Console figures before and after our redesign" tabIndex={0}>
                <table>
                    <caption>ndcompany.in in Google Search Console, four weeks either side of the move on 23 October 2026</caption>
                    <thead>
                        <tr><th scope="col">Measure</th><th scope="col">25 Sep to 22 Oct</th><th scope="col">23 Oct to 19 Nov</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Clicks</th><td>8</td><td>36</td></tr>
                        <tr><th scope="row">Impressions</th><td>352</td><td>2,157</td></tr>
                        <tr><th scope="row">Pages with impressions</th><td>5</td><td>100</td></tr>
                        <tr><th scope="row">Homepage average position</th><td>5.9</td><td>6.1</td></tr>
                        <tr><th scope="row">Average position, all impressions</th><td>6.1</td><td>49.4</td></tr>
                    </tbody>
                </table>
            </div>
            <p>The last row looks like a fall, and it is not one. A hundred new pages started to show, most of them deep in the results, which pulls the average down. The homepage held its place. Read clicks and impressions page by page in Search Console, not the site-wide average. By 27 November 2026, five weeks after the move, the site had 49 clicks and 4,360 impressions across 121 pages. Ours was a small site with little to lose. A site with thousands of ranking pages has far more addresses to map, and far more to lose if it skips that step.</p>

            <h2 id="after-launch">Launch day and the first four weeks</h2>
            <p>Launch day is the start of the checks, not the end. According to Google Search Central's 2026 site move guide, a small to medium-sized site can take a few weeks for most pages to move.</p>
            <ul>
                <li>On launch day, run your redirect sheet through a checker. Every old address should give one 301 to the right page, ending in a 200. ShoutingToad's validate-redirects command does this from a CSV of old and expected addresses. Its migrate command suggests a redirect map from crawls of the old and new site.</li>
                <li>Submit the new sitemap in Search Console, and use URL Inspection on a few important old and new addresses.</li>
                <li>Use Search Console's Change of Address tool only if the domain itself changes. It is a tool for domain moves, not for a redesign on the same domain.</li>
                <li>For the first four weeks, expect rankings to move. Google's site move guide says: "Expect temporary fluctuation in site ranking during the move." Each week, check the Pages report for "Not found (404)" and the Performance report by page, and add redirects for anything you missed. If you want a second pair of eyes on the new site, our <Link to="/blogs/free-seo-audit-how-it-works">free SEO audit</Link> covers the technical side.</li>
            </ul>
            <p>Rankings moving for a few weeks is normal, and Google Search Central expects it too. Our own homepage held its place through the 2026 move. We explain the timing in <Link to="/blogs/how-long-does-seo-take">how long SEO takes</Link>. If you are planning a redesign and want it done this way, that is part of our <Link to="/services/website-design-development">website design and development service</Link>, and checking redirects is also part of our <Link to="/services/seo-services">SEO service</Link>. Dutch readers can read about it on our page on <Link to="/nl/website-vernieuwen" lang="nl">website vernieuwen</Link>.</p>

            <h2 id="checklist">Website redesign SEO checklist</h2>
            <p>This checklist is a summary of the steps above, in the order you need them, based on Google Search Central's 2026 guidance and our own move.</p>
            <ol>
                <li>Export every address with impressions (Search Console, 16 months), visits (GA4 landing pages) or links (a crawl and the old sitemap).</li>
                <li>Give each address one decision in a sheet: keep, redirect to a named page, or drop.</li>
                <li>Keep addresses unchanged wherever the new site can answer at them.</li>
                <li>Redirect with 301 or 308, in one hop, to the equivalent page. No catch-all to the homepage.</li>
                <li>Keep the same domain and HTTPS. A domain move is a separate project, so plan it on its own.</li>
                <li>Update internal links, canonical tags and the sitemap to the new addresses.</li>
                <li>On launch day, test every redirect and submit the new sitemap.</li>
                <li>Check Search Console's 404 report (Pages, then Not found (404)) every week for four weeks and redirect what turns up. A crawl of the live site, as in <Link to="/blogs/find-broken-links">our guide to finding broken links</Link>, catches the ones Google has not reached yet.</li>
                <li>Keep the redirects for at least a year, and longer if people still use them.</li>
                <li>If the old site had a service worker or could be installed as an app, plan how returning visitors get the new site.</li>
            </ol>
            <Figure
                src="/assets/blog/website-redesign-without-losing-seo/search-console-page-indexing-not-found-404-examples.webp"
                width={914}
                height={580}
                copies={[480, 640]}
                alt="Search Console's Page indexing report for ndcompany.in, opened on the Not found (404) reason, with two numbered marks: 1 on a list of three example addresses (a blog address cut short, /products and /community) and 2 on the Last crawled column heading; a bar chart of affected pages by date sits above them"
                caption="The 404 check from the list above, in our own Search Console on 3 December 2026. The examples (1) are the old addresses Google still asks for, and the Last crawled column (2) shows when it last tried each one. Open each address and decide whether it needs a redirect."
            />

            <h2 id="questions">Questions people ask</h2>
            <h3 id="does-redesign-affect-seo">Does a website redesign affect SEO?</h3>
            <p>A redesign affects SEO when it changes the addresses that earned traffic, not because of the new look. In our 2026 study, 26% of pages that worked a year earlier no longer answered at the same address. A redesign that keeps or redirects each of those addresses is the safest kind.</p>
            <h3 id="how-to-redesign-without-losing-seo">How do I redesign a website without losing SEO?</h3>
            <p>The method is a URL map. List every address with impressions, visits or links, give each one a decision, and redirect moved pages in one hop with a 301. Google Search Central's site move guide, updated in 2026, describes the same steps, and it includes a warning about homepage redirects.</p>
            <h3 id="redirect-to-homepage">Should I redirect old pages to the homepage?</h3>
            <p>No. Google's site move guide says a redirect like that "might be treated as a soft 404 error". In our 2026 sample, 17.6% of same-site redirects still went to the homepage. Send each old page to the page that covers the same thing instead.</p>
            <h3 id="how-long-keep-redirects">How long should I keep redirects after a redesign?</h3>
            <p>Keep them for at least one year, as Google Search Central's site move guide says, and longer if people still use them. Our own redirects from the October 2026 move run on Cloudflare Bulk Redirects, which cost us nothing to keep.</p>
            <h3 id="301-vs-302">301 vs 302: which redirect should a redesign use?</h3>
            <p>A 301 is the permanent redirect, and the right one for a redesign. According to <a href="https://developers.google.com/search/docs/crawling-indexing/301-redirects" target="_blank" rel="noopener noreferrer">Google's guide to redirects</a>, a permanent redirect shows the new page in results. A temporary one keeps the old address showing. In <a href="#method">our 2026 sample</a>, 90.4% of redirects took a single hop.</p>
            <h3 id="redesign-vs-rebuild">Redesign vs rebuild: what is the difference for SEO?</h3>
            <p>The main difference is what changes underneath. A redesign is usually a new look on the same platform. A rebuild is a new platform or code base, the kind of project that changes most addresses. Either is safe for SEO when every old address keeps working. In our 2026 study, 66.0% of sites with five or more sampled pages kept every page.</p>

            <h2 id="data">The data</h2>
            <p>The figures in this post are in a <a href="/assets/data/url-survival-2026.csv">CSV file of the study's results</a>. The file includes every outcome and its share, the outcomes on sites still online, the state of each website and the redirect hops. We do not publish the page addresses, so no website in the sample is named. The sample came from Common Crawl's December 2025 crawl, and we plan to check the same pages again in November 2027.</p>
        </>
    );
}
`;export{e as default};