var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>SEO audit cost has a median of $490 on the 207 websites we found that sell one at a listed price in US dollars. Half of them start between $199 and $900. We collected the prices in December 2026 and counted the lowest one each website lists. Every figure is in <a href="/assets/data/seo-audit-prices-2026.csv" download>our open data file</a>.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>59% of the websites start under $500, and 23% start at $1,000 or more.</li>
                    <li>Where a website sells several sizes, the smallest audit has a median of $400 and the largest $1,250.</li>
                    <li>Audits sold as technical start at a median of $450, close to the price of the rest.</li>
                    <li>Google's own checking tools are free, so a paid audit should tell you what to fix first and how much work it is.</li>
                </ul>
            </Callout>

            <h2 id="cost">How much does an SEO audit cost?</h2>
            <p>An SEO audit is a one-off check of what stops a website from being found in search. The median is the middle price, and "middle half" leaves out the cheapest and dearest quarter of the websites in <a href="/assets/data/seo-audit-prices-2026.csv" download>our December 2026 sample</a>. A website can be in more than one row.</p>
            <div className="blog-table" role="region" aria-label="SEO audit prices by how they are sold" tabIndex={0}>
                <table>
                    <caption>Lowest listed price of an SEO audit in US dollars, December 2026</caption>
                    <thead>
                        <tr><th scope="col">How it is sold</th><th scope="col">Median price</th><th scope="col">Middle half</th><th scope="col">Websites</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">All websites</th><td>$490</td><td>$199 to $900</td><td>207</td></tr>
                        <tr><th scope="row">One fixed price</th><td>$398</td><td>$150 to $732</td><td>98</td></tr>
                        <tr><th scope="row">A "from" price or a range</th><td>$500</td><td>$294 to $1,250</td><td>75</td></tr>
                        <tr><th scope="row">Named a technical audit</th><td>$450</td><td>$249 to $1,100</td><td>31</td></tr>
                    </tbody>
                </table>
            </div>
            <Chart
                type="bar"
                unit="%"
                title="Where SEO audit prices start"
                data={[
                    ['Under $100', 14],
                    ['$100 to $249', 15],
                    ['$250 to $499', 30],
                    ['$500 to $999', 18.4],
                    ['$1,000 to $1,999', 13.5],
                    ['$2,000 or more', 9.2],
                ]}
                source="N&D Co. reading of 207 websites, December 2026"
                sourceUrl="/assets/data/seo-audit-prices-2026.csv"
            />
            <p>The commonest starting price is between $250 and $499, at 30% of the websites. The cheapest audit we counted costs $5 and the dearest starts at $10,000, and <a href="/assets/data/seo-audit-prices-2026.csv" download>the data file</a> has the share in each group. Those two can't be the same piece of work, so read what is in an audit before you compare prices.</p>

            <h2 id="sizes">Small audit or large audit: how far apart are they?</h2>
            <p>51 websites sell more than one size. Their smallest audit has a median of $400 and their largest $1,250. At the typical website the largest costs 2.5 times the smallest (<a href="/assets/data/seo-audit-prices-2026.csv" download>same data</a>).</p>
            <p>The size usually follows the number of pages, and sometimes the extras: a call to go through the report, a look at competitors, or a plan for new pages. If your site has 15 pages, you probably don't need the large one. Ask what the bigger price adds that you would use.</p>

            <h2 id="free-or-paid">Free SEO audit vs paid SEO audit: which do you need?</h2>
            <p>Start with the free tools, because they cover a lot. According to <a href="https://support.google.com/webmasters/answer/9128668" target="_blank" rel="noopener noreferrer">Google's Search Console help</a>, Search Console is a free service that helps you watch and fix how your site appears in Google Search. It lists pages Google has not indexed and the searches that show your site. According to <a href="https://developer.chrome.com/docs/lighthouse/overview" target="_blank" rel="noopener noreferrer">Chrome's documentation</a>, Lighthouse is an open-source, automated tool with checks for performance, accessibility and SEO.</p>
            <p>A free audit from an agency sits between those tools and a paid one. Ours reads your homepage and up to nine more pages, and <Link to="/blogs/free-seo-audit-how-it-works">this post shows how it works</Link>. Such an audit is also a way to meet clients, for us as for anyone else. Judge it by whether you could act on the report without hiring the sender.</p>
            <p>Paying makes more sense when:</p>
            <ul>
                <li>visits from search have dropped and you don't know why</li>
                <li>the site has hundreds of pages, or a shop with filters and variants</li>
                <li>you are about to change the design, address or platform</li>
                <li>two people have told you opposite things</li>
            </ul>

            <h2 id="included">What should an SEO audit include?</h2>
            <p>A tool can print a long list of warnings in minutes, and many of them won't matter to your site. You are paying for someone to sort them. At the least, expect:</p>
            <ol>
                <li>Indexing: which pages Google has, which it leaves out and why.</li>
                <li>A crawl of the site for broken links, redirects, duplicate pages and missing titles. <Link to="/blogs/crawl-website-seo-audit">Our crawl guide</Link> shows what that finds.</li>
                <li>Speed and phone use, measured on your main page types.</li>
                <li>Content: whether your pages answer the searches you want to be found for.</li>
                <li>Links to your site, and how your own pages link to each other.</li>
                <li>A ranked list of fixes, with an example address for each and a guess at the work.</li>
            </ol>
            <p>The last one is where a good audit earns its price. A report that ends with a score and a PDF of warnings leaves the hard part to you.</p>

            <h2 id="technical">How much does a technical SEO audit cost?</h2>
            <p>31 websites call their first audit a technical one, and it starts at a median of $450. The interval around that is wide, from $300 to $900 (<a href="/assets/data/seo-audit-prices-2026.csv" download>data file</a>). A technical audit looks at crawling, indexing, speed and code, and leaves out your writing and the links to your site. If a developer will do the fixes, it may be all you need. You can do a first pass yourself with <Link to="/blogs/technical-seo-checklist">our technical SEO checklist</Link>.</p>

            <h2 id="higher-prices">Why do some SEO audits cost thousands?</h2>
            <p>Time, mostly. 47 of the 207 websites start at $1,000 or more (<a href="/assets/data/seo-audit-prices-2026.csv" download>December 2026 data</a>). A large shop can have tens of thousands of addresses, several languages and years of old redirects, and someone has to read samples of each kind of page. Server logs, interviews with your developers and a follow-up check after the fixes add more days.</p>
            <p>A high price doesn't prove that any of this is included. Ask for a past report with the client's name removed, and look at how specific the fixes are.</p>

            <h2 id="ask">What should you ask before you pay?</h2>
            <p>Google has advice for people who are hiring. According to <a href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo" target="_blank" rel="noopener noreferrer">Google Search Central's page on choosing an SEO</a>, an audit should be about:</p>
            <blockquote cite="https://developers.google.com/search/docs/fundamentals/do-i-need-seo">
                <p>"giving you realistic estimates of improvement, and an estimate of the work involved"</p>
                <p><cite>Google Search Central</cite>, <a href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo" target="_blank" rel="noopener noreferrer">Do you need an SEO?</a></p>
            </blockquote>
            <p>So ask these before you agree:</p>
            <ol>
                <li>How many pages will you read, and which ones?</li>
                <li>Which parts does a tool do, and which does a person read?</li>
                <li>Will the fixes be ranked, with the work each one needs?</li>
                <li>Can my own developer use the report without you?</li>
                <li>Does the fee come off the price if we hire you for the work?</li>
                <li>What access do you need?</li>
            </ol>
            <p>On the last question, the same Google page says that at this stage you should:</p>
            <blockquote cite="https://developers.google.com/search/docs/fundamentals/do-i-need-seo">
                <p>"only grant read access to Search Console"</p>
                <p><cite>Google Search Central</cite>, <a href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo" target="_blank" rel="noopener noreferrer">Do you need an SEO?</a></p>
            </blockquote>
            <p>It also tells you to be wary of firms that email you out of the blue. A stranger's "free audit" with your logo on it is often the same tool output that every other business on the list received.</p>

            <h2 id="our-methodology">Our methodology</h2>
            <p>In December 2026 our crawler, ShoutingToad, read service and price pages of agencies, freelancers and other marketing websites that we found through the public Common Crawl index. A script searched 43,065 of those pages, on 2,310 websites, for a one-off price near an SEO or website audit. It found one on 714 websites.</p>
            <p>AI models then read the matches and kept the websites that sell an audit themselves, which left 254. Each of the 254 was read a second time against the text of its page. That removed 14 and corrected 3. Of the 240 left, 207 price in US dollars. The other 33 use four other currencies, too few in each to publish.</p>
            <p>We counted the lowest regular price each website lists. We left out audits that are only given free or as part of a monthly plan, crossed-out values and prices quoted from other companies.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read public pages only. The crawler names itself, obeys robots.txt and fills in no forms. No company is named here or in the data file, and every group has at least 30 websites. We give a <Link to="/free-seo-audit">free SEO audit</Link> and sell <Link to="/services/seo-services">SEO services</Link>, so we have an interest in the subject. Our own prices are not in the sample.</p>
            <h3 id="limitations">Limitations of this data</h3>
            <ul>
                <li>This is not a random sample of sellers. Many agencies quote for an audit and list no price, and they may charge more than the ones that do.</li>
                <li>The 95% confidence interval for the median starting price is $395 to $499. For the share that starts under $500 it is 52.1% to 65.4%. The others are in <a href="/assets/data/seo-audit-prices-2026.csv" download>the CSV</a>.</li>
                <li>A price in US dollars doesn't mean a US company.</li>
                <li>We read the offers, not the audits, so we can't say which ones are good.</li>
            </ul>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-small">How much should a small business pay for an SEO audit?</h3>
            <p>For a site of a few dozen pages, a price near the $490 median is normal, and 59% of the websites in <a href="/assets/data/seo-audit-prices-2026.csv" download>our sample</a> start under $500. Try the free tools first. If they already show you what is wrong, put the money into fixing it.</p>
            <h3 id="q-cheap">Is a cheap SEO audit worth it?</h3>
            <p>It can be, if you know what you are buying. 14% of the websites start under $100 (<a href="/assets/data/seo-audit-prices-2026.csv" download>data file</a>). At that price, expect the output of a tool with little or no reading by a person. You can run a similar tool yourself for nothing.</p>
            <h3 id="q-credit">Is the audit fee taken off later work?</h3>
            <p>Some sellers take it off the first invoice if you hire them to do the fixes. Ask for that in writing, with the date it runs out.</p>
            <h3 id="q-often">How often do you need an SEO audit?</h3>
            <p>We suggest one before a redesign or a move to another platform, and one when search visits fall without a clear reason. Between those, a look at Search Console once a month catches most problems on a small site.</p>
        </>
    );
}
`;export{e as default};