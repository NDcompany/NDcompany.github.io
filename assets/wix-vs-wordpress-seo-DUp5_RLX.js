var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>Wix is not bad for SEO. On seven basic checks, Wix and WordPress sites come out level: 38.9% of Wix homepages pass all seven, against 39.0% on WordPress. We compared 18,906 Wix sites with 78,345 WordPress sites, all of them small businesses, in December 2026. Each platform has its own weak spot, and one add-on matters more than the choice between them. The figures are in <a href="/assets/data/wix-vs-wordpress-seo-2026.csv">our data file</a>.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>In our December 2026 sample, 38.9% of Wix and 39.0% of WordPress homepages pass seven SEO basics. Compared within the same trade and country, Wix is 1.5 points ahead.</li>
                    <li>Wix sites have a meta description more often (88.8% vs 68.2%) and business details in code far more often (59.9% vs 15.9%).</li>
                    <li>WordPress pages are much lighter. The median Wix homepage holds 738 KB of code, the median WordPress one 145 KB.</li>
                    <li>About 1 in 47 Wix homepages (2.1%) is over 2 MB of code, the point where Google stops reading. On WordPress it is about 1 in 730.</li>
                    <li>WordPress with an SEO plugin passes all seven basics 50.4% of the time. Without one we could see, it is 31.1%.</li>
                </ul>
            </Callout>

            <h2 id="is-wix-bad">Is Wix bad for SEO?</h2>
            <p>No. Wix is a website builder that gives every page what Google needs to read and list it. The bad name comes from its early years. John Mueller, who works on Search at Google, was asked about it in 2021. <a href="https://www.searchenginejournal.com/google-john-mueller-wordpress-versus-wix/" target="_blank" rel="noopener noreferrer">Search Engine Journal</a> reported his answer:</p>
            <blockquote cite="https://www.searchenginejournal.com/google-john-mueller-wordpress-versus-wix/">
                <p>Wix is fine for SEO. A few years back it was pretty bad in terms of SEO, but they&apos;ve made fantastic progress, and are now a fine platform for businesses.</p>
                <cite>John Mueller, Google, quoted by Search Engine Journal</cite>
            </blockquote>
            <p>Our data from December 2026 agrees with him on the basics. It can&apos;t tell you which platform ranks higher, and no study of homepages can. Ranking depends on your content, your competitors and the links you earn. What we can measure is how many technical problems the sites of real businesses carry on each platform, and which ones.</p>

            <h2 id="side-by-side">Wix vs WordPress: the SEO basics side by side</h2>
            <p>The seven basics are a title, a meta description, exactly one main heading (h1), a canonical tag that names the page itself, a language setting, a phone-ready layout and no noindex tag. A page can rank without some of them. Still, each one is cheap to set, so a missing one is usually a slip. The last column compares only businesses in the same trade and country, such as Wix dentists in Canada with WordPress dentists in Canada.</p>
            <div className="blog-table" role="region" aria-label="Wix and WordPress homepages on each SEO check" tabIndex={0}>
                <table>
                    <caption>Share of small business homepages with each item, December 2026 sample (18,906 Wix, 78,345 WordPress)</caption>
                    <thead>
                        <tr><th scope="col">Check</th><th scope="col">Wix</th><th scope="col">WordPress</th><th scope="col">Wix difference, same trade and country</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">All seven basics</th><td>38.9%</td><td>39.0%</td><td>+1.5 points</td></tr>
                        <tr><th scope="row">Meta description</th><td>88.8%</td><td>68.2%</td><td>+20.5 points</td></tr>
                        <tr><th scope="row">Exactly one h1</th><td>44.4%</td><td>54.1%</td><td>-8.5 points</td></tr>
                        <tr><th scope="row">Canonical names the page</th><td>99.6%</td><td>95.9%</td><td>+4.1 points</td></tr>
                        <tr><th scope="row">Business details in code</th><td>59.9%</td><td>15.9%</td><td>+41.5 points</td></tr>
                        <tr><th scope="row">Half or more images described</th><td>80.1%</td><td>56.0%</td><td>+24.4 points</td></tr>
                        <tr><th scope="row">noindex on the homepage</th><td>2.7%</td><td>1.3%</td><td>+1.4 points</td></tr>
                        <tr><th scope="row">Under 100 words of text</th><td>11.4%</td><td>4.0%</td><td>+6.5 points</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Look at the headings row. Fewer than half of Wix homepages, and just over half of WordPress ones, have exactly one h1 in <a href="/assets/data/wix-vs-wordpress-seo-2026.csv">our 2026 sample</a>. More than one h1 does no real harm. Having none is a missed chance to say what the page is about, and that is the case on 28.2% of Wix homepages and 24.6% of WordPress ones.</p>

            <h2 id="wix-better">Where Wix does better</h2>
            <p>Wix is better at the things it fills in by itself. The clearest example is structured data, a block of code that tells search engines your business name, address and type. 59.9% of Wix homepages carry it in the LocalBusiness form, against 15.9% on WordPress, in <a href="/assets/data/wix-vs-wordpress-seo-2026.csv">our December 2026 data</a>. Most of those owners probably never typed it. According to the <a href="https://support.wix.com/en/article/creating-local-business-markup-for-your-sites-homepage" target="_blank" rel="noopener noreferrer">Wix help center</a>:</p>
            <blockquote cite="https://support.wix.com/en/article/creating-local-business-markup-for-your-sites-homepage">
                <p>When you add a business name and location to your account, Wix automatically creates Local Business markup for your site&apos;s homepage and adds it for you.</p>
                <cite>Wix Help Center, Creating Local Business Markup for Your Site&apos;s Homepage</cite>
            </blockquote>
            <p>The same goes for image descriptions and canonical tags. WordPress leaves most of this to you, your theme or a plugin. So on a Wix site nobody has tuned, more is already in place. For example, 88.8% of Wix homepages have a meta description, the short text Google may show under your title. On WordPress it is 68.2% (2026 sample). According to <a href="https://developers.google.com/search/docs/appearance/snippet" target="_blank" rel="noopener noreferrer">Google&apos;s snippet guide</a>, it uses that text when it describes the page better than the page&apos;s own content does.</p>

            <h2 id="wordpress-better">Where WordPress does better</h2>
            <p>WordPress is better at keeping the page small. The median WordPress homepage in <a href="/assets/data/wix-vs-wordpress-seo-2026.csv">our 2026 sample</a> has 145 KB of HTML code before compression. The median Wix homepage has 738 KB, about five times as much, with half the words: 308 against 618. In addition, WordPress homepages hide themselves from search about half as often, 1.3% against 2.7%.</p>
            <h3 id="two-mb">The 2 MB limit, and who passes it</h3>
            <p>Googlebot is the program that reads pages for Google, and it doesn&apos;t read without end. According to <a href="https://developers.google.com/search/docs/crawling-indexing/googlebot" target="_blank" rel="noopener noreferrer">Google&apos;s page on Googlebot</a>, it &quot;crawls the first 2MB of a supported file type&quot;, counted on the uncompressed file. The rest is not considered for indexing. In our December 2026 sample, 400 of 18,906 Wix homepages (2.1%) were over that size, against 107 of 78,345 on WordPress (0.14%).</p>
            <p>That is rare, but it is worth a look if your page is long and full of galleries. Text near the bottom may be the part Google never sees. We opened 25 of the oversized Wix pages again on 17 December 2026, and 19 were still above 2 MB. To check yours, save the homepage&apos;s source as a file and look at its size. If it is near 2,000 KB, move some sections to pages of their own. The counts are in <a href="/assets/data/wix-vs-wordpress-seo-2026.csv">the data file</a>.</p>
            <h3 id="noindex">The hidden homepage</h3>
            <p>noindex is a tag that asks search engines to leave a page out. We found it on 504 Wix homepages, 2.7% of them, and 1,009 WordPress ones, 1.3%, in <a href="/assets/data/wix-vs-wordpress-seo-2026.csv">the same sample</a>. Nearly half of those Wix pages (235) had 300 words or more, so they look finished. We opened 25 again by hand in December 2026 and 24 still had the tag. Some owners want it that way. If you don&apos;t, our guide to a <Link to="/blogs/website-not-showing-on-google">website that is not showing on Google</Link> has the two switches to check.</p>

            <h2 id="speed">Speed: Wix is ahead for real visitors</h2>
            <p>Heavy code doesn&apos;t make Wix slow in practice. Google&apos;s Core Web Vitals are three measures of how a page loads, responds and holds still for real Chrome users. According to <a href="https://httparchive.org/reports/techreport/comparison?tech=ALL,WordPress,Shopify,Wix,Squarespace,Webflow&geo=ALL&rank=ALL" target="_blank" rel="noopener noreferrer">HTTP Archive&apos;s Technology Report</a>, 82.2% of Wix sites passed all three on phones in November 2026, against 50.6% of WordPress sites. That covers 156,757 Wix and 2,398,535 WordPress sites of every kind, not only small businesses.</p>
            <Chart
                type="bar"
                unit="%"
                title="Sites that pass Core Web Vitals on phones, by platform, November 2026"
                data={[
                    ['Wix', 82.2],
                    ['Shopify', 78.5],
                    ['Squarespace', 72.8],
                    ['WordPress', 50.6],
                ]}
                source="HTTP Archive Technology Report, Chrome UX Report data, November 2026"
                sourceUrl="https://httparchive.org/reports/techreport/comparison?tech=ALL,WordPress,Shopify,Wix,Squarespace,Webflow&geo=ALL&rank=ALL"
            />
            <p>The reason is control. Wix runs the servers and the code for every site, so one fix reaches everyone. A WordPress site is as fast as its host, theme and plugins allow, and a well built one can be faster than any Wix site. Speed also has a limited effect. <a href="https://developers.google.com/search/docs/appearance/page-experience" target="_blank" rel="noopener noreferrer">Google says</a> good scores don&apos;t guarantee a top position, because relevance comes first. We explain the three measures in <Link to="/blogs/core-web-vitals-explained">Core Web Vitals explained</Link>.</p>

            <h2 id="plugin">The SEO plugin matters more than the platform</h2>
            <p>An SEO plugin is an add-on that writes titles, descriptions and tags for a WordPress site. We could see one on 32,207 of the 78,345 WordPress homepages in our December 2026 sample. Those sites pass all seven basics 50.4% of the time. The other 46,138 pass 31.1% of the time. That gap of 19 points is far wider than anything between Wix and WordPress as a whole.</p>
            <div className="blog-table" role="region" aria-label="Wix compared with WordPress with and without an SEO plugin" tabIndex={0}>
                <table>
                    <caption>Wix against WordPress with and without a visible SEO plugin, December 2026 sample</caption>
                    <thead>
                        <tr><th scope="col">Check</th><th scope="col">WordPress with a plugin</th><th scope="col">Wix</th><th scope="col">WordPress, no plugin seen</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">All seven basics</th><td>50.4%</td><td>38.9%</td><td>31.1%</td></tr>
                        <tr><th scope="row">Meta description</th><td>88.2%</td><td>88.8%</td><td>54.2%</td></tr>
                        <tr><th scope="row">Exactly one h1</th><td>57.7%</td><td>44.4%</td><td>51.5%</td></tr>
                        <tr><th scope="row">noindex on the homepage</th><td>0.6%</td><td>2.7%</td><td>1.7%</td></tr>
                        <tr><th scope="row">Under 100 words of text</th><td>2.0%</td><td>11.4%</td><td>5.4%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>So the order in our 2026 data is WordPress with an SEO plugin, then Wix, then WordPress without one. Within the same trade and country, Wix trails the first group by 10 points and leads the last by 8.6 (<a href="/assets/data/wix-vs-wordpress-seo-2026.csv">data file</a>). However, a plugin is also a sign of an owner or agency who cares about search. Part of the gap is their work, not the software&apos;s.</p>

            <h2 id="others">Squarespace, Shopify and GoDaddy on the same checks</h2>
            <p>Shopify has the best basics of the five large platforms in our sample: 60.0% of its homepages pass all seven. Squarespace has the lowest share, 24.6%, mainly because only 33.0% of its homepages have exactly one h1. GoDaddy&apos;s builder sits between them at 31.6%, and more than half of its sites set no canonical tag. If you sell online, <Link to="/blogs/shopify-or-another-platform">our platform comparison</Link> covers prices and checkout too.</p>
            <div className="blog-table" role="region" aria-label="Five platforms on the main SEO checks" tabIndex={0}>
                <table>
                    <caption>Five platforms on the same SEO checks, December 2026 sample of 190,809 small business homepages</caption>
                    <thead>
                        <tr><th scope="col">Platform</th><th scope="col">Homepages</th><th scope="col">All seven basics</th><th scope="col">Meta description</th><th scope="col">One h1</th><th scope="col">Median code size</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Shopify</th><td>3,255</td><td>60.0%</td><td>85.2%</td><td>74.0%</td><td>296 KB</td></tr>
                        <tr><th scope="row">WordPress</th><td>78,345</td><td>39.0%</td><td>68.2%</td><td>54.1%</td><td>145 KB</td></tr>
                        <tr><th scope="row">Wix</th><td>18,906</td><td>38.9%</td><td>88.8%</td><td>44.4%</td><td>738 KB</td></tr>
                        <tr><th scope="row">GoDaddy builder</th><td>4,284</td><td>31.6%</td><td>77.2%</td><td>62.1%</td><td>132 KB</td></tr>
                        <tr><th scope="row">Squarespace</th><td>7,858</td><td>24.6%</td><td>70.2%</td><td>33.0%</td><td>252 KB</td></tr>
                    </tbody>
                </table>
            </div>

            <h2 id="which">Which should you choose?</h2>
            <p>Choose for the way you will run the site, because SEO is close to a draw. These are the cases where one of them is the better pick, based on our 2026 figures and on building sites for small businesses.</p>
            <ul>
                <li>Pick Wix if you will edit the site yourself, want no updates to manage, and need a small site.</li>
                <li>Pick WordPress if you plan to publish often, need many service or location pages, or want to move hosts later. Budget for upkeep: see <Link to="/blogs/wordpress-maintenance-cost">what WordPress maintenance costs</Link>.</li>
                <li>Stay where you are if the site already brings enquiries. Moving platforms costs money and puts rankings at risk, as our <Link to="/blogs/website-redesign-without-losing-seo">redesign guide</Link> shows.</li>
            </ul>

            <h2 id="fixes">What to fix first on each platform</h2>
            <p>These lists follow the gaps we measured in December 2026, the most common first. Each step takes a few minutes, and none needs a developer.</p>
            <h3 id="fix-wix">On Wix</h3>
            <ol>
                <li>Set one heading on the homepage as H1, and make it say what you do and where.</li>
                <li>Add real text. 11.4% of Wix homepages show under 100 words in <a href="/assets/data/wix-vs-wordpress-seo-2026.csv">our sample</a>.</li>
                <li>Open the SEO settings and check that search engines may index the site.</li>
                <li>Split very long pages, so the code stays well under 2 MB.</li>
            </ol>
            <h3 id="fix-wordpress">On WordPress</h3>
            <ol>
                <li>Install one SEO plugin, never two, and fill in the homepage title and description. 31.8% of WordPress homepages have no description in <a href="/assets/data/wix-vs-wordpress-seo-2026.csv">our sample</a>.</li>
                <li>Add your business name, address and type in the plugin&apos;s local or organization settings.</li>
                <li>Describe your images. In our 2026 sample, 44.0% of homepages with images leave more than half of them without a description.</li>
                <li>Test speed on a phone, then remove plugins you don&apos;t use.</li>
            </ol>
            <p>Our free <Link to="/tools/rankguru">on-page checker</Link> reads most of these from a page&apos;s source. If you&apos;d like us to do the work, that is our <Link to="/services/seo-services">SEO service</Link>, and it covers both platforms.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="rank-higher">Does WordPress rank higher than Wix?</h3>
            <p>Nobody can show that it does because of the platform. In our 2026 sample the two are level on seven basics. WordPress sites with an SEO plugin have fewer gaps, which is a result of setup as much as software.</p>
            <h3 id="wix-first-page">Can a Wix site get on the first page of Google?</h3>
            <p>Yes. Nothing in Wix stops it. 99.6% of the Wix homepages we checked in 2026 name themselves correctly to Google, and 97.3% carry no noindex tag. Whether you reach page one depends on your content, your reviews and how strong the competition is in your area.</p>
            <h3 id="switch">Should I move from Wix to WordPress for SEO?</h3>
            <p>Not for SEO alone. Fix the headings, text and settings first, because those are the gaps we found most often. Move if you need something Wix can&apos;t do, such as a large site or full control of the code, and plan redirects before you start.</p>
            <h3 id="squarespace">Is Squarespace good for SEO?</h3>
            <p>It is fine, with one habit to watch. Only 33.0% of the 7,858 Squarespace homepages in our 2026 sample have exactly one h1, the lowest of the large platforms. Set one clear main heading per page, write a description, and you have closed most of the gap.</p>
            <h3 id="plugin-choice">Which WordPress SEO plugin is best?</h3>
            <p>The three we saw most often, Yoast SEO, Rank Math and All in One SEO, all set the basics well. In our 2026 sample between 46.7% and 59.8% of their sites pass all seven checks. Pick the one you find easiest, fill it in, and don&apos;t run two at once.</p>

            <h2 id="method">Our methodology</h2>
            <p>We analyzed one homepage for each of 190,809 small businesses in 116 trades and 28 countries. Every site was found in the public Common Crawl index by trade words in its address, then confirmed as a real business from its own page. Our crawler, ShoutingToad, read them from 1 to 14 December 2026. We named the platform from the page&apos;s own code, and could not name one on 73,748 sites. To compare like with like, we matched Wix and WordPress inside 592 pairs of trade and country with at least ten sites of each.</p>
            <p>On 17 December 2026 we opened 40 sites again, eight per platform. Of the 36 that answered us in full, all 36 were on the platform we had named. The SEO plugins are the ones that leave a trace in the page, so some sites we count as having no plugin do have one. Speed figures are not ours: they come from <a href="https://httparchive.org/reports/techreport/comparison?tech=ALL,WordPress,Shopify,Wix,Squarespace,Webflow&geo=ALL&rank=ALL" target="_blank" rel="noopener noreferrer">HTTP Archive</a> and cover sites of every size.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read public homepages only, once each. The crawler names itself, obeys robots.txt and fills in no forms. No business is named in this post or in the data file, which holds totals only. We build sites on WordPress and other platforms, and no platform paid us or saw this before it was published.</p>

            <h2 id="limitations">Limitations of this data</h2>
            <ul>
                <li>We measured technical gaps, not rankings or traffic. Never read these shares as &quot;Wix ranks better&quot; or the reverse.</li>
                <li>The 95% confidence interval (Wilson score) for the seven basics is 38.2% to 39.6% on Wix and 38.7% to 39.3% on WordPress. The matched difference of 1.5 points runs from 0.5 to 2.5 (<a href="/assets/data/wix-vs-wordpress-seo-2026.csv">data file</a>).</li>
                <li>Only homepages were read. Inner pages may be better or worse.</li>
                <li>Our crawler doesn&apos;t run JavaScript. Text and headings that a script adds later are not counted, though Google can often read them.</li>
                <li>The sites carry a trade word in their address, such as dentist or bakery. A business with only a brand name in its address is under-represented.</li>
                <li>We left out the count of Squarespace pages over 2 MB. When we opened 12 of them again, none was that large.</li>
            </ul>
        </>
    );
}
`;export{e as default};