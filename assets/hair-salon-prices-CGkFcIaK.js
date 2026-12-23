var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>A women's haircut at a salon costs a median of $57 in the United States, CA$60 in Canada, A$80 in Australia and £44 in the UK. A men's cut at a salon is $37, CA$37, A$53.75 and £25. We took these hair salon prices from the websites of 1,583 salons in December 2026, along with what they charge for blow-dries, colour, highlights and balayage. Every figure is in <a href="/assets/data/hair-salon-prices-2026.csv" download>our open data file</a>.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>At 424 of the 444 salons that list both, a women's cut costs more than a men's cut. The typical women's price is 1.56 times the men's.</li>
                    <li>In the United States half of the salons charge between $45 and $75 for a women's cut, and between $30 and $45 for a men's cut.</li>
                    <li>Balayage has a median of $180 in the United States and £108.50 in the UK. At the same salon it is typically 8% above full highlights.</li>
                    <li>Full highlights typically cost 29% more than half highlights at the same salon.</li>
                    <li>45.1% of 7,226 salon websites showed us any price at all.</li>
                </ul>
            </Callout>

            <h2 id="prices">What are average hair salon prices?</h2>
            <p>We use the median, the price in the middle of the list, because a few very expensive salons would pull a plain average up. Each country is in its own currency and nothing is converted. "Middle half" leaves out the cheapest quarter and the dearest quarter of the salons in <a href="/assets/data/hair-salon-prices-2026.csv" download>our December 2026 sample</a>. Most of these are "from" prices, so long or thick hair costs more.</p>
            <div className="blog-table" role="region" aria-label="Hair salon prices in the United States and Canada" tabIndex={0}>
                <table>
                    <caption>Salon prices in the United States and Canada, December 2026</caption>
                    <thead>
                        <tr><th scope="col">Service</th><th scope="col">US median</th><th scope="col">US middle half</th><th scope="col">Canada median</th><th scope="col">Canada middle half</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Women's cut</th><td>$57</td><td>$45 to $75</td><td>CA$60</td><td>CA$47 to CA$70</td></tr>
                        <tr><th scope="row">Cut and blow-dry</th><td>$60</td><td>$45 to $80</td><td>CA$60</td><td>CA$49.50 to CA$74</td></tr>
                        <tr><th scope="row">Men's cut</th><td>$37</td><td>$30 to $45</td><td>CA$37</td><td>CA$30 to CA$45</td></tr>
                        <tr><th scope="row">Child's cut</th><td>$30</td><td>$25 to $38.50</td><td>CA$30</td><td>CA$25 to CA$40</td></tr>
                        <tr><th scope="row">Blow-dry</th><td>$45</td><td>$35 to $55</td><td>CA$45</td><td>CA$36.25 to CA$50</td></tr>
                        <tr><th scope="row">Root touch-up</th><td>$85</td><td>$70 to $100</td><td>CA$85</td><td>CA$70 to CA$95.50</td></tr>
                        <tr><th scope="row">Full colour</th><td>$100</td><td>$80 to $125</td><td>CA$120</td><td>CA$95 to CA$140</td></tr>
                        <tr><th scope="row">Half highlights</th><td>$125</td><td>$95 to $150</td><td>CA$140</td><td>CA$106.25 to CA$170</td></tr>
                        <tr><th scope="row">Full highlights</th><td>$165</td><td>$130 to $200</td><td>CA$175</td><td>CA$145 to CA$211</td></tr>
                        <tr><th scope="row">Balayage</th><td>$180</td><td>$145 to $225</td><td>CA$225</td><td>CA$180 to CA$263.75</td></tr>
                    </tbody>
                </table>
            </div>
            <div className="blog-table" role="region" aria-label="Hair salon prices in the UK and Australia" tabIndex={0}>
                <table>
                    <caption>Salon prices in the UK and Australia, December 2026</caption>
                    <thead>
                        <tr><th scope="col">Service</th><th scope="col">UK median</th><th scope="col">UK middle half</th><th scope="col">Australia median</th><th scope="col">Australia middle half</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Women's cut</th><td>£44</td><td>£38 to £57</td><td>A$80</td><td>A$62 to A$110</td></tr>
                        <tr><th scope="row">Cut and blow-dry</th><td>£45</td><td>£37 to £58</td><td>A$96</td><td>A$70 to A$127.63</td></tr>
                        <tr><th scope="row">Men's cut</th><td>£25</td><td>£20 to £35</td><td>A$53.75</td><td>A$40 to A$65.75</td></tr>
                        <tr><th scope="row">Child's cut</th><td>£18.25</td><td>£12.75 to £26.75</td><td>A$40</td><td>A$30 to A$50</td></tr>
                        <tr><th scope="row">Blow-dry</th><td>£30</td><td>£25 to £37</td><td>A$60</td><td>A$45.50 to A$70</td></tr>
                        <tr><th scope="row">Root touch-up</th><td>£48</td><td>£40 to £60</td><td>A$105</td><td>A$80 to A$130</td></tr>
                        <tr><th scope="row">Full colour</th><td>£65</td><td>£52.13 to £80</td><td>A$126</td><td>A$95 to A$160</td></tr>
                        <tr><th scope="row">Half highlights</th><td>£75</td><td>£61.25 to £90.75</td><td>A$175</td><td>A$135 to A$230</td></tr>
                        <tr><th scope="row">Full highlights</th><td>£91</td><td>£75 to £117</td><td>A$232.50</td><td>A$185 to A$300.25</td></tr>
                        <tr><th scope="row">Balayage</th><td>£108.50</td><td>£85.75 to £137.25</td><td>A$250</td><td>A$170.25 to A$300</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Tips are not in these numbers. Where a salon lists several staff levels or a range, we took the first or lowest price. These are the salons that publish prices, and we can't say what the others charge.</p>

            <h2 id="women-vs-men">Women's cut vs men's cut at the same salon</h2>
            <p>Comparing two medians mixes different salons, so we also paired prices inside each salon. 444 of them list a women's cut and a men's cut. The women's cut costs more at 424, the same at 18 and less at 2. The typical gap is 20 in the local currency, and 50 of the salons charge women at least double (<a href="/assets/data/hair-salon-prices-2026.csv" download>data file</a>).</p>
            <p>A blow-dry in the women's price explains part of this at most. At 276 salons neither label mentions a wash, a blow-dry or styling, and the women's cut is still 1.52 times the men's and dearer at 264. Some of those cuts may include a blow-dry that isn't on the list, and the list can't tell us how long each cut takes.</p>
            <p>Barbers and salons charge men about the same. In <Link to="/blogs/barber-haircut-prices">our barber haircut prices</Link> the US median for a standard cut is $35, against $37 for a men's cut at a salon.</p>

            <h2 id="rules">Can a salon charge women more than men?</h2>
            <p>In California and New York, not because of gender alone. According to the <a href="https://barbercosmo.ca.gov/consumers/gender_policy.pdf" target="_blank" rel="noopener noreferrer">California Department of Consumer Affairs</a>, the Gender Tax Repeal Act bars different prices for similar services based on gender, and allows a difference based on time, difficulty or cost. It also names barbers and hair salons among the businesses that must post a price list. The list must:</p>
            <blockquote cite="https://barbercosmo.ca.gov/consumers/gender_policy.pdf">
                <p>"Clearly and completely display pricing for every standard service"</p>
                <p><cite>California Department of Consumer Affairs</cite>, <a href="https://barbercosmo.ca.gov/consumers/gender_policy.pdf" target="_blank" rel="noopener noreferrer">business establishments' legal obligations</a>, revised August 2018</p>
            </blockquote>
            <p>According to the <a href="https://dos.ny.gov/system/files/documents/2021/05/gbl-_-pink-tax-notice-100520.pdf" target="_blank" rel="noopener noreferrer">New York Department of State</a>, a similar law has applied there since September 30, 2020. Its guidance says a "Men's Haircuts" line is not expressly prohibited, but not recommended:</p>
            <blockquote cite="https://dos.ny.gov/system/files/documents/2021/05/gbl-_-pink-tax-notice-100520.pdf">
                <p>"A gender-neutral price list related to the available services is advised"</p>
                <p><cite>New York Department of State</cite>, <a href="https://dos.ny.gov/system/files/documents/2021/05/gbl-_-pink-tax-notice-100520.pdf" target="_blank" rel="noopener noreferrer">guidance on gender-neutral pricing</a></p>
            </blockquote>
            <p>In practice that means naming the work: short cut, long cut, cut with blow-dry, and a time beside each. We didn't check other states or countries, and this is not legal advice.</p>

            <h2 id="colour">Balayage vs highlights: which costs more?</h2>
            <p>Balayage usually costs more, but the gap is small. At 406 salons that list both, it costs more than full highlights at 251, the same at 67 and less at 88. The typical difference is 8% (<a href="/assets/data/hair-salon-prices-2026.csv" download>data file</a>).</p>
            <Chart
                type="bar"
                unit=" USD"
                title="Median US salon price for colour work"
                data={[
                    ['Root touch-up', 85],
                    ['Full colour', 100],
                    ['Half highlights', 125],
                    ['Full highlights', 165],
                    ['Balayage', 180],
                ]}
                source="N&D Co. reading of US hair salon websites, 250 to 360 salons per service, December 2026"
                sourceUrl="/assets/data/hair-salon-prices-2026.csv"
            />
            <p>Going from half to full highlights adds 29% at the typical salon, and going from a root touch-up to full colour also adds 29%. Check what the price covers before you compare two salons. Some lists include the toner and the blow-dry, and others charge for both (<a href="/assets/data/hair-salon-prices-2026.csv" download>all the comparisons are in the CSV</a>).</p>

            <h2 id="rising">Are salon prices going up?</h2>
            <p>According to the <a href="https://www.ons.gov.uk/economy/inflationandpriceindices/timeseries/l7im/mm23" target="_blank" rel="noopener noreferrer">UK Office for National Statistics</a>, its index for women's hairdressing went from 150.6 in November 2025 to 156.6 in November 2026, which is 4.0% by our arithmetic. According to the <a href="https://www.bls.gov/news.release/cpi.t02.htm" target="_blank" rel="noopener noreferrer">US Bureau of Labor Statistics</a>, haircuts and other personal care services rose 4.3% over the same months.</p>
            <p>On a £45 cut and blow-dry, 4.0% is £1.80. A salon that hasn't changed its list for two years has a reason to look at it again.</p>

            <h2 id="websites">How many salons show prices on their website?</h2>
            <p>45.1%, or 3,260 of the 7,226 salon websites in <a href="/assets/data/hair-salon-prices-2026.csv" download>our sample</a>. We looked at the homepage and up to two pages named for prices or services. The rest may keep prices in a booking app, in a picture or a PDF, or only tell people who ask.</p>
            <p>Barbers do a little better: <Link to="/blogs/barber-haircut-prices">52.2% gave us a haircut price</Link>. If you run a salon, this is what we'd put on the price page:</p>
            <ol>
                <li>Every standard service with a "from" price, in text and not as a photo.</li>
                <li>What the price includes: wash, blow-dry, toner, treatment.</li>
                <li>The lengths or staff levels that change the price, with the amount for each.</li>
                <li>The time each service takes, which explains a price better than a label does.</li>
                <li>A booking link beside the list, and the date it was last changed.</li>
            </ol>
            <p>Our guide on <Link to="/blogs/plan-a-business-website">how to plan a business website</Link> covers the rest of the site, and what we build is on our <Link to="/services/website-design-development">website design and development</Link> page.</p>

            <h2 id="our-methodology">Our methodology</h2>
            <p>We drew 16,712 web addresses with a hair salon name at random from the public Common Crawl index. Our crawler, ShoutingToad, read each homepage on 23 December 2026, and 7,226 loaded and described a hair business. It then opened up to two of each salon's own price or service pages.</p>
            <p>A script matched service names to prices. A name counts only when a price follows it directly, so many real prices are left out and fewer wrong ones get in. That gave 6,732 prices at 1,583 salons in four countries.</p>
            <p>We read random samples against the page text, fixed the causes of the mistakes and drew new samples. In the last round we read 190 prices and 8 were wrong. We also read every pair where the men's cut came out the same or dearer. Toner, perms and keratin failed these checks, so we don't publish them.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read public pages only. The crawler names itself, obeys robots.txt and fills in no forms. No salon is named here or in the data file, and every group has at least 30 salons. We design websites for small businesses, so we have an interest in the subject.</p>
            <h3 id="limitations">Limitations of this data</h3>
            <ul>
                <li>The salons have a website of their own and a hair salon word in its address. Salons that live only on a booking app or social media are missing.</li>
                <li>In the last hand check, 8 of 190 prices were matched wrongly. That moves a median very little, but don't read a single quartile in <a href="/assets/data/hair-salon-prices-2026.csv" download>the data file</a> to the dollar.</li>
                <li>A .com site is placed in a country by the address or currency it shows. 2,877 of the salon sites gave no clear country, and their prices are left out.</li>
                <li>Our crawler doesn't run JavaScript or read text inside pictures, so a price list saved as a photo counts as no price.</li>
                <li>The 95% confidence interval for a women's cut is $55 to $60 in the United States, CA$55 to CA$65 in Canada, A$75 to A$90 in Australia and £40 to £54 in the UK. For the women's to men's ratio it is 1.50 to 1.60. The others are in <a href="/assets/data/hair-salon-prices-2026.csv" download>the CSV</a>.</li>
            </ul>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-women">How much does a women's haircut cost at a salon?</h3>
            <p>In the US the median is $57 before a tip, from 276 salons in <a href="/assets/data/hair-salon-prices-2026.csv" download>our December 2026 sample</a>. Half of them charge between $45 and $75. Where the list says cut and blow-dry, the median is $60.</p>
            <h3 id="q-balayage">How much does balayage cost?</h3>
            <p>The US median is $180 and half of 317 salons charge between $145 and $225. In the UK it is £108.50, from 138 salons in <a href="/assets/data/hair-salon-prices-2026.csv" download>the same data</a>. These are starting prices, so ask about hair length and whether the toner is included.</p>
            <h3 id="q-color">How much does hair color cost at a salon in the US?</h3>
            <p>A root touch-up has a median of $85 and full color $100. Partial highlights are $125 and full highlights $165. Each figure comes from at least 250 US salons in <a href="/assets/data/hair-salon-prices-2026.csv" download>our data file</a>.</p>
            <h3 id="q-list">Should a salon put its prices online?</h3>
            <p>We think so. More than half of the sites in <a href="/assets/data/hair-salon-prices-2026.csv" download>our sample</a> gave us no price, so a clear list already sets yours apart. For how other trades do, see our <Link to="/blogs/small-business-website-statistics">small business website statistics</Link>.</p>
        </>
    );
}
`;export{e as default};