var e=`import { Link } from 'react-router-dom';
import { Callout, Chart, Code } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>React is not bad for SEO, but sending search engines an empty page is. A plain React single-page app is a site that sends an almost empty HTML file and builds the page in the browser with JavaScript. Google can run that JavaScript, according to Google Search Central, but only in a second pass that waits in a queue. Many other crawlers do not run it at all. The fix is to send real HTML for every address, either rendered on the server or saved at build time. Our own site, ndcompany.in, is a client-rendered React app. A build step saves each of its pages as static HTML, and in 2026 it scores 100 on all four Lighthouse categories on phones.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>Google runs JavaScript in a headless Chromium after it crawls a page. A page waits in a queue for a few seconds or longer. Google itself says server-side rendering or prerendering is still a great idea because not all bots can run JavaScript.</li>
                    <li>A plain single-page app is fine behind a login or for a tool nobody searches for. Pages you want found need their text, title, canonical and robots tag in the HTML the server sends.</li>
                    <li>In October 2026, <a href="https://httparchive.org/reports/techreport/tech?tech=ALL,React,Next.js,Gatsby,Vue.js,Nuxt.js,Angular&geo=ALL&rank=ALL" target="_blank" rel="noopener noreferrer">HTTP Archive</a> showed 44% of React sites passing Core Web Vitals on phones worldwide, against 53% of all websites. Angular sites passed least often, at 17%.</li>
                    <li>We kept our site client-rendered and added a prerender step. A real Chrome saves each route as HTML at build time, and the build stops if a page's canonical or robots tag is wrong.</li>
                    <li>Most of our speed work went into keeping the app's own code out of the first paint. Loading it after the first paint took our mobile Lighthouse score from 89 to 100.</li>
                </ul>
            </Callout>

            <p>This post is for founders and developers who already have a React, Vue or Angular site, or are about to build one (our guide on <Link to="/blogs/plan-a-business-website">how to plan a business website</Link> helps before you pick a framework). React is the most common of the three: in October 2026 it was on 15% of the websites HTTP Archive tested on phones. If you want the wider list first, our <Link to="/blogs/technical-seo-checklist">technical SEO checklist</Link> covers crawling, indexing and sitemaps for any kind of site.</p>

            <h2 id="how-google-handles-javascript">How Google handles a JavaScript site</h2>
            <p>According to Google's guide to <a href="https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics" target="_blank" rel="noopener noreferrer">JavaScript SEO basics on Google Search Central</a>, Google processes a JavaScript site in three phases: crawling, rendering and indexing. Googlebot first fetches the HTML and reads the links in it. Every page that answers with a 200 status then goes into a rendering queue. There, a headless Chromium runs the JavaScript once Google has the resources. Google says a page may wait there for a few seconds, but it can take longer. Only after rendering does Google read the links and content that your JavaScript added. The official documentation states the rule:</p>
            <blockquote cite="https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics">
                <p>"Googlebot queues all pages with a 200 HTTP status code for rendering, unless a robots meta tag or header tells Google not to index the page."</p>
                <p><cite>Google Search Central</cite>, <a href="https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics" target="_blank" rel="noopener noreferrer">Understand the JavaScript SEO basics</a>.</p>
            </blockquote>
            <p>For a client-rendered single-page app, the first fetch finds very little. For example, this is roughly everything a default React build sends:</p>
            <Code lang="html" title="What a client-rendered app sends before JavaScript runs">{\`<body>
  <div id="root"></div>
  <script type="module" src="/assets/index-4f2a.js"><\/script>
</body>\`}</Code>
            <p>There is no heading, text or link in that file. Google can still see the page once it has rendered it. However, three things go wrong more often than people expect.</p>
            <ul>
                <li>Many other crawlers read only the HTML. In the same guide, Google writes that prerendering is still a great idea because it makes a site faster and "not all bots can run JavaScript." According to a December 2024 study by the hosting company <a href="https://vercel.com/blog/the-rise-of-the-ai-crawler" target="_blank" rel="noopener noreferrer">Vercel on how AI crawlers fetch pages</a>, none of the major AI crawlers it measured rendered JavaScript. That includes the crawlers of OpenAI, Anthropic and Perplexity. An empty shell gives them nothing to read or quote.</li>
                <li>Missing pages can look like real ones. A single-page app usually answers every address with the same HTML and a 200 status, then shows "not found" in the browser. A soft 404 is a missing page that answers as if it exists, and Google calls these soft 404s. It suggests a JavaScript redirect to an address that returns a real 404, or a robots <code>noindex</code> tag on the error page.</li>
                <li>Head tags change after the first fetch. You can set the title, description and canonical with JavaScript. However, Google says you should not use JavaScript to change the canonical to a different address from the one in the original HTML. If the HTML has no canonical at all, the rendered one is the only signal, and it arrives late.</li>
            </ul>

            <h2 id="when-a-spa-is-fine">When a plain single-page app is fine, and when it is not</h2>
            <p>Not every React app needs prerendering. An app behind a login is the clearest example. The main difference is whether anyone should find the page in a search engine or an AI answer.</p>
            <div className="blog-table" role="region" aria-label="When a client-rendered single-page app is fine for search" tabIndex={0}>
                <table>
                    <caption>When a client-rendered single-page app is fine for search</caption>
                    <thead>
                        <tr><th scope="col">Kind of page</th><th scope="col">Plain client-rendered app</th><th scope="col">Why</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Dashboard or account area behind a login</th><td>Fine</td><td>Crawlers cannot sign in, so there is nothing to index.</td></tr>
                        <tr><th scope="row">Internal tool or admin panel</th><td>Fine</td><td>Nobody should find it in search. Add a <code>noindex</code> and block it.</td></tr>
                        <tr><th scope="row">A free tool page people search for</th><td>Needs HTML</td><td>The tool can run in the browser, but its heading, explanation and FAQ should be in the HTML.</td></tr>
                        <tr><th scope="row">Marketing pages, service pages, blog posts</th><td>Needs HTML</td><td>These are the pages you want ranked and quoted. Every crawler should get the text on the first fetch.</td></tr>
                        <tr><th scope="row">Product and category pages in a store</th><td>Needs HTML</td><td>Prices and stock change, so server-side rendering usually fits better than a build-time snapshot.</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Most business sites are in the bottom three rows. A product with a login usually has both kinds. The app behind the login can stay client-rendered, and the public pages in front of it should be HTML.</p>

            <h2 id="framework-field-data">What React, Next.js, Vue and Angular sites score on real phones</h2>
            <p><Link to="/blogs/core-web-vitals-explained">Core Web Vitals</Link> are the speed and stability measures Google takes from real Chrome visits. JavaScript-heavy sites tend to do worse there. We pulled the October 2026 figures from the <a href="https://httparchive.org/reports/techreport/tech?tech=ALL,React,Next.js,Gatsby,Vue.js,Nuxt.js,Angular&geo=ALL&rank=ALL" target="_blank" rel="noopener noreferrer">HTTP Archive Technology Report</a>. According to HTTP Archive, the report matches the technologies it detects on millions of home pages with data from the Chrome UX Report.</p>
            <Chart
                type="bar"
                title="Websites that passed Core Web Vitals on phones, October 2026"
                unit="%"
                series={[
                    { name: 'Worldwide', data: [['All websites', 53], ['React', 44], ['Gatsby', 44], ['Next.js', 37], ['Vue.js', 36], ['Nuxt.js', 28], ['Angular', 17]] },
                    { name: 'United States', data: [['All websites', 64], ['React', 57], ['Gatsby', 45], ['Next.js', 53], ['Vue.js', 52], ['Nuxt.js', 49], ['Angular', 21]] },
                ]}
                source="HTTP Archive Technology Report (Chrome UX Report data), October 2026"
                sourceUrl="https://httparchive.org/reports/techreport/tech?tech=ALL,React,Next.js,Gatsby,Vue.js,Nuxt.js,Angular&geo=ALL&rank=ALL"
                note="Share of websites whose real Chrome visits on phones were good for LCP, INP and CLS at the 75th percentile. HTTP Archive counts a site under every technology it detects, so Next.js and Gatsby sites also count as React and Nuxt sites as Vue, and a site with one React widget counts as React. Results also reflect hosting and build quality, not the framework alone."
            />
            <p>Our data shows React on 1,298,021 of the 8,466,939 websites HTTP Archive tested on phones in October 2026, about 15%. In the United States it is 268,757 of 1,264,304, about 21%. Next.js is on 424,877 sites worldwide, Vue on 602,889, Angular on 118,130, Nuxt on 96,533 and Gatsby on 8,888. Compared to the web as a whole, every framework here passes less often. In particular, Angular sites pass on phones about a third as often.</p>
            <p>Server-side rendering alone does not fix speed. Next.js and Nuxt sites usually render on the server or at build time, and in October 2026 they still sat below the 53% average. What decides the result is how much JavaScript a phone has to download and run before the page responds. That is the part we spent most of our time on.</p>

            <h2 id="what-we-did">What we did on ndcompany.in</h2>
            <p>Our site is built with Vite, React and React Router, and it is a client-rendered app. No server renders its pages. They are static files on GitHub Pages behind Cloudflare, which is the network in front of our host. Rewriting it for a server framework was not needed. We added one build step, a prerender, and then worked through what Lighthouse flagged until every page reached 100 in October 2026.</p>

            <h3 id="prerender-every-route">1. Save every route as HTML at build time</h3>
            <p>A prerender is a build step that saves pages as HTML. After <code>vite build</code>, our script starts a local preview server. It opens each route in a real Chrome set up like a phone. It waits until the page's meta description and structured data are in place, then saves the whole document as an HTML file. GitHub Pages serves <code>/services</code> from <code>services.html</code>, so every address answers with full text, headings and links on the first fetch. You can check it yourself without a browser:</p>
            <Code lang="bash" title="What a crawler without JavaScript gets">{\`curl -s https://ndcompany.in/services | grep -o '<h1>[^<]*</h1>'
# <h1>Services</h1>\`}</Code>
            <p>According to the web.dev guide to <a href="https://web.dev/articles/rendering-on-the-web" target="_blank" rel="noopener noreferrer">rendering on the web</a>, this is prerendering: running a client-side app at build time to capture its first state as static HTML. Anything random or timed on a page renders in its settled form during the snapshot, such as a rotating word or twinkling stars. The saved page therefore looks like the app's first frame.</p>
            <p>When the app's code loads, React does not reuse the saved HTML. It renders the page again from scratch and replaces it. The reason is that our first render is not identical every time. Swapping in the same layout does no harm. The saved HTML exists for crawlers, link previews and the first paint.</p>

            <h3 id="head-tags-and-status">2. Put titles, canonicals and robots tags in the HTML, and check them</h3>
            <p>Each page sets its title, description, canonical, robots tag, Open Graph tags and JSON-LD with react-helmet-async, which is a library for head tags in React. The snapshot captures them all. The build then checks every page against the route list. A page must have exactly one canonical and one robots tag, and the canonical must be its own address. Also, <code>noindex</code> must appear exactly on the pages left out of the sitemap. If any of that is wrong, the build stops. In practice, this is the check we would add first to any React site, because a wrong canonical is silent until traffic drops.</p>
            <p>Missing pages get a real 404, and the not-found page is part of the build. The script also saves the not-found page as <code>404.html</code>, with a <code>noindex</code> tag, and GitHub Pages sends that file with a 404 status for any address it does not have. An address that does not exist on our site answers 404 before any JavaScript runs, so there is no soft 404 for Google to guess about.</p>

            <h3 id="no-app-code-first">3. Keep the app's code out of the first paint</h3>
            <p>A prerendered page still loads its JavaScript. On a phone that JavaScript competes with the page for bandwidth and the main thread. We replaced the usual script tag with a small inline loader. It adds the app's code only after the browser reports the first contentful paint. It also waits until the page's main image has loaded and painted, with a three second limit. Those files are also requested at low priority, so they never compete with the main image.</p>
            <p>This was the largest change in our scores. Lighthouse is the lab test built into Chrome, and it counts a JavaScript module that finished downloading before the largest paint as blocking it, however late the module runs. Moving the app's code behind the first paint took our mobile Lighthouse performance score from 89 to 97 in October 2026. It then reached 98, then 100, as each part of it went in.</p>

            <h3 id="critical-css">4. Inline only the CSS the page uses</h3>
            <p>Critical CSS is the set of rules a page needs for its first paint. Every page's stylesheets are written into the HTML, cut down to the rules that match an element on that page. That includes both themes and every screen width. The full stylesheets load later, at low priority. That made every page's HTML 10 to 13 KB lighter after compression, and a blog post went from 51 KB to 39 KB. The first paint now needs only the HTML, with no stylesheet request in the way.</p>

            <h3 id="fonts">5. Cut the fonts down and let them be optional</h3>
            <p>Our two main web fonts are cut to the 117 characters the site uses. That leaves Inter at 24 KB and Syne at 19 KB, and both are preloaded. Since 24 October 2026 they load with <code>font-display: optional</code>. If a font has not arrived within about 100 milliseconds, the page keeps the fallback for that page view instead of swapping it in. The fallback fonts are resized to match the real ones, so a line wraps at the same place in both. With <code>swap</code>, a heading that re-wrapped when the real font landed became a new, later largest paint. Our live mobile scores then moved between 92 and 99 from run to run.</p>

            <h3 id="lazy-layout">6. Do not lay out what nobody can see yet</h3>
            <p>We measured 70 to 95 milliseconds for the first layout of a long page on a desktop processor. Lighthouse slows the processor down further for its phone test. On phones, the prerender marks every block that starts more than 1,100 pixels down the page. Each one gets <code>content-visibility: auto</code>, which is a CSS property that lets the browser skip off-screen work, with its measured height. As a result, the browser skips laying it out until the reader scrolls near it. The app carries the same marks over when it takes over the page, so React's first render is not one long task either.</p>

            <h3 id="sitemaps-and-markdown">7. Build the sitemap and Markdown copies from the same route list</h3>
            <p>The route list is the single source for both jobs. It drives the snapshots and also writes the sitemaps, so a page cannot be in one and missing from the other. Each address gets a <code>lastmod</code> from the date its source file last changed in git, or for a post the date it was last really updated. We leave out <code>priority</code> and <code>changefreq</code>, which Google's <a href="https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap" target="_blank" rel="noopener noreferrer">guide to building a sitemap</a> says it ignores.</p>
            <p>Markdown is a plain text format that AI tools read easily. Since 21 October 2026 the same pass also saves a Markdown copy of each indexable page's main content, linked from the page's head. It also writes one file with the full text of our content pages. That is for AI tools and agents that read text rather than pages, and our guide on <Link to="/blogs/optimize-content-for-llms">how to optimize content for LLMs</Link> covers the writing side. If you are weighing whether to let AI crawlers in at all, our <Link to="/blogs/ai-crawler-blocking-study">study of which sites block AI crawlers</Link> shows what other sites decided.</p>

            <h3 id="security-headers">8. Lock the scripts down</h3>
            <p>A Content-Security-Policy is the header that tells a browser which scripts may run. Static files on GitHub Pages cannot send their own security headers, so each page carries a strict policy in a <code>meta</code> tag. It lists a hash of each inline script and uses <code>strict-dynamic</code>, so only scripts those trusted ones add can run. This is part of the Best Practices score. It has a side effect, though. Any tool that injects its own script into the page is blocked and logs an error, and some of Cloudflare's optional features do that. So we keep those switched off.</p>

            <h2 id="rendering-options">Server-side rendering vs prerendering vs client-side rendering</h2>
            <p>According to Google's page on <a href="https://developers.google.com/search/docs/crawling-indexing/javascript/dynamic-rendering" target="_blank" rel="noopener noreferrer">dynamic rendering on Google Search Central</a>, dynamic rendering is only a workaround. Google recommends server-side rendering, static rendering or hydration instead:</p>
            <blockquote cite="https://developers.google.com/search/docs/crawling-indexing/javascript/dynamic-rendering">
                <p>"Dynamic rendering is a workaround and not a recommended solution, because it creates additional complexities and resource requirements."</p>
                <p><cite>Google Search Central</cite>, <a href="https://developers.google.com/search/docs/crawling-indexing/javascript/dynamic-rendering" target="_blank" rel="noopener noreferrer">Dynamic rendering as a workaround</a>.</p>
            </blockquote>
            <p>Here is how the main options compare for a React site.</p>
            <div className="blog-table" role="region" aria-label="Rendering options for a React site" tabIndex={0}>
                <table>
                    <caption>Rendering options for a React site</caption>
                    <thead>
                        <tr><th scope="col">Option</th><th scope="col">What the crawler gets first</th><th scope="col">Good for</th><th scope="col">Cost</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Client-side rendering only</th><td>An empty shell</td><td>Apps behind a login</td><td>Weak for search and AI tools</td></tr>
                        <tr><th scope="row">Prerendering at build time (static rendering)</th><td>Full HTML per route</td><td>Marketing sites and blogs whose content changes when you deploy</td><td>A build step; pages are only as fresh as the last build</td></tr>
                        <tr><th scope="row">Server-side rendering</th><td>Full HTML per request</td><td>Stores and pages with prices, stock or user-specific content</td><td>A server or edge functions to run and pay for</td></tr>
                        <tr><th scope="row">Server or static rendering with hydration</th><td>Full HTML, then the app attaches to it</td><td>Most framework sites (Next.js, Nuxt, Gatsby)</td><td>The phone still downloads and runs the app's code</td></tr>
                        <tr><th scope="row">Dynamic rendering</th><td>HTML for bots, an app for people</td><td>Nothing new: Google calls it a workaround</td><td>Two versions of every page to keep in step</td></tr>
                    </tbody>
                </table>
            </div>
            <p>If you are starting from scratch, a framework with static or server rendering built in saves you from writing a prerender script. If you already have a working client-rendered React app, as we did, a prerender step gets you most of the search benefit without a rewrite. The trade-off is a build step to maintain. Either way, the speed work in the steps above still applies, and it is the best practice we would follow on any framework.</p>

            <h2 id="check-your-site">How to check your own React site</h2>
            <ol>
                <li>Fetch a page without JavaScript, with <code>curl</code> as above or with your browser's "view source". If the heading and main text are not there, crawlers that do not run JavaScript see an empty page.</li>
                <li>Check that the title, description, canonical and robots tag are in that same source, and that the canonical is the page's own address.</li>
                <li>Open an address that does not exist. It should answer with a 404 status, or at least carry a <code>noindex</code> tag.</li>
                <li>In Google Search Console, run URL Inspection on a few pages and compare the rendered HTML with what you expect.</li>
                <li>Run Lighthouse on a production build, not on the development server, and look at what the page loads before its largest paint.</li>
                <li>Check your Core Web Vitals field data for phones, which is what Google uses, rather than one lab test.</li>
            </ol>
            <p>Our free <Link to="/tools/rankguru">on-page checker</Link> is a tool that reads a page's HTML the way a crawler does and lists what is missing. For a full review, our <Link to="/blogs/free-seo-audit-how-it-works">free SEO audit</Link> covers the technical side and more.</p>
            <p>We build websites and web apps in React and other frameworks, prerendered or server-rendered depending on the job. See our <Link to="/services/website-design-development">website design and development service</Link> for new builds, or our <Link to="/services/seo-services">SEO service</Link> if you have a React site that is not being found.</p>

            <h2 id="questions">Frequently asked questions</h2>
            <h3 id="q-react-bad">Is React bad for SEO?</h3>
            <p>React is a JavaScript library, and it is not bad for SEO by itself. The problem is an empty HTML shell. Google renders JavaScript in a second pass, and a December 2024 Vercel study found that none of the major AI crawlers it measured ran JavaScript. Send real HTML for every public page and React ranks like any other site.</p>
            <h3 id="q-prerendering">What is prerendering?</h3>
            <p>Prerendering is running a client-side app at build time and saving each page as static HTML, as the web.dev guide to rendering describes. Our build saves every route of ndcompany.in this way in a real Chrome. Every crawler gets full text on the first fetch, and the page still scores 100 on Lighthouse in 2026.</p>
            <h3 id="q-google-js">Does Google run JavaScript?</h3>
            <p>Yes. According to Google Search Central, Googlebot queues every page that answers with a 200 status for rendering, unless a robots tag tells it not to index the page. A headless Chromium then runs the JavaScript once Google has the resources. The wait is often a few seconds in 2026, but it can take longer.</p>
            <h3 id="q-nextjs">Next.js vs a plain React app: which is better for SEO?</h3>
            <p>Next.js renders pages on the server or at build time, so crawlers get HTML without extra work. A plain React app needs a prerender step to match it. Speed is a separate question: in October 2026, <a href="https://httparchive.org/reports/techreport/tech?tech=ALL,React,Next.js,Gatsby,Vue.js,Nuxt.js,Angular&geo=ALL&rank=ALL" target="_blank" rel="noopener noreferrer">HTTP Archive</a> showed 37% of Next.js sites passing Core Web Vitals on phones worldwide, against 44% of React sites.</p>
            <h3 id="q-ai-crawlers">Do AI crawlers run JavaScript?</h3>
            <p>Most do not. Vercel's December 2024 study found that none of the major AI crawlers it measured rendered JavaScript, including those of OpenAI, Anthropic and Perplexity. An AI tool that reads only the HTML of a client-rendered page gets an empty shell, so it has nothing to quote from that page.</p>

            <h2 id="methodology">Our methodology</h2>
            <p>We pulled the framework figures from the HTTP Archive Technology Report API on 30 November 2026. The rows cover React, Next.js, Gatsby, Vue.js, Nuxt.js, Angular and all websites, worldwide and in the United States, for October 2026. The pass rate is the share of each technology's websites whose real Chrome visits on phones were good for LCP, INP and CLS. Our own site's figures come from Lighthouse runs on production builds of ndcompany.in, which we measured as we made each change.</p>
            <h3 id="limitations">Limitations of this data</h3>
            <p>HTTP Archive counts a site in the October 2026 data under every technology it detects, so Next.js and Gatsby sites also count as React, and Nuxt sites as Vue. A site with one React widget counts as React too. The pass rates also reflect hosting and build quality, not the framework alone. Although our Lighthouse scores come from lab runs, real visitors' devices vary, which is why the field data above matters.</p>
        </>
    );
}
`;export{e as default};