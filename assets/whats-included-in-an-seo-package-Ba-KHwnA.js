var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>What's included in an SEO package depends far more on the agency than on the price. We read 895 monthly SEO packages priced in US dollars, from 387 agency websites, in December 2026. The median package costs $650 a month. About half of the agencies list a monthly report, and about 45% list on-page optimization or link building. Fewer than a quarter list a technical audit, keyword research or schema markup, the work many buyers assume comes as standard. Paying more buys more keywords and more link building and content, not a more complete list.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>We read 895 monthly SEO packages in US dollars from 387 agency websites, crawled 14 to 19 December 2026. The median package costs $650 a month.</li>
                    <li>51% of agencies list a monthly report, 45% on-page optimization and 43% link building. Only 24% list a technical audit, 21% keyword research and 19% schema markup.</li>
                    <li>Where a package states how many keywords it covers, the median is 13.5 in the $0 to $299 band, 25 at $300 to $699 and 50 from $700 up.</li>
                    <li>Link building rises from 39% of agencies in the cheapest band to 54% at $3,000 or more, and content writing from 23% to 53%. The technical audit stays between 21% and 32% at every price.</li>
                </ul>
            </Callout>

            <p>This post is about what a package contains. For what SEO costs in rupees, read <Link to="/blogs/seo-cost-india">our survey of SEO prices in India</Link>, and for what our own SEO work includes and starts at, see our <Link to="/services/seo-services">SEO services</Link> page.</p>

            <h2 id="our-methodology">Our methodology</h2>
            <p>We started from Common Crawl's domain web graph for September to November 2026 and kept domains whose names suggest a marketing, web or SEO agency. Our crawler, ShoutingToad, read their homepages and kept the sites that call themselves an agency in their title, description or main heading. Then it read up to six key pages of each, pricing and package pages among them, in two passes: 14 and 15 December, and 18 and 19 December 2026. It obeyed each site's robots.txt and named itself in its user agent.</p>
            <p>A script found prices on those pages and read the text that follows each one, where a package lists what it includes. We kept packages on a pricing or package page with at least two prices, no running prose after the price, and either a stated count or three or more listed items. Across every service and currency that gave 5,319 packages from 1,604 agencies. A bare dollar sign does not always mean US dollars, so we also searched every saved page of the dollar sites for another currency or a home country. That removed 32 agencies whose dollar is the Canadian, the Australian or another one. This post uses the 895 SEO packages left with a stated monthly period, plus 57 one-off SEO packages.</p>
            <p>Each listed item was matched by a written rule, such as "monthly report" or "schema markup". In a blind check of 200 random packages read against their own page text, 184 were real packages (92%), and the service was right in 173 of those 184 (94%). We publish only the eight SEO items whose rules scored 96% or better in our item checks. The full table, with intervals, is in <a href="/assets/data/seo-package-contents-by-price-2026.csv" download>our CSV file (seo-package-contents-by-price-2026.csv)</a>.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read only public pages and fetched no images or scripts from them. ShoutingToad obeyed each site's robots.txt, named itself in its user agent and filled in no forms. No agency is named in our data file or in this post, and the rows with agency names stay on our own machine.</p>
            <h3 id="limitations">Limitations of this data</h3>
            <p>A package page shows what an agency chose to write down, not the work it does. An agency that runs a technical audit for every client but never lists it counts as not listing it, so every share here is a floor for the work and an exact count only for the words on the page. Two items failed our precision bar: Google Business Profile and local SEO work (85% in our checks) and Search Console or Analytics setup (not tested), so we name them without figures. Counts of blog posts and backlinks were too often mixed up with article submissions to publish. No agency is named in this post or in the file.</p>
            <p>Shares are per agency. An agency with three packages in a price band counts once, split across its packages, so a large price table does not outweigh a small one. Each share has a 95% Wilson interval in <a href="/assets/data/seo-package-contents-by-price-2026.csv" download>the CSV</a>, and price bands with fewer than 30 packages are left out. For the headline figures, the 95% confidence interval comes from the Wilson score method for shares and from the ordered values for medians. The median price of $650 a month has an interval of $599 to $749. The share of agencies listing a monthly report is 51% (46% to 56%), a technical audit 24% (20% to 28%) and schema markup 19% (15% to 23%). The median of 13.5 keywords in the cheapest band has an interval of 10 to 15, and the median of 25 across all packages that state a count runs from 25 to 30. Prices are the list prices as the agencies show them.</p>
            <p>This is a sample of packages priced in dollars, not of US agencies. Our records place 113 of the 387 agencies in the United States and 46 in India, and for 191 the website gave no clear country. A site that charges in another dollar and never says so on the pages we saved would still be counted. We also found 26 sites that share package wording with another site in the sample. Counting each such group once moves no share by more than 3 points. It puts the median price at $699 instead of $650 and the keyword medians at 15 and 55 in two bands instead of 13.5 and 50.</p>

            <h2 id="what-is-included">What does a monthly SEO package include?</h2>
            <p>A monthly SEO package is a fixed set of SEO tasks an agency repeats or continues each month for a set fee. Across our 387 agencies, according to <a href="/assets/data/seo-package-contents-by-price-2026.csv" download>our 2026 data</a>, these are the eight items we could measure reliably, by the share of agencies whose monthly packages list them:</p>
            <Chart
                type="bar"
                unit="%"
                title="Share of 387 agencies whose monthly USD SEO packages list each item"
                data={[
                    ['Monthly report', 51],
                    ['On-page optimization', 45],
                    ['Link building', 43],
                    ['Content writing', 36],
                    ['Competitor analysis', 25],
                    ['Technical audit', 24],
                    ['Keyword research', 21],
                    ['Schema markup', 19],
                ]}
                source="N&D Co. study of 895 monthly SEO packages on 387 agency websites, read 14 to 19 December 2026"
            />
            <p>The order says something about how agencies sell SEO. The report, the one item a client sees every month, leads the list. Keyword research, the work that decides which pages to build and which searches to chase, appears on about one agency in five. That does not mean the other four skip it. It means you cannot tell from the package, so ask.</p>
            <p>Google Business Profile and other local work show up often in these packages too, but our rule for spotting it scored 85% in checking, under our 90% bar, so we give no figure. If your customers find you on maps, read our <Link to="/blogs/google-business-profile-guide">Google Business Profile guide</Link> and ask whether the package covers your profile by name.</p>

            <h2 id="by-price">SEO package pricing: what changes as the price goes up?</h2>
            <p>We grouped the monthly packages into five price bands. The table shows how many packages and agencies fall in each, the median price, and the share of agencies whose packages in that band list four of the items. All figures come from <a href="/assets/data/seo-package-contents-by-price-2026.csv" download>our study file</a>.</p>
            <div className="blog-table" role="region" aria-label="What monthly SEO packages list, by price band" tabIndex={0}>
                <table>
                    <caption>Monthly SEO packages in US dollars by price band, share of agencies listing each item, December 2026</caption>
                    <thead>
                        <tr><th scope="col">Price a month</th><th scope="col">Packages</th><th scope="col">Agencies</th><th scope="col">Median price</th><th scope="col">Link building</th><th scope="col">Content writing</th><th scope="col">Technical audit</th><th scope="col">Monthly report</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">$0 to $299</th><td>223</td><td>135</td><td>$199</td><td>39%</td><td>23%</td><td>22%</td><td>44%</td></tr>
                        <tr><th scope="row">$300 to $699</th><td>246</td><td>176</td><td>$499</td><td>46%</td><td>34%</td><td>24%</td><td>53%</td></tr>
                        <tr><th scope="row">$700 to $1,499</th><td>211</td><td>172</td><td>$999</td><td>49%</td><td>36%</td><td>32%</td><td>53%</td></tr>
                        <tr><th scope="row">$1,500 to $2,999</th><td>135</td><td>118</td><td>$1,999</td><td>51%</td><td>43%</td><td>27%</td><td>48%</td></tr>
                        <tr><th scope="row">$3,000 or more</th><td>80</td><td>55</td><td>$4,650</td><td>54%</td><td>53%</td><td>21%</td><td>35%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Two lines climb with the price: link building and content writing. Both are labour that scales, more links earned and more pages written, so it makes sense that dearer packages list them more often. The technical audit does not climb. It sits between 21% and 32% in every band, so a $4,650 package is no more likely than a $499 one to say it checks your site for crawling and indexing problems.</p>
            <p>The monthly report falls at the top, from about half of agencies to 35% at $3,000 or more. Our data does not show why. A higher price is no promise of a report, so check that one is written into the package.</p>

            <h2 id="keywords">How many keywords does an SEO package cover?</h2>
            <p>A keyword count in an SEO package is the number of search phrases the agency agrees to target and track in its reports. 46% of the monthly packages in <a href="/assets/data/seo-package-contents-by-price-2026.csv" download>our sample</a> state one. Where they do, the median grows with the price band:</p>
            <Chart
                type="column"
                title="Median keywords stated in monthly USD SEO packages, by price band"
                data={[
                    ['$0 to $299', 13.5],
                    ['$300 to $699', 25],
                    ['$700 to $1,499', 50],
                    ['$1,500 to $2,999', 50],
                ]}
                source="N&D Co. study of 895 monthly SEO packages, read 14 to 19 December 2026. Packages at $3,000 or more state a count too rarely to report."
            />
            <p>A bigger number is not more work in itself. Tracking 50 phrases costs an agency little. Writing and improving the pages that could rank for them is where the hours go. Ask how many pages will be written or improved each month, and which ones. A package that tracks 50 keywords but improves two pages a month will move slowly on most of them.</p>

            <h2 id="often-missing">What is often missing from an SEO package?</h2>
            <p>In our data, four kinds of work are the ones most often left off the list, and each is worth a direct question before you sign.</p>
            <ul>
                <li>A technical audit is listed by 24% of agencies in <a href="/assets/data/seo-package-contents-by-price-2026.csv" download>our sample</a>. It is the check for pages Google cannot crawl, broken redirects and slow templates. Our <Link to="/blogs/technical-seo-checklist">technical SEO checklist</Link> shows what one should cover.</li>
                <li>Keyword research is listed by 21%. Without it, the keywords in the package may be ones the agency picked to look good in a report, not the ones your buyers type.</li>
                <li>Schema markup is listed by 19%. Structured data helps Google read your business details, products and articles, and it is quick to add when a developer is already in the site.</li>
                <li>For Search Console and Analytics setup we could not check our rule reliably, so we give no figure. Ask that the accounts are created in your name, with the agency added as a user, as our <Link to="/blogs/agency-access-guide">guide to agency access</Link> explains.</li>
            </ul>
            <p>None of these needs to be in every package every month. A technical audit is often a one-off at the start, and schema is set up once. What matters is that someone does them, and that you know who.</p>

            <h2 id="one-off">One-off vs monthly SEO packages</h2>
            <p>Some agencies sell SEO as a single project rather than a monthly fee. We found 57 one-off SEO packages in US dollars, from 32 agencies, with a median price of $500, recorded in <a href="/assets/data/seo-package-contents-by-price-2026.csv" download>our file</a>. Their lists lean the other way from the monthly ones: on-page optimization leads at 52% of agencies, then competitor analysis at 41%, a technical audit at 35% and keyword research at 29%. Link building drops to 25% and content writing to 14%.</p>
            <p>That makes sense for a project with an end date. A one-off package fixes what is on the site today. Ongoing link building and new content need months, as we explain in <Link to="/blogs/how-long-does-seo-take">how long SEO takes</Link>. A one-off package followed by a smaller monthly one is a reasonable plan for many small businesses.</p>

            <h2 id="questions-to-ask">Questions to ask before you buy an SEO package</h2>
            <p>Google's own page on hiring an SEO, <a href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo" target="_blank" rel="noopener noreferrer">Do you need an SEO?</a> on Google Search Central, lists questions to ask any provider. Among them: whether they follow Google Search Essentials, what results they expect and in what timeframe, and whether they will share every change they make to your site. Its warning about promises is blunt:</p>
            <blockquote cite="https://developers.google.com/search/docs/fundamentals/do-i-need-seo#things-to-consider-when-hiring-an-seo">
                <p>"If they guarantee you that their changes will give you first place in search results, find someone else."</p>
                <p><cite>Google Search Central</cite>, <a href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo#things-to-consider-when-hiring-an-seo" target="_blank" rel="noopener noreferrer">Do you need an SEO?</a></p>
            </blockquote>
            <p>To Google's questions we would add five that come straight from what packages leave out:</p>
            <ol>
                <li>Which pages will you write or improve each month, and how many?</li>
                <li>Is a technical audit included, and when does it happen?</li>
                <li>Who chooses the keywords, and can I see the research behind them?</li>
                <li>How do you earn links, and will you show me each one?</li>
                <li>Are the Search Console, Analytics and Google Business Profile accounts in my name?</li>
            </ol>
            <p>Then read the first report against the package. Our guide on how to <Link to="/blogs/check-ads-agency-report">check an agency's report</Link> was written for ads, but the same test works for SEO: every claimed task should point to something you can see.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-average-price">How much does a monthly SEO package cost?</h3>
            <p>According to our December 2026 sample of 895 monthly packages in US dollars, the median was $650 a month. A quarter of packages sat in the $0 to $299 band (median $199) and 9% at $3,000 or more (median $4,650), as <a href="/assets/data/seo-package-contents-by-price-2026.csv" download>our data</a> shows.</p>
            <h3 id="q-keywords">How many keywords should an SEO package include?</h3>
            <p>There is no right number. Packages that state one have a median of 25 overall, 13.5 in the cheapest band and 50 from $700 a month up, in <a href="/assets/data/seo-package-contents-by-price-2026.csv" download>our sample</a>. The pages that will be written or improved for those keywords matter more than the count.</p>
            <h3 id="q-backlinks">Do SEO packages include backlinks?</h3>
            <p>43% of agencies list link building in their monthly packages, rising to 54% at $3,000 a month or more, according to <a href="/assets/data/seo-package-contents-by-price-2026.csv" download>our study</a>. We did not publish the number of backlinks packages promise, because many of those counts turned out to be article submissions. Google's spam policies define the practice to avoid:</p>
            <blockquote cite="https://developers.google.com/search/docs/essentials/spam-policies#link-spam">
                <p>"Link spam is the practice of creating links to or from a site primarily for the purpose of manipulating search rankings."</p>
                <p><cite>Google Search Central</cite>, <a href="https://developers.google.com/search/docs/essentials/spam-policies#link-spam" target="_blank" rel="noopener noreferrer">Spam policies for Google web search</a></p>
            </blockquote>
            <p>Buying or selling links for ranking purposes is the first example on that list, so ask how each link is earned.</p>
            <h3 id="q-report">Is a monthly SEO report worth paying for?</h3>
            <p>A report is only as useful as what it shows. It should list the work done that month, the pages it touched and figures from your own Search Console, not only keyword positions. Half of the agencies in <a href="/assets/data/seo-package-contents-by-price-2026.csv" download>our sample</a> list one.</p>
            <h3 id="q-how-long">How long before an SEO package shows results?</h3>
            <p>Google publishes no ranking timeline. According to its <a href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo" target="_blank" rel="noopener noreferrer">guidance on hiring an SEO</a> you should ask each provider what results they expect and when. Our post on <Link to="/blogs/how-long-does-seo-take">how long SEO takes</Link> has what Google says and our own first weeks.</p>
        </>
    );
}
`;export{e as default};