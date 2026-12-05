var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>A Dutch agency homepage is the first page a business owner reads before they pick a reclamebureau, marketingbureau or webbureau. In November 2026 we read 637 of them, every .nl domain in our sample whose name says agency and whose page calls itself one. Most make it easy to send an email: 429 homepages (67.3% of our sample) show an email address and 538 (84.5%) link to a contact page. Few let you book a call there and then, and few show a price. This post is for you if you are choosing a Dutch agency in 2027, or if you run one and want to see how your homepage compares.</p>
            <p>We also compare the Dutch figures with Germany, Belgium, the UK and the US, from the same study. Our <Link to="/blogs/how-agencies-find-clients">study of 7,924 agency homepages in 28 countries</Link> covers how agencies everywhere bring in clients; this post looks at the Netherlands alone, in more depth.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>We read 637 Dutch agency homepages in November 2026. In our sample 84.5% link to a contact page, 67.3% show an email address, 44.9% have a form and 36.4% show a phone number.</li>
                    <li>Only 32 homepages (5.0% of the sample) link to a booking tool, 24 of them Calendly. Yet 116 (18.2%) invite you to "plan een gesprek" or "plan een kennismaking".</li>
                    <li>In our 2026 sample 16.5% of Dutch agency homepages show a price or link to a pricing page. Most give no figure until you ask for a quote.</li>
                    <li>Two thirds (69.4% of the sample) show proof of their work, such as case studies, testimonials or a review widget.</li>
                    <li>Dutch agencies show an email address more often than any of the four countries we compared, and a phone number less often.</li>
                </ul>
            </Callout>

            <h2 id="our-methodology">Our methodology</h2>
            <p>Our methodology is a census of Dutch agency names, not a survey. Common Crawl is a nonprofit archive of the public web. We started from <a href="https://commoncrawl.org/web-graphs" target="_blank" rel="noopener noreferrer">Common Crawl's web graph</a> of every domain it saw from September to November 2026 and kept the .nl domains whose name says agency, such as marketing, reclame, webdesign, seo or branding. That gave 10,094 names, and we read all of them, plus 600 weaker matches such as media or studio. On 30 November 2026 we read each homepage once with <Link to="/open-source/shoutingtoad">ShoutingToad</Link>, an open-source crawler maintained by N&D Co. It obeys robots.txt and runs no scripts, so it sees the page as a search engine first does.</p>
            <p>A page only counts as an agency when its own title, description or main heading calls the business a marketing, web, design, SEO, branding or communication bureau or agency. Travel, recruitment, real estate and other kinds of agency are left out, and so are directories and blogs. In total 646 Dutch homepages passed, and our hand checks removed 9 more that were directories, software tools, a parked domain or a business outside the Netherlands, which leaves 637. For Germany, Belgium, the UK and the US we use the same study's samples of 213 to 332 agencies each, read the same day. We then read the pages again by hand to check our counts, as the limits section explains.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read only public homepages, one request each, and ran no scripts on them. ShoutingToad ran with its default settings, so it obeyed each site's robots.txt and named itself in its user agent. In our data each site is a number, so no agency is named.</p>

            <h2 id="how-to-get-in-touch">How do Dutch agency homepages let you get in touch?</h2>
            <p>A direct contact route is a form, an email address, a phone number or a booking link on the homepage itself. In our 2026 sample 531 Dutch agency homepages (83.4%) offer at least one. In particular, email comes first: 429 show an address (67.3%), against 286 with a form (44.9%) and 232 with a phone number (36.4%). Only 101 homepages (15.9% of the sample) show all three. As a result, a visitor who wants to call before they write often has to open another page first.</p>
            <Chart
                type="bar"
                unit="%"
                title="Dutch agency homepages showing each item, 637 homepages"
                data={[
                    ['Contact page link', 84.5],
                    ['Email address shown', 67.3],
                    ['Case studies', 58.6],
                    ['A form', 44.9],
                    ['Phone number shown', 36.4],
                    ['Testimonials', 34.9],
                    ['A free offer', 22.9],
                    ['Plan-a-call wording', 18.2],
                    ['Price or pricing link', 16.5],
                    ['Review widget', 9.9],
                    ['Booking tool link', 5.0],
                ]}
                source="N&D Co. study of 637 Dutch agency homepages, read 30 November 2026"
                note="Share of Dutch agency homepages in our sample that show each item. A form may be a newsletter sign-up; prices are an upper bound."
            />
            <p>A smaller group is harder to reach. In our 2026 sample 106 Dutch agency homepages (16.6%) show no form, email, phone or booking link at all, and 28 of those (4.4%) do not link to a contact page either. If you are the buyer, note it: an agency that makes you hunt for its contact details on day one may be just as slow to reply later.</p>

            <h2 id="booking-vs-form">Booking link vs contact form</h2>
            <p>A booking link is a calendar where you pick a time for a first call yourself. Dutch agencies talk about it far more than they offer it. In our sample 116 homepages (18.2%) say "plan een kennismaking", "plan een gesprek", "maak een afspraak" or the same in English (plan een kennismaking is the Dutch for booking a first meeting), but only 32 (5.0%) link to a booking tool. That leaves 104 homepages (16.3% of the sample) that ask you to plan a call and then send you to a form or an email address. For example, Calendly is the most common tool, on 24 of the 32, followed by Cal.com on 5.</p>
            <p>The main difference is speed. A form or an email starts a conversation that can take days, whereas a booking link gives you a time slot in a minute. If speed matters to you, a booking link is a good sign. If you prefer to write first and compare answers, a form is fine, and you lose nothing by asking three agencies the same questions.</p>

            <h2 id="proof-and-reviews">Proof of work and reviews</h2>
            <p>Proof of work is anything that shows past results, such as case studies, a portfolio, testimonials or a review widget. In our 2026 sample 442 Dutch agency homepages (69.4%) show at least one kind. Case studies are the most common, on 373 homepages (58.6%). Testimonials appear on 222 (34.9%) and a review widget on 63 (9.9%). A review widget is a box that shows ratings from a platform such as Google or Trustpilot. The widgets we found most often are Trustindex (37), Google reviews (11) and Trustpilot (7).</p>
            <p>Reviews deserve a second look, because Dutch law treats fake ones as misleading. According to the Netherlands Authority for Consumers and Markets (ACM), extra rules for reviews apply since mid 2022:</p>
            <blockquote cite="https://www.acm.nl/nl/publicaties/acm-aanpak-verkoop-nepreviews-nieuwe-stap-bestrijding-online-misleiding">
                <p>"Sinds medio 2022 zijn er extra regels voor reviews gekomen, waaronder een verbod op het plaatsen van onechte klantbeoordelingen."</p>
                <cite><a href="https://www.acm.nl/nl/publicaties/acm-aanpak-verkoop-nepreviews-nieuwe-stap-bestrijding-online-misleiding" target="_blank" rel="noopener noreferrer">ACM, news release on fake reviews, 22 August 2024</a></cite>
            </blockquote>
            <p>In English: since mid 2022, extra rules apply to reviews, including a ban on posting fake customer reviews. According to the same ACM release, the regulator can fine up to 900,000 euros per violation. Although fake reviews have been banned since 2022, a widget still shows only the reviews an agency chooses to show. A review widget is therefore a useful starting point, but it is not proof on its own. Ask for two clients you can call, and check whether the case studies name real businesses you can look up.</p>

            <h2 id="prices-and-free-offers">Prices and free offers</h2>
            <p>A published price is a figure on the homepage or a link to a page of packages, rates or prices. Dutch agencies rarely give one. In our 2026 sample 105 homepages (16.5%) show a price or a pricing link, and only 39 (6.1%) put an amount on the homepage itself. Of those 39, 38 are monthly fees, quoted per maand. The other 532 homepages expect you to ask for a quote, often a "vrijblijvende offerte", a free quote with no obligation.</p>
            <p>In contrast, free offers are more common than prices. In our sample 146 Dutch agency homepages (22.9%) offer something free: a get-to-know meeting, a free advice call, a free scan or analysis, or a free quote. In other words, most Dutch agencies prefer to talk first and price later. For you as a buyer, that means comparing written quotes, not homepages. Ask each agency to name exactly what the quote includes, how many rounds of changes, who owns the files and what happens after delivery.</p>
            <p>Google's own help pages are also worth knowing before an agency promises you a top spot in the map results:</p>
            <blockquote cite="https://support.google.com/business/answer/7091?hl=en">
                <p>"There's no way to request or pay for a better local ranking on Google."</p>
                <cite><a href="https://support.google.com/business/answer/7091?hl=en" target="_blank" rel="noopener noreferrer">Google Business Profile Help, Tips to improve your local ranking on Google</a></cite>
            </blockquote>

            <h2 id="dutch-or-english">Dutch or English?</h2>
            <p>Page language is the language a homepage declares in its own code. The data shows a clear majority: 542 Dutch agency homepages (85.1% of our 2026 sample) are in Dutch, 70 (11.0%) are in English and 23 declare no language at all. An English homepage on a .nl domain is often a sign that the agency works for international clients, or wants to. If your own customers are abroad, ask whether the agency writes in their language too, and how it handles a site in two languages. Our post on <Link to="/blogs/multilingual-website-mistakes">multilingual website mistakes</Link> lists what most often goes wrong.</p>

            <h2 id="netherlands-vs-other-countries">The Netherlands vs Germany, Belgium, the UK and the US</h2>
            <p>The comparison below uses the same study and the same rules for each country. Dutch agencies show an email address most often of the five countries, and a phone number least often. Belgian agencies show a phone number most often of the five, and US agencies link a booking tool and show a price more often than the four European countries in our 2026 sample.</p>
            <div className="blog-table" role="region" aria-label="Dutch agency homepages compared with four other countries" tabIndex={0}>
                <table>
                    <caption>What agency homepages show, by country, in our study (homepages read 30 November 2026)</caption>
                    <thead>
                        <tr><th scope="col">Item</th><th scope="col">Netherlands</th><th scope="col">Germany</th><th scope="col">Belgium</th><th scope="col">UK</th><th scope="col">US</th><th scope="col">28 countries</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Homepages</th><td>637</td><td>213</td><td>245</td><td>269</td><td>332</td><td>7,924</td></tr>
                        <tr><th scope="row">Contact page link</th><td>84.5%</td><td>73.7%</td><td>80.4%</td><td>82.5%</td><td>76.8%</td><td>77.2%</td></tr>
                        <tr><th scope="row">Email shown</th><td>67.3%</td><td>62.4%</td><td>61.6%</td><td>55.8%</td><td>58.7%</td><td>55.4%</td></tr>
                        <tr><th scope="row">Phone shown</th><td>36.4%</td><td>41.8%</td><td>51.4%</td><td>38.3%</td><td>46.1%</td><td>43.4%</td></tr>
                        <tr><th scope="row">A form</th><td>44.9%</td><td>41.3%</td><td>41.2%</td><td>45.7%</td><td>48.8%</td><td>49.2%</td></tr>
                        <tr><th scope="row">Booking tool</th><td>5.0%</td><td>5.6%</td><td>3.7%</td><td>4.1%</td><td>10.5%</td><td>4.7%</td></tr>
                        <tr><th scope="row">Plan-a-call wording</th><td>18.2%</td><td>21.6%</td><td>9.4%</td><td>18.2%</td><td>27.1%</td><td>15.5%</td></tr>
                        <tr><th scope="row">Proof of work</th><td>69.4%</td><td>61.5%</td><td>61.2%</td><td>73.2%</td><td>71.7%</td><td>66.7%</td></tr>
                        <tr><th scope="row">Price or pricing link</th><td>16.5%</td><td>6.1%</td><td>11.0%</td><td>14.9%</td><td>22.3%</td><td>13.2%</td></tr>
                        <tr><th scope="row">A free offer</th><td>22.9%</td><td>18.8%</td><td>23.3%</td><td>27.1%</td><td>32.2%</td><td>23.5%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Compared to their German neighbours, Dutch agencies are more open about prices: 16.5% against 6.1% in our sample. Compared to US agencies, they are more reserved about booking links and free offers. The 28-country column is the earlier 7,924-homepage sample, read before we added the full Dutch list.</p>

            <h2 id="how-to-choose">How to use this when you choose a Dutch agency</h2>
            <p>The fairest way to choose is to ask every agency the same questions. Best practice is to shortlist three and send each the same short brief. A good brief is a one-page note of what you need, your deadline and your budget. Then compare the written answers side by side. These questions come straight from what the homepages in our study leave out:</p>
            <ul>
                <li>Can I reach a person by phone, and who will my contact be once the work starts?</li>
                <li>What does your quote include, in pages, rounds of changes and files, and what costs extra?</li>
                <li>Can I speak to two clients you worked for in the last year?</li>
                <li>Who owns the website, the logins and the domain name when the work is done?</li>
                <li>Do you work in Dutch, English or both, and who writes the text?</li>
            </ul>
            <p>We work with clients in the Netherlands in English, and our Dutch pages show our prices in euros for <Link to="/nl/website-laten-maken">having a website built</Link> and <Link to="/nl/huisstijl-laten-maken">a house style</Link>. Our <Link to="/locations/netherlands">Netherlands page</Link> explains how we quote and invoice in euros. Agencies that want help behind the scenes can read about our <Link to="/white-label">white-label work for agencies</Link>.</p>

            <h2 id="limitations">Limitations of this data</h2>
            <p>This study has five limits. First, we found agencies by their domain name, so a bureau named after its founder is missing; the 637 are agencies whose names hint at what they do. Second, we read the homepage only, although many agencies put prices, reviews or a booking link on another page. Third, our crawler runs no scripts, so a booking widget or review widget that only loads with JavaScript may be missed; the shares for those are a floor. Fourth, a "price" can be an advertising budget rather than a fee, so the price figure is an upper bound. Finally, the other countries' samples are smaller, 213 to 332 homepages each, so a difference of a few points between them is a caveat, not a finding. That said, the Dutch figure rests on 637 homepages, about twice the largest comparison sample.</p>
            <p>We checked our own counts by hand on 1 December 2026, reading each live page again. For each key signal we drew 20 random Dutch sites: email, phone, plan-a-call wording, review widgets, pricing links and free offers held on 20 of 20; contact page links, case studies, booking tools and testimonials on 19 of 20; forms on 16 and on-page prices on 14, because some pages had changed. Of 25 random sites in the final list, 24 were Dutch agencies; the 25th was an agency abroad, which we removed.</p>
            <p>Each share is also an estimate with a margin of error. As 95% confidence intervals, worked out with the Wilson score method from the counts in our CSV, the shares of the 637 Dutch homepages are: a direct contact route 83.4% (80.3% to 86.1%), a contact page link 84.5% (81.4% to 87.1%), an email address 67.3% (63.6% to 70.9%), a form 44.9% (41.1% to 48.8%), a phone number 36.4% (32.8% to 40.2%), a booking tool 5.0% (3.6% to 7.0%) and a price or pricing link 16.5% (13.8% to 19.6%). These intervals cover sampling error only, not the five limits above.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-choose-reclamebureau">How do I choose a reclamebureau in the Netherlands?</h3>
            <p>Shortlist three agencies whose case studies match your kind of business, send them the same brief and compare written quotes. In our 2026 sample only 16.5% of Dutch agency homepages show a price, so the quote is where the real comparison happens. Ask who owns the files at the end.</p>
            <h3 id="q-prices">Do Dutch marketing agencies publish their prices?</h3>
            <p>Few do on the homepage. In our study of 637 Dutch agency homepages from November 2026, 105 (16.5%) show a price or a pricing link and 39 (6.1%) put an amount on the homepage itself. Of those 39, 38 are monthly fees.</p>
            <h3 id="q-vrijblijvend">What does a "vrijblijvende offerte" mean?</h3>
            <p>A vrijblijvende offerte is a quote with no obligation: you can read it and say no without paying anything. In our 2026 sample 146 Dutch agency homepages (22.9%) offer something free, and a free get-to-know meeting or a no-obligation quote are the most common forms of that offer.</p>
            <h3 id="q-reviews">Can I trust the reviews on an agency's website?</h3>
            <p>Treat a review widget as a starting point. Dutch rules have banned fake customer reviews since mid 2022, according to the ACM, but a widget still shows only what the agency chooses. Ask for two clients you can call, and look up the businesses named in the case studies.</p>
            <h3 id="q-language">Should a Dutch agency website be in Dutch or English?</h3>
            <p>It depends on the clients the agency wants. In our 2026 sample 85.1% of Dutch agency homepages are in Dutch and 11.0% in English. If your own customers are abroad, an agency that writes well in English, or offers both languages, will save you a translation step.</p>

            <h2 id="the-data">The data</h2>
            <p>The figures in this post, for the Netherlands and the four comparison countries, are in our <a href="/assets/data/dutch-agency-homepages-2026.csv" target="_blank" rel="noopener noreferrer">data file of Dutch agency homepages (CSV)</a>, with every site numbered rather than named. You may reuse them with a link to this page.</p>
        </>
    );
}
`;export{e as default};