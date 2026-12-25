var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>Indian digital agencies that publish prices charge a median of ₹15,000 to start a website, ₹15,000 a month to start SEO and about ₹50,000 to start an online store. Most do not publish prices at all, though. On 29 October 2026 we checked 108 agencies that Google showed for "website design company" and "SEO company" searches in eight cities. Only 35 of the 101 whose sites we could read (35%) showed any price. And only 6 of those 35 said whether GST was added.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>35 of 101 agency websites we could read (35%) showed a price for any service. The rest ask you to call, fill in a form or book a meeting.</li>
                    <li>Website builds: 13 agencies, 34 packages. The cheapest package per agency ranged from ₹3,300 to ₹80,000, with a median of ₹15,000.</li>
                    <li>Monthly SEO: 15 agencies, 37 packages. Starting prices ran from ₹5,000 to ₹40,000 a month, median ₹15,000. The median of all packages was ₹25,000 a month.</li>
                    <li>Logo and brand identity prices were almost never shown: 1 agency listed a logo price in rupees, and 0 listed a brand identity package in rupees.</li>
                    <li>29 of the 35 agencies that publish prices say nothing about GST. On web design and development it adds 18%, so ask whether a quote includes it.</li>
                </ul>
            </Callout>

            <h2 id="method">Our methodology</h2>
            <p>On 29 October 2026 we ran two web searches for each of eight cities: "website design company in [city]" and "SEO company in [city]". The cities were Ahmedabad, Bengaluru, Chennai, Delhi, Hyderabad, Kolkata, Mumbai and Pune. From each search we took the first eight results that were a single agency's own website, in the order shown. We skipped directories, "top 10" lists, marketplaces and freelancer profiles. When a search had too few usable results, we went to its next page of results rather than adding new searches. That gave 125 results and 108 different agencies, 7 of whose websites we could not read.</p>
            <p>For each agency we read its own website only: the pricing or packages page, the service pages and the FAQ. We copied every price exactly as shown, with its basis (fixed, "from" or a range), its billing period and any GST wording. We left out market estimates that an agency quotes in an FAQ, because they are not its own price. On 30 October a second researcher opened every rupee price again. 115 were confirmed, 9 were corrected (mostly the billing period or the service), and 2 turned out to be market estimates and were removed. A "starting price" here is an agency's cheapest published package for a service, and the medians are across agencies.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read only public pages, about 6 at most per agency, and recorded business names and published prices only. We did not submit forms, log in or start chats, and we collected no personal data. Agencies are numbered, not named, in the post and in our CSV, because the point is the market, not any one business.</p>
            <h3 id="limitations">Limitations of this data</h3>
            <p>Search results change by day and by person, so a repeat search will find a somewhat different set of agencies. These 108 are agencies that rank for those searches, not every agency in India. Small studios and freelancers who do not rank are missing. Some services rest on few agencies (3 for social media, 5 for ads), so treat those figures as indicative. The 66 readable agencies that show no price are not in any price figure.</p>
            <p>The 95% confidence intervals below are worked out from the rows of our survey's CSV, with the Wilson score method for shares and the ordered prices for medians. 35% of agencies publish a price (26% to 44%). Of those 35, 17% say GST is added (8% to 33%) and 83% say nothing about it (67% to 92%). The median starting price is ₹15,000 for a website (₹8,000 to ₹30,000), ₹15,000 a month for SEO (₹14,999 to ₹25,000) and ₹50,000 for an online store (₹20,000 to ₹2,67,750).</p>

            <h2 id="how-many-publish">How many Indian agencies publish their prices?</h2>
            <p>About one in three Indian agencies publishes a price. Of the 101 agencies whose sites we could read, 35 showed a price for at least one service, as a fixed price, a "from" price or a range. 30 of them showed at least one price in rupees, and 5 showed prices only in US dollars, written for clients abroad. The other 7 of the 108 had domains that no longer worked, sites that blocked our requests, or pages that showed nothing without JavaScript.</p>
            <p>The share was similar in every city, between about a quarter and a half of the agencies each search turned up. For example, 6 of 14 Hyderabad agencies (43%) showed a price, against 4 of 15 in <Link to="/locations/india/west-bengal/kolkata">Kolkata</Link> (27%). With 14 or 15 agencies per city, though, a city's share has a wide margin: Kolkata's 95% confidence interval runs from 11% to 52%. Ten agencies appeared in more than one city's results, so the city counts below add up to more than 108.</p>
            <Chart
                type="bar"
                title="Agencies that show any price on their website, by city searched"
                unit="%"
                data={[
                    ['Hyderabad', 43],
                    ['Chennai', 40],
                    ['Bengaluru', 38],
                    ['Delhi', 36],
                    ['Ahmedabad', 33],
                    ['Mumbai', 33],
                    ['Kolkata', 27],
                    ['Pune', 27],
                ]}
                source="N&D Co. survey of agency websites, 29 October 2026"
                note="Agencies found by the searches 'website design company in [city]' and 'SEO company in [city]', up to 16 per city, counted when we could read their website. A price is any fixed price, starting price or range shown for the agency's own package."
            />
            <div className="blog-table" role="region" aria-label="Agencies that publish prices, by city" tabIndex={0}>
                <table>
                    <caption>Agencies that publish prices, by city searched, 29 October 2026</caption>
                    <thead>
                        <tr>
                            <th scope="col">City searched</th>
                            <th scope="col">Agencies we could read</th>
                            <th scope="col">Show any price</th>
                            <th scope="col">Share</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Hyderabad</th><td>14</td><td>6</td><td>43%</td></tr>
                        <tr><th scope="row">Chennai</th><td>15</td><td>6</td><td>40%</td></tr>
                        <tr><th scope="row">Bengaluru</th><td>13</td><td>5</td><td>38%</td></tr>
                        <tr><th scope="row">Delhi</th><td>14</td><td>5</td><td>36%</td></tr>
                        <tr><th scope="row">Ahmedabad</th><td>15</td><td>5</td><td>33%</td></tr>
                        <tr><th scope="row">Mumbai</th><td>15</td><td>5</td><td>33%</td></tr>
                        <tr><th scope="row">Kolkata</th><td>15</td><td>4</td><td>27%</td></tr>
                        <tr><th scope="row">Pune</th><td>15</td><td>4</td><td>27%</td></tr>
                        <tr><th scope="row">All cities, each agency counted once</th><td>101</td><td>35</td><td>35%</td></tr>
                    </tbody>
                </table>
            </div>
            <h3 id="fixed-vs-from">Fixed prices vs "from" prices</h3>
            <p>A fixed price is the commoner kind. Of the 111 rupee prices in our survey, 69 were fixed (62%), 34 were "starting from" figures and 8 were ranges. A "from" price tells you the floor, not what your project will cost. As a result, two agencies with the same "from" figure can send very different quotes once they see your brief. So a published price is where a conversation starts, and the written quote is what you compare.</p>

            <h2 id="website-cost">What does an Indian agency charge for a website?</h2>
            <p>An Indian agency website starts at a median of ₹15,000. Thirteen agencies showed rupee prices for building a website, 34 packages in all. Each agency's cheapest package started between ₹3,300 and ₹80,000. Across all 34 packages the median was ₹25,000, half of them fell between ₹14,999 and about ₹57,500, and the most expensive was ₹1,50,000.</p>
            <div className="blog-table" role="region" aria-label="Published website build prices from Indian agencies" tabIndex={0}>
                <table>
                    <caption>Published website build prices, 13 agencies, checked 29 and 30 October 2026</caption>
                    <thead>
                        <tr>
                            <th scope="col">Measure</th>
                            <th scope="col">Price</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Lowest starting price</th><td>₹3,300</td></tr>
                        <tr><th scope="row">Median starting price</th><td>₹15,000</td></tr>
                        <tr><th scope="row">Highest starting price</th><td>₹80,000</td></tr>
                        <tr><th scope="row">Median of all 34 packages</th><td>₹25,000</td></tr>
                        <tr><th scope="row">Middle half of all packages</th><td>₹14,999 to ₹57,499</td></tr>
                        <tr><th scope="row">Highest package</th><td>₹1,50,000</td></tr>
                    </tbody>
                </table>
            </div>
            <p>The cheapest packages are usually priced by page count: up to 5, 6 or 10 pages, a contact form and WhatsApp or Google Maps links. Four of the 13 agencies included a domain, and in most cases hosting, in a website package, usually for the first year. That makes the package look cheaper than it is, because <Link to="/blogs/website-cost-india">domain and hosting renewals</Link> start in year two. In addition, only 2 of the 13 agencies said their website price was one-time; the other 11 did not say.</p>
            <p>A quote is only comparable with another if both price the same job. With 13 agencies starting anywhere from ₹3,300 to ₹80,000, <Link to="/blogs/plan-a-business-website">plan the site and write a short brief</Link> before you ask. What a site involves, page by page, is on our <Link to="/services/website-design-development">website design and development</Link> page.</p>

            <h2 id="online-store-cost">What does an online store cost?</h2>
            <p>An online store starts at about ₹50,000 at the median. Eight agencies published a rupee price for an e-commerce site, 10 packages in all, and their starting prices ran from ₹20,000 to ₹2,67,750. The packages that list their contents include a product catalogue, cart, payment gateway and order management, and several also bundle a few months of maintenance. With only 8 agencies, though, the 95% confidence interval for that median is as wide as the range itself. Store platform fees and payment gateway charges come on top of any build price. What goes into a store build is on our <Link to="/services/ecommerce-solutions">e-commerce development</Link> page.</p>

            <h2 id="seo-cost">How much do Indian agencies charge for SEO?</h2>
            <p>Monthly SEO starts at a median of ₹15,000 a month. It is also the service agencies price most openly: fifteen agencies published monthly SEO prices in rupees, 37 packages in all. Their starting prices ran from ₹5,000 to ₹40,000 a month, and the median of all 37 packages was ₹25,000 a month. Most packages are sized by the number of target keywords. A cheaper one usually means fewer keywords, less content and fewer links, not the same work for less.</p>
            <Chart
                type="bar"
                title="Median starting price by service, in rupees"
                data={[
                    ['Online store build', 50000],
                    ['Website build', 15000],
                    ['SEO per month', 15000],
                    ['Social media monthly', 15000],
                    ['Ads management fee', 12000],
                ]}
                source="N&D Co. survey of agency websites, 29 October 2026"
                note="Starting price is each agency's cheapest published package for that service, in rupees, as shown on its own website: online stores 8 agencies, websites 13, SEO 15, social media 3, ads management 5. Ad spend is not included in ads management fees."
            />
            <p>A <Link to="/blogs/free-seo-audit-how-it-works">free SEO audit</Link> shows what a site needs before you pay ₹15,000 or more a month for anything. In Kolkata, where 4 of 15 agencies in our search showed a price, our <Link to="/locations/india/west-bengal/kolkata/seo">SEO in Kolkata</Link> page sets out local prices and what they buy. Our <Link to="/services/seo-services">SEO services</Link> page lists what each month of our own work covers.</p>

            <h2 id="social-and-ads-cost">What do social media and ads management cost?</h2>
            <p>Social media management starts at ₹15,000 a month at two of the three agencies that publish a rupee price; the third starts at ₹25,000, and the top package was ₹40,000 a month. The packages list how many posts or images a month go on which platforms, and how often you get a report. Three agencies are too few for a reliable median, so treat these figures as examples rather than a market rate.</p>
            <p>Ads management fees start at a median of ₹12,000. Five agencies showed a fee for managing Google or Meta ads, starting from ₹6,000 to ₹25,000, and 3 of the 5 said the ad budget is paid separately. Several did not say whether the fee is monthly. When you compare ads quotes, separate the management fee from the money spent on ads. Our <Link to="/services/social-media-management">social media management</Link> and <Link to="/services/digital-marketing">digital marketing</Link> pages show what a monthly package covers.</p>

            <h2 id="content-marketing-cost">What does a content marketing agency in India cost?</h2>
            <p>Published prices are rare here too, and they are in US dollars. The agencies above came from website and SEO searches, so on 27 November 2026 we read the websites of 27 Indian agencies on <a href="https://agencies.semrush.com/list/content-marketing/india/" target="_blank" rel="noopener noreferrer">Semrush's Agency Partners list for content marketing in India</a>. 21 sell content writing and 4 publish a price: $0.02 to $0.06 a word at one, monthly packages of $150, $320 and $450 at another, "from $299" a month at a third, and $4,500 to $24,000+ a month for enterprise B2B content at the fourth. None prices a single blog post. At $0.02 to $0.06 a word, a 1,500-word post comes to $30 to $90 before any extras; that is our arithmetic, not a quote from the agency.</p>
            <p>With four price lists, there is no market rate to quote, so ask every agency for the same thing: one post of a stated length, with the research, editing and number of revisions written down. The rows for all 27 agencies, with what each says about AI, revisions and ownership, are in <a href="/assets/data/content-writing-india-2026.csv" download>a CSV file (content-writing-india-2026.csv)</a>. What we write and our starting prices are on our <Link to="/services/content-creation">content creation</Link> page.</p>

            <h2 id="logo-and-branding-cost">Why are logo and branding prices so rarely published?</h2>
            <p>Logo and branding prices are almost never on agency websites. Only 1 of the 101 agencies listed a logo price in rupees (two packages, ₹15,000 and ₹33,000), and none listed a brand identity package in rupees; one listed brand identity in US dollars. Agencies that rank for website and SEO searches mostly sell branding as a quote-only extra. That leaves owners with no reference point, and the scope varies more than in any other service.</p>
            <p>A logo alone is a different job from a brand identity with colours, fonts and rules for using them, which we explain in <Link to="/blogs/logo-vs-brand-identity">logo vs brand identity</Link>. In our sample, the single rupee logo price ran from ₹15,000 to ₹33,000 across its two packages, so ask what each tier delivers. The deliverables of each are on our <Link to="/services/logo-design">logo design</Link> and <Link to="/services/brand-identity-design">brand identity design</Link> pages.</p>

            <h2 id="gst">Do agency prices include GST?</h2>
            <p>Usually you cannot tell whether an agency price includes GST. Of the 35 agencies that published prices, 6 said GST is added on top, none said their prices include it, and 29 said nothing. According to CBIC's <a href="https://cbic-gst.gov.in/hindi/pdf/central-tax-rate/Notification11-CGST-Annexure.pdf" target="_blank" rel="noopener noreferrer">scheme of classification of services</a>, web design and development falls under service code 998314:</p>
            <blockquote cite="https://cbic-gst.gov.in/hindi/pdf/central-tax-rate/Notification11-CGST-Annexure.pdf">
                <p>998314 Information technology design and development services</p>
                <cite>CBIC, Annexure: Scheme of Classification of Services</cite>
            </blockquote>
            <p>That code sits in heading 9983. According to <a href="https://www.gstcouncil.gov.in/sites/default/files/2024-02/11-rate_notification-cgst-01.04.2019.pdf" target="_blank" rel="noopener noreferrer">Notification 11/2017-Central Tax (Rate)</a>, the central tax on the services in that heading is 9%, and the state or union territory tax charged with it brings the total to 18%. The heading's line in the notification reads:</p>
            <blockquote cite="https://www.gstcouncil.gov.in/sites/default/files/2024-02/11-rate_notification-cgst-01.04.2019.pdf">
                <p>Other professional, technical and business services other than (i) above</p>
                <cite>Notification No. 11/2017-Central Tax (Rate), Heading 9983 (ii)</cite>
            </blockquote>
            <p>So a ₹15,000 website from a GST-registered agency costs ₹17,700 once 18% is added. Ask every agency to state the GST in its written quote. N&amp;D Co. is not registered for GST at present, so our prices are the amount you pay, as our <Link to="/terms">terms of service</Link> say.</p>

            <h2 id="compare-quotes">How to compare agency quotes</h2>
            <p>Compare agency quotes only after each one answers the same six questions in writing, because two quotes with the same price can cover very different work. In our sample, 34 of 111 rupee prices were "from" figures and 29 of 35 agencies said nothing about GST, so the published number alone rarely tells you the bill. Check that each quote answers these:</p>
            <ol>
                <li>Is the price fixed, a "from" price or an estimate?</li>
                <li>Is it one-time, monthly or yearly, and is there a minimum term?</li>
                <li>Is GST included or added?</li>
                <li>What exactly is included: pages, products, posts a month, keywords, revisions, delivery time?</li>
                <li>What renews, and at what price: domain, hosting, email, store platform, maintenance?</li>
                <li>For ads, how much of the monthly figure is the agency's fee and how much is ad spend?</li>
            </ol>
            <p>If you are hiring from outside India, our guide to <Link to="/blogs/outsource-web-development-india">outsourcing web development to India</Link> covers payments, hours and contracts. Agencies that resell work under their own name can see our <Link to="/white-label">white-label prices</Link>.</p>

            <h2 id="our-prices">Where our prices sit</h2>
            <p>Our own starting prices sit below each median above. We are an agency too: a website from ₹9,999, an online store from ₹14,999, SEO from ₹7,999 a month, social media management from ₹4,999 a month, ads management from ₹5,999 a month with ad spend separate, a logo from ₹2,999 and a brand identity from ₹9,999. Each is set in a written quote before work starts, and every tier is on our <Link to="/pricing">pricing page</Link>.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-website">How much does a website cost from an Indian agency?</h3>
            <p>A website from an Indian agency starts at a median of ₹15,000, among the 13 agencies in our October 2026 survey that published a rupee price. Their cheapest packages ran from ₹3,300 to ₹80,000. Half of all 34 packages cost between ₹14,999 and ₹57,499.</p>
            <h3 id="q-seo">How much does SEO cost per month in India?</h3>
            <p>SEO from an Indian agency starts at a median of ₹15,000 a month, among the 15 agencies in our survey that published rupee prices. Starting prices ran from ₹5,000 to ₹40,000 a month, and the median of all 37 packages was ₹25,000 a month.</p>
            <h3 id="q-gst">Do Indian agency prices include GST?</h3>
            <p>Most agency websites do not say. Of the 35 agencies in our survey that published prices, 6 said GST is added and 29 said nothing. Web design and development carries 18% GST, so a ₹15,000 quote from a registered agency becomes ₹17,700.</p>
            <h3 id="q-why-no-price">Why do most Indian agencies not show prices?</h3>
            <p>We did not ask the agencies, so we can only report what their websites show. 66 of the 101 sites we could read had no price at all and asked visitors to call, fill in a form or book a meeting. The rest mostly showed "from" prices or package tables.</p>
            <h3 id="q-data">Can I use this data?</h3>
            <p>Yes. The 192 price rows are in our CSV, licensed CC BY 4.0, with agencies numbered rather than named. If you use the figures, please link to this page as the source. We plan to repeat the same 16 searches once a year.</p>

            <h2 id="download">Download the data</h2>
            <p>The full dataset is <a href="/assets/data/agency-prices-india-2026.csv" download>a CSV file (agency-prices-india-2026.csv)</a>, one row per published price, 192 rows in all. According to that file, 111 of the rows are rupee prices and 81 are in other currencies; each row has the city searched, service, billing period, price basis, amount and GST wording. Agencies are numbered, not named. If you use the figures, please link to this page as the source.</p>
        </>
    );
}
`;export{e as default};