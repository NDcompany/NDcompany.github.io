var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>Your website is not showing on Google for one of three reasons: Google has not reached it yet, something on the site tells Google to stay out, or it is listed but ranks too low for you to see. The second reason is the one you can fix today. We checked 76,049 homepages in November 2026, and about 1 in 17 carried a setting or a page that keeps a site out of search. The counts are in <a href="/assets/data/website-indexing-blockers-2026.csv">our data file</a>.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>5.97% of 76,049 homepages had at least one of three blockers: a noindex tag, a canonical tag naming another site, or an unfinished page.</li>
                    <li>2.63% told search engines to leave the homepage out, with a tag called noindex. On Wix homepages it was 4.8%, on WordPress 2.1%.</li>
                    <li>It is rarer among confirmed small businesses: 1,954 of 190,809 homepages (1.02%) in our second check, in December 2026.</li>
                    <li>Even finished sites do it: 986 of 41,975 complete homepages (2.35%) had a noindex tag or pointed Google at another website.</li>
                    <li>2.79% showed a coming soon page, a server default page, a parked domain or a suspended account.</li>
                    <li>35.23% of the 74,535 sites we reached again had no sitemap we could find. A small, well linked site can do without one.</li>
                </ul>
            </Callout>

            <h2 id="indexed-or-not">Not indexed vs not ranking: find out which one you have</h2>
            <p>Indexed is the word for a page Google has stored and can show. Ranking is where it shows. Search Google for <code>site:</code> followed by your domain, with no space, for example <code>site:example.com</code>. If nothing comes back, Google has probably not indexed the site. If pages come back, you are on Google, and the problem is how far down you appear.</p>
            <p>The site: search is only a quick look. For a firm answer, open your site in Search Console, which is free, and paste the homepage address into the URL Inspection box at the top. It says if the page is on Google and, if not, names the reason. That reason decides which section below you need.</p>

            <h2 id="blockers">What keeps a website out of Google, and how common it is</h2>
            <p>A blocker is anything on the site that makes Google skip a page or read the wrong one. We looked for each of them on the same homepages, so the table shows how often a cause is really there. It does not show which sites are missing from Google, because only the owner can see that.</p>
            <div className="blog-table" role="region" aria-label="Blockers found on homepages, how common and the fix" tabIndex={0}>
                <table>
                    <caption>Blockers on homepages in our November 2026 sample, most common first</caption>
                    <thead>
                        <tr><th scope="col">What we found</th><th scope="col">Homepages</th><th scope="col">Share</th><th scope="col">What to do</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Unfinished page</th><td>2,121</td><td>2.79%</td><td>Publish the real homepage or renew the hosting</td></tr>
                        <tr><th scope="row">noindex tag</th><td>2,000</td><td>2.63%</td><td>Switch search visibility back on in the site settings</td></tr>
                        <tr><th scope="row">Canonical names another host</th><td>571</td><td>0.75%</td><td>Set the site address to the live domain</td></tr>
                        <tr><th scope="row">robots.txt refused our crawler</th><td>525</td><td>0.66%</td><td>Remove the rule that blocks every crawler</td></tr>
                    </tbody>
                </table>
            </div>
            <p>The first three rows have 76,049 readable homepages as their base, and the robots.txt row has 79,438 answering sites. Add the first three together, count each site once, and you get 4,537 sites, or 5.97%, in <a href="/assets/data/website-indexing-blockers-2026.csv">our November 2026 sample</a>.</p>

            <h2 id="noindex">A noindex tag: the switch that hides your site</h2>
            <p>noindex is a line in a page&apos;s code that asks search engines not to list it. Owners rarely type it themselves. It usually comes from a tick box in the website builder that keeps a half-built site private. According to <a href="https://developers.google.com/search/docs/crawling-indexing/block-indexing" target="_blank" rel="noopener noreferrer">Google Search Central</a>, the effect is complete:</p>
            <blockquote cite="https://developers.google.com/search/docs/crawling-indexing/block-indexing">
                <p>When Googlebot crawls that page and extracts the tag or header, Google will drop that page entirely from Google Search results, regardless of whether other sites link to it.</p>
                <cite>Google Search Central, Block Search indexing with noindex</cite>
            </blockquote>
            <p>We found it on 2,000 homepages. About 3 in 10 of those were unfinished or nearly empty pages, where hiding makes sense. But 651 were finished homepages, with at least 300 words and links to other pages of the site. Some of them are private on purpose. For a business that wants customers, it is the first thing to rule out.</p>
            <Chart
                type="bar"
                unit="%"
                title="Homepages that carry noindex, by platform, November 2026"
                data={[
                    ['Wix', 4.8],
                    ['No platform detected', 2.8],
                    ['All homepages', 2.6],
                    ['WordPress', 2.1],
                ]}
                source="N&D Co. check of 76,049 homepages, 28 and 29 November 2026"
                sourceUrl="/assets/data/website-indexing-blockers-2026.csv"
            />
            <p>In December 2026 we checked a second, larger group: 190,809 homepages of small businesses in 28 countries, each confirmed as a real business from its own page. There 1,954 carried noindex, or 1.02%. So a working business is less likely to be hidden than a random website. The order stayed the same, though: 2.7% of Wix homepages (504 of 18,906) against 1.3% on WordPress (1,009 of 78,345). Those counts are in <a href="/assets/data/wix-vs-wordpress-seo-2026.csv">the second data file</a>.</p>
            <h3 id="noindex-wordpress">On WordPress</h3>
            <p>Go to Settings, then Reading, and find Search engine visibility. The box named &quot;Discourage search engines from indexing this site&quot; must be empty. According to the <a href="https://wordpress.org/documentation/article/settings-reading-screen/" target="_blank" rel="noopener noreferrer">WordPress documentation</a>, ticking it writes noindex and nofollow into every page. That exact pair was also the most common form in our data: 970 of the 2,000 tags. An SEO plugin can set noindex on one page as well, so look at the homepage&apos;s own settings too.</p>
            <h3 id="noindex-wix">On Wix</h3>
            <p>In the dashboard, open the SEO settings and turn on &quot;Let search engines index your site&quot;. Then check the homepage itself, because <a href="https://support.wix.com/en/article/site-or-pages-not-appearing-in-search-engine-results" target="_blank" rel="noopener noreferrer">Wix has a second switch for each page</a>. Why Wix homepages carry the tag more than twice as often as WordPress ones, 452 of 9,381 against 601 of 29,005 in 2026, is something our data cannot say. A hidden draft and a forgotten switch look the same from outside.</p>

            <h2 id="canonical">A canonical tag that points at someone else</h2>
            <p>A canonical tag is the line that tells Google which address is the main copy of a page. It should name the page itself. If it names another website, you are asking Google to list that one instead. According to <a href="https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls" target="_blank" rel="noopener noreferrer">Google&apos;s guide to duplicate pages</a>, the tag is &quot;a strong signal that the specified URL should become canonical&quot;.</p>
            <p>We found 571 homepages whose canonical named another host (2026 sample, <a href="/assets/data/website-indexing-blockers-2026.csv">data file</a>). Where it pointed shows how it happens:</p>
            <ul>
                <li>389 named a different website. Some are deliberate, such as gambling sites that run many copies of one page. Others are left over from a template or an old client.</li>
                <li>78 named the same name with another ending, or a name a letter or two off. A missing letter in a settings box is enough.</li>
                <li>60 named another host of the same domain, such as a mobile or shop address.</li>
                <li>44 named a test address or a builder&apos;s free address. One site we opened by hand told Google that its real home was <code>localhost:3000</code>, a developer&apos;s own computer.</li>
            </ul>
            <p>To check yours, open the homepage, choose View page source in the browser and search for the word canonical. The address beside it must be your live domain, spelled correctly, starting with https.</p>

            <h2 id="unfinished">Google sees an unfinished page</h2>
            <p>An unfinished page is one that answers but holds nothing of yours. We counted 2,121 of them, 2.79% of the sample: 976 coming soon pages, 559 default pages from a server or a fresh WordPress install, 485 parked or for-sale domains and 103 suspended hosting accounts. One of them was a restaurant&apos;s: the page said the restaurant was open and the website was not.</p>
            <p>You may not notice, because your browser can show an old saved copy. Open the site in a private window on a phone with the Wi-Fi off. If you see a coming soon page, a list of files or a notice from the host, so does Google. Our study of <Link to="/blogs/how-long-do-websites-last">how long websites last</Link> shows how often a lapsed renewal is the cause.</p>

            <h2 id="robots-vs-noindex">robots.txt vs noindex</h2>
            <p>robots.txt is a small file that tells crawlers which addresses they may open. noindex tells them not to list a page they have opened. People mix them up, and using both at once backfires: if robots.txt stops Google opening a page, Google never reads the noindex on it. The official documentation explains the limit in its <a href="https://developers.google.com/search/docs/crawling-indexing/robots/intro" target="_blank" rel="noopener noreferrer">introduction to robots.txt</a>:</p>
            <blockquote cite="https://developers.google.com/search/docs/crawling-indexing/robots/intro">
                <p>This is used mainly to avoid overloading your site with requests; it is not a mechanism for keeping a web page out of Google.</p>
                <cite>Google Search Central, Introduction to robots.txt</cite>
            </blockquote>
            <p>Of 79,438 sites that answered, 525 (0.66%) refused our crawler at the homepage in November 2026. When we read those files again on 14 December, 283 still refused every crawler that has no rule of its own. Open your domain followed by <code>/robots.txt</code>. If you see <code>Disallow: /</code> under <code>User-agent: *</code>, ask whoever runs the site why it is there. Our guide to <Link to="/blogs/check-ai-crawlers-robots-txt">reading a robots.txt file</Link> explains each line.</p>

            <h2 id="sitemap-links">No sitemap, no links, or almost no text</h2>
            <p>A sitemap is a file that lists your pages for search engines. We found none on 35.23% of the 74,535 sites we reached again in December 2026 (<a href="/assets/data/website-indexing-blockers-2026.csv">data file</a>). Most of them need not worry. According to <a href="https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview" target="_blank" rel="noopener noreferrer">Google&apos;s sitemap guide</a>, a site of about 500 pages or fewer whose pages are all linked may not need one.</p>
            <p>The risk is having neither. 9.27% of sites had no sitemap and no link to another page in the code as it arrives. Google can still find such links if JavaScript adds them, so it is a reason to look, not proof of a fault. The same goes for the 14.72% of homepages with under 50 words before scripts run. Our guides to <Link to="/blogs/find-orphan-pages">finding orphan pages</Link> and to <Link to="/blogs/react-seo-single-page-apps">SEO for React sites</Link> cover both.</p>

            <h2 id="too-new">Your website is too new</h2>
            <p><a href="https://developers.google.com/search/docs/fundamentals/get-on-google" target="_blank" rel="noopener noreferrer">Google says</a> it can take a few weeks to notice a new site, and its <a href="https://developers.google.com/search/help/crawling-index-faq" target="_blank" rel="noopener noreferrer">crawling FAQ</a> names being too new as the most common reason a site is not indexed. Google makes no promise about when, or if, a page gets in.</p>
            <p>We see this on our own website. In December 2026 one of our new pages sat in Search Console as &quot;Discovered, currently not indexed&quot;: Google knew the address and had not opened it. Nothing was wrong with the page, and other pages linked to it. The next step was to ask for indexing once and wait. <Link to="/blogs/how-long-does-seo-take">How long SEO takes</Link> has our own first weeks in numbers.</p>

            <h2 id="checklist">A ten-minute check, in order</h2>
            <p>This order follows what we found most often, so the likely causes come first. You need a browser and, for step 6, a free Search Console account.</p>
            <ol>
                <li>Open the site in a private window on a phone. You should see your real homepage.</li>
                <li>View the page source and search for noindex. It should not be there.</li>
                <li>In the same source, search for canonical. It should name your own live address.</li>
                <li>Open <code>/robots.txt</code>. It should not say <code>Disallow: /</code> for every crawler.</li>
                <li>Click through your menu. Each page that matters should be one or two clicks from the homepage.</li>
                <li>In Search Console, inspect the homepage, fix what it names, then press Request indexing once.</li>
            </ol>
            <p>Our free <Link to="/tools/rankguru">on-page checker</Link> reads steps 2 and 3 for you from pasted page source. For the whole site, follow <Link to="/blogs/crawl-website-seo-audit">how to crawl a website for an SEO audit</Link>. If you would prefer that someone else does it, that is part of our <Link to="/services/seo-services">SEO services</Link>.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="how-long">How long does it take for a new website to show up on Google?</h3>
            <p>Often a few days to a few weeks. Google says it can take a few weeks to notice a new site and gives no guarantee. A link from another website and a request in Search Console help it find you. If a month has passed, go through the check above.</p>
            <h3 id="disappeared">Why did my website disappear from Google?</h3>
            <p>Look for a recent change first: a redesign that went live with the test site&apos;s noindex, a lapsed domain, a suspended host or a new robots.txt. Then open Manual actions in Search Console. If pages are still indexed but lower, it is a ranking change and not a removal.</p>
            <h3 id="by-name">Why can I not find my business when I search its name?</h3>
            <p>If the <code>site:</code> search shows your pages, Google has them, and other businesses with a similar name rank above you. Put your name and town in the homepage title, and complete your <Link to="/blogs/google-business-profile-guide">Google Business Profile</Link>, which is a separate listing from your website.</p>
            <h3 id="pay">Do I have to pay to be on Google?</h3>
            <p>No. Being listed is free, and <a href="https://developers.google.com/search/docs/fundamentals/how-search-works" target="_blank" rel="noopener noreferrer">Google states</a> that it takes no payment to crawl a site more often or rank it higher. Ads are separate and are marked as ads. Be careful with anyone who sells &quot;Google registration&quot;.</p>
            <h3 id="sitemap-fix">Will submitting a sitemap fix it?</h3>
            <p>Only if Google could not find your pages. A sitemap helps Google learn about them. It does not override a noindex tag or a wrong canonical, and Google says it does not guarantee indexing. Check those two first.</p>

            <h2 id="method">Our methodology</h2>
            <p>We analyzed one homepage for each of 99,123 websites picked at random from mostly English-language sites in the public Common Crawl index. Our own crawler, ShoutingToad, read them on 28 and 29 November 2026. 76,158 answered with a page. On 109 of those we met a bot check, which leaves 76,049 readable homepages. On 14 December we asked each site for its robots.txt and sitemap. A finished homepage here means 300 words or more, at least one link to another page of the site and no sign of a placeholder.</p>
            <p>On 17 December we opened 25 flagged sites for noindex and 25 for canonical by hand, with 25 that had no flag. All 24 noindex sites that answered still had the tag, and 21 of 24 canonicals still named another host. Our first rule for coming soon pages caught real sites that used the words in a menu, so we tightened it and counted again. On a fresh draw of 40, 38 were right. The figures above are from the second count.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read public pages only, one homepage per site, then the robots.txt and sitemap. The crawler names itself, obeys robots.txt and fills in no forms. No website is named in this post or in the data file, which holds totals only.</p>

            <h2 id="limitations">Limitations of this data</h2>
            <ul>
                <li>The second group, 190,809 small businesses, was found by trade words in the web address, so it is not a random sample of all businesses.</li>
                <li>We counted blockers that are present. We did not test if a site is in Google, so never read these shares as &quot;sites missing from Google&quot;.</li>
                <li>The 95% confidence interval (Wilson score) is 5.80% to 6.14% for at least one blocker, 2.52% to 2.75% for noindex and 2.21% to 2.50% for finished homepages (<a href="/assets/data/website-indexing-blockers-2026.csv">data file</a>). It covers sampling only.</li>
                <li>A noindex tag or a canonical elsewhere can be intended. About 1 in 5 of the finished homepages with an outside canonical looked like gambling or adult mirror sites.</li>
                <li>Our unfinished-page rules miss some hosts&apos; default pages: 2 of 24 unflagged sites in the hand check were one. The true share is a little higher.</li>
                <li>Our crawler does not run JavaScript, and a robots.txt that blocks everyone but lets Google in looks the same to us as one that blocks Google.</li>
            </ul>
        </>
    );
}
`;export{e as default};