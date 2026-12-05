var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>A Shopify store in the US costs at least $39 a month on the Basic plan, or $29 a month if you pay for a year, before card fees and apps. Card payments through Shopify Payments add 2.9% plus 30 cents per online sale on Basic. Apps are the part nobody can quote you, so we measured them: on 28 to 30 November 2026 we read 25,572 of the 25,687 app pages in Shopify's App Store. The middle app with a paid monthly plan starts at $9.99 a month, a quarter start at $5.99 or less and a quarter at $20 or more. With a few paid apps at typical entry prices, a small store's bill comes to roughly $60 to $140 a month before card fees, as the examples further down show.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>Shopify's US plans cost $39 (Basic), $105 (Grow) and $399 (Advanced) a month, or $29, $89 and $359 a month on yearly billing. Plus starts at $2,300 a month.</li>
                    <li>Online card payments through Shopify Payments cost 2.9% + 30 cents on Basic, falling to 2.5% + 30 cents on Advanced. With another payment provider Shopify adds its own fee of 2% on Basic, 1% on Grow and 0.6% on Advanced, on top of what that provider charges.</li>
                    <li>We read 25,572 of the 25,687 app pages in the Shopify App Store. In that sample, 59% of the apps offer a free plan and 54% a free trial, most often 7 or 14 days.</li>
                    <li>Among the 18,362 apps with a paid monthly plan, the cheapest plan has a median of $9.99 a month. Half start between $5.99 and $20, and 3.5% start above $100.</li>
                    <li>The top plan of the same apps has a median of $29 a month, so an app's charge can rise as the store grows.</li>
                    <li>A paid theme is a one-time purchase of $100 to $500, with a median of $300 across the 338 paid themes in Shopify's Theme Store. 24 themes are free.</li>
                </ul>
            </Callout>

            <p>If you are still choosing a platform or a budget for the whole website, our guide to <Link to="/blogs/small-business-website-cost">what a small business website costs</Link> is the place for the build. If the monthly bill is the worry, our guide to <Link to="/blogs/free-online-store-whatsapp-orders">a free online store that takes orders on WhatsApp</Link> shows a setup that costs nothing a month. This post is about the bill that arrives every month once a Shopify store is live in the United States.</p>

            <h2 id="shopify-plans">Shopify's plans and what each costs</h2>
            <p>Shopify is a hosted platform for online stores. In the US it sells four store plans, plus an Agentic plan at $0 a month for selling only in AI channels, where you pay when you make a sale. Every figure below comes from <a href="https://www.shopify.com/pricing" target="_blank" rel="noopener noreferrer">Shopify's official pricing page</a> as a US visitor saw it on 29 November 2026. Shopify shows each country its own prices, and from our office in India the same address shows rupees, so we read the US version from the <a href="https://web.archive.org/web/20261129113458/https://www.shopify.com/pricing" target="_blank" rel="noopener noreferrer">Internet Archive's copy of Shopify's US pricing page</a> saved that day.</p>
            <div className="blog-table" role="region" aria-label="Shopify plan prices and fees in the US" tabIndex={0}>
                <table>
                    <caption>Shopify plans in the US, 29 November 2026, US dollars</caption>
                    <thead>
                        <tr><th scope="col">Plan</th><th scope="col">Paid monthly</th><th scope="col">Paid yearly (per month)</th><th scope="col">Online card rate with Shopify Payments</th><th scope="col">Fee with another payment provider</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Basic</th><td>$39</td><td>$29</td><td>2.9% + 30c</td><td>2%</td></tr>
                        <tr><th scope="row">Grow</th><td>$105</td><td>$89</td><td>2.7% + 30c</td><td>1%</td></tr>
                        <tr><th scope="row">Advanced</th><td>$399</td><td>$359</td><td>2.5% + 30c</td><td>0.6%</td></tr>
                        <tr><th scope="row">Plus</th><td>from $2,300</td><td>not listed</td><td>2.25% + 30c</td><td>0.2%</td></tr>
                        <tr><th scope="row">Agentic (AI channels only)</th><td>$0</td><td>not listed</td><td>from 2.9% + 30c</td><td>not listed</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Yearly billing is the cheaper option: paying for a year saves $120 on Basic, $192 on Grow and $480 on Advanced. Shopify's page also offered new stores a 3-day free trial and then $1 a month for the first three months, so the full price starts in month four.</p>
            <h3 id="basic-vs-grow">Basic vs Grow</h3>
            <p>The main difference between Basic and Grow is people and fees. Grow allows five staff accounts and a lower card rate, 2.7% compared to 2.9% on Basic. Basic is for one person. Advanced adds 15 staff accounts, live third-party shipping rates and lower rates again. Therefore, for a shop run by its owner, Basic is the plan to start on until either the card fees or the staff limit start to matter.</p>
            <p>Two add-ons have monthly prices of their own. POS Pro is an add-on for shops that also sell at a counter, and it costs $89 a month per location. And orders synced from marketplaces are free up to 50 a month, then 1% of each order up to $99 a month.</p>

            <h2 id="payment-fees">Payment fees: Shopify Payments or another provider</h2>
            <p>Payment fees are the part of the bill that grows with your sales, and at modest sales they already cost more than the plan. With Shopify Payments you pay the card rate in the table and nothing else to Shopify. If you use another provider instead, that provider charges its own fees and Shopify adds a third-party transaction fee on every order. According to Shopify's <a href="https://help.shopify.com/en/manual/payments/third-party-providers" target="_blank" rel="noopener noreferrer">help page on third-party payment providers</a>, this fee applies even when Shopify Payments is turned on. PayPal orders are the exception: when Shopify Payments is active they are exempt, with a few exceptions of their own. The pricing page puts the rule this way:</p>
            <blockquote cite="https://web.archive.org/web/20261129113458/https://www.shopify.com/pricing">
                <p>"There are no setup fees on any of our plans. Third-party transaction fees may apply when you use a third-party payment provider (instead of Shopify Payments). The rate depends on your plan."</p>
                <p><cite>Shopify, <a href="https://web.archive.org/web/20261129113458/https://www.shopify.com/pricing" target="_blank" rel="noopener noreferrer">Pricing page, US version saved 29 November 2026</a></cite></p>
            </blockquote>
            <p>Here is what that means on $5,000 of online sales in a month, as 100 orders of $50, all paid by card:</p>
            <div className="blog-table" role="region" aria-label="Example payment fees on 5,000 dollars of sales" tabIndex={0}>
                <table>
                    <caption>Example: card fees on $5,000 of online sales (100 orders of $50), from Shopify's US rates</caption>
                    <thead>
                        <tr><th scope="col">Plan</th><th scope="col">Shopify Payments</th><th scope="col">Another provider: Shopify's fee only</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Basic</th><td>$175 (2.9% of $5,000 is $145, plus 100 x 30c)</td><td>$100, plus the provider's own fees</td></tr>
                        <tr><th scope="row">Grow</th><td>$165</td><td>$50, plus the provider's own fees</td></tr>
                        <tr><th scope="row">Advanced</th><td>$155</td><td>$30, plus the provider's own fees</td></tr>
                    </tbody>
                </table>
            </div>
            <p>For example, on Basic a store that sells $5,000 a month pays more in card fees than for the plan. Moving from Basic to Grow saves $10 a month in card fees at that level of sales, not enough to cover the $66 difference in plan price. Grow's lower rate saves 0.2% of card sales, so it covers the higher plan price only above about $33,000 of card sales a month. Below that, pick a plan for its features. Premium cards (3.5% + 30c on Basic) and international cards (1% more) cost more than the standard rate in our example.</p>

            <h2 id="apps">What Shopify apps cost: 25,572 app pages read</h2>
            <p>A Shopify app is an add-on that brings the features a plan leaves out, such as reviews, subscriptions, upsells, wholesale pricing, translation and shipping rules. App subscriptions appear on the same Shopify bill as the plan, as <a href="https://www.shopify.com/domains" target="_blank" rel="noopener noreferrer">Shopify's domains page</a> notes. As a result, they are part of the monthly cost even when each one is small. Most cost guides give a range for apps without saying where it came from, so we read the price section of every app page listed in the <a href="https://apps.shopify.com/" target="_blank" rel="noopener noreferrer">Shopify App Store</a>.</p>
            <p>Of the 25,687 apps in the App Store's sitemap, we could read 25,572 (99.6%). The other 115 answered with Shopify's rate limit on both of our passes. For the 18,362 apps with at least one paid monthly plan, we took the cheapest paid plan, which is the price you see first.</p>
            <Chart
                type="bar"
                title="Cheapest paid monthly plan of 18,362 Shopify apps"
                data={[
                    ['Under $5', 3653],
                    ['$5 to under $10', 5803],
                    ['$10 to under $20', 4160],
                    ['$20 to under $50', 3193],
                    ['$50 to under $100', 869],
                    ['$100 to under $300', 498],
                    ['$300 or more', 186],
                ]}
                source="N&D Co. study of the Shopify App Store, app pages read 28 to 30 November 2026"
                note="Number of apps. Each app is counted once, at its cheapest paid monthly plan, in US dollars."
            />
            <p>The median is the middle app, and it starts at $9.99 a month. A quarter start at $5.99 or less and a quarter at $20 or more. Only 8% start above $50 and 3.5% above $100. Prices ending in .99 are the most common: 43% of cheapest plans end that way.</p>
            <p>Most paid apps have more than one plan, priced by orders, products or features, and the top plan of the same apps has a median of $29 a month. A quarter of them reach $89.99 a month or more. In particular, if an app charges by order volume, its price will follow your sales.</p>

            <h3 id="free-plans-and-trials">Free plans and free trials</h3>
            <p>In our 2026 sample, 59% of the apps have a free plan, either a plan card that reads Free or no paid plan at all. Another 9% are free to install and charge inside the app or by use. 31% have only paid plans.</p>
            <p>In the same sample, 54% state a free trial. The most common lengths are 7 days (5,849 apps) and 14 days (4,662 apps), then 3 days (1,048) and 30 days (1,021). A trial ends on its own and the app starts billing, so note the end date when you install one.</p>

            <h3 id="apps-by-category">What apps cost by category</h3>
            <p>Each app is part of one or more of the seven groups the Shopify App Store sorts apps into. Prices are close across groups. In contrast, store management and product sourcing apps start a little higher than design and marketing apps.</p>
            <div className="blog-table" role="region" aria-label="Shopify app prices by App Store category" tabIndex={0}>
                <table>
                    <caption>Shopify apps by App Store category, 28 to 30 November 2026, US dollars a month</caption>
                    <thead>
                        <tr><th scope="col">Category</th><th scope="col">Apps read</th><th scope="col">With a free plan</th><th scope="col">Cheapest paid plan, median</th><th scope="col">Cheapest paid plan, middle half</th><th scope="col">Top plan, median</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Store design</th><td>6,933</td><td>63%</td><td>$9.99</td><td>$4.99 to $19</td><td>$21.99</td></tr>
                        <tr><th scope="row">Marketing and conversion</th><td>6,463</td><td>61%</td><td>$9.99</td><td>$5.99 to $19.99</td><td>$25</td></tr>
                        <tr><th scope="row">Store management</th><td>5,592</td><td>58%</td><td>$14</td><td>$7.12 to $29</td><td>$39</td></tr>
                        <tr><th scope="row">Orders and shipping</th><td>5,207</td><td>54%</td><td>$10</td><td>$6.99 to $19.99</td><td>$29</td></tr>
                        <tr><th scope="row">Selling products</th><td>1,918</td><td>59%</td><td>$9.99</td><td>$6 to $19.95</td><td>$24.99</td></tr>
                        <tr><th scope="row">Sales channels</th><td>1,385</td><td>58%</td><td>$9.99</td><td>$6.99 to $25</td><td>$36.89</td></tr>
                        <tr><th scope="row">Finding products</th><td>420</td><td>57%</td><td>$19</td><td>$9.99 to $29.99</td><td>$39.99</td></tr>
                    </tbody>
                </table>
            </div>

            <h3 id="usage-based">Usage-based and yearly pricing</h3>
            <p>Most app plans are monthly. In our sample, only 2% of the apps have a yearly plan and 1% a one-time charge. About 2.5% show an estimated monthly cost instead of a fixed price. Usage-based pricing is a type of plan where you pay by use, such as per order, per message or per product synced. For those, ask for an estimate at your own volume before you install.</p>

            <h2 id="themes">What a Shopify theme costs</h2>
            <p>A theme is the design layer that sets how the store looks, and it is not a monthly cost. According to each paid theme page in the <a href="https://themes.shopify.com/themes" target="_blank" rel="noopener noreferrer">Shopify Theme Store</a>, you pay once and only when you publish it:</p>
            <blockquote cite="https://themes.shopify.com/themes">
                <p>"One-time payment, lifetime license for your store. No expiration."</p>
                <p><cite>Shopify Theme Store, <a href="https://themes.shopify.com/themes" target="_blank" rel="noopener noreferrer">paid theme pages, read 30 November 2026</a></cite></p>
            </blockquote>
            <p>On 30 November 2026 we read the page of every theme in the Shopify Theme Store's sitemap: 362 themes, each with its price in US dollars. 24 are free (6.6%) and 338 are paid.</p>
            <p>Paid themes cost between $100 and $500. The middle paid theme costs $300, a quarter cost $200 or less and a quarter $360 or more. The most common prices were $320 (57 themes), $100 (41) and $380 (34). Spread over a year, a $300 theme adds $25 a month to the first year's bill and nothing after that.</p>
            <p>A free theme is a sound start for a small store. In practice, in the stores we build, the photos, the product pages and the <Link to="/blogs/core-web-vitals-explained">page speed</Link> matter more than whether the theme was paid for. If a theme needs heavy changes before it fits your products, that work costs more than the theme.</p>

            <h2 id="other-costs">Domain, email and other costs</h2>
            <p>A domain is the address of your store. Every store gets a free myshopify.com address, and most owners add their own domain. Shopify sells domains and bills the renewal on the same Shopify bill as the plan and apps, according to <a href="https://www.shopify.com/domains" target="_blank" rel="noopener noreferrer">Shopify's domains page</a>. The same page says Shopify gives free email forwarding for your domain; a real mailbox needs a separate service such as Google Workspace or Microsoft 365, paid separately.</p>
            <p>The other costs are the ones that depend on the business rather than Shopify: shipping labels, sales tax filing, product photography, ads (worth <Link to="/blogs/check-ads-agency-report">checking against your own orders</Link>) and the time it takes to run the store. They are real, but they would be the same on another platform, so we leave them out of the totals below.</p>

            <h2 id="example-budgets">Three example monthly budgets</h2>
            <p>A monthly budget here is the plan plus apps, before card fees. These are examples built only from the November 2026 figures above, not averages from real stores: no public source says how many apps a typical store uses. Change the number of apps and the plan to match your own store.</p>
            <div className="blog-table" role="region" aria-label="Three example monthly Shopify budgets" tabIndex={0}>
                <table>
                    <caption>Example monthly Shopify costs in the US before card fees, built from the November 2026 figures in this post</caption>
                    <thead>
                        <tr><th scope="col">Example</th><th scope="col">Plan</th><th scope="col">Apps</th><th scope="col">Monthly total</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">A new store, paid yearly, free theme</th><td>Basic $29</td><td>3 apps at the median entry price of $9.99: $29.97</td><td>$58.97</td></tr>
                        <tr><th scope="row">A store with a few busier apps</th><td>Basic $39</td><td>5 apps at the upper-quarter entry price of $20: $100</td><td>$139</td></tr>
                        <tr><th scope="row">A small team</th><td>Grow $105</td><td>6 apps on their median top plan of $29: $174</td><td>$279</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Add card fees on top: at $5,000 of monthly sales through Shopify Payments that is about $175 on Basic, more than the plan and apps of the first example put together.</p>

            <h2 id="keep-costs-down">How to keep the monthly bill down</h2>
            <p>The best practice is to treat the bill as something you review, not something you set once. The list includes six steps that cut it without changing the store:</p>
            <ul>
                <li>Pay for a year once you know the store will stay open. It cuts the plan price by about a quarter on Basic.</li>
                <li>Use Shopify Payments if it is available to your business. Another provider adds Shopify's 2%, 1% or 0.6% fee to its own.</li>
                <li>Check the app list every quarter. An app you stopped using keeps billing until you remove it.</li>
                <li>Start with the free plan where an app has one, and write down when each trial ends.</li>
                <li>Upgrade the plan for the staff accounts or features you need, not for the lower card rate, unless your sales are high enough for the rate to cover the difference.</li>
                <li>Before installing an app that bills by use, ask what it would cost at your current number of orders.</li>
            </ul>

            <h2 id="our-method">Our methodology</h2>
            <p>Our analysis is a crawl of the whole App Store. On 28 to 30 November 2026 we set out to read every app page listed in the App Store's English sitemap, 25,687 addresses, with <Link to="/open-source/shoutingtoad">ShoutingToad</Link>, our open-source crawler, at a few pages a second. From each page we kept the app's categories, the price label of every plan card and any free trial it states. We read the 4,146 pages that answered with a rate limit the first time again, more slowly, on 30 November. In the end 25,572 of the 25,687 apps could be read; 115 still answered with the rate limit.</p>
            <p>The App Store showed prices in rupees to our crawler, so we converted them back to US dollars at the rate each page used. Shopify changed that rate during our crawl, from 92.92 to 93.00 rupees to the dollar. We found which rate each page used from its own prices, and checked the result against the whole-dollar US price each page carries for analytics: they matched on 18,282 of the 18,362 apps with a paid monthly plan.</p>
            <p>Then we tested our analysis by hand. We read 30 random apps again on 30 November 2026, and 27 pages answered. On all 27 (100%), the monthly prices, the free plan and the trial length we measured matched our figures. One of them prices every plan by use and names its first plan Free; we count apps like that as usage-based, not as free.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read only the App Store's public app and theme pages. ShoutingToad ran with its default settings, so it obeyed robots.txt and named itself in its user agent. It read app pages 4 at a time with a 250 millisecond delay. Theme pages, and app pages that met Shopify's rate limit, it read 2 at a time, a second apart. Apps are numbered, not named, in our data.</p>
            <h3 id="limits">Limitations of this data</h3>
            <p>The figures describe the App Store's list prices in November 2026, not what stores actually pay. That is the main caveat, although the App Store does show every plan's list price. Some apps change prices often, some add usage charges on top of the plan, and the App Store does not show how many stores use each plan. We name no single app here.</p>
            <p>Because we read 25,572 of the 25,687 app pages, the App Store figures are close to a full count, so their margins of error are small. As 95% confidence intervals, worked out with the Wilson score method from the counts in our CSV, the free plan share of 58.8% runs from 58.2% to 59.4% and the free trial share of 54.4% from 53.8% to 55.0%. For the medians we used the sorted prices themselves (an order-statistic interval, which assumes nothing about their shape). The median cheapest paid plan of $9.99 has an interval of $9.99 to $9.99, because thousands of apps sit on that exact price, and the median top plan of $29 runs from $29 to $29.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="cost-per-month">How much does Shopify cost per month?</h3>
            <p>Shopify's Basic plan is $39 a month in the US, or $29 a month on yearly billing, according to its pricing page in November 2026. Card fees and apps come on top: online card payments cost 2.9% plus 30 cents per sale on Basic.</p>
            <h3 id="transaction-fees">Does Shopify charge transaction fees?</h3>
            <p>Not with Shopify Payments, where you pay only the card rate. With another payment provider, Shopify adds its own fee of 2% on Basic, 1% on Grow, 0.6% on Advanced and 0.2% on Plus, on top of the provider's charges. PayPal orders are the exception: they are exempt when Shopify Payments is active, with a few exceptions of their own.</p>
            <h3 id="app-cost">How much do Shopify apps cost?</h3>
            <p>In our 2026 sample of 18,362 apps with a paid monthly plan, the cheapest plan has a median of $9.99 a month. A quarter start at $5.99 or less and a quarter at $20 or more, and 59% of all apps have a free plan.</p>
            <h3 id="theme-cost">Is a Shopify theme a monthly cost?</h3>
            <p>No. A paid theme is a one-time purchase. The 338 paid themes in the Shopify Theme Store cost $100 to $500 in November 2026, with a median of $300, and 24 themes are free.</p>
            <h3 id="yearly-billing">Is Shopify cheaper if you pay yearly?</h3>
            <p>Yes. Yearly billing brings Basic from $39 to $29 a month, which saves $120 a year. It saves $192 a year on Grow and $480 on Advanced, so pay yearly once you know the store will stay open. The pricing page is the place to check: it lists the yearly price as a monthly figure, $29 on Basic in November 2026.</p>

            <h2 id="the-data">The data</h2>
            <p>The data is a CSV file: <a href="/assets/data/shopify-app-prices-2026.csv">the app price data as a CSV file</a>. It includes one row per app with its categories, plan prices in US dollars, free plan and trial length. Apps are numbered, not named.</p>

            <h2 id="our-prices">What we charge to build a Shopify store</h2>
            <p>We build Shopify stores for clients in the US and elsewhere. Our <Link to="/services/ecommerce-solutions">e-commerce store service</Link> starts at $239 for a first store with a small catalog, $479 for a larger store with custom page designs, and from $959 for custom builds. Those are one-time project prices; the Shopify plan, paid apps and payment fees are always paid by you, directly to Shopify, so the monthly costs in this post stay in your name.</p>
            <p>If you want to compare builders first, we also read what <Link to="/blogs/shopify-development-india">Shopify partners charge for a store build</Link> in Shopify's own directory. Once the store is live, our guide to <Link to="/blogs/shopify-ai-search">Shopify and AI search</Link> covers what Shopify already does for ChatGPT and Google's AI features. And if strangers start emailing offers to fix your new store, read <Link to="/blogs/shopify-expert-email-offers">how to check a Shopify expert's email before you reply</Link>.</p>
        </>
    );
}
`;export{e as default};