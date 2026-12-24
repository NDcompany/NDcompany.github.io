var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>Website copywriting cost has a median of $150 a page. That is the middle price at 101 websites that list what they charge to write one page, and half of them ask between $75 and $250. A package of five pages has a median of $499. We read the prices of 125 agencies and writers in December 2026, all in US dollars. The figures are in <a href="/assets/data/website-copywriting-prices-2026.csv" download>our open data file</a>.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>One page of website copy has a median price of $150. The cheapest seller asks $10 and the dearest $1,150.</li>
                    <li>A listed package of five pages has a median price of $499, less than five single pages at $150.</li>
                    <li>61 of 101 sellers charge less for a page than US freelancers' own rates suggest for 500 words, which is $160 or more.</li>
                    <li>Seven websites sell the same three packages at the same prices: $129, $499 and $849.</li>
                </ul>
            </Callout>

            <h2 id="cost">How much does website copywriting cost per page?</h2>
            <p>The table shows the lowest price each website lists for a normal page, such as a service or about page. The median is the middle price, and "middle half" leaves out the cheapest and dearest quarter of <a href="/assets/data/website-copywriting-prices-2026.csv" download>our December 2026 sample</a>.</p>
            <div className="blog-table" role="region" aria-label="Listed prices for website copy" tabIndex={0}>
                <table>
                    <caption>Listed website copy prices in US dollars, December 2026</caption>
                    <thead>
                        <tr><th scope="col">What you buy</th><th scope="col">Median price</th><th scope="col">Middle half</th><th scope="col">Websites</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">One page</th><td>$150</td><td>$75 to $250</td><td>101</td></tr>
                        <tr><th scope="row">Package of five pages</th><td>$499</td><td>$342.25 to $786.75</td><td>34</td></tr>
                    </tbody>
                </table>
            </div>
            <p>The range is wide. 14 websites charge less than $50 a page and 13 charge $500 or more (<a href="/assets/data/website-copywriting-prices-2026.csv" download>data file</a>).</p>
            <Chart
                type="bar"
                unit=" websites"
                title="Websites by price for one page"
                data={[
                    ['Under $50', 14],
                    ['$50 to $99', 22],
                    ['$100 to $199', 32],
                    ['$200 to $499', 20],
                    ['$500 or more', 13],
                ]}
                source="N&D Co. reading of 101 websites with a listed page price, December 2026"
                sourceUrl="/assets/data/website-copywriting-prices-2026.csv"
            />

            <h2 id="five-pages">How much does copy for a five-page website cost?</h2>
            <p>Most small business websites need a home page, an about page, a contact page and a few service pages. Among the 34 websites that sell a five-page package, half charge between $342.25 and $786.75. Eight charge less than $300 and eight charge $1,000 or more (<a href="/assets/data/website-copywriting-prices-2026.csv" download>data file</a>).</p>
            <p>Buying the pages one by one at the median price would come to $750. So ask for a package price, but check that every page gets the same research and the same number of revisions. If you are pricing the whole site, our count of <Link to="/blogs/small-business-website-cost">what a small business website costs</Link> covers design and building.</p>

            <h2 id="freelancer">Listed page prices vs freelance rates</h2>
            <p>Most listed prices are below what professional writers say they charge. According to the <a href="https://www.the-efa.org/rates/" target="_blank" rel="noopener noreferrer">Editorial Freelancers Association's 2026 rate chart</a>, its members get 32 to 87.5 cents a word for business and marketing writing done as work for hire. By our arithmetic, a 500-word page at those rates costs $160 to $437.50.</p>
            <p>61 of the 101 websites ask less than $160 for a page (<a href="/assets/data/website-copywriting-prices-2026.csv" download>data file</a>). A low price can be honest. The writer may live in a cheaper country, or the page may be short and written from your notes. It can also mean a draft from an AI tool with a quick read-through. The price won't tell you which, so ask. We work from India ourselves, and our guide to <Link to="/blogs/outsource-content-writing-india">outsourcing content writing to India</Link> shows how to test a writer first.</p>

            <h2 id="words">How many words do you get for the price?</h2>
            <p>Often you can't tell. Only 26 of the 101 websites with a page price say how long the page is, and those lengths run from 225 to 1,000 words (<a href="/assets/data/website-copywriting-prices-2026.csv" download>data file</a>). A $70 page of 250 words and a $100 page of 1,000 words are very different offers.</p>
            <p>More words aren't better by themselves. According to <a href="https://www.nngroup.com/articles/how-little-do-users-read/" target="_blank" rel="noopener noreferrer">Nielsen Norman Group</a>, which studied page views in 2008, on an average web page:</p>
            <blockquote cite="https://www.nngroup.com/articles/how-little-do-users-read/">
                <p>"users have time to read at most 28% of the words"</p>
                <p><cite>Jakob Nielsen</cite>, <a href="https://www.nngroup.com/articles/how-little-do-users-read/" target="_blank" rel="noopener noreferrer">How Little Do Users Read?</a></p>
            </blockquote>
            <p>Google doesn't pay for length either. According to its <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener noreferrer">SEO starter guide</a>, the length of a page alone doesn't matter for ranking. Pay for the questions a page answers, and use the word count only to compare quotes.</p>

            <h2 id="copied">Why do some copywriting packages look the same?</h2>
            <p>Because the page that sells them was copied. Thirteen websites in our sample describe their packages in the same words, and nine of them share the same 30-day refund line too. Seven have the same prices as well: $129 for one page, $499 for five and $849 for ten. Three show these as 50% off a higher price.</p>
            <p>A shared template isn't proof of bad writing. It is an odd start for a company that sells original words, though. Copy a sentence from the sales page, put it in quotation marks and search for it. If it turns up on other companies' sites, ask who will write yours.</p>

            <h2 id="ask">What to ask before you hire a website copywriter</h2>
            <ol>
                <li>How many words is a page, and how many rounds of changes are included?</li>
                <li>Will the writer talk to me or to a customer before writing?</li>
                <li>Do you use AI for the draft, and who checks the facts?</li>
                <li>Are the page title, meta description and headings included?</li>
                <li>Can I see two live pages by the person who will write mine?</li>
                <li>Do I own the text once I have paid, and does the contract say so?</li>
            </ol>
            <p>Don't skip the last one. According to <a href="https://www.law.cornell.edu/uscode/text/17/204" target="_blank" rel="noopener noreferrer">section 204 of the US Copyright Act</a>, a transfer of copyright ownership generally has to be:</p>
            <blockquote cite="https://www.law.cornell.edu/uscode/text/17/204">
                <p>"in writing and signed by the owner of the rights conveyed"</p>
                <p><cite>17 U.S. Code § 204</cite>, <a href="https://www.law.cornell.edu/uscode/text/17/204" target="_blank" rel="noopener noreferrer">Execution of transfers of copyright ownership</a></p>
            </blockquote>
            <p>That is US law, and other countries have their own rules. Wherever you are, ask for a clear sentence about ownership in the contract.</p>

            <h2 id="our-methodology">Our methodology</h2>
            <p>On 23 and 24 December 2026 our crawler, ShoutingToad, read 125,170 pages of agency, service and price sites, and then 22,158 more pages about copywriting and content writing. We found the addresses through the public Common Crawl index and our own earlier lists of agencies.</p>
            <p>A script picked out the pages with a dollar price near a page count. We read those passages and kept a website only if it states its own price for writing website pages in US dollars. That left 125: 101 with a price for one page and 34 with a five-page package, some with both. Where a price is a range or "from", we took the lowest figure. Where a sale price is shown, we took that.</p>
            <p>We left out guides that quote market rates, freelance marketplaces, essay writing services, prices per word, landing and sales pages sold separately, and packages that include design. A script then compared every price with the page text.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read public pages only. The crawler names itself, obeys robots.txt and fills in no forms. No company is named here or in the data file. We sell <Link to="/services/content-creation">website copy and content writing</Link>, so we have an interest in the subject. Our own prices are not in the sample.</p>
            <h3 id="limitations">Limitations of this data</h3>
            <ul>
                <li>Many good copywriters quote on request and list no price. They are missing here, and they may charge more.</li>
                <li>A price in US dollars doesn't mean a US company. Some of these websites are run from other countries.</li>
                <li>"From" prices are the lowest you could pay, so a real quote can be higher.</li>
                <li>18 of the 101 page prices come from websites that share a template with others. Without them the median is still $150.</li>
                <li>The 95% confidence interval for one page is $129 to $150, and for the five-page package it is $449 to $574.50.</li>
                <li>We read the offers, not the copy, so we can't say which sellers write well.</li>
            </ul>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-small">How much should a small business pay for website copy?</h3>
            <p>For five pages, expect about $350 to $800. That is the middle half of the listed packages in <a href="/assets/data/website-copywriting-prices-2026.csv" download>our December 2026 data</a>. Expect more if the writer interviews your customers or your trade needs an expert check.</p>
            <h3 id="q-self">Can I write my own website copy?</h3>
            <p>Yes, and you know the business better than any writer. A cheap middle way is to write rough answers to the questions customers ask you, then pay someone to edit and arrange them.</p>
            <h3 id="q-ai">Is AI website copy good enough?</h3>
            <p>It can give you a first draft. It doesn't know your prices, the area you serve or why a customer picked you, so it fills those gaps with general phrases. Add the facts yourself and check every claim before it goes live.</p>
            <h3 id="q-blog">Is website copy priced like blog posts?</h3>
            <p>No. Blog posts are mostly sold in monthly plans, and we counted those in <Link to="/blogs/content-marketing-agency-cost">what content marketing agencies charge</Link>. Website copy is usually a one-time job.</p>
        </>
    );
}
`;export{e as default};