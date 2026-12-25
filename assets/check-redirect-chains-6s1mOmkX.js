var e=`import { Link } from 'react-router-dom';
import { Callout, Code, Figure } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>To check redirect chains and loops on a whole website, list every old address and every spelling of it, then let a crawler follow each one to the end and report the ones that take more than one hop. A redirect chain is a redirect that leads to another redirect before it reaches the page. A redirect loop is a chain that never reaches a page. We checked our own site, ndcompany.in, on 1 December 2026, using the addresses from our 23 October 2026 site move. ShoutingToad found 7 chains in 36 addresses and no loops.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>Google follows up to 10 redirect hops, according to Google Search Central, but each hop slows visitors down. Aim for one.</li>
                    <li>On our site, 30 old addresses each took 1 hop, except one that took 2. The same addresses typed with www took 2 hops, and with http and www they took 3.</li>
                    <li>Chains are often built from rules that are each correct on their own: HTTPS, www to the bare domain, then the old address.</li>
                    <li>We kept one 2-hop chain on purpose, because the shorter rule could have caught a live page and looped.</li>
                </ul>
            </Callout>

            <p>It is written for anyone who has moved or redesigned a site, changed domains, or switched to HTTPS, and wants to know whether the old addresses still lead somewhere in one step. It shows the method with free tools, and it uses our own move as the worked example, with the real hop counts. If you are still planning a move, start with our <Link to="/blogs/technical-seo-checklist">technical SEO checklist</Link>.</p>

            <h2 id="what-are-chains">What redirect chains and loops are</h2>
            <p>A redirect is the server's answer that a page now lives at another address, usually with status 301 (moved for good) or 302 (moved for now). A chain is two or more redirects in a row, such as A to B to C. Each hop is one more request the browser waits for, and on a slow phone network that adds up. According to <a href="https://developers.google.com/search/docs/crawling-indexing/http-network-errors" target="_blank" rel="noopener noreferrer">Google Search Central's page on HTTP status codes</a>, Googlebot stops after a set number of hops:</p>
            <blockquote cite="https://developers.google.com/search/docs/crawling-indexing/http-network-errors">
                <p>"Googlebot generally follows 10 redirect hops when crawling for general web content."</p>
                <p><cite>Google Search Central</cite>, <a href="https://developers.google.com/search/docs/crawling-indexing/http-network-errors" target="_blank" rel="noopener noreferrer">How HTTP status codes, and network and DNS errors affect Google Search</a>.</p>
            </blockquote>
            <p>A loop is a chain that comes back to an address it already visited, so it never ends. Browsers stop it and show an error such as "too many redirects", and search engines get nothing. The HTTP standard expects every client to watch for this. According to <a href="https://www.rfc-editor.org/rfc/rfc9110.html#name-redirection-3xx" target="_blank" rel="noopener noreferrer">RFC 9110, the HTTP Semantics standard</a>:</p>
            <blockquote cite="https://www.rfc-editor.org/rfc/rfc9110.html#name-redirection-3xx">
                <p>"A client SHOULD detect and intervene in cyclical redirections (i.e., "infinite" redirection loops)."</p>
                <p><cite>IETF, RFC 9110</cite>, <a href="https://www.rfc-editor.org/rfc/rfc9110.html#name-redirection-3xx" target="_blank" rel="noopener noreferrer">HTTP Semantics, section 15.4 Redirection 3xx</a>.</p>
            </blockquote>

            <h2 id="chain-vs-loop">Redirect chain vs redirect loop</h2>
            <p>The main difference is that a chain still works and a loop does not. A chain of 2 or 3 hops is a speed and housekeeping problem, and a loop is an outage for every address caught in it.</p>
            <div className="blog-table" role="region" aria-label="Redirect chain vs redirect loop" tabIndex={0}>
                <table>
                    <caption>Redirect chain vs redirect loop</caption>
                    <thead>
                        <tr><th scope="col"></th><th scope="col">Redirect chain</th><th scope="col">Redirect loop</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">What happens</th><td>A to B to C, then the page loads</td><td>A to B to A, forever</td></tr>
                        <tr><th scope="row">What visitors see</th><td>The page, a little later</td><td>A browser error</td></tr>
                        <tr><th scope="row">What Google does</th><td>Follows up to 10 hops</td><td>Gives up; the page cannot be indexed</td></tr>
                        <tr><th scope="row">Typical cause</th><td>Several rules that each add a hop</td><td>Two rules that send each other's addresses back</td></tr>
                        <tr><th scope="row">How urgent</th><td>Fix when you can</td><td>Fix now</td></tr>
                    </tbody>
                </table>
            </div>

            <h2 id="our-site-move">Our worked example: the 23 October 2026 site move</h2>
            <p>On 23 October 2026 we replaced our old hand-written site with the current one, which our post on <Link to="/blogs/react-seo-single-page-apps">React SEO for single-page apps</Link> describes. Some old addresses, such as /contact.html and /portfolio.html, still had visitors in Google Analytics, and a few came from typos in links elsewhere. We keep a list of them in our build script, 15 old addresses each mapped to a new page, and each has two spellings, with and without .html. That makes 30 addresses to check.</p>
            <p>Our host, GitHub Pages, cannot send a 301. So at first each old address was a tiny HTML page with an instant meta refresh and a canonical link to the new page. According to <a href="https://developers.google.com/search/docs/crawling-indexing/301-redirects" target="_blank" rel="noopener noreferrer">Google Search Central's guide to redirects</a>, Google treats an instant meta refresh as a permanent redirect, so this worked for search. Each of those pages looks like this:</p>
            <Code lang="html" title="The fallback page our build writes for /cookies.html">{\`<link rel="canonical" href="https://ndcompany.in/cookies-policy">
<meta http-equiv="refresh" content="0; url=/cookies-policy">
<p>This page has moved to <a href="https://ndcompany.in/cookies-policy">Cookies policy</a>.</p>\`}</Code>
            <p>On 28 November 2026 we added real 301s in front of them. Cloudflare, the network that sits in front of our host, now answers every old address with a 301 from a Bulk Redirects list of 27 entries, before the request reaches GitHub Pages. As a result, the HTML pages stay in the build only as a fallback. Cloudflare's <a href="https://developers.cloudflare.com/rules/url-forwarding/bulk-redirects/reference/parameters/" target="_blank" rel="noopener noreferrer">Bulk Redirects parameters</a> include subpath matching and keeping the query string, and we used both where they were safe.</p>

            <h2 id="how-to-check">How to check redirect chains on a whole site</h2>
            <p>A whole-site check is a crawl, not a single-address test. Single-address checkers in a browser are fine for one link, but they miss the spellings nobody thought of. This is the method we used, and it works with any crawler that reports hops:</p>
            <ol>
                <li>List every old address: your redirect rules, the old sitemap, analytics landing pages and Search Console's list of pages.</li>
                <li>Add the spellings people really use: with and without .html, with and without a trailing slash, http and https, www and the bare domain.</li>
                <li>Run the list through a crawler that follows each redirect to the end and records every hop. ShoutingToad's list mode does this.</li>
                <li>If you have a redirect map of old and new addresses, check that each old one lands on its mapped page in one hop.</li>
                <li>Crawl the live site too, to find internal links that point at a redirect instead of the final page.</li>
                <li>Fix the chains, then run the same list again.</li>
            </ol>
            <p>With ShoutingToad, steps 3 and 4 are two commands. The first audits only the addresses in a file. The second takes a CSV of old and new addresses and lists every one that does not 301 straight to its page:</p>
            <Code lang="bash" title="The two checks we ran on 1 December 2026">{\`shouting-toad list old_urls.txt --out list1 --threads 2 --delay 300 --no-external --no-resources
shouting-toad validate-redirects redirect_map.csv --out vr1

Redirect map: 27 OK, 3 with problems (details in vr1\\\\redirect_validation.csv)
  https://ndcompany.in/tools/RankGuru -> https://ndcompany.in/tools/rankguru: redirect chain (2 hops)
  https://ndcompany.in/contact.html -> https://ndcompany.in/#contact: redirects to a different URL than mapped
  https://ndcompany.in/contact -> https://ndcompany.in/#contact: redirects to a different URL than mapped\`}</Code>

            <h2 id="what-we-found">What ShoutingToad found on ndcompany.in</h2>
            <p>We found that 27 of our 30 mapped addresses went to their page in exactly 1 hop with a 301. The list run, with the www and http spellings added, flagged 7 of 36 addresses as redirect chains and found no loops. ShoutingToad lists them under its Redirects category, as an Issue with the URL count, and writes each one with its hops and final page to <code>redirects.csv</code>.</p>
            <Figure
                src="/assets/blog/check-redirect-chains/redirect-chain-finding.webp"
                width={1100}
                height={150}
                copies={[480, 640]}
                alt="ShoutingToad's findings list for the old addresses on 1 December 2026: Issue, Medium, Redirects: Redirect Chain, 7 URLs; Warning, Low, Response Codes: Internal 301 Moved Permanently, 37 URLs"
                caption="ShoutingToad's report on our 36 old addresses: 7 redirect chains, and 37 permanent redirects in all, counting the hops inside the chains."
            />
            <div className="blog-table" role="region" aria-label="Hops measured for our old addresses" tabIndex={0}>
                <table>
                    <caption>Hops measured for our old addresses, 1 December 2026</caption>
                    <thead>
                        <tr><th scope="col">Address typed</th><th scope="col">Hops</th><th scope="col">Path</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">https://ndcompany.in/cookies.html</th><td>1</td><td>301 to /cookies-policy</td></tr>
                        <tr><th scope="row">https://www.ndcompany.in/cookies.html</th><td>2</td><td>www to the bare domain, then the old-address rule</td></tr>
                        <tr><th scope="row">http://www.ndcompany.in/cookies.html</th><td>3</td><td>http to https, www to bare, then the old-address rule</td></tr>
                        <tr><th scope="row">https://ndcompany.in/tools/RankGuru</th><td>2</td><td>GitHub Pages adds a slash, then the rule for /tools/RankGuru/</td></tr>
                        <tr><th scope="row">https://ndcompany.in/contact.html</th><td>1</td><td>301 to /#contact (flagged by mistake, see below)</td></tr>
                    </tbody>
                </table>
            </div>

            <h3 id="stacked-rules">Chains built from correct rules</h3>
            <p>Three of the chains are the same pattern: an old address typed with www, and the same three with http as well. Each rule in the path is correct on its own. The first turns http into https, the next sends www to the bare domain, and the last sends the old address to its new page. Together they make 3 hops, which is well inside Google's 10. Consequently, any site that has changed its address rules more than once can build the same pattern without noticing. We left these as they are, because none of our pages link to the www spelling of an old address. Adding those spellings to the redirect list would bring each one down to 1 hop.</p>

            <h3 id="chain-we-kept">The chain we kept on purpose</h3>
            <p>/tools/RankGuru, the old address of our free <Link to="/tools/rankguru">on-page checker</Link>, takes 2 hops: GitHub Pages first adds a slash, then our list sends /tools/RankGuru/ to /tools/rankguru. We could have listed the spelling without the slash and made it 1 hop. However, if Cloudflare's matching ignored case, that entry would also catch the live address /tools/rankguru and send it to itself, which is a loop. In practice, a 2-hop chain on an old address beats any risk of a loop on a live page, so we left that spelling out of the list.</p>

            <h3 id="fragment-case">A false alarm: the #contact redirect</h3>
            <p>The two /contact addresses were flagged as going to "a different URL than mapped", but our curl check on 1 December 2026 showed both answer with exactly the mapped target. ShoutingToad 1.0 drops the #contact part before it compares the two, so a correct redirect to a section of a page reads as wrong. It is a known gap in version 1.0, listed for a later release. Meanwhile, recheck any flagged redirect to a <code>#</code> address by hand:</p>
            <Code lang="bash" title="The real answer for /contact.html">{\`curl -sI https://ndcompany.in/contact.html | grep -i "^HTTP\\\\|^location"
HTTP/1.1 301 Moved Permanently
Location: https://ndcompany.in/#contact\`}</Code>

            <h2 id="how-to-fix">How to fix a redirect chain or a loop</h2>
            <p>The fix is the same for every chain: send the first address straight to the final page. On a client site we would work in this order:</p>
            <ul>
                <li>Update internal links that point at a redirect, so your own pages never start a chain. Our crawl of 2,082 addresses on 1 December 2026 found no internal redirects on ndcompany.in, because our build stops on a link to an address the site does not have.</li>
                <li>Rewrite each rule so the old address points at the final page, not at another old address. This matters most after a second or third move.</li>
                <li>Put the HTTPS and www rules first, and include the final page in them where your host allows it.</li>
                <li>For a loop, find the two rules that send each other's addresses back, and change one of them. Test with a browser and with curl before and after.</li>
                <li>Use 301 or 308 for moves that are for good. According to Google Search Central, both mean that a page has permanently moved to a new location.</li>
            </ul>
            <p>If you are fixing broken links at the same time, our guide on how to <Link to="/blogs/find-broken-links">find broken links on your website for free</Link> uses the same crawler on the same site. If you would rather hand it over, our <Link to="/services/seo-services">SEO service</Link> covers redirect maps and migration checks, and our <Link to="/services/website-design-development">website design and development service</Link> handles site moves end to end. ShoutingToad itself is free and open source, with the source code and downloads on its <Link to="/open-source/shoutingtoad">project page</Link>.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-what-is-chain">What is a redirect chain?</h3>
            <p>A redirect chain is two or more redirects in a row before a page loads, such as http to https, then www to the bare domain, then an old address to its new page. On our site, http://www.ndcompany.in/cookies.html took 3 hops on 1 December 2026.</p>
            <h3 id="q-how-many-hops">How many redirect hops does Google follow?</h3>
            <p>Googlebot generally follows 10 redirect hops when crawling general web content, according to Google Search Central. After that it stops. For visitors, every hop is another request, so one hop is the goal and two or three are acceptable on rarely used spellings.</p>
            <h3 id="q-are-chains-bad">Are redirect chains bad for SEO?</h3>
            <p>Short chains still work: Google follows up to 10 hops and processes the final page. They do slow visitors down and make every later move harder, so fix chains on addresses people and links really use, and leave rare spellings for later.</p>
            <h3 id="q-find-loops">How do I find a redirect loop?</h3>
            <p>Crawl your old addresses and every spelling of them with a tool that records each hop and flags a loop. ShoutingToad's redirects.csv has a Loop column for each address. A browser shows "too many redirects", and curl with -L stops with an error after its limit.</p>
            <h3 id="q-meta-refresh">Is a meta refresh a redirect for SEO?</h3>
            <p>Yes, if it is instant. Google Search Central says it treats an instant meta refresh as a permanent redirect. We used them for our old addresses for five weeks, from 23 October to 28 November 2026, until Cloudflare's 301s replaced them.</p>

            <h2 id="methodology">Our methodology</h2>
            <p>We built ShoutingToad 1.0.0 from its source code and ran it on 1 December 2026 from a Windows PC in India. The list run used 36 addresses: the 30 spellings of the 15 old addresses in our build script, plus the www and http-with-www spellings of three of them, with 2 threads and a 300 millisecond delay. The validation run used a CSV of the 30 spellings and their mapped pages. We checked the hop paths by hand with curl the same day, and took the site-wide internal redirect count from a full crawl of 2,082 addresses.</p>
            <h3 id="limitations">Limitations of this check</h3>
            <p>Our site is small and has moved once, so its chains are short and easy to explain. A site that has moved three times, or changed domains, will have longer and stranger chains. We also tested only the spellings we listed, and an address nobody listed is never checked. Although the counts are real, they describe one site on one day.</p>
        </>
    );
}
`;export{e as default};