var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>A logo from a US designer who publishes a price starts at about $130. Half of them start somewhere between $55 and $500. We read US logo design websites on 28 November 2026. 319 of them listed a clear price for a logo package. The cheapest package on each site had a median of $129. A quarter of the sites started at $55 or less, and a quarter at $497 or more. 32 started at $1,000 or more. Most designers publish no price at all, though. Only 40% of the 9,391 US logo design pages we read showed any dollar amount. So these figures describe the designers who put a price on their website.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>We read 319 US logo design websites with a published package price. The cheapest package had a median of $129, and half started between $55 and $497.</li>
                    <li>133 sites (42%) started under $100 and 32 (10%) at $1,000 or more. The top package on each site had a median of $415.</li>
                    <li>Only 40% of the 9,391 US logo design pages we read showed a price in dollars. Most designers quote after a call or a brief.</li>
                    <li>The packages most often list two concepts and three rounds of revisions. 60% of sites mention unlimited revisions on their priced pages, and 76% name vector files.</li>
                    <li>54 sites used the same package wording and started lower, at $91.50, but promised more: unlimited revisions on 53 and a money-back offer on 51.</li>
                    <li>In the US a logo you order from a freelancer or a studio is not a work made for hire. The copyright becomes yours only when the designer signs a written transfer.</li>
                </ul>
            </Callout>

            <p>Still working out what you need? Read our guide to <Link to="/blogs/logo-vs-brand-identity">the difference between a logo and a brand identity</Link> first. A logo is part of an identity. A package priced as a logo is often more, or less, than either.</p>

            <h2 id="how-we-found-the-prices">Our methodology</h2>
            <p><a href="https://commoncrawl.org/" target="_blank" rel="noopener noreferrer">Common Crawl</a> is the open archive of the web, and it lists every page it visits. We used its twelve crawls between December 2025 and November 2026. From them we took the English pages whose address is about logo design or logo prices. That came to 55,913 pages on 38,921 websites. On 28 November 2026 we read each page as it is today with <Link to="/open-source/shoutingtoad">ShoutingToad</Link>, our own open-source crawler. We then read the 2,357 pricing, package and plan pages that 1,485 of the US sites link to.</p>
            <p>We counted a page as American when it showed a US address with a state and ZIP code. A US phone number also counted. It also had to name no other currency. We kept a dollar amount only when the words around it were about the site's own logo offer. That includes a package, a starting price, concepts or an order button. We dropped prices for websites, printing and add-ons. We also dropped crossed-out old prices and ranges quoted from someone else's article. Shops that sell printed logos on pins, shirts and signs were left out too. In practice we tested the filter by hand. We read four random samples of 100 kept prices. We found that about 96 in 100 were the site's own package price. That left 319 websites and 740 different prices, counting a price once per site when it appeared on more than one of its pages.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read only public pages, each listed page once, and fetched no images or scripts from them. ShoutingToad ran with its default settings, so it obeyed each site's robots.txt and named itself in its user agent. Sites are numbered, not named, in our data.</p>
            <h3 id="limitations">Limitations of this data</h3>
            <p>Two caveats matter. These are asking prices that designers chose to publish in 2026. The many designers who quote after a call are not in our sample. Despite the hand check, some of the higher prices are for brand packages that include a logo. The pages called them logo packages, although they offer more than a logo. So read the top of the range as logo and brand packages.</p>
            <p>Each figure comes from our sample of 319 sites. Its 95% confidence interval is in brackets, worked out from the rows in our CSV from the ordered prices for medians and with the Wilson score method for shares. The cheapest package has a median of $129 ($117 to $169.99), and the dearest a median of $415 ($349 to $500). Among the 265 independent sites, the cheapest package has a median of $180 ($129 to $199). Unlimited revisions appear on 60% of sites (54% to 65%), vector files on 76% (71% to 81%), an ownership claim on 62% (57% to 68%) and a money-back offer on 44% (39% to 49%).</p>

            <h2 id="how-much">How much does a logo cost in the US?</h2>
            <p>A logo costs $129 at the middle US website that publishes its prices, counting each site's cheapest package. That is the price a small business sees first. The spread is wide: the lowest tenth started at $35 or less and the highest tenth at $1,000 or more.</p>
            <Chart
                type="bar"
                title="Cheapest logo package on each of 319 US websites, by price"
                data={[
                    ['Under $100', 133],
                    ['$100 to under $250', 73],
                    ['$250 to under $500', 40],
                    ['$500 to under $1,000', 41],
                    ['$1,000 to under $2,500', 18],
                    ['$2,500 to under $5,000', 8],
                    ['$5,000 or more', 6],
                ]}
                source="N&D Co. study of US logo design websites, read 28 November 2026"
                note="Number of websites. Each website is counted once, at its cheapest package."
            />
            <p>Most sites offer more than one package. So we also took the most expensive one on each of the 319 sites. Its median in 2026 was $415. The table below is the same data in quarters.</p>
            <div className="blog-table" role="region" aria-label="Logo package prices on 319 US websites" tabIndex={0}>
                <table>
                    <caption>Published logo package prices on 319 US websites, 28 November 2026, US dollars.</caption>
                    <thead>
                        <tr><th scope="col">Websites ranked by price</th><th scope="col">Cheapest package</th><th scope="col">Most expensive package</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Lower quarter (25th percentile)</th><td>$55</td><td>$149</td></tr>
                        <tr><th scope="row">Middle website (median)</th><td>$129</td><td>$415</td></tr>
                        <tr><th scope="row">Upper quarter (75th percentile)</th><td>$497</td><td>$899</td></tr>
                    </tbody>
                </table>
            </div>
            <p>The median is not a typical quote. It is the middle of the published market. It shows that a $60 package and a $600 package are both normal. The trade-off is in what each one contains, so compare what each package includes before you compare the prices.</p>
            <p>We set aside 54 sites that share one set of package wording (more on those below). The other 265 sites, known here as independent sites, started a little higher. Compared to the whole set, their median cheapest package was $180, with half of them between $59 and $500.</p>

            <h2 id="no-price">Why most designers do not publish a price</h2>
            <p>A published price is rare among US logo designers. Of the 9,391 US logo design pages we read in late November 2026, 40% showed any dollar amount. Many of those amounts were for something else, such as a website or printing. So 6 in 10 pages had no price at all.</p>
            <p>A missing price is not a warning sign. A logo, for example, can be a one-day job or the result of weeks of research. Many designers only quote once they know which it is. If a designer you like publishes no price, send a short brief. Say what the business does, where the logo will be used, how many versions you need and your budget. A good brief is the quickest way to get a quote you can compare with the published ones.</p>

            <h2 id="whats-included">What a logo package includes</h2>
            <p>A logo package is a bundle of design work and files sold at one price. The price means little until you know what it includes. So we also read the text of every page whose price we kept. We counted a website when any of its priced pages mentioned the item, usually in a package's feature list. We checked eight random matches per item by hand, 48 in all. 47 were package features, and one was a sentence about revision policy.</p>
            <div className="blog-table" role="region" aria-label="What US logo packages say they include" tabIndex={0}>
                <table>
                    <caption>What 319 US logo design websites with a published price say their packages include, 28 November 2026.</caption>
                    <thead>
                        <tr><th scope="col">The priced pages mention</th><th scope="col">All 319 sites</th><th scope="col">265 independent sites</th><th scope="col">54 sites with shared wording</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">A number of concepts</th><td>226 (71%)</td><td>172 (65%)</td><td>54 (100%)</td></tr>
                        <tr><th scope="row">A number of revision rounds, or unlimited</th><td>249 (78%)</td><td>195 (74%)</td><td>54 (100%)</td></tr>
                        <tr><th scope="row">Unlimited revisions</th><td>190 (60%)</td><td>137 (52%)</td><td>53 (98%)</td></tr>
                        <tr><th scope="row">Vector files (AI, EPS or SVG)</th><td>243 (76%)</td><td>189 (71%)</td><td>54 (100%)</td></tr>
                        <tr><th scope="row">A claim that you will own the logo</th><td>199 (62%)</td><td>148 (56%)</td><td>51 (94%)</td></tr>
                        <tr><th scope="row">A money-back guarantee</th><td>140 (44%)</td><td>89 (34%)</td><td>51 (94%)</td></tr>
                    </tbody>
                </table>
            </div>
            <h3 id="concepts-and-revisions">Concepts and revisions</h3>
            <p>A concept is a first design idea, and a revision round is a set of changes you ask for. 222 sites gave a number of concepts. On each we took the smallest, which is usually what the cheapest package offers. Two concepts was the most common answer (70 sites), then three (54), one (51) and four (29). For revisions, 204 sites gave a number. Three rounds was the most common (63 sites), then two (57) and four (53).</p>
            <p>Unlimited revisions appear on 60% of the sites in our sample. Read that with care, however. A designer who promises unlimited changes for a fixed $50 has to keep each round small. As a result, the promise tends to mean small fixes to one idea. It rarely means new directions, which is its drawback. Two or three concepts and a set number of rounds, written into the quote, are easier to hold someone to.</p>
            <h3 id="files">Files</h3>
            <p>Vector files are the formats a printer or sign maker needs to scale a logo to any size without blur. Three quarters of the sites name them. If a quote mentions only PNG or JPG, ask for the vector files before you agree. Our guide to <Link to="/blogs/logo-file-types">logo file types</Link> lists which file goes where.</p>

            <h2 id="shared-wording">Independent designers vs sites with shared wording</h2>
            <p>Shared wording is the main difference we found between two groups of sites. As we checked the prices, we noticed something. 54 of the 319 sites described their packages in the same sentences, almost line for line. They had the same notes about which kind of business each package suits. They also had phrases such as "dedicated designer" and the same list of promises. Every one of them showed a US address or phone number.</p>
            <p>As a group they started lower, at a median of $91.50, with half between $49 and $124. They also promised more. Our data shows unlimited revisions on 53 of the 54. A claim that you will own the logo appeared on 51, and a money-back offer on 51. Among the 265 independent sites in our sample the shares were 52%, 56% and 34%.</p>
            <p>A website cannot tell us who does the work or where, and shared wording does not make a seller dishonest. In particular, the page tells you nothing about the person who will draw your logo. Before you pay, ask who will design it. Ask to see work they made for a business like yours. Then get the refund terms and the ownership transfer in writing, rather than relying on a badge.</p>

            <h2 id="who-owns-it">Who owns the logo you pay for?</h2>
            <p>Many packages promise "100% ownership rights". In the US, a promise on a sales page does not move the copyright to you. According to the Copyright Act, a transfer of copyright <a href="https://copyright.gov/title17/92chap2.html" target="_blank" rel="noopener noreferrer">"is not valid unless" it is in writing and signed</a> by the owner of the rights (17 U.S.C. 204(a)). The full rule reads:</p>
            <blockquote cite="https://copyright.gov/title17/92chap2.html">
                <p>"A transfer of copyright ownership ... is not valid unless an instrument of conveyance ... is in writing and signed by the owner of the rights conveyed."</p>
                <p><cite>17 U.S.C. 204(a)</cite>, <a href="https://copyright.gov/title17/92chap2.html" target="_blank" rel="noopener noreferrer">Copyright Law of the United States, chapter 2</a>.</p>
            </blockquote>
            <p>The words "work made for hire" in a contract do not settle it either. A work made for hire is a legal category with a narrow list. When a freelancer or studio makes something you ordered, it counts only if it falls into one of nine categories. Examples are a translation, a compilation and an atlas. Both sides must also sign an agreement saying so. According to the US Copyright Office's <a href="https://www.copyright.gov/circs/circ30.pdf" target="_blank" rel="noopener noreferrer">Circular 30 on works made for hire</a> (revised August 2024), a logo is not one of the nine. What you want is a signed assignment of the copyright in the final logo, delivered with the files.</p>
            <p>Copyright may not cover much of a simple logo anyway. According to its <a href="https://www.copyright.gov/circs/circ33.pdf" target="_blank" rel="noopener noreferrer">Circular 33 on works not protected by copyright</a> (revised March 2021), the Copyright Office does not register names, short phrases, typefaces and lettering. Familiar symbols and simple combinations of them are left out too. The official documentation is plain about why:</p>
            <blockquote cite="https://www.copyright.gov/circs/circ33.pdf">
                <p>"Words and short phrases, such as names, titles, and slogans, are uncopyrightable because they contain an insufficient amount of authorship."</p>
                <p><cite>U.S. Copyright Office</cite>, <a href="https://www.copyright.gov/circs/circ33.pdf" target="_blank" rel="noopener noreferrer">Circular 33, Works Not Protected by Copyright</a>.</p>
            </blockquote>
            <p>For a business name and a simple mark, the protection that counts is a trademark, which the <a href="https://www.uspto.gov/trademarks" target="_blank" rel="noopener noreferrer">US Patent and Trademark Office</a> registers. Ask whether the designer checks for similar marks, or check yourself before you print anything. Our guide to <Link to="/blogs/outsourcing-nda-ip-ownership">ownership when you outsource work</Link> goes through the US, UK and Indian rules with links to the law. None of this is legal advice, and a trademark lawyer is worth an hour before a launch.</p>

            <h2 id="compare-quotes">How to compare logo quotes</h2>
            <p>Five questions turn any two quotes into a fair comparison.</p>
            <ol>
                <li>How many concepts, and how many rounds of revisions on the one you choose? Get numbers, not "unlimited".</li>
                <li>Which versions of the logo do you get? A horizontal and a stacked version, an icon for small squares, a one-colour version and one for dark backgrounds.</li>
                <li>Which files? At least SVG or EPS (vector), PDF, and PNG with a transparent background.</li>
                <li>Will the designer sign a written assignment of copyright once you have paid in full?</li>
                <li>Who will design it, and can you see logos they made for businesses like yours?</li>
            </ol>
            <p>Two quotes that answer all five the same way can therefore be compared on price. If one is half the price of the other, the answers usually show why. If you run a restaurant, our study of <Link to="/blogs/food-restaurant-logo-ideas">restaurant names and logos</Link> shows what 50 chains chose.</p>

            <h2 id="our-prices">What we charge for a logo</h2>
            <p>N&amp;D Co. is a brand and growth agency based in Kolkata, India. We set our prices for clients outside India in US dollars for those markets. Our <Link to="/services/logo-design">logo design</Link> starts at $49 for the Essential package. It includes one concept direction, two revision rounds, a primary logo and one alternate version. You get colour and black and white versions and editable vector files (AI, EPS, SVG and PDF). PNG exports come too, in 3 to 5 days. The Identity package, $99, includes a second direction and a third round. It also adds horizontal, stacked and icon versions, a colour palette, a basic usage guide and a social media profile kit. Custom work is the tier for sub-brands, stationery and a full rebrand, from $159. Every quote is set in writing before work starts. Our terms say ownership of the final deliverables named in your quote passes to you on full payment. If you need more than a logo, our <Link to="/services/brand-identity-design">brand identity design</Link> covers colours, type and the rules that keep them consistent.</p>

            <h2 id="questions">Frequently asked questions</h2>
            <h3 id="q-cost">How much does a logo cost for a small business in the US?</h3>
            <p>A logo from a US designer who publishes prices costs $129 at the median, counting each site's cheapest package. In 2026 we checked 319 websites. Half started between $55 and $497, and 32 started at $1,000 or more. Some of the highest prices are for brand packages that include a logo.</p>
            <h3 id="q-included">What is included in a logo package?</h3>
            <p>A logo package is a set of design work and files sold at one price. In our 2026 sample, 71% of the 319 sites named a number of concepts. 78% named a number of revision rounds, and 76% named vector files. Two concepts and three rounds of revisions were the most common smallest offers.</p>
            <h3 id="q-owner">Who owns a logo after you pay a designer?</h3>
            <p>In the US, the designer owns the copyright until they sign a written transfer to you, because 17 U.S.C. 204(a) requires a signed writing. A logo from a freelancer is not a work made for hire. In our sample, 62% of sites claimed you would own the logo, but a sales page is not a signed transfer.</p>
            <h3 id="q-no-price">Why do most logo designers not publish prices?</h3>
            <p>A logo can take a day or several weeks, so many designers quote only after they see a brief. In our November 2026 crawl, only 40% of 9,391 US logo design pages showed any dollar amount. A short brief with your budget is the quickest way to get a quote you can compare.</p>
            <h3 id="q-logo-maker">Logo maker vs designer: which costs less?</h3>
            <p>A logo maker is usually cheaper at the start than the $129 median for a designer. The main difference is ownership and files. Some logo makers sell a licence that other buyers can also purchase.</p>

            <h2 id="the-data">The data</h2>
            <p>The rows for all 319 websites are in <a href="/assets/data/logo-prices-us-2026.csv" download>a CSV file (logo-prices-us-2026.csv)</a>. Each row shows whether the site shares the template wording, its cheapest and most expensive package and every price we kept. It also shows whether its priced pages mention concepts, revisions, unlimited revisions, vector files, ownership and a money-back offer. The fewest concepts and revisions it names are there too. Websites are numbered, not named. If you use the figures, please link to this page as the source.</p>
        </>
    );
}
`;export{e as default};