var e=`import { Link } from 'react-router-dom';
import { Callout, Code, Figure } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>A redirect map is a two-column list that pairs every address on your old website with the address that replaces it on the new one. To build one for a site migration, list every old URL, crawl the new site, match each old page to its closest new page, and decide by hand what to do with the pages that have no match. Then load the map into your server as permanent redirects, and check every row on the live site after launch. We did this for our own move to a new website on 23 October 2026. On 1 December 2026, ShoutingToad checked our 29 redirects: 27 passed and 2 were flagged.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>A redirect map is the list of old URLs and their new URLs. Google's guide to site moves calls this mapping important and recommends server-side permanent redirects.</li>
                    <li>From a crawl of our 2025 site and one of the new site, ShoutingToad's migrate command matched 3 of our 4 old indexable pages on its own, with a confidence score and a reason for each.</li>
                    <li>Our real map covers 15 old addresses in 29 rows, and only 2 of the 15 showed up in a crawl of the old site. Old links people still click are the addresses a crawl cannot see.</li>
                    <li>On 1 December 2026, 27 of the 29 redirects passed. The 2 flagged rows were correct 301s to /#contact; ShoutingToad 1.0 drops the #contact part before comparing.</li>
                    <li>Google's guide says to keep redirects for at least 1 year. Ours have no end date.</li>
                </ul>
            </Callout>

            <h2 id="what-is-a-redirect-map">What is a redirect map?</h2>
            <p>A redirect map is a spreadsheet, or a CSV file, with one row per old address: the old URL in the first column and the new URL in the second. It is the plan your server's redirect rules are built from, and the checklist you test them against after launch. A good map also records how sure you are of each match and why. According to Google's guide to <a href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" target="_blank" rel="noopener noreferrer">site moves with URL changes</a>, the mapping comes before anything else, and the redirects should be permanent and server-side. Our map for the 2026 move has 29 rows.</p>
            <blockquote cite="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes">
                <p>It's important to map your old site's URLs to the URLs for the new site.</p>
                <cite>Google Search Central, Site moves with URL changes</cite>
            </blockquote>
            <div className="blog-table" role="region" aria-label="Example rows from our redirect map" tabIndex={0}>
                <table>
                    <caption>Four rows from our own redirect map, live since 28 November 2026</caption>
                    <thead>
                        <tr><th scope="col">Old URL</th><th scope="col">New URL</th><th scope="col">Where we found the old URL</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">/terms-of-services.html</th><td>/terms</td><td>Old site crawl and Search Console</td></tr>
                        <tr><th scope="row">/privacy-policy.html</th><td>/privacy</td><td>Old site crawl and Search Console</td></tr>
                        <tr><th scope="row">/portfolio.html</th><td>/projects</td><td>Analytics visits</td></tr>
                        <tr><th scope="row">/book-a-cll.html</th><td>/book-a-call</td><td>A misspelt link on Facebook, from analytics</td></tr>
                    </tbody>
                </table>
            </div>

            <h2 id="step-1">Step 1: list every old URL</h2>
            <p>Collect old addresses from every source you have, because each one finds addresses the others miss. A crawl of the old site gives you the pages it links to. Search Console gives you the pages Google shows, and analytics gives you the pages people land on. In addition, check backlinks and old emails or ads that link to the site. Our own case shows why. A crawl of our 2025 site found 4 indexable pages, but our final map has 15 old addresses. Only 2 of them came from that crawl. 7 came from analytics and Search Console, such as /portfolio.html and /cookies.html, which old links outside the site still sent visitors to in 2026. The other 6 came from two older projects of ours on the same domain, a blog and a tools portal.</p>

            <h2 id="step-2">Step 2: crawl the new site before launch</h2>
            <p>Crawl the new site on its staging address, or the live site if you are checking after the move. The crawl gives you every new URL with its title, main heading and text, which is what the matching uses. Save it as a file, since you will need it twice. The old site's crawl is also the moment to spot pages nothing links to, which our guide to <Link to="/blogs/find-orphan-pages">finding orphan pages</Link> explains. Our guide to <Link to="/blogs/crawl-website-seo-audit">crawling a website for an SEO audit</Link> covers the settings. For our 2026 example, we crawled the live ndcompany.in, 2,085 URLs with 165 indexable pages, and a copy of the old site served on our own computer from its git history.</p>
            <Code lang="bash" title="The two crawls and the mapping, as we ran them">{\`shouting-toad crawl http://127.0.0.1:8791/ --out old --no-external --no-ai-bots
shouting-toad crawl https://ndcompany.in/ --out new --threads 4 --delay 100
shouting-toad migrate old/crawl.shoutingtoad new/crawl.shoutingtoad --out migration\`}</Code>

            <h2 id="step-3">Step 3: match old pages to new pages</h2>
            <p>Match each old page to the page that now does its job, not to the homepage. <Link to="/open-source/shoutingtoad">ShoutingToad</Link>, our free open-source crawler, has a migrate command that tries, in order: the same URL, the same path, the same title, the same main heading, similar text, and similar words in the URL. It gives each match a confidence from 0 to 100 and a reason. On our example it matched 3 of our 4 old indexable pages. Specifically, the homepage matched by path at 100, and the terms and privacy pages matched by their main heading at 85. Those are the same targets we had chosen by hand in October 2026.</p>
            <Figure
                src="/assets/blog/redirect-map-site-migration/migrate-proposed-map.webp"
                width={1200}
                height={274}
                copies={[480, 640]}
                alt="ShoutingToad migrate output, redirect_map.csv, for our 2025 site mapped to ndcompany.in: the old homepage to / at confidence 100 by path match, terms-of-services.html to /terms and privacy-policy.html to /privacy at 85 by H1 match, and /webdev/Genco/ unmatched at 10 with the closest parent / as a suggestion"
                caption="The map migrate proposed from our two crawls, opened as a table. The old site's address is shortened to (old)."
            />

            <h2 id="step-4">Step 4: decide the unmatched pages by hand</h2>
            <p>An unmatched page needs a decision from you. ShoutingToad leaves it out of the server rules and only suggests the closest parent folder, at a confidence of 10. Our one unmatched page was /webdev/Genco/, a demo from the old site with no equivalent on the new one. We chose to let it return a 404, since nothing on the new site does its job. As a result, it had 61 impressions in Search Console from September to November 2026 and no redirect. Our <Link to="/blogs/website-redesign-without-losing-seo">guide to redesigning without losing SEO</Link> covers when a 404 is better than a weak redirect.</p>

            <h2 id="step-5">Step 5: load the map into your server</h2>
            <p>Each server has its own format for redirect rules. The migrate command writes the same map as an Apache .htaccess file, an nginx file, a Netlify _redirects file and a Cloudflare Bulk Redirects CSV, all with 301 status codes. Our site is on GitHub Pages, which cannot send a 301. For example, our old addresses were small pages with an instant meta refresh until 28 November 2026. Since then Cloudflare answers them with a real 301, from a list of 27 entries. In practice, the hosting decides the format, so check what yours supports before launch day.</p>

            <h2 id="301-vs-302-vs-meta-refresh">301 vs 302 vs meta refresh</h2>
            <p>The main difference is whether the move is permanent and where it happens. A 301 or 308 is a permanent, server-side redirect, which is what a migration needs. A 302 or 307 says the move is temporary. A meta refresh is a tag inside a page that the browser follows. According to Google's guide to <a href="https://developers.google.com/search/docs/crawling-indexing/301-redirects" target="_blank" rel="noopener noreferrer">redirects and Google Search</a>, Google treats an instant meta refresh as permanent, but a server-side redirect is the best practice. In our 2026 check, all 29 rows answered with a 301 and reached a page answering 200 in 1 hop.</p>
            <blockquote cite="https://www.rfc-editor.org/rfc/rfc9110.html#section-15.4.2">
                <p>The 301 (Moved Permanently) status code indicates that the target resource has been assigned a new permanent URI and any future references to this resource ought to use one of the enclosed URIs.</p>
                <cite>RFC 9110, HTTP Semantics, section 15.4.2</cite>
            </blockquote>
            <div className="blog-table" role="region" aria-label="Redirect types compared" tabIndex={0}>
                <table>
                    <caption>Redirect types for a site migration</caption>
                    <thead>
                        <tr><th scope="col">Redirect</th><th scope="col">Permanent?</th><th scope="col">Where it runs</th><th scope="col">Use it for a migration?</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">301 or 308</th><td>Yes</td><td>Server</td><td>Yes, the default</td></tr>
                        <tr><th scope="row">302 or 307</th><td>No</td><td>Server</td><td>No, only for a short-term move</td></tr>
                        <tr><th scope="row">Instant meta refresh</th><td>Google treats it as permanent</td><td>Browser</td><td>Only when the host cannot send a 301</td></tr>
                        <tr><th scope="row">JavaScript redirect</th><td>Not reliable</td><td>Browser</td><td>Last resort</td></tr>
                    </tbody>
                </table>
            </div>

            <h2 id="step-6">Step 6: check every redirect after launch</h2>
            <p>After launch, test the rules that went live, not the spreadsheet. Check each row: the old URL should answer with one 301, straight to the mapped URL, which should answer 200. ShoutingToad's validate-redirects command reads a CSV of old and new URLs, crawls the old ones and reports each problem: a temporary redirect, a chain of hops, a loop, a wrong target or a broken one. It exits with code 2 when any row fails, so it can run in a deployment check. We ran it on our live map on 1 December 2026, and 27 of 29 rows passed.</p>
            <Code lang="bash" title="Checking our live redirects">{\`shouting-toad validate-redirects redirect_map.csv --out redirects --threads 2 --no-external --no-resources\`}</Code>
            <Figure
                src="/assets/blog/redirect-map-site-migration/validate-redirects-results.webp"
                width={1200}
                height={658}
                copies={[480, 640]}
                alt="ShoutingToad validate-redirects results for ndcompany.in, 1 December 2026: rows such as /terms-of-services.html to /terms answering 301 in 1 hop to a page returning 200, marked OK, and /contact.html and /contact mapped to /#contact marked redirects to a different URL than mapped"
                caption="The first 14 of our 29 rows, from redirect_validation.csv, opened as a table. The 2 red rows are correct; the next section explains why."
            />

            <h2 id="the-fragment-case">The two flagged rows: a gap in our own tool</h2>
            <p>The 2 flagged rows send /contact.html and /contact to /#contact, the contact section of our homepage. Our server's answer is right: a 301 with the Location header https://ndcompany.in/#contact. However, ShoutingToad 1.0 drops the #contact part before it compares, so it sees / and reports a different target. That is our bug, and the fix is planned for the next release. Until then, check any target with a # by hand, for example with your browser's network panel. Browsers handle the fragment as RFC 9110 describes, quoted below.</p>
            <blockquote cite="https://www.rfc-editor.org/rfc/rfc9110.html#section-10.2.2">
                <p>If the Location value provided in a 3xx (Redirection) response does not have a fragment component, a user agent MUST process the redirection as if the value inherits the fragment component of the URI reference used to generate the target URI</p>
                <cite>RFC 9110, HTTP Semantics, section 10.2.2</cite>
            </blockquote>
            <p>Our map gives /#contact its own fragment, so a visitor lands on the form either way. The rule matters in the other direction too: a link to an old page with a #section keeps that #section after a redirect without one. Before 28 November 2026, the same tool reported our old meta refresh stubs as "not redirected (200)", which was fair, since the server answered 200. That is what moved us to real 301s. Our guide to <Link to="/blogs/check-redirect-chains">checking redirect chains</Link> covers the hops and loops this check also catches.</p>

            <h2 id="how-long">How long to keep redirects</h2>
            <p>Keep them as long as you can. Old links on other sites, in emails and in bookmarks do not update themselves, and a redirect costs almost nothing to keep. According to Google's site move guide, the minimum is generally 1 year. Our oldest entries cover addresses from our 2025 site, and none of the 27 has an end date. If you are planning a move, our <Link to="/services/website-design-development">website design and development service</Link> includes the map and the check, and our <Link to="/services/seo-services">SEO service</Link> can watch Search Console in the months after.</p>
            <blockquote cite="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes">
                <p>Keep the redirects for as long as possible, generally at least 1 year.</p>
                <cite>Google Search Central, Site moves with URL changes</cite>
            </blockquote>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="what-should-a-redirect-map-include">What should a redirect map include?</h3>
            <p>At least the old URL and the new URL for every old address. Add how sure you are of each match, the reason, and where the old URL came from. Our 2026 map has 29 rows, and the migrate command adds confidence and reason columns.</p>
            <h3 id="redirect-everything-to-homepage">Can I redirect every old page to the homepage?</h3>
            <p>It is a bad idea. Visitors lose the page they wanted and land somewhere that does not answer their question. Map each page to its closest replacement, and let a page with no replacement return a 404, as our old demo page does since 2026.</p>
            <h3 id="how-to-test-redirects">How do I test redirects after a migration?</h3>
            <p>Request every old URL and check for one 301 hop to the mapped URL, which should answer 200. A tool such as ShoutingToad's validate-redirects does this for a whole CSV. Ours checked 29 rows in under 4 seconds in December 2026.</p>
            <h3 id="301-or-308">Should I use a 301 or a 308?</h3>
            <p>Both are permanent. RFC 9110 defines 308 as a permanent redirect that keeps the request method, which matters for forms and APIs, not for normal page visits. Most hosts default to 301, and all 29 of our 2026 redirects use it.</p>
            <h3 id="how-many-redirects">How many redirects is too many?</h3>
            <p>The number of rules does not matter much; the number of hops does. Each old URL should reach its new page in 1 hop. RFC 9110 asks clients to detect redirect loops, and our 2026 check found every row at 1 hop.</p>

            <h2 id="method">Our methodology</h2>
            <p>We built ShoutingToad 1.0.0 from its source code at its latest commit. We restored our old website from our repository's commit of 31 July 2025, changed its own address to the local one so its links and canonicals pointed at itself, served it on our computer and crawled it. We crawled the live ndcompany.in on 1 December 2026, ran migrate on the two crawls, and ran validate-redirects on our real map. We measured the map from the redirect list in our build script, with both spellings that the server answers for each address. We tested only our own site.</p>

            <h2 id="limitations">Limitations of this test</h2>
            <p>Our old site was small: 4 indexable pages, so the matching faced an easy job. A site with thousands of similar pages, such as product variants, will get more low-confidence matches that need checking by hand. Despite that, the steps are the same. The check ran once, from one place, on 1 December 2026; a redirect rule that depends on the visitor's country or device would need checks from each. Finally, the drawback in our own tool's fragment handling is real, and we have said where it misreads.</p>
        </>
    );
}
`;export{e as default};