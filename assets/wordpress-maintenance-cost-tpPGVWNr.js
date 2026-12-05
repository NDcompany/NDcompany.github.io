var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>WordPress maintenance from a US designer or agency that publishes a price costs about $99 a month for the cheapest plan. Half of these plans start between $59 and $150 a month. We read US maintenance and care plan pages on 30 November 2026. 213 sites listed a clear monthly price for a plan that names WordPress. The cheapest plan is only the start, though. A care plan is another name for the same service. Compared to plans that do not name WordPress, these plans list more of the work that keeps a site safe, such as plugin updates and security checks.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>Of 316 US sites in our 2026 sample with a published monthly maintenance price, 213 (67%) named WordPress on the page or in the plan.</li>
                    <li>The cheapest WordPress plan on each site had a median of $99 a month in our sample, and half started between $59 and $150. 128 of the 213 sites (60%) started under $100.</li>
                    <li>Sites with several WordPress plans charged a median of $275 a month for the most expensive one.</li>
                    <li>$99 was the most common WordPress plan price in our sample, followed by $199, $149 and $299.</li>
                    <li>Near the price, 75% of WordPress plans mention backups, 62% security checks and 54% plugin updates. Plans that do not name WordPress mention plugin updates only 17% of the time in our sample.</li>
                </ul>
            </Callout>

            <p>This post narrows our wider study of <Link to="/blogs/website-maintenance-cost">what 316 US website maintenance plans charge</Link> to the plans built for WordPress. Why do WordPress sites need this work at all? Our <Link to="/blogs/wordpress-version-statistics">WordPress version statistics</Link> show how many sites fall behind on updates.</p>

            <h2 id="our-methodology">Our methodology</h2>
            <p>Common Crawl is an open archive of the web. We searched its twelve crawls from December 2025 to November 2026 for pages about maintenance and care plans. Then we read those pages with our own crawler on 30 November 2026. We kept a site only when its page showed a US address or phone number and no other currency. We kept a dollar amount only when it was a clear monthly plan price. That left 316 US sites and 614 different monthly prices, counting a price once per site when it appeared on more than one of its pages. In two random hand checks of 100 prices, 97 and 99 were genuine plan prices.</p>
            <p>Our analysis counted a site's plans as WordPress plans when the priced page named WordPress in its address, title or main heading. A mention in the plan text around the price also counted. 213 sites matched: 126 named WordPress on the page itself and 87 only in the plan text. For what each plan includes, we read the text near its prices and looked for backups, updates, security checks and the like.</p>
            <h3 id="hand-checks">How we checked our own counts</h3>
            <p>We checked 20 random sites for each new figure on 30 November 2026. 19 of 20 sites counted as WordPress plans were plans for WordPress, and one maintained several platforms alike. Plugin updates matched on 19 of 20; one match was an article sentence, not a plan. We found 20 other plans less tidy. 11 never named WordPress, and 2 were WordPress plans that named it away from the price. The other 7 named it elsewhere, such as in a menu or a list of platforms. You can <a href="/assets/data/wordpress-maintenance-plans-us-2026.csv">download the totals behind this post</a> as a CSV file, with no site named.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read only public plan pages, up to three per site. ShoutingToad ran with its default settings, so it obeyed each site's robots.txt and named itself in its user agent. Sites are numbered, not named, in our data.</p>

            <h2 id="limitations">Limitations of this data</h2>
            <p>These are asking prices that US designers and agencies chose to publish in late 2026. That is a real caveat. Only 16% of the US sites in our crawl with a maintenance page showed a clear monthly price. The many firms that quote after a call are not here. Our WordPress count is also a floor, because a few WordPress plans name the platform only away from the price. Finally, a plan can include more than its page says near the price. The shares of what plans include are what they state, which may be less than everything they do.</p>
            <p>With 213 WordPress sites, each share is an estimate with a margin of error. As 95% confidence intervals, worked out with the Wilson score method from the counts in our CSV: the 213 are 67% of the 316 US sites (62% to 72%), 60% start under $100 a month (53% to 66%) and 64% offer two or more plans (57% to 70%), against 35% of other plans (26% to 45%). Backups appear in 75% of WordPress plans (68% to 80%), security checks in 62% (55% to 68%) and plugin updates in 54% (47% to 61%). The medians, such as $99, get no interval here, because the CSV holds each median but not each site's price.</p>

            <h2 id="how-much">How much does WordPress maintenance cost per month?</h2>
            <p>WordPress maintenance costs $99 a month at the middle US site that publishes its prices, counting each site's cheapest plan. The spread in our 2026 sample is wide but tighter at the top than for other plans. The lowest tenth of WordPress sites started at about $40 a month, and the highest tenth at $295 or more. 42 sites started under $50, and 7 started at $500 or more.</p>
            <Chart
                type="bar"
                title="Cheapest WordPress maintenance plan on each of 213 US websites"
                data={[
                    ['Under $50', 42],
                    ['$50 to $99', 86],
                    ['$100 to $199', 51],
                    ['$200 to $499', 27],
                    ['$500 or more', 7],
                ]}
                source="N&D Co. study of US website maintenance plan pages, read 30 November 2026"
                note="Number of websites, each counted once at its cheapest monthly WordPress plan."
            />
            <p>Prices cluster on round numbers. Across the WordPress sites, $99 was the most common monthly price at 53 mentions. Next came $199 (23), $149 (16), $299 (15), $100 (14) and $79 (13). As a result, a quote of $99 a month sits in the middle of the market in our sample. A quote of $300 for a single site sits near the top.</p>
            <div className="blog-table" role="region" aria-label="WordPress maintenance plan prices on 213 US websites" tabIndex={0}>
                <table>
                    <caption>Published monthly WordPress maintenance plan prices on 213 US websites, 30 November 2026, US dollars a month.</caption>
                    <thead>
                        <tr><th scope="col">Websites ranked by price</th><th scope="col">Cheapest plan</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Lowest tenth</th><td>$40</td></tr>
                        <tr><th scope="row">Lower quarter</th><td>$59</td></tr>
                        <tr><th scope="row">Middle website (median)</th><td>$99</td></tr>
                        <tr><th scope="row">Upper quarter</th><td>$150</td></tr>
                        <tr><th scope="row">Highest tenth</th><td>$295</td></tr>
                    </tbody>
                </table>
            </div>

            <h2 id="wordpress-vs-other">WordPress plans vs other maintenance plans</h2>
            <p>WordPress plans and other plans start at the same price, but they differ above it. The cheapest plan had a median of $99 for WordPress plans and $100 for the 103 plans that do not name WordPress. In contrast, the upper quarter started at $150 for WordPress plans and about $250 for the others. In our hand check of 20 other plans, 4 came from firms that maintain several platforms and 1 from a firm that works only in Webflow. Most WordPress firms also offer tiers. 136 of the 213 (64%) listed two or more plans, compared to 36 of 103 (35%) for the others.</p>
            <div className="blog-table" role="region" aria-label="WordPress maintenance plans compared with other maintenance plans" tabIndex={0}>
                <table>
                    <caption>US maintenance plans that name WordPress against plans that do not, our sample of 30 November 2026.</caption>
                    <thead>
                        <tr><th scope="col">Measure</th><th scope="col">WordPress plans</th><th scope="col">Other plans</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Websites</th><td>213</td><td>103</td></tr>
                        <tr><th scope="row">Cheapest plan, median</th><td>$99</td><td>$100</td></tr>
                        <tr><th scope="row">Cheapest plan, upper quarter</th><td>$150</td><td>$250</td></tr>
                        <tr><th scope="row">Two or more plans</th><td>136</td><td>36</td></tr>
                        <tr><th scope="row">Dearest plan, median</th><td>$275</td><td>$461</td></tr>
                    </tbody>
                </table>
            </div>
            <p>The last row covers only sites with two or more plans, so the other plans' figure rests on just 36 sites in our sample. Treat it as a hint rather than a firm gap.</p>

            <h2 id="whats-included">What a WordPress maintenance plan includes</h2>
            <p>A WordPress maintenance plan is a monthly service that keeps the site's software current and its data safe. We measured what each plan names near its price. In our 2026 sample, 159 of the 213 WordPress plans (75%) mentioned backups. 131 (62%) named security checks and 115 (54%) plugin updates. Uptime monitoring is a service that checks every few minutes whether the site answers, and it appeared on 93 plans (44%). Fewer than a quarter named theme or core updates. For example, only 25 (12%) promised malware removal. A staging copy is a private copy of the site for testing updates, and 23 (11%) included one.</p>
            <Chart
                type="bar"
                unit="%"
                title="What 213 US WordPress maintenance plans mention near the price"
                data={[
                    ['Backups', 75],
                    ['Security checks', 62],
                    ['Plugin updates', 54],
                    ['Uptime monitoring', 44],
                    ['Speed work', 27],
                    ['Theme updates', 23],
                    ['Core updates', 21],
                    ['Malware removal', 12],
                    ['Staging copy', 11],
                ]}
                source="N&D Co. study of US website maintenance plan pages, read 30 November 2026"
                note="Share of WordPress plan websites whose plan text mentions each item."
            />
            <p>Plans that do not name WordPress list less of the update and security work. Backups appeared on 59% of them in our sample, security checks on 30%, uptime monitoring on 20% and plugin updates on only 17%. Therefore, a generic maintenance plan from a firm that does not work in WordPress may leave out the updates that WordPress needs most. Ask what the plan does about plugins before you compare prices.</p>
            <blockquote cite="https://developer.wordpress.org/advanced-administration/security/hardening/">
                <p>"Improving software security is always an ongoing concern, and to that end you should always keep up to date with the latest version of WordPress."</p>
                <p><cite>WordPress Advanced Administration Handbook</cite>, <a href="https://developer.wordpress.org/advanced-administration/security/hardening/" target="_blank" rel="noopener noreferrer">Hardening WordPress</a>.</p>
            </blockquote>

            <h2 id="why-updates">Why updates are the core of the plan</h2>
            <p>Updates are the part of WordPress maintenance that protects the site. According to the <a href="https://wordpress.org/about/security/" target="_blank" rel="noopener noreferrer">WordPress.org security page</a>, only the latest version of WordPress is officially supported, with fixes backported to older branches as a courtesy. Despite that, our separate crawl of 23,028 WordPress homepages in November 2026 found 34% on an older branch than 7.1. In addition, 20% were missing their own branch's latest security release. According to the official documentation on <a href="https://www.php.net/supported-versions.php" target="_blank" rel="noopener noreferrer">php.net</a>, PHP 8.2 loses security support on 31 December 2026. A 2027 maintenance plan should therefore cover the server's PHP version too.</p>
            <p>Backups are the safety net under every update. A backup is a copy of the site's files and database. According to the WordPress handbook page on <a href="https://developer.wordpress.org/advanced-administration/security/backup/" target="_blank" rel="noopener noreferrer">backups</a>, the best practice is several recent copies stored in different places, not only on the hosting server.</p>
            <blockquote cite="https://developer.wordpress.org/advanced-administration/security/backup/">
                <p>"Backups are good all around."</p>
                <p><cite>WordPress Advanced Administration Handbook</cite>, <a href="https://developer.wordpress.org/advanced-administration/security/backup/" target="_blank" rel="noopener noreferrer">Backups</a>.</p>
            </blockquote>

            <h2 id="before-you-sign">Questions to ask before you sign a plan</h2>
            <p>Two plans at $99 can do very different work. These questions make them comparable:</p>
            <ol>
                <li>Do you update WordPress core, the theme and every plugin, and how often?</li>
                <li>Do you take a backup before each update, and where are the backups stored?</li>
                <li>Do you test updates on a staging copy first, or straight on the live site?</li>
                <li>What happens if the site is hacked: is cleanup included or billed separately?</li>
                <li>Will you move the site to a supported PHP version in 2027, and is that included?</li>
                <li>How much edit time does the plan include each month, if any?</li>
            </ol>
            <p>We are a brand and growth agency based in Kolkata, India, and we do not publish a maintenance price. Every <Link to="/services/website-design-development">website design and development</Link> project we deliver includes seven days of fixes after launch, and maintenance is quoted separately. If you want the background on how secure WordPress sites are in general, our <Link to="/blogs/website-security-study">study of 76,158 homepages</Link> covers it.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="faq-cost">How much does WordPress maintenance cost per month?</h3>
            <p>In our November 2026 sample of 213 US sites, the cheapest WordPress maintenance plan had a median of $99 a month. Half started between $59 and $150, and the most common price was exactly $99.</p>
            <h3 id="faq-includes">What does a WordPress maintenance plan include?</h3>
            <p>Most WordPress plans in our 2026 sample mention backups (75%), security checks (62%) and plugin updates (54%). Fewer name uptime monitoring (44%), and only about one in ten promises malware removal or a staging copy.</p>
            <h3 id="faq-worth-it">Is a WordPress maintenance plan worth it?</h3>
            <p>It depends on whether someone else will do the updates. In our 2026 crawl, 20% of WordPress sites were missing a security release. If nobody updates your site each month, a plan is how that work gets done.</p>
            <h3 id="faq-diy">Can I maintain a WordPress site myself?</h3>
            <p>Yes, if you take backups, update core, the theme and plugins, and check the PHP version in Tools, then Site Health. Our <Link to="/blogs/wordpress-version-statistics">WordPress version statistics</Link> post lists the monthly steps.</p>
            <h3 id="faq-generic">Is a general website maintenance plan enough for WordPress?</h3>
            <p>Check it first. In our sample, plans that do not name WordPress mentioned plugin updates 17% of the time, against 54% for WordPress plans. Ask whether plugins are covered before you sign.</p>
        </>
    );
}
`;export{e as default};