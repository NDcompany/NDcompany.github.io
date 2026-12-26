var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>The SEO price in India is a monthly fee that starts at a median of ₹12,000. We counted 936 monthly SEO plans on the websites of 369 Indian companies in December 2026 (<a href="/assets/data/seo-prices-india-2026.csv">the figures as a CSV file</a>). Half of the companies start between ₹8,000 and ₹18,000 a month, and the median of all plans is ₹20,000. The money mostly buys keywords: a plan costs about ₹1,000 a month for each keyword it covers. Use these figures to judge a quote for 2027.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>The cheapest monthly SEO plan has a median price of ₹12,000 across 369 companies. The median of all 936 plans is ₹20,000 a month.</li>
                    <li>A company with three plans typically charges ₹12,000, ₹20,500 and ₹35,000 a month.</li>
                    <li>A plan under ₹10,000 covers a median of 10 keywords. A plan from ₹25,000 to ₹49,999 covers 30.</li>
                    <li>Only 13.3% of the companies say beside the price that GST is extra. Ask, because it adds <a href="https://www.gstcouncil.gov.in/sites/default/files/2024-02/11-rate_notification-cgst-01.04.2019.pdf" target="_blank" rel="noopener noreferrer">18% under Notification 11/2017</a>.</li>
                    <li>Google says <a href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo" target="_blank" rel="noopener noreferrer">"No one can guarantee a #1 ranking on Google"</a>, at any price.</li>
                </ul>
            </Callout>

            <h2 id="monthly-cost">What are SEO charges per month in India?</h2>
            <p>Most companies ask for less than ₹25,000 to begin. Of the 369 companies, 285 have a cheapest plan between ₹5,000 and ₹24,999 a month. Another 26 start below ₹5,000, and 58 start at ₹25,000 or more. The lowest price we found was ₹1,000 a month and the highest starting price was ₹1,90,000 (<a href="/assets/data/seo-prices-india-2026.csv">monthly SEO prices, CSV</a>).</p>
            <div className="blog-table" role="region" aria-label="Monthly SEO prices in India, December 2026" tabIndex={0}>
                <table>
                    <caption>Monthly SEO prices in India, 369 companies and 936 plans, December 2026</caption>
                    <thead>
                        <tr>
                            <th scope="col">Measure</th>
                            <th scope="col">Median a month</th>
                            <th scope="col">Middle half</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Cheapest plan of each company</th><td>₹12,000</td><td>₹8,000 to ₹18,000</td></tr>
                        <tr><th scope="row">All plans</th><td>₹20,000</td><td>₹11,999 to ₹40,000</td></tr>
                        <tr><th scope="row">Cheapest local SEO plan (88 companies)</th><td>₹12,000</td><td>₹7,999 to ₹15,750</td></tr>
                        <tr><th scope="row">Plans called enterprise (49 companies)</th><td>₹52,500</td><td>₹40,000 to ₹85,000</td></tr>
                    </tbody>
                </table>
            </div>
            <Chart
                type="bar"
                title="Cheapest monthly SEO plan, number of companies"
                data={[
                    ['Under ₹5,000', 26],
                    ['₹5,000 to ₹9,999', 114],
                    ['₹10,000 to ₹14,999', 84],
                    ['₹15,000 to ₹24,999', 87],
                    ['₹25,000 to ₹49,999', 43],
                    ['₹50,000 and above', 15],
                ]}
                source="N&D Co. study of SEO prices in India, December 2026"
                sourceUrl="/assets/data/seo-prices-india-2026.csv"
                note="369 companies, each placed by its cheapest monthly SEO plan. A plan with a price range is placed by the low end of the range."
            />
            <p>The 95% confidence interval for the median starting price is ₹10,000 to ₹12,510, and for the median of all plans ₹19,999 to ₹22,999. The published price is a floor for many plans: 186 of the 936 are "from" or "starting at" prices (<a href="/assets/data/seo-prices-india-2026.csv">same data file</a>).</p>

            <h2 id="three-tiers">What do basic, standard and premium SEO packages cost?</h2>
            <p>Three plans is the most common menu among companies that list more than one. Across the 120 companies that sell exactly three, the first has a median price of ₹12,000 a month, the second ₹20,500 and the third ₹35,000 (<a href="/assets/data/seo-prices-india-2026.csv">prices by tier, CSV</a>).</p>
            <div className="blog-table" role="region" aria-label="Prices of basic, standard and premium SEO packages in India" tabIndex={0}>
                <table>
                    <caption>SEO package prices at the 120 companies that sell exactly three plans</caption>
                    <thead>
                        <tr>
                            <th scope="col">Plan</th>
                            <th scope="col">Median a month</th>
                            <th scope="col">Middle half</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">First (basic, starter)</th><td>₹12,000</td><td>₹8,378 to ₹16,500</td></tr>
                        <tr><th scope="row">Second (standard, growth)</th><td>₹20,500</td><td>₹15,000 to ₹30,000</td></tr>
                        <tr><th scope="row">Third (premium, enterprise)</th><td>₹35,000</td><td>₹25,000 to ₹50,000</td></tr>
                    </tbody>
                </table>
            </div>
            <p>The names mean little on their own. One company's "enterprise" plan can cost less than another's "starter", so compare what is listed inside and ignore the label.</p>

            <h2 id="price-per-keyword">How many keywords do you get for the price?</h2>
            <p>Keyword counts are how most Indian SEO packages are sized. On 82 of the websites each plan shows both a price and a number of keywords, which gave us 245 plans to compare. The median works out at ₹1,000 a month for each keyword, with a middle half of ₹700 to ₹1,500 (<a href="/assets/data/seo-prices-india-2026.csv">keywords by price, CSV</a>).</p>
            <Chart
                type="bar"
                title="Keywords covered, median by monthly price"
                data={[
                    ['Under ₹10,000', 10],
                    ['₹10,000 to ₹14,999', 13.5],
                    ['₹15,000 to ₹24,999', 20],
                    ['₹25,000 to ₹49,999', 30],
                ]}
                source="N&D Co. study of SEO prices in India, December 2026"
                sourceUrl="/assets/data/seo-prices-india-2026.csv"
                note="82 companies whose plans list a keyword count. Each price band has at least 33 companies. Plans at ₹50,000 and above are left out: only 24 companies list a count there."
            />
            <p>The count tells you how much work is planned. It says nothing about how useful the keywords are: five that bring enquiries beat thirty that nobody searches for. Ask who picks the keywords, how often people search for them, and which page of your site each one belongs to.</p>

            <h2 id="bundles">Do SEO packages include social media and ads?</h2>
            <p>Some do, and they cost more to start. On 101 websites we also found monthly plans that bundle SEO with other marketing, such as social media posts, ad management or website work. Their cheapest bundle has a median price of ₹20,000 a month, against ₹12,000 for a plan that is only SEO (<a href="/assets/data/seo-prices-india-2026.csv">bundled plans, CSV</a>). If you are offered one price for everything, ask for the SEO share as its own line. Our <Link to="/blogs/agency-prices-india">survey of agency prices in India</Link> covers the other services one by one.</p>

            <h2 id="pricing-models">Monthly retainer vs one-off project vs hourly SEO</h2>
            <p>This study counts monthly plans, because that is how SEO is usually sold in India. Each way of paying suits a different job:</p>
            <div className="blog-table" role="region" aria-label="Ways to pay for SEO and when each fits" tabIndex={0}>
                <table>
                    <caption>Ways to pay for SEO and when each one fits</caption>
                    <thead>
                        <tr>
                            <th scope="col">Model</th>
                            <th scope="col">What you pay for</th>
                            <th scope="col">Fits when</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Monthly retainer</th><td>Fixes, content, links and a report every month</td><td>You want steady growth and have no one in-house</td></tr>
                        <tr><th scope="row">One-off audit or project</th><td>A written review, or a set list of fixes</td><td>You have a developer or writer who can do the work</td></tr>
                        <tr><th scope="row">Hourly</th><td>Time, billed as used</td><td>You need advice on one problem</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Retainers suit SEO because the work pays off slowly. According to <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener noreferrer">Google's SEO starter guide</a>, "some changes might take effect in a few hours, others could take several months". A paid audit is harder to compare: we found no published price for one on the 108 Indian agency websites we read in <Link to="/blogs/agency-prices-india">October 2026</Link>. If you are not ready for a monthly fee, start with a <Link to="/blogs/free-seo-audit-how-it-works">free SEO audit</Link> and decide once you know what is wrong.</p>

            <h2 id="what-it-covers">What does a monthly SEO fee cover?</h2>
            <p>According to <a href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo" target="_blank" rel="noopener noreferrer">Google's "Do you need an SEO?" page</a>, SEO providers review your site's content or structure, give technical advice on things such as hosting, redirects and JavaScript, develop content, research keywords and bring expertise in specific markets. A monthly fee usually pays for some mix of these:</p>
            <ul>
                <li>an audit in the first month and technical fixes after it,</li>
                <li>keyword research and a plan that maps keywords to pages,</li>
                <li>changes to titles, headings, internal links and schema on existing pages,</li>
                <li>new or rewritten content, often counted in blog posts a month,</li>
                <li>links, directory listings and a Google Business Profile for local businesses,</li>
                <li>a monthly report on rankings, traffic and the work done.</li>
            </ul>
            <p>A cheaper package usually means fewer keywords, less content and fewer links.</p>

            <h2 id="price-drivers">What makes one SEO quote higher than another?</h2>
            <ul>
                <li><strong>The size of the site.</strong> A store with hundreds of product pages has more to fix and more to write than a five-page brochure site.</li>
                <li><strong>Competition.</strong> Ranking for a phrase that big brands target needs more content and more links than a phrase few people chase.</li>
                <li><strong>Local or national.</strong> A business that serves one city is judged on a smaller set of searches. Our <Link to="/blogs/local-seo-audit">local SEO audit</Link> shows what a local plan should cover.</li>
                <li><strong>Content volume.</strong> Writing takes the most hours in many plans, so check how many pieces a month you get and how long they are.</li>
                <li><strong>The state of your site.</strong> Crawl errors, slow pages and duplicate content need fixing before content pays off. Our <Link to="/blogs/technical-seo-checklist">technical SEO checklist</Link> lists the usual problems.</li>
            </ul>

            <h2 id="red-flags">What are the red flags in a cheap SEO quote?</h2>
            <h3 id="guaranteed-rankings">Guaranteed rankings</h3>
            <p>According to <a href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo" target="_blank" rel="noopener noreferrer">Google's page for people hiring an SEO</a>, nobody can promise a position:</p>
            <blockquote cite="https://developers.google.com/search/docs/fundamentals/do-i-need-seo">
                <p>"No one can guarantee a #1 ranking on Google." <cite>Google Search Central</cite>, <a href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo" target="_blank" rel="noopener noreferrer">Do you need an SEO professional?</a></p>
            </blockquote>
            <p>The page also tells you to beware of SEOs who claim a "special relationship" with Google, and adds that if an SEO guarantees first place, "find someone else". A good quote promises work and reporting, not a position.</p>
            <h3 id="bulk-links">Links in bulk</h3>
            <p>Some packages list bookmarks, directory submissions and profile links by the hundred. According to <a href="https://developers.google.com/search/docs/essentials/spam-policies" target="_blank" rel="noopener noreferrer">Google's spam policies</a>, that is a risk to your site:</p>
            <blockquote cite="https://developers.google.com/search/docs/essentials/spam-policies">
                <p>"Link spam is the practice of creating links to or from a site primarily for the purpose of manipulating search rankings."</p>
                <p><cite>Google Search Central</cite>, <a href="https://developers.google.com/search/docs/essentials/spam-policies" target="_blank" rel="noopener noreferrer">Spam policies for Google web search</a></p>
            </blockquote>
            <p>Its examples include "low-quality directory or bookmark site links". Ask what the links are, where they will appear and who writes the pages around them.</p>
            <h3 id="secrecy-and-access">Secrecy and access</h3>
            <p>Google says to "be careful if a company is secretive or won't clearly explain what they intend to do", and that "you are responsible for the actions of any companies you hire" (<a href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo" target="_blank" rel="noopener noreferrer">the same Google page</a>). Keep Search Console, Analytics and your Business Profile in your own name and add the agency as a user, so you can remove it later.</p>
            <h3 id="price-without-scope">A price with no scope</h3>
            <p>A "from" price tells you the least you could pay, not what you will pay. Before you compare it with another quote, get the list of keywords, content, reports and the term in writing.</p>

            <h2 id="gst">Does the SEO price include GST?</h2>
            <p>Usually you cannot tell. Only 49 of the 369 companies (13.3%) say beside the price that GST is extra (<a href="/assets/data/seo-prices-india-2026.csv">GST row, CSV</a>). Services under heading 9983, where IT support and advertising services sit in <a href="https://cbic-gst.gov.in/hindi/pdf/central-tax-rate/Notification11-CGST-Annexure.pdf" target="_blank" rel="noopener noreferrer">CBIC's classification of services</a>, are taxed at 9% central plus 9% state tax, 18% in all (<a href="https://www.gstcouncil.gov.in/sites/default/files/2024-02/11-rate_notification-cgst-01.04.2019.pdf" target="_blank" rel="noopener noreferrer">Notification 11/2017-Central Tax (Rate)</a>). A ₹20,000 plan then costs ₹23,600.</p>
            <p>An agency must register for GST once its turnover in a financial year exceeds ₹20 lakh, or ₹10 lakh in special category states (<a href="https://cbic-gst.gov.in/pdf/CGST-Act-Updated-30092020.pdf" target="_blank" rel="noopener noreferrer">CGST Act, section 22</a>). A small freelancer may charge none. N&amp;D Co. is not registered for GST at present, so our prices are the amount you pay, as our <Link to="/terms">terms of service</Link> say.</p>

            <h2 id="compare-quotes">How to compare SEO quotes</h2>
            <p>Two quotes at the same price can cover very different work. Ask each company to put these in writing:</p>
            <ol>
                <li>Is there a minimum term, and how do you leave?</li>
                <li>Is GST included or added?</li>
                <li>How many keywords or pages are in the plan, and who chooses them?</li>
                <li>How many pieces of content a month, how long, and who writes them?</li>
                <li>What kind of links, how many, and on which sites?</li>
                <li>What does the first month cover, and what is left for later months?</li>
                <li>What does the report show, and how often do we talk?</li>
                <li>Who owns the accounts and the content, and what do we keep if we stop?</li>
            </ol>
            <p>Then divide the monthly price by the number of keywords. If the answer is far from ₹1,000 (<a href="/assets/data/seo-prices-india-2026.csv">the median in our data</a>), ask why. A high figure can be fair for hard keywords or a lot of writing. A very low one often means little work on each.</p>

            <h2 id="do-it-yourself">What can you do for free?</h2>
            <p>Google says "if you run a small local business, you can probably do much of the work yourself" (<a href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo" target="_blank" rel="noopener noreferrer">Google's "Do you need an SEO?" page</a>). Two free Google tools give you much of the data an agency would use. <a href="https://support.google.com/webmasters/answer/9128668?hl=en" target="_blank" rel="noopener noreferrer">Search Console</a> shows the searches that bring visitors and which pages Google has found. A Google Business Profile shows your business on Search and Maps, and our <Link to="/blogs/google-business-profile-guide">Business Profile guide</Link> walks through the setup.</p>

            <h2 id="our-prices">What do our SEO packages cost?</h2>
            <p>We are an agency, so here are our own monthly prices for businesses in India. Starter is ₹7,999 for a small local business or a new site, and includes an initial technical audit, on-page work on core pages, Google Business Profile setup, Search Console and Analytics, a monthly report and 3 blog posts a month. Growth is ₹14,999 and adds monthly keyword research, 8 blog posts a month, schema, internal linking and link outreach. Custom starts at ₹24,999 for large or multi-location sites and online stores.</p>
            <p>Against the study, 78 of the 369 companies start below our Starter price (<a href="/assets/data/seo-prices-india-2026.csv">study data</a>). We do not guarantee rankings, and each fee is set in a written quote before work starts. Every tier is on our <Link to="/services/seo-services">SEO services</Link> page.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-monthly">How much does SEO cost per month in India?</h3>
            <p>The median company starts at ₹12,000 a month, and the median of all plans is ₹20,000 (<a href="/assets/data/seo-prices-india-2026.csv">369 companies, December 2026</a>). Half of all plans cost between ₹11,999 and ₹40,000 a month.</p>
            <h3 id="q-5000">Is a ₹5,000 SEO package worth it?</h3>
            <p>It is the low end of the market: 26 of the 369 companies start below ₹5,000 a month (<a href="/assets/data/seo-prices-india-2026.csv">price bands, CSV</a>). It can pay for a Business Profile and small fixes on a few pages. It cannot pay for much writing, so ask exactly what is done each month.</p>
            <h3 id="q-guarantee">Can an SEO company guarantee a first-page ranking?</h3>
            <p>No. <a href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo" target="_blank" rel="noopener noreferrer">Google's guidance for people hiring an SEO</a> says no one can guarantee a top ranking. A fair quote promises work and reporting.</p>
            <h3 id="q-ai">Is SEO still worth paying for with AI search?</h3>
            <p>For most businesses, yes, if the pages answer what your customers ask. The same work helps AI tools find and quote you, and our guide to <Link to="/blogs/optimize-content-for-llms">optimizing content for LLMs</Link> covers what is different.</p>
            <h3 id="q-abroad">What do clients outside India pay?</h3>
            <p>This study covers rupee prices offered to businesses in India. If you are abroad, our <Link to="/services/seo-services">SEO services</Link> page shows our prices in the currency for your region, and the written quote confirms the final price.</p>

            <h2 id="methodology">Our methodology</h2>
            <p>In December 2026 we searched 164,906 pages saved from agency websites and price pages, then collected pages from 4,831 websites with an address that mentions SEO and a price. On 1,073 websites in all, a monthly rupee price stood near the word SEO. An AI model read those passages and sorted sellers from guides, marketplaces and other prices. A second AI model read all the sellers again, mixed with 90 rejected websites, without seeing the first answers. The two agreed on 362 sellers and recorded identical prices for 322 of them. The 86 websites they read differently went to a third reading. A script then checked that every price appears in the text of its page (<a href="/assets/data/seo-prices-india-2026.csv">results, CSV</a>).</p>
            <p>We counted a struck-out price as the offer price beside it, a range by its low end, and a company with two websites once. Yearly, one-off and per-keyword prices are left out, along with plans that are only links, only content or only a Business Profile.</p>
            <h3 id="limitations">Limitations of this data</h3>
            <p>Only companies that publish a price are here, and those that quote on request may charge more or less. A published price is not what every client pays. The readers were AI models, not people, and 2 of the 90 rejected websites turned out to have an SEO price, so a few sellers are missing. The first study we ran, in October 2026, had 15 companies and a higher median starting price of ₹15,000, which is in our <Link to="/blogs/agency-prices-india">agency prices post</Link>; the difference comes from the sample and does not show that prices fell. GST rules change, and this guide is not tax advice.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We do not name or rank any company. We sell SEO ourselves, so we publish the method, the counts and the <a href="/assets/data/seo-prices-india-2026.csv">data file</a> for anyone to check.</p>
        </>
    );
}
`;export{e as default};