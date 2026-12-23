var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>These small business website statistics come from the websites, not from a survey. In December 2026 we read 99,479 homepages of small businesses in 116 trades, from plumbers to nail salons. About 80% show a phone number, 42% show reviews, 33% show opening hours, 29% have a booking button and 20% show a price. Only 1.7% show all five. Every figure, with a breakdown for 115 trades, is in <a href="/assets/data/small-business-websites-2026.csv">our open data file</a>.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>80.5% of the 99,479 small business homepages in <a href="/assets/data/small-business-websites-2026.csv">our December 2026 sample</a> show a phone number, and 49.0% show an email address.</li>
                    <li>Only 1 in 3 (33.0%) show their opening hours. For vets it is 70.9%, for builders 13.7%.</li>
                    <li>Only 19.5% show any price. For electricians it is 8.1%, for florists 61.2%.</li>
                    <li>29.0% have a booking button or link. Nail salons lead with 77.1%, and roofers are at 9.6%.</li>
                    <li>35.7% link to no social network at all, and 33.3% carry the code that tells Google their address and hours.</li>
                </ul>
            </Callout>

            <h2 id="what-they-show">What do small business websites show?</h2>
            <p>A homepage is the page most customers see first, so we checked what a visitor can find there without clicking. The table has the main results from <a href="/assets/data/small-business-websites-2026.csv">our 2026 sample</a>. Nearly every site works on a phone and uses https, so the technical basics are mostly solved. What is missing is information: the facts a customer needs before they call.</p>
            <div className="blog-table" role="region" aria-label="What small business homepages show" tabIndex={0}>
                <table>
                    <caption>What 99,479 small business homepages show, December 2026 sample</caption>
                    <thead>
                        <tr><th scope="col">On the homepage</th><th scope="col">Homepages</th><th scope="col">Share</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Any way to get in touch</th><td>91,157</td><td>91.6%</td></tr>
                        <tr><th scope="row">Phone number</th><td>80,050</td><td>80.5%</td></tr>
                        <tr><th scope="row">Link to a contact page</th><td>77,788</td><td>78.2%</td></tr>
                        <tr><th scope="row">Email address</th><td>48,720</td><td>49.0%</td></tr>
                        <tr><th scope="row">Contact or enquiry form</th><td>45,105</td><td>45.3%</td></tr>
                        <tr><th scope="row">Reviews or testimonials</th><td>41,561</td><td>41.8%</td></tr>
                        <tr><th scope="row">Google map</th><td>33,764</td><td>33.9%</td></tr>
                        <tr><th scope="row">Opening hours</th><td>32,876</td><td>33.0%</td></tr>
                        <tr><th scope="row">Booking button or link</th><td>28,827</td><td>29.0%</td></tr>
                        <tr><th scope="row">A price</th><td>19,363</td><td>19.5%</td></tr>
                        <tr><th scope="row">Works on phones (viewport tag)</th><td>98,322</td><td>98.8%</td></tr>
                        <tr><th scope="row">Secure address (https)</th><td>99,264</td><td>99.8%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>These are homepages only. A price list one click away doesn&apos;t count here, although a customer may still find it. How many businesses have a site in the first place is a separate question. We counted that in <Link to="/blogs/how-many-businesses-have-a-website">how many businesses have a website</Link>.</p>

            <h2 id="five-answers">The five answers a customer looks for</h2>
            <p>Most visits to a local business site are a check before a call. The visitor wants to know how to reach you, when you are open, what it costs, how to book and what other people say. We counted how many of those five answers each homepage gives. The average is about two. In <a href="/assets/data/small-business-websites-2026.csv">our 2026 data</a>, 9.0% of homepages answer none of them and 1.7% answer all five.</p>
            <Chart
                type="column"
                unit="%"
                title="How many of the five answers a homepage gives, December 2026"
                data={[
                    ['None', 9],
                    ['One', 24.9],
                    ['Two', 32.1],
                    ['Three', 22.9],
                    ['Four', 9.4],
                    ['All five', 1.7],
                ]}
                source="N&D Co. check of 99,479 small business homepages, December 2026. The five are phone, hours, price, booking and reviews."
                sourceUrl="/assets/data/small-business-websites-2026.csv"
            />
            <p>Not every business needs all five. A locksmith has little use for a booking form, and an architect can&apos;t put one price on a house. However, most trades could answer more than they do. Nail salons give 3.1 answers on average and dentists 3.0. Photographers give 1.1, and a third of them (34.1%) give none, in our 2026 sample.</p>

            <h2 id="contact">Phone vs form vs WhatsApp: how customers get in touch</h2>
            <p>The phone is the main contact route on small business websites. In trades where the job is urgent it is close to universal: 96.7% of locksmiths, 94.9% of appliance repairers and 92.5% of plumbers show a number in <a href="/assets/data/small-business-websites-2026.csv">our 2026 sample</a>. It drops to 46.8% for photographers. Email and forms come next, at just under half of sites each.</p>
            <p>WhatsApp depends on where you are. It is a normal way to reach a business in the Emirates and India, and a rare one in the United States. The table shows six countries from the same December 2026 sample.</p>
            <div className="blog-table" role="region" aria-label="Contact routes by country" tabIndex={0}>
                <table>
                    <caption>Contact routes on small business homepages in six countries, December 2026 sample</caption>
                    <thead>
                        <tr><th scope="col">Country</th><th scope="col">Homepages</th><th scope="col">WhatsApp link</th><th scope="col">Form</th><th scope="col">Email address</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">United Arab Emirates</th><td>1,919</td><td>55.8%</td><td>63.7%</td><td>59.4%</td></tr>
                        <tr><th scope="row">India</th><td>3,970</td><td>44.6%</td><td>57.3%</td><td>61.1%</td></tr>
                        <tr><th scope="row">United Kingdom</th><td>9,990</td><td>8.3%</td><td>43.0%</td><td>51.7%</td></tr>
                        <tr><th scope="row">Canada</th><td>8,725</td><td>2.6%</td><td>43.0%</td><td>51.5%</td></tr>
                        <tr><th scope="row">Australia</th><td>8,725</td><td>2.1%</td><td>44.8%</td><td>50.0%</td></tr>
                        <tr><th scope="row">United States</th><td>21,735</td><td>1.5%</td><td>44.4%</td><td>42.0%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>In some places contact details are a legal duty too. According to <a href="https://www.gov.uk/running-a-limited-company/signs-stationery-and-promotional-material" target="_blank" rel="noopener noreferrer">GOV.UK</a>, a limited company in the UK must show its registered number and registered office address on its website. Check the rule for your own country and type of business.</p>

            <h2 id="hours">Only 1 in 3 homepages show opening hours</h2>
            <p>Opening hours are the easiest gap to close, because you already know them. In <a href="/assets/data/small-business-websites-2026.csv">our 2026 sample</a>, 33.0% of homepages show them in the text. Nail salons (73.4%), vets (70.9%), dentists (66.6%) and restaurants (64.0%) do best. Plumbers are at 28.1%, builders at 13.7% and photographers at 3.8%. Some sites keep the hours in code that only Google reads. If we count those too, the share is 41.9%. A business that works by appointment can say so in one line, which is also an answer.</p>
            <p>Hours matter on Google as well. According to <a href="https://support.google.com/business/answer/7091" target="_blank" rel="noopener noreferrer">Google&apos;s help page on local ranking</a>, the facts in your Business Profile affect whether you appear at all:</p>
            <blockquote cite="https://support.google.com/business/answer/7091">
                <p>Businesses with complete and accurate info are more likely to show up in local search results.</p>
                <cite>Google Business Profile Help, Tips to improve your local ranking on Google</cite>
            </blockquote>
            <p>Keep the hours on your site and on your profile the same. Our <Link to="/blogs/google-business-profile-guide">Google Business Profile guide</Link> shows where to change them, holidays included.</p>

            <h2 id="prices">Who shows prices, and who doesn&apos;t</h2>
            <p>Four in five small business homepages show no price at all. The split follows what is being sold. Shops and car dealers sell things with a price tag, so they show it. Trades that quote for each job mostly stay silent, and so do lawyers and insurers. The chart has ten trades from our December 2026 sample.</p>
            <Chart
                type="bar"
                unit="%"
                title="Homepages that show a price, by trade, December 2026"
                data={[
                    ['Car dealers', 67],
                    ['Florists', 61.2],
                    ['Driving schools', 42.5],
                    ['Gyms', 27.9],
                    ['Hair salons', 24],
                    ['Restaurants', 22.6],
                    ['Dentists', 14.8],
                    ['Plumbers', 11.2],
                    ['Lawyers', 8.8],
                    ['Electricians', 8.1],
                ]}
                source="N&D Co. check of 99,479 small business homepages, December 2026"
                sourceUrl="/assets/data/small-business-websites-2026.csv"
            />
            <p>If you can&apos;t give one price, give a starting price or a typical range, and say what changes it. For example, a plumber can publish the call-out fee, and a photographer the price of the smallest package. With 88.8% of plumbers in <a href="/assets/data/small-business-websites-2026.csv">our 2026 sample</a> showing no figure, the one who does answers a question the others leave open. We publish our own starting prices on <Link to="/pricing">our pricing page</Link>.</p>

            <h2 id="booking">Booking: common in beauty and health, rare in the trades</h2>
            <p>A booking button is any button or link that says book, reserve or make an appointment, or that opens a booking tool. In <a href="/assets/data/small-business-websites-2026.csv">our 2026 sample</a>, 29.0% of homepages have one, and on 10.7% we could see that it opens a booking tool or a booking page. The rest lead to a form, a phone call or another page. Beauty, hotels and health are far ahead of everyone else. In the table, creative work includes florists and jewellers as well as photographers and musicians.</p>
            <div className="blog-table" role="region" aria-label="What homepages show by type of business" tabIndex={0}>
                <table>
                    <caption>What homepages show in 14 types of business, December 2026 sample</caption>
                    <thead>
                        <tr><th scope="col">Type of business</th><th scope="col">Homepages</th><th scope="col">Phone</th><th scope="col">Hours</th><th scope="col">Price</th><th scope="col">Booking</th><th scope="col">Reviews</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Beauty</th><td>5,135</td><td>77.4%</td><td>48.4%</td><td>25.3%</td><td>59.0%</td><td>40.5%</td></tr>
                        <tr><th scope="row">Hotels and travel</th><td>3,014</td><td>79.5%</td><td>17.5%</td><td>22.5%</td><td>58.5%</td><td>37.0%</td></tr>
                        <tr><th scope="row">Health</th><td>17,260</td><td>85.7%</td><td>44.2%</td><td>14.7%</td><td>57.8%</td><td>42.2%</td></tr>
                        <tr><th scope="row">Pet services</th><td>2,951</td><td>82.4%</td><td>48.7%</td><td>18.8%</td><td>39.6%</td><td>41.2%</td></tr>
                        <tr><th scope="row">Fitness</th><td>4,090</td><td>67.4%</td><td>23.7%</td><td>21.8%</td><td>32.8%</td><td>36.4%</td></tr>
                        <tr><th scope="row">Car services</th><td>3,802</td><td>86.6%</td><td>39.8%</td><td>36.6%</td><td>31.2%</td><td>48.8%</td></tr>
                        <tr><th scope="row">Events</th><td>2,662</td><td>73.7%</td><td>12.5%</td><td>18.1%</td><td>27.8%</td><td>42.3%</td></tr>
                        <tr><th scope="row">Education</th><td>4,590</td><td>73.7%</td><td>25.5%</td><td>22.6%</td><td>25.4%</td><td>45.7%</td></tr>
                        <tr><th scope="row">Food and drink</th><td>10,462</td><td>72.9%</td><td>48.0%</td><td>24.9%</td><td>19.4%</td><td>26.5%</td></tr>
                        <tr><th scope="row">Home services</th><td>11,839</td><td>90.0%</td><td>32.9%</td><td>18.6%</td><td>17.5%</td><td>52.4%</td></tr>
                        <tr><th scope="row">Professional services</th><td>8,212</td><td>79.9%</td><td>16.4%</td><td>12.1%</td><td>16.4%</td><td>38.4%</td></tr>
                        <tr><th scope="row">Building trades</th><td>16,388</td><td>90.9%</td><td>25.6%</td><td>11.3%</td><td>12.3%</td><td>52.0%</td></tr>
                        <tr><th scope="row">Creative work</th><td>6,062</td><td>51.3%</td><td>16.5%</td><td>26.9%</td><td>12.0%</td><td>28.9%</td></tr>
                        <tr><th scope="row">Shops</th><td>3,012</td><td>73.1%</td><td>44.7%</td><td>40.6%</td><td>9.1%</td><td>29.7%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Restaurants and cafes have their own habits, and some of their websites belong to an ordering platform. That is the subject of <Link to="/blogs/restaurant-website-statistics">our restaurant website statistics</Link>.</p>

            <h2 id="reviews-social">Reviews and social links</h2>
            <p>About 4 in 10 homepages show reviews or testimonials. Trades that come to your home use them a lot: 64.0% of painters, 63.4% of movers and 57.3% of plumbers in <a href="/assets/data/small-business-websites-2026.csv">our 2026 sample</a>. Psychologists are at 19.7% and restaurants at 28.5%. Show a real review with the name of the site it came from, so a reader can check it.</p>
            <p>Facebook is the network small businesses link to most, at 56.0%, and Instagram is second at 44.4%. YouTube (12.6%), LinkedIn (10.5%) and TikTok (5.5%) are far behind in our 2026 sample. More than a third of homepages (35.7%) link to none of the five. For makeup artists that falls to 9.4%. Link only to accounts you still use, because a last post from 2023 makes a customer wonder if you are open.</p>

            <h2 id="google">What Google can read</h2>
            <p>Structured data is code in the page that states facts in a form Google can read, such as your address, phone number and hours. A third of the homepages in <a href="/assets/data/small-business-websites-2026.csv">our 2026 sample</a> (33.3%) have the kind made for local businesses. According to <a href="https://developers.google.com/search/docs/appearance/structured-data/local-business" target="_blank" rel="noopener noreferrer">Google Search Central</a>, this is what it is for:</p>
            <blockquote cite="https://developers.google.com/search/docs/appearance/structured-data/local-business">
                <p>With Local Business structured data, you can tell Google about business hours, different departments within a business, reviews (if your site captures reviews about other businesses), and more.</p>
                <cite>Google Search Central, Local business structured data</cite>
            </blockquote>
            <p>It is no shortcut to the top of the results, but it removes doubt about who and where you are. Two simpler basics are missing more often than they should be. In our 2026 sample 20.4% of homepages have no meta description, the short text Google may show under your name, and 20.3% have no main heading. Which website builder you use matters less than you may think, as we found when we compared <Link to="/blogs/wix-vs-wordpress-seo">Wix and WordPress on the same basics</Link>.</p>

            <h2 id="check">Check your own homepage in ten minutes</h2>
            <p>This list is the order we would fix things in, the quickest and most useful first. Open your homepage on a phone, the way a customer does.</p>
            <ol>
                <li>Can you see a phone number without scrolling far? Tap it. It should start a call.</li>
                <li>Are your opening hours there, and do they match your Google Business Profile? If you work by appointment, say so.</li>
                <li>Is there one price, even a starting one?</li>
                <li>If you take bookings, is the button near the top, and does it work?</li>
                <li>Is there at least one real review, with a name and a link to where it was left?</li>
                <li>Search Google for your business name. Is the text under your link yours, or a random line from the page?</li>
            </ol>
            <p>Most of these are an hour of editing, not a new website. If yours does need rebuilding, <Link to="/blogs/small-business-website-cost">our guide to small business website costs</Link> lists what it takes, and our <Link to="/services/website-design-development">website design service</Link> is one way to get it done.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="what-should">What should a small business website have?</h3>
            <p>Start with five answers on the homepage: how to contact you, when you are open, what things cost, how to book and what customers say. In our 2026 sample of 99,479 homepages only 1.7% have all five. Add your address or service area, and a plain sentence that says what you do and where.</p>
            <h3 id="percent-prices">What percentage of small businesses show prices on their website?</h3>
            <p>About 1 in 5 show a price on the homepage, 19.5% in our December 2026 sample. It runs from 3.9% of insurance firms to 67.0% of car dealers. Some of the others have a price list on an inner page, which we didn&apos;t count.</p>
            <h3 id="percent-booking">How many small business websites have online booking?</h3>
            <p>In our 2026 sample 29.0% have a booking button or link on the homepage, and 10.7% clearly open a booking tool or a booking page. In beauty and health more than half have a button. Some booking buttons only open a contact form.</p>
            <h3 id="percent-mobile">Are small business websites mobile friendly?</h3>
            <p>Nearly all of them say they are. 98.8% of the homepages in our 2026 sample carry the tag that fits a page to a phone screen. The tag alone doesn&apos;t prove the page is pleasant to use, so test yours on a real phone.</p>
            <h3 id="cite">Can I use these statistics?</h3>
            <p>Yes. The data file is free to use and republish under the CC BY 4.0 licence, as long as you credit N&amp;D Co. and link to this page. Say that the figures are for English-language homepages read in December 2026.</p>

            <h2 id="method">Our methodology</h2>
            <p>We analyzed one homepage per business. The sites were found in the public Common Crawl index by trade words in their address, and kept when the page itself read like that trade. Our crawler, ShoutingToad, read them from 1 to 14 December 2026. Of 190,808 homepages we kept in 28 countries, 104,782 are marked as English in their code. We left out 5,303 of those that show under 50 words before scripts run, which leaves 99,479.</p>
            <p>On 17 December 2026 we checked the rules by hand. Of 99 hits for a price, a booking button or opening hours, 90 were right. Then we opened sites we had marked as missing something. Of 57 with no phone number, 5 did have one, so the true share is about 2 points higher than we state. Of 48 with no hours, 1 showed them. So did 2 of 29 for prices and 3 of 30 for booking. Email is the weak spot: addresses behind a button are not counted, so treat 49.0% as a minimum.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read public homepages only, once each. The crawler names itself, obeys robots.txt and fills in no forms. No business is named in this post or in the data file, which holds totals only, for groups of 100 homepages or more. We design websites for small businesses, so we have an interest in the subject. That is why the method and the numbers are open.</p>

            <h2 id="limitations">Limitations of this data</h2>
            <ul>
                <li>The businesses have a trade word in their address, such as dentist or bakery. One with only a brand name in its address is under-represented.</li>
                <li>A trade word can mislead. We had two AI models judge 20 random homepages from each trade, 2,320 in all. They agreed that 88% belong to the trade we gave them. About 6% are not a business that serves customers at all, such as clubs, bands and empty sites. Leaving those out raises phone numbers by 2.5 points in <a href="/assets/data/small-business-websites-2026.csv">our data</a> and no other share by more than 2.</li>
                <li>We drew the sample trade by trade and country by country, so it is not a mirror of any economy. If every trade counts the same, the results barely move: 78.4% show a phone number in our 2026 sample and 21.5% a price.</li>
                <li>The 95% confidence interval (Wilson score) is 19.2% to 19.7% for prices and 32.8% to 33.3% for opening hours (<a href="/assets/data/small-business-websites-2026.csv">data file</a>). It covers sampling only, not mistakes in our rules.</li>
                <li>We know the country of a site from its address ending or from what the page says. Sites that end in .com and name no country are in a row of their own in the data file. So the United States row, made up mostly of .com sites that do name it, leans towards fuller pages.</li>
                <li>Some sites are marked as English but written in another language: 4,455 of the 99,479, or 4.5%. Our rules look for English words, so they miss things on those pages. Without them, booking links in <a href="/assets/data/small-business-websites-2026.csv">our data</a> rise from 29.0% to 30.1%, and no other share moves by more than about 1 point. In 13 countries, Germany, France and Brazil among them, about half or more of the pages are of this kind, so the file has no rows for those countries.</li>
                <li>Only homepages were read, and our crawler doesn&apos;t run JavaScript. Details that a script adds later, or that sit on an inner page, are not counted. On 8.2% of homepages in our 2026 sample we kept only the first 12,000 characters, so hours at the foot of a very long page can be missed.</li>
                <li>It is one month. We plan to read the same sites again, and will date any new figures.</li>
            </ul>
        </>
    );
}
`;export{e as default};