var e=`import { Link } from 'react-router-dom';
import { Callout, Code, Figure } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>To crawl a website for an SEO audit, point a crawler at the homepage and let it follow every internal link, the way a search engine does. Then read what it found, from the most serious type of finding down. The setup takes a few minutes and decides how useful the result is. It covers how fast to crawl, whether to obey robots.txt, which user agent to use, and whether to read the sitemap and run JavaScript. On 1 December 2026 we crawled our own site, ndcompany.in, with ShoutingToad, our free open-source crawler. It read 2,085 URLs in 363 seconds and gave the site a health score of 84 out of 100.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>A website crawl is the first step of a technical SEO audit: a program visits every page it can reach and records what each one returns.</li>
                    <li>Our crawl of ndcompany.in on 1 December 2026 read 2,085 URLs, including 165 indexable pages, in 363 seconds at 4 requests at a time.</li>
                    <li>It found 1 type of Issue, 23 types of Warning and 20 types of Opportunity, from 474 checks. The one Issue affected 18 filter addresses, not our main pages.</li>
                    <li>Warnings need judgement. One of ours, a missing security policy on 183 pages, did not apply, because our policy is set in each page, not in a header.</li>
                    <li>Crawl sites you do not own slowly, with robots.txt obeyed: 1 or 2 requests at a time and a second between them.</li>
                </ul>
            </Callout>

            <h2 id="what-is-a-website-crawl">What is a website crawl?</h2>
            <p>A website crawl is a program visiting a site page by page, following links from each page to the next, and saving what each address returns. That includes the status code, the title, the headings, the links and the images. Search engines do this all the time. An audit crawler does it once, on purpose, and then checks every page against a list of rules. For example, ShoutingToad 1.0 runs 474 checks in 30 categories. In our December 2026 crawl, the crawler found 649 URLs on our own domain that answered normally, including images and scripts, and 165 indexable pages.</p>

            <h2 id="before-you-start">Before you start: permission and robots.txt</h2>
            <p>Crawl your own site, or a client's with permission, with whatever settings you need. For anyone else's site, obey robots.txt and go slowly. Robots.txt is the file at the root of a site that tells crawlers which paths they may fetch. According to <a href="https://www.rfc-editor.org/rfc/rfc9309.html" target="_blank" rel="noopener noreferrer">RFC 9309, the Robots Exclusion Protocol</a>, published in 2022, it asks crawlers to stay out of some paths but cannot stop them. In addition, the standard says a crawler should not trust a cached copy for more than 24 hours. Our own robots.txt blocks 2 crawlers by name, CCBot and Bytespider, and our audit crawler reported both.</p>
            <blockquote cite="https://www.rfc-editor.org/rfc/rfc9309.html">
                <p>These rules are not a form of access authorization.</p>
                <cite>RFC 9309, Robots Exclusion Protocol</cite>
            </blockquote>

            <h2 id="step-by-step">How to crawl a website, step by step</h2>
            <p>These are the seven steps we follow, with the settings we used on our own site on 1 December 2026. They work in the desktop app and on the command line. We built <Link to="/open-source/shoutingtoad">ShoutingToad</Link>, so read this as our method, not a review. Any crawler that obeys robots.txt and lets you set its speed can follow the same steps. The command at the end is the whole crawl in one line.</p>

            <h3 id="step-1-start-url">Step 1: choose the start URL</h3>
            <p>Start at the homepage, at the exact address the site uses: https or http, with www or without. In practice, a crawl started at the wrong version spends its first request on a redirect, and on some sites it never leaves the redirect. Ours starts at https://ndcompany.in/, the address every page names as its canonical. If you only need part of a site, add an include pattern such as /blogs/ instead of starting deeper, so links from the homepage still count as inlinks.</p>

            <h3 id="step-2-limits">Step 2: set the scope and limits</h3>
            <p>The two limits are the number of URLs and the link depth. ShoutingToad's defaults are 100,000 URLs and a depth of 10, which covers most small and mid-sized sites. Images, scripts and links to other websites count toward the URL limit. As a result, our 165 pages became 2,085 URLs: 649 on our own domain and the rest on other sites we link to. Turn off external link checks if you only want your own pages, but you will miss broken outbound links, which our guide to <Link to="/blogs/find-broken-links">finding broken links</Link> explains.</p>

            <h3 id="step-3-speed">Step 3: set a polite speed</h3>
            <p>Speed is two settings: how many requests run at once, called threads, and the minimum gap between them. More threads finish sooner but load the server more. ShoutingToad's user guide suggests 6 to 16 threads for your own site on good hosting, 2 to 4 with a 200 to 500 ms delay for a client's live site, and 1 to 2 with a second or more for a site you do not own. We used 4 threads and a 100 ms delay on our own site in 2026. If many pages come back as 429 or 503, stop and slow down. According to Google's page on <a href="https://developers.google.com/crawling/docs/troubleshooting/http-status-codes" target="_blank" rel="noopener noreferrer">how HTTP status codes affect its crawlers</a>, even Google backs off when it sees them.</p>
            <blockquote cite="https://developers.google.com/crawling/docs/troubleshooting/http-status-codes">
                <p>5xx and 429 server errors prompt Google's crawlers to temporarily slow down with crawling.</p>
                <cite>Google Search Central, how HTTP status codes affect Google's crawlers</cite>
            </blockquote>

            <h3 id="step-4-user-agent">Step 4: pick the user agent</h3>
            <p>The user agent is the name a crawler gives the server with each request. Use the crawler's own name by default, so the site owner can see who is visiting. A search engine preset, such as Googlebot Smartphone, helps when a site serves crawlers different pages. However, many firewalls block a fake Googlebot that does not come from Google's addresses, and the crawl then fills with 403 errors. We kept ShoutingToad's default name for our 2026 crawl. It also tests 18 AI crawlers' names on 5 pages after the crawl, and on our site all 10 search and user-triggered bots could fetch the start page.</p>

            <h3 id="step-5-sitemaps">Step 5: read the sitemap too</h3>
            <p>A link crawl only finds pages that are linked. Reading the XML sitemap as well finds pages that are listed but not linked, which are called orphan pages. ShoutingToad does this by default: it crawls the links first, then the sitemap URLs it has not seen. On our site the sitemap listed 165 URLs, and 1 of them had no internal links in December 2026. Our guide to <Link to="/blogs/find-orphan-pages">finding orphan pages</Link> walks through that check and what we did about the page it found.</p>

            <h3 id="step-6-javascript">Step 6: decide on JavaScript rendering</h3>
            <p>Rendering means loading each page in a real browser so that content added by JavaScript counts. It is slower, so it is off by default. Turn it on when the site is built with a JavaScript framework and the raw HTML looks empty, or when links appear only after the page loads. Our pages are prerendered to plain HTML, so we left it off in our 2026 crawl. According to Google's <a href="https://developers.google.com/search/docs/crawling-indexing/301-redirects" target="_blank" rel="noopener noreferrer">guide to redirects</a>, rendering "may fail for various reasons", which is why content that needs JavaScript is a risk. Our post on <Link to="/blogs/react-seo-single-page-apps">SEO for single-page apps</Link> covers the rest.</p>

            <h3 id="step-7-run">Step 7: run the crawl and save it</h3>
            <p>Start the crawl and watch the speed and the status codes as it goes. Save the finished crawl, so you can compare it with the next one after fixes. The command line writes an HTML report, CSV files and a saved crawl file in one folder. Our 2026 crawl of 2,085 URLs ran for 363 seconds, about 6 URLs a second.</p>
            <Code lang="bash" title="The crawl we ran on our own site">{\`shouting-toad crawl https://ndcompany.in/ --out report --threads 4 --delay 100\`}</Code>

            <h2 id="what-our-crawl-found">What our crawl of ndcompany.in found</h2>
            <p>Our site scored 84 out of 100 on 1 December 2026. The score starts at 100 and loses points for each check that finds something, weighted by how serious it is and how many pages it affects. No internal page returned a redirect, a 404 or a server error: all 649 internal URLs answered with a 200. The findings were 1 type of Issue, 23 types of Warning and 20 types of Opportunity, on 18 pages with issues. Most warnings were about other websites we link to, such as 18 external pages that answered 403 to a crawler.</p>
            <Figure
                src="/assets/blog/crawl-website-seo-audit/shoutingtoad-report-ndcompany.webp"
                width={1200}
                height={860}
                copies={[480, 640]}
                alt="Top of ShoutingToad's HTML audit report for ndcompany.in, 1 December 2026: health score 84/100, 2085 URLs crawled, 165 indexable pages, 18 pages with issues, 1 issue, 23 warnings and 20 opportunities, 649 internal URLs with a 2xx response and none with a redirect, client error or server error, and the findings by category table"
                caption="The top of the HTML report from our crawl of ndcompany.in, 1 December 2026."
            />
            <div className="blog-table" role="region" aria-label="Findings from our crawl and what we made of them" tabIndex={0}>
                <table>
                    <caption>Selected findings from our crawl of ndcompany.in, 1 December 2026, and our reading of them</caption>
                    <thead>
                        <tr><th scope="col">Finding</th><th scope="col">Type</th><th scope="col">URLs</th><th scope="col">Our reading</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Hreflang: missing return links</th><td>Issue</td><td>18</td><td>Real: our filter links such as /?service=seo-services carry language tags meant for the clean page</td></tr>
                        <tr><th scope="row">Links to broken external pages</th><td>Warning</td><td>19</td><td>Check by hand: many external 403s are bot blocks, not dead pages</td></tr>
                        <tr><th scope="row">Near duplicate content</th><td>Warning</td><td>2</td><td>Real: the blog hub and the founder's page list the same posts</td></tr>
                        <tr><th scope="row">Orphan URL in sitemap</th><td>Warning</td><td>1</td><td>On purpose: /socials is the link in our social bios</td></tr>
                        <tr><th scope="row">Missing Content-Security-Policy</th><td>Warning</td><td>183</td><td>Does not apply: our policy is a meta tag in each page, which a header check cannot see</td></tr>
                        <tr><th scope="row">Empty alt text</th><td>Opportunity</td><td>108</td><td>On purpose: card images inside a link already named by the card title</td></tr>
                    </tbody>
                </table>
            </div>
            <p>The one Issue is a fair catch. Our homepage links to 13 filtered views such as /?service=seo-services, and the projects page to 5 more. Each one copies the language tags of the clean page it belongs to, so the tags do not point back to the filtered address. Our guide to <Link to="/blogs/multilingual-website-mistakes">multilingual website mistakes</Link> explains why those return links matter. It is a small fix on 18 of our 2,085 URLs, and a good example of a finding that is real but low in impact.</p>

            <h2 id="issue-vs-warning-vs-opportunity">Issue vs warning vs opportunity: how to read the results</h2>
            <p>The main difference between the three types is how sure the check can be. ShoutingToad's own guide defines them, and other crawlers use similar groups under other names. In particular, a Warning means "check whether it applies to you", and our missing security policy warning did not. Read Issues first, then Warnings, then Opportunities, and inside each, the ones on the most pages. The table uses the definitions from ShoutingToad's user guide, with counts from our December 2026 crawl.</p>
            <div className="blog-table" role="region" aria-label="Issue compared to warning and opportunity" tabIndex={0}>
                <table>
                    <caption>The three types of finding, and how many of each our crawl triggered in December 2026</caption>
                    <thead>
                        <tr><th scope="col">Type</th><th scope="col">What it means</th><th scope="col">Examples</th><th scope="col">Our crawl</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Issue</th><td>Something is wrong and should be fixed</td><td>Broken links, 5xx errors, duplicate titles</td><td>1 type</td></tr>
                        <tr><th scope="row">Warning</th><td>Probably a problem; check whether it applies to you</td><td>Missing canonical, missing security headers</td><td>23 types</td></tr>
                        <tr><th scope="row">Opportunity</th><td>Not wrong, but improving it can help</td><td>Titles over 60 characters, no structured data</td><td>20 types</td></tr>
                    </tbody>
                </table>
            </div>

            <h2 id="what-to-fix-first">What to fix first</h2>
            <p>Fix what stops pages being reached or indexed before anything about wording. That means internal 404s and 5xx errors, redirect chains and loops, pages blocked by robots.txt by mistake, and noindex on pages you want found. Then fix duplicates and missing titles. For example, our own list after this crawl is short: the hreflang tags on filter links, then the near duplicate pair. Our <Link to="/blogs/technical-seo-checklist">technical SEO checklist</Link> lists what to check by hand, and our guide to <Link to="/blogs/check-redirect-chains">checking redirect chains</Link> covers the most common fix after a redesign. If you would rather hand the audit over, it is part of our <Link to="/services/seo-services">SEO service</Link>.</p>
            <ul>
                <li>Internal 404s and server errors: the pages people cannot reach.</li>
                <li>Redirect chains and loops: each extra hop is a slower page and a weaker signal.</li>
                <li>Indexing mistakes: noindex, robots.txt blocks and canonicals pointing to the wrong page.</li>
                <li>Duplicate and missing titles and descriptions.</li>
                <li>Then the Opportunities, the ones on most pages first.</li>
            </ul>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="how-long-does-a-crawl-take">How long does it take to crawl a website?</h3>
            <p>It depends on the number of URLs, the crawl speed and the server. Our crawl of 2,085 URLs, from a site of 165 pages, took 363 seconds at 4 requests at a time in December 2026. A site of 10,000 pages at a polite speed can take hours.</p>
            <h3 id="is-crawling-a-website-legal">Is it legal to crawl a website?</h3>
            <p>Crawling public pages is common, but terms of service and local laws differ, so this is not legal advice. Crawl your own and your clients' sites freely. For others, obey robots.txt, use a crawler that names itself and keep the speed low.</p>
            <h3 id="free-crawler">Can I crawl a website for free?</h3>
            <p>Yes. ShoutingToad is free and open source with no page limit, and runs on Windows, macOS and Linux. Our 2026 crawl of our own site used it with every check on and no account. Many paid crawlers also have a small free tier.</p>
            <h3 id="what-does-a-crawl-not-show">What does a crawl not show you?</h3>
            <p>A crawl shows what pages return, not how people use them or how Google ranks them. Pair it with Search Console for impressions and indexing, and with real user speed data. Our guide to Core Web Vitals covers the speed side.</p>
            <h3 id="how-often-to-crawl">How often should I crawl my website?</h3>
            <p>Crawl after every redesign, migration or large content change, and on a schedule otherwise, such as monthly. Save each crawl, so the next one can be compared with it. ShoutingToad can compare two saved crawls page by page.</p>

            <h2 id="method">Our methodology</h2>
            <p>We built ShoutingToad 1.0.0 from its source code at its latest commit and ran one crawl of https://ndcompany.in/ on 1 December 2026. We used 4 threads, a 100 ms delay and the default settings for everything else: robots.txt obeyed, sitemaps read, external links and resources checked, the AI crawler test on and JavaScript rendering off. We measured every figure in this post from that crawl's HTML report and CSV files. We checked each finding in the table against the live pages, and our <Link to="/blogs/core-web-vitals-explained">Core Web Vitals guide</Link> covers speed, which a crawl does not measure.</p>

            <h2 id="limitations">Limitations of this test</h2>
            <p>One crawl of one small site shows how the method works, not what is typical. Our site has 165 indexable pages, is prerendered and was built with these checks in mind, so its score of 84 out of 100 says little about other sites. Despite that, the reading of the results applies anywhere. A crawler also sees only what it is allowed to fetch: firewalls, logins and pages built only by JavaScript can hide problems. The health score is a summary, not a ranking factor, and scores from different crawlers are not comparable.</p>
        </>
    );
}
`;export{e as default};