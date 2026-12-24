var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>Google Ads management cost depends on how much you spend on ads. At $1,000 a month of ad spend, the listed fee has a median of $350. At $5,000 it is $750, and at $10,000 it is $1,000. The fee comes on top of what you pay Google. We read the fees that 95 agencies and consultants publish in US dollars, 243 plans in all, in December 2026. The figures are in <a href="/assets/data/google-ads-management-fees-2026.csv" download>our open data file</a>.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>The cheapest plan on each website has a median of $399 a month. Half of them cost between $299 and $500.</li>
                    <li>On a $1,000 ad budget the median fee equals 35% of the budget. On a $10,000 budget it equals 10%.</li>
                    <li>The usual advice that a fee is 10% to 20% of ad spend doesn't fit small budgets. At $1,000 a month, 47 of 51 websites charge more than 20%.</li>
                    <li>Of the 39 websites that state a setup fee, 6 charge none. The median across all 39 is $200.</li>
                </ul>
            </Callout>

            <h2 id="cost">How much does Google Ads management cost per month?</h2>
            <p>Most agencies set the fee by ad budget, so we worked out what each website would charge at four budgets. The median is the middle fee, and "middle half" leaves out the cheapest and dearest quarter. The sample is <a href="/assets/data/google-ads-management-fees-2026.csv" download>our December 2026 reading</a>.</p>
            <div className="blog-table" role="region" aria-label="Monthly Google Ads management fee by ad budget" tabIndex={0}>
                <table>
                    <caption>Listed management fees in US dollars, December 2026</caption>
                    <thead>
                        <tr><th scope="col">Ad budget a month</th><th scope="col">Median fee</th><th scope="col">Middle half</th><th scope="col">You pay in total</th><th scope="col">Websites</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">$1,000</th><td>$350</td><td>$299 to $499</td><td>$1,350</td><td>51</td></tr>
                        <tr><th scope="row">$2,500</th><td>$499.50</td><td>$399 to $600</td><td>$2,999.50</td><td>52</td></tr>
                        <tr><th scope="row">$5,000</th><td>$750</td><td>$599.25 to $874.25</td><td>$5,750</td><td>46</td></tr>
                        <tr><th scope="row">$10,000</th><td>$1,000</td><td>$999 to $1,500</td><td>$11,000</td><td>37</td></tr>
                    </tbody>
                </table>
            </div>
            <p>The total is the budget plus the median fee, before any setup fee or tax. Not every website says which budgets a plan covers, so each row has fewer than 95 websites (<a href="/assets/data/google-ads-management-fees-2026.csv" download>data file</a>).</p>

            <h2 id="share">Is 10% to 20% of ad spend a normal fee?</h2>
            <p>For larger budgets, yes. According to <a href="https://agencyanalytics.com/blog/ppc-pricing" target="_blank" rel="noopener noreferrer">AgencyAnalytics' guide to PPC pricing</a>, a percentage fee typically runs from 10% to 20% of monthly ad spend. The listed fees match that from about $2,500 a month upwards. Below it they don't.</p>
            <Chart
                type="bar"
                unit="%"
                title="Median fee as a share of ad spend"
                data={[
                    ['$1,000 budget', 35],
                    ['$2,500 budget', 20],
                    ['$5,000 budget', 15],
                    ['$10,000 budget', 10],
                ]}
                source="N&D Co. reading of 95 websites with listed fees, December 2026"
                sourceUrl="/assets/data/google-ads-management-fees-2026.csv"
            />
            <p>The reason is simple. A small account still needs keywords, ads, conversion tracking and a monthly report, so few agencies will go far below $300. At $1,000 a month, 47 of 51 websites charge more than 20% of the budget. At $5,000 only 6 of 46 do (<a href="/assets/data/google-ads-management-fees-2026.csv" download>data file</a>).</p>
            <p>So check what your sales can carry before you sign. With $1,000 of ads and a $350 fee, the ads have to earn back $1,350. If they can't, you have three options: run one small campaign yourself, pay for a one-time setup, or put the money into your website first. We compare the last choice in <Link to="/blogs/seo-or-google-ads-first">SEO or Google Ads first</Link>.</p>

            <h2 id="flat-or-percentage">Flat fee vs percentage of ad spend</h2>
            <p>Flat fees are far more common on these price pages. Of the 95 websites, 79 list only flat fees and 16 use a percentage in at least one plan (counts from <a href="/assets/data/google-ads-management-fees-2026.csv" download>the same sample</a>). Many of the flat fees still go up in steps as the budget grows.</p>
            <p>A percentage plan often has a minimum. "15% of ad spend, minimum $300" means a $1,000 budget pays $300, not $150. Ask for the minimum first, because on a small budget that is your real price.</p>
            <p>A percentage also means the agency earns more when you spend more. That is fine if sales grow too, so agree on who can raise the budget and get it in writing.</p>

            <h2 id="setup-fee">How much is a Google Ads setup fee?</h2>
            <p>The median is $200 for the cheapest plan, counting the 6 websites that charge nothing. Half of the 39 fall between $164.50 and $373.50 (<a href="/assets/data/google-ads-management-fees-2026.csv" download>data file</a>). The other 56 websites don't state one on the pages we read, which isn't the same as free. Ask.</p>
            <p>A fair setup fee pays for work you keep: the account in your name, conversion tracking, keyword lists and the first ads.</p>

            <h2 id="copied">Why do some PPC packages look the same?</h2>
            <p>Because some of them are. Seven websites in our crawl print the same four setup fees, $200, $350, $500 and $750, for the same four plan sizes. Several also share the limits on ad groups and the ten-day free trial.</p>
            <p>A copied price list doesn't prove bad work, but it tells you nothing about who will run your account. Ask to speak to that person, and ask what they would change first.</p>

            <h2 id="ask">What to ask before you hire a Google Ads agency</h2>
            <p>Google sets rules for anyone who sells its ads, and they help you here. According to <a href="https://support.google.com/adspolicy/answer/16489093?hl=en" target="_blank" rel="noopener noreferrer">Google's transparency requirements</a>, an agency that charges a management fee must tell new customers in writing before the first purchase and show the fee on every invoice. When it reports what your ads cost, it must:</p>
            <blockquote cite="https://support.google.com/adspolicy/answer/16489093?hl=en">
                <p>"report the exact amount charged by Google, exclusive of any fees that you charge"</p>
                <p><cite>Google Advertising Policies Help</cite>, <a href="https://support.google.com/adspolicy/answer/16489093?hl=en" target="_blank" rel="noopener noreferrer">Transparency requirements</a></p>
            </blockquote>
            <p>Take these questions to the call:</p>
            <ol>
                <li>What is the fee at my ad budget, and what is the minimum?</li>
                <li>Is there a setup fee, and what do I keep if I leave?</li>
                <li>Do I pay Google directly, from an account in my name?</li>
                <li>How many campaigns and hours does the fee cover?</li>
                <li>Are landing pages, images and call tracking included?</li>
                <li>What counts as a conversion, and who checks it against real sales?</li>
                <li>How long is the contract, and how much notice do I give?</li>
            </ol>
            <p>Don't pay more for a promised position. <a href="https://support.google.com/adspolicy/answer/9457109?hl=en" target="_blank" rel="noopener noreferrer">Google's guide for advertisers</a> tells you to be wary of anyone who promises where your ad will appear. It also says that at a minimum you have:</p>
            <blockquote cite="https://support.google.com/adspolicy/answer/9457109?hl=en">
                <p>"the right to know the number of clicks, impressions, and the total cost"</p>
                <p><cite>Google Advertising Policies Help</cite>, <a href="https://support.google.com/adspolicy/answer/9457109?hl=en" target="_blank" rel="noopener noreferrer">Working with third parties</a></p>
            </blockquote>
            <p>Once the ads run, <Link to="/blogs/check-ads-agency-report">check the agency's report against your own sales</Link>.</p>

            <h2 id="our-methodology">Our methodology</h2>
            <p>On 23 and 24 December 2026 our crawler, ShoutingToad, read 45,475 pages from marketing agencies we already knew and 79,695 service and price pages that we found through the public Common Crawl index. A script picked out the Google Ads and PPC pages with something that looked like a fee, on 461 websites.</p>
            <p>We read those passages and kept a website only if it states its own monthly fee for managing Google Ads in US dollars. That left 95. We left out cost guides that quote market ranges, Amazon ads, software, plans that bundle SEO, and prices in other currencies.</p>
            <p>For each plan we noted the fee, the ad budget it covers and the setup fee. Then we worked out the fee at each budget from the website's own rules. A script compared every number with the page text, and we read each mismatch again.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read public pages only. The crawler names itself, obeys robots.txt and fills in no forms. No company is named here or in the data file, and every figure in the table has at least 30 websites behind it. We sell Google Ads management, so we have an interest in the subject. Our own prices are on our <Link to="/services/digital-marketing">digital marketing</Link> page and are not in the sample.</p>
            <h3 id="limitations">Limitations of this data</h3>
            <ul>
                <li>These are companies that publish a price. Those that quote on request are missing, and they may charge more.</li>
                <li>A price in US dollars doesn't mean a US company. Some of these websites are run from other countries, India among them.</li>
                <li>16 websites have a price list that closely matches another one. Without them the median fee at $1,000 of ad spend is $399 instead of $350.</li>
                <li>We read the offer, not the work, so we can't say which plans are worth the money.</li>
                <li>The 95% confidence interval for the fee at $1,000 is $300 to $399, and at $5,000 it is $699 to $799. The others are in <a href="/assets/data/google-ads-management-fees-2026.csv" download>the CSV</a>.</li>
            </ul>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-small">How much should a small business pay for Google Ads management?</h3>
            <p>With an ad budget of $1,000 to $2,500 a month, expect a fee of about $300 to $600. That is the middle half of the listed fees at those budgets in <a href="/assets/data/google-ads-management-fees-2026.csv" download>our December 2026 data</a>.</p>
            <h3 id="q-minimum">Is there a minimum spend on Google Ads?</h3>
            <p>Google leaves the budget to you. According to <a href="https://support.google.com/google-ads/answer/1704424?hl=en" target="_blank" rel="noopener noreferrer">Google Ads Help</a>, a campaign is charged no more in a month than 30.4 times its average daily budget, so $1,000 a month is about $33 a day. Agencies may set their own minimum.</p>
            <h3 id="q-included">Does the management fee include the ad spend?</h3>
            <p>Usually not. The plans we counted charge for the work, and you pay Google separately. If a quote gives one figure for both, ask for two lines.</p>
            <h3 id="q-cheap">Are cheap PPC packages worth it?</h3>
            <p>They can be for one simple campaign. 24 of the 81 websites with a flat starting price begin below $300 a month (counted from <a href="/assets/data/google-ads-management-fees-2026.csv" download>the same sample</a>). Ask how many hours that buys, and ask to see a recent report with the client's name removed.</p>
            <h3 id="q-other">What do other marketing services cost?</h3>
            <p>We did the same count for <Link to="/blogs/content-marketing-agency-cost">content marketing plans</Link>, and for India there is a list of <Link to="/blogs/agency-prices-india">what agencies charge</Link>.</p>
        </>
    );
}
`;export{e as default};