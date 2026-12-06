var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>Shopify is the safest default for a store that sells physical products online and expects to grow. It is not the cheapest, though, and not always the right fit. Wix and Squarespace suit a business whose website matters more than its catalogue. WooCommerce suits a business that wants to own its software and is happy to manage hosting. Etsy suits handmade and vintage sellers who want buyers who are already there. A shop with a few dozen products and orders by message may need no platform at all. In October 2026, Shopify ran 9.6% of the US websites the HTTP Archive tested.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>Shopify's US plans cost $39, $105 and $399 a month ($29, $89 and $359 billed yearly), plus card fees from 2.9% + 30 cents. Using another payment provider adds a Shopify fee of 2% to 0.2% of each sale.</li>
                    <li>In October 2026, 76.5% of Shopify sites passed Core Web Vitals on phones, against 40.6% of WooCommerce sites and 80.9% of Wix sites (<a href="https://httparchive.org/reports/techreport/tech?tech=Shopify,WooCommerce,Wix&geo=ALL&rank=ALL" target="_blank" rel="noopener noreferrer">HTTP Archive report for Shopify, WooCommerce and Wix</a>).</li>
                    <li>Shopify's share of websites rose from 3.6% to 5.4% between January 2024 and October 2026. WooCommerce, Wix, Squarespace and BigCommerce all lost share.</li>
                    <li>Apps are Shopify's hidden cost. In our study of 25,572 App Store apps, the cheapest paid plan had a median of $9.99 a month, and 31% of apps had no free plan.</li>
                    <li>Shop Pay and the Shop app are not separate platforms. Shop Pay is Shopify's checkout; the Shop app is its shopping app for buyers.</li>
                </ul>
            </Callout>

            <p>Every price here comes from the platform's own US page, with the date we read it. Speed and growth figures come from the HTTP Archive, which is a public project that tests millions of websites every month. Our post on <Link to="/blogs/how-many-websites-use-shopify">how many websites use Shopify</Link> explains that data in full. In October 2026 the HTTP Archive tested 8.47 million websites on phones.</p>

            <h2 id="what-each-platform-charges">What each platform charges, from its own page</h2>
            <p>Plan prices are the easy part to compare. Payment fees, app costs and themes are where the totals move apart. For example, in November 2026 Shopify's Basic plan and BigCommerce's Core plan both listed $39 a month, but their fees on each sale were different. The table includes what each platform's own US page said, and the date we read it.</p>
            <div className="blog-table" role="region" aria-label="What each store platform charges in the US" tabIndex={0}>
                <table>
                    <caption>What each platform's own US page listed, November 2026</caption>
                    <thead>
                        <tr><th scope="col">Platform</th><th scope="col">Monthly plans</th><th scope="col">Fees on each sale</th><th scope="col">Read on</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row"><a href="https://www.shopify.com/pricing" target="_blank" rel="noopener noreferrer">Shopify pricing</a></th><td>Basic $39, Grow $105, Advanced $399 (yearly: $29, $89, $359); Plus from $2,300</td><td>Cards from 2.9% + 30 cents on Basic to 2.25% + 30 cents on Plus; 2% to 0.2% extra with another payment provider</td><td>29 Nov 2026</td></tr>
                        <tr><th scope="row"><a href="https://www.bigcommerce.com/pricing/" target="_blank" rel="noopener noreferrer">BigCommerce pricing</a></th><td>Core $39, Growth $105, Scale $399 a month billed yearly; Performance from $1,499</td><td>No extra platform fee with its embedded payment providers; Scale adds 0.9% on sales above $33,333 a month</td><td>22 Nov 2026</td></tr>
                        <tr><th scope="row"><a href="https://woocommerce.com/pricing/" target="_blank" rel="noopener noreferrer">WooCommerce pricing</a></th><td>The plugin is free; you pay for hosting, a theme and any paid extensions</td><td>Only your payment provider's fees</td><td>25 Nov 2026</td></tr>
                        <tr><th scope="row"><a href="https://www.etsy.com/legal/fees/" target="_blank" rel="noopener noreferrer">Etsy fees</a></th><td>No plan needed; $0.20 to list each item for four months</td><td>6.5% transaction fee, plus payment processing, plus 12% or 15% on sales from Etsy's offsite ads</td><td>17 Nov 2026</td></tr>
                        <tr><th scope="row"><a href="https://www.wix.com/plans" target="_blank" rel="noopener noreferrer">Wix plans</a></th><td>Shown in the visitor's own currency</td><td>Payment provider's fees</td><td>Not recorded</td></tr>
                        <tr><th scope="row"><a href="https://www.squarespace.com/pricing" target="_blank" rel="noopener noreferrer">Squarespace pricing</a></th><td>Shown in the visitor's own currency</td><td>Payment provider's fees</td><td>Not recorded</td></tr>
                    </tbody>
                </table>
            </div>
            <p>We left Wix and Squarespace's prices out on purpose. Both pages show prices in the visitor's own currency. None of the saved copies we could read in November 2026 showed a US price we could confirm. Check them on their own pages in your currency. The table therefore marks both as not recorded, and the rest of this post compares them on speed and share only.</p>
            <p>Shopify also runs a promotion for new stores: its pricing page offered a 3-day free trial, then $1 a month for the first three months. BigCommerce offered half price on a first annual plan bought by 31 December. Both are offers, not the price you will pay from the second year.</p>

            <h2 id="which-stores-load-fast">Which stores load fast on phones</h2>
            <p>Core Web Vitals are the three measures of page speed that Google takes from real visits in Chrome. Our guide to <Link to="/blogs/core-web-vitals-explained">Core Web Vitals</Link> explains each one. According to the HTTP Archive technology report for October 2026, 63.9% of all US websites passed all three on phones. The report also gives the share for each platform.</p>
            <Chart
                type="bar"
                unit="%"
                title="Sites that passed Core Web Vitals on phones, US, October 2026"
                data={[
                    ['Wix', 88.8],
                    ['Shopify', 86.1],
                    ['Squarespace', 82.9],
                    ['Webflow', 80.9],
                    ['BigCommerce', 73.7],
                    ['All US websites', 63.9],
                    ['WordPress', 63.3],
                    ['WooCommerce', 55.0],
                    ['Magento', 50.7],
                ]}
                source="HTTP Archive technology report, Core Web Vitals, phones, United States"
                sourceUrl="https://httparchive.org/reports/techreport/tech?tech=Shopify,WooCommerce,Wix,Squarespace,BigCommerce&geo=United%20States%20of%20America&rank=ALL"
                note="Share of each platform's US sites with enough Chrome data that passed all three Core Web Vitals."
            />
            <p>The hosted builders lead because they run the servers and much of the code for every site. In particular, 88.8% of Wix sites and 86.1% of Shopify sites in the US passed. On WooCommerce and Magento the owner picks the host, theme and plugins, so results vary much more. As a result, the average is lower: 55.0% and 50.7%. A careful WooCommerce build can still pass. In contrast, a Shopify store loaded with apps can fail.</p>

            <h2 id="who-is-growing">Which platforms are growing</h2>
            <p>A platform's share is not a measure of quality, but it does show where stores are being built now. The share is the platform's count divided by all the websites tested in that month. Between January 2024 and October 2026, Shopify was the only store platform in our set whose share of tested websites grew clearly worldwide.</p>
            <div className="blog-table" role="region" aria-label="Share of websites by platform, January 2024 and October 2026" tabIndex={0}>
                <table>
                    <caption>Share of websites tested on phones, worldwide</caption>
                    <thead>
                        <tr><th scope="col">Platform</th><th scope="col">January 2024</th><th scope="col">October 2026</th><th scope="col">US, October 2026</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">WooCommerce</th><td>6.9%</td><td>6.3%</td><td>4.1%</td></tr>
                        <tr><th scope="row">Shopify</th><td>3.6%</td><td>5.4%</td><td>9.6%</td></tr>
                        <tr><th scope="row">Wix</th><td>2.2%</td><td>2.0%</td><td>2.8%</td></tr>
                        <tr><th scope="row">Squarespace</th><td>1.0%</td><td>1.0%</td><td>3.3%</td></tr>
                        <tr><th scope="row">Webflow</th><td>0.5%</td><td>0.7%</td><td>1.2%</td></tr>
                        <tr><th scope="row">BigCommerce</th><td>0.2%</td><td>0.1%</td><td>0.6%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Wix, Squarespace and Webflow are counted for every site they run, store or not, so these shares are not store counts. According to the <a href="https://httparchive.org/reports/techreport/tech?tech=Webflow,Squarespace&geo=ALL&rank=ALL" target="_blank" rel="noopener noreferrer">HTTP Archive report for Webflow and Squarespace</a>, Webflow grew from 0.5% to 0.7% of tested sites, but it is mostly used for marketing sites. Squarespace stayed level at 1.0% worldwide, and its US share of 3.3% is far higher.</p>

            <h2 id="shopify-vs-wix-squarespace">Shopify vs Wix and Squarespace</h2>
            <p>Wix and Squarespace are website builders that can also sell. Shopify is a store platform that can also run a website. That difference shows in what each does well. In the US, all three are common: in October 2026 Shopify ran 9.6% of tested websites, Squarespace 3.3% and Wix 2.8%.</p>
            <ul>
                <li>Pick Wix or Squarespace when the site is mainly about a service, a portfolio or a few products. They suit a business that wants one simple tool for pages, bookings and a small shop.</li>
                <li>Pick Shopify when selling is the business. That means many products, stock across places and shipping rules. It also means selling on marketplaces or social channels, with the option to add point of sale later.</li>
            </ul>
            <p>All three passed Core Web Vitals for most of their US sites in October 2026, so speed is not the deciding factor between them. The main difference is moving later. A Wix or Squarespace store that outgrows its builder usually means rebuilding the store on a new platform. Every product, customer and address then has to move across, which is the trade-off of starting simple.</p>

            <h2 id="shopify-vs-woocommerce">Shopify vs WooCommerce</h2>
            <p>WooCommerce is a free plugin for WordPress. You own the software and the data, you can change anything, and there is no platform fee on sales. In exchange you pick and pay for hosting. You also keep WordPress, the theme and every plugin updated, and fix what breaks. Our <Link to="/blogs/website-security-study">study of 76,158 homepages</Link> found that WordPress homepages were the most likely of the platforms we measured to send no security headers at all. That is the kind of upkeep a hosted platform does for you. According to the <a href="https://woocommerce.com/pricing/" target="_blank" rel="noopener noreferrer">WooCommerce pricing page</a>, read again on 30 November 2026, the software is free:</p>
            <blockquote cite="https://woocommerce.com/pricing/">
                <p>WooCommerce is free to download and use, and you choose where to invest your budget from there.</p>
                <cite>WooCommerce, pricing page</cite>
            </blockquote>
            <p>Shopify costs more each month and charges a fee if you use another payment provider. However, the hosting, security updates and checkout are its job, which is the main reason it is less work. Its US plans start at $39 a month. In the US, 86.1% of Shopify sites passed Core Web Vitals on phones, against 55.0% of WooCommerce sites.</p>
            <p>WooCommerce is the right choice when you already run WordPress well, or need something Shopify's checkout does not allow. It also suits a business that wants no platform fee on high sales volume. For most new stores without a developer on call, Shopify is less work. In the US, WooCommerce ran 4.1% of the tested sites in October 2026, against Shopify's 9.6%.</p>

            <h2 id="shopify-vs-bigcommerce">Shopify vs BigCommerce</h2>
            <p>BigCommerce is a hosted store platform, and its plans in November 2026 were priced close to Shopify's ($39, $105 and $399 a month billed yearly). According to <a href="https://www.bigcommerce.com/pricing/" target="_blank" rel="noopener noreferrer">BigCommerce's pricing page</a>, the main difference is a sales cap on each plan. Core covers up to $30,000 a year in sales and Growth up to $100,000, after which the plan moves up. It also charges no extra platform fee with its embedded payment providers. Shopify has no sales caps on its plans, but charges its 2% to 0.2% fee if you use another provider.</p>
            <blockquote cite="https://www.bigcommerce.com/pricing/">
                <p>Annual online sales are calculated on a trailing 12-month basis using BigCommerce's GMV (gross order value minus 10%).</p>
                <cite>BigCommerce, pricing page</cite>
            </blockquote>
            <p>BigCommerce is far less common. According to the <a href="https://httparchive.org/reports/techreport/tech?tech=Shopify,WooCommerce,Wix,Squarespace,BigCommerce&geo=United%20States%20of%20America&rank=ALL" target="_blank" rel="noopener noreferrer">HTTP Archive report for US platforms</a>, it ran 0.6% of US websites in the October 2026 test, against Shopify's 9.6%. A smaller platform usually means fewer themes, apps and developers to choose from. Its share worldwide fell from 0.2% to 0.1% since 2024.</p>

            <h2 id="shopify-vs-etsy">Shopify vs Etsy</h2>
            <p>Etsy is a marketplace, not a store builder. Buyers come to Etsy, and Etsy charges per listing and per sale. It costs $0.20 to list an item for four months and 6.5% of each sale. Payment processing comes on top, and 12% or 15% on sales that came from Etsy's offsite ads, according to <a href="https://www.etsy.com/legal/fees/" target="_blank" rel="noopener noreferrer">Etsy's fees and payments policy</a>.</p>
            <p>On Etsy you rent space in a busy market and share every sale: <a href="https://www.etsy.com/legal/fees/" target="_blank" rel="noopener noreferrer">Etsy's fees and payments policy</a> takes 6.5% of each one in 2026. On Shopify you own the shop but have to bring the buyers yourself, through search, social media or ads. Some sellers use both: Etsy for discovery and their own store for repeat buyers.</p>

            <h2 id="shop-pay-and-shop-app">Shop Pay and the Shop app are not separate platforms</h2>
            <p>Shop Pay and the Shop app sometimes get compared with Shopify as if they were rivals. Both are part of Shopify:</p>
            <ul>
                <li>Shop Pay is the saved-details checkout that is part of Shopify. <a href="https://www.shopify.com/shop-pay" target="_blank" rel="noopener noreferrer">Shopify's Shop Pay page</a> says stores get it with Shopify Payments at no extra fee. It also works in the Shop app, on Facebook, Instagram and Google. It also offers instalments through Shop Pay Installments.</li>
                <li>The Shop app is the shopping app Shopify makes for buyers, on iOS and Android. Buyers use it to find stores and track orders paid with Shop Pay.</li>
            </ul>
            <p><a href="https://www.shopify.com/shop-pay" target="_blank" rel="noopener noreferrer">Shopify's Shop Pay page</a> makes claims for Shop Pay, such as up to 50% better conversion than guest checkout. Those are Shopify's own figures, and the page does not say which stores or periods they came from. We read the page in November 2026 and treat the 50% as a claim, not a measured result.</p>

            <h2 id="no-platform">When you need no platform at all</h2>
            <p>A small maker with a few dozen products and buyers who order by message may not need a store platform at all. Blogger is a free blogging platform from Google, and we built a free online store on it for <Link to="/projects/sokher-alankar">Sokher Alankar, a one-maker jewellery brand</Link>. It has 42 products, takes orders by WhatsApp with a product code, and has no monthly fee. It has no checkout, so payment is arranged in the chat. Our guide to <Link to="/blogs/free-online-store-whatsapp-orders">running a free online store that takes orders on WhatsApp</Link> explains how. That route stops making sense once orders are steady enough that taking payment by hand costs more time than a platform costs money. For comparison, Shopify's Basic plan listed $39 a month in November 2026, before card fees.</p>

            <h2 id="how-to-choose">How to choose</h2>
            <ol>
                <li>Count your products and orders. Under about 50 products and a few orders a week, a builder or a free store may be enough. Hundreds of products, variants and daily orders point to Shopify, WooCommerce or BigCommerce.</li>
                <li>Decide who maintains it. With no developer on call, a hosted platform is the safer choice: Shopify, Wix, Squarespace or BigCommerce.</li>
                <li>Price a real month, not the plan. A real month includes card fees on your expected sales, the apps or plugins you need and a theme. Our post on <Link to="/blogs/shopify-monthly-cost">what Shopify costs per month</Link> does this with real app prices.</li>
                <li>Check where your buyers already are. If they search on Etsy, start there. If they find you through Google or social media, your own store pays off.</li>
                <li>Think about moving. Pick the platform you will not need to leave in two years, because moving a store means moving products, customers, orders and addresses.</li>
            </ol>
            <p>If you want a second opinion on your shortlist, our <Link to="/services/ecommerce-solutions">ecommerce service</Link> builds stores on Shopify, WooCommerce and other platforms. We will tell you if a simpler option fits, such as the free 42-product store above. The <Link to="/blogs/shopify-ai-search">guide to Shopify and AI search</Link> covers what a Shopify store can do to show up in ChatGPT and other AI answers.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="shopify-better-than-woocommerce">Is Shopify better than WooCommerce?</h3>
            <p>For most new stores without a developer, Shopify is less work. Its US sites also passed Core Web Vitals more often: 86.1% against 55.0% in October 2026. WooCommerce is the better fit when you already run WordPress well or want no platform fee on high sales. It is a free plugin, so its cost is hosting, a theme and upkeep.</p>
            <h3 id="shopify-worth-it-small-store">Is Shopify worth it for a small store?</h3>
            <p>It depends on your orders. Shopify's Basic plan listed $39 a month in November 2026, plus card fees from 2.9% + 30 cents. A maker with a few dozen products and orders by message may need no platform at all, as our Blogger store for one jewellery brand shows. That store has 42 products and no monthly fee.</p>
            <h3 id="what-is-shop-pay">What is Shop Pay?</h3>
            <p>Shop Pay is Shopify's saved-details checkout, and the Shop app is its shopping app for buyers. According to Shopify's Shop Pay page, read in November 2026, stores get Shop Pay with Shopify Payments at no additional fee. It is part of Shopify, not a separate platform. Shopify's page also claims up to 50% better conversion than guest checkout, which is its own figure.</p>
            <h3 id="bigcommerce-transaction-fees">Does BigCommerce charge transaction fees?</h3>
            <p>Not on its embedded payment providers, according to its pricing page in November 2026. Its Scale plan adds 0.9% on sales above $33,333 a month. Each plan has a yearly sales cap, such as $30,000 for Core, after which the plan moves up. Shopify, in contrast, has no sales caps on its plans.</p>
            <h3 id="etsy-fees-per-sale">How much does Etsy charge per sale?</h3>
            <p>Etsy's fees policy lists $0.20 to list an item for four months and a 6.5% transaction fee on each sale. Payment processing comes on top, and sales from Etsy's offsite ads cost 12% or 15% more. We read the policy in November 2026. A seller pays these fees on Etsy in exchange for buyers who are already there.</p>

            <h2 id="our-method">Our methodology</h2>
            <p>Our analysis combines three sources from November 2026. They are each platform's own US pricing page, the HTTP Archive's speed and share data, and our own crawl of the Shopify App Store, where we crawled 25,572 app pages. We measured the speed and share figures the same way for every platform, and we checked each price against the page it came from.</p>
            <ul>
                <li>Prices and fees: the source is the platform's own US pricing or fee page, read on the dates in the table. Some live pages showed us prices for India, where we are. So we read the copies the Internet Archive saved, which showed US prices for Shopify, BigCommerce and Etsy.</li>
                <li>Speed and share: the HTTP Archive technology report for October 2026, phones, all ranks, read through its public API on 28 and 30 November 2026.</li>
                <li>Apps and themes: our crawl of every app page in Shopify's App Store sitemap and every theme in its Theme Store, 28 to 30 November 2026. The details are in our <Link to="/blogs/shopify-monthly-cost">Shopify cost post</Link>.</li>
            </ul>

            <h2 id="limitations">Limitations of this data</h2>
            <p>Although every price comes from the platform's own page, prices change. Offers like Shopify's $1 a month for three months come and go. The dates in the table are the dates we read each page in November 2026. Despite reading several saved copies, we could not confirm a US price for Wix or Squarespace, so this comparison has no prices for them.</p>
            <p>The speed figures are the share of each platform's sites that passed, not a forecast for your store. A pass rate in October 2026 says how the typical site did. One heavy theme or a dozen apps can change the result for a single store. The figures are also for phones only, and a desktop visit can score differently.</p>
        </>
    );
}
`;export{e as default};