var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>To outsource content writing to India, you need answers that most agency websites do not give: the price per post, the English they write in, how they use AI and who owns the words once you have paid. On 27 November 2026 we read the websites of 27 agencies on Semrush's directory for content marketing in India. 21 sell content writing. Only 4 of those 21 publish any price, 2 say which English they write, 3 say anything about who owns the content, and none offers a sample piece.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>4 of the 21 agencies that sell writing publish a price: $0.02 to $0.06 a word at one, monthly packages from $150 at another, "from $299" a month at a third, and $4,500 to $24,000+ a month at an enterprise firm. None prices a single blog post.</li>
                    <li>8 say something about AI, and they disagree: "100% human written" at one end, AI drafts delivered "with or without humanization" at the other. Ask which you are buying.</li>
                    <li>2 say they write in native or British English. The other 19 leave it to you to ask.</li>
                    <li>3 mention ownership. Two say the client owns the content, and one keeps it and gives the client a licence. 18 say nothing, so put the transfer in writing.</li>
                    <li>None offers a free sample or trial piece, and one says outright that it does not. Ask for published work you can check.</li>
                </ul>
            </Callout>

            <p>This is the writing version of a question we have already looked at for code. If you are weighing India for a website or software as well, start with our guide to <Link to="/blogs/outsource-web-development-india">outsourcing web development to India</Link>.</p>

            <h2 id="how-we-did-it">Our methodology</h2>
            <p>Our study is a reading of 27 agency websites. We used <a href="https://agencies.semrush.com/list/content-marketing/india/" target="_blank" rel="noopener noreferrer">Semrush's Agency Partners list for content marketing in India</a> as it showed on 27 November 2026. It has one page of 26 profiles. We left out one profile that belongs to a single consultant, not an agency, which leaves 25. Semrush's <a href="https://agencies.semrush.com/list/content-production/india/" target="_blank" rel="noopener noreferrer">content production list for India</a> has 17 profiles, and 15 of them were already on the first list, so it added 2. That makes 27 agencies. Two of them show an address outside India on Semrush, but describe themselves as Indian or give an Indian address on their own sites, so we kept them.</p>
            <p>For each agency we read its own website only: the content writing, copywriting and blog pages, pricing, FAQs, about pages and terms. We copied each claim word for word with the page it came from, and checked every quote in this post against the live page on the same day. Of the 27, 21 sell content writing, though at two of them it is a single line on a broader marketing page. The other 6 sell branding, software or marketing strategy without writing. The figures below are out of those 21.</p>

            <h3 id="ethics">Ethics</h3>
            <p>We read only public pages that each agency publishes for buyers, by hand, one site at a time. We sent no enquiries, filled in no forms and asked for no quotes under a false name. We do not name any agency in this post, and the rows in our data file are numbered, not named.</p>

            <h3 id="limitations">Limitations of this data</h3>
            <p>The study records what agencies say about themselves. It does not measure how well they write, and an agency that says nothing about ownership may still hand it over without trouble. It covers one directory, not every agency in India, and the agencies Semrush lists may not be typical of the rest. In addition, 21 agencies is a small group, so each count carries a wide margin.</p>
            <p>The 95% confidence intervals, worked out with the Wilson score method from the counts in our CSV, show how wide. 19.0% of the 21 publish a price (7.7% to 40.0%). 38.1% say how they use AI (20.8% to 59.1%), 14.3% say who owns the content (5.0% to 34.6%) and 9.5% name their English (2.7% to 28.9%). None offers a sample, which is still consistent with up to 15.5% of agencies like these doing so. 90.5% include SEO work (71.1% to 97.3%).</p>

            <h2 id="what-they-publish">What do Indian content agencies publish about themselves?</h2>
            <p>Mostly the SEO extras. 19 of the 21 say their writing comes with keyword research, meta titles or internal links. The things a buyer abroad needs to compare two agencies are far rarer: 4 publish a price, 4 a delivery time, 3 say who owns the work and 2 name their English.</p>
            <Chart
                type="bar"
                title="What 21 Indian agencies that sell content writing say on their own websites, number of agencies"
                data={[
                    ['SEO work included', 19],
                    ['AI use stated', 8],
                    ['Revisions mentioned', 7],
                    ['Sources or review', 6],
                    ['Plagiarism check', 5],
                    ['Price published', 4],
                    ['Delivery time stated', 4],
                    ['Ownership stated', 3],
                    ['English variant stated', 2],
                    ['Sample or trial', 0],
                ]}
                source="N&D Co. survey of 27 agency websites, 27 November 2026"
                note="21 agencies that sell content writing, from Semrush's content marketing and content production lists for India. Each is described by its own website. 'Sources or review' means sources or expert review mentioned; 'AI use stated' includes saying AI is not used."
            />
            <p>Read the bottom of the chart first. A price, a delivery time, the English variant, ownership and a sample are what you need to compare two offers, and each is published by 4 agencies or fewer. You will get them only by asking, so the second half of this post is a list of what to ask.</p>

            <h2 id="price">How much does content writing from India cost?</h2>
            <p>The published prices are too few to give a typical rate, since only 4 of 21 agencies publish one. Here is all of them, as they appeared on 27 November 2026:</p>
            <div className="blog-table" role="region" aria-label="Published content writing prices" tabIndex={0}>
                <table>
                    <caption>Every content writing price published by the 21 agencies in our sample, as shown on 27 November 2026</caption>
                    <thead>
                        <tr><th scope="col">Agency</th><th scope="col">Price as published</th><th scope="col">What it covers</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">A</th><td>$0.02 to $0.06 a word</td><td>Priced by word count, not by package</td></tr>
                        <tr><th scope="row">B</th><td>$150, $320 and $450 a month</td><td>4, 8 or 16 blog posts of 500 words a month, the same number of 700-word articles, plus guest posts, press releases and short keyword descriptions</td></tr>
                        <tr><th scope="row">C</th><td>From $299 a month</td><td>A custom package; no volumes given</td></tr>
                        <tr><th scope="row">D</th><td>$4,500 to $8,000, $9,500 to $16,000 and $17,500 to $24,000+ a month</td><td>Enterprise B2B content, from 6 to 8 long pieces a month up to 25+</td></tr>
                    </tbody>
                </table>
            </div>
            <p>At a word rate of $0.02 to $0.06, a 1,500-word blog post would cost $30 to $90 before any extras. That is our arithmetic, not a quote from the agency. The monthly packages are harder to compare, because they bundle different lengths and extras: agency B's plans count 500-word blog posts and 700-word articles together with guest posts and press releases. For example, its $150 plan and agency C's $299 start may buy very different amounts of writing.</p>
            <p>When you ask for quotes, ask each agency for the same thing: the price of one post of a stated length, with the research, the editing and the number of revisions spelled out. Then you are comparing like with like. If you are budgeting for a website, SEO or ads as well, our study of <Link to="/blogs/agency-prices-india">what Indian agencies charge</Link> has the published prices from 108 agency websites in eight cities.</p>

            <h2 id="ai">Do Indian content agencies use AI?</h2>
            <p>Some do, some say they do not, and most do not say. 8 of the 21 in our sample address it, and their positions run the full range. One says its content is "100% human written" and uses AI only as a reference. Another says it does not use AI to write at all. Another sells two products side by side, an AI-assisted draft edited by a writer and a fully human one. One says AI drafts are used for speed, but you will never receive "raw, unreviewed AI output". And one says AI-generated content "can be delivered with or without humanization".</p>

            <h3 id="ai-vs-human">AI-assisted vs human-written content</h3>
            <p>Google does not object to AI as such. According to <a href="https://developers.google.com/search/blog/2023/02/google-search-and-ai-content" target="_blank" rel="noopener noreferrer">Google Search Central's 2023 guidance on AI-generated content</a>, using AI mainly to manipulate rankings breaks its spam policies, but the method of writing is not what it ranks. In its own words:</p>
            <blockquote cite="https://developers.google.com/search/blog/2023/02/google-search-and-ai-content">
                <p>Our focus on the quality of content, rather than how content is produced, is a useful guide that has helped us deliver reliable, high quality results to users for years.</p>
                <cite>Google Search Central Blog, Google Search's guidance about AI-generated content</cite>
            </blockquote>
            <p>So ask who checks the facts, who adds what only your business knows, and whether you are told which process you are paying for. Agree your rule in writing, whatever it is. If your pages also need to be quoted by AI assistants, our guide to <Link to="/blogs/optimize-content-for-llms">writing content AI search can cite</Link> covers what helps.</p>

            <h2 id="english">Will they write US or UK English?</h2>
            <p>Only 2 of the 21 say. One promises native English-speaking writers, and one has a desk for British English and another for Canadian English. The rest are silent, which does not mean they cannot do it, only that you have to ask.</p>
            <p>The difference is more than color or colour. Dates, units, currency, legal terms and even common words differ between US, UK and Australian readers. Name your market in the brief, ask for a style sheet that records the choice, and check the first piece for the small things: date formats, spelling of the same word across pages and whether prices carry the right symbol. Our <Link to="/locations/uk">page for UK clients</Link> shows how we handle British English for buyers there.</p>

            <h2 id="ownership">Who owns the content after you pay?</h2>
            <p>18 of the 21 agencies do not say. Of the 3 that do, two say the client owns the content (one of them only once every fee is paid), and the third says in its terms that its content stays its own intellectual property "unless otherwise agreed", with a limited licence for the client. One of the two that promise ownership says so on its blog writing page, but its terms of use speak only of web design and code. Read the terms, not only the sales page.</p>
            <p>Indian law makes this matter. According to the <a href="https://www.wipo.int/wipolex/en/legislation/details/22949" target="_blank" rel="noopener noreferrer">Copyright Act, 1957</a>, the agency is normally the first owner of what its employed writers produce (section 17), and a transfer to you has to be in writing (section 19). The Act then fills in what a short contract leaves out:</p>
            <blockquote cite="https://www.wipo.int/wipolex/en/legislation/details/22949">
                <p>If the period of assignment is not stated, it shall be deemed to be five years from the date of assignment.</p>
                <cite>Copyright Act, 1957, section 19(5)</cite>
            </blockquote>
            <p>According to section 19(6) of the <a href="https://www.wipo.int/wipolex/en/legislation/details/22949" target="_blank" rel="noopener noreferrer">same Act</a>, an assignment that names no territory is presumed to cover India only. As a result, a line such as "all rights pass to the client on payment" can leave a business in London or New York with less than it thinks. We explain the clauses to ask for, and the US and UK rules, in <Link to="/blogs/outsourcing-nda-ip-ownership">outsourcing, NDAs and who owns the work</Link>. It is not legal advice, so have a lawyer in your own country read the contract.</p>

            <h2 id="samples">Can you see a sample first?</h2>
            <p>Not from the websites. None of the 21 offers a sample or a trial piece, and one says it will share past work but does "not offer free demos/sample content writing". That is a fair position: a custom sample is real work. However, it means you should judge an agency on writing you can check.</p>
            <p>Ask for three published pieces in a field close to yours, with the live links. Read one closely: does it answer the question in its title early, are its numbers linked to a source, and would someone in your trade find a mistake? Then commission one paid piece before a monthly plan. One post costs little next to six months of the wrong writer. If a freelancer rather than an agency offers you work, our list of <Link to="/resources/freelancer-scam-red-flags">freelancer scam red flags</Link> covers what to check first.</p>

            <h2 id="checklist">What should you put in writing before you hire?</h2>
            <p>Most of these terms are missing from the websites, so agree these ten points in writing before work starts.</p>
            <ol>
                <li>Price per piece and length. The price of one post of a stated word count, and what a month includes.</li>
                <li>Research and sources. Whether every figure and claim links to where it came from, and who checks them.</li>
                <li>AI. Whether it may be used, for what, and who edits and checks the result.</li>
                <li>English variant and style. US, UK or another market, recorded in a style sheet the writers follow.</li>
                <li>Revisions. How many rounds per piece, and what counts as a revision rather than a rewrite.</li>
                <li>Delivery dates. When drafts arrive, and what happens when one is late.</li>
                <li>Originality. A plagiarism check before delivery, and the tool used.</li>
                <li>Ownership. Which content you own on full payment, for how long and where, signed before work starts.</li>
                <li>Confidentiality. An NDA if the brief includes anything private.</li>
                <li>Access. If the agency publishes for you, its own named login on your site, never yours.</li>
            </ol>
            <p>If you use an agency for SEO as well as writing, the same questions apply to the rest of the work. We ran similar checks on SEO firms in <Link to="/blogs/choose-seo-agency-india">how to choose an SEO agency in India</Link>.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-cost">How much does it cost to outsource content writing to India?</h3>
            <p>Few agencies say. In our November 2026 sample, 4 of 21 published a price: one charged $0.02 to $0.06 a word, two sold monthly packages from $150 and $299, and one enterprise firm started at $4,500 a month. Ask for the price of one post of a set length.</p>
            <h3 id="q-ai">Do Indian content agencies use AI to write?</h3>
            <p>Some do. 8 of the 21 agencies in our sample addressed it, from "100% human written" to AI drafts sold with or without editing. 13 said nothing. Ask which process you are paying for and who checks the facts, and put the answer in the contract.</p>
            <h3 id="q-own">Who owns content written by an Indian agency?</h3>
            <p>Under India's Copyright Act the agency usually owns it first, and only a signed written assignment moves it to you. An assignment that names no period lasts five years and one that names no territory covers India, so state both.</p>
            <h3 id="q-english">Can Indian writers write in US or UK English?</h3>
            <p>Many can, but only 2 of the 21 agencies we read said which English they write. Name your market in the brief, ask for a style sheet and check the first piece for spelling, dates, units and currency before you approve a monthly plan.</p>
            <h3 id="q-sample">Will an agency write a free sample?</h3>
            <p>Not usually. None of the 21 offered a free sample or trial piece, and one said so outright. Ask for three published pieces in your field instead, then pay for one piece before you commit to a monthly plan.</p>

            <h2 id="data">The data</h2>
            <p>The rows for all 27 agencies are in <a href="/assets/data/content-writing-india-2026.csv" download>a CSV file (content-writing-india-2026.csv)</a>: whether each sells content writing, what kind of price it publishes and whether it states its English variant, its use of AI, a plagiarism check, sources or expert review, revisions, ownership, a delivery time, samples and SEO work. Agencies are numbered, not named. If you use the figures, please link to this page as the source.</p>

            <h2 id="how-we-work">How we write for clients abroad</h2>
            <p>We are a brand and growth agency in Kolkata, and writing is one of our <Link to="/services/content-creation">content and SEO copywriting services</Link>. We publish our starting prices, write in US, UK or Indian English as your readers need, link every claim to its source and follow your rule on AI. The service page picks three of our own posts as writing samples, so you can judge the writing before you write to us. Agencies that want content for their clients, delivered under their own name, can read our <Link to="/white-label/content-writing">white label content writing</Link> page. We make no promise about rankings, and a call costs you nothing.</p>
        </>
    );
}
`;export{e as default};