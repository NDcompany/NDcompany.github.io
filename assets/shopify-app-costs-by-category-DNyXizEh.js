var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>A Shopify app usually costs $9.99 a month on its cheapest paid plan, but the type of app changes that a lot. We read 25,572 app pages in the Shopify App Store between 28 and 30 November 2026 and grouped them by the store's own subcategories. Across the 59 subcategories with at least 150 apps, the middle cheapest plan is $9.99. ERP connectors start at $35, ad tools and helpdesks at $29, and badges and banners at $4.99. These are the figures to budget with going into 2027.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>In our November 2026 sample, the cheapest paid plan of a typical app type costs $9.99 a month, the median across 59 subcategories.</li>
                    <li>The dearest app types start at $20 to $35 a month: ERP connectors ($35), affiliate programs ($29.99), ads and helpdesks ($29), loyalty ($24.13), live chat and 3D or AR ($20).</li>
                    <li>The cheapest start at about $5: badges and icons, banners, countdown timers and image galleries.</li>
                    <li>A free plan is most common for surveys (78% of those apps in our 2026 sample) and banners (75%), and rarest for shipping rates (39%) and accounting (43%).</li>
                    <li>Shipping and logistics apps are often free to install and charge per label or order: 31% of 3PL apps and 28% of shipping apps in our sample.</li>
                </ul>
            </Callout>

            <p>This post goes one level below our guide to <Link to="/blogs/shopify-monthly-cost">what Shopify costs per month</Link>, which adds up plans, payment fees, apps and themes into one bill. Here the question is narrower: what will an app of the kind you need cost?</p>

            <h2 id="our-methodology">Our methodology</h2>
            <p>The Shopify App Store is the official marketplace of apps that add features to a Shopify store. Its sitemap listed 25,687 app pages on 28 November 2026, and we read 25,572 of them with our own crawler, ShoutingToad. On each page we captured the plan cards, the trial length and the categories Shopify files the app under. Our crawler reads from India, so pages showed rupees. We converted each price back to US dollars at the rate the page itself used, and a check against the whole dollar price each page carries matched on 18,282 of 18,362 apps with a paid plan.</p>
            <p>We then counted every subcategory with at least 150 apps, which left 59. An app filed under three subcategories counts in all three. For each one we measured the share with a free plan, the share with only paid plans, the share offering a trial, the median trial length and the cheapest and dearest paid monthly plan. We never name or rank a single app. As a hand check, we read 20 random apps again on 30 November 2026 with the same extraction: all 20 matched on subcategory, free plan, trial and cheapest price, one of them within 8 cents because of the currency rounding.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read only public App Store pages listed in Shopify's own sitemap, each once. ShoutingToad obeyed robots.txt, named itself in its user agent and ran slowly: 4 requests at a time with a pause of a quarter second, and pages that answered "too many requests" were read again later at 2 at a time, one second apart. Our data holds subcategory totals only, so no app or developer is named.</p>

            <h3 id="limitations">Limitations of this data</h3>
            <p>These are list prices on the day we read them, so a later sale or plan change is not in the sample. Usage based apps show an estimate rather than a fixed price, so the share of such apps is a floor. A plan card is a published price, not what most stores pay, and the data cannot say how many stores use each app. Despite the hand check, a small error in currency conversion of a few cents remains possible on any single price. The figures describe November 2026.</p>
            <p>Each share is an estimate, and its 95% confidence interval, worked out with the Wilson score method from the counts in our CSV, is in brackets. A free plan is offered by 77.8% of survey apps (70.6% to 83.6%) and 75.3% of banner apps (70.6% to 79.4%), against 38.5% of shipping rate apps (34.3% to 42.9%) and 42.6% of accounting apps (37.4% to 47.9%). Free to install with usage charges: 31.3% of 3PL apps (25.5% to 37.8%) and 27.9% of shipping apps (25.3% to 30.8%). Among ERP apps with a paid monthly plan, 32.9% start above $50 (23.7% to 43.7%). The medians, such as $9.99, get no interval here, because the CSV holds each median but not each app's price.</p>

            <h2 id="dearest">Which Shopify apps cost the most?</h2>
            <p>The dearest app types are the ones that connect your store to another system or run a service for you. An ERP connector is an app that syncs orders, stock and accounts with business software such as an ERP. Its cheapest plan has a median of $35 a month in our 2026 sample, and one in three ERP apps with a paid monthly plan (27 of 82, or 32.9%) starts above $50. Affiliate program apps start at $29.99 and ad tools at $29. Helpdesk apps also start at $29, and their top plans reach a median of $135.50, the highest of any subcategory.</p>
            <Chart
                type="bar"
                title="Cheapest paid plan in US dollars a month, median, the 8 dearest app types"
                data={[
                    ['ERP connectors', 35],
                    ['Affiliate programs', 29.99],
                    ['Ads', 29],
                    ['Helpdesk', 29],
                    ['Loyalty and rewards', 24.13],
                    ['Live chat', 20],
                    ['3D, AR and VR', 20],
                    ['Third-party logistics', 19.97],
                ]}
                source="N&D Co. study of 25,572 Shopify App Store pages, read 28 to 30 November 2026"
            />
            <p>Price tracks the work the app does for you. In practice, a chat or helpdesk app sends messages for you, and an ERP or 3PL app moves orders between two systems. As a result, these apps charge more than an app that only changes how your store looks.</p>

            <h2 id="cheapest">Which Shopify apps cost the least?</h2>
            <p>The cheapest app types change what a visitor sees on the page. Badges and icons and banners both start at a median of $4.99 a month in our 2026 sample, countdown timers at $5.95, and image galleries at $5.99. Their dearest plans stay low too: the median top plan for banners is $7.99. For many of these, a free plan is enough.</p>

            <h2 id="free-plans">Where free Shopify apps are common, and where they are rare</h2>
            <p>A free plan is a plan card that reads Free, usually with limits on use. According to <a href="#our-methodology">our 2026 sample</a>, a free plan is most common in surveys (77.8% of those apps), banners (75.3%), countdown timers (74.8%), social proof (72.6%) and stock alerts (71.5%). It is rarest in shipping rates (38.5%), accounting (42.6%), accounts and login (45.5%), marketplaces (46.1%) and affiliate programs (46.9%).</p>
            <p>The other side of that is the paid-only app: no free plan and not free to install. In our sample, 51.2% of accounting apps and 49.8% of account and login apps are paid only. A free plan is a good sign for a small store, but read its limits, because the bill starts once you pass them.</p>
            <blockquote cite="https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements">
                <p>"Ensure your pricing information includes all pricing options such as, free trial time and charge details."</p>
                <p><cite>Shopify</cite>, <a href="https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements" target="_blank" rel="noopener noreferrer">App Store requirements, 4.2.1</a>.</p>
            </blockquote>
            <p>According to <a href="https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements" target="_blank" rel="noopener noreferrer">Shopify's App Store requirements</a>, the plan cards are meant to show every option, which is why the App Store page is a fair place to compare. Charges that come later, such as usage fees, are part of those details too.</p>

            <h2 id="free-trials">Free trials: 7 days vs 14 days</h2>
            <p>A free trial is a set number of days before the first charge. Across all apps, 54% offer one in our 2026 sample, and the most common lengths are 7 days (5,849 apps) and 14 days (4,662 apps). By subcategory, the median trial is 14 days in 19 of the 59, among them analytics, helpdesks, accounting, ERP, inventory sync and upsell apps. The other 40 sit at 7 to 12 days. Trials are most common for accounting apps (78.1% offer one) and least common for third-party logistics (8.3%), which are usually free to install instead.</p>

            <h2 id="usage-based">Usage-based and free-to-install pricing</h2>
            <p>Some apps are free to install and charge for what you use, such as each shipping label or order. According to <a href="/assets/data/shopify-app-prices-by-subcategory-2026.csv">our 2026 data</a>, that model is most common in third-party logistics (31.3% of those apps), shipping (27.9%), marketplaces (24.0%) and shipping rates (18.7%). A smaller group shows an estimated monthly cost based on use: 11.0% of 3D, AR and VR apps and 9.7% of helpdesks. For these apps, the plan card is not the bill, so estimate your volume before you install.</p>
            <blockquote cite="https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements">
                <p>"Your app must use Shopify App Pricing or the Shopify Billing API for all app charges and be free of billing related errors."</p>
                <p><cite>Shopify</cite>, <a href="https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements" target="_blank" rel="noopener noreferrer">App Store requirements, 1.2</a>.</p>
            </blockquote>
            <p>For you, that rule means App Store charges arrive on your Shopify bill, as the <a href="https://shopify.dev/docs/apps/launch/billing" target="_blank" rel="noopener noreferrer">official documentation on app billing</a> explains for developers. According to that page, Shopify collects the charge and pays the developer their share, so you can see every app charge in one place.</p>

            <h2 id="by-category">Shopify app costs by category: 25 common app types</h2>
            <p>The table shows 25 of the most common app types. Prices are the cheapest paid monthly plan in US dollars, from our sample read in November 2026.</p>
            <div className="blog-table" role="region" aria-label="Shopify app costs by subcategory" tabIndex={0}>
                <table>
                    <caption>Shopify app prices by subcategory, read 28 to 30 November 2026 (US dollars a month)</caption>
                    <thead>
                        <tr><th scope="col">App type</th><th scope="col">Apps</th><th scope="col">Free plan</th><th scope="col">Cheapest plan, median</th><th scope="col">Middle half</th><th scope="col">Top plan, median</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Analytics</th><td>1,337</td><td>56%</td><td>$19.90</td><td>$9.99 to $42.81</td><td>$59</td></tr>
                        <tr><th scope="row">Discounts</th><td>1,065</td><td>64%</td><td>$9.99</td><td>$6.00 to $17.25</td><td>$19.99</td></tr>
                        <tr><th scope="row">Upsell and cross-sell</th><td>1,052</td><td>64%</td><td>$10</td><td>$7.99 to $25</td><td>$39</td></tr>
                        <tr><th scope="row">Shipping</th><td>1,020</td><td>51%</td><td>$9.99</td><td>$6.99 to $19.90</td><td>$29.95</td></tr>
                        <tr><th scope="row">SEO</th><td>972</td><td>69%</td><td>$12</td><td>$7.99 to $19.99</td><td>$39.99</td></tr>
                        <tr><th scope="row">Live chat</th><td>894</td><td>60%</td><td>$20</td><td>$9.99 to $39.90</td><td>$99</td></tr>
                        <tr><th scope="row">Inventory sync</th><td>542</td><td>49%</td><td>$19</td><td>$9.99 to $49</td><td>$60</td></tr>
                        <tr><th scope="row">Workflow automation</th><td>508</td><td>53%</td><td>$10</td><td>$6.71 to $20</td><td>$33.50</td></tr>
                        <tr><th scope="row">Shipping rates</th><td>486</td><td>39%</td><td>$9.99</td><td>$5.99 to $19</td><td>$19</td></tr>
                        <tr><th scope="row">Product bundles</th><td>475</td><td>70%</td><td>$10</td><td>$9.00 to $19</td><td>$29.95</td></tr>
                        <tr><th scope="row">Product reviews</th><td>430</td><td>66%</td><td>$9.50</td><td>$5.99 to $15</td><td>$15</td></tr>
                        <tr><th scope="row">Loyalty and rewards</th><td>421</td><td>58%</td><td>$24.13</td><td>$14.99 to $49</td><td>$99</td></tr>
                        <tr><th scope="row">Badges and icons</th><td>383</td><td>70%</td><td>$4.99</td><td>$2.99 to $9.00</td><td>$5.99</td></tr>
                        <tr><th scope="row">Banners</th><td>364</td><td>75%</td><td>$4.99</td><td>$3.99 to $9.00</td><td>$7.99</td></tr>
                        <tr><th scope="row">3D, AR and VR</th><td>353</td><td>57%</td><td>$20</td><td>$16.99 to $49</td><td>$129</td></tr>
                        <tr><th scope="row">Ads</th><td>342</td><td>50%</td><td>$29</td><td>$9.99 to $78</td><td>$79</td></tr>
                        <tr><th scope="row">Accounting</th><td>338</td><td>43%</td><td>$18.95</td><td>$10 to $29</td><td>$43.50</td></tr>
                        <tr><th scope="row">Page builder</th><td>336</td><td>59%</td><td>$12.99</td><td>$5.99 to $19.99</td><td>$19.99</td></tr>
                        <tr><th scope="row">Search and filters</th><td>313</td><td>54%</td><td>$19</td><td>$9.99 to $39</td><td>$75</td></tr>
                        <tr><th scope="row">Order tracking</th><td>311</td><td>60%</td><td>$9.99</td><td>$5.00 to $12.90</td><td>$39</td></tr>
                        <tr><th scope="row">Helpdesk</th><td>247</td><td>52%</td><td>$29</td><td>$16.42 to $49</td><td>$135.50</td></tr>
                        <tr><th scope="row">Affiliate programs</th><td>228</td><td>47%</td><td>$29.99</td><td>$15 to $69.99</td><td>$99</td></tr>
                        <tr><th scope="row">Marketplaces</th><td>217</td><td>46%</td><td>$15</td><td>$9.00 to $30</td><td>$49.99</td></tr>
                        <tr><th scope="row">Third-party logistics</th><td>217</td><td>62%</td><td>$19.97</td><td>$13.75 to $29</td><td>$69.50</td></tr>
                        <tr><th scope="row">ERP connectors</th><td>191</td><td>52%</td><td>$35</td><td>$19.25 to $96.75</td><td>$82.78</td></tr>
                    </tbody>
                </table>
            </div>

            <h2 id="cheap-vs-dear">Cheap app types vs dear app types: what you pay for</h2>
            <p>The gap between a $4.99 banner app and a $35 ERP connector follows what the app does. In our 2026 sample, the cheapest app types mostly change settings and display, and the dearest move data, send messages or charge per use. For example, an analytics app that stores your history and a chat app that sends messages both do ongoing work for the store, and both start near $20. As a result, two display apps and a review app come to about $20 a month at their median cheapest plans in our sample. A live chat app ($20), a loyalty app ($24.13) and an ERP connector ($35) add up to about $79 before the first sale.</p>

            <h2 id="budget">How to budget for Shopify apps in 2027</h2>
            <ul>
                <li>Start with the free plan of each app you need, and note the limit that would push you onto a paid plan.</li>
                <li>Price the apps that grow with you, such as shipping, chat and loyalty, at the volume you expect in six months, not today.</li>
                <li>Count usage charges for shipping, 3PL and marketplace apps, since their plan card can read free.</li>
                <li>Remove an app before you add a second one that does the same job. Two upsell or two review apps double that line of the bill.</li>
                <li>If your app list keeps growing, compare the total with <Link to="/blogs/shopify-or-another-platform">Shopify and other platforms</Link> before you commit for 2027.</li>
            </ul>
            <p>If you are planning a new store, our <Link to="/services/ecommerce-solutions">e-commerce service</Link> page lists what we build and our <Link to="/pricing">pricing page</Link> shows what it costs. For a sense of how common Shopify stores are by country, see <Link to="/blogs/how-many-websites-use-shopify">how many websites use Shopify</Link>.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-cost">How much do Shopify apps cost per month?</h3>
            <p>Most Shopify apps cost between $6 and $20 a month on their cheapest paid plan, with a median of $9.99 across 59 app types in our November 2026 sample. Display apps such as banners start near $5, and ERP, ads and helpdesk apps start at $29 to $35.</p>
            <h3 id="q-free">Are there free Shopify apps in every category?</h3>
            <p>Yes. Every one of the 59 app types we measured has free plans, but the share varies from 38.5% for shipping rates to 77.8% for surveys in our 2026 sample. Free plans usually limit orders, visitors or features, so check the limit before you rely on one.</p>
            <h3 id="q-trial">How long is a Shopify app free trial?</h3>
            <p>A Shopify app trial is most often 7 days, offered by 5,849 apps, or 14 days, offered by 4,662, in our November 2026 sample. Analytics, helpdesk, accounting and ERP apps lean toward 14 days, and display apps toward 7.</p>
            <h3 id="q-dearest">What is the most expensive type of Shopify app?</h3>
            <p>The most expensive type of Shopify app is the ERP connector, with a median cheapest plan of $35 a month in our 2026 sample. Helpdesk apps have the dearest top plans, with a median of $135.50 a month.</p>
            <h3 id="q-bill">Where do Shopify app charges appear?</h3>
            <p>App charges appear on your Shopify bill, because App Store apps must bill through Shopify. That is stated in section 1.2 of Shopify's App Store requirements, last read on 30 November 2026. You can see every app charge on that bill.</p>

            <h2 id="the-data">The data</h2>
            <p>The figures for all 59 app types are in <a href="/assets/data/shopify-app-prices-by-subcategory-2026.csv">shopify-app-prices-by-subcategory-2026.csv</a>: counts, free plan, free to install, usage based and paid only shares, trial share and median length, and the cheapest and dearest plan figures in US dollars. No app is named. For the whole monthly bill of a store, see <Link to="/blogs/shopify-monthly-cost">what Shopify costs per month</Link>, and for how stores reach AI shopping assistants, see <Link to="/blogs/shopify-ai-search">Shopify and AI search</Link>.</p>
        </>
    );
}
`;export{e as default};