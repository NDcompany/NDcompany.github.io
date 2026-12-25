var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>These hair salon website statistics come from 4,772 salon homepages in English, read in December 2026. Nearly three in four (73.5%) have a link or button to book or ask for an appointment. Only 52.0% show opening hours, and 14.2% show the price of any service. Every count is in <a href="/assets/data/hair-salon-websites-2026.csv" download>our open data file</a>.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>We read 4,772 salon homepages and can split most of them by five countries.</li>
                    <li>73.5% have a booking link. New Zealand has the most with 84.7%, and the UK the fewest with 65.7%.</li>
                    <li>84.9% show a phone number, but only 51.0% make it a link that starts a call.</li>
                    <li>42.8% show a phone number, opening hours and an address together.</li>
                    <li>14.2% show the price of a service on the homepage. In Canada it is 20.1% and in the United States 13.2%.</li>
                </ul>
            </Callout>

            <h2 id="what-they-show">What do hair salon websites show on the homepage?</h2>
            <p>Someone looking for a new salon wants to know a few things fast: where you are, when you are open, what it costs and how to book a chair. An Instagram link (72.2%) is more common than opening hours, and five times as common as a price. The shares are from <a href="/assets/data/hair-salon-websites-2026.csv" download>our December 2026 sample</a>.</p>
            <div className="blog-table" role="region" aria-label="What hair salon homepages show" tabIndex={0}>
                <table>
                    <caption>What 4,772 hair salon homepages in English show, December 2026</caption>
                    <thead>
                        <tr><th scope="col">On the homepage</th><th scope="col">Homepages</th><th scope="col">Share</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Phone number</th><td>4,051</td><td>84.9%</td></tr>
                        <tr><th scope="row">Street address or postcode</th><td>3,605</td><td>75.5%</td></tr>
                        <tr><th scope="row">Booking or appointment link</th><td>3,507</td><td>73.5%</td></tr>
                        <tr><th scope="row">Instagram link</th><td>3,443</td><td>72.2%</td></tr>
                        <tr><th scope="row">Facebook link</th><td>3,225</td><td>67.6%</td></tr>
                        <tr><th scope="row">Email address</th><td>2,543</td><td>53.3%</td></tr>
                        <tr><th scope="row">Opening hours with times</th><td>2,482</td><td>52.0%</td></tr>
                        <tr><th scope="row">Phone number you can tap</th><td>2,432</td><td>51.0%</td></tr>
                        <tr><th scope="row">Structured data for a business</th><td>1,799</td><td>37.7%</td></tr>
                        <tr><th scope="row">Gift cards or vouchers</th><td>931</td><td>19.5%</td></tr>
                        <tr><th scope="row">Jobs at the salon</th><td>893</td><td>18.7%</td></tr>
                        <tr><th scope="row">Price of a service</th><td>680</td><td>14.2%</td></tr>
                        <tr><th scope="row">TikTok link</th><td>425</td><td>8.9%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Client reviews are hard for a script to recognise, so we took that figure from a smaller group read by two AI models (it is in <a href="/assets/data/hair-salon-websites-2026.csv" download>the data file</a> too). 202 of 492 salons (41.1%) show reviews on the homepage or link to them. The 95% confidence interval runs from 36.8% to 45.5%.</p>

            <h2 id="booking">How many hair salons take bookings online?</h2>
            <p>At least 73.5% invite you to on the homepage. That counts any link or button to book or to request an appointment, so some of them open a contact form and someone calls you back. 22.0% show a phone number and no booking link at all (<a href="/assets/data/hair-salon-websites-2026.csv" download>data file</a>).</p>
            <Chart
                type="bar"
                unit="%"
                title="Salon homepages with a booking link"
                data={[
                    ['New Zealand', 84.7],
                    ['Australia', 77.3],
                    ['Canada', 76.5],
                    ['United States', 75.9],
                    ['United Kingdom', 65.7],
                ]}
                source="N&D Co. reading of hair salon homepages, December 2026"
                sourceUrl="/assets/data/hair-salon-websites-2026.csv"
                note="From 1,600 homepages in the United States to 85 in New Zealand."
            />
            <p>Having the button is not the same as clients using it. According to <a href="https://www.zenoti.com/thecheckin/beauty-wellness-industry-statistics-2025" target="_blank" rel="noopener noreferrer">Zenoti</a>, which sells booking software and looked at its own customers in the United States and Canada for 2024:</p>
            <blockquote cite="https://www.zenoti.com/thecheckin/beauty-wellness-industry-statistics-2025">
                <p>"The average salon books 30% of appointments online."</p>
                <p><cite>Zenoti</cite>, <a href="https://www.zenoti.com/thecheckin/beauty-wellness-industry-statistics-2025" target="_blank" rel="noopener noreferrer">Beauty and wellness industry statistics 2025</a></p>
            </blockquote>
            <p>Its page doesn't say how many salons that covers. If it is close to right, most clients still call, walk in or book the next visit at the till, and the phone number matters as much as the button.</p>

            <h2 id="platform">Booking platform vs your own form: where does the button lead?</h2>
            <p>2,137 of the 3,507 homepages with a booking link (60.9%) send people to a booking platform or load one on the page. The other 1,370 use a page or form of their own, or a system we didn't recognise. The country shares are in <a href="/assets/data/hair-salon-websites-2026.csv" download>the data file</a>.</p>
            <p>A platform shows free times and sends reminders, which a form can't do. A form costs nothing and suits a stylist who wants to talk before a colour correction. If you use a platform, link straight to your own salon's page there, so that nobody lands on a list with your competitors on it.</p>
            <p>The same link belongs on your Google listing. According to <a href="https://support.google.com/business/answer/6218037" target="_blank" rel="noopener noreferrer">Google's Business Profile help</a>, "Book an appointment" is one of the link types a business can have. Our <Link to="/blogs/google-business-profile-guide">Google Business Profile guide</Link> covers the rest of the listing.</p>

            <h2 id="phone">Can people tap your phone number?</h2>
            <p>Often not. Of the 4,051 homepages that show a number, 60.0% have a link that starts a call. On the others the number is plain text (<a href="/assets/data/hair-salon-websites-2026.csv" download>data file</a>). Some phones turn plain numbers into links on their own, but a website can't rely on it.</p>
            <p>This is a two-minute fix. In most website builders you select the number, choose "add link" and pick the phone option. Then try it on your own phone.</p>

            <h2 id="hours">How many salons show opening hours and prices?</h2>
            <p>Just over half show hours with times. Prices are much rarer on the homepage, although they are often one click away. When we also opened each salon's price and service pages for our study of <Link to="/blogs/hair-salon-prices">hair salon prices</Link>, 45.1% of the sites gave us at least one.</p>
            <div className="blog-table" role="region" aria-label="Booking, opening hours, prices and gift cards on salon homepages by country" tabIndex={0}>
                <table>
                    <caption>Hair salon homepages by country, December 2026</caption>
                    <thead>
                        <tr><th scope="col">Country</th><th scope="col">Homepages</th><th scope="col">Opening hours</th><th scope="col">Any service price</th><th scope="col">Phone link</th><th scope="col">Gift cards</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">United States</th><td>1,600</td><td>59.9%</td><td>13.2%</td><td>54.2%</td><td>22.1%</td></tr>
                        <tr><th scope="row">Canada</th><td>616</td><td>55.5%</td><td>20.1%</td><td>52.3%</td><td>17.2%</td></tr>
                        <tr><th scope="row">Australia</th><td>603</td><td>57.0%</td><td>16.1%</td><td>54.6%</td><td>24.0%</td></tr>
                        <tr><th scope="row">United Kingdom</th><td>571</td><td>49.7%</td><td>19.6%</td><td>52.4%</td><td>15.8%</td></tr>
                        <tr><th scope="row">New Zealand</th><td>85</td><td>50.6%</td><td>21.2%</td><td>54.1%</td><td>23.5%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Barber shops show prices more often: 39.7% have one on the homepage in <Link to="/blogs/barber-haircut-prices">our barber study</Link>. A barber has a short list, and a colour price depends on hair length and time. "From" prices solve most of that.</p>

            <h2 id="google">What can Google read on a salon website?</h2>
            <p>37.7% of the homepages in <a href="/assets/data/hair-salon-websites-2026.csv" download>our sample</a> carry structured data for a business, which is code that states the name, address and hours in a fixed format. Only 8.5% use the type made for the trade, called HairSalon. According to <a href="https://developers.google.com/search/docs/appearance/structured-data/local-business" target="_blank" rel="noopener noreferrer">Google's guide to local business data</a>, the narrow type is the one to pick:</p>
            <blockquote cite="https://developers.google.com/search/docs/appearance/structured-data/local-business">
                <p>"Use the most specific LocalBusiness sub-type possible"</p>
                <p><cite>Google Search Central</cite>, <a href="https://developers.google.com/search/docs/appearance/structured-data/local-business" target="_blank" rel="noopener noreferrer">Local business structured data</a></p>
            </blockquote>
            <p>We also found the opposite problem. 268 homepages give the opening hours in this code and show none that our script could find on the page. According to <a href="https://developers.google.com/search/docs/appearance/structured-data/sd-policies" target="_blank" rel="noopener noreferrer">Google's structured data policies</a>, markup shouldn't describe content that readers can't see, so put the hours on the page first.</p>

            <h2 id="old">How many salon websites look out of date?</h2>
            <p>2,829 homepages carry a copyright year. On 1,042 of them (36.8%) it is 2024 or older, and on 523 (18.5%) it is 2021 or older. Another 53 of all 4,772 still have sample text from the template, such as "lorem ipsum" or a made-up phone number. These counts are in <a href="/assets/data/hair-salon-websites-2026.csv" download>the data file</a> as well.</p>
            <p>An old year doesn't prove that the prices are old. It does make a new client wonder whether the salon is still open, and it takes a minute to correct.</p>

            <h2 id="checklist">What should a hair salon website include?</h2>
            <p>If we were fixing a salon homepage this afternoon, we'd go in this order:</p>
            <ol>
                <li>A booking button at the top that opens your own calendar or form.</li>
                <li>The phone number as a link that starts a call.</li>
                <li>Opening hours in text, with the days you are closed.</li>
                <li>The street address with a map link, and a line about parking.</li>
                <li>"From" prices for the main services, or a clear link to the price list.</li>
                <li>Photos of your own work. Ask each client before you publish one.</li>
                <li>Who works there, what each stylist is good at and who takes new clients.</li>
                <li>The cancellation and deposit rules, before people book.</li>
                <li>Structured data of the HairSalon type that repeats what the page says.</li>
            </ol>
            <p>Our guide on <Link to="/blogs/plan-a-business-website">how to plan a business website</Link> helps with the pages behind the homepage. If you would rather have it built, our <Link to="/services/website-design-development">website design and development</Link> page has what we do and our starting prices.</p>

            <h2 id="our-methodology">Our methodology</h2>
            <p>We drew 16,712 web addresses with a hair salon name at random from the public Common Crawl index. Our crawler, ShoutingToad, opened each homepage on 23 December 2026, and 7,226 loaded and described a hair business. We left out pages with fewer than 50 words, pages in other languages and copies, and a script then removed product shops, directories, beauty-only salons and domains for sale. 4,772 homepages remained.</p>
            <p>A script answered every question from the visible text and the links. To write its rules, we had two AI models read 600 random pages separately. Then we tested it on 240 new pages that neither we nor the script had used before.</p>
            <p>In that test 225 of the 240 pages (93.8%) were hair salons. On those, the script gave the same answer as the models on 99.6% of pages for the phone number, 96.9% for opening hours, 96.8% for booking, 96.4% for prices and 93.8% for the address. The test results are the last rows of <a href="/assets/data/hair-salon-websites-2026.csv" download>the CSV</a>.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read public pages only. The crawler names itself, obeys robots.txt and fills in no forms. No salon is named here or in the data file, and every group has at least 30 homepages. We build websites for small businesses, so we have an interest in the subject.</p>
            <h3 id="limitations">Limitations of this data</h3>
            <ul>
                <li>These salons have their own website with a hair salon word in the address. Salons that live only on a booking app or social media are missing.</li>
                <li>About 6% of the homepages are probably not hair salons, going by the test in <a href="/assets/data/hair-salon-websites-2026.csv" download>the data file</a>.</li>
                <li>The script misses some things. In the test it found an address 4.5 points less often than the models and a price 2.7 points less often, and an email address 3.1 points more often.</li>
                <li>Only homepages were read, and our crawler doesn't run JavaScript. A booking button that a script adds later is not counted.</li>
                <li>A .com site is placed in a country by the address or currency it shows. That lifts the figures for the United States, so we don't publish its address share. 1,272 homepages gave no clear country and count only in the total.</li>
                <li>The 95% confidence interval for a booking link is 72.2% to 74.7%, and for opening hours 50.6% to 53.4%. Every interval is in <a href="/assets/data/hair-salon-websites-2026.csv" download>the CSV</a>. They don't include the script's own mistakes.</li>
            </ul>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-need">Does a hair salon need a website if it has Instagram?</h3>
            <p>Most salons in <a href="/assets/data/hair-salon-websites-2026.csv" download>our sample</a> use both: 72.2% of the homepages link to Instagram. Instagram shows the work. A website holds the hours, the price list and the booking link in one place that you control.</p>
            <h3 id="q-prices">Should a salon show prices on its website?</h3>
            <p>We think so. Only 14.2% show one on the homepage in <a href="/assets/data/hair-salon-websites-2026.csv" download>our data</a>, so a short "from" list already tells a visitor more than most sites do. We haven't measured whether it brings more bookings.</p>
            <h3 id="q-pages">How many pages does a salon website need?</h3>
            <p>Four or five are enough for most: home, services and prices, the team, your work, and contact. A single stylist can fit all of it on one page.</p>
            <h3 id="q-compare">How do salons compare with other small businesses?</h3>
            <p>We ran similar counts on 99,479 homepages in many trades. They are in our <Link to="/blogs/small-business-website-statistics">small business website statistics</Link>.</p>
        </>
    );
}
`;export{e as default};