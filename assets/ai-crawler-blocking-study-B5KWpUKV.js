var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>Very few do. On 14 November 2026 we read the robots.txt files of 4,564 independent restaurants, cafes, dentists, law firms and hair salons in ten countries. Of the 4,482 sites that let Google's crawler in, 154 (3.4%) blocked at least one AI crawler. 105 of those 154 (68%) were not written by the business or its web designer: they were the managed robots.txt that Cloudflare adds when a site owner switches it on. ChatGPT's training crawler, GPTBot, was blocked by 3.0% of those sites. ChatGPT's search crawler, OAI-SearchBot, was blocked by 0.3%, about 3 sites in 1,000.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>3.4% of the small business sites that let Google in blocked any of the 14 AI crawlers we checked. Each training crawler was blocked by 2.7% to 3.1% of them; each AI search crawler by 0.2% to 0.3%.</li>
                    <li>105 of the 154 sites that blocked an AI crawler (68%) used Cloudflare's managed robots.txt, which blocks training crawlers and leaves search crawlers alone.</li>
                    <li>38 sites (0.8%) blocked every crawler, Google's included, and 44 (1.0%) answered the robots.txt request with a server error.</li>
                    <li>935 sites (20.5%) had an llms.txt file. Most were made by the website platform or an SEO plugin: 322 on Wix, 202 on Shopify and 167 from Yoast, Rank Math or All in One SEO. Google says its search does not use the file.</li>
                    <li>139 sites (3.0%) carried a Content-Signal line, and 106 of those came from Cloudflare's managed file.</li>
                </ul>
            </Callout>

            <p>If you want the background first, our guide to <Link to="/blogs/optimize-content-for-llms">optimizing content for LLMs</Link> explains what each AI company says its crawlers do and what robots.txt can and cannot control. This page is the data: what 4,564 small business websites actually ask of those crawlers in 2026.</p>

            <h2 id="how-we-did-it">Our methodology</h2>
            <p>Our study is a read of two public files on 4,564 small business websites. We used the same method as our <Link to="/blogs/small-business-website-accessibility-study">study of 385 US small business websites</Link>. The sample came from <a href="https://www.openstreetmap.org/" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>, the open map anyone can edit. In ten countries (the US, the UK, Canada, Australia, Ireland, New Zealand, Germany, the Netherlands, the UAE and Singapore) we asked for every restaurant, cafe, dentist, lawyer's office and hairdresser in the main cities that lists a website and carries no brand tag, which OpenStreetMap uses to mark chains.</p>
            <p>We dropped social media profiles and link pages, removed duplicate websites, and drew up to 120 sites at random for each country and industry, with a fixed seed so the draw can be repeated. Singapore and the UAE had fewer listed sites than that. That gave 5,144 websites. 4,564 of them answered at least one of our two requests, and every figure below is a share of those 4,564 unless it says otherwise.</p>
            <p>We read each robots.txt the way the standard says a crawler should, <a href="https://www.rfc-editor.org/rfc/rfc9309" target="_blank" rel="noopener noreferrer">RFC 9309</a>: a crawler follows the group that names it, falls back to the <code>*</code> group only when none does, and the longest matching rule wins. We used the open-source parser Protego for this. For each site we asked whether each of 16 crawlers may fetch the homepage. Googlebot and Bingbot were our controls. For example, a site that blocks them as well as the AI crawlers is blocking everything, not making a choice about AI.</p>

            <h3 id="ethics">Ethics</h3>
            <p>On 14 November 2026 we made two requests to each website, for <code>/robots.txt</code> and <code>/llms.txt</code>, and nothing else: no homepage, no forms and no logins. Our user agent named N&D Co. and this study rather than pretending to be a browser or a crawler. Both files are published for machines to read. Sites are numbered, not named, in our data and in this post, and we do not share which number is which business.</p>

            <h3 id="limitations">Limitations of this data</h3>
            <p>Robots.txt is a request, not a lock, and we only read what it asks for. Cloudflare's own documentation puts it plainly:</p>
            <blockquote cite="https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/">
                <p>robots.txt compliance is voluntary. The file expresses your preferences, but it does not prevent crawlers from accessing your content at a technical level.</p>
                <cite>Cloudflare documentation, Managed robots.txt</cite>
            </blockquote>
            <p>A site can block crawlers at its server or CDN with nothing in robots.txt, and our check cannot see that. We checked the homepage rule only. In addition, with 219 to 559 sites per country, a difference of a point or two between countries is not meaningful. The sample covers five kinds of business in the main cities of ten countries, so it describes them, not every small business.</p>
            <p>The 95% confidence intervals, worked out with the Wilson score method from the counts in our study's CSV, show how far each share could move with another random draw. 3.4% of the 4,482 sites blocked any AI crawler (2.9% to 4.0%). GPTBot was blocked by 3.0% (2.6% to 3.6%) and OAI-SearchBot by 0.3% (0.2% to 0.5%). Cloudflare wrote 68.2% of the blocking files (60.5% to 75.0%). 20.5% of the 4,564 sites had an llms.txt (19.3% to 21.7%), and 0.8% blocked every crawler (0.6% to 1.1%).</p>

            <h2 id="headline">How many small business websites block AI crawlers?</h2>
            <p>About 3 in 100 in our 2026 sample. 3,483 of the 4,564 sites (76%) had a robots.txt file and 1,037 (23%) had none, which allows every crawler. Of the 4,482 sites that let Googlebot in, 154 (3.4%) disallowed at least one of the 14 AI crawlers we checked. 139 of them (90%) named the crawler in their file rather than blocking it through a general rule. So a site that blocks AI almost always names the crawler on purpose.</p>
            <Chart
                type="bar"
                title="Sites that let Google in but block each AI crawler"
                unit="%"
                data={[
                    ['CCBot (Common Crawl)', 3.1],
                    ['GPTBot (OpenAI training)', 3.0],
                    ['Bytespider (ByteDance)', 3.0],
                    ['Google-Extended (Gemini)', 2.9],
                    ['meta-externalagent (Meta)', 2.9],
                    ['ClaudeBot (Anthropic training)', 2.8],
                    ['Amazonbot (Amazon)', 2.8],
                    ['Applebot-Extended (Apple)', 2.7],
                    ['ChatGPT-User (on request)', 0.4],
                    ['OAI-SearchBot (ChatGPT search)', 0.3],
                    ['PerplexityBot (Perplexity search)', 0.3],
                    ['Claude-SearchBot (Claude search)', 0.2],
                ]}
                source="N&D Co. study of 4,482 small business websites that allow Googlebot, 14 November 2026"
                note="Share of sites whose robots.txt disallows the crawler from the homepage under RFC 9309 rules. Claude-User and Perplexity-User were blocked by the same share as ChatGPT-User or less."
            />

            <h3 id="training-vs-search">Training crawlers vs search crawlers</h3>
            <p>The split between training and search is the clearest result. The crawlers that collect content to train AI models were each blocked by roughly 3% of sites. In contrast, the crawlers that fetch pages for AI search answers, and the ones that visit when a person asks a chatbot to read a page, were each blocked by well under half a percent. That difference matters because the companies say the two kinds of crawler do different jobs.</p>
            <p>According to <a href="https://developers.openai.com/api/docs/bots" target="_blank" rel="noopener noreferrer">OpenAI's crawler page</a>, disallowing GPTBot tells OpenAI that a site's content should not be used to train its models. Search is a separate switch:</p>
            <blockquote cite="https://developers.openai.com/api/docs/bots">
                <p>Sites that are opted out of OAI-SearchBot will not be shown in ChatGPT search answers, though can still appear as navigational links.</p>
                <cite>OpenAI, Overview of OpenAI Crawlers</cite>
            </blockquote>
            <p><a href="https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler" target="_blank" rel="noopener noreferrer">Anthropic draws the same line</a> between ClaudeBot and Claude-SearchBot. So almost every one of the 154 small businesses that block AI is saying "do not train on my site" and still letting AI search find it. Only about 3 sites in 1,000 turned AI search away.</p>
            <p>Google-Extended is a token, not a separate crawler. According to <a href="https://developers.google.com/crawling/docs/google-extended" target="_blank" rel="noopener noreferrer">Google's Google-Extended page</a>, it does not affect a site's inclusion in Google Search, and grounding in AI Overviews and AI Mode is managed with a separate control in Search Console. Blocking it, as 2.9% of sites did in 2026, keeps content out of Gemini's training and grounding, not out of Google's AI answers.</p>

            <h2 id="cloudflare">Why do most of the blocks come from Cloudflare?</h2>
            <p>Because Cloudflare writes them. 105 of the 154 sites that blocked an AI crawler had robots.txt files that start with Cloudflare's marker, <code># BEGIN Cloudflare Managed content</code>. <a href="https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/" target="_blank" rel="noopener noreferrer">Cloudflare's documentation</a> says it adds this managed file only when the site owner turns on its bot preference setting and sets one of its AI policies to block; otherwise a site's robots.txt is served unchanged. When it is on, Cloudflare puts its own rules above the site's own file: a <code>Content-signal</code> line saying the site allows search but not AI training, and a <code>Disallow: /</code> group for each of eight training crawlers.</p>
            <p>That explains the shape of our chart. 105 of the 106 Cloudflare-managed files we found blocked GPTBot, and none blocked OAI-SearchBot. Only 49 sites in the whole sample, about 1 in 90 of the sites that let Google in, blocked an AI crawler with rules that did not come from Cloudflare. The table below shows where the 154 blocking files came from.</p>
            <div className="blog-table" role="region" aria-label="Who wrote the rules on sites that block AI crawlers" tabIndex={0}>
                <table>
                    <caption>Sites that let Google in but block an AI crawler, by where the robots.txt came from (our 2026 sample)</caption>
                    <thead>
                        <tr>
                            <th scope="col">Source of the robots.txt</th>
                            <th scope="col">Sites</th>
                            <th scope="col">Share of the 154</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Cloudflare managed robots.txt</th><td>105</td><td>68%</td></tr>
                        <tr><th scope="row">WordPress site, rules added by hand or by a plugin</th><td>9</td><td>6%</td></tr>
                        <tr><th scope="row">Squarespace</th><td>1</td><td>1%</td></tr>
                        <tr><th scope="row">Any other file</th><td>39</td><td>25%</td></tr>
                        <tr><th scope="row">All</th><td>154</td><td>100%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Cloudflare can block AI crawlers at its network edge too, before they reach the site, and that leaves nothing in robots.txt. Since July 2025 Cloudflare <a href="https://www.cloudflare.com/press-releases/2025/cloudflare-just-changed-how-ai-crawlers-scrape-the-internet-at-large/" target="_blank" rel="noopener noreferrer">asks every new domain whether it wants to allow AI crawlers</a>, and its <a href="https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/" target="_blank" rel="noopener noreferrer">AI crawler settings</a> can block them by request rather than by robots.txt. Sites blocked that way are not in our 3.4%, so the real share is higher than robots.txt shows. If you use Cloudflare, check its AI crawler settings: they decide more than your robots.txt does.</p>

            <h2 id="by-country">Which countries block AI crawlers most?</h2>
            <p>The differences in our sample are small. Singapore had the highest share, 5.2% of sites that let Google in, and the Netherlands the lowest, 2.2%. With 219 to 559 sites per country, the two intervals overlap (3.0% to 8.8% for Singapore, 1.2% to 3.9% for the Netherlands), so even that gap rests on a dozen or so sites each. By industry the range was narrower still: cafes 4.0%, law firms 3.9%, hair salons 3.3%, dentists 3.1% and restaurants 2.9%.</p>
            <Chart
                type="bar"
                title="Sites that let Google in but block any AI crawler, by country"
                unit="%"
                data={[
                    ['Singapore', 5.2],
                    ['New Zealand', 4.4],
                    ['UAE', 4.2],
                    ['Ireland', 4.1],
                    ['US', 3.5],
                    ['Australia', 3.4],
                    ['Canada', 3.3],
                    ['UK', 3.1],
                    ['Germany', 2.7],
                    ['Netherlands', 2.2],
                ]}
                source="N&D Co. study of 4,564 small business websites in ten countries, 14 November 2026"
                note="Sites per country: US 554, Germany 559, UK 551, Canada 545, Netherlands 516, Australia 486, Ireland 482, New Zealand 411, Singapore 241, UAE 219. Share of those that allow Googlebot."
            />
            <p>For a business in the UK, the figure was 3.1% of 542 sites. Our <Link to="/locations/uk">page for UK clients</Link> explains how we work with businesses there. No kind of business or country stands out, which fits the Cloudflare finding: most of the blocks follow one CDN setting.</p>

            <h2 id="blocking-everything">Which sites block Google too?</h2>
            <p>A small group of sites shut out every crawler, often without meaning to. 38 sites (0.8%) had a robots.txt that disallowed Googlebot and Bingbot as well as every AI crawler. The simplest way to do that is two lines, <code>User-agent: *</code> and <code>Disallow: /</code>, a rule often used during a site build and easy to forget at launch. As a result, such a site cannot have its pages crawled for Google Search at all, and its owner may never know why it does not show up.</p>
            <p>Another 44 sites (1.0%) answered the robots.txt request with a server error, a 5xx status. RFC 9309 says that when a robots.txt is unreachable because of a server error, crawlers <a href="https://www.rfc-editor.org/rfc/rfc9309#section-2.3.1.4" target="_blank" rel="noopener noreferrer">must assume complete disallow</a>. According to <a href="https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt" target="_blank" rel="noopener noreferrer">Google's robots.txt guide</a>, for the first 12 hours of such errors Google stops crawling the site, and after that it uses the last good copy of the file for up to 30 days. A missing robots.txt is fine; a broken one is not. Our <Link to="/blogs/technical-seo-checklist">technical SEO checklist</Link> covers Search Console's robots.txt report, which shows how Google last fetched yours.</p>

            <h2 id="llms-txt">How many small business sites have an llms.txt?</h2>
            <p>More than we expected: 935 of 4,564 (20.5%). llms.txt is a proposed file, described at <a href="https://llmstxt.org/" target="_blank" rel="noopener noreferrer">llmstxt.org</a>, that lists a site's main pages in plain text for AI tools. We counted a file only when it answered with a normal page that was not HTML and looked like an llms.txt (a Markdown title on the first line, or a first line that names the file). Many servers answer any unknown address with their homepage or a copy of robots.txt, and we did not count those.</p>
            <p>Few of the 935 were written by the business. The platform or an SEO plugin made most of them:</p>
            <div className="blog-table" role="region" aria-label="Where small business llms.txt files come from" tabIndex={0}>
                <table>
                    <caption>Who made the 935 llms.txt files we found in our 2026 sample</caption>
                    <thead>
                        <tr>
                            <th scope="col">Made by</th>
                            <th scope="col">Files</th>
                            <th scope="col">How we could tell</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Wix</th><td>322</td><td>Wix robots.txt; 96% of Wix sites in the sample had one</td></tr>
                        <tr><th scope="row">Shopify</th><td>202</td><td>Opens with "# Agent Instructions"; 99% of Shopify sites in the sample had one</td></tr>
                        <tr><th scope="row">Yoast SEO</th><td>95</td><td>The plugin's name in the file</td></tr>
                        <tr><th scope="row">Rank Math</th><td>37</td><td>The plugin's name in the file</td></tr>
                        <tr><th scope="row">All in One SEO</th><td>35</td><td>The plugin's name in the file</td></tr>
                        <tr><th scope="row">Other WordPress sites</th><td>48</td><td>WordPress robots.txt, no plugin named</td></tr>
                        <tr><th scope="row">Squarespace</th><td>6</td><td>Squarespace robots.txt</td></tr>
                        <tr><th scope="row">No known maker</th><td>190</td><td>Written by hand or by a tool we could not identify</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Wix's help centre says it <a href="https://support.wix.com/en/article/understanding-your-sites-llms-txt-file" target="_blank" rel="noopener noreferrer">generates and maintains the llms.txt file automatically</a>, and owners can edit it or switch it off. Shopify's developer documentation says <a href="https://shopify.dev/docs/storefronts/themes/architecture/templates/agents-md-liquid" target="_blank" rel="noopener noreferrer">it manages an agents.md file for every store</a> and that /llms.txt mirrors it by default. Only 6 of the 373 Squarespace sites (1.6%) had one, which is what a platform that does not make the file looks like. So the 20.5% says more about which website builders small businesses use than about what they chose to publish.</p>
            <p>Does it help? For Google, no. According to <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" target="_blank" rel="noopener noreferrer">Google's guide to AI features</a>, you do not need AI text files to appear in Google Search, and Google Search ignores them. We found no statement from OpenAI, Anthropic or Perplexity that their crawlers read it either. If your platform makes one for you, there is no reason to remove it, and no reason to pay anyone to write one.</p>
            <Chart
                type="bar"
                title="Sites with an llms.txt file, by country"
                unit="%"
                data={[
                    ['Singapore', 29.9],
                    ['Canada', 25.7],
                    ['UAE', 25.1],
                    ['Australia', 24.9],
                    ['UK', 23.6],
                    ['US', 23.6],
                    ['New Zealand', 18.7],
                    ['Ireland', 15.4],
                    ['Germany', 12.9],
                    ['Netherlands', 12.2],
                ]}
                source="N&D Co. study of 4,564 small business websites in ten countries, 14 November 2026"
                note="A file counted when /llms.txt answered with plain text that opened with a Markdown title or named the file. Most were made by the website platform or an SEO plugin, so the share follows which platforms are popular in each country."
            />

            <h2 id="content-signals">Do small businesses use Content Signals?</h2>
            <p>Hardly, and mostly not by choice. <a href="https://contentsignals.org/" target="_blank" rel="noopener noreferrer">Content Signals</a> are a line in robots.txt that says what the site allows its content to be used for: <code>search</code>, <code>ai-input</code> (answers built from the page in real time) and <code>ai-train</code>. 139 sites (3.0%) had a <code>Content-signal</code> line, and 106 of them were Cloudflare's managed file, which writes <code>search=yes, ai-train=no</code> for the site.</p>
            <p>None of the 3,483 files used <code>__usage_ai-training</code>, the training preference token that <a href="https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers" target="_blank" rel="noopener noreferrer">Google says it intends to support in early 2027</a> and <a href="https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding/" target="_blank" rel="noopener noreferrer">Microsoft says it will honour from 1 February 2027</a>. Neither had started on the day we checked, so a zero in November 2026 is expected. We plan to measure it again once both are live.</p>

            <h2 id="what-to-do">What should a small business do about AI crawlers?</h2>
            <p>Make two decisions, separately, and then check that your site says what you decided.</p>
            <ol>
                <li><strong>Do you want to appear in AI search answers?</strong> If yes, let <code>OAI-SearchBot</code>, <code>Claude-SearchBot</code> and <code>PerplexityBot</code> in, and keep letting Googlebot in, since Google's AI Overviews and AI Mode use its normal Search crawl. For a restaurant or a dentist trying to be found, there is little reason to say no.</li>
                <li><strong>Do you mind your pages being used to train AI models?</strong> If you do, disallow the training crawlers: <code>GPTBot</code>, <code>ClaudeBot</code>, <code>Google-Extended</code>, <code>Applebot-Extended</code>, <code>meta-externalagent</code>, <code>CCBot</code>, <code>Bytespider</code> and <code>Amazonbot</code>. This is what most of the blocking sites in our study did, and it does not take you out of AI search.</li>
                <li><strong>Check what your site actually says.</strong> Open <code>yourdomain.com/robots.txt</code> in a browser. If it shows <code>Disallow: /</code> under <code>User-agent: *</code> and the site is live, fix it today. If it shows Cloudflare's marker, the rules came from your Cloudflare settings, so change them there. If the address shows an error page with a 5xx code, ask whoever hosts your site to fix it.</li>
                <li><strong>Do not pay for an llms.txt.</strong> If your platform makes one, leave it. If it does not, it is optional, and Google says its search ignores it.</li>
            </ol>
            <p>Our <Link to="/free-seo-audit">free SEO audit</Link> checks robots.txt, whether pages are blocked from crawlers and how ready a site is for AI search, and emails the report as a PDF. To test a site yourself, <Link to="/open-source/shoutingtoad">ShoutingToad, our free and open-source SEO spider</Link>, requests your pages as the AI crawlers do after a crawl and shows whether robots.txt or a firewall is turning each one away.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-block-gptbot">Should a small business block GPTBot?</h3>
            <p>Only if you object to your pages training OpenAI's models. Blocking GPTBot does not remove you from ChatGPT search, which uses OAI-SearchBot. In our 2026 sample 3.0% of small business sites blocked GPTBot, and most of them did it through a Cloudflare setting.</p>
            <h3 id="q-search">Does blocking AI crawlers hurt Google rankings?</h3>
            <p>No. Google-Extended and the other AI training tokens do not affect inclusion in Google Search, according to Google's own documentation. Blocking Googlebot itself does, and 38 sites in our sample did that by accident with a <code>Disallow: /</code> rule for every crawler.</p>
            <h3 id="q-llms">Do I need an llms.txt file?</h3>
            <p>No. Google says Google Search ignores AI text files, and we found no AI company that says its crawler reads one. 20.5% of the sites in our 2026 sample had one, mostly made by Wix, Shopify or an SEO plugin without the owner asking.</p>
            <h3 id="q-cloudflare">How do I know if Cloudflare is blocking AI crawlers on my site?</h3>
            <p>Open your robots.txt. If it starts with "# BEGIN Cloudflare Managed content", Cloudflare wrote the AI rules. Edge blocking leaves no trace in the file, so check the AI crawler settings in your Cloudflare dashboard as well.</p>
            <h3 id="q-percent">What percentage of websites block AI crawlers?</h3>
            <p>Among small business websites in our 2026 study, 3.4% of the sites that allow Google blocked at least one AI crawler. That figure covers independent restaurants, cafes, dentists, law firms and hair salons only, so read it as a small business figure, not a share of the whole web.</p>

            <h2 id="data">The data</h2>
            <p>The rows for all 4,564 sites that answered are in <a href="/assets/data/ai-crawlers-2026.csv" download>a CSV file (ai-crawlers-2026.csv)</a>: country, industry, whether the site had a robots.txt (or a server error in its place), which platform made the file when we could tell, whether it carried a Content-Signal line, whether it had an llms.txt and who made it, and for each of the 16 crawlers whether the file names it and whether it allows the homepage. We plan to repeat the study each year with the same method, so the change can be measured as Google's and Microsoft's 2027 training controls arrive.</p>

            <h2 id="how-to-cite">How to cite this study</h2>
            <p>Please cite it as: N&D Co., "How many small business websites block AI crawlers? A study of 4,564 sites", November 2026, https://ndcompany.in/blogs/ai-crawler-blocking-study, with a link to this page. If you quote a single figure, give the base with it, for example "3.4% of 4,482 small business websites that allow Googlebot", and say that it counts robots.txt rules only, not blocks at the server or CDN.</p>

            <h2 id="how-we-can-help">How we can help</h2>
            <p>We are a brand and growth agency in Kolkata, India, working with clients in the US, the UK, the Netherlands, the UAE and elsewhere. Our <Link to="/services/seo-services">SEO services</Link> start with an audit that covers crawling and robots.txt, and we set up AI crawler rules to match what the business has decided, not a default. Businesses near us can read about our <Link to="/locations/india/west-bengal/kolkata/seo">SEO work in Kolkata</Link>. Agencies that resell SEO under their own name can order the same audit unbranded from our <Link to="/white-label/seo">white label SEO</Link> page.</p>
        </>
    );
}
`;export{e as default};