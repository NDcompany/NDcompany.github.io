var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>SEO takes months, not weeks. Google publishes no ranking timeline: its guides say crawling a page "can take anywhere from a few days to a few weeks" and that some changes "could take several months" to show. New pages rarely rank early either. In an <a href="https://ahrefs.com/blog/how-long-does-it-take-to-rank/" target="_blank" rel="noopener noreferrer">Ahrefs study of 1 million new URLs</a>, only 1.74% reached Google's top 10 within a year.</p>
            <p>Our own site, relaunched on 23 October 2026, shows what those first weeks look like, and we publish its Search Console numbers below.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>Google publishes no timeline for ranking. Its documentation says crawling takes days to weeks, indexing is not guaranteed, and changes can take "several months" to show.</li>
                    <li>In our first three weeks after relaunch, Google showed our site for searches other than our name 26, then 50, then 125 times a week, mostly at positions 60 to 90.</li>
                    <li>The average page ranking first in Google is 5 years old, and only 13.7% of top 10 pages were under a year old, according to <a href="https://ahrefs.com/blog/how-long-does-it-take-to-rank/" target="_blank" rel="noopener noreferrer">Ahrefs</a>.</li>
                    <li>Google says to wait at least a full week after a core update finishes before you judge your site. Recent core updates took 12 to 18 days to roll out.</li>
                    <li>No one can promise a time or a position, and Google says so in plain words.</li>
                </ul>
            </Callout>

            <h2 id="what-google-says">What does Google say about how long SEO takes?</h2>
            <p>Google never gives a single number for SEO, but its documentation says how long each step can take. These are its own words, read again on 5 December 2026.</p>
            <div className="blog-table" role="region" aria-label="What Google's documentation says about timing" tabIndex={0}>
                <table>
                    <caption>Timing in Google's own documentation, checked 5 December 2026</caption>
                    <thead>
                        <tr>
                            <th scope="col">Step</th>
                            <th scope="col">What Google says</th>
                            <th scope="col">Source</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <th scope="row">Crawling a page</th>
                            <td>"Crawling can take anywhere from a few days to a few weeks."</td>
                            <td><a href="https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl" target="_blank" rel="noopener noreferrer">Ask Google to recrawl your URLs</a></td>
                        </tr>
                        <tr>
                            <th scope="row">A new site being crawled</th>
                            <td>"After a page URL is known, it can take some time (up to a few weeks) before Google crawls some or all of your site."</td>
                            <td><a href="https://support.google.com/webmasters/answer/7440203" target="_blank" rel="noopener noreferrer">Page indexing report help</a></td>
                        </tr>
                        <tr>
                            <th scope="row">Requesting indexing</th>
                            <td>"Indexing can take up to a week or two", and a request "does not guarantee that the page will appear in the Google Index."</td>
                            <td><a href="https://support.google.com/webmasters/answer/9012289" target="_blank" rel="noopener noreferrer">URL Inspection tool help</a></td>
                        </tr>
                        <tr>
                            <th scope="row">Seeing the effect of a change</th>
                            <td>Changes can take hours or months to show; wait "a few weeks" before judging your work.</td>
                            <td><a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener noreferrer">SEO Starter Guide</a></td>
                        </tr>
                        <tr>
                            <th scope="row">Search Console data</th>
                            <td>"Normally, however, collected data should be available in 2-3 days", and up to a week for a site newly added.</td>
                            <td><a href="https://support.google.com/webmasters/answer/96568" target="_blank" rel="noopener noreferrer">Data anomalies in Search Console</a></td>
                        </tr>
                        <tr>
                            <th scope="row">Recovering after a core update</th>
                            <td>Some changes show "in a few days", but it can take "several months" for Google's systems to judge a site again.</td>
                            <td><a href="https://developers.google.com/search/docs/appearance/core-updates" target="_blank" rel="noopener noreferrer">Google's core updates guide</a></td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <p>The SEO Starter Guide puts the range in one sentence:</p>
            <blockquote cite="https://developers.google.com/search/docs/fundamentals/seo-starter-guide">
                <p>"Some changes might take effect in a few hours, others could take several months."</p>
                <p><cite>Google Search Central</cite>, <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener noreferrer">SEO Starter Guide</a></p>
            </blockquote>
            <p>Indexing is never promised either. "Indexing isn't guaranteed; not every page that Google processes will be indexed," according to Google's page on <a href="https://developers.google.com/search/docs/fundamentals/how-search-works" target="_blank" rel="noopener noreferrer">how Google Search works</a>.</p>
            <p>Google's page for people hiring an SEO gives no duration at all. It tells you to ask the provider "What kind of results do you expect to see, and in what timeframe?" (<a href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo" target="_blank" rel="noopener noreferrer">Google's "Do you need an SEO?" page</a>). You will often read that Google says SEO takes "four months to a year". That line is not on Google's current pages, so we leave it out.</p>

            <h2 id="our-first-weeks">What did our own first weeks look like?</h2>
            <p>Our relaunched site was indexed fast but ranked low in its first three weeks. We relaunched ndcompany.in on 23 October 2026, with new addresses for almost every page. The old site had earned 172 search queries in 16 months, nearly all of them people typing our name.</p>
            <p>Here is what our Search Console showed in the first three full weeks of the new site, for searches that did not include our name.</p>
            <Chart
                type="column"
                title="Impressions for searches without our name, ndcompany.in, first three weeks after relaunch"
                data={[
                    ['Week 1', 26],
                    ['Week 2', 50],
                    ['Week 3', 125],
                ]}
                source="Google Search Console for ndcompany.in, 23 October to 12 November 2026"
                note="An impression is one appearance of a page in a search result. Weeks start on 23 October. Searches containing N&D, ndco or nd company are counted as our name and left out."
            />
            <p>Google found our pages fast: 36 of the 39 pages we wrote for clients outside India were indexed within about three weeks, and the other three were either not live yet or discovered but not crawled.</p>
            <p>Our searches grew each week, from 16 different searches without our name in week one to 34 in week three. But almost none of those impressions turned into visits, because most appeared at positions 60 to 90, on page six or later.</p>
            <p>That is the normal state of a new site. Google knows the pages and tests them, but trusts them less than pages that have been around for years and have links pointing to them. We will add later months to this section with the same measures.</p>

            <h2 id="new-pages">New pages vs established pages: how long to reach page one?</h2>
            <p>New pages usually take more than a year to reach page one, if they reach it at all. Ahrefs, an SEO tool company, measured this on its own crawl data (<a href="https://ahrefs.com/blog/how-long-does-it-take-to-rank/" target="_blank" rel="noopener noreferrer">Ahrefs: how long does it take to rank in Google</a>, May 2025). It took 1 million random URLs its crawler saw in September 2023 and checked whether any reached the top 10 for a search within a year. Only 1.74% did.</p>
            <p>A second Ahrefs sample, 2 million English pages with real content first seen in October 2023, did better: 6.11% reached the top 10 within a year, according to the <a href="https://ahrefs.com/blog/how-long-does-it-take-to-rank/" target="_blank" rel="noopener noreferrer">same study</a>.</p>
            <p>The study also looked at the pages already in the top 10 for 1.3 million US searches. The page ranking first was 5 years old on average, 72.9% of top 10 pages were more than 3 years old, and only 13.7% were under a year old (<a href="https://ahrefs.com/blog/how-long-does-it-take-to-rank/" target="_blank" rel="noopener noreferrer">Ahrefs</a>).</p>
            <p>Ahrefs dates each page from when its own crawler first saw it, and the keywords are US only, so read the figures as a guide, not a rule. They still show why a new page rarely outranks an established one in its first months.</p>

            <h2 id="core-updates">How do Google's core updates affect the timeline?</h2>
            <p>Core updates add one to three weeks of movement each time, several times a year. In a core update Google changes how it ranks pages across the board, and positions can move until it finishes. Google's status dashboard lists how long each one took.</p>
            <Chart
                type="bar"
                title="How long Google's recent core updates took to roll out, in days"
                data={[
                    ['March 2025', 13.9],
                    ['June 2025', 16.8],
                    ['December 2025', 18.1],
                    ['March 2026', 12.2],
                    ['May 2026', 11.9],
                    ['November 2026', 13.8],
                ]}
                source="Google Search Status Dashboard, ranking incident history"
                sourceUrl="https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history"
                note="Days and hours as listed by Google, converted to days. The December 2026 core update is left out: Google released it on 2 December and completed it on 18 December, but its dashboard counts from the announcement on 24 November."
            />
            <p>Google's advice on timing is direct: "We recommend waiting at least a full week after a core update completes before analyzing your site in Search Console" (<a href="https://developers.google.com/search/docs/appearance/core-updates" target="_blank" rel="noopener noreferrer">core updates guide</a>).</p>
            <p>If you lost positions and improved the site, the same page says it can take "several months" for that to show, and "If it's been a few months and you still haven't seen any effect, that could mean waiting until the next core update." So a fair test of SEO work spans at least one core update, and often two. Our guide to <Link to="/blogs/google-core-update-november-2026">Google's November 2026 core update</Link> shows how to check a drop in Search Console.</p>

            <h2 id="what-speeds-it-up">What makes SEO faster?</h2>
            <p>SEO moves faster on a site Google can crawl easily, with less competition and better answers than what ranks now.</p>
            <ul>
                <li>A site Google can crawl easily: clean internal links, a sitemap and pages that load fast. Google says a sitemap helps most when "Your site is new and has few external links to it" (<a href="https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview" target="_blank" rel="noopener noreferrer">Google's sitemaps overview</a>). Our <Link to="/blogs/technical-seo-checklist">technical SEO checklist</Link> covers the rest.</li>
                <li>Quality and popularity. Asked why a site took over six months to index, Google's Gary Illyes said "the most important one is the quality of the site, followed by its popularity on the internet" (<a href="https://developers.google.com/search/help/office-hours/2023/may" target="_blank" rel="noopener noreferrer">Google SEO office hours, May 2023</a>). Popularity mostly means other sites linking to and mentioning yours.</li>
                <li>Searches with less competition. A specific search ("white label SEO audit price") usually has fewer strong pages competing for it than a broad one ("SEO agency"), and so does a search in one town compared with a whole country. That is why our <Link to="/blogs/local-seo-audit">local SEO audit</Link> and <Link to="/resources/google-business-profile-checklist">Business Profile checklist</Link> are where most small businesses should start.</li>
                <li>Pages that answer the search better than what ranks now. Your own prices, your own process and your own results are things the pages already ranking cannot copy.</li>
            </ul>
            <p>Requesting indexing again and again does not help. Google says "requesting a recrawl multiple times for the same URL won't get it crawled any faster", and there is a daily limit on requests (<a href="https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl" target="_blank" rel="noopener noreferrer">Ask Google to recrawl your URLs</a>).</p>

            <h2 id="what-slows-it-down">What makes SEO slower?</h2>
            <p>SEO slows down when Google cannot index the pages, finds near-copies, sees spam or meets a badly handled site move.</p>
            <ul>
                <li>Technical problems. Pages blocked from crawling, wrong canonical tags, slow templates or broken redirects can stop pages being indexed at all. Search Console's <a href="https://support.google.com/webmasters/answer/7440203" target="_blank" rel="noopener noreferrer">Page indexing report</a> shows "Discovered, currently not indexed" and "Crawled, currently not indexed", and Google adds: "Don't expect every URL on your site to be indexed."</li>
                <li>Many pages that say the same thing. Near-copies of one page, such as a city page repeated with only the city name changed, give Google little reason to index or rank them.</li>
                <li>A spam problem. Google's Duy Nguyen said that for algorithmic actions "it can take us several months to reevaluate your site again" (<a href="https://developers.google.com/search/help/office-hours/2022/december" target="_blank" rel="noopener noreferrer">Google SEO office hours, December 2022</a>). Bought links and copied content slow everything down.</li>
                <li>A site move done badly. On moving a site, Illyes said it "can be anywhere between a few days and many months, and it's usually faster for higher quality sites" (<a href="https://developers.google.com/search/help/office-hours/2023/april" target="_blank" rel="noopener noreferrer">Google SEO office hours, April 2023</a>). Redirect every old address to its new one.</li>
            </ul>

            <h2 id="guarantees">Should you trust an SEO who promises results by a date?</h2>
            <p>No. Google's page on hiring an SEO is plain about it:</p>
            <blockquote cite="https://developers.google.com/search/docs/fundamentals/do-i-need-seo">
                <p>"If they guarantee you that their changes will give you first place in search results, find someone else."</p>
                <p><cite>Google Search Central</cite>, <a href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo" target="_blank" rel="noopener noreferrer">Do you need an SEO?</a></p>
            </blockquote>
            <p>The same page says no one can guarantee a top ranking on Google, and warns about SEOs that claim a "special relationship" with Google or a "priority submit" to it.</p>
            <p>In our study of <Link to="/blogs/choose-seo-agency-india">37 Indian SEO agencies that sell abroad</Link>, 8 promised a ranking position or "guaranteed results". A fair answer to "how long will it take?" names what will be done each month and what you can usually expect to see, not a date for page one.</p>

            <h2 id="judge-progress">How do you tell whether SEO is working before rankings move?</h2>
            <p>You can tell SEO is working from Search Console well before clicks arrive. Look at it in this order; each step usually shows up before the next one.</p>
            <ol>
                <li>Indexed pages. The Page indexing report: are the pages you care about indexed?</li>
                <li>Impressions. In the Performance report, how often your pages appear in results, whatever the position.</li>
                <li>Searches without your name. Filter out your brand. New searches appearing here mean Google is testing your pages for new topics.</li>
                <li>Average position. For the searches you want, is the position rising, even from 80 to 40?</li>
                <li>Clicks, then enquiries and sales. These come last, once pages reach the first page or two.</li>
            </ol>
            <p>Compare whole weeks or months, not single days: Google says "The newest data can be preliminary" and may still change (<a href="https://support.google.com/webmasters/answer/7576553" target="_blank" rel="noopener noreferrer">Search Console Performance report help</a>). If you are paying for SEO, our guide to <Link to="/blogs/seo-cost-india">what SEO costs</Link> lists what a monthly fee should cover, and your report should show these five measures each month.</p>

            <h2 id="how-we-checked">Our methodology</h2>
            <p>We built this guide from Google's own documentation, Google's status dashboard, one published study and our own Search Console. On 5 December 2026 we fetched every page the post links to again and checked each quote and figure against the page text; one quote was corrected to Google's exact wording, and the November 2026 core update was added to the chart.</p>
            <p>Our Search Console figures cover 23 October to 12 November 2026, the first three full weeks after our relaunch. We left out every search containing N&D, ndco or nd company.</p>
            <h3 id="limitations">Limitations of this guide</h3>
            <p>Our own figures come from one new site in its first three weeks, so they show the start of the curve, not where it ends. The Ahrefs study dates pages by its own crawler and uses US keywords only. Google's timings are ranges, not promises, and the dashboard lists only the updates Google chose to announce.</p>

            <h2 id="how-we-work">How we handle SEO timelines</h2>
            <p>Our <Link to="/services/seo-services">SEO service</Link> starts with an audit and runs month to month on a scope set in writing. Each monthly report shows the work done and the five measures above, and we do not promise a position or a date, for the reasons Google gives.</p>
            <p>If you are in Kolkata, our <Link to="/locations/india/west-bengal/kolkata/seo">Kolkata SEO page</Link> covers local prices and the monthly work. If you want to know where your site stands first, our <Link to="/free-seo-audit">free SEO audit</Link> checks the technical basics that decide how fast Google can crawl and index it.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-new-site">How long does SEO take for a new website?</h3>
            <p>Expect weeks for indexing and months for rankings. Google says crawling can take a few days to a few weeks, and in <a href="https://ahrefs.com/blog/how-long-does-it-take-to-rank/" target="_blank" rel="noopener noreferrer">Ahrefs' study</a> only 1.74% of new URLs reached the top 10 within a year.</p>
            <h3 id="q-three-months">Can SEO work in three months?</h3>
            <p>For indexing, impressions and long, specific searches, often yes. For broad, competitive searches, three months is usually too short, because Google's own guidance says some changes take several months to show.</p>
            <h3 id="q-request-indexing">Does requesting indexing make SEO faster?</h3>
            <p>Once, it can help a new page get crawled. Repeating it does not: Google says multiple requests for the same URL won't get it crawled any faster, and there is a daily limit.</p>
            <h3 id="q-core-update-wait">How long should I wait after a core update?</h3>
            <p>Google recommends waiting at least a full week after the update completes before analysing your site. Recent core updates took between about 12 and 18 days to roll out, so check the status dashboard for the end date first.</p>
            <h3 id="q-guarantee">Can an SEO agency guarantee page one by a date?</h3>
            <p>No. Google says no one can guarantee a top ranking and tells you to find someone else if they promise first place. A fair agency names the monthly work and the measures you should see.</p>
        </>
    );
}
`;export{e as default};