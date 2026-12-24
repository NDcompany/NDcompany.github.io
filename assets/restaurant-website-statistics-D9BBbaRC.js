var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>About 7 in 10 restaurants and cafes have a working website, across the ten countries we studied. It is roughly 81% in the United Kingdom, 79% in the United States and 28% in the United Arab Emirates. We counted 555,447 restaurants and cafes in ten countries in December 2026, then read the homepages of 10,667 restaurants, cafes, pizzerias, takeaways and bars to see what is on them. About one in seven of those sites runs through an ordering platform, not the restaurant. The figures are in <a href="/assets/data/restaurant-websites-2026.csv">our data file</a>.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>About 70% of restaurants and cafes in our ten countries have a working website, an estimate from <a href="/assets/data/restaurant-websites-2026.csv">our December 2026 sample</a> of 555,447 places.</li>
                    <li>Only 2.2% list a Facebook or Instagram page and no website.</li>
                    <li>13.7% of the 10,667 sites we read run through an ordering platform. For takeaways it is 27.6%.</li>
                    <li>Just 36.3% of those platform-run sites show a phone number on the homepage. On restaurants&apos; own sites it is at least 77.0%.</li>
                    <li>At least 77.0% of own sites have a menu on the homepage or one click away, and 10.2% offer it as a PDF.</li>
                </ul>
            </Callout>

            <h2 id="how-many">How many restaurants have a website?</h2>
            <p>The share depends on the country more than on anything else. The first figure in the table is a count: how many restaurants and cafes carry a website link on OpenStreetMap, the free map that volunteers edit. That is a floor, because the map misses many sites. The second is our estimate after we searched for 300 unlinked businesses by hand, most of them restaurants and cafes, in December 2026.</p>
            <div className="blog-table" role="region" aria-label="Restaurants and cafes with a website, by country" tabIndex={0}>
                <table>
                    <caption>Restaurants and cafes with a website in ten countries, December 2026</caption>
                    <thead>
                        <tr><th scope="col">Country</th><th scope="col">Places counted</th><th scope="col">Website on the map</th><th scope="col">Working website, estimated</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">United Kingdom</th><td>68,061</td><td>26.8%</td><td>81%</td></tr>
                        <tr><th scope="row">United States</th><td>235,665</td><td>38.5%</td><td>79%</td></tr>
                        <tr><th scope="row">Netherlands</th><td>22,474</td><td>69.3%</td><td>75%</td></tr>
                        <tr><th scope="row">Canada</th><td>36,094</td><td>33.8%</td><td>73%</td></tr>
                        <tr><th scope="row">New Zealand</th><td>8,046</td><td>25.1%</td><td>61%</td></tr>
                        <tr><th scope="row">Australia</th><td>31,336</td><td>23.2%</td><td>57%</td></tr>
                        <tr><th scope="row">Ireland</th><td>6,301</td><td>29.8%</td><td>57%</td></tr>
                        <tr><th scope="row">Germany</th><td>134,263</td><td>50.3%</td><td>56%</td></tr>
                        <tr><th scope="row">Singapore</th><td>5,890</td><td>16.9%</td><td>48%</td></tr>
                        <tr><th scope="row">United Arab Emirates</th><td>7,317</td><td>10.3%</td><td>28%</td></tr>
                        <tr><th scope="row">All ten</th><td>555,447</td><td>39.1%</td><td>70%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Read each estimate as a band, not a point. It rests on 22 to 27 trading businesses per country, so it can be off by 6 to 16 points either way. Restaurants are ahead of cafes on the map: 41.6% of 416,092 restaurants link to a website, against 31.6% of 139,355 cafes. Chains are left out of both. Dentists, hairdressers and lawyers are in <Link to="/blogs/how-many-businesses-have-a-website">our count of local businesses with a website</Link>, the parent study from 2026.</p>

            <h2 id="do-diners-look">Do diners look at the website?</h2>
            <p>Most do, at least some of the time. According to <a href="https://pos.toasttab.com/blog/on-the-line/restaurant-reviews-and-ratings-data" target="_blank" rel="noopener noreferrer">a survey by Toast</a>, a company that sells restaurant software, 32% of diners always check a restaurant&apos;s website before a visit and 51% sometimes do. Only 4% never do. They come for a few plain facts: the menu, the hours, the address and how to book. So the test of a restaurant website is how fast it gives those answers.</p>

            <h2 id="who-runs-it">Your own website vs one run by an ordering platform</h2>
            <p>Some restaurant websites belong to an ordering platform. They carry the restaurant&apos;s name in the address and its menu on the page, but the privacy policy, the terms and the order button are the platform&apos;s. We found 1,465 of them among 10,667 sites in our December 2026 sample, or 13.7%. The share is 27.6% for takeaways and 19.8% for pizzerias, and below 6% for restaurants, cafes and bars.</p>
            <Chart
                type="bar"
                unit="%"
                title="Websites that run through an ordering platform, by type of place, December 2026"
                data={[
                    ['Takeaways', 27.6],
                    ['Pizzerias', 19.8],
                    ['Restaurants', 5.4],
                    ['Cafes', 1.8],
                    ['Bars', 1.4],
                ]}
                source="N&D Co. check of 10,667 eatery homepages, 1 to 14 December 2026"
                sourceUrl="/assets/data/restaurant-websites-2026.csv"
            />
            <p>Some owners ask for such a site, because it is quick and takes orders from day one. Others may not know it exists. Germany&apos;s competition authority looked at one delivery platform&apos;s practice and closed the case in July 2023 without settling the legal question. It was critical of sites that make people use the platform without meaning to. According to <a href="https://www.bundeskartellamt.de/SharedDocs/Meldung/EN/Pressemitteilungen/2023/12_07_2023_Lieferando.html" target="_blank" rel="noopener noreferrer">the Bundeskartellamt</a>, owners there have a choice:</p>
            <blockquote cite="https://www.bundeskartellamt.de/SharedDocs/Meldung/EN/Pressemitteilungen/2023/12_07_2023_Lieferando.html">
                <p>restaurants can refrain from having Lieferando set up their websites or object to this practice.</p>
                <cite>Bundeskartellamt, press release of 12 July 2023</cite>
            </blockquote>
            <h3 id="what-you-lose">What a platform-run site leaves out</h3>
            <p>It is built to sell food, and the rest is thin. Nearly all of these sites show a menu (99.8%) and take orders. But only 36.3% show a phone number on the homepage, 42.0% show opening hours and 7.5% link to the restaurant&apos;s Instagram or Facebook page (<a href="/assets/data/restaurant-websites-2026.csv">our 2026 data</a>). A guest who wants to ask about an allergy or book for twelve has to look elsewhere. And if you leave the platform, the address may not be yours to keep, so ask before you sign.</p>

            <h2 id="what-they-show">What restaurant websites show, and what is missing</h2>
            <p>We read 8,017 homepages that the place runs itself and that hold at least 50 words of text. The table sets them beside the 1,461 platform-run ones with text. All figures are from our December 2026 sample and describe the homepage only, so a phone number on the contact page alone doesn&apos;t count.</p>
            <div className="blog-table" role="region" aria-label="What own and platform-run restaurant homepages show" tabIndex={0}>
                <table>
                    <caption>What eatery homepages show, December 2026 sample of 9,478 sites with text</caption>
                    <thead>
                        <tr><th scope="col">On the homepage</th><th scope="col">Own website</th><th scope="col">Run by a platform</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Menu, there or one click away</th><td>77.0% or more</td><td>99.8%</td></tr>
                        <tr><th scope="row">Phone number</th><td>77.0% or more</td><td>36.3%</td></tr>
                        <tr><th scope="row">Opening hours, on the page or in its code</th><td>67.6%</td><td>42.0%</td></tr>
                        <tr><th scope="row">Instagram or Facebook link</th><td>66.6%</td><td>7.5%</td></tr>
                        <tr><th scope="row">Table booking or reservations</th><td>41.9%</td><td>20.4%</td></tr>
                        <tr><th scope="row">Online ordering</th><td>34.2%</td><td>99.9%</td></tr>
                        <tr><th scope="row">Business details in code</th><td>28.0%</td><td>17.9%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Some of the gaps are cheap to close. About 1 in 3 own sites don&apos;t give opening hours on the homepage, and 26.0% have no meta description, the short text Google may show under your name. The last row of the table is structured data, code that tells Google your address, hours and cuisine. Our guide to <Link to="/blogs/restaurant-schema-markup">restaurant schema markup</Link> has an example to copy.</p>
            <h3 id="pdf">Menus in a PDF</h3>
            <p>A PDF menu is a file made for paper. On a phone it opens small, so people pinch and drag to read it. We found one on 10.2% of own sites: 14.1% of restaurants, 10.6% of cafes and 4.0% of takeaways in <a href="/assets/data/restaurant-websites-2026.csv">our 2026 sample</a>. Google can read a PDF, according to <a href="https://developers.google.com/search/docs/crawling-indexing/indexable-file-types" target="_blank" rel="noopener noreferrer">its list of file types</a>, so the problem is your guests, not Google. Put the dishes on a normal page and keep the PDF for printing.</p>

            <h2 id="by-type">Restaurants, cafes, pizzerias, takeaways and bars compared</h2>
            <p>Each type of place leans its own way. Restaurants push bookings, takeaways push orders, and cafes push Instagram. These are own websites only, in our December 2026 sample. Bars and cafes are the most likely to give a visitor nothing to act on: about 1 in 5 of their homepages showed no menu, order button or booking that we could find.</p>
            <div className="blog-table" role="region" aria-label="Own websites by type of place" tabIndex={0}>
                <table>
                    <caption>Own websites by type of place, December 2026 sample of 8,017 homepages</caption>
                    <thead>
                        <tr><th scope="col">Type</th><th scope="col">Sites</th><th scope="col">Booking</th><th scope="col">Online ordering</th><th scope="col">Opening hours</th><th scope="col">Instagram</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Restaurants</th><td>2,631</td><td>62.0%</td><td>29.3%</td><td>70.1%</td><td>60.5%</td></tr>
                        <tr><th scope="row">Pizzerias</th><td>2,230</td><td>30.4%</td><td>44.2%</td><td>67.4%</td><td>48.8%</td></tr>
                        <tr><th scope="row">Cafes</th><td>1,369</td><td>38.1%</td><td>19.4%</td><td>63.0%</td><td>65.7%</td></tr>
                        <tr><th scope="row">Takeaways</th><td>1,196</td><td>19.1%</td><td>53.2%</td><td>68.2%</td><td>38.5%</td></tr>
                        <tr><th scope="row">Bars</th><td>591</td><td>49.9%</td><td>14.2%</td><td>66.7%</td><td>60.1%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Countries differ too, in <a href="/assets/data/restaurant-websites-2026.csv">the same 2026 sample</a>. In the United States 67.7% of own sites take orders online, and 83.3% give their hours. In the United Kingdom it is 41.8% and 70.8%, and in the United Arab Emirates 33.0% and 60.2%. The Emirates figures come from 103 sites, so treat them as rough.</p>

            <h2 id="check">A ten-minute check of your own site</h2>
            <p>This list follows the gaps we measured in 2026, the most basic first. Do it on your phone, on mobile data, the way a guest standing on the street would.</p>
            <ol>
                <li>Search your restaurant&apos;s name and town. Is the first site yours, or a platform&apos;s copy?</li>
                <li>Open your homepage. Can you see the hours, address and phone number without scrolling far?</li>
                <li>Tap the phone number. It should start a call.</li>
                <li>Open the menu. It should be readable without zooming, with current prices.</li>
                <li>Scroll to the bottom and open the privacy policy. Whose name is on it?</li>
                <li>Check that your <Link to="/blogs/google-business-profile-guide">Google Business Profile</Link> links to your own site and your preferred order link.</li>
            </ol>
            <p>On the last step, Google lets you choose which order button comes first. According to <a href="https://support.google.com/business/answer/10842217" target="_blank" rel="noopener noreferrer">its help page on ordering</a>, you can also add your own link and hide providers you don&apos;t want:</p>
            <blockquote cite="https://support.google.com/business/answer/10842217">
                <p>For pickup and delivery, you can mark third-party order options and links as preferred.</p>
                <cite>Google Business Profile Help, Manage online ordering options</cite>
            </blockquote>
            <p>If you find a site in your name that you never asked for, write to the platform and ask who controls the address and how to switch it off.</p>
            <p>If you need a site of your own, our <Link to="/blogs/small-business-website-cost">guide to small business website costs</Link> lists what agencies charge. Our <Link to="/services/website-design-development">website design service</Link> is one way to get it built, and our <Link to="/restaurant-marketing">restaurant marketing</Link> page shows the work we do for food businesses.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="percent">What percentage of restaurants have a website?</h3>
            <p>About 70% of restaurants and cafes in the ten countries we studied in December 2026, by our estimate. The UK and US are near 80%, Germany is at about 56% and the UAE at about 28%. A survey of owners measures something else: what they say, and only those who answer.</p>
            <h3 id="need">Does a restaurant need a website if it has Instagram?</h3>
            <p>It helps to have both. Only 2.2% of the 555,447 places in our 2026 sample list a social page and no website. Instagram shows the food well, but it is a poor place to find hours, a full menu or a booking form, and you don&apos;t control who sees a post.</p>
            <h3 id="include">What should a restaurant website include?</h3>
            <p>Put the opening hours, address, phone number, menu with prices and a booking or order button on the homepage, or one tap away. In our 2026 sample about 1 in 3 sites lacked hours there. Photos and your story come after that.</p>
            <h3 id="not-mine">Why is there a website with my restaurant&apos;s name that I did not make?</h3>
            <p>It may belong to a delivery or ordering platform you signed up with. Look at the privacy policy and the terms at the bottom of the page. If they name a platform, check your contract with it, then ask the platform in writing to hand over or remove the site.</p>
            <h3 id="pdf-ok">Is a PDF menu bad for SEO?</h3>
            <p>Not in itself. Google can index a PDF. The trouble is for people on phones, who have to zoom and drag. One in ten own sites in our 2026 sample used one. A normal web page is easier to read, easier to update and easier to link to.</p>

            <h2 id="method">Our methodology</h2>
            <p>The count uses OpenStreetMap entries tagged as a restaurant or cafe in ten countries, read from 6 to 8 December 2026, without chains. The estimate adds two checks from the same days: about 4 in 5 listed sites worked, and we searched by hand for 300 places with no site listed. For the homepages, we analyzed 10,667 sites in 28 countries that our crawler, ShoutingToad, read from 1 to 14 December. They were found in the public Common Crawl index by trade words in the address and confirmed from the page itself.</p>
            <p>We call a site platform-run when its own privacy, terms or cookie link goes to an ordering platform, or when its order link is marked as that platform&apos;s microsite. On 17 December 2026 we checked 20 of those and all 20 were right. Of 37 own sites where we saw no phone number, 9 did have one behind a call button. Of 38 without hours, 3 had them. So we publish the phone and menu shares as minimums. Map data © OpenStreetMap contributors.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read public homepages only, once each. The crawler names itself, obeys robots.txt and fills in no forms. No restaurant is named in this post or in the data file, which holds totals only. We design websites for restaurants, so we have an interest in the subject. That is why the method and the numbers are open.</p>

            <h2 id="limitations">Limitations of this data</h2>
            <ul>
                <li>The sites we read have a trade word in the address, such as pizza or kebab. Ordering platforms often pick such names, so the 13.7% in our 2026 sample is likely higher than the share among all restaurants.</li>
                <li>The 95% confidence interval (Wilson score) is 13.1% to 14.4% for platform-run sites and 33.9% to 38.8% for their phone numbers (<a href="/assets/data/restaurant-websites-2026.csv">data file</a>). It covers sampling only.</li>
                <li>Some sites in the sample are not places to eat. In a hand check of 50 own sites with no menu, about a third were suppliers, blogs or other businesses.</li>
                <li>11.1% of the sites showed under 50 words before scripts ran. We left them out of the tables, because our crawler doesn&apos;t run JavaScript.</li>
                <li>OpenStreetMap is edited by volunteers, and its coverage differs by country. The estimates by country rest on small hand checks.</li>
            </ul>
        </>
    );
}
`;export{e as default};