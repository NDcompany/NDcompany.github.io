var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>These law firm website statistics come from 1,462 law firm homepages in English that we read in December 2026. They are good at saying who to call and poor at saying what it costs. About 88% show a phone number, 26% offer a free first call, and only 6.4% link to a page of fees or prices. The UK, where many firms must publish some prices, is the exception at 32.8%. Every count is in <a href="/assets/data/law-firm-websites-2026.csv" download>our open data file</a>.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>94 of the 1,462 homepages (6.4%) link to a fee or price page. In the UK it is 32.8% and in the United States 3.3%.</li>
                    <li>A free first call or case review is on 48.3% of homepages in the United States and 10.4% in Ireland.</li>
                    <li>We opened all 94 fee pages. 92 could be read, and 55 of those give two amounts or more.</li>
                    <li>33.6% show opening hours. Among dentists, read the same way, it is 75.9%.</li>
                    <li>7.7% have no phone number, email, booking link or WhatsApp that our reader could find.</li>
                </ul>
            </Callout>

            <h2 id="cost">How do law firm websites tell people what it costs?</h2>
            <p>Mostly they don't, or they offer a call to talk about it. We looked for three things on each homepage: a link to a fee or price page, a free first call, and the words "fixed fee" or "flat fee". The countries below are the 12 with the most homepages in <a href="/assets/data/law-firm-websites-2026.csv" download>our December 2026 sample</a>.</p>
            <div className="blog-table" role="region" aria-label="How law firm homepages mention cost, by country" tabIndex={0}>
                <table>
                    <caption>How law firm homepages mention cost, December 2026</caption>
                    <thead>
                        <tr><th scope="col">Country</th><th scope="col">Homepages</th><th scope="col">Fee or price page</th><th scope="col">Free first call</th><th scope="col">Fixed or flat fees</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">United States</th><td>269</td><td>3.3%</td><td>48.3%</td><td>4.1%</td></tr>
                        <tr><th scope="row">Ireland</th><td>106</td><td>5.7%</td><td>10.4%</td><td>2.8%</td></tr>
                        <tr><th scope="row">South Africa</th><td>101</td><td>8.9%</td><td>11.9%</td><td>2.0%</td></tr>
                        <tr><th scope="row">Australia</th><td>97</td><td>8.2%</td><td>36.1%</td><td>16.5%</td></tr>
                        <tr><th scope="row">Canada</th><td>90</td><td>7.8%</td><td>30.0%</td><td>5.6%</td></tr>
                        <tr><th scope="row">Singapore</th><td>82</td><td>11.0%</td><td>23.2%</td><td>4.9%</td></tr>
                        <tr><th scope="row">Kenya</th><td>72</td><td>1.4%</td><td>9.7%</td><td>0.0%</td></tr>
                        <tr><th scope="row">India</th><td>71</td><td>2.8%</td><td>19.7%</td><td>1.4%</td></tr>
                        <tr><th scope="row">New Zealand</th><td>67</td><td>10.4%</td><td>17.9%</td><td>10.4%</td></tr>
                        <tr><th scope="row">United Arab Emirates</th><td>64</td><td>4.7%</td><td>26.6%</td><td>4.7%</td></tr>
                        <tr><th scope="row">United Kingdom</th><td>58</td><td>32.8%</td><td>29.3%</td><td>13.8%</td></tr>
                        <tr><th scope="row">Malaysia</th><td>58</td><td>6.9%</td><td>13.8%</td><td>6.9%</td></tr>
                        <tr><th scope="row">All 1,462</th><td>1,462</td><td>6.4%</td><td>26.3%</td><td>4.9%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Some of these groups are small, so read them as a direction. The UK figure rests on 58 homepages, and its 95% confidence interval runs from 22.1% to 45.6%. That is still well clear of the 5.3% in all the other countries together, in <a href="/assets/data/law-firm-websites-2026.csv" download>the same file</a>.</p>

            <h2 id="fee-pages">What is on a law firm's fee page?</h2>
            <p>We opened all 94 on 23 December 2026. Two didn't load. Of the 92 we could read, 55 give two amounts or more, such as an hourly rate and a price for a will. The other 37 give one amount or none. Most of those explain how the firm charges and ask you to get in touch, and a few hold a cost calculator (<a href="/assets/data/law-firm-websites-2026.csv" download>the 94 links are counted in our data</a>).</p>
            <p>So a link called "Our fees" is a promise that about four in ten pages don't quite keep. If yours has no numbers, add at least one: the hourly rate, or the usual range for the work you do most.</p>

            <h2 id="rules">Do solicitors have to publish prices on their website?</h2>
            <p>In England and Wales many do, for certain services. According to the <a href="https://www.sra.org.uk/solicitors/standards-regulations/transparency-rules/" target="_blank" rel="noopener noreferrer">SRA Transparency Rules</a>, a regulated firm that advertises one of the listed services must publish its cost information. For individuals the list covers work such as residential conveyancing, uncontested probate, some immigration work, minor road traffic offences and unfair dismissal claims. For businesses it covers debts up to £100,000, among others. Rule 1.6 says how:</p>
            <blockquote cite="https://www.sra.org.uk/solicitors/standards-regulations/transparency-rules/">
                <p>"Cost information published under this rule must be clear and accessible and in a prominent place on your website."</p>
                <p><cite>Solicitors Regulation Authority</cite>, <a href="https://www.sra.org.uk/solicitors/standards-regulations/transparency-rules/" target="_blank" rel="noopener noreferrer">Transparency Rules, rule 1.6</a></p>
            </blockquote>
            <p>The same rules ask for the total cost, or an average or range, plus what is included, likely extra costs and VAT. Firms must also publish their complaints procedure and show the SRA digital badge. A firm that offers none of the listed services has no price duty under rule 1, and Scotland and Northern Ireland have their own regulators. So 32.8% is not a rate of compliance.</p>
            <p>The regulator has measured that itself. According to its <a href="https://www.sra.org.uk/sra/research-publications/web-sweep/" target="_blank" rel="noopener noreferrer">2019 web sweep</a>, 25% of 447 firm websites complied in full and 17% not at all. According to <a href="https://www.sra.org.uk/news/news/releases/2023/3-year-transparency-review/" target="_blank" rel="noopener noreferrer">its 2023 review</a>, 42% of firms said they published everything required, and the SRA added:</p>
            <blockquote cite="https://www.sra.org.uk/news/news/releases/2023/3-year-transparency-review/">
                <p>"Our own spot checks suggest that even among firms who declare they are complying, many are not meeting all the requirements of the rules."</p>
                <p><cite>Solicitors Regulation Authority</cite>, <a href="https://www.sra.org.uk/news/news/releases/2023/3-year-transparency-review/" target="_blank" rel="noopener noreferrer">news release, 24 October 2023</a></p>
            </blockquote>
            <p>We didn't check the rules in other countries, and nothing here is legal advice. You know where to find that better than we do.</p>

            <h2 id="call-vs-fees">Free first call vs published fees</h2>
            <p>These are two answers to the same worry. The United States answers with a free call and almost never with a price. A free call suits work where the cost depends on the facts, such as an injury claim or a contested divorce.</p>
            <Chart
                type="bar"
                unit="%"
                title="Law firm homepages that offer a free first call"
                data={[
                    ['United States', 48.3],
                    ['Australia', 36.1],
                    ['Canada', 30],
                    ['United Kingdom', 29.3],
                    ['United Arab Emirates', 26.6],
                    ['Singapore', 23.2],
                    ['India', 19.7],
                    ['New Zealand', 17.9],
                    ['Malaysia', 13.8],
                    ['South Africa', 11.9],
                    ['Ireland', 10.4],
                    ['Kenya', 9.7],
                ]}
                source="N&D Co. count of law firm homepages in English, December 2026"
                sourceUrl="/assets/data/law-firm-websites-2026.csv"
                note="From 269 homepages in the United States to 58 in the United Kingdom and Malaysia."
            />
            <p>For a will, a house sale or a company registration, a price or a range is possible, and someone comparing three firms at night can use it. We think a firm that does both kinds of work should offer both: a fees page for the standard jobs and a call for the rest. That is our opinion. We haven't measured which one brings more clients.</p>

            <h2 id="contact">How easy is it to reach a law firm from its homepage?</h2>
            <p>The phone number is nearly always there. The hours you can use it are not. Set beside <Link to="/blogs/dental-website-statistics">our dental website statistics</Link>, which used the same reader and dates, law firms trail on almost everything a first-time visitor looks for.</p>
            <div className="blog-table" role="region" aria-label="Law firm and dentist homepages compared" tabIndex={0}>
                <table>
                    <caption>Homepages of 1,462 law firms and 1,847 dentists, December 2026</caption>
                    <thead>
                        <tr><th scope="col">On the homepage</th><th scope="col">Law firms</th><th scope="col">Dentists</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Phone number</th><td>87.6%</td><td>95.0%</td></tr>
                        <tr><th scope="row">Address or map</th><td>68.5%</td><td>86.7%</td></tr>
                        <tr><th scope="row">Email address</th><td>57.1%</td><td>52.1%</td></tr>
                        <tr><th scope="row">Reviews or testimonials</th><td>52.6%</td><td>68.5%</td></tr>
                        <tr><th scope="row">Opening hours</th><td>33.6%</td><td>75.9%</td></tr>
                        <tr><th scope="row">Structured data for the business</th><td>32.4%</td><td>45.0%</td></tr>
                        <tr><th scope="row">Booking or appointment link</th><td>22.8%</td><td>70.1%</td></tr>
                        <tr><th scope="row">Link to a fee or price page</th><td>6.4%</td><td>18.0%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Email is the one line where law firms are ahead. WhatsApp depends on the country again: it is on 64.7% of law firm homepages in Pakistan and 46.9% in the Emirates, and on 1.9% in the United States (<a href="/assets/data/law-firm-websites-2026.csv" download>data file</a>).</p>

            <h2 id="disclaimers">Where do law firms show a disclaimer?</h2>
            <p>24.1% of homepages carry one, or a link to one. The United States (50.6%) and India (46.5%) stand out in <a href="/assets/data/law-firm-websites-2026.csv" download>our sample</a>, and they do it for different reasons. The American ones we read say that the page is not legal advice, or that sending a message makes nobody a client.</p>
            <p>In India, 25 of the 71 homepages name the Bar Council of India, and nearly all of those say that advocates may not advertise or solicit work. Some ask you to press "I agree" before you can read the site. If your firm needs a notice like that, keep it short and make sure a phone and a keyboard can close it.</p>

            <h2 id="checklist">What should a law firm website include?</h2>
            <p>This is the order we would work in, starting with what is most often missing:</p>
            <ol>
                <li>A fees page with real amounts for standard work, linked from the menu, with the date and whether tax is included.</li>
                <li>Office hours, in text, next to the phone number.</li>
                <li>What the first call costs, how long it takes and who will be on it.</li>
                <li>The kinds of cases you take, in the words clients use, and the ones you don't.</li>
                <li>The lawyers' names, qualifications and photos.</li>
                <li>Your regulator, registration number and complaints procedure, where your rules ask for them.</li>
                <li>LegalService or LocalBusiness structured data, the code search engines read for your name, address and hours. 32.4% have it in <a href="/assets/data/law-firm-websites-2026.csv" download>our count</a>.</li>
            </ol>
            <p>Then check that everyone can use the page. Our <Link to="/blogs/small-business-website-accessibility-study">accessibility study of US small business websites</Link> shows the failures we find most often. For the order of work on a new site, see <Link to="/blogs/plan-a-business-website">how to plan a business website</Link>, and for what we build and our starting prices, our <Link to="/services/website-design-development">website design and development</Link> page.</p>

            <h2 id="our-methodology">Our methodology</h2>
            <p>We found the sites in the public Common Crawl index by legal words in their address. Our crawler, ShoutingToad, read each homepage once between 1 and 14 December 2026. 1,555 pages were set to English and had 50 words or more. We dropped 74 that turned out to be written in another language, and 19 that belong to schools, directories, job boards and the like or were copies. That left 1,462.</p>
            <p>A script looked for each item in the text, links and code, and we checked samples by hand on 23 December 2026. Of 25 homepages counted as offering a free first call, 24 do. All 25 booking links and all 14 sets of opening hours were right, and 13 of 14 disclaimers. Of 10 homepages counted as having no phone number, one had a number our script missed. We left out four items, wins and settlements among them, because the script read them badly.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read public pages only. The crawler names itself, obeys robots.txt and fills in no forms. No firm is named in this post or in the data file, which holds totals for groups of 42 homepages or more. We design websites for small businesses, so we have an interest in the subject.</p>
            <h3 id="limitations">Limitations of this data</h3>
            <ul>
                <li>The sites have a legal word in their address. Firms that use only the partners' names there are under-represented, and those are often the larger ones.</li>
                <li>Only homepages were counted. Fees on an inner page that the homepage doesn't link to by name are missed.</li>
                <li>Our crawler doesn't run JavaScript or read text inside pictures, so the 7.7% with no contact route in <a href="/assets/data/law-firm-websites-2026.csv" download>the data file</a> is an upper limit.</li>
                <li>For 163 homepages we couldn't tell the country. They count in the total only.</li>
                <li>A .com site is placed in a country by the address or phone number it shows. So the country rows lean towards fuller pages, most of all in the United States. Read phone, address and structured data by country as upper estimates.</li>
                <li>The 95% confidence interval (Wilson score) for a linked fee page is 5.3% to 7.8% overall, 22.1% to 45.6% in the UK and 1.8% to 6.2% in the United States. Every interval is in <a href="/assets/data/law-firm-websites-2026.csv" download>the CSV</a>.</li>
            </ul>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-prices">How many law firms publish their prices online?</h3>
            <p>6.4% of 1,462 law firm homepages link to a fee or price page, according to <a href="/assets/data/law-firm-websites-2026.csv" download>our December 2026 sample</a>. In the UK it is 32.8% of 58. About six in ten of the fee pages we opened give two amounts or more.</p>
            <h3 id="q-free">How many law firms offer a free consultation?</h3>
            <p>26.3% of the homepages in <a href="/assets/data/law-firm-websites-2026.csv" download>our sample</a> offer a free first call, consultation or case review. In the United States it is 48.3%, the highest of the 15 countries we can show.</p>
            <h3 id="q-hours">Should a law firm put opening hours on its website?</h3>
            <p>Yes. It takes one line, and two in three firms in <a href="/assets/data/law-firm-websites-2026.csv" download>our sample</a> leave it out. Across all trades the picture is similar: about a third of homepages show hours in our <Link to="/blogs/small-business-website-statistics">small business website statistics</Link>.</p>
        </>
    );
}
`;export{e as default};