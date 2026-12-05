var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>Most US small business websites fail basic accessibility checks. In November 2026 we tested the homepages of 385 independent restaurants, cafes, dentists, law firms and hair salons in five US cities with axe-core, the open-source engine that, according to <a href="https://developer.chrome.com/docs/devtools/accessibility/reference" target="_blank" rel="noopener noreferrer">Google's Chrome DevTools documentation</a>, powers the Lighthouse panel in Chrome. 335 of the 385 (87%) had at least one failure that axe rates serious or critical for people with disabilities. Dentists fared worst, at 65 of 68 sites (96%). The most common problem was text with too little contrast against its background, on 232 sites (60%).</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>335 of 385 homepages (87%) had at least one serious or critical failure of a WCAG 2.0, 2.1 or 2.2 level A or AA rule. 340 (88%) failed at least one rule of any impact, and the median site failed 2 rules.</li>
                    <li>By industry: dentists 96%, hair salons 93%, cafes 86%, law firms 83% and restaurants 79%.</li>
                    <li>Low contrast text was on 60% of sites, links with no readable name on 45%, images with no text alternative on 15% and untitled embedded frames, such as maps and booking widgets, on 15%.</li>
                    <li>Automated tools find only part of the problems. Deque, which makes axe-core, says it finds on average 57% of WCAG issues. A site with no failures in our test may still have others.</li>
                </ul>
            </Callout>

            <p>If you are planning a new site or a rebuild, our guide to <Link to="/blogs/small-business-website-cost">what a small business website costs</Link> puts accessibility next to the other things you pay for.</p>

            <h2 id="how-we-did-it">Our methodology</h2>
            <p>We drew the sample from <a href="https://www.openstreetmap.org/" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>, the open map that anyone can edit. For each of five cities (Austin, Texas; Denver, Colorado; Columbus, Ohio; Portland, Oregon; and Atlanta, Georgia) we asked for every place inside the city boundary tagged as a restaurant, cafe, dentist, lawyer's office or hairdresser that lists a website. We left out places with a brand tag, which OpenStreetMap uses to mark chains, so the sample leans towards independent businesses. We removed duplicate websites, then drew up to 20 sites at random for each city and industry, with a fixed seed so the draw can be repeated.</p>
            <p>That gave 492 websites. On 6 November 2026 (US time) we opened each homepage once in Google Chrome, at a desktop window size of 1280 by 800 pixels, waited for the page to load plus 2 seconds, and ran axe-core 4.14.0 with its rules for WCAG 2.0, 2.1 and 2.2 at levels A and AA. We recorded only the failures axe is certain about.</p>
            <p>385 homepages loaded and could be tested. The other 107 could not be read: 33 domains (7% of the 492) no longer exist at all, and the rest refused our test browser, returned an error page or timed out. Every figure below is a share of the 385 readable sites.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We opened each public homepage once, on 6 November 2026, and read nothing behind it. We did not log in, fill in forms, click anything or contact any of the 492 businesses. Our test browser was set to allow the test script on pages whose security settings would otherwise block an added script, which changes nothing on the site itself. Sites are numbered, not named, in our CSV, and we do not share which number is which business.</p>
            <h3 id="limitations">Limitations of this data</h3>
            <p>We tested one page per site, the homepage, on a desktop screen, once. OpenStreetMap only lists businesses someone has mapped, and not every chain carries a brand tag. With 62 to 89 sites per city and 68 to 83 per industry, a difference of a few points between two groups is not meaningful. And axe reports only what code can check, which we come back to below.</p>
            <p>The 95% confidence intervals below are worked out from the rows of our study's CSV, with the Wilson score method for shares and the ordered counts for the median. 87% of homepages had a serious or critical failure (83% to 90%), and 88% failed a rule of any impact (85% to 91%). Dentists were at 96% (88% to 99%) and restaurants at 79% (69% to 87%), so those two do differ. Low contrast text was on 60% of sites (55% to 65%) and links with no readable name on 45% (40% to 50%). The median site failed 2 rules (2 to 2).</p>

            <h2 id="headline">How accessible are US small business websites?</h2>
            <p>Most US small business websites are not accessible, by the checks a machine can run. 335 of the 385 homepages (87%) failed at least one rule that axe rates serious or critical, the two highest of axe's four ratings (minor, moderate, serious, critical) of how much a problem affects people with disabilities. Counting every impact level, 340 sites (88%) failed at least one rule. Only 45 of 385 passed every automated check, and passing those checks does not mean a page is accessible.</p>
            <p>The median site failed 2 different rules, and a single rule can fail on many elements of the same page.</p>
            <p>For comparison, according to <a href="https://webaim.org/projects/million/" target="_blank" rel="noopener noreferrer">WebAIM's February 2026 scan of the top one million homepages</a>, with a different tool and a different set of checks, 95.9% of home pages had detectable WCAG 2 failures, with low contrast text the most common at 83.9%. The two numbers are not directly comparable, but they point the same way, and both put contrast first.</p>

            <h2 id="by-industry">Which industries have the least accessible websites?</h2>
            <p>In our sample, dentists had the least accessible homepages: 65 of 68 (96%) had a serious or critical failure, followed by hair salons at 93%. Restaurants did best, and still 79% failed.</p>
            <Chart
                type="bar"
                unit="%"
                title="US small business homepages with at least one serious or critical accessibility failure, by industry"
                data={[
                    ['Dentists (68 sites)', 96],
                    ['Hair salons (81 sites)', 93],
                    ['Cafes (83 sites)', 86],
                    ['Law firms (75 sites)', 83],
                    ['Restaurants (78 sites)', 79],
                ]}
                source="N&D Co. study of 385 US small business homepages, axe-core 4.14.0, 6 November 2026"
                note="Share of readable homepages in Austin, Denver, Columbus, Portland and Atlanta with at least one WCAG 2.0, 2.1 or 2.2 A or AA failure that axe rates serious or critical. Chains left out."
            />
            <p>Our data cannot say why. Every industry we tested is far from clean, though, so no business should assume its site is fine because its customers are local or the site is simple.</p>
            <p>By city the spread in our sample was narrower: Portland 91% (71 of 78), Austin 91% (81 of 89), Denver 86% (66 of 77), Atlanta 84% (66 of 79) and Columbus 82% (51 of 62).</p>

            <h2 id="most-common-failures">What are the most common WCAG errors on small business websites?</h2>
            <p>On the 385 homepages in our sample, the most common failure was low contrast text (60% of sites), followed by links that a screen reader cannot name (45%). The chart shows the ten rules that failed most often, as a share of the 385 sites. A site can fail several.</p>
            <Chart
                type="bar"
                unit="%"
                title="Most common accessibility failures on 385 US small business homepages, share of sites"
                data={[
                    ['Low contrast text', 60],
                    ['Unnamed links', 45],
                    ['Images missing alt text', 15],
                    ['Untitled embedded frames', 15],
                    ['Tap targets too small', 14],
                    ['Zoom turned off', 13],
                    ['Label and name mismatch', 9],
                    ['Links marked by colour', 6],
                    ['Page language not set', 6],
                    ['Controls nested inside controls', 6],
                ]}
                source="N&D Co. study of 385 US small business homepages, axe-core 4.14.0, 6 November 2026"
                note="axe-core rule ids, in order: color-contrast, link-name, image-alt, frame-title, target-size, meta-viewport, label-content-name-mismatch, link-in-text-block, html-has-lang, nested-interactive."
            />

            <h2 id="what-each-means">What each failure means and how to fix it</h2>
            <p>Many of these are a one-line change to the page's HTML or a setting in the theme. The table names each axe rule, the WCAG success criterion it tests (from <a href="https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md" target="_blank" rel="noopener noreferrer">axe-core's rule descriptions</a>), how many sites failed it and what to change.</p>
            <div className="blog-table" role="region" aria-label="Most common accessibility failures, what they mean and how to fix them" tabIndex={0}>
                <table>
                    <caption>Eleven of the most common failures on 385 US small business homepages</caption>
                    <thead>
                        <tr>
                            <th scope="col">Failure (axe rule)</th>
                            <th scope="col">Sites</th>
                            <th scope="col">What it means</th>
                            <th scope="col">How to fix it</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <th scope="row">Low contrast text (color-contrast, WCAG 1.4.3)</th>
                            <td>232 (60%)</td>
                            <td>Text is too pale against its background for people with low vision to read.</td>
                            <td>Darken the text or the background until the ratio is at least 4.5:1, or 3:1 for large text.</td>
                        </tr>
                        <tr>
                            <th scope="row">Links with no readable name (link-name, 2.4.4 and 4.1.2)</th>
                            <td>173 (45%)</td>
                            <td>A screen reader announces "link" with nothing after it. Icon-only links, such as social media icons, and logo images without alt text inside a link cause it.</td>
                            <td>Give the link text, an alt attribute on the image inside it, or an aria-label such as "Our Instagram page".</td>
                        </tr>
                        <tr>
                            <th scope="row">Images with no text alternative (image-alt, 1.1.1)</th>
                            <td>57 (15%)</td>
                            <td>A blind visitor gets no description of a photo, menu or offer shown as an image.</td>
                            <td>Add alt text that says what the image tells a sighted visitor. Use alt="" for images that are only decoration.</td>
                        </tr>
                        <tr>
                            <th scope="row">Embedded frames with no title (frame-title, 4.1.2)</th>
                            <td>56 (15%)</td>
                            <td>A map, booking widget, video or review panel is announced only as "frame".</td>
                            <td>Add a title to the iframe, such as title="Map to our office".</td>
                        </tr>
                        <tr>
                            <th scope="row">Tap targets too small (target-size, 2.5.8)</th>
                            <td>55 (14%)</td>
                            <td>Buttons or links are small and close together, so people with limited hand control tap the wrong one.</td>
                            <td>Make each target at least 24 by 24 CSS pixels, or leave enough space around it.</td>
                        </tr>
                        <tr>
                            <th scope="row">Zoom turned off (meta-viewport, 1.4.4)</th>
                            <td>51 (13%)</td>
                            <td>The page stops visitors zooming in on phones. axe rates this moderate.</td>
                            <td>Remove user-scalable=no, or a low maximum-scale, from the page's viewport meta tag.</td>
                        </tr>
                        <tr>
                            <th scope="row">Visible label missing from the name (label-content-name-mismatch, 2.5.3)</th>
                            <td>33 (9%)</td>
                            <td>A button reads "Book now" on screen but has a different hidden name, so voice control users who say what they see get nothing.</td>
                            <td>Make the hidden name start with the visible words, or remove the aria-label.</td>
                        </tr>
                        <tr>
                            <th scope="row">Links shown by colour alone (link-in-text-block, 1.4.1)</th>
                            <td>25 (6%)</td>
                            <td>Links in a paragraph differ from the text around them only by colour, which colour-blind visitors may not see.</td>
                            <td>Underline links in body text.</td>
                        </tr>
                        <tr>
                            <th scope="row">Page language not set (html-has-lang, 3.1.1)</th>
                            <td>24 (6%)</td>
                            <td>Screen readers guess the language and may read English with the wrong pronunciation.</td>
                            <td>Add lang="en" (or your language) to the page's html tag.</td>
                        </tr>
                        <tr>
                            <th scope="row">Controls nested inside controls (nested-interactive, 4.1.2)</th>
                            <td>22 (6%)</td>
                            <td>A button sits inside a clickable card or another link, and screen readers may not announce it.</td>
                            <td>Keep each link or button separate, not inside another one.</td>
                        </tr>
                        <tr>
                            <th scope="row">Buttons with no name (button-name, 4.1.2)</th>
                            <td>16 (4%)</td>
                            <td>Icon-only buttons, such as menu, search or close, are announced only as "button".</td>
                            <td>Give the button text or an aria-label such as "Open menu".</td>
                        </tr>
                        <tr>
                            <th scope="row">Image elements with no name (role-img-alt, 1.1.1)</th>
                            <td>15 (4%)</td>
                            <td>An icon or graphic marked as an image has no description.</td>
                            <td>Add an aria-label that says what it shows, or remove the image role if it is decoration.</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <p>Contrast is the one to fix first. W3C's <a href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html" target="_blank" rel="noopener noreferrer">contrast minimum</a> asks for 4.5:1 for normal text and 3:1 for large text, about 24px or 18.5px bold. Text in a logo is exempt, but text colours chosen to match a brand are not. If you have brand guidelines, our guide to <Link to="/blogs/brand-style-guide">writing a brand style guide</Link> shows how to list approved text and background pairs once, so nobody has to test them again.</p>

            <h2 id="what-automated-tests-miss">What can automated accessibility testing not find?</h2>
            <p>Automated testing misses a large share of accessibility problems. According to the <a href="https://github.com/dequelabs/axe-core" target="_blank" rel="noopener noreferrer">axe-core project's own documentation</a>, it finds 57% of them on average:</p>
            <blockquote cite="https://github.com/dequelabs/axe-core">
                <p>With axe-core, you can find on average 57% of WCAG issues automatically.</p>
                <cite>axe-core README, Deque Systems</cite>
            </blockquote>
            <p>It also flags other elements as needing manual review because it cannot be certain. We counted only the failures it was certain about, so our 87% is a lower bound.</p>
            <p>A machine can see that an image has alt text, but not whether the text is right. It cannot tell whether a visitor can reach every link and button with the Tab key in a sensible order, whether a video's captions match what is said, whether a form explains its errors clearly, or whether the page still works when text is enlarged. According to the Department of Justice's <a href="https://www.ada.gov/resources/web-guidance/" target="_blank" rel="noopener noreferrer">guidance on web accessibility</a>, barriers like these include poor colour contrast, missing alt text, videos without captions, mouse-only navigation and inaccessible forms. The same page warns:</p>
            <blockquote cite="https://www.ada.gov/resources/web-guidance/">
                <p>A "clean" report does not necessarily mean everything is accessible.</p>
                <cite>US Department of Justice, Guidance on Web Accessibility and the ADA</cite>
            </blockquote>
            <p>WebAIM's own help pages say the same of its WAVE tool: <a href="https://wave.webaim.org/help" target="_blank" rel="noopener noreferrer">the absence of errors does not mean a page is accessible or compliant</a>. So a scan like ours, which ran 1 engine on 1 page per site, can show where problems are but never that a site has none.</p>
            <p>The 45 sites with no automated failures were not shown to be accessible, and the 335 with failures were not shown to be unusable. They had at least one problem that a machine can find in seconds.</p>

            <h2 id="what-the-law-says">What does the law say about website accessibility in the US?</h2>
            <p>US law expects businesses open to the public to make their websites accessible, but it sets no detailed technical standard for them. This section explains what official sources say. It is not legal advice, and we do not say whether any website meets the law. Ask a lawyer about your own business.</p>
            <p>Title III of the Americans with Disabilities Act covers businesses open to the public, which the law calls public accommodations. The Department of Justice's <a href="https://www.ada.gov/resources/web-guidance/" target="_blank" rel="noopener noreferrer">guidance on web accessibility and the ADA</a>, published in March 2022, says the ADA's requirements apply to all the goods, services, privileges or activities offered by public accommodations, including those offered on the web. The same page says the department "does not have a regulation setting out detailed standards", that businesses can currently choose how they will make their online offerings accessible, and that existing technical standards, including WCAG, "provide helpful guidance".</p>
            <p>In April 2024 the department published a rule with a fixed standard, but for a different group. Its <a href="https://www.ada.gov/resources/2024-03-08-web-rule/" target="_blank" rel="noopener noreferrer">fact sheet on the Title II web rule</a> says it applies to state and local governments and sets WCAG 2.1 level AA as the technical standard. After an interim final rule in April 2026, the fact sheet gives compliance dates of 26 April 2027 for governments serving 50,000 people or more and 26 April 2028 for smaller ones and special districts. That rule does not set a standard for private businesses, whose position is still the Title III guidance above.</p>
            <p>Our study tested WCAG rules, which is why we report failures of those rules and never "ADA compliance".</p>

            <h2 id="eu-accessibility-act">What about the European Accessibility Act?</h2>
            <p>The European Accessibility Act applies if you sell certain services to consumers in the EU. The <a href="https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/disability/union-equality-strategy-rights-persons-disabilities-2021-2030/european-accessibility-act_en" target="_blank" rel="noopener noreferrer">European Commission's page on the act</a> lists the services it covers, among them e-commerce and banking services. The act's own text, <a href="https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32019L0882" target="_blank" rel="noopener noreferrer">Directive 2019/882</a>, sets out who is in scope and the exemptions. A business outside the EU that sells online to EU consumers should check whether it is covered. Ask an adviser in the country you sell to.</p>

            <h2 id="check-your-own-site">How can a small business check its own website?</h2>
            <p>Start with the same kind of free automated check we ran, then test by hand. Three tools cover the first step:</p>
            <ul>
                <li><a href="https://wave.webaim.org/" target="_blank" rel="noopener noreferrer">WAVE</a>, from WebAIM. Type your page address on its site, or install its extension for Chrome, Firefox or Edge. The <a href="https://wave.webaim.org/extension/" target="_blank" rel="noopener noreferrer">extension</a> checks the page in your own browser and sends nothing to WAVE's server.</li>
                <li>The axe DevTools extension for Chrome, which Deque lists among its <a href="https://www.deque.com/axe/devtools/" target="_blank" rel="noopener noreferrer">free tools</a>. It runs the same axe-core engine we used.</li>
                <li><a href="https://developer.chrome.com/docs/lighthouse/overview" target="_blank" rel="noopener noreferrer">Lighthouse</a>, built into Chrome. Open your page, open DevTools, choose the Lighthouse tab and run a report. Its <a href="https://developer.chrome.com/docs/lighthouse/accessibility/scoring" target="_blank" rel="noopener noreferrer">accessibility score</a> is a weighted average of pass or fail audits, weighted by axe's impact ratings, and the manual checks it lists do not count towards the score. A score of 100 means the automated audits passed, and nothing more. The same report scores speed, which our guide to <Link to="/blogs/core-web-vitals-explained">Core Web Vitals</Link> explains.</li>
            </ul>
            <p>Then spend fifteen minutes doing what the tools cannot:</p>
            <ol>
                <li>Put the mouse away and press Tab through your homepage. Can you see where you are on every step, and reach the menu, phone number and booking button?</li>
                <li>Zoom the page to 200% on a computer and pinch to zoom on a phone. Does the text grow, and does anything get cut off?</li>
                <li>Read each image's alt text. Does it say what a sighted visitor would learn from the picture?</li>
                <li>Play any video muted. Are there correct captions?</li>
                <li>Fill in your contact or booking form with a mistake in it. Does the error say what went wrong, in words, not only in red?</li>
            </ol>
            <p>Check the pages that earn you money first: the homepage, booking or contact page, menu or services page and checkout. If you are briefing a designer or developer, write the target into the brief. Our guide to <Link to="/blogs/plan-a-business-website">planning a business website</Link> has a sample brief with WCAG 2.2 level AA and the contrast and tap target figures in it.</p>
            <h3 id="overlays-vs-fixes">Overlays vs fixes in the site</h3>
            <p>Some vendors sell overlays, scripts added to a site to find or fix problems. The Department of Justice calls automated checkers and overlays "helpful tools" and pairs that with its warning about clean reports. Colours, labels and alt text fixed in the site itself reach every visitor, with or without a script.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-share">How many small business websites are not accessible?</h3>
            <p>Most of them fail at least one check. In our November 2026 test of 385 US small business homepages, 87% had a serious or critical failure of a WCAG A or AA rule, and only 45 passed every automated check. Automated checks find only part of the problems.</p>
            <h3 id="q-common">What is the most common accessibility error on websites?</h3>
            <p>Low contrast text is the most common error. It was on 232 of the 385 homepages we tested (60%), followed by links with no readable name on 173 (45%). <a href="https://webaim.org/projects/million/" target="_blank" rel="noopener noreferrer">WebAIM's 2026 scan of a million homepages</a> also put low contrast first.</p>
            <h3 id="q-industry">Which small businesses have the least accessible websites?</h3>
            <p>Dentists did worst in our sample: 65 of 68 homepages (96%) had a serious or critical failure. Hair salons followed at 93%, cafes at 86% and law firms at 83%. Restaurants did best, and 79% of them still failed.</p>
            <h3 id="q-lighthouse">Does a Lighthouse accessibility score of 100 mean my site is accessible?</h3>
            <p>No. A score of 100 means the automated audits passed. Lighthouse weights its accessibility audits by axe's impact ratings, and the manual checks it lists do not count towards the score. Test with the keyboard, zoom and your forms as well.</p>
            <h3 id="q-ada">Is my website required to meet WCAG under the ADA?</h3>
            <p>The Department of Justice says the ADA applies to what businesses open to the public offer online, but it has no regulation with detailed standards for them. It calls WCAG helpful guidance. Ask a lawyer about your own business; we cannot advise on it.</p>

            <h2 id="data">The data</h2>
            <p>The rows for all 385 readable sites are in <a href="/assets/data/website-accessibility-2026.csv" download>a CSV file (website-accessibility-2026.csv)</a>: city, industry, whether the site had a serious or critical failure, how many rules it failed, and whether it failed each of nine common rules (color-contrast, link-name, image-alt, button-name, label, html-has-lang, frame-title, target-size and meta-viewport). Sites are numbered, not named, and we do not share which number is which business. We plan to repeat the study each year with the same method. For a similar check of businesses closer to home, see our study of <Link to="/blogs/kolkata-small-business-websites">901 Kolkata business websites</Link>.</p>

            <h2 id="how-to-cite">How to cite this study</h2>
            <p>Please cite it as: N&D Co., "How accessible are US small business websites? A study of 385 sites", November 2026, https://ndcompany.in/blogs/small-business-website-accessibility-study, with a link to this page. If you quote a single figure, give the base with it, for example "87% of 385 homepages tested with axe-core 4.14.0", and say that automated testing finds only part of accessibility problems.</p>

            <h2 id="how-we-can-help">How we can help</h2>
            <p>We are a brand and growth agency in Kolkata, India, working with clients in the US and abroad. Our <Link to="/services/website-design-development">website design and development</Link> page explains how we scope a new site or a rebuild in writing; if accessibility matters to you, ask for it in that scope by standard and level, and expect a manual check as well as an automated scan. To budget for a rebuild, try our <Link to="/tools/website-cost-calculator">website cost calculator</Link>. US businesses can read our <Link to="/locations/usa">page for clients in the USA</Link> for hours and payment (UK businesses, our <Link to="/locations/uk">page for clients in the UK</Link>), or our guide to <Link to="/blogs/outsource-web-development-india">outsourcing web development to India</Link>, and agencies that resell builds under their own name can see our <Link to="/white-label/web-development">white label web development</Link> page. We cannot tell you whether your site meets the ADA or any other law. Only a lawyer can do that.</p>
        </>
    );
}
`;export{e as default};