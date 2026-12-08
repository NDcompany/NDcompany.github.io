var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>About half of Kolkata's small businesses have no website. On 30 October 2026 we took 901 businesses listed on Google Maps in Kolkata across 14 kinds of business, from restaurants and clinics to chartered accountants, and 471 of them (52%) listed no website at all. We then checked every website the rest listed. More than one link in ten was dead, only 30% of the working sites carry the structured data that tells Google they are a local business, and the median mobile PageSpeed score was 61 out of 100.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>52% of the 901 Kolkata businesses we looked at list no website on Google Maps. Clinics (89%), boutiques (73%) and schools (71%) are the least likely to have one; chartered accountants and real estate agents (21%) the most likely.</li>
                    <li>40 of the 379 website links (11%) were dead: 27 domains no longer exist, 7 had broken security certificates and 6 led to a missing page or another error.</li>
                    <li>Of the 316 working websites, 91% use HTTPS and 95% are set up for phones, but 32% have no meta description and 32% no main heading.</li>
                    <li>Only 30% mark themselves up as a local business for Google, the structured data that helps Search show an address, hours and phone number.</li>
                    <li>The median mobile PageSpeed score was 61. Only 13% scored 90 or more, and only 26% of the sites Google has real-visitor data for pass Core Web Vitals.</li>
                </ul>
            </Callout>

            <h2 id="how-many-have-a-website">How many Kolkata businesses have a website?</h2>
            <p>Just under half. Of the 901 businesses in our sample, 430 list a website on their Google Maps profile and 471 list none. The difference between kinds of business is large. Professional firms almost all have a site: only 15 of 70 chartered accountants and 15 of 70 real estate agents list none. Places people walk into are the opposite: 50 of 56 clinics, 51 of 70 boutiques, 50 of 70 schools and 47 of 70 restaurants list no website. Our guide to <Link to="/blogs/seo-for-educational-institutions">SEO for schools and colleges</Link> covers what an institution should publish first.</p>
            <Chart
                type="bar"
                title="Kolkata businesses on Google Maps with no website listed, by kind of business"
                unit="%"
                data={[
                    ['Clinics', 89],
                    ['Boutiques', 73],
                    ['Schools', 71],
                    ['Restaurants', 67],
                    ['Cafes', 66],
                    ['Gyms', 60],
                    ['Salons', 57],
                    ['Hotels', 57],
                    ['Retail shops', 54],
                    ['Dentists', 46],
                    ['Coaching centres', 34],
                    ['Interior designers', 23],
                    ['Real estate agents', 21],
                    ['Chartered accountants', 21],
                ]}
                source="N&D Co. survey of Google Maps listings in Kolkata, 30 October 2026"
                note="Up to 70 open businesses per kind of business, 901 in all (56 clinics, 52 dentists and 23 hotels were all the searches returned). A business counts as having no website when its Google Maps profile lists none."
            />
            <p>Many of these businesses rely on their Google Business Profile, Instagram or a food delivery app instead. That works for being found, but the profile belongs to the platform. A website is the one place online the business controls, and it is what a <Link to="/blogs/google-business-profile-guide">Google Business Profile</Link> links to when a customer wants more than the address.</p>

            <h2 id="dead-links">How many of the listed websites actually work?</h2>
            <p>Most, but not all. Several businesses can share one site (a chain of schools, for example), so the 430 listed websites came to 379 different addresses. Of those:</p>
            <div className="blog-table" role="region" aria-label="What the website links on Kolkata Google Maps listings led to" tabIndex={0}>
                <table>
                    <caption>Where the 379 website links on Kolkata Google Maps listings led, 30 October 2026</caption>
                    <thead>
                        <tr>
                            <th scope="col">Result</th>
                            <th scope="col">Links</th>
                            <th scope="col">Share</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">A working website</th><td>316</td><td>83%</td></tr>
                        <tr><th scope="row">A working site that blocked our automated check</th><td>10</td><td>3%</td></tr>
                        <tr><th scope="row">A page on another platform (Instagram, Zomato, a health or property portal)</th><td>13</td><td>3%</td></tr>
                        <tr><th scope="row">Dead: the domain no longer exists</th><td>27</td><td>7%</td></tr>
                        <tr><th scope="row">Dead: broken security certificate</th><td>7</td><td>2%</td></tr>
                        <tr><th scope="row">Dead: page not found or other error</th><td>6</td><td>2%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>A dead link on a Maps profile is worse than no link. A customer who taps it sees an error page with the business's name on the profile above it. When a domain lapses, the fix takes minutes: edit the website field in the Business Profile, or renew the domain if the site is still wanted.</p>

            <h2 id="basics">Do Kolkata business websites get the basics right?</h2>
            <p>Mostly on security and phones, less on what search engines read first. Of the 316 working sites, 91% load over HTTPS and 79% send visitors from the old http:// address to the secure one. 95% set a mobile viewport, so they are built to fit a phone screen. The gaps are in the page's own text: 32% have no meta description and 32% have no main heading (H1). A meta description is the short summary Google may show under the title in results, and according to <a href="https://developers.google.com/search/docs/appearance/snippet" target="_blank" rel="noopener noreferrer">Google's guide to meta descriptions</a>, it should tell the searcher what the page is about:</p>
            <blockquote cite="https://developers.google.com/search/docs/appearance/snippet">
                <p>"A meta description tag generally informs and interests users with a short, relevant summary of what a particular page is about."</p>
                <p><cite>Google Search Central</cite>, <a href="https://developers.google.com/search/docs/appearance/snippet" target="_blank" rel="noopener noreferrer">How to write meta descriptions</a></p>
            </blockquote>
            <Chart
                type="bar"
                title="Kolkata business websites missing each basic, homepage only"
                unit="%"
                data={[
                    ['No LocalBusiness markup', 70],
                    ['No meta description', 32],
                    ['No main heading (H1)', 32],
                    ['No HTTPS', 9],
                    ['No mobile viewport', 5],
                ]}
                source="N&D Co. check of 316 working Kolkata business websites, 30 October 2026"
                note="Homepage only. HTTPS counts the page the homepage address ends up on; a mobile viewport is the viewport meta tag that fits the page to a phone screen."
            />
            <p>The biggest gap is structured data. Only 30% of the sites mark themselves up as a local business, and 55% carry any structured data at all. According to <a href="https://developers.google.com/search/docs/appearance/structured-data/local-business" target="_blank" rel="noopener noreferrer">Google's local business documentation</a>, this markup is how a site tells Google its name, address, opening hours and phone number in a form Search can read without guessing. Seven sites had a <code>noindex</code> tag on their homepage, which asks search engines to leave the page out of results (<a href="https://developers.google.com/search/docs/crawling-indexing/block-indexing" target="_blank" rel="noopener noreferrer">Google on noindex</a>). On a business homepage it is usually a leftover from the build.</p>
            <p>Our <Link to="/blogs/technical-seo-checklist">technical SEO checklist</Link> covers each of these, and <Link to="/tools/rankguru">RankGuru</Link>, our free checker, tests a page for them in your browser.</p>

            <h2 id="speed">How fast are Kolkata business websites on phones?</h2>
            <p>Slower than they should be. PageSpeed Insights scored 301 of the working sites on its mobile test. The median score was 61. According to <a href="https://developer.chrome.com/docs/lighthouse/performance/performance-scoring" target="_blank" rel="noopener noreferrer">Google's Lighthouse performance scoring guide</a>, 90 to 100 is good, 50 to 89 needs improvement and 0 to 49 is poor. The same guide sets the target:</p>
            <blockquote cite="https://developer.chrome.com/docs/lighthouse/performance/performance-scoring">
                <p>"To provide a good user experience, sites should strive to have a good score (90-100)."</p>
                <p><cite>Chrome for Developers</cite>, <a href="https://developer.chrome.com/docs/lighthouse/performance/performance-scoring" target="_blank" rel="noopener noreferrer">Lighthouse performance scoring</a></p>
            </blockquote>
            <Chart
                type="column"
                title="Mobile PageSpeed scores of Kolkata business websites"
                unit="%"
                data={[
                    ['Poor (0-49)', 24],
                    ['Needs improvement (50-89)', 63],
                    ['Good (90-100)', 13],
                ]}
                source="PageSpeed Insights mobile tests run by N&D Co., 30 October 2026"
                note="301 websites. The score is a lab test on a simulated mid-range phone and varies a few points from run to run."
            />
            <h3 id="lab-vs-field">Lab score vs real-visitor data</h3>
            <p>The lab score is a simulation. What Google measures for its page experience signals is how fast the site is for real visitors in Chrome, the Core Web Vitals (<a href="https://web.dev/articles/vitals" target="_blank" rel="noopener noreferrer">web.dev on Core Web Vitals</a>). Google only has that data for sites with enough traffic: 94 of ours. Of those, 26% pass all three measures. Our <Link to="/blogs/core-web-vitals-explained">Core Web Vitals guide</Link> explains each one and what usually fixes it.</p>

            <h2 id="by-kind-of-business">Which kinds of business have the strongest websites?</h2>
            <p>Four kinds of business gave us more than 40 working websites each, enough to compare:</p>
            <div className="blog-table" role="region" aria-label="Website basics by kind of business in Kolkata" tabIndex={0}>
                <table>
                    <caption>Website basics for the four kinds of business with more than 40 working sites</caption>
                    <thead>
                        <tr>
                            <th scope="col">Kind of business</th>
                            <th scope="col">Sites</th>
                            <th scope="col">Meta description</th>
                            <th scope="col">Main heading</th>
                            <th scope="col">Local business markup</th>
                            <th scope="col">Median mobile score</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Interior designers</th><td>48</td><td>73%</td><td>69%</td><td>38%</td><td>62</td></tr>
                        <tr><th scope="row">Chartered accountants</th><td>46</td><td>48%</td><td>43%</td><td>9%</td><td>63</td></tr>
                        <tr><th scope="row">Real estate agents</th><td>45</td><td>62%</td><td>84%</td><td>31%</td><td>60</td></tr>
                        <tr><th scope="row">Coaching centres</th><td>42</td><td>79%</td><td>79%</td><td>40%</td><td>55</td></tr>
                    </tbody>
                </table>
            </div>
            <p>In our study, chartered accountants are the kind of business most likely to have a website and the least likely to have a complete one: fewer than half have a meta description or a main heading, and only 9% use local business markup. Coaching centres are the reverse: they have the most meta descriptions and local business markup of the four, but the slowest sites. The other ten kinds of business had too few working websites (3 to 19 each) to compare fairly, so they are part of the city-wide figures above.</p>

            <h2 id="what-to-fix">What should a Kolkata business fix first?</h2>
            <p>In order of effort against effect:</p>
            <ol>
                <li>Check the website link on your Google Business Profile. If it is dead or points to a page you no longer use, change it today.</li>
                <li>Renew the domain and the security certificate before they lapse. Many hosts can renew both automatically.</li>
                <li>Give the homepage a meta description and one clear H1 that say what you do and where.</li>
                <li>Add local business structured data with the same name, address and phone number as your Business Profile.</li>
                <li>Remove any <code>noindex</code> tag from pages you want found, then test the homepage on PageSpeed Insights and fix the largest problems it lists.</li>
            </ol>
            <p>If you have no website yet, our guide to <Link to="/blogs/website-cost-india">what a website costs in India</Link> covers the build and the yearly costs, and our <Link to="/blogs/local-seo-audit">local SEO audit checklist</Link> covers the rest of being found nearby. For a full check of your own site, our <Link to="/blogs/free-seo-audit-how-it-works">free SEO audit</Link> reads it the way this study did, and more. Restaurants and cafes, the kinds of business least likely to have a site, have their own page on <Link to="/restaurant-marketing">restaurant marketing</Link>.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-how-many">How many Kolkata small businesses have a website?</h3>
            <p>In our sample of 901 businesses on Google Maps on 30 October 2026, 430 (48%) listed a website and 471 (52%) listed none. Of the 379 different addresses listed, 316 led to a working website we could check.</p>
            <h3 id="q-least-likely">Which Kolkata businesses are least likely to have a website?</h3>
            <p>Places people walk into. In our sample, 89% of clinics, 73% of boutiques, 71% of schools and 67% of restaurants listed no website. Professional firms were the opposite: only 21% of chartered accountants and real estate agents listed none.</p>
            <h3 id="q-good-score">What is a good mobile PageSpeed score?</h3>
            <p>Google's Lighthouse calls 90 to 100 good, 50 to 89 needs improvement and 0 to 49 poor. In our study, only 13% of the 301 Kolkata sites we tested scored 90 or more on mobile, and the median was 61, in the middle band.</p>
            <h3 id="q-profile-enough">Is a Google Business Profile enough without a website?</h3>
            <p>It helps people find you, but the profile belongs to Google. A website is the one place online the business controls, and it is where the profile's website link sends a customer who wants more than the address. A dead link there is worse than none.</p>
            <h3 id="q-fix-first">What should a small business fix first on its website?</h3>
            <p>Start with the website link on your Google Business Profile: 11% of the links in our sample were dead. Then renew the domain and certificate, add a meta description and one clear H1, and add local business markup that matches the profile.</p>

            <h2 id="method">Our methodology</h2>
            <p>On 30 October 2026 we collected public Google Maps listings with a third-party data service for 14 searches in Kolkata: restaurants, cafes, clinics, dentists, hotels, schools, coaching centres, gyms, salons, retail shops, boutiques, real estate agents, interior designers and chartered accountants. We took up to 70 open businesses per search, 901 in all, and kept only each listing's kind of business and its website field; no names, phone numbers, addresses or reviews were kept, and the raw listings were deleted the same day.</p>
            <p>We then fetched each website's homepage with our own checker, recorded whether it used HTTPS, a mobile viewport, a title, a meta description, a main heading, structured data and a <code>noindex</code> tag, and ran Google's PageSpeed Insights mobile test on it through Google's API (<a href="https://developers.google.com/speed/docs/insights/v5/about" target="_blank" rel="noopener noreferrer">about PageSpeed Insights</a>). Core Web Vitals come from the same API, which reports Google's real-visitor data where it has enough. Three sites picked at random were checked again with a separate fetch, and the results matched. We left pages on other platforms out of the website figures and counted sites that refused automated visits as working but unchecked.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We used only public information: the listings anyone can see on Google Maps and the public homepages they link to. From each listing we kept only its kind of business and its website field, and we deleted the raw listings the same day. We read homepages only, and a site that refused our automated visit was counted as working but left unchecked. No business is named in this post or in the CSV.</p>
            <h3 id="limitations">Limitations of this data</h3>
            <p>Google Maps lists the more prominent businesses first, so very small businesses are under-counted, and so are businesses that are not on Maps at all. The sample is a snapshot of one day, the lab speed score varies a few points between runs, and we checked homepages only. Kinds of business with few working websites are reported only in the city-wide figures. We name no business: the point is the city, not any one owner.</p>
            <p>Each share is also an estimate from a sample, with a margin of error. As 95% confidence intervals, worked out with the Wilson score method from the counts in <a href="/assets/data/kolkata-websites-2026.csv">our CSV</a>, no website was listed for 52.3% of the 901 businesses (49.0% to 55.5%), 10.6% of the 379 website addresses were dead or unreachable (7.8% to 14.1%), and 25.5% of the 94 sites with real-visitor data pass Core Web Vitals (17.8% to 35.2%). The CSV gives the other shares as whole percentages and the speed scores as a median only, so we give no interval for those. These intervals cover sampling error only, not the limits above.</p>

            <h2 id="download">Download the data</h2>
            <p>The figures for the whole sample and for each kind of business are in <a href="/assets/data/kolkata-websites-2026.csv" download>a CSV file (kolkata-websites-2026.csv)</a>, with no business names or addresses. If you use them, please link to this page as the source. For comparison, our survey of <Link to="/blogs/agency-prices-india">what Indian agencies charge</Link> shows what fixing these gaps usually costs.</p>
        </>
    );
}
`;export{e as default};