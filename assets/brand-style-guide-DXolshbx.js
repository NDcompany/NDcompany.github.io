var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>A brand style guide is the written rulebook for your logo, colours, fonts, images and words. It lets a freelancer, printer or agency make something that looks and sounds like your business without calling you to check. You use it by sending it with every brief and checking the finished work against it before you approve anything.</p>
            <p>A useful guide goes further than the logo and palette. It records the sizes platforms show your logo at, which colour pairs are readable as text, each font's licence and where the files live.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>Write rules people can follow without asking you: exact files, colour codes, font names and templates.</li>
                    <li>Approve only text colour pairs that pass <a href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html" target="_blank" rel="noopener noreferrer">WCAG's contrast minimum</a>: 4.5:1, or 3:1 for large text. The logo is exempt; text colours set by brand guidelines are not.</li>
                    <li>Make a square icon version of the logo: Google wants a <a href="https://developers.google.com/search/docs/appearance/favicon-in-search" target="_blank" rel="noopener noreferrer">square favicon</a>, and YouTube <a href="https://support.google.com/youtube/answer/10456525" target="_blank" rel="noopener noreferrer">renders channel pictures at 98 x 98 px</a>.</li>
                    <li>Record each font's source and licence, name fallbacks, and pick an Arabic font as carefully as the Latin one if you publish in Arabic.</li>
                    <li>Keep one dated version at one link, with one owner, and get the logo's copyright assigned to you in writing.</li>
                </ul>
            </Callout>

            <h2 id="what-a-style-guide-does">What is a brand style guide?</h2>
            <p>A brand style guide is the written half of a brand identity. Identity work settles the logo, palette and fonts; the guide travels with the files so those choices survive when a new freelancer, printer, developer or employee picks them up. Our piece on <Link to="/blogs/logo-vs-brand-identity">the difference between a logo and a brand identity</Link> explains where one ends and the other begins.</p>
            <p>Test each page with one question: could someone follow it without asking you? "Use our blue" fails. "Use #1F3A5F for text on white" passes.</p>

            <h3 id="about-the-23-percent-claim">Where the revenue figure comes from</h3>
            <p>The often repeated 23% figure is an average of guesses, not a measured result. It comes from a <a href="https://d2slcw3kip6qmk.cloudfront.net/marketing/press/webinar/The-Impact-of-Brand-Consistency-Report-New_Cover.pdf" target="_blank" rel="noopener noreferrer">2016 survey report by Demand Metric and Lucidpress</a>, where organisations with brand consistency problems estimated how much revenue would rise if their brand were always presented consistently. The report counts 234 qualified responses.</p>
            <p>We make no revenue claim for a guide. What we expect from one is fewer repeated questions and a standard to check work against.</p>

            <h2 id="public-examples">What do public style guides show?</h2>
            <p>Public style guides show that good rules name exact values and say where each one applies. Governments, health services and software companies publish theirs, which makes them good models. We read four on 5 December 2026 and note only what each page says.</p>
            <ul>
                <li>The UK's <a href="https://design-system.service.gov.uk/styles/colour/" target="_blank" rel="noopener noreferrer">GOV.UK Design System colour page</a> tells teams not to copy hex values, so the palette can change in one place. It names colours by job, such as focus, error and success.</li>
                <li>The same system's <a href="https://design-system.service.gov.uk/styles/typeface/" target="_blank" rel="noopener noreferrer">typeface page</a> says services on the service.gov.uk subdomain must use the GDS Transport font, and services publicly available on other subdomains use an alternative typeface. A font rule can depend on where the work appears.</li>
                <li>The <a href="https://service-manual.nhs.uk/design-system/styles/colour" target="_blank" rel="noopener noreferrer">NHS service manual's colour page</a> lists named colours such as blue (#005eb8) and admits "Not all combinations from our colour palette meet the minimum contrast." A guide should say which pairs are safe, not only list the palette.</li>
                <li>The <a href="https://designsystem.digital.gov/design-tokens/color/overview/" target="_blank" rel="noopener noreferrer">U.S. Web Design System</a> grades each colour from 0 (white) to 100 (black) and calls the difference between two grades the "magic number": 50 or more gives WCAG 2.0 AA contrast.</li>
            </ul>
            <blockquote cite="https://design-system.service.gov.uk/styles/colour/">
                <p>"Always use the GOV.UK colour palette."</p>
                <p><cite>GOV.UK Design System</cite>, <a href="https://design-system.service.gov.uk/styles/colour/" target="_blank" rel="noopener noreferrer">Colour</a></p>
            </blockquote>
            <p>None of these is a template for a small business, but each turns a taste into a rule someone else can apply.</p>

            <h2 id="logo-rules">Logo rules, and the sizes platforms show your logo at</h2>
            <p>The logo pages should show every approved version and say when to use each one: primary, stacked or compact, a square icon (the symbol or monogram alone), one colour and reversed.</p>
            <p>Define clear space with part of the logo, such as the height of one letter, so it scales. Set a minimum size in millimetres for print and pixels for screens, check it on a phone, and name the version that takes over below it. Show misuse as crossed-out pictures: stretched, recoloured, shadowed, on a busy photo. Our <Link to="/services/logo-design">logo design service includes stacked and icon-only versions</Link>.</p>

            <h3 id="logo-on-platforms">Where your logo appears online</h3>
            <p>Most places that show your logo online use a small square. These figures come from each platform's own documentation, read on 5 December 2026. They change, so date your copy too.</p>
            <div className="blog-table" role="region" aria-label="Logo and image sizes on Google, YouTube, LinkedIn and Facebook" tabIndex={0}>
                <table>
                    <caption>Logo and image sizes by platform, checked 5 December 2026</caption>
                    <thead>
                        <tr>
                            <th scope="col">Where</th>
                            <th scope="col">What the platform asks for</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <th scope="row">Google Search favicon</th>
                            <td><a href="https://developers.google.com/search/docs/appearance/favicon-in-search" target="_blank" rel="noopener noreferrer">Square (1:1), at least 8 x 8 px; larger than 48 x 48 px recommended</a></td>
                        </tr>
                        <tr>
                            <th scope="row">Google organisation logo</th>
                            <td><a href="https://developers.google.com/search/docs/appearance/structured-data/organization" target="_blank" rel="noopener noreferrer">At least 112 x 112 px, and it should look right on a purely white background</a></td>
                        </tr>
                        <tr>
                            <th scope="row">YouTube channel</th>
                            <td><a href="https://support.google.com/youtube/answer/10456525" target="_blank" rel="noopener noreferrer">Profile picture renders at 98 x 98 px; banner at least 2048 x 1152 px, with text and logos inside 1235 x 338 px</a></td>
                        </tr>
                        <tr>
                            <th scope="row">LinkedIn Page</th>
                            <td><a href="https://www.linkedin.com/help/linkedin/answer/a563309/image-specifications-for-your-linkedin-pages-and-career-pages" target="_blank" rel="noopener noreferrer">Logo 400 x 400 px recommended (268 x 268 px minimum), shown on light and dark backgrounds; a transparent logo sits on white</a></td>
                        </tr>
                        <tr>
                            <th scope="row">Links shared on Facebook</th>
                            <td><a href="https://developers.facebook.com/documentation/sharing/webmasters/images" target="_blank" rel="noopener noreferrer">1200 x 630 px for high-resolution screens; 600 x 315 px is the recommended minimum, both at 1.91:1</a></td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <p>So the guide needs a square icon that still reads at 98 px, and logo versions tested on white and on dark, because LinkedIn and Google choose the background.</p>

            <h2 id="colour-rules">Colour: exact values, print matches and contrast pairs</h2>
            <p>The colour pages should give each colour in HEX and RGB for screens, CMYK for print and a Pantone reference for spot colours, with rough proportions, so nobody builds a poster out of the accent.</p>
            <p>Screen, CMYK and spot colours never match exactly, so record which paper each print colour was chosen for, and ask for a printed proof before a large run. Our <Link to="/projects/iron-nerve-fitness">gym promotion creative for Iron Nerve Fitness</Link> uses only the red, white and black of the gym's badge, apart from the photo.</p>

            <h3 id="contrast-pairs">Approved text and background pairs</h3>
            <p>Text needs a contrast ratio of at least 4.5:1 against its background, and large text 3:1, according to <a href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html" target="_blank" rel="noopener noreferrer">WCAG 2.2</a>, the W3C's accessibility guidelines. Large means at least 18 point, or 14 point bold. Text in a logo or brand name has no contrast requirement, but W3C's explanation of the criterion closes the obvious loophole:</p>
            <blockquote cite="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html">
                <p>"Beyond logos and logotypes, text that has insufficient contrast due to corporate identity or brand guidelines is not exempted from the requirements of this criterion."</p>
                <p><cite>W3C</cite>, <a href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html" target="_blank" rel="noopener noreferrer">Understanding Success Criterion 1.4.3: Contrast (Minimum)</a></p>
            </blockquote>
            <p>Stand-alone icons, and the parts of a control that show where it is and what state it is in, need <a href="https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html" target="_blank" rel="noopener noreferrer">3:1 against neighbouring colours</a>. The same page says computed ratios are not rounded, so 2.999:1 fails 3:1.</p>
            <p>When a logo works as a link or button, W3C suggests a variant of the logo with enough contrast. That is one more reason to keep a reversed version in the guide.</p>
            <p>Most home pages miss the text rule. Low-contrast text was found on <a href="https://webaim.org/projects/million/" target="_blank" rel="noopener noreferrer">83.9% of the top one million home pages in February 2026</a>, according to WebAIM's annual scan, up from 79.1% in 2025.</p>
            <Chart
                type="column"
                title="Home pages with low-contrast text"
                unit="%"
                data={[['2019', 85.3], ['2020', 86.3], ['2021', 86.4], ['2022', 83.9], ['2023', 83.6], ['2024', 81], ['2025', 79.1], ['2026', 83.9]]}
                source="WebAIM, The WebAIM Million, 2026 report"
                sourceUrl="https://webaim.org/projects/million/"
                note="Share of the top one million home pages where WebAIM's automated scan found text below the WCAG 2 AA contrast thresholds, 2019 to 2026. The 2026 scan ran in February 2026."
            />
            <p>Settle it once, in the guide. Test each pair with a tool such as <a href="https://webaim.org/resources/contrastchecker/" target="_blank" rel="noopener noreferrer">WebAIM's contrast checker</a> and list the results, as in this example.</p>
            <div className="blog-table" role="region" aria-label="Example of an approved colour pairs table" tabIndex={0}>
                <table>
                    <caption>Example pairs (sample colours, ratios from the WCAG 2.2 formula)</caption>
                    <thead>
                        <tr>
                            <th scope="col">Text</th>
                            <th scope="col">Background</th>
                            <th scope="col">Ratio</th>
                            <th scope="col">Use for</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <th scope="row">Navy #1F3A5F</th>
                            <td>White #FFFFFF</td>
                            <td>11.48:1</td>
                            <td>Any text</td>
                        </tr>
                        <tr>
                            <th scope="row">Navy #1F3A5F</th>
                            <td>Orange #F28C28</td>
                            <td>4.68:1</td>
                            <td>Any text</td>
                        </tr>
                        <tr>
                            <th scope="row">Grey #777777</th>
                            <td>White #FFFFFF</td>
                            <td>4.48:1</td>
                            <td>Large text and icons only</td>
                        </tr>
                        <tr>
                            <th scope="row">White #FFFFFF</th>
                            <td>Orange #F28C28</td>
                            <td>2.45:1</td>
                            <td>Never for text or icons</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <h3 id="not-colour-alone">Never use colour as the only signal</h3>
            <p>WCAG says <a href="https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html" target="_blank" rel="noopener noreferrer">colour must not be the only visual means</a> of conveying information. About <a href="https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/color-blindness" target="_blank" rel="noopener noreferrer">1 in 12 men have colour vision deficiency</a>, according to the US National Eye Institute, and the most common type makes red and green hard to tell apart.</p>
            <p>Turn that into rules in the guide: mark errors with words or an icon as well as red, underline links in body text, label chart lines directly, and never show a sale price by colour alone.</p>

            <h2 id="typography-rules">Fonts: names, licences and fallbacks</h2>
            <p>The type pages should name each typeface and weight, and set sizes for headings, body text and captions, with a minimum body size checked on a phone.</p>

            <h3 id="font-licences">Write down each font's licence</h3>
            <p>A font is software, and its licence decides where you may use it. In HTTP Archive's <a href="https://almanac.httparchive.org/en/2025/fonts" target="_blank" rel="noopener noreferrer">Web Almanac 2025</a>, 64% of desktop pages and 65% of mobile pages used at least one font under the SIL Open Font License (OFL). The same chapter says about half of fonts don't name a licence in a form the crawl could read.</p>
            <Chart
                type="bar"
                title="Font licences on mobile pages, 2025"
                unit="%"
                data={[['SIL Open Font License', 65], ['Blank licence field', 50], ['Font Awesome', 13], ['Apache', 8], ['Adobe', 4], ['Monotype', 4]]}
                source="HTTP Archive, Web Almanac 2025, Fonts chapter"
                sourceUrl="https://almanac.httparchive.org/en/2025/fonts"
                note="Share of mobile pages using at least one font under each licence, read from licence metadata inside font files; a page can count in several rows. A blank field does not mean the font is unlicensed."
            />
            <p>Commercial licences are rarer: Adobe and Monotype each appear on about 4% of mobile pages in the <a href="https://almanac.httparchive.org/en/2025/fonts" target="_blank" rel="noopener noreferrer">same Almanac data</a>. The <a href="https://openfontlicense.org/ofl-faq/" target="_blank" rel="noopener noreferrer">OFL's FAQ</a> lists logos, posters and business cards among the uses it welcomes, with no extra licence needed.</p>
            <blockquote cite="https://github.com/google/fonts">
                <p>"It is important to always read the license for every font that you use."</p>
                <p><cite>Google Fonts</cite>, <a href="https://github.com/google/fonts" target="_blank" rel="noopener noreferrer">the google/fonts repository</a></p>
            </blockquote>
            <p>Record each font's source, licence, licence holder and the uses it covers: print, web, apps and documents.</p>

            <h3 id="fallback-fonts">Name the fallbacks</h3>
            <p>Every font in the guide needs a named fallback, because not every computer or app has your fonts. Word and PowerPoint can <a href="https://support.microsoft.com/en-us/office/fonts/benefits-of-embedding-custom-fonts" target="_blank" rel="noopener noreferrer">embed fonts in a file</a>, but Microsoft notes that font makers set embedding options, from non-embeddable to installable, so check the setting and name a system font for other apps.</p>
            <p>On the website, <a href="https://web.dev/learn/css/typography" target="_blank" rel="noopener noreferrer">web.dev advises</a> naming at least one generic font family. The generic <code>sans-serif</code> appears on <a href="https://almanac.httparchive.org/en/2025/fonts" target="_blank" rel="noopener noreferrer">about 89% of desktop and mobile pages</a>. Swapping from a fallback to the web font <a href="https://web.dev/articles/font-best-practices" target="_blank" rel="noopener noreferrer">can cause layout shifts</a>, web.dev notes, and the CSS <code>size-adjust</code> descriptor helps reduce them. Our <Link to="/blogs/core-web-vitals-explained">Core Web Vitals explainer</Link> covers why that matters.</p>

            <h3 id="arabic-and-english-type">Arabic and English type in one brand</h3>
            <p>A brand that sells to Arabic readers needs a second typeface and its own rules, because a font chosen for English will not cover Arabic script. These notes are a starting list for your designer, not a full Arabic typography guide.</p>
            <ul>
                <li>Do not copy the Latin letter-spacing rule. The W3C's <a href="https://www.w3.org/TR/alreq/" target="_blank" rel="noopener noreferrer">Arabic Layout Requirements</a> say that moving two joined characters closer or further apart "creates undesirable results."</li>
                <li>Numbers, even Arabic numbers, are written left to right, according to the same document. Say in the guide which numeral style you use on prices and phone numbers, and keep it the same everywhere.</li>
                <li>On the web, the W3C advises <a href="https://www.w3.org/International/questions/qa-html-dir" target="_blank" rel="noopener noreferrer">setting the base direction with the dir attribute</a>, not with CSS. A brand name written in English inside an Arabic sentence can display in the wrong order unless it is <a href="https://www.w3.org/International/articles/inline-bidi-markup/" target="_blank" rel="noopener noreferrer">wrapped in markup that sets its direction</a>, so tell developers to do that.</li>
                <li>Decide how the business name appears in each script and keep it.</li>
                <li>Show the logo's Arabic version, if it has one, with its own clear space and minimum size, and test it at the platform sizes above.</li>
            </ul>
            <p>Our <Link to="/locations/uae">UAE page</Link> explains how we work with businesses there.</p>

            <h2 id="imagery-and-icons">Imagery and icons</h2>
            <p>The imagery pages should describe the photos you want (subjects, light, colour treatment, crops) and say whether stock is allowed. Pick one icon set, note its style (outlined or filled, line weight, corners) and show approved and rejected examples, since mixed sets look patched together.</p>
            <p>An icon that carries meaning on its own, such as a phone icon on a call button with no text label, needs <a href="https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html" target="_blank" rel="noopener noreferrer">3:1 contrast</a> too.</p>

            <h2 id="voice-and-writing">Voice and house writing rules</h2>
            <p>Voice rules work when they use pairs and examples, because "friendly" and "professional" mean something different to every writer. Write three to five traits, give each a "but not" limit, and add an example to follow and one to avoid:</p>
            <ul>
                <li>We write: "Your order ships tomorrow. We'll email you the tracking link."</li>
                <li>We don't write: "We are delighted to inform you that your order is currently being processed for dispatch."</li>
            </ul>

            <h3 id="voice-vs-tone">Voice vs tone</h3>
            <p>Voice stays fixed and tone changes with the moment. Mailchimp's <a href="https://styleguide.mailchimp.com/voice-and-tone/" target="_blank" rel="noopener noreferrer">published style guide</a> lists its voice traits (plainspoken, genuine, translators, dry humour), limits one of them with pairs ("weird but not inappropriate, smart but not snobbish") and puts the difference in one line: "You have the same voice all the time, but your tone changes."</p>

            <h3 id="house-rules">House rules, starting with your name</h3>
            <p>The first house rule is one exact form of your business name. Google Business Profile wants your <a href="https://support.google.com/business/answer/3038177" target="_blank" rel="noopener noreferrer">real-world name as used consistently on your storefront, website and stationery</a>. Its rules exclude trademark signs (it accepts "Burger King" but not "Burger King®") and words in full capitals ("Subway", not "SUBWAY").</p>
            <p>If your logo is in capitals, say the name is still written in normal case. Our <Link to="/blogs/google-business-profile-guide">Google Business Profile guide</Link> covers the other name rules, and the <Link to="/resources/google-business-profile-checklist">one-page Business Profile checklist</Link> puts them on a single page.</p>
            <p>Add spelling (British or American), date format (day first or month first), how prices and phone numbers are written, and banned words. They matter most when others write for you, as in <Link to="/services/content-creation">content creation</Link>.</p>

            <h2 id="templates">Templates and finished examples</h2>
            <p>Templates with the platform sizes built in let people start from a correct file instead of a blank page. Make them for what you produce most:</p>
            <ul>
                <li>A YouTube banner at 2048 x 1152 px with the <a href="https://support.google.com/youtube/answer/10456525" target="_blank" rel="noopener noreferrer">1235 x 338 px safe area</a> marked.</li>
                <li>A <a href="https://developers.facebook.com/documentation/sharing/webmasters/images" target="_blank" rel="noopener noreferrer">1200 x 630 px image</a> for shared links.</li>
                <li>A LinkedIn cover at 1512 x 256 px with key details <a href="https://www.linkedin.com/help/linkedin/answer/a563309/image-specifications-for-your-linkedin-pages-and-career-pages" target="_blank" rel="noopener noreferrer">kept to the centre, away from the edges and especially the lower-right corner</a>.</li>
            </ul>
            <p>Add letterhead, invoice, email signature, slides and post templates, then a page of finished examples, which answer questions the rules leave open. Whoever handles your <Link to="/services/graphic-design">graphic design</Link> or <Link to="/services/social-media-management">social media management</Link> works from these files.</p>

            <h2 id="how-long">How long should a brand style guide be?</h2>
            <p>A brand style guide should be as long as the number of people making things for you requires. Published advice runs from a few pages to 80: a brand designer quoted by <a href="https://www.figma.com/resource-library/what-is-a-style-guide/" target="_blank" rel="noopener noreferrer">Figma</a> suggests 25 to 35 pages, and a creative director quoted by <a href="https://www.shopify.com/blog/brand-guidelines" target="_blank" rel="noopener noreferrer">Shopify</a> puts a full guide at 15 to 80.</p>
            <div className="blog-table" role="region" aria-label="How much brand style guide a business needs" tabIndex={0}>
                <table>
                    <caption>How much guide you need (our recommendation, not survey data)</caption>
                    <thead>
                        <tr>
                            <th scope="col">Who makes things for you</th>
                            <th scope="col">What the guide needs</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <th scope="row">You and one freelancer</th>
                            <td>Quick reference, logo, colour and font pages, two or three templates</td>
                        </tr>
                        <tr>
                            <th scope="row">A small team, an agency and a printer</th>
                            <td>Every section here, templates for each channel, the review checklist below</td>
                        </tr>
                        <tr>
                            <th scope="row">Several branches, resellers or franchisees</th>
                            <td>All that, plus local variants, co-branding rules and an approval route</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <p>Whatever the size, open with a one-page quick reference: logo files, colour codes, font names and the folder link.</p>

            <h2 id="using-the-guide">How to use a brand style guide day to day</h2>
            <p>You use the guide twice on every job: once in the brief and once when you check the work.</p>
            <h3 id="briefing">Brief with it</h3>
            <p>Send each brief with the guide's link, the quick reference and the right template, and name the version ("guide v2.1, March 2026") so an outdated PDF stands out. If someone works for you through a reseller, send the guide to them directly or through your account contact, and say who may approve a departure from it. Agencies that resell design work under their own name can see how we handle that on our <Link to="/white-label/design">white-label design page</Link>.</p>

            <h3 id="reviewing-work">Check work against it</h3>
            <p>Before you approve anything, check:</p>
            <ol>
                <li>Logo version, clear space and minimum size.</li>
                <li>Colour codes: HEX or RGB on screen, CMYK or Pantone in print.</li>
                <li>Text on an approved colour pair.</li>
                <li>Brand fonts and weights, or the named fallback.</li>
                <li>Photo style and the stock rules.</li>
                <li>Icons from the approved set.</li>
                <li>The business name in its house form, and ™ or ® only where allowed.</li>
                <li>The voice traits and house rules.</li>
                <li>Channel size, with text and logos inside the safe area.</li>
                <li>File format and name: vector (SVG, PDF or EPS) for print, SVG or PNG for logos on screens, JPG for photos.</li>
            </ol>

            <h3 id="owner-and-versions">One owner, one current version</h3>
            <p>One owner approves exceptions and logs them; if people keep asking for the same exception, change the rule. Put a version and date on the cover, add a "what changed" note, replace the file at the same link instead of emailing it, and update the templates too.</p>
            <p>Review the guide when the logo, a colour or a font changes, when you add a channel, when a mistake keeps coming back and when a platform changes its sizes.</p>

            <h2 id="handover-checklist">Brand style guide checklist: what your designer should hand over</h2>
            <p>Your designer should hand over the files, the values and the rights. Ask for:</p>
            <ul>
                <li>vector masters of every logo version (SVG, plus PDF or EPS)</li>
                <li>transparent PNGs at your platform sizes, including the square icon</li>
                <li>reversed and one-colour versions, tested on white and on dark</li>
                <li>HEX, RGB, CMYK and Pantone values for every colour</li>
                <li>font names, sources and licence details, and the Arabic font if you need one</li>
                <li>editable templates, and the guide as a PDF plus its source file</li>
                <li>a written copyright assignment for the logo and artwork</li>
            </ul>
            <p>The last item deserves a section of its own. In the US, the <a href="https://www.copyright.gov/circs/circ30.pdf" target="_blank" rel="noopener noreferrer">Copyright Office's circular on works made for hire</a> says a commissioned work counts as made for hire only if it falls into one of nine listed categories and both sides sign a written agreement saying so. A logo does not obviously fit those categories.</p>
            <p>A transfer of ownership, by <a href="https://www.copyright.gov/title17/92chap2.html" target="_blank" rel="noopener noreferrer">section 204(a) of the Copyright Act</a>, has to be in writing and signed by the owner. Other countries set their own rules, so ask a lawyer to read the wording before you rely on it. If you hire a freelancer, our <Link to="/resources/freelancer-scam-red-flags">freelancer red flags checklist</Link> lists what to check first. In our <Link to="/services/brand-identity-design">brand identity design</Link> projects, ownership of the final deliverables named in the quote passes to you on full payment.</p>
            <Callout title="Watch out">
                <p>Use ® only on a registered mark. The <a href="https://www.uspto.gov/trademarks/basics/what-trademark" target="_blank" rel="noopener noreferrer">USPTO</a> says you can use TM (or SM for services) even before you file to register, but ® only after registration, and only for the goods or services in the registration. Other countries have their own rules on the symbol, so ask a trade mark attorney where you trade before printing it. Keep ® out of your Business Profile name as well.</p>
            </Callout>

            <h2 id="mistakes-to-avoid">Mistakes to avoid</h2>
            <p>Most weak guides fail in the same few ways:</p>
            <ul>
                <li>A voice described only in adjectives.</li>
                <li>No list of approved text colour pairs.</li>
                <li>No square icon, so small square slots cut the wordmark.</li>
                <li>Fonts with no licence record or fallback, and no Arabic font in a bilingual brand.</li>
                <li>The guide emailed as an attachment, so old copies circulate.</li>
                <li>A polished PDF with no templates.</li>
                <li>Platform sizes copied from old articles, not the platforms' own pages.</li>
            </ul>

            <h2 id="where-to-start">Where to start this week</h2>
            <p>You can build the first version of a guide in six steps:</p>
            <ol>
                <li>Collect your best logo files, vector first, and check you have a square icon and a reversed version.</li>
                <li>List your colours in all four formats and test every text pair.</li>
                <li>List your fonts with their sources and licences.</li>
                <li>Write three to five voice traits, each with a "we write, we don't write" pair.</li>
                <li>Make templates for the two or three things you produce most.</li>
                <li>Put everything behind one link, with a version number and date on the cover.</li>
            </ol>

            <h2 id="how-we-wrote-it">Our methodology</h2>
            <p>We wrote this guide from the platforms' and standards bodies' own pages. On 5 December 2026 we fetched every page the post links to and checked each figure and quote against the page text. A figure we could no longer find there was removed. The contrast ratios in the example table are our own, computed with the WCAG 2.2 relative luminance formula.</p>
            <h3 id="limitations">Limitations of this guide</h3>
            <p>Platform sizes change without notice, so the table is a snapshot of 5 December 2026. The legal notes describe US rules only and are not legal advice. The Web Almanac licence figures come from metadata inside font files, which is often blank, so they show which licences are declared, not which fonts are licensed.</p>

            <h2 id="working-with-us">How we work on brand guidelines</h2>
            <p>We are an agency based in India, working with clients in the USA, the Netherlands, Bangladesh and India. A <Link to="/services/full-branding-solutions">full branding project</Link> includes brand guidelines, a palette with print and screen values, and fonts that are licensed or free to use. Our <Link to="/projects/sea-seven-fish">Sea Seven Fish brand identity</Link> is one example. Quotes are set in writing before work starts. If step one turns up missing logo versions, fix those first, and <Link to="/#contact">talk to us about your guide</Link> if you want help. There is more in our <Link to="/blogs/topic/branding">branding articles</Link>.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-style-guide-vs-brand-book">Is a brand style guide the same as a brand book?</h3>
            <p>Yes, in most use. Brand style guide, brand guidelines and brand book all name the document that sets the rules for your logo, colours, fonts, images and words.</p>
            <h3 id="q-small-business">Does a small business need a brand style guide?</h3>
            <p>Yes, once anyone other than you makes things for the business. A one-page quick reference with logo files, colour codes and font names is enough for one freelancer.</p>
            <h3 id="q-contrast">What contrast should brand text colours have?</h3>
            <p>At least 4.5:1 against the background, or 3:1 for large text, under <a href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html" target="_blank" rel="noopener noreferrer">WCAG 2.2</a>. Logos are exempt, but text coloured by brand guidelines is not, so test every pair.</p>
            <h3 id="q-logo-size">What size should a logo be for social media?</h3>
            <p>Square, and large enough for each platform: LinkedIn recommends <a href="https://www.linkedin.com/help/linkedin/answer/a563309/image-specifications-for-your-linkedin-pages-and-career-pages" target="_blank" rel="noopener noreferrer">400 x 400 px</a> for a Page logo, and YouTube renders channel pictures at 98 x 98 px. Check each platform's own page before you export.</p>
            <h3 id="q-who-owns">Who owns a logo a designer made for me?</h3>
            <p>In the US the author is ordinarily the person who created the work, according to the <a href="https://www.copyright.gov/circs/circ30.pdf" target="_blank" rel="noopener noreferrer">Copyright Office</a>, and a transfer of ownership must be in writing and signed by the owner. Get the assignment in writing and have a lawyer check it where you trade.</p>
        </>
    );
}
`;export{e as default};