var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>A standard men's haircut at a barber costs a median of $35 in the United States, £20 in the UK, CA$33.50 in Canada, A$50 in Australia and NZ$40 in New Zealand. We took these barber haircut prices from the websites of 398 shops in December 2026. We also read 936 barber homepages to see how many show a price at all. Only 39.7% do. Every figure is in <a href="/assets/data/barber-haircut-prices-2026.csv" download>our open data file</a>.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>In the United States half of the 150 shops charge between $30 and $41 for a standard cut. The median is $35.</li>
                    <li>In the UK the median of 82 shops is £20, and half charge between £16 and £23.25.</li>
                    <li>79.7% of barber homepages have an online booking button or link. 39.7% show any price.</li>
                    <li>Of the 746 shops that take bookings online, 44.8% had no price on the homepage or the price pages we opened.</li>
                    <li>A skin fade costs more than the standard cut at 100 of the 129 shops where we could compare them.</li>
                </ul>
            </Callout>

            <h2 id="prices">How much do barbers charge for a men's haircut?</h2>
            <p>The table shows each country in its own currency. Nothing is converted, because exchange rates would say more about currencies than about barbers. "Middle half" leaves out the cheapest quarter and the dearest quarter of the shops in <a href="/assets/data/barber-haircut-prices-2026.csv" download>our December 2026 sample</a>.</p>
            <div className="blog-table" role="region" aria-label="Price of a standard men's haircut by country" tabIndex={0}>
                <table>
                    <caption>Price of a standard men's haircut on barbers' websites, December 2026</caption>
                    <thead>
                        <tr><th scope="col">Country</th><th scope="col">Shops</th><th scope="col">Median</th><th scope="col">Middle half</th><th scope="col">Lowest and highest</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">United States</th><td>150</td><td>$35</td><td>$30 to $41</td><td>$14 to $77</td></tr>
                        <tr><th scope="row">United Kingdom</th><td>82</td><td>£20</td><td>£16 to £23.25</td><td>£8 to £55</td></tr>
                        <tr><th scope="row">Canada</th><td>72</td><td>CA$33.50</td><td>CA$29 to CA$39</td><td>CA$19 to CA$70</td></tr>
                        <tr><th scope="row">Australia</th><td>54</td><td>A$50</td><td>A$40 to A$56</td><td>A$25 to A$80</td></tr>
                        <tr><th scope="row">New Zealand</th><td>40</td><td>NZ$40</td><td>NZ$35 to NZ$45</td><td>NZ$30 to NZ$58</td></tr>
                    </tbody>
                </table>
            </div>
            <p>We mean the plain adult cut: "haircut", "regular", "classic" or "gents". Deals, student and senior rates, fades and beard packages are left out. Where a shop gives a range, we took the low end. Tips are not in these numbers, and neither is anything a booking app adds at checkout.</p>
            <p>These are the shops that publish a price. We can't say what the others charge.</p>

            <h2 id="fade">What do a skin fade and a child's cut cost?</h2>
            <p>A fade is usually a little dearer. At the 129 shops where our script found both prices, the fade costs more at 100, the same at 17 and less at 12. The typical fade is 11% above the standard cut, so about $39 where the cut is $35 (<a href="/assets/data/barber-haircut-prices-2026.csv" download>data file</a>).</p>
            <p>Children pay less. At 138 shops the typical child's cut is 83% of the adult price, which is about $29 beside a $35 cut. The age limit varies from shop to shop, so check it before you compare.</p>

            <h2 id="rising">Are haircut prices going up?</h2>
            <p>They rose in both countries where we checked the official index. According to the <a href="https://www.bls.gov/news.release/cpi.t02.htm" target="_blank" rel="noopener noreferrer">US Bureau of Labor Statistics</a>, haircuts and other personal care services cost 4.3% more in November 2026 than a year earlier. According to the <a href="https://www.ons.gov.uk/economy/inflationandpriceindices/timeseries/l7il/mm23" target="_blank" rel="noopener noreferrer">UK Office for National Statistics</a>, its index for men's and children's hairdressing went from 157.0 to 162.9 over the same months, which is 3.8% by our arithmetic.</p>
            <p>If your price hasn't moved for two years, that is a fair reason to look at it. On a £20 cut, 3.8% is 76p.</p>

            <h2 id="websites">How many barbers show prices on their website?</h2>
            <p>39.7% of the 936 homepages show a price for something. When a homepage had none, we opened the shop's own price or service pages if we had them. That brought the shops with a readable haircut price to 52.2% (<a href="/assets/data/barber-haircut-prices-2026.csv" download>the CSV has each country</a>).</p>
            <div className="blog-table" role="region" aria-label="What barber homepages show by country" tabIndex={0}>
                <table>
                    <caption>What barber homepages show, December 2026</caption>
                    <thead>
                        <tr><th scope="col">Country</th><th scope="col">Homepages</th><th scope="col">Online booking</th><th scope="col">Opening hours</th><th scope="col">Any price</th><th scope="col">Haircut price, homepage or price page</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">United States</th><td>298</td><td>82.9%</td><td>66.4%</td><td>39.9%</td><td>50.3%</td></tr>
                        <tr><th scope="row">Canada</th><td>123</td><td>83.7%</td><td>66.7%</td><td>51.2%</td><td>58.5%</td></tr>
                        <tr><th scope="row">United Kingdom</th><td>121</td><td>70.2%</td><td>70.2%</td><td>47.9%</td><td>67.8%</td></tr>
                        <tr><th scope="row">Australia</th><td>105</td><td>74.3%</td><td>64.8%</td><td>36.2%</td><td>51.4%</td></tr>
                        <tr><th scope="row">New Zealand</th><td>61</td><td>77.0%</td><td>75.4%</td><td>47.5%</td><td>65.6%</td></tr>
                        <tr><th scope="row">Ireland</th><td>40</td><td>85.0%</td><td>70.0%</td><td>42.5%</td><td>50.0%</td></tr>
                        <tr><th scope="row">All 936</th><td>936</td><td>79.7%</td><td>64.3%</td><td>39.7%</td><td>52.2%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>The groups for New Zealand and Ireland are small, so treat them as a direction. We found prices at only 20 Irish shops, too few to give a median.</p>

            <h2 id="booking-vs-price">Online booking vs a price list</h2>
            <p>Online booking is on 79.7% of barber homepages, against 70.1% for dentists in <Link to="/blogs/dental-website-statistics">our dental website statistics</Link>. A price is on half as many.</p>
            <Chart
                type="bar"
                unit="%"
                title="What 936 barber homepages show"
                data={[
                    ['Street address', 80.6],
                    ['Phone number', 80.2],
                    ['Online booking', 79.7],
                    ['Opening hours', 64.3],
                    ['Email address', 42.3],
                    ['Any price', 39.7],
                    ['Walk-ins welcome', 31.8],
                    ['Customer reviews', 28.1],
                ]}
                source="N&D Co. reading of 936 barber homepages in English, December 2026"
                sourceUrl="/assets/data/barber-haircut-prices-2026.csv"
            />
            <p>Many booking apps show the price once you tap through, so the customer does learn it, only later and on the app's page. We think the number belongs on your own site first. We haven't tested whether that brings more bookings.</p>

            <h2 id="rules">Do barbers have to display their prices?</h2>
            <p>In Ireland, yes, at the shop. According to the <a href="https://www.ccpc.ie/business/help-for-business/guidelines-for-business/hairdressers/" target="_blank" rel="noopener noreferrer">Competition and Consumer Protection Commission</a>, a hairdresser or barber must put up:</p>
            <blockquote cite="https://www.ccpc.ie/business/help-for-business/guidelines-for-business/hairdressers/">
                <p>"a notice setting out the prices of all your services"</p>
                <p><cite>Competition and Consumer Protection Commission</cite>, <a href="https://www.ccpc.ie/business/help-for-business/guidelines-for-business/hairdressers/" target="_blank" rel="noopener noreferrer">guidelines for hairdressers</a></p>
            </blockquote>
            <p>A ground-floor shop on the street puts it outside or in the window. Any other shop puts it just inside the entrance. The letters must be at least 6mm high. The page says nothing about websites, and we didn't check the rules in other countries. This is not legal advice.</p>

            <h2 id="checklist">What should a barber's website show?</h2>
            <ol>
                <li>The price of a standard cut, in text, near the top. Add fades, beards, children and seniors below it.</li>
                <li>A booking button, or a plain line saying you take walk-ins. 31.8% of homepages in <a href="/assets/data/barber-haircut-prices-2026.csv" download>our sample</a> say walk-ins are welcome.</li>
                <li>Opening hours for every day, including the day you close.</li>
                <li>The address with a map link, and a phone number people can tap.</li>
                <li>The date of the price list. A visitor can then tell this year's prices from old ones.</li>
            </ol>
            <p>Put the same prices on your Google listing. The help page for Business Profile services says:</p>
            <blockquote cite="https://support.google.com/business/answer/9455399">
                <p>"You can add info such as price and description."</p>
                <p><cite>Google Business Profile Help</cite>, <a href="https://support.google.com/business/answer/9455399" target="_blank" rel="noopener noreferrer">Manage your services</a></p>
            </blockquote>
            <p>If you are starting from nothing, our guide on <Link to="/blogs/plan-a-business-website">how to plan a business website</Link> gives the order of work. What we build, and what it costs, is on our <Link to="/services/website-design-development">website design and development</Link> page.</p>

            <h2 id="our-methodology">Our methodology</h2>
            <p>We found the sites in the public Common Crawl index by barber words in their address. Our crawler, ShoutingToad, read each homepage once between 1 and 14 December 2026. That gave 1,097 pages in English. Two AI models read each page separately and answered the same questions. Both called 936 of them a barber shop, a men's hair salon or a chain of them. They agreed that 154 were something else, such as a supplier or a school, and we left out the 7 they disagreed on.</p>
            <p>For shops with no haircut price on the homepage, we read 197 sets of their own price or service pages. The two models read 120 of these, and one model read the other 77. Where the models gave different answers, the page was read again and the price settled or left out.</p>
            <p>We then checked random samples on 23 December 2026. Of 24 homepage prices, 23 were right, and we removed the wrong one. All 12 homepages marked as having no online booking had none. Of 12 marked as having no opening hours, one did have them, and we corrected it.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read public pages only. The crawler names itself, obeys robots.txt and fills in no forms. No shop is named here or in the data file, and every group has at least 30 shops. We design websites for small businesses, so we have an interest in the subject.</p>
            <h3 id="limitations">Limitations of this data</h3>
            <ul>
                <li>The shops have a website of their own and a barber word in its address. Shops that live only on a booking app or social media are missing, and they may charge less.</li>
                <li>We only know the prices that shops publish. Someone who charges a lot may prefer to say so in person.</li>
                <li>A .com site is placed in a country by the address or phone number it shows, so the United States row leans towards fuller pages. For 134 homepages we couldn't tell the country. They count in the total only.</li>
                <li>Our crawler doesn't run JavaScript or read text inside pictures, so a price list saved as a photo counts as no price.</li>
                <li>Fade and child prices were matched by a script. In samples of 15, one or two were matched wrongly, so read them as approximate.</li>
                <li>The 95% confidence interval for the median is $35 to $40 in the United States, £18.50 to £21 in the UK, CA$30 to CA$35 in Canada, A$45 to A$50 in Australia and NZ$38 to NZ$43 in New Zealand. For any price on the homepage it is 36.7% to 42.9%. All of them are in <a href="/assets/data/barber-haircut-prices-2026.csv" download>the CSV</a>.</li>
            </ul>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-us">How much does a men's haircut cost in the US?</h3>
            <p>The median is $35 before a tip, from 150 barbers that publish a price in <a href="/assets/data/barber-haircut-prices-2026.csv" download>our December 2026 sample</a>. Half of them charge between $30 and $41. The cheapest was $14 and the dearest $77.</p>
            <h3 id="q-uk">How much does a barber charge in the UK?</h3>
            <p>The median is £20 for a standard cut, from 82 barbers in <a href="/assets/data/barber-haircut-prices-2026.csv" download>the same data</a>. Half charge between £16 and £23.25, so £25 is above most shops that show their price.</p>
            <h3 id="q-list">Should a barber put prices on the website?</h3>
            <p>We think so. It answers the first question a new customer has, and about six in ten homepages in <a href="/assets/data/barber-haircut-prices-2026.csv" download>our sample</a> leave it open. One line with the standard cut is enough to start. For how other trades do, see our <Link to="/blogs/small-business-website-statistics">small business website statistics</Link>.</p>
        </>
    );
}
`;export{e as default};