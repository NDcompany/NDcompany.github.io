var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>To hire a WordPress developer in India, you mostly need to settle things the agencies' own websites leave unsaid: who owns the code, whose name the hosting and licences are in, and what support you get after launch. On 7 November 2026 we read the websites of 30 Indian web development agencies listed on Semrush's agency directory. 22 offer WordPress, only 4 publish an hourly developer rate, and only 8 say that you own the code or site once you have paid. The other 20 say nothing about ownership at all.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>22 of the 30 agencies offer WordPress development. The other 8 are mostly SEO or marketing shops with a thin web-build page, so check what a "web development" listing actually sells.</li>
                    <li>Only 4 publish an hourly developer rate: from £10 an hour, from US$20, from US$25 with a 200-hour minimum, and $25 to $55 by seniority at a firm that does not offer WordPress. 1 publishes a monthly dedicated-developer rate, from £1,280 a month for 160 hours.</li>
                    <li>8 say the client owns the code or site after payment, 1 keeps custom code unless it is transferred in writing, 1 is unclear and 20 say nothing. Put ownership in the contract.</li>
                    <li>5 state a free support period after launch, from one month to three months. 3 price a maintenance plan, from $45 to $199 a month at the two monthly ones.</li>
                    <li>0 of the 30 claim a WordPress-specific credential. One names a certification for its developers without saying who issues it, so ask for work you can open and test.</li>
                </ul>
            </Callout>

            <p>If you are weighing India as a whole, not only WordPress, start with our guide to <Link to="/blogs/outsource-web-development-india">outsourcing web development to India</Link>. This post goes narrower, to the questions that matter when the site runs on WordPress.</p>

            <h2 id="how-we-did-it">Our methodology</h2>
            <p>According to <a href="https://agencies.semrush.com/list/web-development/india/" target="_blank" rel="noopener noreferrer">Semrush's Agency Partners list for web development in India</a>, 37 profiles were on its first page on 7 November 2026. We used that page, in the order it showed. We could record 34 of them from the agencies' own websites. Of those 34, 30 are based in India. Four listed agencies were based in the UK, Australia and Canada, so we left them out and kept the sample to Indian firms.</p>
            <p>For each agency we read its own site only: web development and WordPress pages, pricing, "hire a developer" pages, maintenance plans, about pages, FAQs and terms. We copied each claim word for word with the page it came from. We re-read the two sources quoted below, WordPress.org's licence page and its developer handbook on backups, on 4 December 2026 and checked each quoted line against its page.</p>
            <h3 id="ethics">Ethics</h3>
            <p>The study's rules were simple. We read only pages each agency publishes, at most about eight per agency. We filled in no forms, logged in nowhere, started no chats and downloaded no files. We kept no personal data, and agency names stay in our research notes.</p>
            <h3 id="limitations">Limitations of this study</h3>
            <p>The study records what agencies say about themselves. It does not measure how good their work is, and an agency that says nothing about code ownership may still hand over the site without trouble. It covers one directory page, not every agency in India. We do not name any agency, and the rows at the end of this post are numbered, not named.</p>
            <p>With 30 agencies, every share here is rough. As 95% confidence intervals, worked out with the Wilson score method from the counts in our data: 22 of 30 offer WordPress (73%, 56% to 86%), 8 say the client owns the code after payment (27%, 14% to 44%), 20 say nothing about ownership (67%, 49% to 81%), 10 mention an NDA (33%, 19% to 51%) and 4 publish an hourly rate (13%, 5% to 30%). Read them as a picture of one directory page.</p>

            <h2 id="what-they-publish">What do Indian WordPress agencies publish about themselves?</h2>
            <p>Less than a buyer needs. The chart counts how many of the 30 state each thing on their own sites. An agency can appear in several bars.</p>
            <Chart
                type="bar"
                title="What 30 Indian web development agencies publish on their own websites, number of agencies"
                data={[
                    ['Offer WordPress development', 22],
                    ['Mention signing an NDA', 10],
                    ['Say client owns code', 8],
                    ['Claim overlapping hours', 7],
                    ['Free support period', 5],
                    ['Publish hourly rate', 4],
                    ['Price a maintenance plan', 3],
                    ['Publish monthly rate', 1],
                    ['Claim WordPress credential', 0],
                ]}
                source="N&D Co. survey of 30 Indian agency websites, 7 November 2026"
                note={'30 Indian agencies from page 1 of Semrush\\'s web development list for India, each described by its own website. Four agencies on the list based in the UK, Australia and Canada are left out.'}
            />
            <p>Read the shortest bars first. Four prices an hour, one monthly developer rate and no credentials means that for most agencies you will learn the price and the terms only by asking. That is normal, but it means you should arrive at the call with your own list of what to put in writing, which is the last half of this post.</p>

            <h2 id="hourly-rate">What is a WordPress developer's hourly rate in India?</h2>
            <p>Of the 30 agencies, 4 publish one. The published rates we saw were from £10 an hour, from US$20, from US$25 with a 200-hour minimum, and $25 to $55 by seniority. That last one belongs to a firm that does not offer WordPress, so it says something about developers in general, not WordPress work.</p>
            <p>Three of four are "from" prices, which means the entry-level developer, not the person who would lead your project. A minimum of 200 hours is a real commitment, and it moves the number you pay far more than the hourly figure does. Ask which developer level the rate is for, whether there is a minimum, and what counts as billable: calls, project management, rework after a bug you reported.</p>
            <p>One of the 30 publishes a monthly rate for a dedicated developer: from £1,280 a month for 160 hours. Notice what a monthly rate buys. You pay for the hours whether your queue is full or empty. For a steady stream of small changes that suits you. For one build with a date at the end, a fixed scope set in writing is usually clearer. We covered what whole websites cost in <Link to="/blogs/agency-prices-india">what Indian agencies charge for a website</Link>, and you can test a rough figure for your own project in our <Link to="/tools/website-cost-calculator">website cost calculator</Link>.</p>

            <h2 id="freelancer-or-agency">Freelancer vs agency: who should build your WordPress site?</h2>
            <p>It depends on what happens when the one person is ill, busy or gone. A freelancer is usually cheaper per hour and you talk to the person who writes the code. An agency costs more per hour and adds a project lead, a second developer who can read the first one's work, and a company you can contract with. Our data cannot tell you which is better, because we only read agencies. It does show what agencies sell as their edge: 7 of the 30 claim to work in or overlap your hours, 10 mention an NDA and 5 give a free support period. None of these is hard for a careful freelancer to offer too, so ask any freelancer the same questions and expect the same answers in writing.</p>
            <p>A reasonable rule: for a small brochure site with one owner who can answer questions quickly, a freelancer with work you can open and test is fine. For a store, a site that several people edit or anything tied to your sales, you want a contract with a firm that has more than one person who knows your site.</p>

            <h2 id="dedicated-developer">When does a dedicated WordPress developer make sense?</h2>
            <p>When you have enough steady work to fill the month, such as new landing pages every week, content changes, plugin updates and fixes. A dedicated developer works only on your site for an agreed number of hours, which is what the single published monthly rate in our sample offers: 160 hours a month.</p>
            <p>If you cannot fill 160 hours, ask about a smaller block of hours, or about a maintenance plan. Maintenance is the cheaper way to keep a finished site healthy. Only 3 agencies price one. Two list monthly plans from $45 to $199 a month, and one sells 3, 6 or 12-month lump sums from $249. Ask what a plan covers in plain terms: how often core, theme and plugin updates are applied, whether backups are included and where they are stored, how many hours of changes are in the price, and how fast a broken page gets fixed.</p>

            <h2 id="woocommerce">What about a WooCommerce developer in India?</h2>
            <p>WooCommerce is the free plugin that turns a WordPress site into a store, so everything above applies, with more at stake because the site now takes orders. We did not count WooCommerce separately in this study, so we cannot say how many of the 30 do it well. What we can tell you is what to ask before you hire someone for a store.</p>
            <ul>
                <li>Which payment gateways have they set up for buyers in your country, and who holds the gateway account? It should be yours.</li>
                <li>Who pays for paid extensions such as subscriptions, bookings or shipping rules, and whose name is the licence in?</li>
                <li>Will they build on a staging copy and test checkout there before anything touches the live store?</li>
                <li>What happens to orders if an update breaks the checkout at night in your time zone?</li>
                <li>Can they show a live store they built, so you can add a product to the basket yourself?</li>
            </ul>
            <p>If you are choosing between WooCommerce and another platform, our <Link to="/services/website-design-development">website design and development</Link> page explains how we recommend one in writing.</p>

            <h2 id="who-owns-the-code">Who owns the code in a WordPress project?</h2>
            <p>Often nobody says. In our sample, 8 agencies say the client owns the code or site after payment, 1 keeps custom code as its own unless it is transferred in writing, 1 is unclear and 20 say nothing. One more agency on the same list, based outside India, keeps the site and its intellectual property until all 12 monthly payments have been made. We mention it only to show that terms like that exist.</p>
            <p>WordPress adds one wrinkle. According to <a href="https://wordpress.org/about/license/" target="_blank" rel="noopener noreferrer">WordPress.org's licence page</a>, the project's position is clear, although it admits some legal uncertainty:</p>
            <blockquote cite="https://wordpress.org/about/license/">
                <p>"There is some legal grey area regarding what is considered a derivative work, but we feel strongly that plugins and themes are derivative work and thus inherit the GPL license."</p>
                <p><cite>WordPress.org</cite>, <a href="https://wordpress.org/about/license/" target="_blank" rel="noopener noreferrer">GNU Public License</a></p>
            </blockquote>
            <p>In practice the question is not whether you may use the theme you paid for, but what you hold: a copy you can edit and keep, or only a licence that ends when the agency relationship does. A custom theme written for you and a premium theme the agency bought are different things, and so are a page builder's licence and a plugin's. Ask the agency which parts of your site are custom, which are licensed from someone else, and in whose name each licence is held. If this matters to your business, show the contract to a lawyer before you sign.</p>
            <p>With us, the wording is that ownership of the final deliverables named in your quote passes to you on full payment. We list the deliverables in the quote, so nothing is left to assumption.</p>

            <h2 id="credentials">Do WordPress developers in India have credentials?</h2>
            <p>None of the 30 claim a credential that is specific to WordPress, such as a place in a WordPress VIP partner listing or a record of contributing to WordPress itself. One names a certification for its developers and does not say who issues it. That does not make the developers weak. It means a claim on a website tells you very little, and what you can check is the work.</p>
            <p>Ask to open two live sites they built on WordPress, and look at them on your phone. Ask which plugins they chose and why, whether they wrote any custom code, and who maintains the sites now. A developer who has plugins or themes of their own, or a public WordPress.org profile, can point you to them. If they cannot show you any work you can open, treat the claim as unproven.</p>

            <h2 id="hours-nda">Will they work in your time zone, and will they sign an NDA?</h2>
            <p>10 of the 30 mention signing an NDA. The others may sign one too, so ask before you share anything confidential. 7 claim to work in or overlap your hours. The most specific says five business hours of overlap a day. India runs on India Standard Time all year, five and a half hours ahead of UTC, so a UK client has a four and a half to five and a half hour gap and a US client nine and a half to thirteen and a half. Agree in writing when you can have a call, how soon an email gets a reply and what a developer does when you report a fault out of hours. For a more general version of this question, see <Link to="/blogs/choose-seo-agency-india">how to choose an SEO agency in India</Link>, where we ran the same checks on SEO firms.</p>

            <h2 id="checklist">What should you put in writing before you hire?</h2>
            <p>Almost everything you need is a short list. Put these in the contract or the signed quote.</p>
            <ol>
                <li>Code and theme ownership. State which deliverables you own on full payment, and which parts are third-party and only licensed.</li>
                <li>Admin access. You get an administrator account on the live site from day one, and the agency has its own named account, so you can remove it later.</li>
                <li>Hosting and domain in your name. The hosting account and domain registration are yours, with the agency added as a user, never the other way round.</li>
                <li>Plugin and theme licences in your name. List every paid plugin, theme and page builder, who pays and when each renews.</li>
                <li>A staging site. Changes are made on a copy first, and you approve them before the live site changes.</li>
                <li>Backups. Say how often, where they are stored, who can restore one and how fast.</li>
                <li>A support period. Say how long fixes are free after launch, what counts as a fix and what is a new request. In our sample, 5 of 30 state one, from one to three months.</li>
                <li>An NDA, signed before you share anything private.</li>
                <li>Payment terms. The price and the stages are set in writing before work starts, along with who pays any payment charges.</li>
                <li>Handover. What you receive at the end, such as a copy of the files and database, and the logins, and on what day.</li>
            </ol>
            <p>Backups are the item people skip. According to WordPress's <a href="https://developer.wordpress.org/advanced-administration/security/backup/" target="_blank" rel="noopener noreferrer">developer handbook on backups</a>, the database holds the content you would lose:</p>
            <blockquote cite="https://developer.wordpress.org/advanced-administration/security/backup/">
                <p>"Your WordPress database contains every post, every comment and every link you have on your blog."</p>
                <p><cite>WordPress Developer Resources</cite>, <a href="https://developer.wordpress.org/advanced-administration/security/backup/" target="_blank" rel="noopener noreferrer">Backups</a></p>
            </blockquote>
            <p>A backup that covers only the files, or sits on the same server as the site, would not bring that back, which is why the checklist asks where it is stored and who can restore it.</p>
            <p>Before you ask for quotes, write down what the site must do and which pages it needs. Our guide on <Link to="/blogs/plan-a-business-website">planning a business website</Link> covers that, and a clear brief is what makes two quotes comparable.</p>

            <h2 id="buyers-abroad">Questions people ask</h2>
            <h3 id="q-cost">How much does it cost to hire a WordPress developer in India?</h3>
            <p>Only 4 of the 30 agencies publish an hourly rate: from £10, from US$20, from US$25 with a 200-hour minimum, and $25 to $55 at a firm that does not offer WordPress. Most quote per project, so ask which developer level a rate is for and what counts as billable.</p>
            <h3 id="q-owns">Who owns a WordPress site after an agency builds it?</h3>
            <p>Often the contract does not say. In our sample 8 agencies say the client owns the code or site after payment and 20 say nothing. Put in writing which parts you own and which are licensed from someone else, and in whose name each licence is held.</p>
            <h3 id="hire-from-abroad">Can I hire a WordPress developer in India if my business is abroad?</h3>
            <p>Yes. We are a Kolkata agency with clients in India and abroad, and the checks above apply the same way. Before you start, put ownership, hosting, licences, a staging site, backups and call times in writing. The checklist above lists each one.</p>
            <h3 id="hire-for-agency">How do I hire WordPress developers in India for my own agency's clients?</h3>
            <p>Ask for white label work, where the developers build under your name. Our terms for agencies are an unbranded delivery, your NDA signed before work starts and no contact with your client. Our <Link to="/white-label/wordpress">white label WordPress</Link> page has the details.</p>
            <h3 id="hire-time-zone">How big is the time zone gap?</h3>
            <p>India Standard Time is five and a half hours ahead of UTC all year. A UK client has a gap of four and a half to five and a half hours, and a US client nine and a half to thirteen and a half. Agree call times and reply times in writing.</p>
            <h3 id="hire-where-to-start">Where do I start if I want a WordPress site built by our team?</h3>
            <p>Send us what the site must do and which pages it needs. We answer with a scope and a quote in writing before work starts, as described on our <Link to="/services/website-design-development">website design and development</Link> page.</p>

            <h2 id="data">The data</h2>
            <p>The rows for all 30 agencies are in <a href="/assets/data/wordpress-india-2026.csv" download>a CSV file (wordpress-india-2026.csv)</a>: whether each offers WordPress, publishes an hourly or monthly dedicated-developer rate, prices a maintenance plan, what it says about code ownership, and whether it mentions an NDA, working hours that overlap yours or a free support period. Agencies are numbered, not named. If you use the figures, please link to this page as the source.</p>

            <h2 id="how-we-work">How we work with clients abroad</h2>
            <p>We are a brand and growth agency in Kolkata. Our <Link to="/services/website-design-development">website design and development</Link> projects start from a written scope, run on a staging copy and end with a handover of the deliverables named in your quote, with hosting and domain in your name. Prices are set in writing before work starts, in US dollars for most clients abroad. Agencies that want WordPress or WooCommerce work built under their own name can read our <Link to="/white-label/wordpress">white label WordPress</Link> page. We make no promise about rankings or sales, and a call costs you nothing.</p>
        </>
    );
}
`;export{e as default};