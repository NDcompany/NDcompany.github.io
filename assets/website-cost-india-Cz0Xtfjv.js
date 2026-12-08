var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>A website in India costs two things: the build, paid once, and the running costs, paid every year. With us the build is ₹9,999 for a landing page or small brochure site, ₹19,999 for a multi-page business site, and from ₹29,999 for an online store or web application. On top of that you pay for a domain (₹899 to ₹1,499 a year at renewal for .in and .com) and hosting (₹289 to ₹649 a month at renewal on Hostinger's three main plans). Business email and payment gateway fees come on top if you need them. Most third-party prices are listed before GST, which adds 18%.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>Build: ₹9,999, ₹19,999 or from ₹29,999 with us, set in a written quote before work starts. Our <Link to="/pricing">pricing page</Link> lists every service.</li>
                    <li>Domains and hosting are cheap in year one and cost more from year two. Price the renewal, not the ₹1 or ₹69 headline.</li>
                    <li>Hostinger's ₹69 a month hosting needs 48 months paid upfront and renews at ₹289 a month.</li>
                    <li>Online payments cost a 2% platform fee plus GST on that fee through Razorpay's standard pricing, according to <a href="https://razorpay.com/pricing/" target="_blank" rel="noopener noreferrer">Razorpay's pricing page</a>.</li>
                    <li>A 0.4% charge on UPI payments above ₹2,000 to merchants was announced in a <a href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2310586&reg=48&lang=1" target="_blank" rel="noopener noreferrer">government release of September 2026</a>, with small merchants left out.</li>
                    <li>WordPress, WooCommerce and SSL certificates from Let's Encrypt are free. Your time, content and the people who build the site are what cost money.</li>
                </ul>
            </Callout>

            <h2 id="what-the-build-costs">What the build costs</h2>
            <p>The build costs ₹9,999 to ₹29,999 and up with us, paid once. It is the design and development work: page layouts, the content management system, forms, the store if there is one, on-page SEO and the launch. These are our starting prices for clients in India; your quote sets the final price in writing before any work starts.</p>
            <div className="blog-table" role="region" aria-label="N&D Co. website build prices in India" tabIndex={0}>
                <table>
                    <caption>Our website build prices in India, December 2026</caption>
                    <thead>
                        <tr>
                            <th scope="col">Plan</th>
                            <th scope="col">Price</th>
                            <th scope="col">What it is</th>
                            <th scope="col">Delivery</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <th scope="row">Starter</th>
                            <td>₹9,999</td>
                            <td>A landing page or small brochure site, custom designed, with a contact form and on-page SEO basics</td>
                            <td>1 to 2 weeks</td>
                        </tr>
                        <tr>
                            <th scope="row">Business</th>
                            <td>₹19,999</td>
                            <td>A multi-page site on WordPress, Shopify or another CMS, with a blog, two to three revision rounds and one year of hosting and domain included</td>
                            <td>2 to 4 weeks</td>
                        </tr>
                        <tr>
                            <th scope="row">Custom</th>
                            <td>from ₹29,999</td>
                            <td>An online store or web application with payments, accounts or integrations</td>
                            <td>4 to 6 weeks</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <p>A dedicated store with a large catalogue has its own <Link to="/services/ecommerce-solutions">e-commerce development</Link> packages, from ₹14,999 for a Shopify or WooCommerce store. The full list of what each website plan includes is on the <Link to="/services/website-design-development">website design and development</Link> page.</p>
            <p>Three things move the build price most: how many pages or products there are, who writes the content, and what the site has to do beyond showing information. That means taking payments, booking appointments or connecting to other software. If you <Link to="/blogs/plan-a-business-website">plan the site before you ask for quotes</Link>, every provider prices the same job and you can compare them.</p>
            <p>For what other agencies publish, our <Link to="/locations/india/west-bengal/kolkata">Kolkata page</Link> lists the website prices of 11 Kolkata agencies we checked on 4 December 2026: a median starting price of ₹7,990.</p>

            <h2 id="domain-name">Domain name: cheap in year one, then the renewal</h2>
            <p>A .in domain renews at ₹899 a year and a .com at ₹1,499 at Hostinger, after a ₹1 first year. The renewal is the price you will pay every year after that.</p>
            <div className="blog-table" role="region" aria-label="Domain prices in India at Hostinger" tabIndex={0}>
                <table>
                    <caption>.in and .com prices at Hostinger India, checked 5 December 2026</caption>
                    <thead>
                        <tr>
                            <th scope="col">Domain</th>
                            <th scope="col">First year</th>
                            <th scope="col">Renewal, per year</th>
                            <th scope="col">Condition</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <th scope="row"><a href="https://www.hostinger.com/in/tld/in-domain" target="_blank" rel="noopener noreferrer">.in</a></th>
                            <td>₹1</td>
                            <td>₹899</td>
                            <td>Best value on a 3-year term; prices without GST</td>
                        </tr>
                        <tr>
                            <th scope="row"><a href="https://www.hostinger.com/in/tld/com-domain" target="_blank" rel="noopener noreferrer">.com</a></th>
                            <td>₹1</td>
                            <td>₹1,499</td>
                            <td>Best value on a 3-year term; prices without GST</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <p>Register the domain in your business's name, not your developer's, so you can move the site later.</p>

            <h2 id="hosting">Hosting: the long prepaid term and the renewal price</h2>
            <p>Shared hosting costs ₹289 to ₹649 a month at renewal on Hostinger's plans. The low monthly prices in the adverts are introductory: they need a long term paid upfront, and the plan renews at a higher monthly price.</p>
            <Chart
                type="column"
                title="Hostinger India web hosting, rupees per month"
                series={[
                    { name: 'Introductory, 48 months paid upfront', data: [['Single', 69], ['Premium', 139], ['Unlimited', 199]] },
                    { name: 'Renewal', data: [['Single', 289], ['Premium', 449], ['Unlimited', 649]] },
                ]}
                source="Hostinger India, web hosting plans, checked 5 December 2026"
                sourceUrl="https://www.hostinger.com/in/web-hosting"
                note="Monthly prices in rupees without GST. The introductory price needs a 48-month term paid upfront, for example ₹3,312 for Single."
            />
            <p>For a business site, budget for the renewal price from the year the introductory term ends. A slow host also costs you in a way that is not on the invoice. Google reports how fast your pages load for real visitors, and our guide to <Link to="/blogs/core-web-vitals-explained">Core Web Vitals</Link> explains how to check it.</p>

            <h2 id="online-store">Shopify vs WooCommerce: what an online store adds</h2>
            <p>Shopify charges a monthly plan fee, and WooCommerce has none. According to <a href="https://www.shopify.com/in/pricing" target="_blank" rel="noopener noreferrer">Shopify's India pricing page</a>, paying yearly, Basic is ₹1,499 a month, Grow ₹5,599 and Advanced ₹22,680, with no setup fees. If you take payments through a third-party gateway instead of Shopify's own, Shopify adds a transaction fee: 2% on Basic, 1% on Grow and 0.6% on Advanced.</p>
            <p>WooCommerce is the free alternative on WordPress. Its plugin directory listing puts it plainly:</p>
            <blockquote cite="https://wordpress.org/plugins/woocommerce/">
                <p>"This plugin is free but offers additional paid commercial upgrades or support."</p>
                <p><cite>WordPress.org plugin directory</cite>, <a href="https://wordpress.org/plugins/woocommerce/" target="_blank" rel="noopener noreferrer">WooCommerce</a></p>
            </blockquote>
            <p>WordPress itself is free to download from <a href="https://wordpress.org/download/" target="_blank" rel="noopener noreferrer">WordPress.org</a>. A WooCommerce store has no platform fee, but it needs hosting that can carry it, and any paid extensions you choose.</p>

            <h2 id="payment-fees">Payment gateway fees, and what changed for UPI</h2>
            <p>Every online payment costs a fee, usually 2% plus GST through a gateway. According to <a href="https://razorpay.com/pricing/" target="_blank" rel="noopener noreferrer">Razorpay's pricing page</a>, its standard platform fee is 2% plus GST per successful domestic transaction, with 3% on international cards and no setup or annual maintenance fee. Its UPI answer says the bank charge (MDR) on standard UPI payments is zero, but the 2% platform fee still applies.</p>
            <p>The rules for UPI itself changed in September 2026. A Gazette notification of 14 September 2026 bars any charge by a bank or system provider on payments by RuPay debit card or by UPI "upto Rs. 2,000" (<a href="https://egazette.gov.in/WriteReadData/2026/276170.pdf" target="_blank" rel="noopener noreferrer">Gazette of India, S.O. 5067(E)</a>). The government's release of the next day set the charge above that line:</p>
            <blockquote cite="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2310586&reg=48&lang=1">
                <p>"A nominal MDR of 0.4% will apply only to P2M transactions above ₹2,000."</p>
                <p><cite>Press Information Bureau</cite>, <a href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2310586&reg=48&lang=1" target="_blank" rel="noopener noreferrer">release of 15 September 2026</a></p>
            </blockquote>
            <p>The same release caps the charge at ₹300 for payments of ₹75,000 and above. Small merchants receiving up to ₹1 lakh a month through UPI QR codes keep zero MDR.</p>
            <p>According to the <a href="https://financialservices.gov.in/sites/default/files/2026-09/FAQs---Merchant-Discount-Rate--MDR--on-Select-UPI--P2M--Transactions_0.pdf" target="_blank" rel="noopener noreferrer">Department of Financial Services FAQ</a> of 15 September 2026, the framework takes effect from 15 October 2026. If you sell items above ₹2,000, ask your gateway whether the charge applies to your account before you price them.</p>

            <h2 id="free-parts">The parts that are free</h2>
            <p>The security certificate and the WordPress software cost nothing.</p>
            <ul>
                <li><strong>SSL certificate.</strong> Let's Encrypt is "a nonprofit providing free TLS certificates" (<a href="https://letsencrypt.org/" target="_blank" rel="noopener noreferrer">Let's Encrypt</a>), and most hosts install one for you. Nobody should charge you for a basic certificate.</li>
                <li><strong>WordPress and WooCommerce.</strong> Both are free software. You pay for the work, the hosting and any paid themes or extensions.</li>
            </ul>

            <h2 id="business-email">Business email</h2>
            <p>An address at your own domain needs a paid mailbox service, about ₹270 per user a month. That is Google Workspace's Starter plan in India; the page says the price "does not include tax" (<a href="https://workspace.google.com/intl/en_in/pricing" target="_blank" rel="noopener noreferrer">Google Workspace India pricing</a>).</p>

            <h2 id="gst">GST: who adds it and when</h2>
            <p>A GST-registered agency adds 18% to a website quote. Web design and development is "information technology design and development services", service code 998314 (<a href="https://cbic-gst.gov.in/hindi/pdf/central-tax-rate/Notification11-CGST-Annexure.pdf" target="_blank" rel="noopener noreferrer">CBIC's scheme of classification of services</a>). It is taxed at 9% central tax plus 9% state tax (<a href="https://www.gstcouncil.gov.in/sites/default/files/2024-02/11-rate_notification-cgst-01.04.2019.pdf" target="_blank" rel="noopener noreferrer">Notification 11/2017-Central Tax (Rate)</a>).</p>
            <p>A service provider must register for GST once its turnover in a financial year exceeds ₹20 lakh, or ₹10 lakh in special category states (<a href="https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter6/section22_v1.00.html" target="_blank" rel="noopener noreferrer">CGST Act, section 22</a>). The hosting, domain and email prices above are also before GST. N&amp;D Co. is not registered for GST at present, so our prices are the amount you pay, as our <Link to="/terms">terms of service</Link> say.</p>

            <h2 id="do-it-yourself">Doing it yourself with a website builder</h2>
            <p>A website builder costs less in cash and more in your time. Squarespace bundles hosting, templates and the editor in one subscription: its Basic plan is ₹630 a month paid annually in India, with a 2% transaction fee on its online store (<a href="https://www.squarespace.com/pricing" target="_blank" rel="noopener noreferrer">Squarespace pricing</a>). The real cost is the time to design, write and maintain the site, and the limits of the template.</p>

            <h2 id="two-year-example">Example: a business website over two years</h2>
            <p>A business website with one email user costs about ₹23,239 in year one and ₹10,127 in year two, before GST on third-party items. The example takes our Business plan with one Google Workspace user, at the published prices above. Year one includes hosting and a domain in our price; from year two you pay them at the provider's renewal rate.</p>
            <div className="blog-table" role="region" aria-label="Example two-year cost of a business website in India" tabIndex={0}>
                <table>
                    <caption>A business website with one email user, first two years</caption>
                    <thead>
                        <tr>
                            <th scope="col">Item</th>
                            <th scope="col">Year one</th>
                            <th scope="col">Year two</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <th scope="row">Build (our Business plan)</th>
                            <td>₹19,999</td>
                            <td>none</td>
                        </tr>
                        <tr>
                            <th scope="row">Hosting (Hostinger Premium at renewal, ₹449 a month)</th>
                            <td>included</td>
                            <td>₹5,388 plus GST</td>
                        </tr>
                        <tr>
                            <th scope="row">.com domain (Hostinger renewal)</th>
                            <td>included</td>
                            <td>₹1,499 plus GST</td>
                        </tr>
                        <tr>
                            <th scope="row">Google Workspace Starter, one user</th>
                            <td>₹3,240 plus GST</td>
                            <td>₹3,240 plus GST</td>
                        </tr>
                        <tr>
                            <th scope="row">Total before GST on third-party items</th>
                            <td>₹23,239</td>
                            <td>₹10,127</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <p>A store adds its platform fee (Shopify Basic is ₹17,988 a year at ₹1,499 a month paid yearly) and payment fees on every sale. Updates, security fixes and changes after the support window are extra unless a maintenance package covers them.</p>

            <h2 id="compare-quotes">How to compare website quotes</h2>
            <p>Compare quotes only once they describe the same job. Check these five things:</p>
            <ul>
                <li>Check that each quote names the same pages, features and number of revision rounds.</li>
                <li>Ask whether hosting, the domain and email are included, for how long, and what they renew at.</li>
                <li>Ask whether the price includes GST, and whether the provider is registered.</li>
                <li>Ask who owns the domain, the accounts and the final files once you have paid.</li>
                <li>Get the price, the deliverables and the payment schedule in writing before you pay an advance.</li>
            </ul>
            <p>Hiring a freelancer instead? Our <Link to="/resources/freelancer-scam-red-flags">freelancer scam red flags checklist</Link> lists the warning signs to check before you pay. If you want a figure for your own site, our <Link to="/pricing">pricing page</Link> has every starting price, and a short brief through our contact form gets you a written quote.</p>

            <h2 id="how-we-priced-it">Our methodology</h2>
            <p>Every third-party price here comes from the provider's own page or the government's own notice, linked where it is used. We first checked them on 25 October 2026 and read every page again with a script on 5 December 2026. Our own prices come from our service pages and are the rupee prices a visitor in India sees.</p>
            <h3 id="limitations">Limitations of this guide</h3>
            <p>Hosting and domain prices change often, and many are sale prices. Some pages could not be read again on 5 December, so we removed their figures: BigRock, Bluehost India and GoDaddy India refused our requests, and Zoho's mail prices load only in a browser. NPCI's website could not be reached, so its October notice on the UPI charge's start date is no longer cited.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-small-business">How much does a website cost for a small business in India?</h3>
            <p>With us, ₹9,999 for a landing page, ₹19,999 for a multi-page business site and from ₹29,999 for a store or web application. After the first year, add the domain renewal, hosting at its renewal price and email, roughly ₹10,000 a year for a typical business site.</p>
            <h3 id="q-yearly">What are the yearly costs of a website in India?</h3>
            <p>A .in domain renews at ₹899 and a .com at ₹1,499 a year at Hostinger. Shared hosting renews at ₹289 to ₹649 a month on Hostinger's three main plans. Email is about ₹270 per user a month on Google Workspace Starter, and all of these are before GST.</p>
            <h3 id="q-gst">Is GST charged on website development?</h3>
            <p>Yes, if the provider is registered for GST: website design and development is taxed at 18%, 9% central and 9% state tax, under <a href="https://www.gstcouncil.gov.in/sites/default/files/2024-02/11-rate_notification-cgst-01.04.2019.pdf" target="_blank" rel="noopener noreferrer">Notification 11/2017</a>. A provider must register once its yearly turnover passes ₹20 lakh, or ₹10 lakh in special category states.</p>
            <h3 id="q-upi">Is there a charge on UPI payments for an online store?</h3>
            <p>The government <a href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2310586&reg=48&lang=1" target="_blank" rel="noopener noreferrer">announced</a> a 0.4% charge on UPI payments to merchants above ₹2,000, capped at ₹300, with small merchants exempt. Gateways such as Razorpay also charge their own platform fee on UPI, so check your gateway's rate.</p>
            <h3 id="q-free">Can I make a website for free in India?</h3>
            <p>The software can be free: WordPress, WooCommerce and Let's Encrypt certificates cost nothing. You still pay for a domain and hosting, and for your own time or a developer's to design, write and maintain the site.</p>
        </>
    );
}
`;export{e as default};