var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>A logo package is the list of what a designer delivers for one price: concepts, revision rounds, file formats and sometimes extras. We read the package pages of 319 US logo designers that publish a price, collected in November 2026. Among independent designers, a package that states its concepts most often lists 6, then 2 or 4, with a median of 4, and a stated number of revisions sits at a median of 4 rounds. The bigger finding is how contents change with price. The cheaper a designer's packages, the more they promise up front: unlimited revisions appear on 74% of independent sites that start under $100 and on 17% of those that start at $700 or more.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>We read the priced package pages of 319 US logo designers in November 2026. 275 package prices state how many concepts they include, and the median is 4.</li>
                    <li>Only 63 packages in our sample state a number of revision rounds next to the price. The median is 4 rounds, and 88 say unlimited.</li>
                    <li>Among 265 independent designers, unlimited revisions appear on 74.3% of sites whose cheapest package is under $100 and on 17.4% of those starting at $700 or more (our 2026 sample).</li>
                    <li>Money-back offers fall the same way, from 52.5% of the cheapest sites to 10.9% of the dearest.</li>
                    <li>Under US rules, a money-back guarantee should mean a full refund on request, and any conditions must be stated clearly.</li>
                </ul>
            </Callout>

            <p>This post is about contents. For prices, read <Link to="/blogs/logo-design-cost">how much a logo costs in the US</Link>, from the same study, and for the files themselves read our guide to <Link to="/blogs/logo-file-types">logo file types</Link>.</p>

            <h2 id="our-methodology">Our methodology</h2>
            <p>Common Crawl is the open archive of the web, and we used its crawls from December 2025 to November 2026 to find US logo design pages. Our crawler, ShoutingToad, read them on 28 November 2026. We kept 319 sites that showed a US address or phone, named no other currency and published a clear price for their own logo package. That gave 1,106 prices on 473 pages, and a hand check of random samples found about 96 in 100 to be genuine package prices.</p>
            <p>For this post we measured two things. First, for each price, we read the text right after it, where a package lists its contents, and recorded any number of concepts or revision rounds and any mention of unlimited revisions. Second, for each site, we noted what its priced pages mention at all, and grouped sites by their cheapest package. We analyzed the 265 independent designers apart from 54 sites that share the same template wording, because those sites promise nearly everything at every price. In a hand check of 20 random packages, the stated counts were read correctly on 19.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read only public pages, each listed page once, and fetched no images or scripts from them. ShoutingToad ran with its default settings, so it obeyed each site's robots.txt and named itself in its user agent. No site is named in our data or in this post.</p>

            <h3 id="limitations">Limitations of this data</h3>
            <p>Two caveats matter. Most packages do not state their counts next to the price, so the package figures rest on 275 prices with a concept count and 63 with a revision count. A site that mentions unlimited revisions may offer them only on its dearest tier, and our site-level counts do not separate tiers. Despite our checks, turnaround times and source files were too mixed with other services to count, so we left them out. These are the promises designers published in 2026, not what they delivered.</p>
            <p>Each figure comes from our sample. Its 95% confidence interval is in brackets, worked out from our counts with the Wilson score method for shares and from the ordered package counts for medians. Unlimited revisions appear on 74.3% of independent sites starting under $100 (65.0% to 81.8%) and on 17.4% of those starting at $700 or more (9.1% to 30.7%). Money-back offers appear on 52.5% of the cheapest sites (42.8% to 61.9%) and 10.9% of the dearest (4.7% to 23.0%). The median of 4 concepts has an interval of 4 to 5, and so does the median of 4 revision rounds.</p>

            <h2 id="concepts">How many logo concepts does a package include?</h2>
            <p>A concept is a separate design idea for your logo, shown before you choose one to refine. Across 176 independent package prices that state a number, in our November 2026 sample, the most common counts were 6 concepts (34 packages), 2 (32), 4 (28) and 3 (24), with a median of 4. Packages of 8, 10 or 12 concepts exist too, 26 of the 176.</p>
            <Chart
                type="column"
                title="Concepts stated in 176 independent US logo packages"
                data={[
                    ['1', 10],
                    ['2', 32],
                    ['3', 24],
                    ['4', 28],
                    ['5', 20],
                    ['6', 34],
                    ['7', 2],
                    ['8', 9],
                    ['10', 11],
                    ['12', 6],
                ]}
                source="N&D Co. study of US logo design websites, read 28 November 2026"
            />
            <p>More concepts is not the same as more design. In practice, six concepts in a $50 package means about $8 of work per idea, so they are likely to be quick variations. Two or three concepts from a designer who researched your business usually leave you with a stronger choice. The question to ask is how each concept is made, not how many arrive.</p>

            <h2 id="revisions">Logo design revisions: rounds vs unlimited</h2>
            <p>A revision round is one set of your changes sent back to the designer and returned once. Only 63 package prices in our 2026 sample state a number of rounds next to the price, and their median is 4. Another 88 package prices promise unlimited revisions. At the site level, 249 of 319 sites (78%) mention revisions somewhere on their priced pages, and 190 (60%) mention unlimited revisions.</p>
            <p>Unlimited revisions sound generous, and the price explains the catch. A designer who charges $50 and allows endless rounds has to keep each round small, so unlimited usually means small fixes to one chosen idea. We checked 20 sites that mention both unlimited revisions and a set number of rounds. On 12 of them, the set number belonged to a different, usually cheaper, package on the same page. Read which package the promise belongs to before you pay.</p>

            <h2 id="by-price">Cheap logo packages vs expensive ones: what changes</h2>
            <p>A cheaper logo package lists more promises, and a dearer one lists fewer. The table groups our 265 independent designers by their cheapest package and shows what their priced pages mention, according to our <a href="/assets/data/logo-package-contents-by-price-2026.csv">2026 data</a>.</p>
            <div className="blog-table" role="region" aria-label="What logo package pages mention, by price" tabIndex={0}>
                <table>
                    <caption>Independent US logo designers by their cheapest package, share whose priced pages mention each item, November 2026</caption>
                    <thead>
                        <tr><th scope="col">Cheapest package</th><th scope="col">Sites</th><th scope="col">Concepts</th><th scope="col">Revisions</th><th scope="col">Unlimited revisions</th><th scope="col">Vector files</th><th scope="col">Ownership</th><th scope="col">Money back</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Under $100</th><td>101</td><td>76.2%</td><td>82.2%</td><td>74.3%</td><td>74.3%</td><td>70.3%</td><td>52.5%</td></tr>
                        <tr><th scope="row">$100 to $299</th><td>66</td><td>62.1%</td><td>75.8%</td><td>50.0%</td><td>66.7%</td><td>51.5%</td><td>33.3%</td></tr>
                        <tr><th scope="row">$300 to $699</th><td>52</td><td>75.0%</td><td>78.8%</td><td>40.4%</td><td>76.9%</td><td>50.0%</td><td>17.3%</td></tr>
                        <tr><th scope="row">$700 or more</th><td>46</td><td>32.6%</td><td>45.7%</td><td>17.4%</td><td>65.2%</td><td>37.0%</td><td>10.9%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>In our 2026 sample, vector files hold steady at 65% or more of sites in every price band, which is a good sign: a vector logo is the file a printer or sign maker needs. In contrast, unlimited revisions, ownership claims and money-back offers all fall as the price rises. Pages that start at $700 or more still name vector files on 65.2% of sites, but they list far fewer countable promises. As a result, the length of a package's list tells you little about what you will get.</p>

            <h2 id="money-back">Ownership and money-back wording</h2>
            <p>A money-back guarantee is a promise to refund what you paid, and US rules say what it must mean. According to the FTC's <a href="https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-239" target="_blank" rel="noopener noreferrer">Guides for the Advertising of Warranties and Guarantees</a> (16 CFR 239.3), a seller should use the words only if it:</p>
            <blockquote cite="https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-239">
                <p>"refunds the full purchase price of the advertised product at the purchaser's request."</p>
                <p><cite>Federal Trade Commission</cite>, <a href="https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-239" target="_blank" rel="noopener noreferrer">16 CFR 239.3(a)</a>.</p>
            </blockquote>
            <p>The same guide asks sellers to disclose clearly any material limitations or conditions. So if a package page offers money back, look for the conditions before you order, for example whether a refund ends once the first concepts arrive. Ownership needs the same care. A claim of full ownership on a sales page does not transfer copyright by itself, as our <Link to="/blogs/logo-design-cost">logo cost study</Link> explains with the law behind it. What protects a business name and mark is a trademark, according to the <a href="https://www.uspto.gov/trademarks/basics/what-trademark" target="_blank" rel="noopener noreferrer">US Patent and Trademark Office</a>:</p>
            <blockquote cite="https://www.uspto.gov/trademarks/basics/what-trademark">
                <p>"A trademark can be any word, phrase, symbol, design, or a combination of these things that identifies your goods or services."</p>
                <p><cite>US Patent and Trademark Office</cite>, <a href="https://www.uspto.gov/trademarks/basics/what-trademark" target="_blank" rel="noopener noreferrer">What is a trademark?</a></p>
            </blockquote>
            <p>None of this is legal advice. For a logo you plan to register, a trademark search before you print is worth more than any extra concept.</p>

            <h2 id="checklist">A checklist before you order a logo package in 2027</h2>
            <ul>
                <li>How many concepts, and how is each one made: a new idea, or a variation of one?</li>
                <li>How many revision rounds, and what counts as one round? If unlimited, on which package?</li>
                <li>Which files arrive: a vector file (SVG, EPS or PDF), a transparent PNG, and colour and black versions?</li>
                <li>Is there a signed transfer of copyright in the final logo, or only a line on the sales page?</li>
                <li>If money back is offered, what are the conditions, in writing?</li>
            </ul>
            <p>For a comparison with automated tools, see our test of <Link to="/blogs/logo-maker-vs-designer">six logo makers against a designer</Link>.</p>

            <h2 id="our-packages">What our logo packages include</h2>
            <p>Our own tiers are on the <Link to="/services/logo-design">logo design service page</Link>, in US dollars. ESSENTIAL ($49) includes one concept direction and two revision rounds. IDENTITY ($99) includes two concept directions and three revision rounds. CUSTOM (from $159) sets both to your brief. ESSENTIAL lists editable vector files (AI, EPS, SVG and PDF), and a wider identity is on our <Link to="/services/brand-identity-design">brand identity design</Link> page.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-concepts">How many logo concepts should I get?</h3>
            <p>Two to four logo concepts is usual, and the median stated in US packages in our November 2026 sample was 4. More concepts often means quicker variations, so ask how each one is made. Two well researched ideas can beat ten quick ones.</p>
            <h3 id="q-revisions">How many revisions are normal for a logo?</h3>
            <p>Two to four rounds of revisions is normal. Packages in our 2026 sample that state a number put the median at 4 rounds. A round is one set of your changes returned once, so ask the designer what counts as one before you start.</p>
            <h3 id="q-unlimited">Are unlimited logo revisions worth it?</h3>
            <p>Unlimited revisions are worth less than they sound, because they usually cover small changes to one chosen idea. In our 2026 sample they appear far more on cheap packages: 74.3% of sites starting under $100 against 17.4% starting at $700 or more.</p>
            <h3 id="q-included">What should a logo package include?</h3>
            <p>A logo package should include the agreed concepts and revision rounds, a vector file (SVG, EPS or PDF) and PNG files, colour and black versions, and a written transfer of copyright in the final logo. Ask for all of it in writing before you pay.</p>
            <h3 id="q-moneyback">Is a logo money-back guarantee real?</h3>
            <p>A logo money-back guarantee should be real: under the FTC's guides, the words should be used only if the seller refunds the full price on request. Read the conditions in writing before you pay.</p>

            <h2 id="the-data">The data</h2>
            <p>The figures by price band, for packages and for sites, are in <a href="/assets/data/logo-package-contents-by-price-2026.csv">logo-package-contents-by-price-2026.csv</a>. The site-level rows behind our price study are in the logo prices data file linked from <Link to="/blogs/logo-design-cost">how much a logo costs</Link>. No site is named.</p>
        </>
    );
}
`;export{e as default};