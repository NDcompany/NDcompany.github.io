var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>Agencies find clients through referrals, search, outreach and partners, and every one of those routes ends on the agency's own homepage. So we checked what agency homepages actually show a visitor. In November 2026 we read 7,924 agency homepages in 7 languages and 28 countries, including the US, the UK, the Netherlands, Brazil, India and Kenya. In our sample, 80% offer a direct way to get in touch, such as a form, an email address or a phone number. However, only 4.7% link to a booking tool, 13% show any price and a third show no proof of their work.</p>
            <p>We also run our own outreach system, which looks for US agencies that might want a <Link to="/white-label">white-label partner</Link>. In its first month it found 1,396 agencies and set 69% of them aside before writing a single email. The reasons say a lot about how agencies present themselves, so this post gives both sets of numbers and the checklist we took from them for our own site.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>We read 7,924 agency homepages in 28 countries in November 2026. 77% link to a contact page, 55% show an email address, 49% have a form and 43% show a phone number.</li>
                    <li>Only 371 (4.7%) link to a booking tool, and 242 of those use Calendly. In contrast, 1,226 (15.5%) say "book a call" or the same in another language.</li>
                    <li>In our sample, 1,576 homepages (19.9%) show no form, email, phone or booking link, and 511 of those do not even link to a contact page.</li>
                    <li>Two thirds show proof of their work, such as case studies, testimonials or a review widget. In our sample only 13.2% show a price or link to a pricing page.</li>
                    <li>Regions differ in our study: North American agencies link a booking tool most often (9.0%), and agencies in Asia and the UAE show a phone number most often (66% and 74%).</li>
                    <li>Our outreach system set aside 966 of 1,396 US agencies before any email, 513 of them because they publish no email address.</li>
                </ul>
            </Callout>

            <h2 id="our-methodology">Our methodology</h2>
            <p>Our methodology is a random sample of agency websites, each homepage read once as the server sends it, before any script runs. We started from <a href="https://commoncrawl.org/web-graphs" target="_blank" rel="noopener noreferrer">Common Crawl's domain web graph</a>. Common Crawl is a nonprofit open archive of the web, and the graph is the list of every registered domain seen in its September to November 2026 crawls. From it we took domains whose names suggest a marketing, web, design, SEO or branding agency in 7 languages, such as agency, Werbeagentur, agence, agencia, agenzia and reclamebureau. We capped each of the 28 country domains at 3,000 and added 20,000 sites on .com and other generic endings. In total we checked 94,524 homepages.</p>
            <p>On 30 November 2026 we read each homepage once with <Link to="/open-source/shoutingtoad">ShoutingToad</Link>, an open-source crawler maintained by N&D Co., which obeys robots.txt and runs no scripts. 43,091 domains answered with a page; the rest were parked or gone. We then decided from each page's title, description and main heading whether it was an agency, and 7,924 were. A .com site got a country from the address or phone number on the page; 831 gave none. For example, a +1 number with no Canadian address counts as the US.</p>
            <p>We checked our own rules by hand. In each of the 7 languages, we read 25 random sites the rules called agencies and tightened the rules until 24 or 25 of the 25 were real agencies, which took 4 rounds. We also read 20 random matches for every signal in every language. Phone numbers, emails, booking tools, case studies and free offers were right 18 to 20 times out of 20. Prices were the weakest signal, because some figures in the text are ad budgets, so we treat them as an upper bound.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read only public homepages, one request each, and ran no scripts on them. ShoutingToad ran with its default settings, so it obeyed each site's robots.txt and named itself in its user agent. In our data each site is a number in random order, so no agency can be identified.</p>

            <h2 id="what-homepages-show">What do agency homepages show a visitor?</h2>
            <p>An agency homepage is the page a referral, a search or a cold email usually sends someone to first. Our data shows that most agencies put at least one way to get in touch on it. The contact page link is the most common route, at 77.2%, because it lives in the menu. Direct routes on the page itself are less common: an email address on 55.4% of homepages, a form on 49.2% and a phone number on 43.4%, according to <a href="/assets/data/agency-homepages-2026.csv">our sample of 7,924 homepages</a> read in November 2026.</p>
            <Chart
                type="bar"
                unit="%"
                title="Agency homepages showing each item, 7,924 homepages in 28 countries"
                data={[
                    ['Contact page link', 77.2],
                    ['Email address shown', 55.4],
                    ['Case studies or portfolio', 49.9],
                    ['A form', 49.2],
                    ['Phone number shown', 43.4],
                    ['Testimonials or client lists', 37.4],
                    ['A free offer', 23.5],
                    ['"Book a call" wording', 15.5],
                    ['Price or pricing link', 13.2],
                    ['A review widget', 6.6],
                    ['A booking tool link', 4.7],
                    ['Mentions white label', 1.7],
                    ['Live chat', 0.6],
                ]}
                source="N&D Co. study of 7,924 agency homepages in 28 countries, read 30 November 2026"
                note="Share of agency homepages in our sample that show each item. A form may be a newsletter sign-up; prices are an upper bound."
            />
            <p>The main difference between agencies is how many steps it takes to reach them. In practice, 1,576 homepages (19.9%) show no form, email, phone or booking link, so the visitor must open another page first. Of those, 1,065 at least link to a contact page. The other 511, 6.4% of <a href="/assets/data/agency-homepages-2026.csv">our sample</a>, show no way to reach the agency from the first page at all, not even a contact link we could find.</p>

            <h2 id="by-region">How do agency homepages differ by region?</h2>
            <p>Agency homepages differ by region more than we expected. Agencies in Asia and the Middle East put the most contact routes on the page: 87% to 90% offer a direct route, and two thirds or more show a phone number. North American agencies, in particular, lead on booking links and prices. Latin American agencies show the fewest free offers and the least proof, according to our 2026 sample.</p>
            <div className="blog-table" role="region" aria-label="Agency homepages by region" tabIndex={0}>
                <table>
                    <caption>What agency homepages show, by region, in our sample of 7,924 homepages (November 2026)</caption>
                    <thead>
                        <tr><th scope="col">Region</th><th scope="col">Homepages</th><th scope="col">Direct contact route</th><th scope="col">Phone shown</th><th scope="col">Booking tool</th><th scope="col">Proof of work</th><th scope="col">Price or pricing link</th><th scope="col">Free offer</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Europe</th><td>2,755</td><td>80.3%</td><td>42.7%</td><td>4.9%</td><td>66.6%</td><td>11.6%</td><td>20.3%</td></tr>
                        <tr><th scope="row">Latin America</th><td>1,080</td><td>79.5%</td><td>36.6%</td><td>3.1%</td><td>55.4%</td><td>8.8%</td><td>7.8%</td></tr>
                        <tr><th scope="row">Asia</th><td>1,080</td><td>87.1%</td><td>66.0%</td><td>1.9%</td><td>73.9%</td><td>13.7%</td><td>34.0%</td></tr>
                        <tr><th scope="row">North America</th><td>664</td><td>82.2%</td><td>39.8%</td><td>9.0%</td><td>72.4%</td><td>19.9%</td><td>34.9%</td></tr>
                        <tr><th scope="row">Africa</th><td>576</td><td>81.1%</td><td>50.7%</td><td>2.4%</td><td>69.3%</td><td>13.5%</td><td>26.2%</td></tr>
                        <tr><th scope="row">Oceania</th><td>528</td><td>76.9%</td><td>30.3%</td><td>4.5%</td><td>71.8%</td><td>19.7%</td><td>29.0%</td></tr>
                        <tr><th scope="row">Middle East (UAE)</th><td>410</td><td>90.0%</td><td>74.1%</td><td>4.9%</td><td>78.8%</td><td>15.1%</td><td>37.6%</td></tr>
                        <tr><th scope="row">No country on the page</th><td>831</td><td>66.1%</td><td>16.0%</td><td>7.5%</td><td>57.0%</td><td>13.1%</td><td>19.3%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>The gaps grow wider country by country. For example, Indian agencies show a phone number on 72.1% of homepages and Pakistani ones on 69.8%, compared to 20.9% in France and 18.1% in Brazil. Free offers vary even more: 43.7% of Pakistani homepages and 37.6% in the UAE offer a free audit or consultation, compared to 4.5% in Portugal and 8.0% in Argentina, according to <a href="/assets/data/agency-homepages-2026.csv">our sample</a>.</p>

            <h2 id="by-country">Which countries make agencies easiest to reach?</h2>
            <p>Country figures are the most useful if you sell to, or partner with, agencies in one market. The table lists every country in our study with at least 100 agency homepages. A direct route includes a form, an email address, a phone number or a booking link on the homepage itself. Proof includes case studies, testimonials, client lists and review widgets. Each country's sample is a few hundred sites, so treat differences of a few points as noise.</p>
            <div className="blog-table" role="region" aria-label="Agency homepages by country" tabIndex={0}>
                <table>
                    <caption>What agency homepages show in each country, in our sample (November 2026)</caption>
                    <thead>
                        <tr><th scope="col">Country</th><th scope="col">Homepages</th><th scope="col">Direct route</th><th scope="col">Booking tool</th><th scope="col">Proof</th><th scope="col">Price or pricing link</th><th scope="col">Free offer</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">United States</th><td>332</td><td>84.9%</td><td>10.5%</td><td>71.7%</td><td>22.3%</td><td>32.2%</td></tr>
                        <tr><th scope="row">Canada</th><td>332</td><td>79.5%</td><td>7.5%</td><td>73.2%</td><td>17.5%</td><td>37.7%</td></tr>
                        <tr><th scope="row">United Kingdom</th><td>269</td><td>79.9%</td><td>4.1%</td><td>73.2%</td><td>14.9%</td><td>27.1%</td></tr>
                        <tr><th scope="row">Ireland</th><td>231</td><td>85.3%</td><td>7.4%</td><td>74.9%</td><td>15.6%</td><td>25.5%</td></tr>
                        <tr><th scope="row">Australia</th><td>309</td><td>78.0%</td><td>4.9%</td><td>69.3%</td><td>19.7%</td><td>30.7%</td></tr>
                        <tr><th scope="row">New Zealand</th><td>219</td><td>75.3%</td><td>4.1%</td><td>75.3%</td><td>19.6%</td><td>26.5%</td></tr>
                        <tr><th scope="row">Netherlands</th><td>153</td><td>83.7%</td><td>5.2%</td><td>69.3%</td><td>10.5%</td><td>21.6%</td></tr>
                        <tr><th scope="row">Belgium</th><td>245</td><td>82.0%</td><td>3.7%</td><td>61.2%</td><td>11.0%</td><td>23.3%</td></tr>
                        <tr><th scope="row">Germany</th><td>213</td><td>79.8%</td><td>5.6%</td><td>61.5%</td><td>6.1%</td><td>18.8%</td></tr>
                        <tr><th scope="row">Austria</th><td>255</td><td>83.9%</td><td>2.0%</td><td>64.7%</td><td>8.2%</td><td>20.0%</td></tr>
                        <tr><th scope="row">Switzerland</th><td>248</td><td>82.3%</td><td>5.6%</td><td>70.6%</td><td>11.3%</td><td>24.2%</td></tr>
                        <tr><th scope="row">France</th><td>425</td><td>70.8%</td><td>9.6%</td><td>69.9%</td><td>15.5%</td><td>21.6%</td></tr>
                        <tr><th scope="row">Spain</th><td>346</td><td>82.1%</td><td>3.2%</td><td>59.5%</td><td>11.6%</td><td>14.5%</td></tr>
                        <tr><th scope="row">Italy</th><td>170</td><td>84.1%</td><td>1.8%</td><td>61.8%</td><td>5.3%</td><td>20.6%</td></tr>
                        <tr><th scope="row">Portugal</th><td>200</td><td>77.0%</td><td>2.5%</td><td>64.5%</td><td>11.5%</td><td>4.5%</td></tr>
                        <tr><th scope="row">India</th><td>481</td><td>89.6%</td><td>2.1%</td><td>75.5%</td><td>14.1%</td><td>36.2%</td></tr>
                        <tr><th scope="row">Pakistan</th><td>199</td><td>93.5%</td><td>3.0%</td><td>80.4%</td><td>19.1%</td><td>43.7%</td></tr>
                        <tr><th scope="row">Singapore</th><td>165</td><td>77.6%</td><td>1.2%</td><td>69.7%</td><td>11.5%</td><td>30.9%</td></tr>
                        <tr><th scope="row">Malaysia</th><td>199</td><td>83.4%</td><td>0.5%</td><td>67.8%</td><td>10.1%</td><td>23.1%</td></tr>
                        <tr><th scope="row">United Arab Emirates</th><td>410</td><td>90.0%</td><td>4.9%</td><td>78.8%</td><td>15.1%</td><td>37.6%</td></tr>
                        <tr><th scope="row">South Africa</th><td>342</td><td>81.6%</td><td>2.6%</td><td>67.0%</td><td>10.8%</td><td>25.7%</td></tr>
                        <tr><th scope="row">Kenya</th><td>133</td><td>82.0%</td><td>3.0%</td><td>75.9%</td><td>18.8%</td><td>30.1%</td></tr>
                        <tr><th scope="row">Nigeria</th><td>101</td><td>78.2%</td><td>1.0%</td><td>68.3%</td><td>15.8%</td><td>22.8%</td></tr>
                        <tr><th scope="row">Brazil</th><td>365</td><td>71.8%</td><td>0.8%</td><td>61.6%</td><td>6.0%</td><td>6.8%</td></tr>
                        <tr><th scope="row">Mexico</th><td>279</td><td>81.4%</td><td>3.9%</td><td>49.5%</td><td>6.5%</td><td>7.9%</td></tr>
                        <tr><th scope="row">Argentina</th><td>187</td><td>84.5%</td><td>3.7%</td><td>54.5%</td><td>11.2%</td><td>8.0%</td></tr>
                        <tr><th scope="row">Chile</th><td>249</td><td>85.1%</td><td>5.2%</td><td>53.4%</td><td>13.7%</td><td>8.8%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Two results stand out in the country data. US agencies are the most likely to link a booking tool (10.5%) and to show a price (22.3%). Italian and German agencies show prices least (5.3% and 6.1%). Brazil has the most homepages with no route and no contact link at all: 14.5%, compared to 6.4% across the whole sample. The Philippines, with only 36 agency homepages, is left out of the table but kept in the data file.</p>

            <h2 id="booking-link-vs-contact-form">Booking link vs contact form: which do agencies use?</h2>
            <p>A booking link is a link to a scheduling tool, such as Calendly or Cal.com, that lets a prospect pick a time without waiting for a reply. In our sample, Calendly is the most used of these tools. A contact form is the opposite: the prospect writes, then waits. Our data shows that agencies ask for calls far more often than they let people book one. 1,226 homepages say "book a call", "Termin vereinbaren", "prendre rendez-vous", "plan een gesprek" or the same in another language, yet only 221 of those link a booking tool.</p>
            <p>The other 1,005 send the visitor to a form or contact page and ask them to wait. For a prospect who has already decided to talk, that is one more step and a wait for someone to reply. In our study, Calendly is the tool most agencies use, on 242 of the 371 homepages with a booking link (65%). Cal.com follows on 42, then Google Calendar's appointment pages on 36. European tools such as ProvenExpert appear for reviews in Germany and Austria, but rarely for booking.</p>

            <h2 id="proof-and-prices">Do agency homepages show proof and prices?</h2>
            <p>Proof of work is the evidence on a homepage that the agency has done the job before. Two thirds of homepages in our sample (66.7%) show some: 3,953 link to case studies or a portfolio, 2,963 show testimonials or client lists, and 525 embed a review widget, most often Trustindex (321), a widget that shows reviews from Google and other platforms on a site. However, 2,638 homepages (33.3%) show none of these, so a visitor has to take the agency's word for it. Only 4,436 (56.0%) show both a direct contact route and some proof.</p>
            <p>Prices are rarer. Only 1,047 homepages (13.2%) show a price or link to a pricing page, and that is an upper bound, because some figures in the text are ad budgets or results. Agencies have reasons to hide prices, since every project differs. That said, a prospect who cannot tell whether you charge $500 or $15,000 a month has to ask before they know whether you fit. Free offers are more common: 1,860 homepages (23.5%) offer a free audit, consultation or quote, but only 137 of those link a booking tool.</p>

            <h2 id="our-outreach">What happened when we looked for agencies to email?</h2>
            <p>Our outreach system is a tool we built to find US agencies that might want a <Link to="/white-label">white-label partner</Link>. It searches the web, skips directories, marketplaces and social sites, reads each agency's own website and decides whether we may write to it. From 4 to 29 November 2026 it ran in test mode: it found agencies and drafted emails, but held them, so we have no reply rate yet. What we measured is what the checks found before any email was written.</p>
            <Chart
                type="bar"
                unit=""
                title="What happened to 1,396 US agencies our outreach system found"
                data={[
                    ['Passed the checks', 430],
                    ['No email published', 513],
                    ['Website did not answer', 218],
                    ['No US address confirmed', 202],
                    ['Not a white-label fit', 32],
                    ['Refused unsolicited email', 1],
                ]}
                source="N&D Co. outreach system, 4 to 29 November 2026, in test mode"
                note="Each agency counted once, by its latest state. Found through web search results; directories, marketplaces and social sites skipped."
            />
            <p>Over a third of these agencies (513 of 1,396) publish no email address anywhere our system looked, which is in line with the 44.6% of homepages in our study with no email on the page. We write only to addresses a business publishes itself, never guessed ones, so those agencies drop out. 218 had a website that did not answer, and 202 gave no US address we could confirm. Across all our outreach groups, 81% of 6,217 sites were set aside, most for the same two reasons.</p>
            <p>The rules come from the law and the platforms' own terms. According to the FTC's <a href="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" target="_blank" rel="noopener noreferrer">CAN-SPAM compliance guide</a>, every commercial email needs a valid postal address and an opt-out honoured within 10 business days, and each email that breaks the law can cost up to $53,088. The official documentation is clear that business email is included:</p>
            <blockquote cite="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business">
                <p>The law makes no exception for business-to-business email.</p>
                <cite>Federal Trade Commission, CAN-SPAM Act: A Compliance Guide for Business</cite>
            </blockquote>
            <p>Mailbox providers set limits too. Postmaster Tools is the Google service where senders see their spam rate. According to Gmail's <a href="https://support.google.com/a/answer/81126?hl=en" target="_blank" rel="noopener noreferrer">email sender guidelines</a>, which have applied to every sender since February 2024, senders must authenticate their mail and keep complaints from recipients low:</p>
            <blockquote cite="https://support.google.com/a/answer/81126?hl=en">
                <p>Keep spam rates reported in Postmaster Tools below 0.10% and avoid ever reaching a spam rate of 0.30% or higher.</p>
                <cite>Google Workspace Admin Help, Email sender guidelines</cite>
            </blockquote>
            <p>As stated by <a href="https://www.linkedin.com/legal/user-agreement" target="_blank" rel="noopener noreferrer">LinkedIn's User Agreement</a>, bots and other unauthorised automated methods may not send messages, add contacts or comment, so our system never opens LinkedIn. We added our own limits on top: no prices in the first email, four emails at most, a site that refuses unsolicited email is skipped, and if cold email brings no paying client or 5 booked calls in its first 90 days of real sending, we stop it.</p>

            <h2 id="homepage-checklist">How to check your own agency homepage</h2>
            <p>Whichever channel brings a prospect to you, they land on the same page. These checks come straight from the gaps in our data, and each one takes minutes. As a best practice, run them on a phone as well as a desktop:</p>
            <ol>
                <li>Put one direct route on the homepage itself: a form, an email address or a phone number, visible without opening a menu. In our sample, 19.9% of agency homepages had none.</li>
                <li>Link a booking tool wherever you say "book a call". 1,005 homepages asked for a call but offered no way to pick a time.</li>
                <li>Show proof on the first page: one case study with a figure, or two short testimonials with names. A third of homepages showed none.</li>
                <li>Give a starting price, or say why there is none. Only 13.2% showed any price.</li>
                <li>Publish an email address. Partners, buyers and suppliers often write before they call, and 44.6% of homepages in our sample show no address.</li>
                <li>Make the page work without scripts, so contact details are in the HTML. Our <Link to="/blogs/technical-seo-checklist">technical SEO checklist</Link> shows how to test it.</li>
                <li>Protect your form and save every message. Our <Link to="/blogs/contact-form-spam">study of contact form spam</Link> covers how.</li>
            </ol>
            <p>We applied the same list to ourselves. Our homepage has a form, an email address, a phone number, links to our projects and a <Link to="/book-a-call">booking page</Link> that puts a 15-minute call straight into our calendar. Every service page shows its starting prices, as our <Link to="/pricing">pricing page</Link> sums up.</p>

            <h2 id="white-label">White label: a source of clients few agencies mention</h2>
            <p>White label is the arrangement in which one agency delivers work that another agency sells under its own name. Only 134 of the 7,924 agency homepages in our study (1.7%) mention it at all, and in the US the share is 4.5%. Most agencies grow by finding end clients themselves. White label works the other way round: an agency with more clients than hands passes work to a partner, and the partner gets steady work without selling to each end client.</p>
            <p>That is the work we look for. N&D Co. is a brand and growth agency based in Kolkata, India, and we do <Link to="/white-label/seo">white-label SEO</Link>, <Link to="/white-label/web-development">white-label web development</Link> and <Link to="/white-label/google-ads">white-label Google Ads</Link> for agencies, unbranded and under the agency's NDA, with no contact with its clients. Our guide to <Link to="/blogs/white-label-seo-explained">how white-label SEO works</Link> explains the model, and the <Link to="/white-label">white-label page</Link> lists the agency prices for each service.</p>

            <h2 id="limitations">Limitations of this data</h2>
            <p>Five caveats apply to every figure here. First, we read only the homepage, as the server sends it before scripts run, so a chat box or booking widget that loads later is missed, and contact details on other pages do not count. Second, our crawler keeps no mailto or tel links, so email and phone count only when written on the page. As a result, the email and phone shares are a floor, not an exact figure.</p>
            <p>Third, we found agencies through their domain names, so agencies with brand-only names, such as a name with no "agency" or "marketing" in it, are under-represented. Fourth, we capped each country at 3,000 domains, so the totals show what agencies do, not how many agencies each country has. Although each country's sample is a few hundred sites, small differences between countries can still be noise. Finally, the US group consists of .us domains and .com sites that show a US address or +1 number.</p>
            <p>Each share is also an estimate with a margin of error. As 95% confidence intervals, worked out with the Wilson score method from the counts in our CSV, the shares of all 7,924 homepages are: a direct way to get in touch 80.1% (79.2% to 81.0%), a contact page link 77.2% (76.3% to 78.1%), an email address 55.4% (54.3% to 56.5%), a form 49.2% (48.1% to 50.3%), a phone number 43.4% (42.3% to 44.5%), a booking tool 4.7% (4.2% to 5.2%) and a price or pricing link 13.2% (12.5% to 14.0%). A single region is looser: North America's 9.0% booking tool share rests on 664 homepages and runs from 7.1% to 11.5%. These intervals cover sampling error only, not the five caveats above.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="how-do-agencies-find-clients">How do marketing agencies find clients?</h3>
            <p>Most marketing agencies find clients through referrals, search, outreach and partnerships, and each route ends on the agency's homepage. In our 2026 study of 7,924 agency homepages, 80% offered a direct way to get in touch.</p>
            <h3 id="first-clients">Where do agencies get their first clients?</h3>
            <p>There is no single source: referrals, local search, partners and outreach are the usual routes. Whichever it is, a homepage with proof, a price and a booking link helps the visit become a call, and only 4.7% of agency homepages we read link a booking tool.</p>
            <h3 id="show-prices">Should an agency show prices on its website?</h3>
            <p>Showing a starting price filters out buyers who would never pay it and reassures the rest. Only 13.2% of agency homepages in our sample show a price or pricing link, so a clear starting price also helps an agency stand out.</p>
            <h3 id="cold-email-legal">Is cold email legal for agencies?</h3>
            <p>In the US, cold email to businesses is allowed if it follows the CAN-SPAM Act: honest headers and subject lines, a postal address and a working opt-out honoured within 10 business days. Other countries set their own rules, so check each market before you send.</p>
            <h3 id="what-is-white-label">What is a white-label partner?</h3>
            <p>A white-label partner is an agency that delivers work, such as SEO or websites, which another agency sells under its own brand. Only 1.7% of agency homepages in our 2026 study mention white label, so few agencies advertise the arrangement.</p>

            <h2 id="the-data">The data</h2>
            <p>You can download the rows behind this study as a <a href="/assets/data/agency-homepages-2026.csv" download>CSV file of the 7,924 agency homepages</a>. Each site is a number in random order, with its country, region, language and what we found, so no agency can be identified. Our outreach figures come from our own system and are given as totals only. The study ran on 30 November 2026; if you use the data, please link to this page.</p>
        </>
    );
}
`;export{e as default};