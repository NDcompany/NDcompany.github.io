var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>A branding package has a median starting price of $1,195 on the 242 websites we found that list one in US dollars. Half of them start between $500 and $3,000. We collected the prices in December 2026, and each one covers a logo plus at least one more part of the identity, such as colors and fonts, a guide or stationery. The figures are in <a href="/assets/data/branding-package-prices-2026.csv" download>our open data file</a>.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>46% of the websites start under $1,000, and 15% start at $5,000 or more.</li>
                    <li>One package at a fixed price has a median of $800. A "from" price or a range starts at a median of $2,500.</li>
                    <li>Where a website sells several packages, the smallest has a median of $999 and the largest $2,899.</li>
                    <li>Compare the lists, not the names. "Brand identity" can mean a logo with three colors or a 30-page guide.</li>
                </ul>
            </Callout>

            <h2 id="cost">How much does a branding package cost?</h2>
            <p>A branding package is a logo sold together with the rules and pieces that go around it. The median is the middle price, and "middle half" leaves out the cheapest and dearest quarter of the websites in <a href="/assets/data/branding-package-prices-2026.csv" download>our December 2026 sample</a>.</p>
            <div className="blog-table" role="region" aria-label="Branding package prices by how they are listed" tabIndex={0}>
                <table>
                    <caption>Listed price of a branding package in US dollars, December 2026</caption>
                    <thead>
                        <tr><th scope="col">What we counted</th><th scope="col">Median price</th><th scope="col">Middle half</th><th scope="col">Websites</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Lowest price on every website</th><td>$1,195</td><td>$500 to $3,000</td><td>242</td></tr>
                        <tr><th scope="row">One package, fixed price</th><td>$800</td><td>$469 to $1,694</td><td>71</td></tr>
                        <tr><th scope="row">One package, "from" price or range</th><td>$2,500</td><td>$535 to $4,500</td><td>90</td></tr>
                        <tr><th scope="row">Several packages, the smallest</th><td>$999</td><td>$499 to $2,250</td><td>81</td></tr>
                        <tr><th scope="row">Several packages, the largest</th><td>$2,899</td><td>$1,229 to $5,000</td><td>81</td></tr>
                    </tbody>
                </table>
            </div>
            <Chart
                type="bar"
                unit="%"
                title="Where branding package prices start"
                data={[
                    ['Under $500', 25.2],
                    ['$500 to $999', 20.7],
                    ['$1,000 to $2,499', 21.5],
                    ['$2,500 to $4,999', 17.8],
                    ['$5,000 or more', 14.9],
                ]}
                source="N&D Co. reading of 242 websites, December 2026"
                sourceUrl="/assets/data/branding-package-prices-2026.csv"
            />
            <p>The prices are spread almost evenly, so there is no single going rate. Only 5% of the websites that list a price start at $10,000 or more (<a href="/assets/data/branding-package-prices-2026.csv" download>data file</a>). Larger agencies tend to quote on request, so they are thin in our sample.</p>

            <h2 id="included">What is included in a branding package?</h2>
            <p>There is no standard list. These are the parts we saw most often as we read the offers, roughly from the small packages to the large ones:</p>
            <ul>
                <li>a main logo, a second version and a small mark for profile pictures</li>
                <li>a color palette with codes for screen and print</li>
                <li>one or two fonts and where to use each</li>
                <li>a brand guide, from one page to a full book</li>
                <li>business cards, letterhead and an email signature</li>
                <li>templates for social media posts and presentations</li>
                <li>strategy: who you sell to, what you promise and how you sound</li>
            </ul>
            <p>The guide is the part people skip and miss later. It tells the next designer, printer or web developer what to do without asking you. <Link to="/blogs/brand-style-guide">Our post on brand style guides</Link> shows what belongs in one, and <Link to="/blogs/one-page-brand-guidelines">a one-page version</Link> is enough for many small businesses.</p>

            <h2 id="size">Should you buy the small package or the large one?</h2>
            <p>On the 81 websites that sell several packages, the largest costs 2.5 times the smallest at the median (worked out for each website, then the middle one taken). The extra money usually buys strategy, a longer guide and more finished pieces.</p>
            <p>Start with the small one if you are new, sell locally and need a logo, colors and fonts that match. Take the larger one if several people will make things in your name, or if you print a lot. Paying for ten templates you will never open is the common waste here.</p>

            <h2 id="logo-or-package">Logo vs branding package: which do you need?</h2>
            <p>A logo alone costs far less. In <Link to="/blogs/logo-design-cost">our logo price study of 319 US designers</Link>, the cheapest logo package had a median of $129. That is enough if you only need a mark for a sign and an invoice, and you already know your colors.</p>
            <p>A package makes sense once the logo has to live next to other things: a website, a menu, a van, a feed of posts. <Link to="/blogs/logo-vs-brand-identity">Our post on logo and brand identity</Link> goes through the difference and how to decide.</p>

            <h2 id="ownership">Who owns the work after you pay?</h2>
            <p>Not always you, so read this part of the contract. In the US, a freelancer or studio usually owns the copyright in what it makes until it signs it over. A "work made for hire" clause may not change that. According to <a href="https://www.copyright.gov/circs/circ30.pdf" target="_blank" rel="noopener noreferrer">Circular 30 of the US Copyright Office</a>, work you order from someone who is not your employee counts only if it is one of nine listed kinds, and a logo is not on the list. Even then a written agreement is needed:</p>
            <blockquote cite="https://www.copyright.gov/circs/circ30.pdf">
                <p>"The agreement must be signed by all parties."</p>
                <p><cite>US Copyright Office</cite>, <a href="https://www.copyright.gov/circs/circ30.pdf" target="_blank" rel="noopener noreferrer">Circular 30, Works Made for Hire</a></p>
            </blockquote>
            <p>So ask for a signed transfer of the copyright in the final work. According to <a href="https://copyright.gov/title17/92chap2.html" target="_blank" rel="noopener noreferrer">section 204 of the US Copyright Act</a>, a transfer has to be in writing and signed by the owner of the rights.</p>
            <p>A trademark is a separate matter. According to <a href="https://www.uspto.gov/trademarks/basics/what-trademark" target="_blank" rel="noopener noreferrer">the US Patent and Trademark Office</a>, owning one gives you no rights to a word in general:</p>
            <blockquote cite="https://www.uspto.gov/trademarks/basics/what-trademark">
                <p>"...only to how that word or phrase is used with your specific goods or services."</p>
                <p><cite>USPTO</cite>, <a href="https://www.uspto.gov/trademarks/basics/what-trademark" target="_blank" rel="noopener noreferrer">What is a trademark?</a></p>
            </blockquote>
            <p>Don't assume a package includes a trademark search. Ask, and get the answer in writing. This is general information, not legal advice.</p>

            <h2 id="extra">What does the price leave out?</h2>
            <p>Printing, nearly always. A package gives you the design of a business card, not the box of cards. Font licenses can be extra as well, because a paid font needs a license for each business that uses it. Photos, a new name, signs and the work of changing your website and profiles to the new look are often quoted apart.</p>
            <p>Check the files too. You want the editable vector files, not only pictures of the logo. <Link to="/blogs/logo-file-types">Our guide to logo file types</Link> lists which ones to ask for.</p>

            <h2 id="ask">What should you ask before you order?</h2>
            <ol>
                <li>Which pieces will I receive, and can I see a finished example of each?</li>
                <li>How many ideas will you show me, and how many rounds of changes are included?</li>
                <li>Is the logo drawn for me, or does it start from a template or an AI tool?</li>
                <li>Do I get editable files, and which fonts must I pay for?</li>
                <li>Will you sign the copyright over to me once I have paid?</li>
                <li>What will one more template or a small change cost in six months?</li>
            </ol>

            <h2 id="our-methodology">Our methodology</h2>
            <p>In December 2026 our crawler, ShoutingToad, read service and price pages of agencies, freelancers and other marketing websites that we found through the public Common Crawl index. A script searched 43,065 of those pages for a dollar price near words such as "branding package" and "brand identity". It found one on 534 websites.</p>
            <p>AI models then read each match and kept the websites that make a brand identity for the client at a one-off price, which left 314. All 314 were read a second time, and the page text was searched for cheaper packages the first reading had missed. After corrections 282 remained, and 242 of them price in US dollars. The other 40 use other currencies, too few in each to publish.</p>
            <p>We counted the lowest regular price each website lists. We left out logos sold alone, guides sold alone, photo sessions called branding, ready-made templates, monthly plans and packages with a website in the price.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read public pages only. The crawler names itself, obeys robots.txt and fills in no forms. No company is named here or in the data file, and every group has at least 30 websites. We sell <Link to="/services/brand-identity-design">brand identity design</Link>, so we have an interest in the subject. Our own prices are not in the sample.</p>
            <h3 id="limitations">Limitations of this data</h3>
            <ul>
                <li>This is not a random sample of designers. Those that list a price may be cheaper than those that quote on request.</li>
                <li>The 95% confidence interval for the median starting price is $935 to $1,500. The others are in <a href="/assets/data/branding-package-prices-2026.csv" download>the CSV</a>.</li>
                <li>The packages differ in what they contain, so two equal prices can buy different amounts of work.</li>
                <li>A price in US dollars doesn't mean a US company. Some of these sellers work from other countries.</li>
                <li>We read the offers, not the finished work, so we can't say which packages are good.</li>
            </ul>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-small">How much should a small business spend on branding?</h3>
            <p>Enough for a logo, colors, fonts and a short guide. Two thirds of the websites start below $2,500 for that kind of package (<a href="/assets/data/branding-package-prices-2026.csv" download>data file</a>). Spend more when you know which pieces you will use every week.</p>
            <h3 id="q-cheap">Is a $200 branding package worth it?</h3>
            <p>It can be for a side project. Expect little research, few changes and a design close to a template. Ask to see three finished jobs at that price, and check that the logo isn't already used by someone else.</p>
            <h3 id="q-time">How long does a branding package take?</h3>
            <p>The offers we read ranged from a few days to several months. Your own answers take up much of that time, so agree on dates for feedback as well as for the design.</p>
            <h3 id="q-website">Does a branding package include a website?</h3>
            <p>Usually not. Some sellers offer both together at a higher price, and we left those out of the figures. If you need both, settle the identity first, because the website uses its colors and fonts.</p>
        </>
    );
}
`;export{e as default};