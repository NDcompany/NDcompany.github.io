var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>Landing page cost has a median of $500 on the 145 websites we found that make one for a listed price in US dollars. Half of them start between $250 and $999. We collected the prices in December 2026, and each one covers designing and building a single page. The figures are in <a href="/assets/data/landing-page-prices-2026.csv" download>our open data file</a>.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>46% of the websites start under $500, and 24% start at $1,000 or more.</li>
                    <li>The median is $500 for a fixed price, and also $500 for a "from" price or a range.</li>
                    <li>The 42 websites that state a delivery time have a median of 7 days.</li>
                    <li>Ask who writes the words. Two pages at the same price can differ most in that.</li>
                </ul>
            </Callout>

            <h2 id="cost">How much does a landing page cost?</h2>
            <p>A landing page is one page built for one offer, usually with a form or a button to call. According to <a href="https://support.google.com/google-ads/answer/14086" target="_blank" rel="noopener noreferrer">Google Ads Help</a>, it is the page people reach after they click your ad. The median is the middle price, and "middle half" leaves out the cheapest and dearest quarter of the websites in <a href="/assets/data/landing-page-prices-2026.csv" download>our December 2026 sample</a>.</p>
            <div className="blog-table" role="region" aria-label="Landing page prices by how they are listed" tabIndex={0}>
                <table>
                    <caption>Lowest listed price of one landing page in US dollars, December 2026</caption>
                    <thead>
                        <tr><th scope="col">How it is listed</th><th scope="col">Median price</th><th scope="col">Middle half</th><th scope="col">Websites</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">All websites</th><td>$500</td><td>$250 to $999</td><td>145</td></tr>
                        <tr><th scope="row">One fixed price</th><td>$500</td><td>$300 to $1,000</td><td>53</td></tr>
                        <tr><th scope="row">A "from" price or a range</th><td>$500</td><td>$275 to $996</td><td>87</td></tr>
                    </tbody>
                </table>
            </div>
            <p>The other 5 websites sell several sizes at fixed prices.</p>
            <Chart
                type="bar"
                unit="%"
                title="Where landing page prices start"
                data={[
                    ['Under $200', 16.6],
                    ['$200 to $499', 29],
                    ['$500 to $999', 30.3],
                    ['$1,000 to $1,999', 13.8],
                    ['$2,000 or more', 10.3],
                ]}
                source="N&D Co. reading of 145 websites, December 2026"
                sourceUrl="/assets/data/landing-page-prices-2026.csv"
            />
            <p>Several guides online put an agency landing page at $2,000 or more. Only 10% of the websites that list a price start that high (<a href="/assets/data/landing-page-prices-2026.csv" download>data file</a>). Sellers who charge more tend to ask you to call, so our sample leans to the cheaper end.</p>

            <h2 id="why">Why do landing page prices differ so much?</h2>
            <p>The page looks like the product, but much of the work happens before anyone designs it. A higher price usually buys some of these:</p>
            <ul>
                <li>the words, written for you after a call about your customers</li>
                <li>a design made for your offer, instead of a template with your logo</li>
                <li>a form that sends each lead to your inbox or customer list</li>
                <li>tracking, so you can see which ad brought which enquiry</li>
                <li>a second version of the page, to test one against the other</li>
            </ul>
            <p>The copy is the part to check first. If the price leaves it out, you write the page yourself or pay for it separately. In <Link to="/blogs/website-copywriting-cost">our website copywriting price study</Link>, one page of copy has a median of $150.</p>

            <h2 id="time">How long does a landing page take?</h2>
            <p>About a week. 42 of the websites state a delivery time, with a median of 7 days, and half of them fall between 5 and 14 days. Where a website gave a range, we counted the longer end (<a href="/assets/data/landing-page-prices-2026.csv" download>data file</a>).</p>
            <p>The clock often starts only when you have sent the logo, photos, offer and text. Have those ready before you order, and the page can start on the first day.</p>

            <h2 id="page-or-website">Landing page vs a whole website: which do you need?</h2>
            <p>Buy a landing page if you have one offer and a way to send people to it, such as ads, an email list or a printed code. It isn't built to rank for many searches, because it covers one subject.</p>
            <p>Buy a website if people look you up by name, compare your services or want to know who you are first. A page or two added to a website you already have is often enough for a campaign, and it keeps your address and design the same. <Link to="/blogs/small-business-website-cost">Our small business website cost guide</Link> covers the build and the yearly costs.</p>

            <h2 id="google-ads">Does a landing page make Google Ads cheaper?</h2>
            <p>Not directly, though a good page gets more out of the same clicks. Google Ads shows a Quality Score from 1 to 10 for each keyword, and the page is one of its three parts. According to <a href="https://support.google.com/google-ads/answer/6167118" target="_blank" rel="noopener noreferrer">Google's page on Quality Score</a>, the part called landing page experience measures:</p>
            <blockquote cite="https://support.google.com/google-ads/answer/6167118">
                <p>"How relevant and useful your landing page is to people who click your ad."</p>
                <p><cite>Google Ads Help</cite>, <a href="https://support.google.com/google-ads/answer/6167118" target="_blank" rel="noopener noreferrer">About Quality Score for Search campaigns</a></p>
            </blockquote>
            <p>The same page says the score is a diagnostic tool and is not used in the ad auction. So be careful with anyone who sells a page by promising a better score and cheaper clicks. What Google does ask for is simple. According to <a href="https://support.google.com/google-ads/answer/6238826" target="_blank" rel="noopener noreferrer">its advice on ads and landing pages</a>:</p>
            <blockquote cite="https://support.google.com/google-ads/answer/6238826">
                <p>"Choose a landing page that closely matches your ad and keywords."</p>
                <p><cite>Google Ads Help</cite>, <a href="https://support.google.com/google-ads/answer/6238826" target="_blank" rel="noopener noreferrer">Optimize your ads and landing pages</a></p>
            </blockquote>
            <p>If someone else runs your ads, ask whether pages are part of their fee. <Link to="/blogs/google-ads-management-cost">Our Google Ads management price study</Link> shows what that fee usually is.</p>

            <h2 id="extra">What does the price leave out?</h2>
            <p>Hosting and the domain, in many cases. Some sellers include a year of hosting, some put the page on your own website and some rent it to you by the month. If you stop paying for a rented page, it can disappear. Paid photos, a page builder subscription and later changes can cost extra too.</p>
            <p>A form also needs a plan for junk messages. <Link to="/blogs/contact-form-spam">Our post on contact form spam</Link> shows what stops most of it.</p>

            <h2 id="ask">What should you ask before you order?</h2>
            <ol>
                <li>Who writes the copy, and how many rounds of changes do I get?</li>
                <li>Will the page live on my own domain, and do I own it after I pay?</li>
                <li>Where do the form's messages go, and who tests it before launch?</li>
                <li>Is the design made for me or based on a template?</li>
                <li>How fast does the page load on a phone, and will you show me the test?</li>
                <li>What does a change cost next month?</li>
            </ol>

            <h2 id="our-methodology">Our methodology</h2>
            <p>In December 2026 our crawler, ShoutingToad, read service and price pages of agencies, freelancers and other marketing websites that we found through the public Common Crawl index. A script searched 43,065 of those pages for a dollar price near the words "landing page". It found one on 518 websites.</p>
            <p>AI models then read each match and kept the websites that make a landing page for the client at a one-off price, which left 177. All 177 were read a second time, along with the likeliest of the ones left out. After corrections 161 remained, and 145 of them price in US dollars. The other 16 use three other currencies, too few in each to publish.</p>
            <p>We counted the lowest regular price each website lists for one page. We left out design files with no build, pages built from the client's own design, copywriting on its own, add-ons to a monthly plan, sets of several pages and whole websites.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read public pages only. The crawler names itself, obeys robots.txt and fills in no forms. No company is named here or in the data file, and every group has at least 30 websites. We make landing pages as part of our <Link to="/services/website-design-development">website design service</Link>, so we have an interest in the subject. Our own prices are not in the sample.</p>
            <h3 id="limitations">Limitations of this data</h3>
            <ul>
                <li>This is not a random sample of sellers. Those that list a price may be cheaper than those that quote on request.</li>
                <li>The 95% confidence interval for the median price is $400 to $600, and for the delivery time 5 to 10 days. The others are in <a href="/assets/data/landing-page-prices-2026.csv" download>the CSV</a>.</li>
                <li>A price in US dollars doesn't mean a US company. Some of these sellers work from other countries.</li>
                <li>We read the offers, not the pages they make, so we can't say which ones bring in customers.</li>
            </ul>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-cheap">Is a $100 landing page any good?</h3>
            <p>It can do for testing an idea. 17% of the websites start under $200 (<a href="/assets/data/landing-page-prices-2026.csv" download>data file</a>). At that price, expect a template filled with text you supply. Check that the form works and that the page is on your own domain.</p>
            <h3 id="q-self">Can I make a landing page myself?</h3>
            <p>Yes. Most website builders have templates for one, and a plain page with a clear offer, a price and a phone number can work. Pay someone when the ads cost more each month than the page would.</p>
            <h3 id="q-many">Do I need a landing page for every ad?</h3>
            <p>No. One page for each offer is a sensible start. If two ads promise different things, they need different pages, because the page has to match what the ad said.</p>
            <h3 id="q-monthly">Why do some companies charge monthly for a landing page?</h3>
            <p>They rent you the page, often with hosting and small changes included. It costs less at the start and more over a year or two. Ask what happens to the page, and to its address, when you cancel.</p>
        </>
    );
}
`;export{e as default};