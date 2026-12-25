var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>For plans that agencies list online, email marketing agency cost has a median of $499 a month for two emails and $824.50 for four. That is about $207 an email. We read 118 monthly plans in US dollars on the websites of 57 agencies in December 2026. Every figure is in <a href="/assets/data/email-marketing-plan-prices-2026.csv" download>our open data file</a>.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>Four emails a month is the most common plan. Half of those plans cost between $486.75 and $1,200 a month.</li>
                    <li>The median price is $207.04 for each email inside a monthly plan.</li>
                    <li>A bigger plan is often a little cheaper per email, but at 10 of 35 companies it is dearer.</li>
                    <li>10 of the 57 agencies add a setup fee, from $49 to $1,499. Few mention the email platform, and most of those leave its bill to you.</li>
                </ul>
            </Callout>

            <h2 id="cost">How much does an email marketing agency cost per month?</h2>
            <p>It depends mostly on how many emails you send. These are fixed monthly prices for plans where email is the main item. One email here means one campaign or newsletter sent to your list, however many people are on it. The median is the middle price, and "middle half" leaves out the cheapest and dearest quarter of plans in <a href="/assets/data/email-marketing-plan-prices-2026.csv" download>our December 2026 sample</a>.</p>
            <div className="blog-table" role="region" aria-label="Monthly price of email marketing plans by number of emails" tabIndex={0}>
                <table>
                    <caption>Monthly email marketing plans in US dollars, December 2026</caption>
                    <thead>
                        <tr><th scope="col">Emails a month</th><th scope="col">Median price</th><th scope="col">Middle half</th><th scope="col">Plans</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">2</th><td>$499</td><td>$224.50 to $684.50</td><td>31</td></tr>
                        <tr><th scope="row">4</th><td>$824.50</td><td>$486.75 to $1,200</td><td>36</td></tr>
                    </tbody>
                </table>
            </div>
            <Chart
                type="bar"
                unit=" USD"
                title="Four emails a month: the spread of prices"
                data={[
                    ['Cheapest quarter ends', 486.75],
                    ['Median plan', 824.5],
                    ['Dearest quarter starts', 1200],
                ]}
                source="N&D Co. reading of 57 agency websites, December 2026"
                sourceUrl="/assets/data/email-marketing-plan-prices-2026.csv"
            />
            <p>Prices for the same number of emails vary a lot. Of the 36 plans with four emails, 12 cost less than $500 a month and 15 cost $1,000 or more (<a href="/assets/data/email-marketing-plan-prices-2026.csv" download>data file</a>). We also saw plans with eight or twelve emails a month, but fewer than 30 agencies list each, so we don't publish a median for them.</p>

            <h2 id="per-email">How much does one marketing email cost?</h2>
            <p>The median is $207.04 for one email inside a monthly plan, and half of the plans fall between $124.75 and $306.94. In plans with one or two emails the median is $250 each. With three or four it is $206.12 (<a href="/assets/data/email-marketing-plan-prices-2026.csv" download>data file</a>).</p>
            <p>That price has to cover a brief, the writing, the design, a test send, the scheduling and a report. Some plans include a single template that every email reuses. Many also include automated emails, such as a welcome series or an abandoned cart reminder, which we did not count. Two plans with four emails can therefore hold very different amounts of work.</p>

            <h2 id="bigger-plans">Do bigger email marketing packages cost less per email?</h2>
            <p>Often, by a little. 35 companies list at least two plan sizes. At 22 of them the largest plan is cheaper per email than the smallest, at 3 it is the same and at 10 it is dearer. The typical saving is 12%, but with a sample this size it could be close to nothing (<a href="/assets/data/email-marketing-plan-prices-2026.csv" download>the interval is in the CSV</a>).</p>
            <p>Bigger plans tend to add more automated emails, more splitting of the list and more calls, so compare what is in them before you compare the price per email. Then pick a number of emails you can fill with something worth reading. If people report a campaign as spam, later ones are less likely to reach the inbox.</p>

            <h2 id="freelancer">Email agency vs freelancer: which costs less?</h2>
            <p>For writing alone, they can be close. According to the <a href="https://www.the-efa.org/rates/" target="_blank" rel="noopener noreferrer">Editorial Freelancers Association's 2026 rate chart</a>, its members charge $65 to $75 an hour for business and marketing writing done as work for hire. The median agency price of $207 per email buys about three of those hours by our arithmetic.</p>
            <p>Three hours is enough to write a good short email. It is tight if the same person also designs it, sets it up in the platform, tests it and reads the results. A freelancer makes sense if you can do those parts yourself. An agency makes sense if nobody in your business will.</p>

            <h2 id="not-included">What does email marketing agency pricing leave out?</h2>
            <p>The email platform, for one. Few plan pages mention it, and those that do mostly say you pay the platform directly. According to <a href="https://www.klaviyo.com/pricing" target="_blank" rel="noopener noreferrer">Klaviyo's pricing page</a>, its paid email plan starts at $20 a month for 500 active profiles, and the price rises with your list. The page also shows a free plan for up to 250 profiles.</p>
            <p>Setup can be extra too. 10 of the 57 agencies add a one-off fee, from $49 to $1,499, and a few say plainly that they charge none (our reading of the same plan pages in December 2026). If a plan includes text messages, ask who pays for the credits to send them.</p>
            <p>Keep the platform account in your own name and give the agency access to it. The list and its history then stay with you if you change agency. <Link to="/blogs/agency-access-guide">Our agency access guide</Link> shows how to share accounts without handing over a password.</p>

            <h2 id="higher-quotes">Why is my quote much higher than these prices?</h2>
            <p>Many agencies sell a full email programme for online shops and don't list a price for it. A quote for several thousand dollars a month should include work beyond four campaigns, such as:</p>
            <ul>
                <li>a full set of automated emails, written, tested and kept up to date</li>
                <li>two or more campaigns every week</li>
                <li>sign-up forms and tests to grow the list</li>
                <li>text messages, loyalty offers and product data</li>
                <li>fixing a list that lands in spam</li>
            </ul>
            <p>Some charge a share of the sales their emails bring in instead of a flat fee. Ask how those sales are counted, because a customer who opened an email and later bought through an ad can be claimed twice. And be careful with strangers who email first and offer to fix your shop. We looked at one kind in <Link to="/blogs/shopify-expert-email-offers">our post on Shopify expert emails</Link>.</p>

            <h2 id="ask">What should you ask before you sign?</h2>
            <ol>
                <li>How many campaigns a month, and does one sent to two groups count once or twice?</li>
                <li>Which automated emails are included, and who updates them?</li>
                <li>Who writes and who designs, and how many rounds of changes do we get?</li>
                <li>Is there a setup fee, and what do we own at the end of it?</li>
                <li>Who pays the platform, and whose name is on the account?</li>
                <li>Will you ever send to a list we did not collect ourselves?</li>
                <li>Which numbers will you report besides opens?</li>
            </ol>
            <p>The sixth question matters because the rules follow you. According to the <a href="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" target="_blank" rel="noopener noreferrer">US Federal Trade Commission's guide to the CAN-SPAM Act</a>, hiring a company to send your email does not move the duty to it:</p>
            <blockquote cite="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business">
                <p>"you can't contract away your legal responsibility to comply with the law"</p>
                <p><cite>Federal Trade Commission</cite>, <a href="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" target="_blank" rel="noopener noreferrer">CAN-SPAM Act: a compliance guide for business</a></p>
            </blockquote>
            <p>Other countries have their own rules, and many ask for consent first. This is not legal advice. Inbox providers set conditions too. According to <a href="https://support.google.com/a/answer/81126" target="_blank" rel="noopener noreferrer">Google's email sender guidelines</a>, anyone who sends more than 5,000 messages a day to Gmail accounts must follow this rule:</p>
            <blockquote cite="https://support.google.com/a/answer/81126">
                <p>"Marketing messages and subscribed messages must support one-click unsubscribe."</p>
                <p><cite>Google</cite>, <a href="https://support.google.com/a/answer/81126" target="_blank" rel="noopener noreferrer">email sender guidelines</a></p>
            </blockquote>

            <h2 id="our-methodology">Our methodology</h2>
            <p>From 23 to 25 December 2026 our crawler, ShoutingToad, read service and price pages of marketing agencies in three passes. We found the addresses through the public Common Crawl index, and the last pass covered 6,339 websites with an email marketing page. A script searched about 43,000 saved pages for a monthly dollar price near a number of emails.</p>
            <p>An AI model then read the matches, one website at a time, and noted the price and the number of emails. A plan counts only if email is its main item and it has one fixed or "from" price a month. "Up to four" counts as four, and a weekly email counts as four. We used the regular price where a page showed an introductory one. We left out price ranges, open counts such as "8+", unlimited plans, bundles with social posts or blogs, and software.</p>
            <p>Last, a script checked that every price appears in the page text, and a second AI model labelled all 57 websites again without seeing the first labels. The two readings matched in full on 38. The other 19 were read again, which removed one plan and added one.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read public pages only. The crawler names itself, obeys robots.txt and fills in no forms. No company is named here or in the data file, and every group has at least 30 websites. We sell email campaigns as part of our <Link to="/services/digital-marketing">digital marketing service</Link>, so we have an interest in the subject. Our own prices are not in the sample.</p>
            <h3 id="limitations">Limitations of this data</h3>
            <ul>
                <li>The sample is small. Few agencies publish a price and a number of emails together, and those that quote on request may charge more.</li>
                <li>The 95% confidence interval for four emails is $500 to $1,072.50, for two emails $250 to $595, and for one email inside a plan $174.75 to $250. The others are in <a href="/assets/data/email-marketing-plan-prices-2026.csv" download>the CSV</a>.</li>
                <li>A price in US dollars doesn't mean a US company. Some of these agencies are run from other countries.</li>
                <li>We read the offer, not the emails, so we can't say which plans are worth the money.</li>
            </ul>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-small">How much should a small business pay for email marketing?</h3>
            <p>Two emails a month has a median of $499, and half of those plans cost between $224.50 and $684.50 in <a href="/assets/data/email-marketing-plan-prices-2026.csv" download>our December 2026 data</a>. Add the platform's own fee. With a list of a few hundred people, writing one plain email a month yourself is a fair start.</p>
            <h3 id="q-klaviyo">What does a Klaviyo agency charge?</h3>
            <p>Klaviyo is an email platform that many online shops use. Agencies charge for running it separately from the platform's bill. Four emails a month has a median of $824.50 across every platform in <a href="/assets/data/email-marketing-plan-prices-2026.csv" download>our sample</a>. Building a full set of automated emails first can cost extra.</p>
            <h3 id="q-retainer">What is an email marketing retainer?</h3>
            <p>An email marketing retainer is a fixed monthly fee for an agreed amount of work, such as four campaigns, a report and small changes to automated emails. Check the notice period, and whether an unused campaign carries over.</p>
            <h3 id="q-content">Is email cheaper than content marketing?</h3>
            <p>Not per piece. The median email costs $207.04 (<a href="/assets/data/email-marketing-plan-prices-2026.csv" download>data file</a>), and a blog article inside a monthly plan has a median of $100 in <Link to="/blogs/content-marketing-agency-cost">our content marketing price study</Link>. They do different jobs: articles bring new people, and email brings back the ones you have.</p>
        </>
    );
}
`;export{e as default};