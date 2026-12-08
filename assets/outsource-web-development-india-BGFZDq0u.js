var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>To outsource web development to India, choose a team whose past work you can open, agree the scope, price and ownership in writing before any work starts, keep your domain, hosting and ad accounts in your own name, and start with one small paid project before a larger commitment. On the numbers we collected on 7 November 2026, the price gap is real. The cheapest monthly SEO plan from US agencies that publish prices had a median of $975, against $213 for the entry package of Indian agencies that price in US dollars, about 4.6 times as much. This guide covers what that means, what the work costs, how the hours line up, who owns the code and how to pay.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>Only 18 of 43 US agencies we read publish any price. Their cheapest one-time website build has a median of $2,600 (11 agencies), and their cheapest monthly SEO plan $975 (12 agencies).</li>
                    <li>Indian SEO agencies that price in US dollars start at a median of $213 a month (10 agencies). On Shopify's partner directory, a store build starts at a median of $500 for partners based in India and $1,150 for those in the US.</li>
                    <li>India is UTC+5:30 all year, so the gap to the US changes by an hour when US clocks change. Agree overlap hours before you sign.</li>
                    <li>Of 30 Indian web agencies, only 8 say the client owns the code after payment and 20 say nothing about ownership. Put it in the quote.</li>
                    <li>Start with a small paid pilot, keep the accounts in your name and pay against milestones.</li>
                </ul>
            </Callout>

            <h2 id="how-we-did-it">Our methodology</h2>
            <p>This guide uses four small datasets we built on 6 and 7 November 2026. Each one records what businesses say about themselves on their own public pages. None of them measures how good anyone's work is.</p>
            <ul>
                <li>43 US agencies from Semrush's agency directory lists for US web development and SEO, page 1 of each, read on 7 November 2026. We recorded whether each publishes a price, the cheapest monthly SEO plan and the cheapest one-time website build, whether it promises rankings, and whether it discloses offshore teams or offices.</li>
                <li>37 Indian SEO agencies from Semrush's India SEO list, read on 6 November 2026. The full study is in our later post on choosing an SEO agency in India.</li>
                <li>160 partner profiles from Shopify's own Partner Directory, read on 7 November 2026 and grouped by each partner's own primary location: 30 in India and 58 in the US. Prices are the starting prices each partner lists for a service. The detail is in our later post on Shopify development in India.</li>
                <li>30 India-based web development agencies from Semrush's India web development list, 22 of which offer WordPress. The detail is in our later post on hiring a WordPress developer in India.</li>
            </ul>
            <p>We copied claims word for word from each site, with a short quote and the page it came from.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read only public pages on each business's own website or directory profile, about 8 at most per agency. We did not submit forms, log in, start chats, download files or run code from the pages, and we recorded no personal data. We do not name any of the 43 US agencies or the others; the rows are in the CSV at the end of this post, numbered.</p>
            <h3 id="limitations">Limitations of this data</h3>
            <p>These are directory pages, not the whole market, prices are self-described and often missing, the groups differ in size, and a business that says nothing about contracts may still have a fair one. With 11 or 12 prices on the US side, the medians move a lot with one agency more or less.</p>
            <p>The 95% confidence intervals below are worked out from the rows of our study's CSV, with the Wilson score method for shares and the ordered prices for medians. 42% of the 43 US agencies publish any price (28% to 57%). Their cheapest monthly SEO plan has a median of $975 ($650 to $2,400), and their cheapest website build $2,600 ($1,500 to $5,000). 26% say rankings cannot be guaranteed (15% to 40%), and 7% disclose offshore teams or offices (2% to 19%).</p>

            <h2 id="what-is-offshore">What does offshore web development in India mean?</h2>
            <p>It means a company in another country builds and looks after your website or store, and you work with it remotely. For a small or mid-sized business, most of that work is delivered as files, code and access rather than in person, so it can be handed over:</p>
            <ul>
                <li>Websites and online stores, from a business site to a Shopify or WooCommerce store. Our <Link to="/services/website-design-development">website design and development</Link> page lists what a build includes.</li>
                <li>SEO: technical fixes, page content and monthly reporting. See <Link to="/services/seo-services">our SEO services</Link>.</li>
                <li>Ads and social media, run from your own accounts, with the ad spend paid by you directly to Google or Meta. Our <Link to="/services/digital-marketing">digital marketing</Link> page explains how that works.</li>
                <li>Design and video, such as logos, brand identities, social posts and edited footage.</li>
            </ul>
            <p>Keep in house whatever needs someone in the room, such as filming at your premises, and whatever only you can decide, such as prices and offers.</p>
            <p>You may already be buying offshore work without knowing it. Only 3 of the 43 US agencies we read say on their site that they have offshore teams or offices. We cannot say what the other 40 do, only that their pages do not say.</p>

            <h2 id="is-it-worth-it">Is outsourcing to India worth it?</h2>
            <p>Outsourcing to India is worth it for a defined project, on price at least: in our data, US agencies start monthly SEO at 4.6 times the Indian median. If you need one site, a store or a few months of SEO, hiring someone full time for it rarely makes sense, and a project or monthly fee lets you pay for only what you need.</p>
            <p>The published prices we collected point the same way. Compare the medians:</p>
            <Chart
                type="bar"
                title="Median starting prices, US versus India, in US dollars"
                series={[
                    { name: 'US', data: [['Monthly SEO, cheapest plan', 975], ['Shopify store build', 1150], ['Shopify store migration', 1475]] },
                    { name: 'India', data: [['Monthly SEO, cheapest plan', 213], ['Shopify store build', 500], ['Shopify store migration', 675]] },
                ]}
                source="N&D Co. studies of agency websites and Shopify's Partner Directory, 6 and 7 November 2026"
                note={'US SEO: cheapest monthly plan of 12 of 43 US agencies. India SEO: entry package of the 10 of 37 Indian agencies that price in US dollars. Shopify: starting prices listed by partners, for a store build 30 in the US and 11 in India.'}
            />
            <div className="blog-table" role="region" aria-label="US and India median prices compared" tabIndex={0}>
                <table>
                    <caption>Median starting prices in US dollars, 6 and 7 November 2026</caption>
                    <thead>
                        <tr>
                            <th scope="col">Service</th>
                            <th scope="col">US median</th>
                            <th scope="col">India median</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Monthly SEO, cheapest plan</th><td>$975 (12 agencies)</td><td>$213 (10 agencies)</td></tr>
                        <tr><th scope="row">One-time website build, cheapest</th><td>$2,600 (11 agencies)</td><td>Not collected</td></tr>
                        <tr><th scope="row">Shopify store build or redesign</th><td>$1,150 (30 partners)</td><td>$500 (11 partners)</td></tr>
                        <tr><th scope="row">Shopify store migration</th><td>$1,475</td><td>$675</td></tr>
                        <tr><th scope="row">Shopify theme customization</th><td>$100</td><td>$100</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Two things stop us calling this a verdict. First, price is not the only thing to weigh, and we do not compare the quality of work between countries because our data cannot show it. Second, the lists are small and self-reported: the US SEO and build prices come from the 18 of 43 agencies that publish any price. On Shopify, partners based in India show a median of 289 reviews and a 4.9 rating, against 120 reviews and 5.0 for those in the US, and theme customization starts at $100 in both places. Reviews are one signal among several, so open the work itself.</p>
            <p>The US side promises less too. None of the 43 US agencies promises rankings, and 11 say outright that rankings cannot be guaranteed. Among the Indian SEO agencies, 8 of 37 promise rankings or "guaranteed results", 10 sell links by count or authority score, and 4 set a firm minimum term of 3 to 12 months. If you buy from either country, those are the claims to check first.</p>

            <h2 id="cost">What does web development outsourcing cost in India?</h2>
            <p>Treat every figure as a starting point until you hold a written quote. For reference, these are our own starting prices for US clients, set in US dollars for that market rather than converted from rupees:</p>
            <div className="blog-table" role="region" aria-label="N&D Co. starting prices for US clients" tabIndex={0}>
                <table>
                    <caption>N&D Co. starting prices for US clients</caption>
                    <thead>
                        <tr>
                            <th scope="col">Service</th>
                            <th scope="col">Starts at</th>
                            <th scope="col">Billed</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Website design and development</th><td>$149</td><td>Per project</td></tr>
                        <tr><th scope="row">E-commerce store</th><td>$239</td><td>Per project</td></tr>
                        <tr><th scope="row">SEO</th><td>$129</td><td>Per month</td></tr>
                        <tr><th scope="row">Digital marketing and ads management</th><td>$95</td><td>Per month, ad spend paid by you</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Those are starting prices for the smallest tier, and quotes are set in writing before work starts. Every tier is on our <Link to="/pricing">pricing page</Link>, and the <Link to="/tools/website-cost-calculator">website cost calculator</Link> shows which plan a project fits at its published starting price.</p>
            <p>Most Indian agencies do not publish prices. In our later survey of 108 Indian agency websites, 35 of the 101 we could read showed any. Among the 30 India-based web agencies, 22 offer WordPress, but only 4 publish an hourly rate and 3 price a maintenance plan. If you are quoted a low number, check what it includes: the number of pages, rounds of revisions, support after launch, and whether hosting and the domain are in it. Our guide to <Link to="/blogs/small-business-website-cost">what a small business website costs</Link> breaks down the other costs.</p>

            <h2 id="time-zones">How much time zone overlap is there with the US and UK?</h2>
            <p>India is 4 hours 30 minutes to 13 hours 30 minutes ahead of the UK and US, depending on where you are and the season. According to <a href="https://en.wikipedia.org/wiki/Time_in_India" target="_blank" rel="noopener noreferrer">Wikipedia's article on time in India</a>, the country uses a single time zone and does not observe daylight saving time:</p>
            <blockquote cite="https://en.wikipedia.org/wiki/Time_in_India">
                <p>India uses one time zone, the Indian Standard Time (IST), which equates to UTC+05:30, i.e. five and a half hours ahead of the Coordinated Universal Time (UTC).</p>
                <cite>Wikipedia, Time in India</cite>
            </blockquote>
            <p>The gap therefore changes by an hour when your clocks change. UK businesses can read our <Link to="/locations/uk">page for UK clients</Link> for how we work with them.</p>
            <div className="blog-table" role="region" aria-label="India's time difference with the US and UK" tabIndex={0}>
                <table>
                    <caption>India Standard Time (UTC+5:30) ahead of your time zone</caption>
                    <thead>
                        <tr>
                            <th scope="col">Where you are</th>
                            <th scope="col">Summer (clocks forward)</th>
                            <th scope="col">Winter</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">UK</th><td>4 hours 30 minutes</td><td>5 hours 30 minutes</td></tr>
                        <tr><th scope="row">US East Coast</th><td>9 hours 30 minutes</td><td>10 hours 30 minutes</td></tr>
                        <tr><th scope="row">US West Coast</th><td>12 hours 30 minutes</td><td>13 hours 30 minutes</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Our working day is 9:00 AM to 6:00 PM in India. On the East Coast that is 11:30 PM to 8:30 AM in summer and 10:30 PM to 7:30 AM in winter, so an East Coast team overlaps only with the last hour of our day, early in its morning. In the UK our day runs from 4:30 AM to 1:30 PM in summer and 3:30 AM to 12:30 PM in winter, which leaves most of a UK morning to talk. For SEO or a website build, most of the work needs no meeting. In practice:</p>
            <ul>
                <li>Send feedback at the end of your day, and the changes can be ready at the start of your next one.</li>
                <li>Ask each agency which hours it will be on a call, in your time zone, in writing. We keep part of our evening free for calls in US mornings.</li>
                <li>Agree how fast each side answers messages, so nobody waits a whole day for a reply that takes a minute.</li>
            </ul>

            <h2 id="who-owns-the-code">Who owns the code?</h2>
            <p>Often the website does not say. Of the 30 India-based web agencies we read, 8 say the client owns the code after payment, 1 keeps custom code unless it is transferred in writing, and 20 say nothing about ownership. Among the Indian SEO agencies, 1 of 37 says plainly that the client stays the admin of its Google accounts. Silence is not a reason to avoid an agency, but it is a reason to ask before you pay.</p>
            <p>According to our <Link to="/terms">terms of service</Link>, ownership of the final deliverables named in your quote passes to you once full payment clears. Whoever you hire, check three things in the quote:</p>
            <ul>
                <li>Which deliverables are named, such as the theme files, the design files or the content, so that nothing you expect to own is left out.</li>
                <li>When ownership passes, which should be on full payment and not on signing.</li>
                <li>Which third-party tools are included. Themes, plugins and fonts usually come under their own licences, and a licence is not ownership.</li>
            </ul>
            <p>Copyright law differs between countries, and an assignment of rights can depend on how its terms are written. We do not give legal advice, so check the wording with a lawyer before a large project. Our <Link to="/white-label/wordpress">white label WordPress</Link> and <Link to="/white-label/shopify">white label Shopify</Link> pages say what agencies that resell our work get.</p>

            <h2 id="in-writing">What should you agree in writing?</h2>
            <p>Most outsourcing problems come from things nobody wrote down. Before work starts, the quote or agreement should cover:</p>
            <ul>
                <li>Scope: the pages, features, platforms and deliverables, and how many rounds of changes are included.</li>
                <li>Price and billing: a fixed price or an hourly rate, the currency, and when each payment is due.</li>
                <li>Accounts: the domain, hosting, analytics and ad accounts should be in your name or your company's, with access given to the agency, so you keep them whatever happens.</li>
                <li>Support: what happens after launch. We include a 7-day support window for minor corrections, with ongoing maintenance as a separate package.</li>
                <li>Confidentiality: 10 of the 30 web agencies mention NDAs. If you are an agency reselling the work, ask for one and for a clear rule that the team never contacts your client.</li>
            </ul>
            <p>An outsourced team needs access to your systems but never needs your own password. Give each person a user account of their own in your website, hosting, analytics and ad accounts, with only the permissions the work needs. You can then see who changed what and remove the access on the day a project ends. Share only the customer data the work needs: a website build rarely needs your customer list at all. If the work does need personal data, agree in writing how it is kept and when it is deleted.</p>

            <h2 id="how-to-pay">How do you pay an Indian agency from abroad?</h2>
            <p>Ask to be invoiced in US dollars, so the price you agreed is the price you pay. Our US clients pay by PayPal, through Wise or by bank transfer. Each charges its own fees, so check them before the first invoice, and ask the agency to confirm in writing who pays the transfer and platform charges.</p>
            <p>Splitting a project into milestone payments, such as a deposit at the start and the rest on delivery, keeps both sides committed. Do not pay the whole amount before work starts, and do not hold back the final payment once the agreed work is delivered.</p>
            <p>There is also a tax form. A US business that pays a foreign company may be asked for, or may ask for, paperwork that documents the payee's tax status. According to the <a href="https://www.irs.gov/forms-pubs/about-form-w-8-ben-e" target="_blank" rel="noopener noreferrer">IRS page for Form W-8BEN-E</a>, that is what the form is for:</p>
            <blockquote cite="https://www.irs.gov/forms-pubs/about-form-w-8-ben-e">
                <p>Form W-8 BEN-E is used by foreign entities to document their status for purposes of chapter 3 and chapter 4, as well as other code provisions.</p>
                <cite>Internal Revenue Service, About Form W-8 BEN-E</cite>
            </blockquote>
            <p> Whether you need it, and what it means for your payments, depends on your situation. Check with an accountant before the first payment.</p>

            <h2 id="freelancer-or-agency">Freelancer vs agency: which should you hire?</h2>
            <p>A freelancer can suit one clearly defined job, such as a landing page or a set of fixes, especially if you can review the work yourself. Ask what happens if they are ill or busy when you need a change. Before you pay anyone you found online, our checklist of <Link to="/resources/freelancer-scam-red-flags">freelancer scam red flags</Link> lists the warning signs.</p>
            <p>An agency suits work that crosses skills, such as a website that also needs a logo, SEO and ads, or anything you want looked after month after month. You get one point of contact and one quote, and the work does not stop when one person is away. Ask who will do the work and whether you can talk to them.</p>

            <h2 id="pilot-project">How do you start with a pilot project?</h2>
            <p>Pick a small, real piece of work that you would need anyway, such as a landing page, a store migration or a technical SEO audit, and pay for it as a separate project. A good pilot is small enough to finish quickly, and large enough that you can judge how the team communicates, how it handles feedback and whether the files and access arrive as promised.</p>
            <ol>
                <li>Write a one-page scope with what is delivered, the price and the date.</li>
                <li>Give the team access through accounts of its own, not your password.</li>
                <li>Pay a deposit, and the balance on delivery.</li>
                <li>Check the result against the scope, and ask for the files and handover notes.</li>
                <li>Decide on a larger project only after that.</li>
            </ol>
            <p>If the agency refuses a small first project, or only offers a long minimum term, take that as an answer. Of the 37 Indian SEO agencies, 4 set a firm minimum of 3 to 12 months, and 9 say month to month or no lock-in.</p>

            <h2 id="checklist">A checklist before you hire</h2>
            <div className="blog-table" role="region" aria-label="Checklist for choosing an agency to outsource to" tabIndex={0}>
                <table>
                    <caption>Checklist for choosing an agency</caption>
                    <thead>
                        <tr>
                            <th scope="col">Check</th>
                            <th scope="col">What to look for</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Real work</th><td>Live sites or case studies you can open, not only mockups</td></tr>
                        <tr><th scope="row">Public reviews</th><td>Reviews on Google or another platform the agency does not control</td></tr>
                        <tr><th scope="row">Who you talk to</th><td>The person doing or leading the work, not only a sales contact</td></tr>
                        <tr><th scope="row">A written quote</th><td>Scope, price, ownership and support named before you pay</td></tr>
                        <tr><th scope="row">Your accounts</th><td>Willing to work inside accounts you own</td></tr>
                        <tr><th scope="row">Overlap hours</th><td>The hours it will be on a call, in your time zone</td></tr>
                        <tr><th scope="row">A small first step</th><td>A paid pilot before a long commitment</td></tr>
                    </tbody>
                </table>
            </div>
            <p>A short call answers most of this. For SEO work, ask the same questions about ranking promises, links and contracts: in our data, 8 of 37 Indian SEO agencies promised rankings or results and 4 set a firm minimum term.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-cost">How much cheaper is web development in India than in the US?</h3>
            <p>In our <a href="/assets/data/us-agency-prices-2026.csv" download>November 2026 data on 43 US agencies</a> and <a href="/assets/data/seo-agencies-india-2026.csv" download>37 Indian ones</a>, US agencies that publish prices start monthly SEO at a median of $975, against $213 for Indian agencies pricing in dollars, 4.6 times as much. On <a href="/assets/data/shopify-partners-2026.csv" download>Shopify's partner directory</a> a store build starts at $500 in India and $1,150 in the US.</p>
            <h3 id="q-code">Who owns the code when I outsource to India?</h3>
            <p>Whoever the written agreement names. Of <a href="/assets/data/wordpress-india-2026.csv" download>30 India-based web agencies we read</a>, 8 said the client owns the code after payment, 1 kept custom code unless transferred in writing and 20 said nothing. Name the deliverables and the moment ownership passes in your quote.</p>
            <h3 id="q-hours">What time zone overlap is there between India and the US?</h3>
            <p>Little. India is 9 hours 30 minutes ahead of the US East Coast in summer and 10 hours 30 minutes in winter, so a 9 to 6 day in India ends early in an East Coast morning. Agree the call hours in writing.</p>
            <h3 id="q-pay">How do I pay an Indian agency from the US?</h3>
            <p>Ask for an invoice in US dollars and pay by PayPal, Wise or bank transfer, each with its own fees. Pay against milestones, such as a deposit and the balance on delivery, and check with an accountant whether you need a Form W-8BEN-E.</p>
            <h3 id="q-offshore">Do US agencies outsource work to India?</h3>
            <p>Some do, but few say so. Only 3 of the <a href="/assets/data/us-agency-prices-2026.csv" download>43 US agencies we read in November 2026</a> said on their site that they have offshore teams or offices. Their pages do not tell us what the other 40 do.</p>

            <h2 id="data">The data</h2>
            <p>The rows for the 43 US agencies are in <a href="/assets/data/us-agency-prices-2026.csv" download>a CSV file (us-agency-prices-2026.csv)</a>: whether each publishes a price, its cheapest monthly SEO plan and one-time website build, whether it promises rankings or says they cannot be guaranteed, and whether it discloses offshore teams or offices. Agencies are numbered, not named. If you use the figures, please link to this page as the source.</p>

            <h2 id="how-we-work">How we work with clients abroad</h2>
            <p>We are a brand and growth agency in <Link to="/locations/india/west-bengal/kolkata">Kolkata</Link>. For US clients our prices are set in US dollars, quotes are set in writing before work starts, and we work inside accounts you own. Our <Link to="/locations/usa">page for US businesses</Link> covers time zones and payment, and agencies that want to resell our work under their own name can read about our <Link to="/white-label">white label service</Link>. If you want to try us, you can <Link to="/book-a-call">book a free 15-minute call</Link>.</p>
        </>
    );
}
`;export{e as default};