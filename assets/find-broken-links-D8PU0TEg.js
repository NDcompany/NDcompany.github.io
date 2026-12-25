var e=`import { Link } from 'react-router-dom';
import { Callout, Code, Figure } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>To find broken links on your website for free, with no page limit, crawl the whole site with a free crawler that follows every link, then recheck each error by hand before you fix anything. A broken link is a link whose target answers with an error, such as 404, or does not answer at all. We crawled our own site, ndcompany.in, on 1 December 2026 with ShoutingToad, our free open-source crawler. It checked 2,082 addresses in under nine minutes and flagged 35 external links. Only 1 of them was really broken.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>A full crawl of our 183-page site checked 649 internal and 1,433 external addresses in 516 seconds. Every internal address answered 200.</li>
                    <li>35 external addresses looked broken. After a second check by hand, 1 was a real 404. The other 34 were bot checks, rate limits, connection errors and certificate problems.</li>
                    <li>Some servers answer a HEAD request with 404 when the page works. We saw it on three Google support pages on 1 December 2026, so confirm every error with a GET.</li>
                    <li>A 429 means "slow down", and a 403 with a <code>cf-mitigated</code> header is a bot challenge. Neither one is a dead link.</li>
                </ul>
            </Callout>

            <p>This guide is for site owners and small teams who want every broken link found, not just the first 100 or 500 that free online checkers usually stop at. It covers the method, what a real crawl of our own site found, and how to tell a broken link from a false alarm. If you want the wider list of technical checks first, our <Link to="/blogs/technical-seo-checklist">technical SEO checklist</Link> covers crawling, indexing and sitemaps.</p>

            <h2 id="what-counts">What counts as a broken link</h2>
            <p>A broken link is any link on your pages whose target cannot be loaded. The target can be another page on your own site (an internal link), a page on another site (an external link), or a file such as an image, stylesheet or PDF. Internal links matter most, because you control both ends and visitors expect them to work. According to <a href="https://developers.google.com/search/docs/crawling-indexing/http-network-errors" target="_blank" rel="noopener noreferrer">Google Search Central's page on HTTP status codes</a>, Google's crawlers treat a 404 or 410 as a sign that the content does not exist, so a link to one leads nowhere for people and search engines alike.</p>
            <div className="blog-table" role="region" aria-label="What each answer means for a link check" tabIndex={0}>
                <table>
                    <caption>What each answer means for a link check</caption>
                    <thead>
                        <tr><th scope="col">Answer</th><th scope="col">Meaning</th><th scope="col">Broken?</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">200</th><td>The page loaded</td><td>No</td></tr>
                        <tr><th scope="row">301, 302, 307, 308</th><td>A redirect to another address</td><td>No, but update the link if it points to an old address</td></tr>
                        <tr><th scope="row">404, 410</th><td>Not found, or gone for good</td><td>Yes</td></tr>
                        <tr><th scope="row">5xx</th><td>A server error</td><td>Maybe; check again later</td></tr>
                        <tr><th scope="row">429</th><td>Too many requests</td><td>No: the checker was too fast</td></tr>
                        <tr><th scope="row">403</th><td>Forbidden</td><td>Often a bot check; open it in a browser</td></tr>
                        <tr><th scope="row">No answer</th><td>DNS, connection, timeout or certificate failure</td><td>Maybe; check again from a browser</td></tr>
                    </tbody>
                </table>
            </div>

            <h2 id="step-by-step">How to find broken links on your website, step by step</h2>
            <p>We use this method on our own site and on client sites. Our crawl of 183 pages took under nine minutes, plus the time to recheck and fix what it found.</p>
            <ol>
                <li>Check Google Search Console first. Its Page indexing report lists addresses on your site that Google found answering 404, which often come from old links.</li>
                <li>Crawl the whole site with a crawler that follows every internal link, checks every external link and image, and has no page cap. ShoutingToad is free and runs on Windows, macOS and Linux.</li>
                <li>Sort the results into internal and external, then by status code.</li>
                <li>Fix every internal 404 first: change the link, or add a 301 redirect from the old address.</li>
                <li>Recheck every external error with a GET request or a normal browser before you touch it, because many are false alarms.</li>
                <li>Crawl again after the fixes to confirm the count is zero.</li>
            </ol>
            <p>With ShoutingToad, step 2 is one command. The desktop app does the same with a Start button and an Issues panel. The default cap is 100,000 addresses, and <code>--max-urls</code> raises it, so a free crawl is limited only by your computer's memory and your patience. In practice, set <code>--threads</code> low and add <code>--delay</code> on a small or shared server so the crawl never slows your site for visitors.</p>
            <Code lang="bash" title="The crawl we ran on 1 December 2026">{\`shouting-toad crawl https://ndcompany.in/ --out crawl1 --threads 4 --delay 200 --no-ai-bots

Crawled 2082 URLs in 516.2s (4 URLs/s). Health score: 84/100
1 issues, 22 warnings, 20 opportunities (474 checks run)\`}</Code>

            <h2 id="our-crawl">What we found on our own site</h2>
            <p>The crawl took 516 seconds with 4 threads and a 200 millisecond delay between requests. It found 649 addresses on ndcompany.in itself, including 183 HTML pages and 431 images, and every one answered 200. We found no internal broken links and no internal redirects. That is what we expected, because our build stops if a page links to an address the site does not have. On a site without such a check, internal 404s are usually the first thing to look for.</p>
            <Figure
                src="/assets/blog/find-broken-links/report-summary.webp"
                width={1100}
                height={450}
                copies={[480, 640]}
                alt="ShoutingToad's Technical SEO Audit report for ndcompany.in on 1 December 2026: health score 84 out of 100, 2082 URLs crawled, 165 indexable pages, 18 pages with issues, and internal response codes of 649 success, 0 redirect, 0 client error, 0 server error and 0 no response"
                caption="The top of ShoutingToad's HTML report for our crawl: 649 internal addresses, all answering 200."
            />
            <p>The crawl also checked 1,433 external addresses, the pages our posts cite and the profiles we link. Of those, 1,059 answered 200 straight away and 334 redirected first, which is normal for external sites. The report flagged 35 that answered with an error or not at all, linked from 19 of our pages. Because it lists each finding with its count, the external ones are easy to pick out.</p>
            <Figure
                src="/assets/blog/find-broken-links/report-findings.webp"
                width={1100}
                height={562}
                copies={[480, 640]}
                alt="ShoutingToad's findings list for the crawl: External 403 Forbidden 22 URLs, External Outlinks to Broken Pages 19 URLs, External No Response Other Error 8 URLs, External No Response SSL/TLS Error 3 URLs, External 404 Not Found 1 URL and External Other Server Error 1 URL, among hreflang and content findings"
                caption="The findings list, most important first. The external 403s, no-response errors, the one 404 and the one server error are the 35 links we rechecked by hand."
            />
            <p>We then checked each of the 35 again on 1 December 2026, one GET request each with curl, and opened the stubborn ones in headless Chrome. Only one was really broken: a launch directory's listing page for our free <Link to="/tools/rankguru">on-page checker</Link>, which now answers 404 to every request. The rest fell into the groups in this table, and the next section explains each cause.</p>
            <div className="blog-table" role="region" aria-label="The 35 flagged external links, after a second check" tabIndex={0}>
                <table>
                    <caption>The 35 flagged external links, after a second check on 1 December 2026</caption>
                    <thead>
                        <tr><th scope="col">What the crawler saw</th><th scope="col">Count</th><th scope="col">What the second check showed</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">403 Forbidden</th><td>22</td><td>7 loaded with a plain GET; 15 block automated requests (9 of them with Akamai's server header)</td></tr>
                        <tr><th scope="row">No answer: connection error</th><td>8</td><td>All 8 loaded on their own (4 Google support pages, 3 restaurant listings, 1 app)</td></tr>
                        <tr><th scope="row">No answer: certificate error</th><td>3</td><td>Government sites whose certificate chain the crawler could not verify; one opened in Chrome</td></tr>
                        <tr><th scope="row">999 (not a real status)</th><td>1</td><td>LinkedIn's answer to automated requests; the profile exists</td></tr>
                        <tr><th scope="row">404 Not Found</th><td>1</td><td>Really broken</td></tr>
                        <tr><th scope="row">Total</th><td>35</td><td>1 broken, 34 false alarms</td></tr>
                    </tbody>
                </table>
            </div>

            <h2 id="false-alarms">False alarms: links that look broken but are not</h2>
            <p>A false alarm is a link a checker reports as broken when a person in a browser would see the page. On our site, false alarms outnumbered real broken links by 34 to 1. They come from five causes. We have met most of them in our studies, which have checked tens of thousands of sites with ShoutingToad since November 2026.</p>

            <h3 id="head-vs-get">HEAD vs GET: a 404 that is not a 404</h3>
            <p>A link checker usually sends a HEAD request first, which asks for the headers without the page, because it is faster. The HTTP standard says HEAD should behave like GET, and it even names link checking as the reason HEAD exists. According to <a href="https://www.rfc-editor.org/rfc/rfc9110.html#name-head" target="_blank" rel="noopener noreferrer">RFC 9110, the HTTP Semantics standard</a>:</p>
            <blockquote cite="https://www.rfc-editor.org/rfc/rfc9110.html#name-head">
                <p>"HEAD is used to obtain metadata about the selected representation without transferring its representation data, often for the sake of testing hypertext links or finding recent modifications."</p>
                <p><cite>IETF, RFC 9110</cite>, <a href="https://www.rfc-editor.org/rfc/rfc9110.html#name-head" target="_blank" rel="noopener noreferrer">HTTP Semantics, section 9.3.2 HEAD</a>.</p>
            </blockquote>
            <p>Not every server follows it. On 1 December 2026 we sent a HEAD and then a GET to three Google support pages. Each one answered HEAD with 404 and GET with 200 or a redirect. A checker that trusts HEAD would report all three as broken. ShoutingToad 1.0 confirms every HEAD error with a GET before it calls a link broken, and so should any checker you use.</p>
            <Code lang="bash" title="The same Google support page, two methods, 1 December 2026">{\`curl -s -o /dev/null -I -w "%{http_code}" https://support.google.com/business/answer/7091
404
curl -s -o /dev/null -w "%{http_code}" https://support.google.com/business/answer/7091
200\`}</Code>

            <h3 id="rate-limits">429 and rate limits</h3>
            <p>A 429 means the server thinks you are sending too many requests and wants you to wait. It says nothing about whether the page exists. According to <a href="https://www.rfc-editor.org/rfc/rfc6585#section-4" target="_blank" rel="noopener noreferrer">RFC 6585, which defines status 429</a>, the answer may carry a Retry-After header that says how long to wait. Google treats it the same way for its own crawler:</p>
            <blockquote cite="https://developers.google.com/search/docs/crawling-indexing/http-network-errors">
                <p>"Google's crawlers treat the 429 status code as a signal that the server is overloaded, and it's considered a server error."</p>
                <p><cite>Google Search Central</cite>, <a href="https://developers.google.com/search/docs/crawling-indexing/http-network-errors" target="_blank" rel="noopener noreferrer">How HTTP status codes, and network and DNS errors affect Google Search</a>.</p>
            </blockquote>
            <p>For example, a Shopify store we audited in November 2026 answered 429 with <code>Retry-After: 60</code> to 49 of its 2,508 addresses, even at one request every 2.5 seconds. ShoutingToad 1.0 never counts a 429 as broken. It waits and retries twice, but it caps the wait at 30 seconds, so a few addresses on a strict server can still end the crawl at 429. Recheck those later, one at a time. Our own crawl met a gentler version of the same thing: four Google support pages dropped the connection with an HTTP/2 error that named "excessive load", and all four answered 200 when we fetched them again alone.</p>

            <h3 id="bot-checks">Bot checks: 403s from Cloudflare, Akamai and others</h3>
            <p>Many large sites put a bot check in front of their pages, and a crawler is a bot. Cloudflare's challenge page answers with a 403 and a header that says so. According to <a href="https://developers.cloudflare.com/cloudflare-challenges/challenge-types/challenge-pages/detect-response/" target="_blank" rel="noopener noreferrer">Cloudflare's documentation on detecting a challenge page</a>, the response carries <code>cf-mitigated: challenge</code>. ShoutingToad 1.0 lists that 403 but never counts it as a broken link. Other services give no such sign. In our crawl, nine 403s came from servers that send Akamai's server header, including six pages of the US Federal Trade Commission. A plain GET got a 404 from the same FTC pages, though we read one of them normally the same day. In other words, a bot check can even answer 404. Open any 403 in your own browser before you remove the link, and never try to get past the check with a faked browser.</p>

            <h3 id="connection-errors">Connection errors and certificates</h3>
            <p>Eleven of our flagged links got no answer at all. Eight were connection errors that cleared on a second try. Three were Indian government sites whose security certificate the crawler could not verify, because the server did not send the full certificate chain. Even so, one of the three opened normally in Chrome. These are worth a second look, but they are rarely dead links.</p>

            <h3 id="odd-codes">Odd status codes</h3>
            <p>Some sites invent their own answers. LinkedIn answered our crawler with 999, which is not a status in the HTTP standard, and the profile behind it exists. TikTok's advertising site answered 451, "Unavailable For Legal Reasons", to our requests from India, so the same link may work in another country. Four European Union law pages also answered 202 to the crawler, and the one we rechecked answered 200 to a plain request. Treat any code you do not recognise as "check by hand".</p>

            <h2 id="internal-vs-external">Internal vs external broken links</h2>
            <p>The main difference is who can fix them. An internal broken link is your own mistake, and you fix it in minutes: correct the link, or redirect the old address with a 301. An external one depends on someone else's site, which may move a page, close down or block bots for a day. Specifically, fix internal 404s at once, and recheck external errors before you change anything. For an external page that has really gone, link to its new address, a replacement source or an archived copy, or remove the link.</p>

            <h2 id="how-to-fix">How to fix each kind of broken link</h2>
            <div className="blog-table" role="region" aria-label="How to fix each kind of broken link" tabIndex={0}>
                <table>
                    <caption>How to fix each kind of broken link</caption>
                    <thead>
                        <tr><th scope="col">What you found</th><th scope="col">What to do</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Internal link to a 404</th><td>Correct the link. If the page moved, also add a 301 from the old address.</td></tr>
                        <tr><th scope="row">Internal link to a redirect</th><td>Point the link at the final address, so visitors skip a hop.</td></tr>
                        <tr><th scope="row">Missing image or file</th><td>Restore the file, or change the address in the page.</td></tr>
                        <tr><th scope="row">External 404 or 410</th><td>Find the new address, use another source, or remove the link.</td></tr>
                        <tr><th scope="row">External 403, 429, 999 or no answer</th><td>Open it in a browser first. Leave it if it loads.</td></tr>
                    </tbody>
                </table>
            </div>
            <p>After the fixes, crawl again and compare the two runs, because a fix can break something else. If you would rather we did it, our <Link to="/services/seo-services">SEO service</Link> includes a full crawl and a fix list, and our <Link to="/blogs/free-seo-audit-how-it-works">free SEO audit</Link> shows what we check first. For a whole site rebuilt with working links from the start, see our <Link to="/services/website-design-development">website design and development service</Link>.</p>
            <p>ShoutingToad is free and open source under the AGPL-3.0 licence, and its <Link to="/open-source/shoutingtoad">project page</Link> has the downloads, the full list of checks and the source code. You can run the same crawl on your own site with the command above.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-free">How do I find broken links on my website for free?</h3>
            <p>Use Google Search Console's Page indexing report for 404s Google already knows, then crawl the whole site with a free crawler such as ShoutingToad. Its default cap is 100,000 addresses, which you can raise, and it checked our 2,082 addresses in 516 seconds on 1 December 2026.</p>
            <h3 id="q-bad-for-seo">Are broken links bad for SEO?</h3>
            <p>They waste a visitor's click and a crawler's request. Google Search Central says it does not process newly found 404 pages, so a broken internal link leads search engines nowhere. Fix internal ones first; a few broken external links matter less.</p>
            <h3 id="q-403">Why does my link checker report links that work?</h3>
            <p>Usually because the other site blocked the checker, not the reader. In our crawl, 34 of 35 flagged external links were false alarms: bot checks answering 403, rate limits, connection errors, certificate problems and a 999 from LinkedIn. Open each one in a browser before you change it.</p>
            <h3 id="q-head">Why does a link show 404 in a checker but open in my browser?</h3>
            <p>The checker probably sent a HEAD request, and some servers answer HEAD with 404 even when the page exists. Three Google support pages did this on 1 December 2026. A good checker confirms every error with a GET, which is what a browser sends.</p>
            <h3 id="q-how-often">How often should I check for broken links?</h3>
            <p>After every redesign or site move, and every few months otherwise, more often on a site that links out a lot. Our own build blocks internal broken links on every deploy, and we recheck external links with a full crawl, which took under nine minutes for 2,082 addresses.</p>

            <h2 id="methodology">Our methodology</h2>
            <p>We built ShoutingToad 1.0.0 from its source code and crawled ndcompany.in on 1 December 2026 from a Windows PC in India, with 4 threads, a 200 millisecond delay and the default settings otherwise, including external link checks. We took the counts from its <code>internal.csv</code> and <code>issue_urls.csv</code> exports. We then rechecked each of the 35 flagged external addresses the same day with one GET request each in curl, and opened the ones that still failed in headless Chrome. The HEAD and GET test used three Google support pages. The 429 figures come from a ShoutingToad crawl of a Shopify store in November 2026.</p>
            <h3 id="limitations">Limitations of this data</h3>
            <p>One crawl of one site on one day is a small sample, and our site has no internal broken links by design, so it shows the external side better than the internal one. A site that blocks a crawler may also block it differently tomorrow, from another country or at another speed. However, every count above comes from a real crawl and a real recheck, and anyone can repeat the crawl with the same command.</p>
        </>
    );
}
`;export{e as default};