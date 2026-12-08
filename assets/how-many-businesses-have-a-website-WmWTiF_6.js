var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>About 7 in 10 local businesses in the ten countries we studied have a working website. The share runs from roughly 28% in the United Arab Emirates to 81% in the United Kingdom and 79% in the United States. We counted 776,580 restaurants, cafes, dentists, hairdressers and lawyers on OpenStreetMap in December 2026, then checked 443 of them by hand, because the map misses many websites that do exist. Our full figures are in <a href="/assets/data/local-business-websites-2026.csv">the study's data file</a>.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>In our December 2026 count, 35.6% of 776,580 local businesses in 10 countries carry a website tag on OpenStreetMap.</li>
                    <li>The tag is a floor. Of 251 untagged businesses we found still trading, 135 (54%) had a working website of their own or of a parent business.</li>
                    <li>Putting both together, about 69% of these local businesses have a working website: 81% in the UK, 79% in the US, 53% in Germany and about 28% in the UAE.</li>
                    <li>14% of the 300 untagged businesses we checked had closed, and about 1 in 5 own-domain website tags we opened led to no working site of the business.</li>
                    <li>Social pages rarely replace a website: only 2.1% of the businesses counted list a Facebook or Instagram page and no website.</li>
                </ul>
            </Callout>

            <h2 id="how-many">How many businesses have a website?</h2>
            <p>The answer differs a lot by country. Our estimate adds two measurements: the share of businesses whose map entry names a website, and the share of the rest that we found with a working site when we searched for them one by one. Most figures quoted online come from surveys that ask owners. We counted businesses instead.</p>
            <div className="blog-table" role="region" aria-label="Estimated share of local businesses with a working website, by country" tabIndex={0}>
                <table>
                    <caption>Local businesses with a working website, December 2026 (restaurants, cafes, dentists, hairdressers and lawyers)</caption>
                    <thead>
                        <tr><th scope="col">Country</th><th scope="col">Businesses counted</th><th scope="col">Website on the map</th><th scope="col">Untagged but trading, with a site</th><th scope="col">Estimated with a working site</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">United Kingdom</th><td>108,411</td><td>23.0%</td><td>21 of 26</td><td>81%</td></tr>
                        <tr><th scope="row">United States</th><td>310,899</td><td>36.0%</td><td>21 of 27</td><td>79%</td></tr>
                        <tr><th scope="row">Netherlands</th><td>31,280</td><td>63.9%</td><td>15 of 24</td><td>74%</td></tr>
                        <tr><th scope="row">Canada</th><td>51,619</td><td>30.3%</td><td>18 of 26</td><td>72%</td></tr>
                        <tr><th scope="row">New Zealand</th><td>10,319</td><td>24.5%</td><td>13 of 24</td><td>61%</td></tr>
                        <tr><th scope="row">Australia</th><td>39,463</td><td>22.5%</td><td>13 of 26</td><td>57%</td></tr>
                        <tr><th scope="row">Ireland</th><td>10,147</td><td>25.7%</td><td>11 of 23</td><td>56%</td></tr>
                        <tr><th scope="row">Germany</th><td>198,836</td><td>44.3%</td><td>8 of 26</td><td>53%</td></tr>
                        <tr><th scope="row">Singapore</th><td>6,562</td><td>15.8%</td><td>9 of 22</td><td>47%</td></tr>
                        <tr><th scope="row">United Arab Emirates</th><td>9,044</td><td>9.4%</td><td>6 of 27</td><td>28%</td></tr>
                        <tr><th scope="row">All 10 countries</th><td>776,580</td><td>35.6%</td><td>135 of 251</td><td>69%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Each country estimate rests on a hand check of 22 to 27 trading businesses, so treat it as a band of about 6 to 16 points either way, not a precise figure. The order is more solid than the decimals: the UK and US lead, the Gulf and Singapore trail, and Germany sits in the middle despite its many tagged websites. How we built the estimate is under <a href="#method">Our methodology</a>.</p>

            <h2 id="map-vs-search">Website on the map vs website found by search</h2>
            <p>OpenStreetMap is the free map that volunteers edit, and a business entry there can carry a website tag. According to the <a href="https://wiki.openstreetmap.org/wiki/Key:website" target="_blank" rel="noopener noreferrer">OpenStreetMap wiki</a>, the tag has a narrow job:</p>
            <blockquote cite="https://wiki.openstreetmap.org/wiki/Key:website">
                <p>Specifies the link to the official website for a feature.</p>
                <cite>OpenStreetMap wiki, Key:website</cite>
            </blockquote>
            <p>A volunteer adds that link only if they know it. So the tag share mostly measures how busy a country's mappers are. The Netherlands has the most tagged websites of the ten, at 63.9%, and the UAE the fewest, at 9.4%.</p>
            <Chart
                type="bar"
                unit="%"
                title="Local businesses with a website tag on OpenStreetMap, December 2026"
                data={[
                    ['Netherlands', 63.9],
                    ['Germany', 44.3],
                    ['United States', 36.0],
                    ['Canada', 30.3],
                    ['Ireland', 25.7],
                    ['New Zealand', 24.5],
                    ['United Kingdom', 23.0],
                    ['Australia', 22.5],
                    ['Singapore', 15.8],
                    ['United Arab Emirates', 9.4],
                ]}
                source="N&D Co. count of 776,580 OpenStreetMap entries, 6 to 8 December 2026"
                sourceUrl="/assets/data/local-business-websites-2026.csv"
            />
            <p>Searching for the untagged businesses gives a different result. In the UK only 23.0% of entries name a website, yet 21 of the 26 untagged businesses we found still trading had one. In Germany the map is far fuller, but only 8 of 26 untagged businesses turned out to have a site; many had only a listing on a directory or delivery platform. The UAE stays lowest on both counts: 19 of its 30 untagged businesses had only listings on delivery apps and directories, or nothing we could find.</p>

            <h2 id="by-industry">Which industries have a website?</h2>
            <p>On the map, lawyers and restaurants are the most likely to show a website and hairdressers the least. Pooled across the ten countries, the tag shares are 41.8% for lawyers, 41.6% for restaurants, 37.7% for dentists, 31.6% for cafes and 18.5% for hairdressers.</p>
            <div className="blog-table" role="region" aria-label="Website tag share by industry" tabIndex={0}>
                <table>
                    <caption>Local businesses with a website tag, by industry, all 10 countries, December 2026</caption>
                    <thead>
                        <tr><th scope="col">Industry</th><th scope="col">Businesses counted</th><th scope="col">Website on the map</th><th scope="col">Facebook or Instagram only</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Restaurants</th><td>416,092</td><td>41.6%</td><td>1.7%</td></tr>
                        <tr><th scope="row">Cafes</th><td>139,355</td><td>31.6%</td><td>3.7%</td></tr>
                        <tr><th scope="row">Dentists</th><td>60,064</td><td>37.7%</td><td>0.2%</td></tr>
                        <tr><th scope="row">Hairdressers</th><td>132,387</td><td>18.5%</td><td>3.0%</td></tr>
                        <tr><th scope="row">Lawyers</th><td>28,682</td><td>41.8%</td><td>0.1%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Our hand check covered enough restaurants and cafes to say a little more. Of the untagged restaurants still trading, 54% had a working website, and of the cafes, 51%. We will publish a post for each industry with its country figures. Dentists, hairdressers and lawyers get their own hand check first, because our sample held too few of them to estimate.</p>

            <h2 id="no-website-wrong">When "no website" is wrong</h2>
            <p>To measure how often the map misses a website, we drew 30 untagged businesses per country, 300 in all, and searched for each one by name and town. A search model proposed a verdict for each row; we then opened every website it named and searched again for 20 of its "no website" verdicts ourselves.</p>
            <ul>
                <li>130 had a working website of their own, and 5 more were part of a chain, club, hotel or park whose site lists them.</li>
                <li>27 had a website address that no longer worked: no connection, no such domain, a suspended account or a blank server page.</li>
                <li>19 had only a Facebook or Instagram page, and 70 had only listings or nothing we could find.</li>
                <li>41 (14%) had closed, moved or been renamed. Singapore had the most, 8 of 30 (see <a href="/assets/data/local-business-websites-2026.csv">our hand-check tallies</a>).</li>
            </ul>
            <p>So a map, a directory or an AI answer that says a business has no website is often wrong. One that says it has a website can be wrong too: about 1 time in 6 in our check, the site had died. Our re-search of 20 "no website" verdicts found at most one missed site, so the misses mostly run one way: the map under-counts.</p>

            <h2 id="dead-websites">Websites that exist but do not work</h2>
            <p>We also opened 143 website tags as they appear on the map. Of 25 tags pointing to the business's own domain, 20 led to its working site. Two led to a missing page on a live domain, two to domains that no longer answer, and one domain had lapsed and now serves an unrelated football news site. A lapsed domain is the most common way a website disappears, as our study of <Link to="/blogs/how-long-do-websites-last">how long websites last</Link> found.</p>
            <p>Free website builders fare worse. Of 25 tags on a builder's address, 8 pointed at Google's business.site pages, and all 8 are gone. According to <a href="https://www.seroundtable.com/google-business-profiles-websites-now-shut-down-36999.html" target="_blank" rel="noopener noreferrer">Search Engine Roundtable</a>, Google switched off the free websites made with Business Profiles on 5 March 2024. The map still lists them as these businesses' websites more than two years later.</p>

            <h2 id="social-vs-website">Facebook page vs website: what businesses use instead</h2>
            <p>Few businesses on the map use a social page in place of a website. Only 2.1% of the 776,580 entries in <a href="/assets/data/local-business-websites-2026.csv">our count</a> list a Facebook or Instagram page and no website, and among the 39,112 website tags we read, 2.2% are actually a Facebook or Instagram address. Cafes and hairdressers lean on social pages most: 4.4% of UK cafes and 6.0% of Irish hairdressers list a social page and no website.</p>
            <p>In our hand check the pattern held. Social-only businesses were 19 of 300, most of them in Ireland, Singapore, the US and Australia. A social page helps, but search engines find it less readily than a website, and the address belongs to the platform.</p>

            <h2 id="what-it-means">What this means for a small business</h2>
            <p>In the UK and US, about four in five local businesses now have a working website, so customers there expect one. A small site does things a listing cannot. It holds your own menu, prices and opening hours, it is the address your Google Business Profile and every directory point to, and it stays yours if a platform changes its rules.</p>
            <ul>
                <li>Claim and complete your Google Business Profile first. Our <Link to="/blogs/google-business-profile-guide">Google Business Profile guide</Link> walks through it.</li>
                <li>Put your own domain on that profile, not a free builder's subdomain, and turn on auto-renew so the domain cannot lapse.</li>
                <li>Check the website link on your map listings once a year. On OpenStreetMap anyone can correct it.</li>
                <li>Before you build, settle what the site must do. Our guide to <Link to="/blogs/plan-a-business-website">planning a business website</Link> and our breakdown of <Link to="/blogs/small-business-website-cost">what a small business website costs</Link> help.</li>
            </ul>
            <p>We build websites for small businesses in the <Link to="/locations/uk">UK</Link>, the <Link to="/locations/usa">US</Link> and the <Link to="/locations/uae">UAE</Link>, among others. Our <Link to="/services/website-design-development">website design and development</Link> page shows what we do. For one Indian city, see our study of <Link to="/blogs/kolkata-small-business-websites">Kolkata small business websites</Link>.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="percentage-without">What percentage of small businesses do not have a website?</h3>
            <p>In our 10-country count of local businesses, about 31% had no working website in December 2026. That ranges from about 19% in the UK and 21% in the US to about 72% in the UAE.</p>
            <h3 id="still-need">Do small businesses still need a website?</h3>
            <p>Most of their competitors have one. In our UK and US data about four in five local businesses run a working site. A website also gives your Google Business Profile, directories and social pages one address you own, which a social page cannot.</p>
            <h3 id="restaurants">How many restaurants have a website?</h3>
            <p>On OpenStreetMap, 41.6% of 416,092 non-chain restaurants in ten countries list a website, in <a href="/assets/data/local-business-websites-2026.csv">our December 2026 count</a>. When we searched for untagged restaurants still trading, 54% had a working site, so the real share is well above the map's figure.</p>
            <h3 id="which-country">Which country has the most businesses with a website?</h3>
            <p>Of the ten we studied, the UK (about 81%) and the US (about 79%) have the highest estimated share with a working website in <a href="/assets/data/local-business-websites-2026.csv">our study data</a>. The Netherlands has the most websites recorded on the map, at 63.9%. The UAE is lowest on both measures.</p>
            <h3 id="facebook-enough">Is a Facebook page enough instead of a website?</h3>
            <p>Few businesses treat it that way: 2.1% of the businesses <a href="/assets/data/local-business-websites-2026.csv">we counted</a> list only a Facebook or Instagram page. A social page helps people who already follow you, but search engines and maps send customers to websites, and the page belongs to the platform.</p>

            <h2 id="method">Our methodology</h2>
            <p>We counted OpenStreetMap entries tagged as restaurants, cafes, dentists, hairdressers and lawyers in each country through the public Overpass API between 6 and 8 December 2026, leaving out chains (any entry with a brand tag). An entry counts as having a website if it carries a website or contact:website tag. The map data is open to reuse, according to the <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap copyright page</a>:</p>
            <blockquote cite="https://www.openstreetmap.org/copyright">
                <p>OpenStreetMap is open data, licensed under the Open Data Commons Open Database License (ODbL) by the OpenStreetMap Foundation (OSMF).</p>
                <cite>OpenStreetMap, Copyright and License</cite>
            </blockquote>
            <p>We then ran two hand checks on 8 December 2026. In the first we fetched 143 website tags drawn from each kind of address. In the second we searched for 300 untagged businesses, 30 per country, and opened every website found. The estimate for each country is the tag share times 0.8 (about 4 in 5 tagged own domains worked) plus the untagged share times that country's rate of working sites among untagged businesses still trading. Counts carry 95% intervals in the data file. The country table, the industry counts and the hand check tallies are in <a href="/assets/data/local-business-websites-2026.csv">the CSV</a>, under CC BY 4.0. Map data © OpenStreetMap contributors.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We sent the map queries to public Overpass servers at least 10 seconds apart, with a user agent that named us and our website. The first hand check fetched each address once, four at a time, and obeyed every site's robots.txt, so we did not fetch the Facebook and Instagram pages, whose robots.txt refuses crawlers. No business is named in this post or in the CSV, which holds counts only.</p>

            <h2 id="limitations">Limitations of this data</h2>
            <ul>
                <li>OpenStreetMap is mapped by volunteers. Coverage differs by country and neighbourhood, and its businesses are not a random sample of all businesses.</li>
                <li>The country estimates rest on 22 to 27 trading businesses each, and the 0.8 factor on 25 checked tags. They are rough bands, not precise shares.</li>
                <li>The 95% confidence interval (Wilson score) for the pooled share with a website tag is 35.5% to 35.7%, and for the 54% of untagged businesses still trading that have a working site (135 of 251) it is 48% to 60% (<a href="/assets/data/local-business-websites-2026.csv">our data file</a>). Both cover counting noise only, not the mapping bias above.</li>
                <li>Our hand check of untagged businesses drew mostly restaurants and cafes, so it says little about dentists, hairdressers and lawyers yet.</li>
                <li>A business mapped twice counts twice, and some chain branches remain where the brand tag is missing.</li>
                <li>We checked that a website works, not whether it is current, fast or useful to customers.</li>
            </ul>
        </>
    );
}
`;export{e as default};