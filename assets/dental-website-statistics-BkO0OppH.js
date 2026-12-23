var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>These dental website statistics come from reading 1,847 dentist homepages in English in December 2026. About 95% show a phone number, 76% opening hours and 70% a booking or appointment link. Whether you see prices depends on the country. A fee page is linked from 85% of homepages in Ireland and 77% in the UK, where the dental regulators ask for it, and from 1.5% in the United States. All the counts are in <a href="/assets/data/dental-websites-2026.csv" download>our open data file</a>.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>We read 1,847 dentist homepages, crawled 1 to 14 December 2026, and can split them by 13 countries.</li>
                    <li>In the UK and Ireland, 81.5% link to a fee or price page. In all the other countries together it is 8.9%.</li>
                    <li>70.1% have a booking or appointment link. Australia leads with 82.6% and South Africa is last with 53.0%.</li>
                    <li>WhatsApp is on 74.4% of dentist homepages in Pakistan and 67.8% in Malaysia, and on 1.0% in the United States.</li>
                    <li>45.0% carry the code that tells Google the page belongs to a dental practice or local business.</li>
                </ul>
            </Callout>

            <h2 id="what-they-show">What do dental websites show on the homepage?</h2>
            <p>Most answer the practical questions: how to call, where the practice is and when it is open. Fewer say what a visit costs or how to pay. The table gives the share of the 1,847 homepages in <a href="/assets/data/dental-websites-2026.csv" download>our December 2026 sample</a> that show each item.</p>
            <div className="blog-table" role="region" aria-label="What dentist homepages show" tabIndex={0}>
                <table>
                    <caption>What 1,847 dentist homepages in English show, December 2026</caption>
                    <thead>
                        <tr><th scope="col">On the homepage</th><th scope="col">Homepages</th><th scope="col">Share</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Phone number</th><td>1,754</td><td>95.0%</td></tr>
                        <tr><th scope="row">Address or map</th><td>1,602</td><td>86.7%</td></tr>
                        <tr><th scope="row">Opening hours</th><td>1,402</td><td>75.9%</td></tr>
                        <tr><th scope="row">A dentist by name or title</th><td>1,363</td><td>73.8%</td></tr>
                        <tr><th scope="row">Booking or appointment link</th><td>1,294</td><td>70.1%</td></tr>
                        <tr><th scope="row">Reviews or testimonials</th><td>1,265</td><td>68.5%</td></tr>
                        <tr><th scope="row">Emergency care mentioned</th><td>1,079</td><td>58.4%</td></tr>
                        <tr><th scope="row">Email address</th><td>962</td><td>52.1%</td></tr>
                        <tr><th scope="row">Help for nervous patients, or sedation</th><td>839</td><td>45.4%</td></tr>
                        <tr><th scope="row">Insurance or public cover</th><td>828</td><td>44.8%</td></tr>
                        <tr><th scope="row">Payment plan or finance</th><td>513</td><td>27.8%</td></tr>
                        <tr><th scope="row">Link to a fee or price page</th><td>333</td><td>18.0%</td></tr>
                        <tr><th scope="row">Any price</th><td>298</td><td>16.1%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>On opening hours, dentists do better than most trades. Across the 116 trades in our <Link to="/blogs/small-business-website-statistics">small business website statistics</Link>, only a third of homepages show opening hours. That post counts dentists too, with narrower rules, so its shares for them are a little lower.</p>

            <h2 id="prices">How many dentists show prices on their website?</h2>
            <p>It depends on the country far more than on the practice. We looked for a link on the homepage to a page of fees or prices. Ireland and the UK are at the top by a wide margin in <a href="/assets/data/dental-websites-2026.csv" download>our data</a>, and the United States is last of the 13.</p>
            <Chart
                type="bar"
                unit="%"
                title="Dentist homepages that link to a fee or price page"
                data={[
                    ['Ireland', 85],
                    ['United Kingdom', 77],
                    ['United Arab Emirates', 17.6],
                    ['New Zealand', 16.3],
                    ['Pakistan', 15.4],
                    ['Australia', 13],
                    ['Singapore', 13],
                    ['Malaysia', 9.8],
                    ['South Africa', 8.3],
                    ['Canada', 8.2],
                    ['India', 6.8],
                    ['Kenya', 5.7],
                    ['United States', 1.5],
                ]}
                source="N&D Co. count of dentist homepages in English, December 2026"
                sourceUrl="/assets/data/dental-websites-2026.csv"
                note="From 398 homepages in the United States to 35 in Kenya. The bases are in the data file."
            />
            <p>A link called "fees" can lead to an empty page, so we opened 50 of them on 23 December 2026, half in the UK and half in Ireland. We could read 48, and 42 of those list three or more prices.</p>
            <p>The homepage itself is another matter. Only 16.1% show any amount of money there, and that includes offers such as a new patient special. By that measure the United States (18.6%) is above the average, and the UK leads with 38.0%, in <a href="/assets/data/dental-websites-2026.csv" download>the same file</a>.</p>

            <h2 id="rules">Do dentists have to show prices on their website?</h2>
            <p>In the UK and Ireland, the regulator says yes. According to the <a href="https://standards.gdc-uk.org/pages/principle2/principle2.aspx" target="_blank" rel="noopener noreferrer">General Dental Council</a>, which registers dental professionals in the UK, standard 2.4.2 is:</p>
            <blockquote cite="https://standards.gdc-uk.org/pages/principle2/principle2.aspx">
                <p>"You must give clear information on prices in your practice literature and on your websites - patients should not have to ask for this information."</p>
                <p><cite>General Dental Council</cite>, <a href="https://standards.gdc-uk.org/pages/principle2/principle2.aspx" target="_blank" rel="noopener noreferrer">Standards for the dental team, principle 2</a></p>
            </blockquote>
            <p>Ireland has had a code of practice on fees for longer. According to the <a href="https://www.dentalcouncil.ie/code-of-practice/display-of-fees" target="_blank" rel="noopener noreferrer">Dental Council of Ireland</a>, displaying private fees has been mandatory since 1 June 2011. The code covers websites as well:</p>
            <blockquote cite="https://www.dentalcouncil.ie/wp-content/uploads/2022/08/Display-of-Private-Fees-Code-of-Practice-Feb-2011-20110330.pdf">
                <p>"Dentists with websites must display fees in a format similar to Appendix 1."</p>
                <p><cite>Dental Council of Ireland</cite>, <a href="https://www.dentalcouncil.ie/wp-content/uploads/2022/08/Display-of-Private-Fees-Code-of-Practice-Feb-2011-20110330.pdf" target="_blank" rel="noopener noreferrer">Code of practice on the display of private fees (PDF)</a></p>
            </blockquote>
            <p>Those rules are the likely reason for the gap, though our count can't prove it. It also shows that a rule isn't the whole story: in <a href="/assets/data/dental-websites-2026.csv" download>our sample</a>, 23% of UK and 15% of Irish homepages have no link to fees that we could see. Some of those may keep prices under a treatment page. We didn't check the rules in the other 11 countries. If you practise there, ask your own dental council before you publish or leave out a price.</p>

            <h2 id="contact">How do patients book and get in touch?</h2>
            <p>The phone is close to universal, and booking links are common everywhere. WhatsApp and email are where countries differ. A booking link here means a button or link that says book, request or schedule, so some lead to a form and not to a live diary. These are ten of the 13 countries in <a href="/assets/data/dental-websites-2026.csv" download>our data file</a>.</p>
            <div className="blog-table" role="region" aria-label="Contact routes on dentist homepages by country" tabIndex={0}>
                <table>
                    <caption>Contact routes on dentist homepages in ten countries, December 2026</caption>
                    <thead>
                        <tr><th scope="col">Country</th><th scope="col">Homepages</th><th scope="col">Booking link</th><th scope="col">WhatsApp</th><th scope="col">Email</th><th scope="col">Opening hours</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">United States</th><td>398</td><td>76.6%</td><td>1.0%</td><td>31.7%</td><td>87.9%</td></tr>
                        <tr><th scope="row">Canada</th><td>158</td><td>73.4%</td><td>0.6%</td><td>59.5%</td><td>83.5%</td></tr>
                        <tr><th scope="row">New Zealand</th><td>153</td><td>80.4%</td><td>3.9%</td><td>63.4%</td><td>73.2%</td></tr>
                        <tr><th scope="row">India</th><td>147</td><td>64.6%</td><td>44.2%</td><td>59.2%</td><td>74.1%</td></tr>
                        <tr><th scope="row">Malaysia</th><td>143</td><td>60.8%</td><td>67.8%</td><td>53.8%</td><td>77.6%</td></tr>
                        <tr><th scope="row">Ireland</th><td>133</td><td>69.2%</td><td>8.3%</td><td>66.9%</td><td>78.9%</td></tr>
                        <tr><th scope="row">South Africa</th><td>132</td><td>53.0%</td><td>37.1%</td><td>68.9%</td><td>55.3%</td></tr>
                        <tr><th scope="row">Australia</th><td>115</td><td>82.6%</td><td>0.9%</td><td>53.9%</td><td>86.1%</td></tr>
                        <tr><th scope="row">United Kingdom</th><td>100</td><td>58.0%</td><td>10.0%</td><td>53.0%</td><td>74.0%</td></tr>
                        <tr><th scope="row">United Arab Emirates</th><td>68</td><td>69.1%</td><td>61.8%</td><td>54.4%</td><td>73.5%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Only 2.2% of the 1,847 homepages in <a href="/assets/data/dental-websites-2026.csv" download>our data</a> show no phone, email, booking link or WhatsApp at all. If yours is one of them, fix that before anything else.</p>

            <h2 id="treatments">Which treatments and worries do dentists put first?</h2>
            <p>Implants and whitening are named on most homepages: 75.8% and 71.0% in <a href="/assets/data/dental-websites-2026.csv" download>our December 2026 sample</a>. Clear aligners are on 56.8%. Help for nervous patients comes later, on 45.4%, and payment plans on 27.8%.</p>
            <Chart
                type="bar"
                unit="%"
                title="What dentist homepages mention, 1,847 homepages"
                data={[
                    ['Implants', 75.8],
                    ['Whitening', 71],
                    ['Emergency care', 58.4],
                    ['Clear aligners', 56.8],
                    ['Nervous patients, sedation', 45.4],
                    ['New patients', 44.9],
                    ['Payment plan, finance', 27.8],
                ]}
                source="N&D Co. count of dentist homepages in English, December 2026"
                sourceUrl="/assets/data/dental-websites-2026.csv"
            />
            <p>Paying in parts is a bigger subject in some countries. It is on 51.8% of homepages in the United States and 51.0% in the UK, against 7.5% in India and 7.6% in South Africa (<a href="/assets/data/dental-websites-2026.csv" download>data file</a>). If you offer it, say so on the homepage, since a patient who doesn't see it has no reason to ask.</p>

            <h2 id="prices-vs-call">Showing prices vs "call us for a quote"</h2>
            <p>For implants or crowns, nobody can give an exact price before seeing the patient. A check-up, a cleaning or an X-ray is easier to put a number on. You can publish those as fixed prices and give the rest as "from" amounts, with one line on what changes the total.</p>
            <p>If you ask people to call instead, a patient has to phone in office hours to learn something the practice down the road may have put online. We think a fees page is the better choice. That is our opinion as people who build websites: we haven't measured which approach brings more bookings.</p>

            <h2 id="checklist">What should a dental website include?</h2>
            <p>Start with what patients check before they call. This list follows the items we counted, and most of it is text you already have:</p>
            <ol>
                <li>A phone number, address, map and opening hours on the homepage, in text and not in a picture.</li>
                <li>A booking link that says what happens next: a live diary, or a request you will answer by phone.</li>
                <li>A fees page linked from the menu, with a date on it so patients know it is current.</li>
                <li>The names and qualifications of the dentists.</li>
                <li>What to do in an emergency, during and outside your hours.</li>
                <li>Which insurance or public cover you accept, and how people can pay.</li>
                <li>A few words for nervous patients, if you can help them.</li>
                <li>Dentist or LocalBusiness structured data, the code search engines read for your name, address and hours. 45.0% of the homepages in <a href="/assets/data/dental-websites-2026.csv" download>our sample</a> have it.</li>
            </ol>
            <p>Check that people can use the page too. In our <Link to="/blogs/small-business-website-accessibility-study">accessibility study of US small business websites</Link>, dentists had the highest share of homepages with a serious failure. If you are starting from nothing, our guide to <Link to="/blogs/plan-a-business-website">planning a business website</Link> covers the order of work, and our <Link to="/services/website-design-development">website design and development</Link> page shows what we build and our starting prices.</p>

            <h2 id="our-methodology">Our methodology</h2>
            <p>We found the sites in the public Common Crawl index by dental words in their address. Our crawler, ShoutingToad, read each homepage once between 1 and 14 December 2026. We kept pages set to English with 50 words or more, and dropped 65 whose text turned out to be in another language. Then we removed sites that treat no patients, such as schools, directories, associations, job boards and suppliers, and merged copies. That left 1,847.</p>
            <p>A script looked for each item in the text, links and code. On 23 December 2026 we checked its answers by hand. Of 65 homepages counted as linking to fees, one was clearly wrong. All 25 booking links and all 15 sets of opening hours we checked were right.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read public pages only. The crawler names itself, obeys robots.txt and fills in no forms. No practice is named in this post or in the data file, which holds totals for groups of 35 homepages or more. We design websites for small businesses, so we have an interest in the subject.</p>
            <h3 id="limitations">Limitations of this data</h3>
            <ul>
                <li>The sites have a dental word in their address, so a practice with only a brand name in its address is under-represented. It is not a random sample of all dentists.</li>
                <li>Only homepages were counted. A price or a payment plan on an inner page doesn't show up unless the homepage links to it by name.</li>
                <li>Our crawler doesn't run JavaScript, so an item that a script adds later can be missed.</li>
                <li>We know the country from the address ending or from the page. For 134 homepages it is unclear or is a country with too few pages to show. They count in the total and in "all the other countries".</li>
                <li>A .com site is placed in a country by the address or phone number it shows. So country rows lean towards fuller pages, the United States most of all. Treat phone, address and structured data by country as upper estimates.</li>
                <li>The 95% confidence interval (Wilson score) for a linked fee page is 77.9% to 90.0% in Ireland, 67.8% to 84.2% in the UK and 0.7% to 3.2% in the United States. Small groups are less certain: Kenya has 35 homepages and Pakistan 39. Every interval is in <a href="/assets/data/dental-websites-2026.csv" download>the CSV</a>.</li>
            </ul>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-prices">How many dental websites show prices?</h3>
            <p>29.0% of 1,847 dentist homepages show a price or link to a fee page, according to <a href="/assets/data/dental-websites-2026.csv" download>our December 2026 sample</a>. In the UK and Ireland together it is 86.3%, and in the other countries 20.8%.</p>
            <h3 id="q-booking">How many dentists offer online booking?</h3>
            <p>70.1% of homepages in <a href="/assets/data/dental-websites-2026.csv" download>our sample</a> have a booking or appointment link. That is an upper limit for true online booking, because some of those links open a contact form that the practice answers later.</p>
            <h3 id="q-have-website">How many dentists have a website?</h3>
            <p>We don't have a full count yet. In <Link to="/blogs/how-many-businesses-have-a-website">our count of local businesses in ten countries</Link>, 37.7% of the dentists on OpenStreetMap had a website listed there. The true share is higher, because many map entries leave the website out.</p>
            <h3 id="q-whatsapp">Should a dental practice use WhatsApp?</h3>
            <p>Look at what practices near you do. In <a href="/assets/data/dental-websites-2026.csv" download>our data</a> it is on most dentist homepages in Pakistan, Malaysia, Singapore and the Emirates, and on almost none in the United States, Canada and Australia. Ask patients not to send medical details in a chat.</p>
        </>
    );
}
`;export{e as default};