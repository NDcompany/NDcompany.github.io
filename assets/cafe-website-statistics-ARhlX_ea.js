var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>These cafe website statistics come from 594 cafe and coffee shop homepages in English, crawled in December 2026. Almost all of them (91.8%) show a menu or link to one. Only 54.7% also give the opening hours and the street address on the same page, and 20.9% show the price of anything to eat or drink. The counts are in <a href="/assets/data/cafe-websites-2026.csv" download>our open data file</a>.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>We read 594 cafe homepages and can split them by nine countries.</li>
                    <li>34.0% show no opening hours, and 16.0% show neither hours nor a street address.</li>
                    <li>47.3% offer online ordering or delivery. In the United States it is 73.7%, and in South Africa 23.8%.</li>
                    <li>28.5% take table bookings online. Australia leads with 40.4%.</li>
                    <li>12.3% link to a menu in PDF, a format made for paper.</li>
                </ul>
            </Callout>

            <h2 id="what-they-show">What do cafe websites show on the homepage?</h2>
            <p>A cafe homepage has three basic questions to answer: what do you serve, where are you, and are you open? The menu is nearly always there. The other two are missing more often than you would expect. The shares below are from <a href="/assets/data/cafe-websites-2026.csv" download>our December 2026 sample</a>.</p>
            <div className="blog-table" role="region" aria-label="What cafe homepages show" tabIndex={0}>
                <table>
                    <caption>What 594 cafe homepages in English show, December 2026</caption>
                    <thead>
                        <tr><th scope="col">On the homepage</th><th scope="col">Homepages</th><th scope="col">Share</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Menu, on the page or linked</th><td>545</td><td>91.8%</td></tr>
                        <tr><th scope="row">Facebook or Instagram link</th><td>470</td><td>79.1%</td></tr>
                        <tr><th scope="row">Street address</th><td>452</td><td>76.1%</td></tr>
                        <tr><th scope="row">Phone number</th><td>435</td><td>73.2%</td></tr>
                        <tr><th scope="row">Opening hours with times</th><td>392</td><td>66.0%</td></tr>
                        <tr><th scope="row">Menu, hours and address together</th><td>325</td><td>54.7%</td></tr>
                        <tr><th scope="row">Email address</th><td>287</td><td>48.3%</td></tr>
                        <tr><th scope="row">Online ordering or delivery</th><td>281</td><td>47.3%</td></tr>
                        <tr><th scope="row">Structured data for a business</th><td>191</td><td>32.2%</td></tr>
                        <tr><th scope="row">Online table booking</th><td>169</td><td>28.5%</td></tr>
                        <tr><th scope="row">Any food or drink price</th><td>124</td><td>20.9%</td></tr>
                        <tr><th scope="row">WhatsApp link</th><td>52</td><td>8.8%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Some cafes keep the hours on a contact page, and that is one more tap for someone standing on the street. A few haven't finished the site at all. We found template leftovers on live pages, including a sample phone number, a sample email address and blocks of "lorem ipsum" text.</p>

            <h2 id="hours">How many cafes show their opening hours?</h2>
            <p>Two in three. The other 202 homepages in <a href="/assets/data/cafe-websites-2026.csv" download>our data</a> have no opening times on them. Google may still show the hours from the cafe's Business Profile, but then the owner has two places to keep correct, and a visitor who sees different times in each doesn't know which to believe.</p>
            <Chart
                type="bar"
                unit="%"
                title="Cafe homepages with menu, hours and address"
                data={[
                    ['United States', 73.7],
                    ['Australia', 73.1],
                    ['Canada', 68.8],
                    ['New Zealand', 63.6],
                    ['United Kingdom', 59],
                    ['Ireland', 48.8],
                    ['South Africa', 47.6],
                    ['India', 40.5],
                    ['United Arab Emirates', 30.6],
                ]}
                source="N&D Co. reading of 594 cafe homepages, December 2026"
                sourceUrl="/assets/data/cafe-websites-2026.csv"
                note="From 95 homepages in the United States to 36 in the United Arab Emirates. The order is a guide, because the groups are small."
            />
            <p>In the Emirates and India the gap comes mostly from hours and addresses. The menu is on 97.2% and 90.5% of the homepages there, but half of the Emirati ones and 52.4% of the Indian ones show opening times (<a href="/assets/data/cafe-websites-2026.csv" download>data file</a>).</p>

            <h2 id="menu">Web page vs PDF: how should a cafe publish its menu?</h2>
            <p>We would put the menu on a normal web page. 73 of the 594 homepages (12.3%) in <a href="/assets/data/cafe-websites-2026.csv" download>our sample</a> link to a PDF, usually the file that went to the printer. It saves work, but it is awkward on a phone. According to <a href="https://www.nngroup.com/articles/pdf-unfit-for-human-consumption/" target="_blank" rel="noopener noreferrer">Nielsen Norman Group</a>, which has tested how people use websites for more than 20 years:</p>
            <blockquote cite="https://www.nngroup.com/articles/pdf-unfit-for-human-consumption/">
                <p>"PDFs are typically large masses of text and images. The format is intended and optimized for print."</p>
                <p><cite>Nielsen Norman Group</cite>, <a href="https://www.nngroup.com/articles/pdf-unfit-for-human-consumption/" target="_blank" rel="noopener noreferrer">PDF: Still Unfit for Human Consumption, 20 Years Later</a></p>
            </blockquote>
            <p>A web page is also easier to change when a dish runs out or the milk price goes up. If you like the printed layout, keep the PDF as a second link for people who want to print it.</p>

            <h2 id="prices">Should a cafe show its prices online?</h2>
            <p>Most don't on the homepage. Of the 594 homepages in <a href="/assets/data/cafe-websites-2026.csv" download>our sample</a>, 124 show at least one price for food or drink. Many more will have them one click away, on the menu page, which we didn't open for this count.</p>
            <p>We think prices belong on the menu page at least. A student with a laptop and a parent with three children both want to know what the visit will cost. This is our opinion: we haven't measured whether prices bring more people in. If you change them often, put a date at the top of the menu so that nobody argues at the till.</p>

            <h2 id="ordering">How many cafes take orders and bookings online?</h2>
            <p>62.8% of the homepages in <a href="/assets/data/cafe-websites-2026.csv" download>our data</a> offer at least one of the two. Which one depends on the country. In the United States ordering is far ahead of booking, and in New Zealand it is the other way round.</p>
            <div className="blog-table" role="region" aria-label="Online ordering and table booking on cafe homepages by country" tabIndex={0}>
                <table>
                    <caption>Online ordering and table booking on cafe homepages, December 2026</caption>
                    <thead>
                        <tr><th scope="col">Country</th><th scope="col">Homepages</th><th scope="col">Online ordering</th><th scope="col">Table booking</th><th scope="col">Opening hours</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">United States</th><td>95</td><td>73.7%</td><td>14.7%</td><td>77.9%</td></tr>
                        <tr><th scope="row">New Zealand</th><td>55</td><td>25.5%</td><td>34.5%</td><td>70.9%</td></tr>
                        <tr><th scope="row">Australia</th><td>52</td><td>42.3%</td><td>40.4%</td><td>82.7%</td></tr>
                        <tr><th scope="row">Canada</th><td>48</td><td>43.8%</td><td>27.1%</td><td>72.9%</td></tr>
                        <tr><th scope="row">Ireland</th><td>43</td><td>53.5%</td><td>32.6%</td><td>60.5%</td></tr>
                        <tr><th scope="row">South Africa</th><td>42</td><td>23.8%</td><td>21.4%</td><td>59.5%</td></tr>
                        <tr><th scope="row">India</th><td>42</td><td>54.8%</td><td>33.3%</td><td>52.4%</td></tr>
                        <tr><th scope="row">United Kingdom</th><td>39</td><td>25.6%</td><td>17.9%</td><td>71.8%</td></tr>
                        <tr><th scope="row">United Arab Emirates</th><td>36</td><td>36.1%</td><td>27.8%</td><td>50.0%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>You don't need both. A small coffee bar with six seats has little use for table booking, and a brunch place that fills up on Sundays does. For the wider trade, our <Link to="/blogs/restaurant-website-statistics">restaurant website statistics</Link> cover 10,667 restaurants, cafes, takeaways and bars, and how many of their sites are run by an ordering platform.</p>

            <h2 id="google">What can Google read on a cafe website?</h2>
            <p>About a third of the homepages (32.2% in <a href="/assets/data/cafe-websites-2026.csv" download>our sample</a>) carry structured data for a business. That is code visitors don't see, which states the name, address and hours in a fixed format. According to <a href="https://developers.google.com/search/docs/appearance/structured-data/local-business" target="_blank" rel="noopener noreferrer">Google's guide to local business data</a>, a cafe can add its hours and the address of its menu page there:</p>
            <blockquote cite="https://developers.google.com/search/docs/appearance/structured-data/local-business">
                <p>"For food establishments, the fully-qualified URL of the menu."</p>
                <p><cite>Google Search Central</cite>, <a href="https://developers.google.com/search/docs/appearance/structured-data/local-business" target="_blank" rel="noopener noreferrer">Local business structured data</a>, on the menu property</p>
            </blockquote>
            <p>Our post on <Link to="/blogs/restaurant-schema-markup">restaurant schema markup</Link> has code you can copy and change. The code should repeat what the page says. According to <a href="https://developers.google.com/search/docs/appearance/structured-data/sd-policies" target="_blank" rel="noopener noreferrer">Google's structured data policies</a>, content in the markup that readers can't see on the page is not allowed, so write the hours on the page first.</p>

            <h2 id="checklist">What should a cafe website include?</h2>
            <p>One good page is enough for most cafes. In this order:</p>
            <ol>
                <li>The address with a map link, and today's opening hours, near the top and in text.</li>
                <li>Holiday hours, updated before the holiday.</li>
                <li>The menu as a web page, with prices and a date.</li>
                <li>One main button: order, book or get directions. Pick the thing most of your visitors want.</li>
                <li>A phone number people can tap.</li>
                <li>Your own photos of the room, the counter and the food.</li>
                <li>What people often ask: allergies and vegan dishes, Wi-Fi, dogs, prams, parking.</li>
                <li>Structured data that matches all of this.</li>
            </ol>
            <p>Then open the site on your phone and check that every sample text from the template is gone. If you would rather have someone build it, our <Link to="/services/website-design-development">website design and development</Link> page lists what we do and our starting prices. To see how other trades compare, read our <Link to="/blogs/small-business-website-statistics">small business website statistics</Link>.</p>

            <h2 id="our-methodology">Our methodology</h2>
            <p>We found the sites in the public Common Crawl index by words such as "cafe", "coffee" and "espresso" in their address. Our crawler, ShoutingToad, read each homepage once between 1 and 14 December 2026. That gave 706 homepages in English.</p>
            <p>Two AI models then read every page separately and answered the same questions, such as "are opening hours shown with times?". They agreed on 97.6% or more of the answers to every question. We settled the rest ourselves. We also searched the full text of pages where both models had found nothing, and corrected 11 answers.</p>
            <p>112 of the 706 turned out not to be cafes and were left out: coffee brands without a cafe, restaurants and bars, language schools, suppliers and guides. That left 594. Links to social networks, WhatsApp, PDF menus and structured data were counted by a script.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read public pages only. The crawler names itself, obeys robots.txt and fills in no forms. No cafe is named here or in the data file, and every group in it has at least 30 homepages. We build websites for small businesses, so we have an interest in the subject.</p>
            <h3 id="limitations">Limitations of this data</h3>
            <ul>
                <li>This is not a random sample of cafes. Each site has a cafe word in its address, so a coffee shop known only by a brand name is under-represented.</li>
                <li>Some places that call themselves a cafe serve full meals, and we kept them.</li>
                <li>Only homepages were read. Hours or prices on another page don't count here, and our crawler doesn't run JavaScript, so it can miss what a script adds later.</li>
                <li>A .com site is placed in a country by the address or phone number it shows. That lifts the address, phone and hours figures for the United States most of all.</li>
                <li>The country groups are small. The 95% confidence interval for menu, hours and address together is 64.0% to 81.5% in the United States and 18.0% to 46.9% in the Emirates. For all 594 it is 50.7% to 58.7%. Every interval is in <a href="/assets/data/cafe-websites-2026.csv" download>the CSV</a>.</li>
                <li>Only 28 homepages showed the price of a coffee we could compare, too few to publish a typical price.</li>
            </ul>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-need">Does a cafe need a website?</h3>
            <p>Instagram and a Google Business Profile will carry a small cafe for some time. A website adds a menu you control, a page to link from everywhere, and an address that stays yours if you leave a platform. In <Link to="/blogs/how-many-businesses-have-a-website">our count of local businesses in ten countries</Link>, 31.6% of the cafes on OpenStreetMap listed one. The true share is higher, because many map entries leave the website out.</p>
            <h3 id="q-order">Do most cafes offer online ordering?</h3>
            <p>Just under half do: 281 of the 594 homepages (47.3%) in <a href="/assets/data/cafe-websites-2026.csv" download>our December 2026 sample</a>. In the United States it is 73.7%.</p>
            <h3 id="q-pages">How many pages does a cafe website need?</h3>
            <p>One page can hold the hours, the address, the story and the photos. Give the menu its own page, so you can link to it from Google, Instagram and a QR code on the table.</p>
            <h3 id="q-social">Is a social media link enough for hours and location?</h3>
            <p>We wouldn't rely on it. 79.1% of the homepages in <a href="/assets/data/cafe-websites-2026.csv" download>our data</a> link to Facebook or Instagram, but someone without an account may be asked to log in before they see anything. Put both facts on your own page.</p>
        </>
    );
}
`;export{e as default};