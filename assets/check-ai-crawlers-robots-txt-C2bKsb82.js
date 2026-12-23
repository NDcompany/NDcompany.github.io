var e=`import { Link } from 'react-router-dom';
import { Callout, Code, Figure } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>To check which AI crawlers your robots.txt lets in, open yourdomain.com/robots.txt, copy the whole file and test it crawler by crawler: for each bot, find the group of rules that names it, or the <code>*</code> group if none does, and read the rule that matches the page. A robots.txt file is a plain text file at the root of a site that asks crawlers which pages they may fetch. We ran this check on our own file, ndcompany.in/robots.txt, on 1 December 2026: 2 of 8 training crawlers were blocked and all 3 AI search crawlers were allowed.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>A crawler obeys only the group that names it. If no group names it, it obeys the <code>*</code> group. The two are never mixed.</li>
                    <li>AI companies run separate bots for training, for AI search and for pages a person asks about. Blocking one does not block the others.</li>
                    <li>In our study of 4,564 small business sites, 68% of the sites that blocked an AI crawler did it through Cloudflare's managed file, not by their own choice.</li>
                    <li>robots.txt is a request. It works only on crawlers that choose to follow it.</li>
                </ul>
            </Callout>

            <p>This guide is for owners and marketers who want to know what their file says to AI bots before they change it. It explains how a crawler reads the file, then walks through the check with our free <Link to="/tools/ai-crawler-checker">AI crawler checker</Link>, using our own file as the worked example. If you would rather read what thousands of other small businesses do, our <Link to="/blogs/ai-crawler-blocking-study">study of robots.txt on 4,564 small business websites</Link> has the numbers.</p>

            <h2 id="how-robots-txt-decides">How robots.txt decides for each crawler</h2>
            <p>A robots.txt file is made of groups. Each group starts with one or more <code>User-agent</code> lines that name crawlers, followed by <code>Allow</code> and <code>Disallow</code> rules for paths. The standard is RFC 9309, published by the IETF in September 2022. According to <a href="https://www.rfc-editor.org/rfc/rfc9309#section-2.2.1" target="_blank" rel="noopener noreferrer">RFC 9309, section 2.2.1</a>, a crawler looks for the group that names it and falls back to the <code>*</code> group only when there is none:</p>
            <blockquote cite="https://www.rfc-editor.org/rfc/rfc9309#section-2.2.1">
                <p>"If no matching group exists, crawlers MUST obey the group with a user-agent line with the "*" value, if present."</p>
                <p><cite>IETF, RFC 9309</cite>, <a href="https://www.rfc-editor.org/rfc/rfc9309#section-2.2.1" target="_blank" rel="noopener noreferrer">Robots Exclusion Protocol, section 2.2.1</a>.</p>
            </blockquote>
            <p>This is the rule people miss most. A group for GPTBot replaces the <code>*</code> group for GPTBot completely, so anything you put only in the <code>*</code> group no longer applies to it. Within the group, the most specific rule wins: the standard says the longest matching path is used, and an <code>Allow</code> beats a <code>Disallow</code> of the same length.</p>
            <p>The standard is just as clear about what the file cannot do. According to <a href="https://www.rfc-editor.org/rfc/rfc9309#section-1" target="_blank" rel="noopener noreferrer">the introduction to RFC 9309</a>, the file is a set of requests:</p>
            <blockquote cite="https://www.rfc-editor.org/rfc/rfc9309#section-1">
                <p>"These rules are not a form of access authorization."</p>
                <p><cite>IETF, RFC 9309</cite>, <a href="https://www.rfc-editor.org/rfc/rfc9309#section-1" target="_blank" rel="noopener noreferrer">Robots Exclusion Protocol, section 1</a>.</p>
            </blockquote>
            <p>So a bot that ignores robots.txt can still read your pages. To stop it you need a firewall rule at your host or CDN, which is a different job from the one this guide covers.</p>

            <h2 id="three-kinds">The three kinds of AI crawler</h2>
            <p>Most AI companies now publish separate names for separate jobs, and each name gets its own answer from your file. The table sorts the ones our checker tests by what their owners say they do.</p>
            <div className="blog-table" role="region" aria-label="Kinds of AI crawler" tabIndex={0}>
                <table>
                    <caption>Kinds of AI crawler, from each company's own crawler page (read 1 December 2026)</caption>
                    <thead>
                        <tr><th scope="col">Kind</th><th scope="col">Names</th><th scope="col">What blocking it does</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Training</th><td>GPTBot, ClaudeBot, meta-externalagent, Amazonbot, CCBot, Bytespider</td><td>Asks the company not to use your pages to train its models</td></tr>
                        <tr><th scope="row">Training control tokens</th><td>Google-Extended, Applebot-Extended</td><td>Not crawlers: Google and Apple read these names to decide on AI use of pages their normal crawlers fetched</td></tr>
                        <tr><th scope="row">AI search</th><td>OAI-SearchBot, Claude-SearchBot, PerplexityBot</td><td>Keeps your pages out of that company's AI search answers</td></tr>
                        <tr><th scope="row">User fetch</th><td>ChatGPT-User, Claude-User, Perplexity-User</td><td>Asks the bot not to open your page when a person asks about it; not all of them follow it</td></tr>
                    </tbody>
                </table>
            </div>
            <p>OpenAI is the clearest example of the split. According to <a href="https://developers.openai.com/api/docs/bots" target="_blank" rel="noopener noreferrer">OpenAI's page on its crawlers</a>, a site that blocks OAI-SearchBot "will not be shown in ChatGPT search answers, though can still appear as navigational links", and blocking GPTBot only says your content should not be used for training. The same page says ChatGPT-User acts for a person, so "robots.txt rules may not apply". Anthropic's page goes the other way: according to <a href="https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler" target="_blank" rel="noopener noreferrer">Anthropic's crawler help article</a>, its bots, Claude-User included, honour robots.txt, and blocking Claude-SearchBot "may reduce your site's visibility" in Claude's search results.</p>
            <p>Google-Extended is easy to misread, because it carries Google's name. It is not a crawler at all. Google's <a href="https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers" target="_blank" rel="noopener noreferrer">list of its common crawlers</a> says Google-Extended has no user agent string of its own and that its robots.txt token "is used in a control capacity". Googlebot does the fetching either way, so a rule for Google-Extended never changes what Google Search can crawl.</p>

            <h2 id="how-to-check">How to check your robots.txt for AI crawlers, step by step</h2>
            <p>The manual method works for any file, and the checker does the same steps for you:</p>
            <ol>
                <li>Open yourdomain.com/robots.txt in a browser. If you get a 404 page, you have no file, and every crawler that follows the standard may read every page.</li>
                <li>Copy the whole file, including the comments at the top. Cloudflare and website builders mark their own blocks there.</li>
                <li>For each crawler you care about, find the group whose <code>User-agent</code> line names it. Names are matched without regard to case.</li>
                <li>If no group names it, use the <code>User-agent: *</code> group. If there is none, the crawler is allowed everywhere.</li>
                <li>In that group, find the longest <code>Allow</code> or <code>Disallow</code> path that matches the page you want to test, such as <code>/</code> for the homepage or <code>/blog/</code> for your posts.</li>
                <li>Write down the answer and the rule that decided it, so you can see later why a bot is in or out.</li>
            </ol>
            <p>With our <Link to="/tools/ai-crawler-checker">AI crawler checker</Link>, steps 3 to 6 happen as you paste. It runs in your browser, so it can test a draft file before you upload it, and nothing you paste leaves your device. Browsers do not let one site read another site's files, which is why you paste the text instead of typing an address. The two screenshots in this section come from a real run of the tool on our own file.</p>
            <Figure
                src="/assets/blog/check-ai-crawlers-robots-txt/ai-crawler-checker-paste-robots-txt.webp"
                width={1000}
                height={448}
                copies={[480, 640]}
                alt="The AI crawler checker's input area with our robots.txt pasted into the Paste your robots.txt box, marked 1, and the Path to test box below it, marked 2, holding a single slash; the answer starts to appear under the boxes"
                caption="Steps 2 to 5 in the checker. Paste the whole file (1) and leave the path as a slash to test the homepage, or type a path such as /blog/ (2). The answer appears as soon as you paste."
            />

            <h2 id="our-file">What the check found on our own site</h2>
            <p>Our file has three groups. The <code>*</code> group allows everything and adds a Content-Signal line, a newer directive from contentsignals.org that states how pages may be used: search and AI answers yes, model training no. The second group names seven AI bots and repeats the same lines. The third blocks CCBot and Bytespider.</p>
            <Code title="ndcompany.in/robots.txt on 1 December 2026, the rules without the comments">{\`User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /

User-agent: GPTBot
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: ClaudeBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Google-Extended
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /

User-agent: CCBot
User-agent: Bytespider
Disallow: /\`}</Code>
            <p>Pasted into the checker, it gave this summary: "Google and Bing can read /. 2 of 8 training crawlers and 0 of 3 AI search crawlers are blocked." It also listed the Content-Signal lines it found, once for each group.</p>
            <Figure
                src="/assets/blog/check-ai-crawlers-robots-txt/ai-crawler-checker-result-annotated.webp"
                width={1000}
                height={958}
                copies={[480, 640]}
                alt="AI crawler checker result for the ndcompany.in robots.txt with four numbered marks: 1 on the summary line, Google and Bing can read the homepage and 2 of 8 training crawlers and 0 of 3 AI search crawlers are blocked; 4 on the Content-Signal line the tool found; 2 on the Rule that decided it column header; 3 on the Blocked label for CCBot; the table lists each training crawler and then the three AI search crawlers, each with the rule that decided it"
                caption="Our own robots.txt in the AI crawler checker, 1 December 2026. The summary (1) counts the blocked crawlers, the rule column (2) says which group each crawler followed, CCBot (3) is blocked by its own Disallow rule, and the tool lists the Content-Signal lines it found (4)."
            />
            <p>The rule column is the useful part. GPTBot, ClaudeBot and OAI-SearchBot follow their named group. Claude-SearchBot, Applebot-Extended, meta-externalagent, Amazonbot and Perplexity-User are not named anywhere, so they fall back to <code>*</code> and are allowed. That is why the Content-Signal line sits in both allowed groups: a bot that reads the named group never sees the <code>*</code> group, so a line written only there would not reach it. It is an easy thing to break when someone adds a new bot to the named group months later.</p>
            <p>We block CCBot and Bytespider on purpose. CCBot builds Common Crawl's public archive, which is widely used as AI training data, and ByteDance publishes no page about AI training or robots.txt for Bytespider, so we cannot tell what it does with our pages. Everything else is allowed, because we want to appear in AI search answers. Our post on how to <Link to="/blogs/optimize-content-for-llms">optimize content for LLMs</Link> explains why.</p>

            <h3 id="files-you-did-not-write">Rules you did not write</h3>
            <p>If the check shows blocks you never asked for, look at the top of the file. Cloudflare can add a block marked "BEGIN Cloudflare Managed content" when its AI crawler settings ask for it, and website builders write files of their own. In our study, 105 of the 154 small business sites that blocked an AI crawler (68%) used Cloudflare's managed file, according to <Link to="/blogs/ai-crawler-blocking-study">our robots.txt study of 4,564 sites</Link>. Change those rules in the Cloudflare dashboard, not by editing the file, or the next sync puts them back.</p>

            <h2 id="allow-vs-block">Allow vs block: which AI crawlers to keep</h2>
            <p>There is no single right answer, but the choice is easier once training and search are separate. This is how we would set it for a small business that wants customers to find it:</p>
            <div className="blog-table" role="region" aria-label="Allow vs block for AI crawlers" tabIndex={0}>
                <table>
                    <caption>Allow vs block for each kind of AI crawler, our suggestion for a small business site</caption>
                    <thead>
                        <tr><th scope="col">Kind</th><th scope="col">Allow if</th><th scope="col">Block if</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">AI search</th><td>You want to be named and linked in AI answers</td><td>You never want AI tools to quote your pages</td></tr>
                        <tr><th scope="row">User fetch</th><td>Customers ask AI tools about you</td><td>Pages are private or paid (use a login instead)</td></tr>
                        <tr><th scope="row">Training</th><td>You are fine with models learning from public pages</td><td>You object to training on your content</td></tr>
                        <tr><th scope="row">Search engines</th><td>Always, for a public site</td><td>Only for pages that should never be found</td></tr>
                    </tbody>
                </table>
            </div>
            <p>To block training and keep search, name the training bots in their own group and leave the search bots alone:</p>
            <Code title="Block AI training crawlers, keep AI search and Google Search">{\`User-agent: GPTBot
User-agent: ClaudeBot
User-agent: Google-Extended
User-agent: Applebot-Extended
User-agent: meta-externalagent
User-agent: CCBot
Disallow: /

User-agent: *
Allow: /\`}</Code>
            <p>Paste the new version into the checker before you upload it, and test a few paths as well as <code>/</code>. Then check the live file once more after publishing. Crawlers cache robots.txt: RFC 9309 says no more than 24 hours unless the file is unreachable, and OpenAI says its search systems take about 24 hours to adjust.</p>
            <p>If you are reviewing a whole site rather than one file, our <Link to="/blogs/technical-seo-checklist">technical SEO checklist</Link> covers robots.txt alongside sitemaps and canonical tags, and our guide to <Link to="/blogs/check-redirect-chains">checking redirect chains</Link> covers the next thing a crawler meets. If you would rather hand it over, our <Link to="/services/seo-services">SEO service</Link> includes a robots.txt review, and our <Link to="/services/website-design-development">website design and development service</Link> sets the file up on new sites.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-respect">Do AI bots respect robots.txt?</h3>
            <p>The major training and search crawlers say they do: OpenAI, Anthropic, Google and Perplexity all publish their tokens and how to block them. Some user-triggered fetchers may not, by their own pages. robots.txt is a request, so a bot that ignores it needs a firewall rule instead.</p>
            <h3 id="q-google-extended">Does blocking Google-Extended hurt my Google rankings?</h3>
            <p>No. Google-Extended is a control token, not a crawler, and Googlebot still fetches your pages for Search. Blocking it asks Google not to use those pages for Gemini training and grounding. Only rules for Googlebot change what Google Search can crawl.</p>
            <h3 id="q-never-set">Why does my robots.txt block AI bots I never set up?</h3>
            <p>Your CDN, host or website builder may have written those rules. Cloudflare adds a marked block when its AI crawler settings ask for it. In our study of 4,564 small business sites, that managed block caused most of the AI blocks we found.</p>
            <h3 id="q-how-long">How long does a robots.txt change take to apply?</h3>
            <p>Up to about a day. The standard asks crawlers not to use a cached copy for more than 24 hours, and OpenAI says its search systems take about 24 hours to adjust after a change. Check the live file after publishing, then give it a day.</p>
            <h3 id="q-test-before">Can I test a robots.txt before I publish it?</h3>
            <p>Yes. Paste the draft into the AI crawler checker and test the paths that matter, such as / and your blog folder. It reads the text in your browser, so you can try several versions and see which rule decides each crawler before anything goes live.</p>

            <h2 id="methodology">Our methodology</h2>
            <p>We copied the live robots.txt from https://ndcompany.in/robots.txt on 1 December 2026, checked it was the same file as in our site's code, and pasted it into the AI crawler checker in Chrome on Windows, testing the path <code>/</code>. The checker covers 16 user agents: 8 training names, 3 AI search crawlers, 3 user fetchers and Googlebot and Bingbot for comparison. Quotes come from RFC 9309, OpenAI's and Anthropic's crawler pages and Google's crawler list, all read on 1 December 2026.</p>
            <h3 id="limitations">Limitations of this guide</h3>
            <p>A robots.txt check tells you what the file asks, not what any bot does. It cannot see firewall rules, bot blocking at a CDN, or <code>noindex</code> tags on pages. New AI crawlers appear every few months and companies rename them, so a list that is complete today will miss one later. Our file is also simple, and a large site with many path rules needs more paths tested.</p>
        </>
    );
}
`;export{e as default};