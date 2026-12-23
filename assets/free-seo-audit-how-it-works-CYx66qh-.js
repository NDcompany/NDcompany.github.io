var e=`import { Link } from 'react-router-dom';
import { Callout, Figure } from '../../components/post';

const SHOT = '/assets/blog/free-seo-audit-how-it-works';

export default function Post() {
    return (
        <>
            <p>Our <Link to="/free-seo-audit">free SEO audit</Link> works in five steps. You send a short form with your name, email address, website and preferred language. Our tool checks that your email address can receive mail and that your website is safe to visit. Our audit tool then opens your homepage and up to nine more pages in a real browser, runs technical, on-page, link, structured data, speed and design checks, and ranks what it finds. You get a PDF report in English, Bengali or Hindi by email within 5 working days. It costs nothing, and asking for one does not commit you to anything.</p>
            <p>We built the tool ourselves, and this post shows how it works from the day your request arrives to the day the report reaches your inbox: what it reads, what it skips, how it scores your site and what happens to your details afterwards. The dashboard screenshots come from a demo copy of the tool, and the report pages are from a report on our own website, so no one else's request appears in them.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>The form asks for four things: your name, email address, website and the language you want the report in.</li>
                    <li>Before anything is read from your site, we check that your email address can receive mail and look your website up on public lists of phishing and other unsafe sites.</li>
                    <li>The audit reads only public pages: the homepage, up to nine more, and your sitemap, robots.txt and llms.txt. Each page is opened in a real browser on a phone-sized and a computer-sized screen.</li>
                    <li>Speed results come from Google's own PageSpeed Insights, for every page we read, on a phone and on a computer.</li>
                    <li>The report adds a design and conversion check with a predicted attention map, and our own Google Discover and AI search readiness scores.</li>
                    <li>An AI model helps write the summary and the design advice from the findings alone. It never sees your name or email address.</li>
                </ul>
            </Callout>

            <h2 id="what-the-free-seo-audit-is">What is our free SEO audit?</h2>
            <p>An SEO audit is a check of the things that decide whether search engines can find, read and show your pages, and whether people who land on them get a fast, clear page. Ours is a free check with a fixed, published scope. Its <Link to="/free-seo-audit-conditions">conditions</Link> set out what it covers: your homepage and up to nine more pages, your sitemap, robots.txt and llms.txt files, and a short written summary of the fixes that matter most.</p>
            <p>It is meant for business owners who want a straight answer to "what is wrong with my site, and what should I fix first?" without a sales call first. The report is yours to keep. You can fix things yourself, hand it to your developer, or ask us for a quote.</p>

            <Figure
                src={\`\${SHOT}/dashboard-stages.webp\`}
                width={1280}
                height={1495} inline={{ src: '/assets/blog/free-seo-audit-how-it-works/dashboard-stages-detail.webp', width: 588, height: 260, copies: [480] }} mobile={{ src: '/assets/blog/free-seo-audit-how-it-works/dashboard-stages-detail-m.webp', width: 282, height: 230 }}
                copies={[480, 640]}
                alt="The pipeline page of the audit dashboard: four counters at the top, then nine numbered stages, in line, email check with its mail server lookup and delivery check, safety check, read website, find issues, write report, send email, delivered and follow-ups, with notes where a row continues on the next line, and needs you, declined and failed as exits at the bottom"
                caption="The pipeline in our private audit dashboard. Every request moves through these nine numbered stages, and any stage can stop it. Taken from an empty demo copy, so every count is zero. A detail; open it for the full page."
            />

            <h2 id="how-to-ask">How to ask for a free website SEO audit</h2>
            <p>Use the Free SEO Audit button that sits on every page of this site. The form asks for:</p>
            <ul>
                <li>Your name, so the report and the email are addressed to you.</li>
                <li>Your email address, where the report goes.</li>
                <li>Your website. You can type it as example.com; the form adds the https:// for you.</li>
                <li>Your preferred language: English, Bengali or Hindi. The whole report is written in it.</li>
            </ul>
            <p>Two tick boxes follow. The first is required: you confirm that you own or manage the website. We ask because a report about someone else's site, sent to a stranger, helps nobody, and the audit is only for businesses and adults aged 18 or over. The second is optional and starts unticked: occasional SEO tips and offers. Leave it empty and you get the report, our offer in the same email and at most two follow-ups about that offer, nothing more.</p>
            <p>A bot check runs in the background when you send the form, and requests that look like spam wait for a person instead of going through. When your request is saved you see a thank-you message, and the 5 working days start. Our working days are Monday to Saturday.</p>

            <h2 id="safety-checks">The checks before we read your site</h2>
            <p>Nothing is read from your website until two checks pass.</p>
            <p>First, your email address. According to our <Link to="/privacy">privacy policy</Link>, the tool looks up the public mail records of your address's domain: no email is sent for this check, and your provider's mail server is not contacted. It also checks how the address is written and flags throwaway addresses and likely typos. If the address cannot receive mail, we could never send you the report either, so we may decline the request before a single page of your site is read.</p>
            <p>Second, your website. The tool looks the site up on public lists of phishing and other unsafe websites. A listed site is declined and not visited. As it reads the pages, the tool also watches for signs that a site has been hacked or is posing as another business. If it sees any, the request is held, and one of our team looks at the site before deciding whether to carry on.</p>
            <p>We may also decline a request when the website does not answer, or when the same website had a free audit in the last 90 days. If we decline, we tell you by email when we can reach you.</p>

            <Figure
                src={\`\${SHOT}/dashboard-request.webp\`}
                width={1280}
                height={992} inline={{ src: '/assets/blog/free-seo-audit-how-it-works/dashboard-request-detail.webp', width: 616, height: 300, copies: [480] }} mobile={{ src: '/assets/blog/free-seo-audit-how-it-works/dashboard-request-detail-m.webp', width: 400, height: 210, copies: [320, 360] }}
                copies={[480, 640]}
                alt="One request in the audit dashboard for a made-up bakery website: a row of completed stages from in line to delivered, who asked, the report language, the checks showing the email looks valid, a company address and the website on no phishing list, and an audit result of 68 with scores for technical, on-page, indexing, speed, links and structured data"
                caption="One request from start to finish, with the email and safety checks and the scores. Sample data: the bakery, its owner and the email address are made up. A detail; open it for the full page."
            />

            <h2 id="pages-we-read">Which pages the audit reads, and how</h2>
            <p>The audit starts at your homepage and picks up to nine more pages from the links there and from your sitemap. It looks first for the pages that matter most to a business, such as services, products, prices and contact, then up to three of your recent blog posts if you have a blog. Links to files, such as images and PDFs, are never counted as pages.</p>
            <p>Each page is opened in a real browser that runs on our own server, with JavaScript switched on, once on a phone-sized screen and once on a computer-sized one. That matters because, in practice, many websites build part of a page with JavaScript after it loads, and a check that reads only the raw HTML can miss a title, a link or a whole menu. The report says how many of your pages were opened this way. If the browser cannot open a page, the tool reads that page's HTML the way a search engine's crawler first fetches it, so you still get a result. The browser runs only during an audit.</p>
            <p>It also fetches three files:</p>
            <ul>
                <li>robots.txt, which tells crawlers what they may visit (<a href="https://developers.google.com/search/docs/crawling-indexing/robots/intro" target="_blank" rel="noopener noreferrer">Google's introduction to robots.txt</a> explains it).</li>
                <li>Your sitemap, the list of pages you want search engines to find. A Google News sitemap is checked too.</li>
                <li>llms.txt, an optional file some AI tools read, proposed at <a href="https://llmstxt.org/" target="_blank" rel="noopener noreferrer">llmstxt.org</a>. The report mentions it, but never counts it as something Google ranks on.</li>
            </ul>
            <p>The audit never logs in and never reads anything behind a login. It reads only those few public pages and files.</p>

            <h2 id="what-we-check">What the SEO audit checks</h2>
            <p>The checks fall into seven areas. Each area gets a score out of 100, and the overall score weighs six of them as the table shows. The seventh, design and conversion, is shown on its own and does not move the overall score, because it is about what visitors do on the page, not whether search engines can find it.</p>
            <div className="blog-table" role="region" aria-label="What the free SEO audit checks" tabIndex={0}>
                <table>
                    <caption>The seven areas of the free SEO audit and their weight in the overall score</caption>
                    <thead>
                        <tr>
                            <th scope="col">Area</th>
                            <th scope="col">What it looks at</th>
                            <th scope="col">Weight</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <th scope="row">Technical</th>
                            <td>HTTPS, redirects, error pages, compression, the page language and its language versions, a favicon, robots.txt, the sitemap, tags that JavaScript changes after the page loads, and the technologies your site runs on, with a warning for a version that no longer gets updates</td>
                            <td>25%</td>
                        </tr>
                        <tr>
                            <th scope="row">On-page</th>
                            <td>Page titles, meta descriptions, headings, image alt text and sizes, the mobile viewport and social sharing tags</td>
                            <td>25%</td>
                        </tr>
                        <tr>
                            <th scope="row">Indexing</th>
                            <td>noindex tags and headers, pages blocked by robots.txt, canonical tags and errors in the sitemap</td>
                            <td>20%</td>
                        </tr>
                        <tr>
                            <th scope="row">Speed</th>
                            <td>Google PageSpeed Insights for every page we read, on a phone and on a computer, plus page size, slow responses and scripts that hold up the first paint</td>
                            <td>15%</td>
                        </tr>
                        <tr>
                            <th scope="row">Links</th>
                            <td>Broken internal links and internal links that redirect</td>
                            <td>10%</td>
                        </tr>
                        <tr>
                            <th scope="row">Structured data</th>
                            <td>Whether your pages carry structured data, whether it is valid and complete, and Organization data on the homepage</td>
                            <td>5%</td>
                        </tr>
                        <tr>
                            <th scope="row">Design and conversion</th>
                            <td>A clear button to act on in the first screen and whether it stands out, buttons and links big enough to tap, text big enough to read, layouts that overflow or overlap on a phone, a way to contact you, and accessibility problems</td>
                            <td>Shown on its own</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <p>Many of these checks come straight from Google's documentation. Google asks for a title on every page and warns against <a href="https://developers.google.com/search/docs/appearance/title-link" target="_blank" rel="noopener noreferrer">repeated or boilerplate text in titles</a>, and on descriptions it is just as plain:</p>
            <blockquote cite="https://developers.google.com/search/docs/appearance/snippet">
                <p>"Identical or similar descriptions on every page of a site aren't helpful when individual pages appear in search results."</p>
                <p><cite>Google Search Central</cite>, <a href="https://developers.google.com/search/docs/appearance/snippet" target="_blank" rel="noopener noreferrer">Control your snippets in search results</a></p>
            </blockquote>
            <p>Our <Link to="/blogs/technical-seo-checklist">technical SEO checklist</Link> covers the same ground in more depth if you want to understand each check.</p>
            <p>For speed, the tool asks Google's PageSpeed Insights to test every page it reads, once on a phone and once on a computer. According to <a href="https://developers.google.com/speed/docs/insights/v5/about" target="_blank" rel="noopener noreferrer">Google's PageSpeed Insights documentation</a>, it reports two kinds of data. Lab data from Lighthouse comes from a test run in a controlled setting, which is useful for finding the cause of a problem. Field data comes from real Chrome visitors over the previous 28 days, measured at the 75th percentile, and appears only when Google has enough of it for your site. A page passes Core Web Vitals when LCP is 2.5 seconds or less, INP 200 milliseconds or less and CLS 0.1 or less. The report shows both kinds of data and labels them as Google's, and says so plainly when Google has no real-visitor data for your site. Our guide to <Link to="/blogs/core-web-vitals-explained">Core Web Vitals</Link> explains what those three measures mean.</p>

            <Figure
                src={\`\${SHOT}/dashboard-audit-result.webp\`}
                width={1280}
                height={1261} inline={{ src: '/assets/blog/free-seo-audit-how-it-works/dashboard-audit-result-detail.webp', width: 616, height: 880, copies: [480] }} mobile={{ src: '/assets/blog/free-seo-audit-how-it-works/dashboard-audit-result-detail-m.webp', width: 400, height: 285, copies: [320, 360] }}
                copies={[480, 640]}
                alt="The audit result for our own website in the dashboard: an overall score of 100, a findings by severity chart with two info notes, a crawl summary showing 10 pages read and 10 opened in a browser in 68 seconds, gauges for technical, on-page, indexing, speed, links, structured data and design, and two search readiness gauges for Google Discover and AI search, each marked as our own score, not a Google score"
                caption="The result block of an audit of our own website: the overall score, the seven area scores and the two readiness scores. A detail; open it for the full page."
            />

            <h3 id="design-and-conversion">Design and conversion, with a predicted attention map</h3>
            <p>Because each page is opened on a phone-sized and a computer-sized screen, the tool can measure what a visitor sees first: where the buttons are, how much they stand out from the page, how big the text and tap targets are, and whether anything overlaps or runs off the side of a phone screen. It also runs an automatic accessibility check on each page, so problems such as low-contrast text or buttons without names show up.</p>
            <p>From the first screen of your homepage it draws a predicted attention map: warmer colours where a visitor's eye is likely to land first, judged from the size, contrast and position of each thing on the screen. That said, it is a prediction, not data about real visitors, and the report says so beside every map. An AI model then turns the measured design findings into a few plain suggestions, such as where a button could go and what it could say. It works from the measurements alone.</p>

            <Figure
                src={\`\${SHOT}/dashboard-design.webp\`}
                width={1280}
                height={1174} inline={{ src: '/assets/blog/free-seo-audit-how-it-works/dashboard-design-detail.webp', width: 680, height: 725, copies: [480, 640] }} mobile={{ src: '/assets/blog/free-seo-audit-how-it-works/dashboard-design-detail-m.webp', width: 540, height: 631, copies: [320, 360, 480] }}
                copies={[480, 640]}
                alt="The design and conversion card for our own homepage: predicted attention maps over a phone screenshot and a computer screenshot, labelled predicted attention, not real visitor data, with warm colours over the heading and the main button, followed by written advice, a short list of what to change first and two suggestions for button placement and wording"
                caption="The design and conversion check on our own homepage. The colours are a prediction from the page's layout, not visitor data. A detail; open it for the full page."
            />

            <h3 id="readiness-scores">Google Discover and AI search readiness</h3>
            <p>Two more scores sit beside the area scores. Both are our own, built from a short list of checks, and neither is a Google score.</p>
            <ul>
                <li>Google Discover readiness looks at what Google's <a href="https://developers.google.com/search/docs/appearance/google-discover" target="_blank" rel="noopener noreferrer">guidance for Discover</a> asks for: permission for large image previews, large enough images, publication and update dates on articles, full publisher details, a feed, and recent dated content.</li>
                <li>AI search readiness looks at whether assistants such as ChatGPT, Claude, Gemini and Perplexity can read your site and know who is behind it: whether robots.txt lets their crawlers in, whether your content is in the page without JavaScript (not every crawler runs it), whether your business is linked to its profiles elsewhere, whether you have about, contact and privacy pages, and whether your articles name an author.</li>
            </ul>
            <p>The report also lists local search signals for businesses that serve a place: a click-to-call phone number on the homepage, business details with your address in the page code, opening hours, and a link to your Google Maps listing. The listing itself is outside the audit; our <Link to="/resources/google-business-profile-checklist">Google Business Profile checklist</Link> and <Link to="/blogs/google-business-profile-guide">Business Profile guide</Link> cover it.</p>

            <h2 id="how-findings-are-ranked">How findings are ranked and scored</h2>
            <p>Every check that fails becomes a finding with a severity: critical, high, medium or low. Suggestions that are worth knowing but do not count against you, such as most design advice, are marked info. For example, a homepage that tells Google not to index it is rated high; a heading that skips a level is rated low. Findings are sorted by severity first, then by how many pages they affect, so a problem on all ten pages comes before the same problem on one.</p>
            <p>The report explains the most important findings one by one: what is wrong, why it matters, how to fix it and a few example pages where we saw it. In contrast, the rest are listed more briefly. A recommended order of work closes the findings, so you know where to start.</p>
            <p>The overall score is our own measure, built from the six weighted area scores. It is not a Google score, and the report says so on its first page. Therefore, use it to compare your site with itself after you fix things, not with other sites.</p>

            <Figure
                src={\`\${SHOT}/dashboard-findings.webp\`}
                width={1280}
                height={805} inline={{ src: '/assets/blog/free-seo-audit-how-it-works/dashboard-findings-detail.webp', width: 664, height: 745, copies: [480, 640] }} mobile={{ src: '/assets/blog/free-seo-audit-how-it-works/dashboard-findings-detail-m.webp', width: 444, height: 260, copies: [320, 360] }}
                copies={[480, 640]}
                alt="The findings list for a sample audit, sorted by severity: two high findings, duplicate page titles across four pages and broken internal links on two, then medium findings for render-blocking scripts, missing image alt text, missing meta descriptions and sitemap errors, then two low ones; the first is open to show why it matters, the fix and four example pages"
                caption="Findings sorted by severity, then by the number of pages affected. Sample data from a made-up website. A detail; open it for the full page."
            />

            <h2 id="the-report">What is in the SEO audit report: a sample</h2>
            <p>The report is a PDF of about ten pages, kept under 1 MB so it reaches any inbox, attached to an email from an N&amp;D Co. address. In order, it contains:</p>
            <ol>
                <li>Your homepage on a computer, a tablet and a phone, your overall score and a short summary of what matters most.</li>
                <li>A score for each area, a chart of the problems by severity, and your Google Discover and AI search readiness.</li>
                <li>How every page we read looks on a computer and a phone, with its PageSpeed Insights score on each.</li>
                <li>The design and conversion page, with the predicted attention maps and what to change first.</li>
                <li>Your local search signals and the technologies we found on your site.</li>
                <li>The most important fixes, each with why it matters, the fix and example pages, then the recommended order of work.</li>
                <li>A page on how we could fix these for you, with links to the matching services and their starting prices. If you unsubscribed from our offers earlier, this page is left out.</li>
                <li>The scope and its limits: the pages we read, how many were opened in a browser, whether your sitemap, robots.txt and llms.txt were found, and what the report does not promise.</li>
            </ol>

            <Figure
                src={\`\${SHOT}/report-cover.webp\`}
                width={1280}
                height={1273} inline={{ src: '/assets/blog/free-seo-audit-how-it-works/report-cover-detail.webp', width: 885, height: 930, copies: [480, 640] }} mobile={{ src: '/assets/blog/free-seo-audit-how-it-works/report-cover-detail-m.webp', width: 600, height: 780, copies: [320, 360, 480] }}
                copies={[480, 640]}
                alt="The first page of a free SEO audit report on our own website, ndcompany.in: the N&D Co. logo, the homepage shown on a computer, a tablet and a phone, an overall SEO score of 100 out of 100 with a note that it is our own score and not a Google score, and a short summary of what matters most"
                caption="Page one of a report on our own website, with the homepage on three screen sizes and the overall score. The report number is blurred. A detail; open it for the full page."
            />

            <Figure
                src={\`\${SHOT}/report-scores.webp\`}
                width={1280}
                height={859} inline={{ src: '/assets/blog/free-seo-audit-how-it-works/report-scores-detail.webp', width: 760, height: 450, copies: [480, 640] }} mobile={{ src: '/assets/blog/free-seo-audit-how-it-works/report-scores-detail-m.webp', width: 370, height: 350, copies: [320, 360] }}
                copies={[480, 640]}
                alt="The scores page of the same report: bars for technical SEO, indexability, on-page SEO, links and images, structured data, performance and design and conversion, a donut chart of problems by severity, and cards for Google Discover readiness and AI search readiness, each explaining that it is our own score"
                caption="Scores by area, problems by severity and the two readiness scores. A detail; open it for the full page."
            />

            <Figure
                src={\`\${SHOT}/report-speed.webp\`}
                width={1280}
                height={1349} inline={{ src: '/assets/blog/free-seo-audit-how-it-works/report-speed-detail.webp', width: 556, height: 345, copies: [480] }} mobile={{ src: '/assets/blog/free-seo-audit-how-it-works/report-speed-detail-m.webp', width: 486, height: 345, copies: [320, 360, 480] }}
                copies={[480, 640]}
                alt="The speed page of the same report: a table of every page checked with its PageSpeed Insights performance score on a computer and on a phone, and a bar chart comparing the two for each page"
                caption="Every page's PageSpeed Insights score on a computer and on a phone. A detail; open it for the full page."
            />

            <p>The summary at the top, the design advice and the page about our services are drafted by an AI model, run on our own server or by an AI provider. It works from the audit's findings and your public pages only; it never receives your name, your email address or anything else you typed into the form. The tool checks each draft against rules before it goes into the PDF: what it says must match a finding, it may name only our real services, it may not add links and it may not bring in numbers the findings do not contain. If no AI model is available, the report uses plain text built from the findings instead. Your name is added by the tool afterwards, outside the AI step.</p>

            <h2 id="tracking-your-request">How we keep track of your request</h2>
            <p>Every request lives in a private dashboard that only our team can open. It shows where each request is, which checks it passed, its score, the exact PDF that was sent and every email that went out. Each request also carries its deadline, so a report that is running late is easy to see. If something delays the report, we email you to say so.</p>
            <p>Most of the work is automatic. However, a person steps in when a request is held: a site that looks suspicious, a request that looks like spam, a site we audited recently or an email that could not be delivered.</p>

            <Figure
                src={\`\${SHOT}/dashboard-requests.webp\`}
                width={1280}
                height={868} inline={{ src: '/assets/blog/free-seo-audit-how-it-works/dashboard-requests-detail.webp', width: 635, height: 645, copies: [480] }} mobile={{ src: '/assets/blog/free-seo-audit-how-it-works/dashboard-requests-detail-m.webp', width: 410, height: 645, copies: [320, 360] }}
                copies={[480, 640]}
                alt="The requests list in the audit dashboard: eight made-up websites with first names and initials, each with a status such as delivered, reading the website, finding issues, checking site safety, waiting in line or writing the PDF, a score for the delivered ones, the report language, the deadline and when it was received"
                caption="The requests list, with each request's status, language and deadline. Sample data: every website and name is made up. A detail; open it for the full page."
            />

            <h2 id="your-details">What happens to your details</h2>
            <p>We use your name, email address, website and language to prepare and send the report and our offer, and to reply to you. Our <Link to="/privacy">privacy policy</Link> covers the details; in short:</p>
            <ul>
                <li>Your request is kept for 24 months after it arrives, then deleted, unless you become a client. You can ask us to delete it sooner.</li>
                <li>Each request and report is stored encrypted with a key of its own. Deleting a request destroys its key, so within 30 days its backups can no longer be read either.</li>
                <li>The copy in the online inbox the form writes to is cut down to its number, dates and status 30 days after the request is finished.</li>
                <li>Every email has a one-click unsubscribe link. After you unsubscribe, we send you no more offers, follow-ups or tips. If you ask for another audit later, you get the report without an offer.</li>
                <li>AI models see your public pages and the audit's findings, never your name or email address.</li>
            </ul>

            <h2 id="audit-vs-checker">Free SEO audit report vs instant SEO checker</h2>
            <p>The trade-off is time. Compared to an instant checker, which scores one page in a few seconds, the report takes up to 5 working days and goes further. It reads up to 10 pages, runs PageSpeed Insights on phone and computer for each one, checks your sitemap, robots.txt and llms.txt, ranks the findings by how serious they are and adds a written summary of what to fix first. You keep it as a PDF and can hand it to whoever builds your site. For a quick score on one page right now, our free <Link to="/tools/rankguru">RankGuru</Link> runs in your browser.</p>

            <h2 id="what-it-does-not-do">What the free audit does not do</h2>
            <p>It does not promise results. According to our <Link to="/free-seo-audit-conditions">conditions for the free audit</Link>, the report is a general review:</p>
            <blockquote cite="https://ndcompany.in/free-seo-audit-conditions">
                <p>"The report describes what our checks found on the day they ran. It is a general review, not a promise of search rankings, traffic or sales, and not legal or security advice."</p>
                <p><cite>N&amp;D Co.</cite>, <Link to="/free-seo-audit-conditions">Free SEO audit conditions</Link></p>
            </blockquote>
            <p>It also has limits of scope:</p>
            <ul>
                <li>It reads ten pages at most. A large site or online store can have problems on pages we did not read.</li>
                <li>It does not research keywords or check the links other sites point at yours. It looks at a competitor only if you name one on the form, and then shows just that site's scores beside yours.</li>
                <li>Its attention maps are predictions from your page's layout, not recordings of real visitors.</li>
                <li>It does not see inside your Google Search Console, which shows how Google itself indexes your site. Our checklist explains <Link to="/blogs/technical-seo-checklist">how to set up Search Console</Link> with the business as owner.</li>
            </ul>

            <h2 id="methodology">Our methodology</h2>
            <p>We wrote this guide from our own audit tool and the pages that bind us. The dashboard screenshots come from a demo copy of the tool with made-up requests, and the report pages from the report the tool made when we tested it on our own website. On 5 December 2026 we read 3 pages line by line, our <Link to="/free-seo-audit">free SEO audit page</Link>, its conditions and our privacy policy, and took out any promise here that they do not make. The Google lines quoted above were read again the same day.</p>

            <h3 id="limitations">Limitations of this guide</h3>
            <p>The tool changes as we improve it, so a check, a score weight or a page of the report may differ from what you see here. The conditions page in force on the day you send the form is what applies. The screenshots show sample and demo data, never another person's request.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="is-it-free">Is the free SEO audit really free?</h3>
            <p>Yes. You pay nothing and add no card. The email with your report includes an offer for our services and up to two follow-ups about it, and every email has an unsubscribe link you can use at any time.</p>
            <h3 id="how-long">How long does the free SEO audit take?</h3>
            <p>The report reaches you within 5 working days of your request. Our working days are Monday to Saturday. If something delays it, we email you to say so, and the PDF still comes from an N&amp;D Co. address.</p>
            <h3 id="what-you-need">What do you need from me?</h3>
            <p>Your name, email address, website and the language you want the report in: English, Bengali or Hindi. You also confirm that you own or manage the website. We never ask for a login or a password.</p>
            <h3 id="competitor">Can the audit compare my website with a competitor?</h3>
            <p>Yes, one. Name a competitor's website on the form and the report shows its scores beside yours. We read only that site's public pages, show only its scores and never contact that business.</p>
            <h3 id="who-can-ask">Who can ask for a free SEO audit?</h3>
            <p>Businesses, and adults aged 18 or over, who own or manage the website they name. We audit each website once every 90 days and may decline a request we cannot reach, a site that is unsafe to visit, or one that looks like spam.</p>

            <p>If the report shows more than you want to fix yourself, our <Link to="/services/seo-services">SEO services</Link> start from the same findings, and we put the scope and price in writing before any work begins.</p>
        </>
    );
}
`;export{e as default};