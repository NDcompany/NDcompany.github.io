var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>Website speed optimization cost has a median starting price of $290 on the 89 websites we found that sell it as a one-time job in US dollars. Half of them start between $149 and $550. We collected the prices in December 2026, and the figures are in <a href="/assets/data/website-speed-prices-2026.csv" download>our open data file</a>.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>37% of the websites start under $200, and 10% start at $1,000 or more.</li>
                    <li>WordPress speed work starts at a median of $220, on 36 websites.</li>
                    <li>18% of the pages promise or aim for a Google speed score of 90 or more. Ask which pages, and on which device.</li>
                    <li>Test the site yourself first. It is free, and sometimes the fix is a few oversized photos.</li>
                </ul>
            </Callout>

            <h2 id="cost">How much does website speed optimization cost?</h2>
            <p>Website speed optimization is the work of making an existing site load and respond faster without redesigning it. The table shows what sellers ask to do it once. "Middle half" leaves out the cheapest and dearest quarter of the websites in <a href="/assets/data/website-speed-prices-2026.csv" download>our December 2026 sample</a>.</p>
            <div className="blog-table" role="region" aria-label="Website speed optimization prices by how they are listed" tabIndex={0}>
                <table>
                    <caption>Listed price for one-time speed work in US dollars, December 2026</caption>
                    <thead>
                        <tr><th scope="col">What we counted</th><th scope="col">Median price</th><th scope="col">Middle half</th><th scope="col">Websites</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Lowest price on every website</th><td>$290</td><td>$149 to $550</td><td>89</td></tr>
                        <tr><th scope="row">Lowest price for a WordPress site</th><td>$220</td><td>$144 to $399</td><td>36</td></tr>
                        <tr><th scope="row">One fixed price</th><td>$250</td><td>$150 to $450</td><td>33</td></tr>
                        <tr><th scope="row">One "from" price or range</th><td>$300</td><td>$199 to $588</td><td>38</td></tr>
                    </tbody>
                </table>
            </div>
            <Chart
                type="bar"
                unit="%"
                title="Where website speed prices start"
                data={[
                    ['Under $100', 12.4],
                    ['$100 to $199', 24.7],
                    ['$200 to $499', 34.8],
                    ['$500 to $999', 18.0],
                    ['$1,000 or more', 10.1],
                ]}
                source="N&D Co. reading of 89 websites, December 2026"
                sourceUrl="/assets/data/website-speed-prices-2026.csv"
            />
            <p>The cheapest offer was $7.99 and the dearest started at $6,000. Those two are different jobs. The first installs a caching plugin and shrinks images. The second changes the site's code and stays to check the result with real visitors.</p>

            <h2 id="work">What do you get for the money?</h2>
            <p>Most of the small packages we read do the same few things:</p>
            <ul>
                <li>compress the images and serve them in a smaller format</li>
                <li>set up caching, so pages aren't built again for every visitor</li>
                <li>delay scripts the page doesn't need straight away, such as chat widgets</li>
                <li>remove plugins or apps nobody uses</li>
                <li>connect a content delivery network, which serves files from a place near the visitor</li>
            </ul>
            <p>Dearer work goes into the theme or the code itself. You need that when the site is still slow after the list above. On an online store, look at the apps first, because each one can add its own scripts to every page. <Link to="/blogs/shopify-monthly-cost">Our Shopify cost breakdown</Link> shows what apps add to the monthly bill as well.</p>

            <h2 id="score">Should you pay for a 90+ PageSpeed score?</h2>
            <p>16 of the 89 pages (18%) promise or aim for a score of 90 or more in Google's tools, and four of them guarantee it (<a href="/assets/data/website-speed-prices-2026.csv" download>data file</a>). According to <a href="https://developer.chrome.com/docs/lighthouse/performance/performance-scoring" target="_blank" rel="noopener noreferrer">Chrome's page on Lighthouse scoring</a>, 90 to 100 is the good range. The score is a fair target, but it depends on the page, the device and the moment you test, so the deal has to say how it will be measured. The same page also says this about chasing the last few points:</p>
            <blockquote cite="https://developer.chrome.com/docs/lighthouse/performance/performance-scoring">
                <p>"A 'perfect' score of 100 is extremely challenging to achieve and not expected."</p>
                <p><cite>Chrome for Developers</cite>, <a href="https://developer.chrome.com/docs/lighthouse/performance/performance-scoring" target="_blank" rel="noopener noreferrer">Lighthouse performance scoring</a></p>
            </blockquote>
            <p>A promise without details is easy to keep. The phone score is usually the harder one, and a homepage can score well when the product pages don't. Ask for the phone score on your three most visited pages, before and after.</p>
            <p>Nor will a high score lift you to the top of Google by itself. According to <a href="https://developers.google.com/search/docs/appearance/page-experience" target="_blank" rel="noopener noreferrer">Google's guide to page experience</a>, good results in these reports are no guarantee of a top position:</p>
            <blockquote cite="https://developers.google.com/search/docs/appearance/page-experience">
                <p>"trying to get a perfect score just for SEO reasons may not be the best use of your time"</p>
                <p><cite>Google Search Central</cite>, <a href="https://developers.google.com/search/docs/appearance/page-experience" target="_blank" rel="noopener noreferrer">Understanding page experience</a></p>
            </blockquote>
            <p>Pay for speed because people leave slow pages. According to <a href="https://developers.google.com/search/docs/appearance/core-web-vitals" target="_blank" rel="noopener noreferrer">Google's Core Web Vitals page</a>, the main content should appear within 2.5 seconds. <Link to="/blogs/core-web-vitals-explained">Our guide to Core Web Vitals</Link> explains that number and the other two in plain words.</p>

            <h2 id="first">What can you fix yourself before you pay?</h2>
            <p>Run your homepage and one important inner page through PageSpeed Insights, Google's free test. Then try these:</p>
            <ol>
                <li>Replace photos straight from a camera or phone with smaller copies. This is often the biggest win.</li>
                <li>Delete plugins, apps and tracking codes you no longer use.</li>
                <li>Take the slider or background video off the top of the homepage and test again.</li>
                <li>Ask your host whether caching is on and which PHP version a WordPress site runs.</li>
            </ol>
            <p>Make a backup first. If the test still shows red on phones after that, you have a job worth paying for, and you can tell the seller what you already tried.</p>

            <h2 id="redesign">Speed work vs a new website: which should you buy?</h2>
            <p>Buy speed work when you are happy with the site and only the loading bothers you. Think about a rebuild when the theme is no longer updated, or when the site also looks dated and is hard to use on a phone. The price gap is large. In <Link to="/blogs/website-redesign-cost">our redesign price study</Link>, the median redesign starts at $1,500.</p>

            <h2 id="ask">What should you ask before you pay?</h2>
            <ol>
                <li>Which pages will you work on, and which will you test?</li>
                <li>Will you show me phone results from before and after?</li>
                <li>Do I have to buy a plugin license or move to another host?</li>
                <li>Will you work on a copy of the site and keep a backup?</li>
                <li>Will forms, checkout and tracking be checked afterwards?</li>
                <li>What happens if the site is slow again in a month?</li>
            </ol>

            <h2 id="our-methodology">Our methodology</h2>
            <p>In December 2026 our crawler, ShoutingToad, read service and price pages of agencies, freelancers and other marketing websites that we found through the public Common Crawl index. A script searched 43,065 of those pages for a dollar price near words such as "speed" and "performance". It found one on 211 websites.</p>
            <p>AI models then read each match and kept the websites that make a client's existing site faster at a one-off price, which left 105. All 105 were read a second time, and the rejected ones were checked for offers that had been passed over. We took out 11 and corrected the prices of three. Of the 94 that remained, 89 price in US dollars.</p>
            <p>We counted the lowest regular price each website lists. We left out audits without the fixing, monthly plans, hourly work, sale prices, server and database tuning, and general remarks about what speed work costs.</p>
            <p>For the score promises, a script listed the pages with a high number near words such as "PageSpeed". We read each one and left out results from the seller's own site and averages of past work.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read public pages only. The crawler names itself, obeys robots.txt and fills in no forms. No company is named here or in the data file, and every price group has at least 30 websites. Speed is part of our own <Link to="/services/website-design-development">website design and development</Link> work, so we have an interest in the subject. Our own prices are not in the sample.</p>
            <h3 id="limitations">Limitations of this data</h3>
            <ul>
                <li>This is not a random sample of developers. Those that list a price may be cheaper than those that quote on request.</li>
                <li>The 95% confidence interval for the median starting price is $200 to $390, and for WordPress $149 to $320. The others are in <a href="/assets/data/website-speed-prices-2026.csv" download>the CSV</a>.</li>
                <li>Only 10 of the websites list a price for Shopify, too few to publish a median.</li>
                <li>We read the offers and did not test the results, so we can't say who does good work.</li>
                <li>A price in US dollars doesn't mean a US company. Some of these sellers work from other countries.</li>
            </ul>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-wordpress">How much does it cost to speed up a WordPress site?</h3>
            <p>The median starting price is $220 on 36 websites, and half of them start between $144 and $399 (<a href="/assets/data/website-speed-prices-2026.csv" download>data file</a>). A paid caching plugin or better hosting may come on top.</p>
            <h3 id="q-long">How long does speed optimization take?</h3>
            <p>Many of the small packages promise a few days. Changes to the theme or code take longer. The real-visitor figures in Google Search Console follow later, because they cover the last 28 days.</p>
            <h3 id="q-once">Is it a one-time job?</h3>
            <p>The work is, but the site keeps changing. New photos, plugins and tracking codes slow it down again. Test it every few months and after every big change.</p>
            <h3 id="q-rank">Will a faster website rank higher on Google?</h3>
            <p>Speed is one small part of what Google looks at, and useful content matters more. If your pages already load well, spend the money on what they say.</p>
        </>
    );
}
`;export{e as default};