var e=`import { Link } from 'react-router-dom';
import { Callout, Code, Figure } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>An orphan page is a page on your website that no other page links to. To find orphan pages, compare two lists. The first is every page a crawler reaches by following your links. The second is every page you know exists, from your sitemap, Search Console, analytics and your website's admin. Any page on the second list but not the first is an orphan. On 1 December 2026 we ran this check on our own site with ShoutingToad, our free open-source crawler. It crawled 2,085 URLs and found 1 orphan among 165 indexable pages.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>An orphan page is a page with no internal links pointing to it. Visitors cannot click their way to it, and search engines find it only through a sitemap or links from other sites.</li>
                    <li>Our crawl of ndcompany.in on 1 December 2026 found 1 orphan among 165 indexable pages: /socials, the page in our social media bios, which nothing on the site links to.</li>
                    <li>Search Console listed 122 of our pages with impressions from 2 September to 28 November 2026. 5 of them were not reachable by links, and only 1 of those was a true orphan.</li>
                    <li>The sitemap of our old 2025 website listed its own 404 page, which the same check flagged. Many "orphans" are sitemap mistakes, not pages to link.</li>
                    <li>A crawler cannot find a page that has no link, no sitemap entry and no visits. For those, export the page list from your website's admin.</li>
                </ul>
            </Callout>

            <h2 id="what-is-an-orphan-page">What is an orphan page?</h2>
            <p>An orphan page is a live page, answering normally, that no other page on the same website links to. It may still be in the sitemap, in Google's index or in an old email. However, a visitor on your site cannot reach it by clicking. Orphans usually appear when a menu changes, a campaign page is published on its own, or a redesign drops a section but keeps its pages. In our December 2026 crawl, 1 of our 165 indexable pages was one. According to Google's guide on <a href="https://developers.google.com/search/docs/crawling-indexing/links-crawlable" target="_blank" rel="noopener noreferrer">making links crawlable</a>, every page you care about needs a link:</p>
            <blockquote cite="https://developers.google.com/search/docs/crawling-indexing/links-crawlable">
                <p>Every page you care about should have a link from at least one other page on your site.</p>
                <cite>Google Search Central, Link best practices for Google</cite>
            </blockquote>

            <h2 id="why-orphan-pages-matter">Why orphan pages matter</h2>
            <p>Links are how people and search engines move around a website. A page with no internal links gets no visitors from the rest of the site, and search engines see no sign from your own pages that it matters. A sitemap helps search engines find a page, but it says nothing about how much the page matters to you. According to Google's <a href="https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview" target="_blank" rel="noopener noreferrer">sitemaps overview</a>, a sitemap "doesn't guarantee that all the items in your sitemap will be crawled and indexed". As a result, an orphan in the sitemap may be crawled rarely, and an orphan outside it may never be found. Google's own figure for a small site is "about 500 pages or fewer", and ours has 165.</p>
            <blockquote cite="https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview">
                <p>If your site's pages are properly linked, Google can usually discover most of your site.</p>
                <cite>Google Search Central, Learn about sitemaps</cite>
            </blockquote>

            <h2 id="the-lists">The lists you compare</h2>
            <p>The method is the same whatever tool you use. You need one list of pages reached by links, and one or more lists of pages known to exist. Use every list you have, because each one catches orphans the others miss. In particular, the admin export is the only list that shows pages with no sitemap entry and no visits. The table shows where each list comes from and what it adds, from our own check in 2026.</p>
            <div className="blog-table" role="region" aria-label="Lists to compare when finding orphan pages" tabIndex={0}>
                <table>
                    <caption>Where each list of pages comes from, and what it showed on ndcompany.in in December 2026</caption>
                    <thead>
                        <tr><th scope="col">List</th><th scope="col">Where to get it</th><th scope="col">What it adds</th><th scope="col">Our result</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Crawl by links</th><td>A crawler started at your homepage</td><td>The pages people can click to</td><td>165 indexable pages</td></tr>
                        <tr><th scope="row">XML sitemap</th><td>/sitemap.xml or the file named in robots.txt</td><td>Pages you told search engines about</td><td>165 URLs, 1 orphan</td></tr>
                        <tr><th scope="row">Search Console</th><td>Performance report, Pages tab, exported</td><td>Pages Google shows in results</td><td>122 pages, 5 not linked</td></tr>
                        <tr><th scope="row">Analytics</th><td>Landing pages report</td><td>Pages people arrive on from anywhere</td><td>Not used in this check</td></tr>
                        <tr><th scope="row">Website admin</th><td>The page list in WordPress, Shopify or your builder</td><td>Pages with no link, no sitemap entry and no visits</td><td>Our pages are built from code, so the sitemap covers them</td></tr>
                    </tbody>
                </table>
            </div>

            <h2 id="how-to-find-orphan-pages">How to find orphan pages, step by step</h2>
            <p>A crawler does the comparison for you if it reads the sitemap after following the links. <Link to="/open-source/shoutingtoad">ShoutingToad</Link> does this by default. It first crawls every page it can reach from the start page, then requests the sitemap URLs it has not seen yet. Any sitemap page that no crawled page links to gets the warning "Orphan URL (in Sitemap, No Inlinks)". It is free, open source and has no page limit. We built it, so take this as our method, not a neutral review. These are the steps we ran on 1 December 2026.</p>
            <ol>
                <li>Install ShoutingToad from its GitHub releases page, or use the desktop app.</li>
                <li>Check that "Crawl URLs found in XML sitemaps (finds orphan pages)" is ticked in Spider settings. It is on by default; the command line turns it off only with <code>--no-sitemaps</code>.</li>
                <li>Crawl your homepage. On a site you own, the default speed is fine. On our 165 pages it took about 6 minutes at 4 requests at a time.</li>
                <li>Open the Issues panel, or <code>issue_urls.csv</code>, and filter for the check <code>sitemaps.orphan</code>. The related check <code>links.no_inlinks</code> lists the same pages.</li>
                <li>Export Search Console's pages with impressions and look up each one in the crawl's <code>internal.csv</code>. A page missing there, or with 0 inlinks, is the second kind of orphan.</li>
            </ol>
            <p>For step 5, use the Pages tab of the Performance report. According to Google's help page on the <a href="https://support.google.com/webmasters/answer/7576553" target="_blank" rel="noopener noreferrer">Search Console Performance report</a>, it shows the past three months by default, which is the window we used in 2026. Pages on that list that your crawl never reached are the ones Google knows but your menu forgets. The same crawl also finds broken internal links, which our guide to <Link to="/blogs/find-broken-links">finding broken links</Link> covers step by step.</p>
            <Figure
                src="/assets/blog/find-orphan-pages/search-console-performance-pages-export.webp"
                width={680}
                height={695}
                copies={[480, 640]}
                alt="Search Console's Performance report for ndcompany.in over 3 months, on the Pages tab, with four numbered marks: 1 on the Export button, 2 on the 3 months date button, 3 on the Pages tab and 4 on the first row, https://ndcompany.in/ with 36 clicks and 946 impressions; the rows below list the Quatgio scam email post, the founder's team page, the digital marketing service, MailGrab and two blog posts"
                caption="Step 5 in our own Search Console, 3 December 2026. Export (1) saves the list, the date range (2) is three months, and the Pages tab (3) lists the addresses. Look up each address (4) in your crawl. The grey band marks the empty middle of the table, cut out so the text stays readable."
            />
            <Code lang="bash" title="The crawl we ran on our own site">{\`shouting-toad crawl https://ndcompany.in/ --out report --threads 4 --delay 100\`}</Code>
            <Figure
                src="/assets/blog/find-orphan-pages/orphan-finding-socials.webp"
                width={1032}
                height={184}
                copies={[480, 640]}
                alt="ShoutingToad's HTML audit report for ndcompany.in, 1 December 2026: the warning Sitemaps: Orphan URL (in Sitemap, No Inlinks), 1 URL, with the advice to link to it from relevant pages or remove it if obsolete, and the URL https://ndcompany.in/socials"
                caption="The one orphan in our crawl of 1 December 2026, as ShoutingToad's HTML report shows it."
            />

            <h2 id="what-we-found">What we found on our own site</h2>
            <p>We found one orphan, and it is one on purpose. /socials is the link in our social media bios, so its visitors arrive from those apps, not from our menu. With no internal link, search engines see it as unimportant, and for a page made for social visitors that is fine. Search Console agreed, with 1 impression in 88 days. We could add a footer link if we wanted it found in search. The check worked as intended in 2026: it found the page, and the decision stayed with us.</p>
            <p>Search Console added 4 more pages that our links do not reach, from 2 September to 28 November 2026. None of them was a true orphan. Two are addresses from our old site, /terms-of-services.html and /privacy-policy.html, which now send a 301 redirect to the new pages. One is /tools/, another spelling of /tools. The last is /webdev/Genco/, a demo from the old site that we removed on purpose, with 61 impressions in that period. It now returns a 404, which is the right answer for a page that is gone. Our guide to <Link to="/blogs/check-redirect-chains">checking redirect chains</Link> covers the redirect side.</p>

            <h2 id="old-site">The orphan in our old sitemap</h2>
            <p>We also restored our old website from its git history, the version of 31 July 2025, and crawled a local copy the same way. It had 6 HTML pages, and its sitemap listed /404.html, the page a server shows for a missing address. ShoutingToad flagged it as an orphan, which is correct: nothing linked to it. In practice the fix belonged in the sitemap, since an error page should never be listed there. Likewise, a thank-you page, a search results page or a staging copy in your sitemap is a sitemap mistake. Remove those from the sitemap and link only the pages you want found.</p>

            <h2 id="orphan-vs-dead-end">Orphan page vs dead-end page</h2>
            <p>The main difference is the direction of the missing links. An orphan page has no links coming in, so nobody can reach it by clicking. A dead-end page has no links going out, so visitors who land on it have nowhere to go next. Both are fixed with internal links, but on different pages. In our December 2026 crawl, 1 of 165 indexable pages had no inlinks. None of them can be a dead end, since every page carries the site menu and footer.</p>
            <div className="blog-table" role="region" aria-label="Orphan page compared to dead-end page" tabIndex={0}>
                <table>
                    <caption>Orphan page compared to dead-end page</caption>
                    <thead>
                        <tr><th scope="col">Question</th><th scope="col">Orphan page</th><th scope="col">Dead-end page</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Which links are missing?</th><td>Links to it</td><td>Links from it</td></tr>
                        <tr><th scope="row">Who is affected?</th><td>Visitors and crawlers looking for it</td><td>Visitors already on it</td></tr>
                        <tr><th scope="row">Where is the fix?</th><td>On other pages</td><td>On the page itself</td></tr>
                    </tbody>
                </table>
            </div>

            <h2 id="how-to-fix">How to fix each kind of orphan</h2>
            <p>Decide what each orphan is before you link it. Linking every orphan from the footer is a quick fix that makes the footer useless. For example, an old service page with traffic deserves a link from its current service page, and an old campaign page may be better merged and redirected. Our <Link to="/blogs/technical-seo-checklist">technical SEO checklist</Link> covers internal links in more detail. If the orphan list is long after a redesign, our <Link to="/services/seo-services">SEO service</Link> can work through it with you, and our <Link to="/blogs/free-seo-audit-how-it-works">free SEO audit</Link> is a first look.</p>
            <ul>
                <li>A page you want found: link it from 2 or 3 related pages, with words that say what it is.</li>
                <li>A page that repeats another: merge the content and send a 301 redirect to the page you keep.</li>
                <li>A page that should not be public in search: remove it from the sitemap and add noindex, or delete it.</li>
                <li>A page made for another channel, such as a social bio or an email: leave it, and note why.</li>
            </ul>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="do-orphan-pages-hurt-seo">Do orphan pages hurt SEO?</h3>
            <p>An orphan does not harm other pages, but it may rank poorly itself, because no internal links point to it. Google says a sitemap does not ensure crawling. In our 2026 crawl, our one orphan had 1 impression in 88 days.</p>
            <h3 id="can-google-index-an-orphan-page">Can Google index an orphan page?</h3>
            <p>Yes. Google can find an orphan through your sitemap or a link from another website, and index it. Google Search Central still advises a link to every page you care about from at least one other page on your site.</p>
            <h3 id="how-to-find-orphan-pages-free">How do I find orphan pages for free?</h3>
            <p>Crawl your site with a free crawler that also reads your sitemap, such as ShoutingToad, and list sitemap pages with no inlinks. Then compare Search Console's pages with impressions against the crawl. Our 2026 check took two exports and one crawl.</p>
            <h3 id="should-orphan-pages-be-deleted">Should I delete orphan pages?</h3>
            <p>Not by default. Link the ones worth keeping, merge and redirect the duplicates, and remove pages that should not exist. In our 2026 check, the one orphan was a page made for social media bios, which we kept.</p>
            <h3 id="what-causes-orphan-pages">What causes orphan pages?</h3>
            <p>Most come from a menu or redesign change that drops links but keeps pages, from campaign pages published on their own, and from sitemaps that list pages by mistake. Our old site's 2025 sitemap listed its own 404 page.</p>

            <h2 id="method">Our methodology</h2>
            <p>We built ShoutingToad 1.0.0 from its source at its latest commit and crawled https://ndcompany.in/ on 1 December 2026, with 4 threads, a 100 ms delay and every other setting at its default. It crawled 2,085 URLs, including images, scripts and links to other sites, in 363 seconds. We measured the Search Console list with the API, for pages with impressions from 2 September to 28 November 2026, and matched each URL against the crawl's internal.csv. Our old site came from our repository's commit of 31 July 2025, served on our own computer.</p>

            <h2 id="limitations">Limitations of this test</h2>
            <p>Our test covers one small site. Ours has 165 indexable pages, built from code, so its sitemap lists every page by design. A site run on a CMS for years usually has more orphans, and some exist only in the admin. Despite that, the method is the same. Search Console also hides some low-volume pages, so its list is not complete, and it only shows pages Google chose to show. A crawler also cannot follow links that exist only after JavaScript runs unless rendering is on. Our guide to <Link to="/blogs/react-seo-single-page-apps">SEO for single-page apps</Link> explains that caveat.</p>
        </>
    );
}
`;export{e as default};