var e=`import { Link } from 'react-router-dom';
import { Callout } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>To optimize content for LLMs, do what you would do for search, then check three things the AI products add. Make sure the search crawler behind each product can fetch your pages. Answer the question near the top of the page, in text that sits in the HTML. And say something other pages don't, under a named author and with real dates. Google states that <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" target="_blank" rel="noopener noreferrer">optimizing for generative AI search is still SEO</a>. Nobody outside these companies knows exactly how an answer picks its sources, so this guide sticks to what each one says in its own documentation.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>Google says a page must be <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" target="_blank" rel="noopener noreferrer">indexed and eligible to be shown with a snippet</a> to appear in AI Overviews or AI Mode, and the site must be included in Search Console's Search generative AI control, which is the default.</li>
                    <li>OpenAI, Anthropic and Perplexity each run a search crawler separate from the crawler they describe as collecting training data. You can allow one and block the other.</li>
                    <li>Google-Extended <a href="https://developers.google.com/crawling/docs/google-extended" target="_blank" rel="noopener noreferrer">does not affect inclusion in Google Search and is not a ranking signal</a>. AI Overviews and AI Mode have their own switch in Search Console.</li>
                    <li>Google says you don't need an llms.txt file, special markup or content cut into small pieces to appear in Google Search.</li>
                    <li>Google's Search Console has a report for <a href="https://support.google.com/webmasters/answer/16984139" target="_blank" rel="noopener noreferrer">impressions in generative AI features</a>.</li>
                </ul>
            </Callout>

            <h2 id="is-it-still-seo">Is optimizing for LLMs different from SEO?</h2>
            <p>Mostly not, according to the companies that run the search products. Google's guide says that optimizing for generative AI search is optimizing for the search experience. Its list of 3 things to do is familiar: focus on unique, expert-led content that provides value beyond common knowledge, keep a clear technical structure, and keep local business and shop details accurate.</p>
            <p>The same guide, as we read it in December 2026, has a "what you don't need to do" list. You don't need new machine readable files, AI text files, special markup or Markdown to appear in Google Search. There is no requirement to break content into tiny pieces. You don't need to write in a specific way just for generative AI search. And seeking inauthentic mentions across the web is not as helpful as it might seem.</p>
            <p>That does not mean nothing is new. However, ChatGPT, Claude and Perplexity each use their own crawlers, with their own robots.txt names. For example, if a crawler is blocked by mistake, the product has nothing to show. That part is a technical check, and it is the first thing to do.</p>

            <h2 id="indexed-first">Why does being crawled and indexed come first?</h2>
            <p>An answer can only cite a page its crawler has fetched. According to Google's <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" target="_blank" rel="noopener noreferrer">AI optimization guide</a>, its AI features need a page that is indexed and eligible to show in Google Search with a snippet. The site must also be included in Search Console's Search generative AI control, which is on for every property unless you change it. Google also describes query fan-out: the model issues a set of related searches to fetch more results. So one question can pull in pages for several narrower searches.</p>
            <p>As of December 2026, the other three companies say the same thing about their own search crawlers. OpenAI says OAI-SearchBot is used to surface websites in ChatGPT's search features. Perplexity says PerplexityBot is designed to surface and link websites in Perplexity's search results. Anthropic says that disabling Claude-SearchBot prevents its system from indexing your content for search.</p>
            <blockquote cite="https://developers.openai.com/api/docs/bots">
                <p>"Sites that are opted out of OAI-SearchBot will not be shown in ChatGPT search answers, though can still appear as navigational links."</p>
                <p><cite>OpenAI</cite>, <a href="https://developers.openai.com/api/docs/bots" target="_blank" rel="noopener noreferrer">Overview of OpenAI Crawlers</a></p>
            </blockquote>
            <p>So the first job is the one in our <Link to="/blogs/technical-seo-checklist">technical SEO checklist</Link>. Robots.txt blocks nothing important, pages return a normal 200 status, and the pages you want shown are indexed. If you have never checked, our <Link to="/blogs/free-seo-audit-how-it-works">free SEO audit</Link> covers these basics, and <Link to="/tools/rankguru">RankGuru</Link> checks a single page's on-page basics for free. Our <Link to="/blogs/kolkata-small-business-websites">study of Kolkata small business websites</Link> shows how often even those basics are missing.</p>

            <h2 id="which-crawlers">Which AI crawlers are there, and what does each one do?</h2>
            <p>Each company publishes more than one crawler, and the purposes differ. This table lists what each says in its own documentation.</p>
            <div className="blog-table" role="region" aria-label="AI crawlers and what each company says they do" tabIndex={0}>
                <table>
                    <caption>Crawlers named by Google, OpenAI, Anthropic and Perplexity, with their stated purpose and robots.txt token (sources linked below the table)</caption>
                    <thead>
                        <tr>
                            <th scope="col">Company</th>
                            <th scope="col">Crawler</th>
                            <th scope="col">What the company says it does</th>
                            <th scope="col">robots.txt token</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Google</th><td>Googlebot</td><td>Google's Search crawler. A page must be indexed in Google Search to appear in AI Overviews and AI Mode</td><td><code>Googlebot</code></td></tr>
                        <tr><th scope="row">Google</th><td>Google-Extended</td><td>A standalone token that manages whether content Google crawls is used to train future foundation models and for grounding in Google products aside from Search. Google runs no separate Google-Extended crawler</td><td><code>Google-Extended</code></td></tr>
                        <tr><th scope="row">OpenAI</th><td>OAI-SearchBot</td><td>Surfaces sites in ChatGPT's search features</td><td><code>OAI-SearchBot</code></td></tr>
                        <tr><th scope="row">OpenAI</th><td>GPTBot</td><td>Makes OpenAI's generative AI foundation models more useful and safe</td><td><code>GPTBot</code></td></tr>
                        <tr><th scope="row">OpenAI</th><td>ChatGPT-User</td><td>Visits pages for certain actions a user starts in ChatGPT. OpenAI says robots.txt rules may not apply</td><td>None listed</td></tr>
                        <tr><th scope="row">Anthropic</th><td>Claude-SearchBot</td><td>Crawls the web to improve search result quality</td><td><code>Claude-SearchBot</code></td></tr>
                        <tr><th scope="row">Anthropic</th><td>ClaudeBot</td><td>Collects web content that could contribute to model training</td><td><code>ClaudeBot</code></td></tr>
                        <tr><th scope="row">Anthropic</th><td>Claude-User</td><td>Visits a site when a Claude user asks a question that needs web retrieval</td><td><code>Claude-User</code></td></tr>
                        <tr><th scope="row">Perplexity</th><td>PerplexityBot</td><td>Surfaces and links websites in Perplexity's search results. Perplexity says it is not used to crawl content for AI foundation models</td><td><code>PerplexityBot</code></td></tr>
                        <tr><th scope="row">Perplexity</th><td>Perplexity-User</td><td>Supports user actions in Perplexity. Perplexity says it generally ignores robots.txt because a user asked for the visit</td><td><code>Perplexity-User</code></td></tr>
                    </tbody>
                </table>
            </div>
            <p>Sources: Google's <a href="https://developers.google.com/crawling/docs/google-extended" target="_blank" rel="noopener noreferrer">Google-Extended documentation</a>, OpenAI's <a href="https://developers.openai.com/api/docs/bots" target="_blank" rel="noopener noreferrer">bots page</a>, Anthropic's <a href="https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler" target="_blank" rel="noopener noreferrer">crawler help article</a> and Perplexity's <a href="https://docs.perplexity.ai/guides/bots" target="_blank" rel="noopener noreferrer">bots guide</a>. Crawlers and names change, so check those pages before you edit your file.</p>

            <h2 id="robots-txt-choices">What should robots.txt say about AI crawlers?</h2>
            <p>That is a business decision, and the documents give you the pieces for it. <a href="https://developers.openai.com/api/docs/bots" target="_blank" rel="noopener noreferrer">OpenAI says</a> each of its settings is independent of the others, so a site can allow OAI-SearchBot and disallow GPTBot. It also says a change can take about 24 hours to take effect in its search systems. Disallowing GPTBot, OpenAI says, indicates that crawled content should not be used for training its generative AI foundation models. Anthropic describes the same split: restricting ClaudeBot signals that future content should be left out of its training datasets.</p>
            <h3 id="search-vs-training">Search crawlers vs training crawlers</h3>
            <p>The practical choice is between two positions, and you can take both at once:</p>
            <ul>
                <li><strong>Allow the search crawlers.</strong> Allow <code>OAI-SearchBot</code>, <code>Claude-SearchBot</code> and <code>PerplexityBot</code> so your pages can be found and linked in those products. Blocking them has the effects the companies describe above.</li>
                <li><strong>Decide on the training crawlers separately.</strong> Disallow <code>GPTBot</code> and <code>ClaudeBot</code> if you don't want your content used for training. Each company says this affects training, not its search crawler.</li>
            </ul>
            <p>Google works differently, with two separate controls. According to Google's <a href="https://developers.google.com/search/docs/fundamentals/gen-ai-controls" target="_blank" rel="noopener noreferrer">page on generative AI controls</a>, Google-Extended limits training and grounding in other Google AI products, and a Search Console setting covers AI Overviews and AI Mode:</p>
            <blockquote cite="https://developers.google.com/search/docs/fundamentals/gen-ai-controls">
                <p>"Manages whether content from your site is used for grounding or displayed (including links) in generative AI features on Google Search and Discover, such as AI Overviews and AI Mode."</p>
                <p><cite>Google Search Central</cite>, <a href="https://developers.google.com/search/docs/fundamentals/gen-ai-controls" target="_blank" rel="noopener noreferrer">Control how your content is used for generative AI at Google</a>, on the Search generative AI control</p>
            </blockquote>
            <p>Google says Google-Extended doesn't impact a site's inclusion in Google Search and is not used as a ranking signal. Its crawler documentation also says Google intends to support a shared training preference signal in robots.txt in early 2027.</p>
            <p>Two limits matter. Robots.txt only controls crawling. <a href="https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt" target="_blank" rel="noopener noreferrer">Google's robots.txt guide</a> notes that Google can't index the content of a disallowed page but may still index its URL. So use noindex on a page Google can crawl to keep it out of results. And the user-triggered visits, ChatGPT-User and Perplexity-User, are treated differently: OpenAI and Perplexity both say robots.txt rules may not apply to them.</p>

            <h2 id="content-that-gets-used">What kind of content do these products use?</h2>
            <p>Original content, written for people, is the only kind any of them describes. No company publishes a recipe for being picked. Google's <a href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content" target="_blank" rel="noopener noreferrer">helpful content guidance</a> asks whether a page provides original information, reporting, research or analysis. It also asks whether content that draws on other sources avoids simply copying or rewriting them. Google's AI guide calls the same thing non-commodity content: unique expert or experienced takes that go beyond common knowledge.</p>
            <p>For a small business, that means writing what only you can write. Your prices and how you arrive at them, the steps in your own process, your local rules, results you measured on your own work. In contrast, a page that restates the top 10 search results adds nothing to an answer that already reads them. Our <Link to="/services/content-creation">content creation</Link> work starts from this question: what does this business know that a competitor's page doesn't say?</p>
            <h3 id="answer-early">Answer the question early</h3>
            <p>Neither Google nor the other companies we cite give a rule for page layout. We write the answer in the first paragraph because it serves a reader who wants it. Any system that quotes a passage also needs that passage to make sense alone. Specifically, use clear headings that say what the section answers. Keep one topic to a page. This is ordinary good writing, and Google says you don't need to write differently for generative AI search.</p>
            <h3 id="authors-dates">Show who wrote it and when</h3>
            <p>Google's helpful content page asks whether it is self-evident to visitors who authored your content, and whether pages carry a byline where one might be expected. It also warns against changing the date of a page to make it seem fresh when the content has not substantially changed. Put a real author, a published date and an updated date on guides, and change the updated date only when the page changed.</p>

            <h2 id="recommended-by-chatgpt">Can you get your business recommended by ChatGPT?</h2>
            <p>Not by asking for it, as far as OpenAI's documentation goes. As of December 2026, OpenAI does not publish how ChatGPT decides which businesses to name in an answer, and we found no program that lets a business request a recommendation. What it does document is who is eligible. Its <a href="https://developers.openai.com/api/docs/bots" target="_blank" rel="noopener noreferrer">bots page</a> recommends allowing OAI-SearchBot so your site can appear in search results. It says a robots.txt change takes about 24 hours to reach its systems.</p>
            <p>If you sell products, there is a second route. OpenAI's <a href="https://chatgpt.com/merchants" target="_blank" rel="noopener noreferrer">merchants page</a> invites shops to apply to share a product feed so their products can appear in shopping results. It says shopping is live for ChatGPT users in the US and that stores selling through Shopify or Etsy are already integrated, with no application needed. It also says there are no fees on purchases that start in ChatGPT. It does not say how products are ranked.</p>
            <p>Past that, the advice is the rest of this guide: a page OAI-SearchBot can fetch, which says plainly what you do, where, for whom and at what price, with facts no other page has. Google's AI guide asks for accurate local business and shop details, and the same habit serves any assistant. Treat a promise to get you recommended by ChatGPT the way you would treat a promise of the top spot on Google.</p>

            <h2 id="structured-data">Does structured data help with AI answers?</h2>
            <p>Not directly. Google's AI guide puts it plainly:</p>
            <blockquote cite="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide">
                <p>"Structured data isn't required for generative AI search, and there's no special schema.org markup you need to add."</p>
                <p><cite>Google Search Central</cite>, <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" target="_blank" rel="noopener noreferrer">Google's guide to optimizing for generative AI features</a></p>
            </blockquote>
            <p>The markup still serves its older job of making pages eligible for rich results, and Google's <a href="https://developers.google.com/search/docs/appearance/structured-data/sd-policies" target="_blank" rel="noopener noreferrer">structured data guidelines</a> say not to mark up content that is not visible to readers of the page. So mark up what is really there, such as your organization, an article's author and date, or product details. Treat it as housekeeping, not a lever for AI visibility.</p>

            <h2 id="text-in-html">Does the text need to be in the HTML?</h2>
            <p>Put it there to be safe. Although Google says it can process content in JavaScript as long as it isn't blocked, it adds that SEO on a site built with JavaScript frameworks is generally more complex. OpenAI, Anthropic and Perplexity don't say in the pages we read whether their crawlers run JavaScript. We therefore can't tell you what they do, and we won't guess.</p>
            <p>The safe habit costs little: make sure your headings, answers, prices and contact details are in the HTML the server sends, not added after load by a script. To check, open the page source (not the inspector) and search for a sentence from the page. If it isn't there, a crawler that doesn't run scripts won't see it either. Our <Link to="/blogs/technical-seo-checklist">technical SEO checklist</Link> has a step for checking what Google sees after JavaScript runs. Slow pages also lose visitors whatever else you do, which our <Link to="/blogs/core-web-vitals-explained">Core Web Vitals guide</Link> covers.</p>

            <h2 id="llms-txt">Do you need an llms.txt file?</h2>
            <p>For Google, no. Its AI guide says you don't need new machine readable files or AI text files to appear in Google Search, and that Google Search itself doesn't use them. We found no statement in OpenAI's, Anthropic's or Perplexity's crawler documentation that they read llms.txt, so we can't say any of them does. If you publish one anyway, it costs little. However, it should not take time from the page itself. (Our own site publishes an llms.txt as an extra. Nothing we have read says it has any effect on rankings or answers.)</p>

            <h2 id="snippet-controls">How can you limit what AI features show from your pages?</h2>
            <p>Google gives you a site-wide switch and four page-level controls. The switch is the Search generative AI control in Search Console, described above. Google's <a href="https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag" target="_blank" rel="noopener noreferrer">robots meta tag documentation</a> describes the four controls, which apply to its search results, AI Overviews and AI Mode included:</p>
            <ul>
                <li><code>nosnippet</code> stops a text or video snippet being shown for the page, and Google says it also stops the content being used as direct input for AI Overviews and AI Mode.</li>
                <li><code>data-nosnippet</code>, on a <code>span</code>, <code>div</code> or <code>section</code>, keeps that part of the page out of snippets.</li>
                <li><code>max-snippet</code> caps the snippet length. Google says it limits how much can be used as direct input for those features, unless you have granted permission another way.</li>
                <li><code>noindex</code> keeps the page out of search results altogether.</li>
            </ul>
            <p>Each has a trade-off: a page with <code>nosnippet</code> or <code>noindex</code> gives up the visibility you were trying to earn. Use them for pages with content you don't want excerpted, not as a default.</p>

            <h2 id="measure">How do you measure AI visibility?</h2>
            <p>Start with Google, because it gives you numbers. According to Search Console's help on the <a href="https://support.google.com/webmasters/answer/16984139" target="_blank" rel="noopener noreferrer">generative AI performance report</a>, it shows organic impressions from Google Search generative AI features over time. It also shows the pages with the most and fewest clicks and impressions, and where impressions come from, such as device or country. Google says it reached all properties worldwide on 31 August 2026.</p>
            <p>For the other products, we found no documentation of a report you can pull yourself. Look at the referral sources in your analytics for visits from the AI products' own sites. That said, treat the numbers as a rough count, since no company we read documents how its visits show up in analytics.</p>
            <p>If Bing matters to your customers, look at <a href="https://www.indexnow.org/documentation" target="_blank" rel="noopener noreferrer">IndexNow</a>, which lets you tell participating search engines when a URL is added, updated or deleted. Its documentation says a 200 response only means the engine received the URL. It doesn't promise indexing, and it doesn't mention Google. We send it after deploys that add or change pages, and treat it as a courtesy notice, not a guarantee. We did not cite Microsoft's own guidance on Copilot here, because we could not read its page in full.</p>

            <h2 id="what-we-do">What do we do on ndcompany.in?</h2>
            <p>We allow the search crawlers and state our training preference. Our robots.txt allows the answer-engine crawlers by name and blocks CCBot and Bytespider. It also carries a <code>Content-Signal</code> line: <code>search=yes, ai-input=yes, ai-train=no</code>. <a href="https://contentsignals.org/" target="_blank" rel="noopener noreferrer">contentsignals.org</a> shows how the line is written in robots.txt, with yes or no for each of three signals. Cloudflare, which introduced them, <a href="https://blog.cloudflare.com/content-signals-policy/" target="_blank" rel="noopener noreferrer">defines them in its announcement</a>: search, ai-input and ai-train.</p>
            <p>Read that line as a statement of preference. Cloudflare says content signals express preferences and are not technical countermeasures against scraping, and that some companies might simply ignore them. We have kept it there since October 2026 because it states in a standard place what we want, and the named crawler rules above do the work for the companies that honour them.</p>

            <h2 id="where-to-start">Where should a small business start?</h2>
            <p>Start with the crawlers, then the content. In this order:</p>
            <ol>
                <li>Open <code>yoursite.com/robots.txt</code> and confirm it doesn't block Googlebot, OAI-SearchBot, Claude-SearchBot or PerplexityBot by accident.</li>
                <li>In Search Console settings, check the Search generative AI control and confirm your site is included.</li>
                <li>Decide on GPTBot, ClaudeBot and Google-Extended as a business choice, knowing that for Google-Extended the answer does not change your Search rankings.</li>
                <li>In Search Console, confirm your important pages are indexed.</li>
                <li>View the source of your top pages and confirm the answer, price and contact details are in the HTML.</li>
                <li>Rewrite one page that only repeats what others say, adding the facts only you have, with an author and a real date.</li>
                <li>Check the generative AI performance report in Search Console after a few weeks.</li>
            </ol>
            <p>A local business can see how this looks for one city on our page about <Link to="/locations/india/west-bengal/kolkata/seo">SEO in Kolkata</Link>.</p>

            <h2 id="methodology">Our methodology</h2>
            <p>This guide uses only what each company publishes about its own products. We first read Google Search Central, Search Console Help, OpenAI's crawler and merchant pages, Anthropic's crawler article and Perplexity's bots guide in October 2026. On 5 December 2026 we checked 15 linked pages against every statement here, with a script. That second reading changed two things. Google now names the Search generative AI control in Search Console, and its Google-Extended page moved and now says AI Overviews and AI Mode are controlled from Search Console. Where a company says nothing, we say so instead of guessing.</p>

            <h2 id="limitations">Limitations of this guide</h2>
            <p>None of these companies publishes how an AI answer chooses its sources, so nothing here is a ranking formula. Documentation changes often: Google moved two of the pages this guide cites between our October 2026 and December 2026 readings. We did not test how each crawler behaves on a live site, and we did not cover Microsoft Copilot, whose guidance we could not read in full. Treat each statement as true on the date we read it, and check the linked page before you act.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="what-is-llm-optimization">What is LLM optimization?</h3>
            <p>LLM optimization is the work of making a site's pages easy for AI search products to fetch, read and cite. In practice it is SEO plus a few checks: the AI companies' search crawlers are allowed, answers sit in the HTML, and pages say something original under a named author.</p>
            <h3 id="does-blocking-gptbot-hurt">Does blocking GPTBot remove my site from ChatGPT search?</h3>
            <p>No. OpenAI says its settings are independent, so a site can allow OAI-SearchBot to appear in search results and disallow GPTBot to keep its content out of model training. Blocking OAI-SearchBot is what removes a site from ChatGPT search answers.</p>
            <h3 id="does-google-use-llms-txt">Does Google use llms.txt for AI Overviews?</h3>
            <p>No. Google's AI guide says you don't need AI text files or special markup to appear in Google Search, including its generative AI features, because Google Search itself doesn't use them. Publishing one neither helps nor harms your Google visibility.</p>
            <h3 id="opt-out-ai-overviews">How do I keep my site out of AI Overviews?</h3>
            <p>Set the Search generative AI control in Search Console settings to exclude your site's links and content from those features. Google Search Central says this control doesn't affect model training. For single pages, the nosnippet and max-snippet rules limit what can be used as direct input.</p>
            <h3 id="how-long-robots-change">How long does a robots.txt change take to reach ChatGPT?</h3>
            <p><a href="https://developers.openai.com/api/docs/bots" target="_blank" rel="noopener noreferrer">OpenAI says</a> it can take about 24 hours from a site's robots.txt update for its search systems to adjust. The other companies we read don't state a time, so check your server logs or their crawler pages after a change.</p>

            <p>If you'd like a second pair of eyes on any of this, our <Link to="/services/seo-services">SEO services</Link> include the technical checks above and the content work that follows them.</p>
        </>
    );
}
`;export{e as default};