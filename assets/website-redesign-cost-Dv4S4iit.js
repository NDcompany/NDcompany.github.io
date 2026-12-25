var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>Website redesign cost has a median starting price of $1,500 on the 105 websites we found that redesign existing sites for a listed price in US dollars. Half of them start between $637 and $3,500. We collected the prices in December 2026, and the figures are in <a href="/assets/data/website-redesign-prices-2026.csv" download>our open data file</a>.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>36% of the websites start under $1,000, and 20% start at $5,000 or more.</li>
                    <li>Where a website sells several redesign packages, the smallest has a median of $1,000 and the largest $3,250.</li>
                    <li>66% of the pages mention redirects from your old addresses. If your quote doesn't, ask.</li>
                    <li>Don't count on a redesign being cheaper than a new website of the same size. The old pages still have to be moved.</li>
                </ul>
            </Callout>

            <h2 id="cost">How much does a website redesign cost?</h2>
            <p>A website redesign is a rebuild of a site you already have: new design, usually new code, and your existing pages carried over. The table shows what sellers ask for one. "Middle half" leaves out the cheapest and dearest quarter of the websites in <a href="/assets/data/website-redesign-prices-2026.csv" download>our December 2026 sample</a>.</p>
            <div className="blog-table" role="region" aria-label="Website redesign prices by how they are listed" tabIndex={0}>
                <table>
                    <caption>Listed price to redesign an existing website in US dollars, December 2026</caption>
                    <thead>
                        <tr><th scope="col">What we counted</th><th scope="col">Median price</th><th scope="col">Middle half</th><th scope="col">Websites</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Lowest price on every website</th><td>$1,500</td><td>$637 to $3,500</td><td>105</td></tr>
                        <tr><th scope="row">One "from" price or range</th><td>$2,000</td><td>$799 to $4,625</td><td>64</td></tr>
                        <tr><th scope="row">Several packages, the smallest</th><td>$1,000</td><td>$584 to $2,499</td><td>30</td></tr>
                        <tr><th scope="row">Several packages, the largest</th><td>$3,250</td><td>$1,349 to $5,500</td><td>30</td></tr>
                    </tbody>
                </table>
            </div>
            <Chart
                type="bar"
                unit="%"
                title="Where website redesign prices start"
                data={[
                    ['Under $500', 15.2],
                    ['$500 to $999', 21.0],
                    ['$1,000 to $2,499', 25.7],
                    ['$2,500 to $4,999', 18.1],
                    ['$5,000 or more', 20.0],
                ]}
                source="N&D Co. reading of 105 websites, December 2026"
                sourceUrl="/assets/data/website-redesign-prices-2026.csv"
            />
            <p>8 of the 105 websites start at $10,000 or more (<a href="/assets/data/website-redesign-prices-2026.csv" download>data file</a>). Agencies that rebuild large sites mostly quote after a call, so a list of public prices shows few of them.</p>

            <h2 id="refresh">Website refresh vs redesign: which one are you paying for?</h2>
            <p>Sellers use both words loosely, so read what the package changes. A refresh keeps the platform and the page addresses. You get new colors, fonts, photos and perhaps a new homepage layout. A redesign rebuilds the pages, and often moves them to another platform.</p>
            <p>A refresh is enough when the site works, loads fast and brings enquiries but looks dated. Pay for a redesign when one of these is true:</p>
            <ul>
                <li>nobody can update the site without breaking it</li>
                <li>it is hard to use on a phone</li>
                <li>the pages describe a business you no longer run</li>
                <li>people visit, but they can't find how to book, buy or call</li>
            </ul>
            <p>If only one page has to do better, such as the page your ads lead to, <Link to="/blogs/landing-page-cost">our landing page price study</Link> covers that smaller job.</p>

            <h2 id="new">Is a redesign cheaper than a new website?</h2>
            <p>Don't count on it. Five of the 105 websites say outright that a redesign costs the same, or about the same, as a new site of that size. The design and the build are the same work. What you save on writing from scratch goes into sorting the old pages: which to keep, merge or drop, and where each old address should lead.</p>
            <p>You do save money by arriving prepared. A list of the pages you want to keep, your logo files and a few good photos all cut the hours. New text is often priced separately, and <Link to="/blogs/website-copywriting-cost">our copywriting price study</Link> shows what writers charge. For a first website, see <Link to="/blogs/small-business-website-cost">our small business website cost guide</Link>.</p>

            <h2 id="redirects">Does the price include redirects?</h2>
            <p>A redirect sends people and search engines from an old page address to the new one. Without it, links to your old pages end on an error. 69 of the 105 pages (66%) mention redirects in the text we saved (<a href="/assets/data/website-redesign-prices-2026.csv" download>data file</a>). The other 36 may still set them up, but you would have to ask.</p>
            <p>A higher price is no sign that they are included. The websites that mention redirects start at a median of $1,600 and the ones that don't at $1,500, which is no real difference in a sample this size.</p>
            <p>Redirects are also not a job for launch week only. According to <a href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" target="_blank" rel="noopener noreferrer">Google's guide to moving a site</a>, they should stay for a long time:</p>
            <blockquote cite="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes">
                <p>"Keep the redirects for as long as possible, generally at least 1 year."</p>
                <p><cite>Google Search Central</cite>, <a href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" target="_blank" rel="noopener noreferrer">How to move a site</a></p>
            </blockquote>
            <p>According to <a href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" target="_blank" rel="noopener noreferrer">the same Google guide</a>, most pages of a small or medium website can take a few weeks to move in its index. Expect your rankings to go up and down in that time. We tested what happens to old addresses on a large scale in <Link to="/blogs/website-redesign-without-losing-seo">our study of redesigns and lost pages</Link>, and <Link to="/blogs/redirect-map-site-migration">our redirect map guide</Link> shows how to make the list yourself.</p>

            <h2 id="when">When should you bring in someone for SEO?</h2>
            <p>Before the design starts, if search brings you customers. Once the new pages are drawn, it is hard to add the ones that were missed. According to <a href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo" target="_blank" rel="noopener noreferrer">Google's advice on hiring an SEO</a>, a redesign is the right moment:</p>
            <blockquote cite="https://developers.google.com/search/docs/fundamentals/do-i-need-seo">
                <p>"a great time to hire is when you're considering a site redesign"</p>
                <p><cite>Google Search Central</cite>, <a href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo" target="_blank" rel="noopener noreferrer">Do you need an SEO?</a></p>
            </blockquote>
            <p>If your site gets a handful of visits a month from Google, a redirect list and correct page titles will do. Spend the rest on the design and the text.</p>

            <h2 id="ask">What should you ask before you pay?</h2>
            <ol>
                <li>How many pages are included, and what does each extra page cost?</li>
                <li>Will you move our text and images, or do we do it?</li>
                <li>Which page addresses will change, and who sets up the redirects?</li>
                <li>Does the old site stay online until we approve the new one?</li>
                <li>Will you keep a full copy of the old site?</li>
                <li>Will the domain, hosting and website accounts be in our name?</li>
                <li>How long do you fix problems for free after launch?</li>
            </ol>

            <h2 id="our-methodology">Our methodology</h2>
            <p>In December 2026 our crawler, ShoutingToad, read service and price pages of agencies, freelancers and other marketing websites that we found through the public Common Crawl index. A script searched 43,065 of those pages for a dollar price near words such as "website redesign". It found one on 284 websites.</p>
            <p>AI models then read each match and kept the websites that redesign a client's existing site at a one-off price, which left 146. All 146 were read a second time, and the page text was searched for cheaper packages the first reading had missed. We took out 12 of them and corrected the prices of four. Of the 134 that remained, 105 price in US dollars. The other 29 use other currencies, too few in each to publish.</p>
            <p>We counted the lowest regular price each website lists for a redesign or a refresh of a whole site. We left out design files without a build, online store redesigns, monthly plans, prices per page, short-term offers, prices for other agencies and general remarks about what redesigns cost.</p>
            <p>For redirects, a script searched the first 9,000 characters of each page. We read every match and dropped three that had nothing to do with the redesign.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read public pages only. The crawler names itself, obeys robots.txt and fills in no forms. No company is named here or in the data file, and every price group has at least 30 websites. We redesign websites as part of our <Link to="/services/website-design-development">website design and development</Link> work, so we have an interest in the subject. Our own prices are not in the sample.</p>
            <h3 id="limitations">Limitations of this data</h3>
            <ul>
                <li>This is not a random sample of web designers. Those that list a price may be cheaper than those that quote on request.</li>
                <li>The 95% confidence interval for the median starting price is $1,490 to $2,000. For the two groups with several packages it is much wider, because each has only 30 websites. All of them are in <a href="/assets/data/website-redesign-prices-2026.csv" download>the CSV</a>.</li>
                <li>The packages differ in pages, text and design, so two equal prices can buy different amounts of work.</li>
                <li>A page that mentions redirects further down than we saved counts as not mentioning them, so the real share may be higher.</li>
                <li>A price in US dollars doesn't mean a US company. Some of these sellers work from other countries.</li>
            </ul>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-small">How much does it cost to redesign a small business website?</h3>
            <p>Expect a starting price around $1,500, the median of the 105 websites in <a href="/assets/data/website-redesign-prices-2026.csv" download>our data file</a>. Many of these offers are written for small businesses. More pages, new text or a move to another platform push the price up.</p>
            <h3 id="q-long">How long does a website redesign take?</h3>
            <p>The offers that give a time go from one week for a few pages to about three months for a larger site. Waiting for text, photos and approval is what usually stretches it, so gather those first.</p>
            <h3 id="q-rankings">Will a redesign hurt my Google rankings?</h3>
            <p>It can, mostly when old addresses stop working or useful pages are cut. Keep the pages that bring visits, keep their addresses where you can, and redirect the rest to the closest new page.</p>
            <h3 id="q-cheap">Is a $300 website redesign worth it?</h3>
            <p>It can be fair for a new theme on a site of a few pages. Ask who moves your text and whether the old addresses will redirect. Keep a full copy of the old site before anyone touches it.</p>
        </>
    );
}
`;export{e as default};