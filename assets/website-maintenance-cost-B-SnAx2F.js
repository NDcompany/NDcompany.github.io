var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>Website maintenance from a US web designer who publishes a price costs about $99 a month. Half of them start between $60 and $175 a month. We read US website maintenance and care plan pages on 30 November 2026. 316 sites listed a clear monthly price for their own plan. The cheapest plan on each site had a median of $99. Only 16% of the 1,994 US sites in our crawl showed a price like that, though. So these figures describe the designers and agencies who put a monthly price on their website.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>We read 316 US web design and agency websites with a published monthly maintenance price. The cheapest plan had a median of $99 a month, and half started between $60 and $175.</li>
                    <li>177 sites (56%) started under $100 a month and 14 (4%) at $500 or more. The most expensive plan on each site had a median of $199.</li>
                    <li>$99 was the most common price in our sample: 60 of the 614 different monthly plan prices we kept.</li>
                    <li>Only 16% of the 1,994 US sites with a maintenance page showed a clear monthly plan price. Most quote after a call.</li>
                    <li>Near the price, 68% of the plans mention backups, 56% software updates and 53% security scans. Only 19% state how much edit time you get.</li>
                    <li>Where a plan states edit time, the smallest allowance is usually one hour a month.</li>
                </ul>
            </Callout>

            <p>Still adding up what a website costs overall? Our guide to <Link to="/blogs/small-business-website-cost">what a small business website costs</Link> covers the build, the domain, hosting and card fees. Maintenance is the line that comes after launch, every month.</p>

            <h2 id="how-we-found-the-prices">Our methodology</h2>
            <p><a href="https://commoncrawl.org/" target="_blank" rel="noopener noreferrer">Common Crawl</a> is an open archive of the web that lists every page it visits. We sampled its twelve crawls from December 2025 to November 2026. We read about one index file in six from each crawl. From them we kept the English pages whose address is about website maintenance, care plans or support plans. We dropped car, heating, building and job pages, and kept up to three pages per site. That came to 14,864 pages on 11,626 websites. On 30 November 2026 we read each page as it is today with <Link to="/open-source/shoutingtoad">ShoutingToad</Link>, our own open-source crawler. We got text from 11,287 of them.</p>
            <p>We counted a site as American when its page showed a US address with a ZIP code or a US phone number. It also had to name no other currency. We kept a dollar amount only when it was a monthly price, such as $99/month, with plan words next to it. Those include a plan name, care, maintenance, support, updates or backups. We dropped hourly rates, add-ons, setup fees, hosting on its own, crossed-out prices and market ranges quoted in articles. We tested the filter by hand on seven random samples of 100 prices, fixing each kind of mistake we found. The last two samples had 97 and 99 genuine own-plan prices in 100. Our analysis kept 614 different monthly prices on 316 websites, counting a price once per site when it appeared on more than one of its pages.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read only public pages, up to three per site, and each page once. ShoutingToad ran with its default settings, so it obeyed each site's robots.txt and named itself in its user agent. Sites are numbered, not named, in our data.</p>
            <h3 id="limitations">Limitations of this data</h3>
            <p>Two caveats matter. These are asking prices that 316 designers and agencies chose to publish in late 2026. The 84% of US sites in our crawl that quote after a call are not in the price figures. In addition, a plan can include hosting, edits or SEO work. So two plans at $99 are not always the same thing. We counted plan contents only in the text near each price, which means the shares below are a floor. A plan may include more than its page lists next to the price.</p>
            <p>Each figure comes from our sample of 316 sites. Its 95% confidence interval is in brackets, worked out from the rows in our CSV with the Wilson score method for shares and from the ordered prices for medians. The cheapest plan has a median of $99 ($99 to $99.99), and the dearest a median of $199 ($179 to $250). 56% of sites start under $100 (50% to 61%). Backups appear in 68% of plans (63% to 73%), software updates in 56% (51% to 62%), security scans in 53% (47% to 58%) and a stated amount of edit time in 19% (15% to 24%).</p>

            <h2 id="how-much">How much does website maintenance cost in the US?</h2>
            <p>Website maintenance costs $99 a month at the middle US website that publishes its prices, counting each site's cheapest plan. That is the first price a small business sees. The spread in our 2026 sample is wide. The lowest tenth of sites started at $45 or less, and the highest tenth at $300 or more. Six sites started at $1,000 or more, for plans that read like a part-time web team.</p>
            <Chart
                type="bar"
                title="Cheapest monthly maintenance plan on each of 316 US websites"
                data={[
                    ['Under $50', 53],
                    ['$50 to under $100', 124],
                    ['$100 to under $200', 77],
                    ['$200 to under $500', 48],
                    ['$500 to under $1,000', 8],
                    ['$1,000 or more', 6],
                ]}
                source="N&D Co. study of US website maintenance plan pages, read 30 November 2026"
                note="Number of websites. Each website is counted once, at its cheapest monthly plan."
            />
            <p>Most sites with more than one plan list two or three. So we also took the most expensive plan on each of the 316 sites. Its median was $199 a month. The table below shows the same data in quarters. It shows why a $60 plan and a $350 plan are both normal in this market.</p>
            <div className="blog-table" role="region" aria-label="Website maintenance plan prices on 316 US websites" tabIndex={0}>
                <table>
                    <caption>Published monthly website maintenance plan prices on 316 US websites, 30 November 2026, US dollars a month.</caption>
                    <thead>
                        <tr><th scope="col">Websites ranked by price</th><th scope="col">Cheapest plan</th><th scope="col">Most expensive plan</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Lower quarter (25th percentile)</th><td>$60</td><td>$99</td></tr>
                        <tr><th scope="row">Middle website (median)</th><td>$99</td><td>$199</td></tr>
                        <tr><th scope="row">Upper quarter (75th percentile)</th><td>$175</td><td>$350</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Prices in our sample cluster on a few round numbers. $99 is the most common monthly price, at 60 of the 614 we kept. Next come $199 (29), $100 (22) and $250 (19). Almost half of all the prices (300) end in 9 before the cents, such as $49 or $149.99. A $99 plan is therefore the price most buyers meet first. Know what one usually covers before you compare it with anything else.</p>

            <h2 id="no-price">Why most web designers do not publish a maintenance price</h2>
            <p>A published monthly price is the exception. We found 1,994 US websites with a page about website maintenance or care plans. 744 of them (37%) showed a dollar amount somewhere on that page. Many of those amounts were for something else, such as a new website, hosting or an hourly rate. Only 313 sites (16%) showed a clear price for a monthly maintenance plan of their own.</p>
            <p>A missing price is not a warning sign. Maintenance depends on the site. A five-page brochure site on WordPress, for example, needs far less work than a store with 40 plugins. Many designers want to see the site, the platform and the hosting before they quote. If you ask for a quote, send four things. Give the site's address and the platform. Say roughly how many changes you make a month and who hosts it now. With those answers a designer can give you a price to compare with the published ones.</p>

            <h2 id="whats-included">What a website maintenance plan includes</h2>
            <p>A website maintenance plan is a monthly service that keeps a site updated, backed up and working. It often adds some time for changes. The price means little until you know what it covers. So we read the text around every price we kept. We counted a site when its plan text named an item. We checked eight random matches per item by hand, 56 in all, and 54 were real plan features.</p>
            <div className="blog-table" role="region" aria-label="What US website maintenance plans say they include" tabIndex={0}>
                <table>
                    <caption>What 316 US websites with a published monthly maintenance price list near their plan prices, 30 November 2026.</caption>
                    <thead>
                        <tr><th scope="col">The plan text mentions</th><th scope="col">Websites</th><th scope="col">Share of 316</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Backups</th><td>216</td><td>68%</td></tr>
                        <tr><th scope="row">Software updates (core, plugins, themes)</th><td>178</td><td>56%</td></tr>
                        <tr><th scope="row">Security scans or malware monitoring</th><td>167</td><td>53%</td></tr>
                        <tr><th scope="row">Uptime monitoring</th><td>125</td><td>40%</td></tr>
                        <tr><th scope="row">A stated amount of edit time</th><td>60</td><td>19%</td></tr>
                        <tr><th scope="row">Month to month, or no contract</th><td>50</td><td>16%</td></tr>
                        <tr><th scope="row">Unlimited edits or tasks</th><td>17</td><td>5%</td></tr>
                    </tbody>
                </table>
            </div>
            <h3 id="edit-time">Edit time</h3>
            <p>Edit time is the part of a plan that pays for someone's hours on your changes. Examples are a new photo, a price update or a fixed form. Only 60 of the 316 sites (19%) stated an amount near the price. On each we took the smallest allowance, which is usually what the cheapest plan offers. One hour a month was the most common (21 sites), then two hours (16) and half an hour (10). In practice that is two or three small changes. So ask how unused time is handled and what an extra hour costs.</p>
            <p>Unlimited edits appear on only 5% of the sites in our sample, 17 of 316. Read that with care, however. A designer who promises unlimited changes for a fixed monthly fee has to keep each change small. As a result, the promise usually means small tasks, one at a time. It rarely covers a new page or a redesign, which is its main drawback.</p>

            <h2 id="why-updates">Why updates and backups matter</h2>
            <p>Updates are the part of maintenance that protects the site. According to the <a href="https://wordpress.org/documentation/article/updating-wordpress/" target="_blank" rel="noopener noreferrer">official WordPress documentation on updating</a>, sites should run the latest version. Since version 3.7, minor and security releases can install in the background. The documentation is direct about it:</p>
            <blockquote cite="https://wordpress.org/documentation/article/updating-wordpress/">
                <p>"You should always update WordPress to the latest version."</p>
                <p><cite>WordPress documentation</cite>, <a href="https://wordpress.org/documentation/article/updating-wordpress/" target="_blank" rel="noopener noreferrer">Updating WordPress</a>.</p>
            </blockquote>
            <p>Many sites still lag behind. In a separate crawl of 76,158 homepages that we ran on 28 and 29 November 2026, 29,005 (38%) used WordPress. 23,028 of those showed their version. 7,855 of them (34%) ran a branch older than the current 7.1. 4,510 (20%) were missing the latest security release for their own branch. Our <Link to="/blogs/website-security-study">study of what 76,158 homepages show about website security</Link> has the full figures from that crawl. A basic plan is meant for sites like these, because updates on a schedule close that gap.</p>
            <p>Backups are the other half. According to the <a href="https://developer.wordpress.org/advanced-administration/security/backup/" target="_blank" rel="noopener noreferrer">WordPress Advanced Administration Handbook on backups</a>, you should back up the database regularly and always before an upgrade. It also says to learn how to back up and restore your own files. A copy from your host takes time to request. Best practice is to check now and then that automatic backups really work. CISA, the US Cybersecurity and Infrastructure Security Agency, gives the same advice for any software:</p>
            <blockquote cite="https://www.cisa.gov/secure-our-world/update-software">
                <p>"When notified about software updates, especially critical updates, we should be sure to install them as soon as possible."</p>
                <p><cite>CISA, Secure Our World</cite>, <a href="https://www.cisa.gov/secure-our-world/update-software" target="_blank" rel="noopener noreferrer">Update Software</a>.</p>
            </blockquote>
            <p>According to <a href="https://www.cisa.gov/secure-our-world/update-software" target="_blank" rel="noopener noreferrer">CISA's guidance on updating software</a>, automatic updates are worth turning on wherever they exist. A maintenance plan adds what automatic updates cannot do. Someone checks the site after each update and restores a backup when an update breaks something. They also update the plugins that need a person. Speed is part of the same work. Our guide to <Link to="/blogs/core-web-vitals-explained">Core Web Vitals</Link> explains the measures Google uses for a site's speed in real visits.</p>

            <h2 id="tiers">One plan vs several tiers</h2>
            <p>Tiered pricing is the main difference between the two groups of sites in our data. 144 of the 316 sites (46%) published a single monthly plan. The other 172 (54%) published two or more, and 66 of them published exactly three. On the sites with tiers, the cheapest plan had a median of $99. The most expensive had a median of $296. The top tier usually cost about three times the bottom one.</p>
            <p>In the plans we checked by hand, the step up usually buys edit time, faster replies or extra checks. Compared to that, the basic plan covers updates and backups. In particular, store plans and plans with SEO tasks sat in the upper tiers. That is a trade-off rather than a rule. Say you make one or two changes a month. A $99 plan with an hour of edits may then cost less than a $299 plan whose extra hours you never use.</p>

            <h2 id="compare-quotes">How to compare website maintenance quotes</h2>
            <p>Six questions turn any two quotes into a fair comparison. Ask each provider the same ones, in writing.</p>
            <ol>
                <li>How often do they update WordPress (or your platform), the theme and the plugins? Do they check the site after each update?</li>
                <li>How often is the site backed up, where are the copies kept, and when was a restore last tested?</li>
                <li>How many hours of changes are included each month, and what does an extra hour cost?</li>
                <li>Is hosting included, and if it is, who owns the hosting account?</li>
                <li>How fast do they reply, and what happens if the site goes down at night or on a weekend?</li>
                <li>Is it month to month, and how do you get your files and logins back if you leave?</li>
            </ol>
            <p>Two quotes that answer all six the same way can be compared on price. If one is half the price of the other, the answers usually show why. Before you hand over access, read our guide to <Link to="/blogs/agency-access-guide">how much access to give a developer or agency</Link>. It lists which logins they need and which you should keep. Agencies that resell maintenance can read our notes on <Link to="/blogs/white-label-wordpress-development">white label WordPress development</Link>.</p>

            <h2 id="what-we-offer">What we offer</h2>
            <p>N&amp;D Co. is a brand and growth agency based in Kolkata, India, and we do not publish a maintenance price. Every <Link to="/services/website-design-development">website design and development</Link> project includes seven days of fixes after delivery. In that week we fix minor corrections and technical issues. Maintenance packages are available after that and quoted in writing for your site. Store owners get the same seven-day window with our <Link to="/services/ecommerce-solutions">ecommerce work</Link>. Weighing an offshore team for upkeep? Our guide to <Link to="/blogs/hire-wordpress-developer-india">hiring a WordPress developer in India</Link> lists what to check first.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-cost">How much does website maintenance cost per month?</h3>
            <p>Website maintenance costs $99 a month at the median among US designers who publish a price, counting each site's cheapest plan. In our 2026 sample of 316 sites, half started between $60 and $175 a month. 56% started under $100, and 14 sites started at $500 or more.</p>
            <h3 id="q-included">What is included in a website maintenance plan?</h3>
            <p>A website maintenance plan usually includes backups, software updates and security scans. In our 2026 sample, 68% of 316 plans named backups near the price. 56% named software updates and 53% security scans. Only 19% stated an amount of edit time, most often one hour a month.</p>
            <h3 id="q-wordpress">How much does WordPress maintenance cost?</h3>
            <p>WordPress maintenance costs about $99 a month at the median. In our 2026 sample, 213 of the 316 US sites named WordPress on the priced page or in the plan text. Their cheapest plans had a median of $99, with half between $59 and $150.</p>
            <h3 id="q-diy">Can I maintain my own website instead of paying for a plan?</h3>
            <p>You can maintain a small site yourself. Update it, back it up and check it every week or two. The WordPress documentation says to always run the latest version. A plan is mostly paying someone to do that on schedule and fix what an update breaks.</p>
            <h3 id="q-no-price">Why do most web designers not publish maintenance prices?</h3>
            <p>Maintenance depends on the site's platform, plugins, hosting and how often it changes. So many designers quote after seeing it. In our crawl on 30 November 2026, only 16% of 1,994 US sites with a maintenance page showed a clear monthly plan price.</p>

            <h2 id="the-data">The data</h2>
            <p>The rows for all 316 websites are in <a href="/assets/data/website-maintenance-prices-us-2026.csv" download>a CSV file (website-maintenance-prices-us-2026.csv)</a>. Each row shows a website's cheapest and most expensive monthly plan, how many prices we kept and every price. It also shows whether its plan text mentions backups, software updates, security scans, uptime monitoring, edit time, unlimited edits and month-to-month terms. The smallest edit allowance in hours is there too. Websites are numbered, not named. If you use the figures, please link to this page as the source.</p>
        </>
    );
}
`;export{e as default};