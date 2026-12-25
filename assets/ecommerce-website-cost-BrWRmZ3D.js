var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>Ecommerce website cost has a median starting price of $1,525 on the 143 websites we found that build online stores for a listed price in US dollars. Half of them start between $599 and $3,500. We collected the prices in December 2026. They cover the one-time build only, so the platform, card fees and apps come on top. The figures are in <a href="/assets/data/ecommerce-website-prices-2026.csv" download>our open data file</a>.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>40% of the websites start under $1,000, and 15% start at $5,000 or more.</li>
                    <li>Stores built on Shopify start at a median of $1,410, on 74 websites.</li>
                    <li>Where a website sells several store packages, the smallest has a median of $1,000 and the largest $3,600.</li>
                    <li>Low prices usually mean a ready theme and a few dozen products. Ask who loads the rest.</li>
                </ul>
            </Callout>

            <h2 id="cost">How much does an ecommerce website cost to build?</h2>
            <p>An ecommerce website is a website with a product catalog, a cart and a checkout that takes payment. The table shows what sellers ask to build one. "Middle half" leaves out the cheapest and dearest quarter of the websites in <a href="/assets/data/ecommerce-website-prices-2026.csv" download>our December 2026 sample</a>.</p>
            <div className="blog-table" role="region" aria-label="Ecommerce website prices by how they are listed" tabIndex={0}>
                <table>
                    <caption>Listed price to build an online store in US dollars, December 2026</caption>
                    <thead>
                        <tr><th scope="col">What we counted</th><th scope="col">Median price</th><th scope="col">Middle half</th><th scope="col">Websites</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Lowest price on every website</th><td>$1,525</td><td>$599 to $3,500</td><td>143</td></tr>
                        <tr><th scope="row">Lowest price for a Shopify store</th><td>$1,410</td><td>$500 to $3,000</td><td>74</td></tr>
                        <tr><th scope="row">One package, "from" price or range</th><td>$2,499</td><td>$799 to $4,300</td><td>81</td></tr>
                        <tr><th scope="row">Several packages, the smallest</th><td>$1,000</td><td>$500 to $2,900</td><td>37</td></tr>
                        <tr><th scope="row">Several packages, the largest</th><td>$3,600</td><td>$1,800 to $10,000</td><td>37</td></tr>
                    </tbody>
                </table>
            </div>
            <Chart
                type="bar"
                unit="%"
                title="Where online store prices start"
                data={[
                    ['Under $500', 18.9],
                    ['$500 to $999', 21.0],
                    ['$1,000 to $2,499', 19.6],
                    ['$2,500 to $4,999', 25.2],
                    ['$5,000 or more', 15.4],
                ]}
                source="N&D Co. reading of 143 websites, December 2026"
                sourceUrl="/assets/data/ecommerce-website-prices-2026.csv"
            />
            <p>There are cheap sellers and expensive ones, with no clear peak between them. Only 4% start at $10,000 or more (<a href="/assets/data/ecommerce-website-prices-2026.csv" download>data file</a>). Agencies that build large custom stores tend to quote on request, so a list like ours shows few of them.</p>

            <h2 id="included">What do you get for the money?</h2>
            <p>The small packages we read have a lot in common. A seller sets up the platform, installs a ready theme, adds your logo and colors, connects payments and shipping, and loads a set number of products. As the price rises, these are the things that get added:</p>
            <ul>
                <li>a design drawn for you, first for the homepage and product page, then for the whole store</li>
                <li>more products loaded, with their sizes, colors and stock</li>
                <li>emails for abandoned carts and new orders</li>
                <li>links to your accounting, stock or delivery software</li>
                <li>a longer period of help after launch</li>
            </ul>
            <p>Check two parts before you compare prices. One is product photos. The other is the text: product descriptions, the about page and the return policy. If you won't write them yourself, <Link to="/blogs/website-copywriting-cost">our copywriting price study</Link> shows what a writer charges.</p>

            <h2 id="platform">Shopify vs WooCommerce: does the platform change the price?</h2>
            <p>It changes the bill after launch more than the build. Shopify is a hosted service with a monthly fee, and <Link to="/blogs/shopify-monthly-cost">our Shopify cost breakdown</Link> lists the plans, card rates and typical app prices. According to <a href="https://woocommerce.com/pricing/" target="_blank" rel="noopener noreferrer">WooCommerce's pricing page</a>, its core plugin has no monthly fee:</p>
            <blockquote cite="https://woocommerce.com/pricing/">
                <p>"WooCommerce is free to download and use"</p>
                <p><cite>WooCommerce</cite>, <a href="https://woocommerce.com/pricing/" target="_blank" rel="noopener noreferrer">WooCommerce pricing</a></p>
            </blockquote>
            <p>You still pay for hosting and extras. According to <a href="https://woocommerce.com/pricing/" target="_blank" rel="noopener noreferrer">the same WooCommerce page</a>, hosting runs $25 to $350 a month for most stores, and each paid extension $29 to $299 a year.</p>
            <p>Too few websites in our sample list a WooCommerce price to publish a median for it. If you haven't chosen yet, <Link to="/blogs/shopify-or-another-platform">our platform comparison</Link> covers Shopify, Wix, Squarespace, WooCommerce and Etsy.</p>

            <h2 id="which">How much should you spend on your first store?</h2>
            <p>Start small if you haven't sold online before. A ready theme, twenty good products and working payments will tell you more than a custom design. You can pay for the design once orders show you which pages people use.</p>
            <p>Spend more at the start if you already sell in a shop or wholesale and the stock has to match. Connecting two systems is real work, and a cheap package won't cover it. The same goes for a big catalog: moving 800 products by hand takes days, whoever does it.</p>
            <p>If you only have a handful of items, check first that you need a store at all. <Link to="/blogs/small-business-website-cost">Our guide to small business website costs</Link> covers the simpler options.</p>

            <h2 id="ownership">Who should own the store account?</h2>
            <p>You should. Open the platform account in your own name and email, with your own bank details, then let the developer in. Shopify has a type of access made for this, called a collaborator account. According to <a href="https://help.shopify.com/en/manual/your-account/users/security/collaborator-accounts" target="_blank" rel="noopener noreferrer">Shopify's help page on collaborators</a>, it doesn't count toward your user limit, and you can remove it from your admin. A developer with this access can't take the store over either:</p>
            <blockquote cite="https://help.shopify.com/en/manual/your-account/users/security/collaborator-accounts">
                <p>"You can't transfer store or organization ownership to a collaborator."</p>
                <p><cite>Shopify Help Center</cite>, <a href="https://help.shopify.com/en/manual/your-account/users/security/collaborator-accounts" target="_blank" rel="noopener noreferrer">Collaborator accounts</a></p>
            </blockquote>
            <p>On WooCommerce, the same rule applies to the domain, the hosting and the payment account. A seller who insists on holding any of them can hold your shop too.</p>

            <h2 id="ask">What should you ask before you pay?</h2>
            <ol>
                <li>How many products will you load, and what does each extra one cost?</li>
                <li>Is the design a ready theme or made for us? Is the theme's price included?</li>
                <li>Which paid apps or extensions does the store need, and what do they cost a month?</li>
                <li>Who sets up taxes, shipping rates and the return policy?</li>
                <li>Will you place a real test order, pay for it and refund it before launch?</li>
                <li>How long do you fix problems for free after launch?</li>
            </ol>

            <h2 id="our-methodology">Our methodology</h2>
            <p>In December 2026 our crawler, ShoutingToad, read service and price pages of agencies, freelancers and other marketing websites that we found through the public Common Crawl index. A script searched 43,065 of those pages for a dollar price near words such as "Shopify store" and "ecommerce website". It found one on 503 websites.</p>
            <p>AI models then read each match and kept the websites that build a store for the client at a one-off price, which left 195. All 195 were read a second time, and the page text was searched for cheaper packages the first reading had missed. We took out 22 of them, added three that had been passed over, and corrected the prices or currency of 11. Of the 176 that remained, 143 price in US dollars. The other 33 use other currencies, too few in each to publish.</p>
            <p>We counted the lowest regular price each website lists for a new store. We left out redesigns, moves from another platform, theme work, monthly plans, sale prices, prices for other agencies and general remarks about what stores cost.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read public pages only. The crawler names itself, obeys robots.txt and fills in no forms. No company is named here or in the data file, and every group has at least 30 websites. We build online stores too (see our <Link to="/services/ecommerce-solutions">e-commerce service</Link>), so we have an interest in the subject. Our own prices are not in the sample.</p>
            <h3 id="limitations">Limitations of this data</h3>
            <ul>
                <li>This is not a random sample of store builders. Those that list a price may be cheaper than those that quote on request.</li>
                <li>The 95% confidence interval for the median starting price is wide, $1,100 to $2,499. The others are in <a href="/assets/data/ecommerce-website-prices-2026.csv" download>the CSV</a>.</li>
                <li>The packages differ in products, pages and design, so two equal prices can buy different amounts of work.</li>
                <li>A price in US dollars doesn't mean a US company. Some of these sellers work from other countries.</li>
                <li>We read the offers, not the finished stores, so we can't say which sellers are good.</li>
            </ul>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-shopify">How much does it cost to have a Shopify store built?</h3>
            <p>The median starting price is $1,410 on 74 websites, and half of them start between $500 and $3,000 (<a href="/assets/data/ecommerce-website-prices-2026.csv" download>data file</a>). Shopify's monthly plan, the card fees and any paid apps or theme are separate.</p>
            <h3 id="q-myself">Can I build an online store myself?</h3>
            <p>Yes, if you sell a small number of simple products. Shopify, Wix and Squarespace let you do it without code. Set aside time for photos, descriptions, shipping rates and tax settings, because those can take longer than the design.</p>
            <h3 id="q-time">How long does it take to build an online store?</h3>
            <p>The offers we read go from under a week for a ready theme to about four months for a large custom store. Collect your product details and photos before the work starts, because nobody can finish the store without them.</p>
            <h3 id="q-cheap">Is a $300 online store worth it?</h3>
            <p>It can be a fair price for setting up a theme with a few products. Expect to do the rest yourself, and make sure the account is in your name. Ask for two live stores the seller has built, then place a small order on one of them.</p>
        </>
    );
}
`;export{e as default};