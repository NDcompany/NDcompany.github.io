var e=`import { Link } from 'react-router-dom';
import { Callout, Code, Figure } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>The best way to hide your email address from spammers is a contact form, because a form puts no address on the page at all. If you must show one, the methods that work are the ones a bot cannot undo without seeing the page as a person does. We tested 16 ways of showing an address on a test page on 1 December 2026. Our own open-source crawler, MailGrab, found 10 of them. A headless Chrome reading the finished page found 7. Only 3 methods were missed by both.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>A crawler that reads page source found 10 of 16 placements in our test, including addresses in an HTML comment, in structured data and in image alt text.</li>
                    <li>A headless browser found 7 of 16, including the address JavaScript built and the one written in HTML entities, which fooled the source reader.</li>
                    <li>3 of 16 beat both readers: a contact form, an image with a plain description as its alt text, and reversed text flipped back by CSS. Two of those 3 hurt real visitors.</li>
                    <li>No method stops a bot that reads pages like a person. A role address such as hello@ and a good spam filter do most of the work.</li>
                </ul>
            </Callout>

            <p>This guide is for business owners and developers who put a contact address on their website and now get spam to it. Every test below ran on a page we built for the purpose, on our own computer, using addresses at the reserved .test domain that cannot receive mail. We never point MailGrab at a site we do not own, and you should not either.</p>

            <h2 id="how-bots-find-addresses">How spam bots find email addresses on a website</h2>
            <p>A spam bot is a program that fetches web pages and copies out anything shaped like an email address. The simplest kind downloads the HTML source of a page and searches it with a pattern for text, then an @, then a domain. It also reads every <code>mailto:</code> link. Smarter ones decode common tricks, such as "name at domain dot com". The most capable run a real browser, so they see the page after JavaScript has run, exactly as a visitor does. In 2026, running a headless browser is free and takes a few lines of code, so you should assume some bots do.</p>
            <p>Harvesting is also against the law in some places. For example, the US CAN-SPAM Act treats it as an aggravated violation. According to the <a href="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" target="_blank" rel="noopener noreferrer">FTC's CAN-SPAM compliance guide for business</a>, the law sets criminal penalties for:</p>
            <blockquote cite="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business">
                <p>"harvesting email addresses or generating them through a dictionary attack"</p>
                <p><cite>Federal Trade Commission</cite>, <a href="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" target="_blank" rel="noopener noreferrer">CAN-SPAM Act: A Compliance Guide for Business</a>.</p>
            </blockquote>
            <p>That does not stop people who send spam from abroad, so the practical question is which methods still make the address hard to collect.</p>

            <h2 id="the-test">The test: 16 ways to show one address</h2>
            <p>Our test page is a single HTML file with a table of 16 rows. Each row shows one address in one way, and each address has its own name, such as plain@hide.test or script@hide.test, so we could tell which method leaked. We served it from our own computer with Python's built-in web server, at 127.0.0.1, so it was never on the internet. The .test domain is reserved for testing by <a href="https://www.rfc-editor.org/rfc/rfc2606" target="_blank" rel="noopener noreferrer">RFC 2606</a>, so publishing these addresses here sends no spam to anyone.</p>
            <Figure
                src="/assets/blog/hide-email-address-from-spammers/test-page.webp"
                width={720}
                height={840}
                copies={[480, 640]}
                alt="Our email hiding test page in Chrome: a table of 16 methods, from plain text and mailto links to HTML entities, words, a hidden decoy, reversed text, JavaScript, two images, Cloudflare's markup, an HTML comment, structured data and a contact form, with what a visitor sees for each"
                caption="The test page as a visitor sees it, 1 December 2026. Rows 14 and 15 show nothing, because the address sits in the page source only."
            />
            <p>The 16 methods are the ones the top guides recommend, plus four ways an address leaks by accident. For example, row 4 is a <code>mailto:</code> link written entirely in HTML entities, the kind several of the guides we read suggest. Row 13 copies the markup that Cloudflare's email obfuscation writes into a page. Row 15 is the <code>email</code> field of an Organization in JSON-LD structured data, which a theme or plugin can add to every page without you noticing.</p>

            <h2 id="mailgrab-results">Which methods MailGrab found</h2>
            <p>MailGrab is a free, open-source email crawler in Python that our founder wrote. It is built for checking which addresses your own website exposes. Its <Link to="/open-source/mailgrab">open-source project page</Link> explains how it works. It reads the HTML source of each page, searches it for addresses, reads <code>mailto:</code> links, and decodes two common tricks: words such as [at] and [dot], and Cloudflare's encoded form. We ran it from its GitHub repository (version 2.0.0) on Python 3.13, limited to 5 pages on the same host with half a second between requests.</p>
            <Figure
                src="/assets/blog/hide-email-address-from-spammers/mailgrab-test-run.webp"
                width={830}
                height={610}
                copies={[480, 640]}
                alt="MailGrab console output for the test page: the command with depth 5, same domain and a half-second delay, two pages processed, then ten results: brackets, cloudflare, comment, entityhref, imagealt, mailto, percent%40, plain, schema and words at hide.test, and the totals of 10 emails and 2 URLs"
                caption="MailGrab's run on the test page, unchanged apart from the banner and the system details it prints at the end. The second URL is the link in Cloudflare's markup, which the local server answered with a 404."
            />
            <p>We found that MailGrab listed 10 of the 16 placements. One of them came out as percent%40hide.test, because the link used %40 in place of the @. That is not real protection, since decoding %40 takes one line in any language. The table below lists every method, what MailGrab found, and what the second reader in the next section found.</p>
            <div className="blog-table" role="region" aria-label="Which email hiding methods each reader found" tabIndex={0}>
                <table>
                    <caption>Which methods each reader found, test of 1 December 2026</caption>
                    <thead>
                        <tr><th scope="col">Method</th><th scope="col">MailGrab (page source)</th><th scope="col">Headless Chrome (finished page)</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Plain text</th><td>Found</td><td>Found</td></tr>
                        <tr><th scope="row">mailto: link</th><td>Found</td><td>Found</td></tr>
                        <tr><th scope="row">HTML entities in the text</th><td>Missed</td><td>Found</td></tr>
                        <tr><th scope="row">HTML entities in a mailto: link</th><td>Found</td><td>Found</td></tr>
                        <tr><th scope="row">Percent-encoded mailto: link</th><td>Found, as %40</td><td>Found</td></tr>
                        <tr><th scope="row">Words: at and dot</th><td>Found</td><td>Missed</td></tr>
                        <tr><th scope="row">Brackets: [at] and [dot]</th><td>Found</td><td>Missed</td></tr>
                        <tr><th scope="row">Hidden decoy text inside</th><td>Missed</td><td>Found</td></tr>
                        <tr><th scope="row">Reversed text, flipped by CSS</th><td>Missed</td><td>Missed</td></tr>
                        <tr><th scope="row">Built by JavaScript</th><td>Missed</td><td>Found</td></tr>
                        <tr><th scope="row">Image, descriptive alt text</th><td>Missed</td><td>Missed</td></tr>
                        <tr><th scope="row">Image, address in the alt text</th><td>Found</td><td>Missed</td></tr>
                        <tr><th scope="row">Cloudflare's obfuscation markup</th><td>Found, decoded</td><td>Missed here (see below)</td></tr>
                        <tr><th scope="row">Left in an HTML comment</th><td>Found</td><td>Missed</td></tr>
                        <tr><th scope="row">In structured data (JSON-LD)</th><td>Found</td><td>Missed</td></tr>
                        <tr><th scope="row">Contact form, no address</th><td>Nothing to find</td><td>Nothing to find</td></tr>
                    </tbody>
                </table>
            </div>
            <p>MailGrab saves the same results as a CSV file, one row for each address and the page it was found on. This is the start of the <code>_emails.csv</code> it wrote:</p>
            <Code title="_emails.csv from the test run">{\`email,found_on_url
brackets@hide.test,http://127.0.0.1:8765/
cloudflare@hide.test,http://127.0.0.1:8765/
comment@hide.test,http://127.0.0.1:8765/
entityhref@hide.test,http://127.0.0.1:8765/
imagealt@hide.test,http://127.0.0.1:8765/\`}</Code>

            <h2 id="source-vs-browser">Page source vs a headless browser: two kinds of bot</h2>
            <p>A source reader and a browser see different things, so we also opened the same page in headless Chrome on 1 December 2026. Our short script took the text the finished page shows, plus every <code>mailto:</code> link, and ran the same address pattern over it. It found 7 of the 16. In contrast to MailGrab, it caught the address JavaScript built, the entity-encoded text and the hidden decoy. However, it missed everything that never reaches the visible text: comments, structured data and alt text.</p>
            <p>The main difference is when each reader looks. A source reader sees the file the server sends, so anything assembled later stays hidden from it. A browser sees the page after the HTML has been decoded and every script has run, so tricks that only change the source fall apart. A bot that does both, which is not hard to write, would have found 13 of our 16 placements. Therefore, judge a method by the stronger of the two readers, not the weaker.</p>
            <p>The Cloudflare row needs care. Our copy of its markup had no decoder, so Chrome showed only "[email protected]". On a real site the decoder runs in the browser. According to <a href="https://developers.cloudflare.com/waf/tools/scrape-shield/email-address-obfuscation/" target="_blank" rel="noopener noreferrer">Cloudflare's documentation on email address obfuscation</a>, the feature adds a small script to the page that turns the address back into text for visitors:</p>
            <blockquote cite="https://developers.cloudflare.com/waf/tools/scrape-shield/email-address-obfuscation/">
                <p>"Cloudflare injects a small decode script (email-decode.min.js) into the page using the defer attribute."</p>
                <p><cite>Cloudflare Docs</cite>, <a href="https://developers.cloudflare.com/waf/tools/scrape-shield/email-address-obfuscation/" target="_blank" rel="noopener noreferrer">Email Address Obfuscation</a>.</p>
            </blockquote>
            <p>So a headless browser on a Cloudflare site would most likely read the decoded address, and MailGrab decoded it without a browser at all. The same page also says Cloudflare leaves addresses inside <code>script</code> and <code>head</code> tags alone, which means a JSON-LD email field stays readable with the feature on.</p>

            <h2 id="method-by-method">Method by method: what works and what it costs</h2>
            <h3 id="plain-and-mailto">Plain text and mailto: links</h3>
            <p>Plain text is what every bot looks for first, and a <code>mailto:</code> link is just as easy to read. Both readers found both. Encoding the link in HTML entities or %40 changed nothing in our test, because a page parser decodes entities before anything else. These are still the friendliest options for people, since a visitor can tap the link on a phone. That trade-off is why we accept some spam on ours and filter it.</p>
            <h3 id="words-and-brackets">Words, brackets and entities</h3>
            <p>"name at domain dot com" and "name [at] domain [dot] com" fooled our browser reader only because it used a plain pattern. MailGrab decodes both, and a harvester only needs two more patterns to do the same. Entities in the text worked the other way round: they hid the address from the source search, yet the browser showed it in full. In practice, none of these three is worth the cost of a visitor having to retype the address.</p>
            <h3 id="javascript-and-decoys">JavaScript and hidden decoys</h3>
            <p>Building the address with JavaScript, or hiding a decoy word inside it with CSS, beat MailGrab in our test. A headless browser read both, because it runs the script and leaves out hidden text. The JavaScript address also disappears for anyone who has JavaScript turned off. We found that they stop the simplest source-reading bots only.</p>
            <h3 id="images-and-reversed-text">Images and reversed text</h3>
            <p>An image of the address, with a plain description as its alt text, beat both readers. However, it is also unreadable for screen reader users and cannot be copied or tapped. According to <a href="https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Understanding_WCAG/Perceivable" target="_blank" rel="noopener noreferrer">MDN's guide to the WCAG perceivable criteria</a>, success criterion 1.4.5 says images should not present content where text would do the job, and our <Link to="/blogs/small-business-website-accessibility-study">study of small business website accessibility</Link> shows how often images already lack good alt text. Putting the address in the alt text, the "accessible" fix, leaked it to MailGrab straight away.</p>
            <p>Reversed text flipped back by CSS also beat both readers, but at a cost we measured. When we selected the text in Chrome and checked what would be copied, it came out backwards as tset.edih@desrever, and the accessibility tree, which screen readers use, held the same backwards text. A visitor who copies the address gets a wrong one, and a screen reader reads gibberish. The row looks fine on screen, so the problem is easy to miss.</p>
            <h3 id="accidental-leaks">Accidental leaks: comments, structured data and alt text</h3>
            <p>Three of the addresses MailGrab found were never meant to be shown at all. An old address left in an HTML comment, an <code>email</code> field in structured data, and an address typed into an image's alt text are all in the source, so any source reader takes them. These leaks are the ones site owners miss, because nothing appears on the page. If you have hidden your visible address carefully, check your theme's JSON-LD and your page source for the same address before you trust the result.</p>

            <h2 id="what-we-recommend">What we recommend, and what we do</h2>
            <p>No method in our test stopped both kinds of bot without hurting real visitors. So we would not spend long on obfuscation. In practice, these five steps do more:</p>
            <ol>
                <li>Publish a role address, such as hello@ or info@, rather than a person's own address, so spam lands somewhere you can filter and change.</li>
                <li>Offer a contact form next to it, with server-side spam checks, for visitors who prefer one.</li>
                <li>Leave the address as a working <code>mailto:</code> link, so people on phones can tap it.</li>
                <li>Check your page source, structured data and alt text for addresses you did not mean to publish.</li>
                <li>Run a check on your own site now and then, to see what a crawler sees.</li>
            </ol>
            <p>That is what we do on ndcompany.in. We publish one address, hello@ndcompany.in, in plain text on every page. On 24 November 2026 MailGrab read 30 pages of our site and found that address and no other, which is what we intended. We also keep Cloudflare's email obfuscation switched off, because its decoder script is blocked by our Content-Security-Policy, which lets only our own scripts run. Our <Link to="/blogs/dutch-website-security">study of Dutch website security headers</Link> explains what that policy does. If a phishing or "partnership" email does reach your inbox, our guides to the <Link to="/blogs/quatgio-scam-email">Quatgio scam email</Link> and to <Link to="/blogs/shopify-expert-email-offers">unsolicited Shopify expert offers</Link> show how to spot one.</p>

            <h2 id="responsible-use">Using MailGrab responsibly</h2>
            <p>MailGrab is meant for one job: checking which addresses your own websites, or a client's with permission, expose. An email address that belongs to a person is personal data under laws such as India's DPDP Act 2023 and the EU's GDPR, and a published address is not consent to be emailed. Run it with a delay, on the same domain, and keep the results only as long as you need them. The <Link to="/open-source/mailgrab">MailGrab page</Link> has a full responsible use section with links to the laws, and it is not legal advice.</p>
            <p>If you would rather have someone check your site for you, our <Link to="/services/seo-services">SEO service</Link> covers page source, structured data and crawl checks like these. We also fix what we find through our <Link to="/services/website-design-development">website design and development service</Link>. For a whole-site crawl you can run yourself, our guide on how to <Link to="/blogs/find-broken-links">find broken links on your website for free</Link> shows a crawler at work on our own site.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-does-obfuscation-work">Does email obfuscation still work in 2026?</h3>
            <p>Partly. In our December 2026 test, tricks that change only the page source stopped MailGrab but not a headless browser, and tricks that change only the visible text did the reverse. Only 3 of 16 methods beat both, and two of those hurt real visitors.</p>
            <h3 id="q-best-way">What is the best way to hide an email address on a website?</h3>
            <p>A contact form, because it puts no address on the page. If you need a visible address, use a role address such as hello@ and filter the spam, rather than an image or reversed text that screen reader users cannot read or copy.</p>
            <h3 id="q-cloudflare">Does Cloudflare's email obfuscation stop spam bots?</h3>
            <p>It stops bots that only search page source for plain addresses. MailGrab decodes its format, and the decoder script it adds reveals the address to any headless browser. Cloudflare's documentation also says it leaves addresses inside script and head tags alone, which includes JSON-LD.</p>
            <h3 id="q-mailto">Is a mailto link safe from spammers?</h3>
            <p>No. Both readers in our test found the plain mailto link, the one written in HTML entities and the one using %40. A mailto link is still worth having for visitors on phones, so we keep ours and rely on a spam filter.</p>
            <h3 id="q-check-site">How can I check which email addresses my site shows?</h3>
            <p>Search your page source for "@", including structured data and alt text, or run a crawler such as MailGrab against your own site only. On 24 November 2026 it read 30 of our pages and listed every address with the page it was on.</p>

            <h2 id="methodology">Our methodology</h2>
            <p>We tested on 1 December 2026 on a Windows PC. The test page was one HTML file with 16 rows, built by us and served only on 127.0.0.1 with Python's built-in server, using addresses at the reserved .test domain. We ran MailGrab from its GitHub repository (version 2.0.0, Python 3.13) with a depth of 5 pages, the same domain only and a 0.5 second delay. The second reader was headless Chrome, driven by a short script of our own that took the page's visible text and its mailto links after loading, and searched them with the same address pattern MailGrab uses.</p>
            <h3 id="limitations">Limitations of this test</h3>
            <p>MailGrab is one simple crawler and our browser script is another, so "missed by both" does not mean safe. A bot could read images with text recognition, decode words and comments, or run Cloudflare's decoder, and some harvesters do. The test used 16 rows on one page, not real sites, and our copy of Cloudflare's markup had no decoder script. Although the results show which methods are weak, they cannot prove any method strong.</p>
        </>
    );
}
`;export{e as default};