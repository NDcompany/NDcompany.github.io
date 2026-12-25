var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>In October 2026, 458,536 websites in the HTTP Archive's monthly test ran on Shopify. That is 5.4% of the 8.47 million sites it tested on phones worldwide, and 9.6% in the US. Shopify's share has gone up every year since 2024, from 3.6% worldwide in January of that year. Over the same months WooCommerce, the biggest store plugin for WordPress, fell from 6.9% to 6.3%.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>Shopify ran 5.4% of the websites the HTTP Archive tested in October 2026, up from 3.6% in January 2024. In the US the share was 9.6%, in the UK 10.0% and in Australia 14.2%.</li>
                    <li>WooCommerce still ran more sites worldwide (533,362 against 458,536), but its share has fallen since early 2025. In the US, Shopify has run more sites than WooCommerce since at least January 2024 and was more than twice as common in October 2026.</li>
                    <li>76.5% of Shopify sites passed Core Web Vitals on phones, against 53.0% of all websites and 40.6% of WooCommerce sites.</li>
                    <li>Store counts from tracking companies differ by millions, because each one counts something different. A share of a public dataset with a stated method is easier to compare over time.</li>
                    <li>In our own random sample of 92,289 website addresses that answered a DNS lookup, 2.2% pointed at Shopify's servers. Shopify refused our crawler on almost all of them, so a page check alone misses most Shopify stores.</li>
                </ul>
            </Callout>

            <p>This post is for business owners deciding where to build a store, and for anyone who needs a Shopify figure they can cite. Every figure comes from the HTTP Archive's 2026 data or our own study, with its source.</p>

            <h2 id="how-many-websites-use-shopify">How many websites use Shopify?</h2>
            <p>A Shopify website, in this post, is a site where the HTTP Archive detects Shopify's code. The figure depends on what is being counted. We used the <a href="https://httparchive.org/reports/techreport/tech?tech=Shopify&geo=ALL&rank=ALL" target="_blank" rel="noopener noreferrer">HTTP Archive technology report for Shopify</a>, because its method is public and it has reported the same thing every month since 2024, where our data starts. The HTTP Archive is a public project that tests the websites listed in the Chrome UX Report. According to Google's <a href="https://developer.chrome.com/docs/crux" target="_blank" rel="noopener noreferrer">Chrome UX Report documentation on Chrome for Developers</a>, those are sites that real Chrome users visited often enough in that month to appear in the report. The HTTP Archive then detects the technologies each site's home page uses.</p>
            <p>In October 2026 that meant 8,466,939 sites tested on phones and 5,502,849 on desktop. Shopify was found on 458,536 of the phone set and 325,050 of the desktop set. We use the phone figures from here on, because the phone set is larger. On phones, Shopify's 458,536 sites were 5.4% of the total, as the <a href="https://httparchive.org/reports/techreport/tech?tech=Shopify&geo=ALL&rank=ALL" target="_blank" rel="noopener noreferrer">HTTP Archive technology report for Shopify</a> shows.</p>
            <p>A store nobody visits is not in the dataset, so this counts stores with real traffic, not every store ever opened. Google's own documentation says so plainly:</p>
            <blockquote cite="https://developer.chrome.com/docs/crux">
                <p>Not all origins or pages are represented in the dataset.</p>
                <cite>Chrome for Developers, Chrome UX Report overview</cite>
            </blockquote>
            <p>The dataset also changes size from month to month. It shrank 11% between January 2024 and October 2026. As a result, a platform's share of the dataset is a better guide to its direction than its raw count. A share is the platform's count divided by all the sites tested in that market and month.</p>

            <h2 id="shopify-share-by-country">Shopify's share by country</h2>
            <p>Each market is a separate slice of the same report, and we pulled it for six markets. In October 2026, Shopify's share of tested sites was highest in Australia, at 14.2%, and lowest in the UAE, at 5.2%.</p>
            <div className="blog-table" role="region" aria-label="Shopify's share of websites by country, October 2026" tabIndex={0}>
                <table>
                    <caption>Shopify's share of websites tested on phones, October 2026</caption>
                    <thead>
                        <tr><th scope="col">Market</th><th scope="col">Shopify sites</th><th scope="col">All sites tested</th><th scope="col">Share</th><th scope="col">Share in January 2024</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Worldwide</th><td>458,536</td><td>8,466,939</td><td>5.4%</td><td>3.6%</td></tr>
                        <tr><th scope="row">Australia</th><td>24,034</td><td>168,693</td><td>14.2%</td><td>9.7%</td></tr>
                        <tr><th scope="row">UK</th><td>40,908</td><td>410,985</td><td>10.0%</td><td>6.6%</td></tr>
                        <tr><th scope="row">US</th><td>120,848</td><td>1,264,304</td><td>9.6%</td><td>7.0%</td></tr>
                        <tr><th scope="row">India</th><td>45,850</td><td>737,273</td><td>6.2%</td><td>4.0%</td></tr>
                        <tr><th scope="row">Netherlands</th><td>12,736</td><td>217,457</td><td>5.9%</td><td>2.7%</td></tr>
                        <tr><th scope="row">UAE</th><td>3,832</td><td>73,136</td><td>5.2%</td><td>2.7%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>The share grew in every market we checked. According to the HTTP Archive data, the Netherlands moved most. Shopify's count there rose 74% as the dataset shrank by a fifth, so its share more than doubled. The US grew least in count (up 6.5%). In contrast, the US part of the dataset shrank 22%, so the share still went from 7.0% to 9.6%.</p>

            <h2 id="shopify-vs-woocommerce">Shopify vs WooCommerce, Wix and Squarespace</h2>
            <p>WooCommerce, the free store plugin for WordPress, is the platform closest to Shopify in size. Worldwide it still ran more of the tested sites in October 2026: 533,362 against Shopify's 458,536. The gap has closed fast. In January 2024 WooCommerce ran 1.9 times as many sites as Shopify; in October 2026 it ran 1.2 times as many.</p>
            <Chart
                type="line"
                title="Shopify and WooCommerce sites per 1,000 websites tested, worldwide"
                series={[
                    { name: 'Shopify', data: [['Jan 2024', 36], ['Jul 2024', 37], ['Jan 2025', 41], ['Jul 2025', 43], ['Jan 2026', 47], ['Jul 2026', 49], ['Oct 2026', 54]] },
                    { name: 'WooCommerce', data: [['Jan 2024', 69], ['Jul 2024', 69], ['Jan 2025', 70], ['Jul 2025', 69], ['Jan 2026', 69], ['Jul 2026', 64], ['Oct 2026', 63]] },
                ]}
                source="HTTP Archive technology report, adoption, phones, all ranks"
                sourceUrl="https://httparchive.org/reports/techreport/tech?tech=Shopify,WooCommerce&geo=ALL&rank=ALL"
                note="Sites detected on each platform for every 1,000 sites tested that month, rounded."
            />
            <p>In the US, Shopify already ran more of the tested sites than WooCommerce in January 2024 (7.0% against 5.4%). By October 2026 it ran more than twice as many: 120,848 against 52,184. Website builders that sell stores as well as sites moved less. Wix ran 2.2% of tested sites worldwide in January 2024 and 2.0% in October 2026. Squarespace stayed at about 1.0% to 1.1%. In the US both are more common than worldwide: Squarespace at 3.3% and Wix at 2.8%.</p>
            <div className="blog-table" role="region" aria-label="Share of websites by platform, worldwide and US, October 2026" tabIndex={0}>
                <table>
                    <caption>Share of websites tested on phones, by platform, October 2026</caption>
                    <thead>
                        <tr><th scope="col">Platform</th><th scope="col">Worldwide</th><th scope="col">Change in share since January 2024</th><th scope="col">US</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">WordPress (any site)</th><td>30.4%</td><td>down from 34.9%</td><td>26.8%</td></tr>
                        <tr><th scope="row">WooCommerce</th><td>6.3%</td><td>down from 6.9%</td><td>4.1%</td></tr>
                        <tr><th scope="row">Shopify</th><td>5.4%</td><td>up from 3.6%</td><td>9.6%</td></tr>
                        <tr><th scope="row">Wix</th><td>2.0%</td><td>down from 2.2%</td><td>2.8%</td></tr>
                        <tr><th scope="row">Squarespace</th><td>1.0%</td><td>level (1.0% to 1.1%)</td><td>3.3%</td></tr>
                        <tr><th scope="row">Webflow</th><td>0.7%</td><td>up from 0.5%</td><td>1.2%</td></tr>
                        <tr><th scope="row">PrestaShop</th><td>0.6%</td><td>down from 0.8%</td><td>0.1%</td></tr>
                        <tr><th scope="row">Magento</th><td>0.4%</td><td>down from 0.5%</td><td>0.4%</td></tr>
                        <tr><th scope="row">BigCommerce</th><td>0.1%</td><td>down from 0.2%</td><td>0.6%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>WordPress is in the table because WooCommerce runs on it, and most WordPress sites are not stores. In October 2026, WordPress ran 30.4% of the tested sites worldwide. Wix, Squarespace and Webflow are counted whether or not the site sells anything. So their shares, 2.0%, 1.0% and 0.7% worldwide, are shares of all websites, not of stores.</p>

            <h2 id="shopify-core-web-vitals">Do Shopify stores load fast?</h2>
            <p>Core Web Vitals are the three measures Google takes from real visits, explained in our guide to <Link to="/blogs/core-web-vitals-explained">Core Web Vitals</Link>: how fast the main content appears, how quickly the page responds to a tap and how much the layout moves. The data comes from the Chrome UX Report, which is part of the same program. The same HTTP Archive report counts how many sites on each platform passed all three on phones in October 2026. Across all websites, 53.0% passed.</p>
            <blockquote cite="https://developer.chrome.com/docs/crux">
                <p>CrUX is the Google dataset of the Web Vitals program.</p>
                <cite>Chrome for Developers, Chrome UX Report overview</cite>
            </blockquote>
            <Chart
                type="bar"
                unit="%"
                title="Sites that passed Core Web Vitals on phones, worldwide, October 2026"
                data={[
                    ['Wix', 80.9],
                    ['Shopify', 76.5],
                    ['Webflow', 72.1],
                    ['Squarespace', 71.0],
                    ['BigCommerce', 64.4],
                    ['PrestaShop', 62.8],
                    ['All websites', 53.0],
                    ['WordPress', 49.0],
                    ['Magento', 47.2],
                    ['WooCommerce', 40.6],
                ]}
                source="HTTP Archive technology report, Core Web Vitals, phones"
                sourceUrl="https://httparchive.org/reports/techreport/tech?tech=Shopify,WooCommerce,Wix,Squarespace&geo=ALL&rank=ALL"
                note="Share of each platform's sites with enough Chrome data that passed all three Core Web Vitals."
            />
            <p>Hosted platforms did better than software you host yourself. Shopify, Wix and Squarespace run the servers and much of the front end for every store, so most stores inherit the same tuning. In particular, 76.5% of Shopify sites and 80.9% of Wix sites passed. WooCommerce and Magento sites depend on the host, theme and plugins each owner picks, and fewer of them passed: 40.6% and 47.2%. Shopify improved too. In January 2024, 67.1% of its sites passed, against 76.5% in October 2026. In the US the October figure was 86.1%.</p>
            <p>A pass rate describes the platform's typical site, not yours. For example, a Shopify store with a heavy theme and a dozen apps can fail, and a well built WooCommerce store can pass. Our post on <Link to="/blogs/shopify-monthly-cost">what Shopify costs per month</Link> has the numbers on how many apps charge and how much, which is where many stores add weight. In that study, the middle paid app started at $9.99 a month.</p>

            <h2 id="our-sample">What our own sample of random websites found</h2>
            <p>A random sample is the best check on a dataset that only counts busy sites. The HTTP Archive counts sites with enough Chrome traffic, so we wanted a second view from a plain random sample, which includes the quiet sites the HTTP Archive leaves out. Our <Link to="/blogs/website-security-study">website security study</Link> drew 99,123 website addresses at random from Common Crawl, the public web archive, in November 2026.</p>
            <p>Reading their pages does not work for Shopify: Shopify answers an automated reader like ours with a block page that carries no sign of Shopify, so a page check found only 44 Shopify homepages among 76,158. So we looked up each address in DNS instead, which needs no page at all. According to Shopify's own <a href="https://help.shopify.com/en/manual/domains/add-a-domain/connecting-domains/connect-domain-manual" target="_blank" rel="noopener noreferrer">guide to connecting a third-party domain on the Shopify Help Center</a>, store owners point their domain at the address 23.227.38.65, or at a regional variation of it. Their www address points at shops.myshopify.com.</p>
            <p>Of the 99,123 addresses, 92,289 answered a DNS lookup on 30 November 2026. 2,072 of them (2.2%) pointed at Shopify, and 194 (0.2%) at the addresses Squarespace publishes for connected domains. We rechecked 20 of the Shopify ones at random: all 20 still pointed into Shopify's 23.227.38 range, which ARIN, the internet registry for North America, lists as registered to Shopify. Only 2 of the 2,072 gave our crawler a normal home page.</p>
            <p>Our 2.2% is lower than the HTTP Archive's 5.4% because the two samples are different. Ours is a random draw from a web archive and includes many sites with few visitors. The HTTP Archive includes only sites with enough Chrome visits in the month. That 2.2% figure is a floor. A store behind another service, such as a separate firewall in front of Shopify, points its DNS somewhere else and is not counted. Our DNS check in November 2026 therefore misses those stores.</p>

            <h2 id="why-the-numbers-disagree">Why Shopify store counts disagree</h2>
            <p>A store count is an estimate built on one method. Search for the number of Shopify stores in 2026 and you will find figures that differ by millions, because they count different things:</p>
            <ul>
                <li>Some count every website where Shopify code was found, which can include closed stores and pages that only embed a Shopify buy button.</li>
                <li>Some count only stores on their own domain. <a href="https://technologychecker.io/technology/shopify" target="_blank" rel="noopener noreferrer">TechnologyChecker's Shopify usage page</a>, for example, counts 2,246,824 live sites on their own custom domain, leaving out stores that still use a myshopify.com address.</li>
                <li>The HTTP Archive counts only sites with enough real Chrome traffic, which leaves out new and quiet stores.</li>
            </ul>
            <p>Every store count is an estimate, so check which method it used before you quote it. For a decision about your own store, the share and the trend matter more than the total. According to the <a href="https://httparchive.org/reports/techreport/tech?tech=Shopify&geo=ALL&rank=ALL" target="_blank" rel="noopener noreferrer">HTTP Archive technology report for Shopify</a>, the platform's share rose in every market we checked, from 3.6% to 5.4% worldwide, and its sites passed Core Web Vitals more often than most platforms. That does not make it the right choice for every shop, so compare the monthly cost and the features you need before you pick a platform. A shop that takes its orders in chat may only need a <Link to="/blogs/free-online-store-whatsapp-orders">free online store with WhatsApp orders</Link>, and our guide to <Link to="/blogs/shopify-development-india">Shopify development in India</Link> covers hiring someone to build a Shopify one.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="how-many-shopify-stores">How many Shopify stores are there in 2026?</h3>
            <p>There is no single count. The HTTP Archive found Shopify on 458,536 of the 8.47 million websites it tested on phones in October 2026. TechnologyChecker, which is a technology tracker, counts 2,246,824 live stores on their own domain, leaving out stores on a myshopify.com address. The two count different things, so quote the method with the number. Our own DNS check of a random sample found 2.2% of addresses pointing at Shopify in November 2026.</p>
            <h3 id="what-percentage-use-shopify">What percentage of websites use Shopify?</h3>
            <p>In October 2026, 5.4% of the websites the HTTP Archive tested on phones ran Shopify, up from 3.6% in January 2024. The share is higher in the US, the UK and Australia: 9.6%, 10.0% and 14.2%. It is lower in the UAE, at 5.2%, and in the Netherlands, at 5.9%. The share has grown in every one of the seven markets we checked since 2024.</p>
            <h3 id="shopify-more-popular-than-woocommerce">Is Shopify more popular than WooCommerce?</h3>
            <p>It depends on the market. Worldwide, WooCommerce still ran more of the tested sites in October 2026: 533,362 against 458,536. In the US, Shopify ran more than twice as many: 120,848 against 52,184, according to the HTTP Archive. The gap worldwide has closed fast. In January 2024 WooCommerce ran 1.9 times as many sites as Shopify, and 1.2 times as many in October 2026.</p>
            <h3 id="which-country-uses-shopify-most">Which country uses Shopify the most?</h3>
            <p>Of the seven markets we checked, Australia had the highest share in October 2026. Shopify ran 14.2% of the Australian sites the HTTP Archive tested, ahead of the UK at 10.0% and the US at 9.6%. India came next at 6.2%, then the Netherlands at 5.9% and the UAE at 5.2%. We did not check every country.</p>
            <h3 id="shopify-vs-wix-speed">Shopify vs Wix: which passes Core Web Vitals more often?</h3>
            <p>Wix did, by a small margin. In October 2026, 80.9% of Wix sites and 76.5% of Shopify sites passed all three Core Web Vitals on phones, compared to 53.0% of all websites in the HTTP Archive data. Webflow came third at 72.1% and Squarespace fourth at 71.0%. A pass rate describes a platform's typical site, though, not yours.</p>

            <h2 id="our-method">Our methodology</h2>
            <p>Our analysis uses two sources: the HTTP Archive for the market figures, and our own DNS check for a random sample. We measured every share the same way: a platform's count divided by all sites tested in the same market and month. The figures cover January 2024 to October 2026, in seven markets and nine platforms.</p>
            <ul>
                <li>HTTP Archive technology report, read on 28 and 30 November 2026 through its public API (adoption and Core Web Vitals, all ranks) for Shopify, WooCommerce, Wix, Squarespace, BigCommerce, Magento, PrestaShop, Webflow and WordPress, and for all sites, in seven markets, monthly from January 2024 to October 2026, the latest month published.</li>
                <li>Shares are a platform's phone count divided by all sites tested on phones in the same market and month.</li>
                <li>Our DNS check resolved every host in the homepages sample (one homepage per site, from the December 2025 Common Crawl) on 30 November 2026. It counted the hosts whose address fell in Shopify's 23.227.38.0/24 range. 107 lookups (0.1%) failed on our side and are left out, and 6,727 addresses no longer existed or had broken DNS.</li>
            </ul>

            <h2 id="limitations">Limitations of this data</h2>
            <p>Although the HTTP Archive covers 8.47 million websites, it includes only sites with enough Chrome visits in the month. New and quiet stores are missing. Despite its size, it is a count of sites with traffic, not of every store ever opened in 2026. Our own DNS check has the opposite caveat. It is a random sample of 99,123 addresses from Common Crawl, so it includes many sites with few visitors. A Shopify store behind another service is not counted, so our 2.2% is a floor.</p>

            <h2 id="the-data">The data</h2>
            <p>The figures behind every chart and table are in <a href="/assets/data/platform-adoption-2026.csv">our CSV of platform adoption and Core Web Vitals by market</a>, from January 2024 to October 2026. If you are planning a store, our <Link to="/services/ecommerce-solutions">ecommerce service</Link> builds on Shopify and on other platforms, and the <Link to="/blogs/shopify-ai-search">guide to Shopify and AI search</Link> covers what store owners can do about ChatGPT shopping.</p>
        </>
    );
}
`;export{e as default};