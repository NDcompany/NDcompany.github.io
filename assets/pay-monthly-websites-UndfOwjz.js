var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>Pay monthly websites have a median starting price of $150 a month on the 85 plans we found in US dollars, and £50 on the 38 plans in pounds. Most ask for nothing upfront. The part to read twice is ownership: 47% of the plans don't say on the pages we read who owns the website, and of those that do, 38% leave it with the agency. We collected the plans in December 2026, and the figures are in <a href="/assets/data/pay-monthly-website-prices-2026.csv" download>our open data file</a>.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>Half of the US dollar plans start between $99 and $200 a month. Half of the plans in pounds start between £39 and £99.</li>
                    <li>73% of the dollar plans that mention an upfront fee charge none.</li>
                    <li>Over three years, setup fee included, the median dollar plan adds up to $5,400.</li>
                    <li>Only 14 of the 149 plans say the client owns the site from the start.</li>
                    <li>87% include hosting, and 63% include changes to the content.</li>
                </ul>
            </Callout>

            <h2 id="what">What is a pay monthly website?</h2>
            <p>A pay monthly website is a site that an agency designs and builds for a monthly fee, not for one larger payment at the start. The fee usually covers hosting and small changes as well. You may also see it sold as a website subscription, website as a service or website rental.</p>
            <p>It is different from a care plan, where you already own a site and pay someone to look after it. It is also different from paying in instalments, where the payments end and the site is yours. We left both of those out of the figures.</p>

            <h2 id="cost">How much do pay monthly websites cost?</h2>
            <p>The table shows the lowest monthly price each agency lists. "Middle half" leaves out the cheapest and dearest quarter of the plans in <a href="/assets/data/pay-monthly-website-prices-2026.csv" download>our December 2026 sample</a>.</p>
            <div className="blog-table" role="region" aria-label="Pay monthly website prices by currency" tabIndex={0}>
                <table>
                    <caption>Lowest listed price of a pay monthly website, December 2026</caption>
                    <thead>
                        <tr><th scope="col">Plans priced in</th><th scope="col">Median a month</th><th scope="col">Middle half</th><th scope="col">No upfront fee</th><th scope="col">Plans</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">US dollars</th><td>$150</td><td>$99 to $200</td><td>72.9% of 70</td><td>85</td></tr>
                        <tr><th scope="row">Pounds</th><td>£50</td><td>£39 to £99</td><td>67.7% of 31</td><td>38</td></tr>
                    </tbody>
                </table>
            </div>
            <Chart
                type="bar"
                unit="%"
                title="Where US dollar plans start, a month"
                data={[
                    ['Under $50', 14.1],
                    ['$50 to $99', 23.5],
                    ['$100 to $199', 34.1],
                    ['$200 or more', 28.2],
                ]}
                source="N&D Co. reading of 85 plans, December 2026"
                sourceUrl="/assets/data/pay-monthly-website-prices-2026.csv"
            />
            <p>The cheapest dollar plan was $16 a month and the dearest started at $500. In pounds the range was £14.99 to £500. Check what a very low price buys, because some of the cheapest plans use ready-made templates. Where a dollar plan gives a page count for its lowest tier, it is most often five (28 of the 50 that say, in <a href="/assets/data/pay-monthly-website-prices-2026.csv" download>the same data</a>).</p>

            <h2 id="monthly-vs-one-time">Pay monthly vs paying once: which costs less?</h2>
            <p>Paying once is usually cheaper if you keep the site for a few years. The monthly plan costs less on day one. This is what the dollar plans add up to, with any setup fee included, for the 69 plans in <a href="/assets/data/pay-monthly-website-prices-2026.csv" download>our sample</a> that state both amounts.</p>
            <div className="blog-table" role="region" aria-label="Total paid for a pay monthly website over time" tabIndex={0}>
                <table>
                    <caption>Total paid on a US dollar plan, setup fee included, 69 plans</caption>
                    <thead>
                        <tr><th scope="col">After</th><th scope="col">Median total</th><th scope="col">Middle half</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">1 year</th><td>$1,800</td><td>$1,188 to $2,400</td></tr>
                        <tr><th scope="row">2 years</th><td>$3,600</td><td>$2,376 to $4,800</td></tr>
                        <tr><th scope="row">3 years</th><td>$5,400</td><td>$3,564 to $7,200</td></tr>
                    </tbody>
                </table>
            </div>
            <p>For comparison, the median one-time package was $1,632 in <Link to="/blogs/whats-included-in-a-website-package">our study of 252 website packages</Link>. That is about 11 months of a $150 plan. The two aren't the same purchase, though. With the one-time site you still pay for hosting, updates and changes, and <Link to="/blogs/website-maintenance-cost">our website maintenance prices</Link> show what those cost.</p>
            <p>A monthly plan makes sense when cash is tight, when you want someone else to do every small change, or when you aren't sure the business will still be running next year. If you expect to keep the site for three years or more, ask for a one-time price too and compare the totals.</p>

            <h2 id="ownership">Who owns a pay monthly website?</h2>
            <p>Often not you, at least at first. 79 of the 149 plans in all currencies in <a href="/assets/data/pay-monthly-website-prices-2026.csv" download>our sample</a> answer the question on their website. This is what they say.</p>
            <Chart
                type="bar"
                unit="%"
                title="Who owns the site, 79 plans"
                data={[
                    ['Client, after a condition', 44.3],
                    ['Agency keeps it', 38],
                    ['Client, from the start', 17.7],
                ]}
                source="N&D Co. reading of 149 plans, December 2026"
                sourceUrl="/assets/data/pay-monthly-website-prices-2026.csv"
                note="The condition is a minimum term, a number of payments or a buyout fee. The other 70 plans don't say on the pages we read."
            />
            <p>Paying for the work doesn't settle it. In the UK, according to the <a href="https://www.gov.uk/guidance/ownership-of-copyright-works" target="_blank" rel="noopener noreferrer">Intellectual Property Office</a>, copyright in work you commission starts with the person who made it:</p>
            <blockquote cite="https://www.gov.uk/guidance/ownership-of-copyright-works">
                <p>"the person or organisation that created the work and not you the commissioner, unless you otherwise agree it in writing"</p>
                <p><cite>Intellectual Property Office</cite>, <a href="https://www.gov.uk/guidance/ownership-of-copyright-works" target="_blank" rel="noopener noreferrer">Ownership of copyright works</a></p>
            </blockquote>
            <p>In the United States a transfer has to be on paper as well. According to <a href="https://www.copyright.gov/title17/92chap2.html" target="_blank" rel="noopener noreferrer">section 204 of the Copyright Act</a>, it is not valid unless it</p>
            <blockquote cite="https://www.copyright.gov/title17/92chap2.html">
                <p>"is in writing and signed by the owner of the rights conveyed"</p>
                <p><cite>United States Code</cite>, title 17, <a href="https://www.copyright.gov/title17/92chap2.html" target="_blank" rel="noopener noreferrer">chapter 2, section 204</a></p>
            </blockquote>
            <p>So a sales page that says "it's yours" is a start, and the contract is what counts. If a lot depends on the site, let a lawyer read the contract. This post is not legal advice.</p>

            <h2 id="stop-paying">What happens when you stop paying?</h2>
            <p>On a plan where the agency keeps the site, it goes offline and you start again somewhere else. Some of the plans we read say the site runs on the agency's own platform and can't be moved. Others hand over a copy once you have paid for 12 or 24 months, or sell it to you for a fee.</p>
            <p>The domain name matters more than the site. A lost site can be rebuilt, but a lost address takes your email and your Google results with it. According to <a href="https://www.icann.org/resources/pages/benefits-2013-09-16-en" target="_blank" rel="noopener noreferrer">ICANN</a>, which coordinates the domain name system, the registered holder has the right to see the registration agreement at any time. Make sure that holder is you. Register the domain in your own account and give the agency access to it.</p>

            <h2 id="contract">How long is the contract?</h2>
            <p>Of the 63 dollar plans in <a href="/assets/data/pay-monthly-website-prices-2026.csv" download>our data</a> that state a term, 41.3% ask for 12 months, 38.1% have no minimum and 9.5% ask for 24 months. In pounds it is 45.5%, 36.4% and 15.2% of the 33 plans that say. A plan with no minimum is easy to leave, but check what you leave with: "cancel anytime" often sits next to "the site stays with us".</p>

            <h2 id="ask">What should you ask before you sign?</h2>
            <ol>
                <li>Who owns the design, the text and the code on the day I cancel?</li>
                <li>Can I move the site to another host, and what does that cost?</li>
                <li>Is the domain registered in my name and in my account?</li>
                <li>What is the minimum term, and does it renew by itself?</li>
                <li>How many changes a month are included, and how fast are they done?</li>
                <li>Can the price go up, and how much notice do I get?</li>
                <li>What would the same site cost as a one-time project?</li>
            </ol>
            <p>Get the answers in the contract, not only in an email. If you want to see what one-time work costs with us, our starting prices are on the <Link to="/services/website-design-development">website design and development</Link> page.</p>

            <h2 id="our-methodology">Our methodology</h2>
            <p>In December 2026 we looked through pages from about 35,000 agency websites that we knew from earlier studies, in two rounds. A script kept pages with words such as "pay monthly" or "no upfront" close to a monthly price. After that we opened the pricing, FAQ and terms pages of each site that seemed to sell such a plan.</p>
            <p>Two AI models read those pages separately and answered the same questions about price, setup fee, term and ownership. We settled every answer they disagreed on, checked prices against the page text, and removed care plans, instalments, marketing retainers and copies of the same company. That left 149 plans, one for each agency: 87 priced in US dollars, 40 in pounds and 22 in another currency or none. Two in dollars and two in pounds say the plan exists but give no price.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read public pages only. Our crawler names itself, obeys robots.txt and fills in no forms. No agency is named here or in the data file, and every group in it has at least 30 plans. We build websites for a one-time price, so we have an interest in the subject. Our own prices are not in the sample.</p>
            <h3 id="limitations">Limitations of this data</h3>
            <ul>
                <li>This is not a random sample. Agencies that put a price online may be cheaper than those that quote on request.</li>
                <li>The 95% confidence interval for the median monthly price is $120 to $150 in dollars and £47.50 to £77 in pounds. For "agency keeps it" it is 28.1% to 49.0% of the plans that say. The others are in <a href="/assets/data/pay-monthly-website-prices-2026.csv" download>the CSV</a>.</li>
                <li>A few agencies use the same starter kit, and their $150 or $175 plans look alike. Without all plans at those two prices with no setup fee, the dollar median would be $137.</li>
                <li>"Doesn't say" means not on the pages we read. The contract may say it.</li>
                <li>A price in dollars doesn't mean a US company, and we compare prices within one currency only.</li>
            </ul>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-worth">Are pay monthly websites worth it?</h3>
            <p>They can be, for a new business that needs a site now and can't pay for one at once. After about a year you have paid roughly what a one-time site costs, so the plan has to earn its fee through hosting, changes and support.</p>
            <h3 id="q-free">Is a website with no upfront cost really free to start?</h3>
            <p>Usually yes, but you commit to the payments. 51 of the 70 dollar plans in <a href="/assets/data/pay-monthly-website-prices-2026.csv" download>our sample</a> that mention an upfront fee charge none. Where there is one, look at the first-year total and not at the monthly price.</p>
            <h3 id="q-buy">Can I buy the website later?</h3>
            <p>Often. 35 of the 79 plans in <a href="/assets/data/pay-monthly-website-prices-2026.csv" download>our data</a> that talk about ownership give it to the client after a term, a number of payments or a buyout fee. Ask for the amount and the date in writing before you start.</p>
            <h3 id="q-seo">Will changing provider hurt my Google results?</h3>
            <p>It can if the page addresses change or the old site goes offline before the new one is up. Keep the same domain and the same addresses where you can, and redirect the rest. <Link to="/blogs/redirect-map-site-migration">Our guide to a redirect map</Link> shows how.</p>
        </>
    );
}
`;export{e as default};