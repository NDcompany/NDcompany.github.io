var e=`import { Link } from 'react-router-dom';
import { Callout, Figure } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>One-page brand guidelines are a single page that tells anyone making something for your business which logo file to use, which colours and fonts to use, and how you sound, with exact codes instead of descriptions. To make one, fill four blocks, logo, colours, fonts and voice, and cut every line that someone could not follow on their own. We made one for a made-up bakery on 1 December 2026 with our free brand style guide generator, and it showed a flaw we would have missed: the logo vanished on a dark background.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>One page covers what people ask for most: the logo file and its limits, colour codes with the pairs safe for text, font names, and a few voice rules.</li>
                    <li>Every line should pass one test: could a new freelancer follow it without asking you?</li>
                    <li>In our example, two of four brand colours were good only for large text, with ratios of 3.61:1 and 3.13:1 on white.</li>
                    <li>Preview your logo on a dark background before you publish the page. Ours needed a light version.</li>
                </ul>
            </Callout>

            <p>This is for small business owners who have a logo and a few colours, and keep answering the same questions from printers, freelancers and new staff. If you want the full list of what a larger guide can hold, our post on <Link to="/blogs/brand-style-guide">what goes into a brand style guide</Link> covers it, from platform sizes to handover. This post is narrower: one finished page, made step by step with our free <Link to="/tools/brand-style-guide-generator">brand style guide generator</Link>, for a bakery that does not exist.</p>

            <h2 id="when-one-page">When one page is enough</h2>
            <p>A business with one logo, one website and a handful of people making things for it rarely needs more than a page. Long brand books exist for companies with many products, agencies and countries, where small differences add up. For a cafe, a clinic or a shop, a page that is read beats a long PDF that is not. Start with one page, and add pages only when the same question keeps coming back, such as how to lay out a menu or a social post.</p>

            <h2 id="what-goes-on-it">What goes on one-page brand guidelines, block by block</h2>
            <p>Four blocks fit on a page and answer most questions. The rest of the space goes to white space, so the page stays readable when printed. That said, a page is a trade-off: it cannot hold every rule, and in particular it will not explain why a rule exists.</p>
            <div className="blog-table" role="region" aria-label="The four blocks of a one-page guide" tabIndex={0}>
                <table>
                    <caption>The four blocks of one-page brand guidelines, and what to leave for a longer guide</caption>
                    <thead>
                        <tr><th scope="col">Block</th><th scope="col">Put on the page</th><th scope="col">Leave for later</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Logo</th><td>The logo on light and dark, smallest size, clear space, three things not to do</td><td>Every file format and platform size</td></tr>
                        <tr><th scope="row">Colours</th><td>Each colour's name, job, hex and RGB codes, and which text it carries</td><td>Print colour systems, tints and gradients</td></tr>
                        <tr><th scope="row">Fonts</th><td>Heading and body font names, weights and a base size</td><td>Full type scale, line spacing tables</td></tr>
                        <tr><th scope="row">Voice</th><td>Three words for how you sound, words you use and words you avoid</td><td>Tone by channel, example posts</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Each line should be something a person can act on. For example, "Use our orange" fails the test. "Use #C8702E for headings and buttons, never for small text on white" passes.</p>

            <h2 id="how-to-make">How to make one-page brand guidelines, step by step</h2>
            <ol>
                <li>Find your logo file, ideally a PNG with a transparent background, and decide the smallest size it can be shown at.</li>
                <li>Open the <Link to="/tools/brand-style-guide-generator">brand style guide generator</Link> and add the brand name, a one-line description and the logo. The file stays in your browser.</li>
                <li>Enter each colour with a name, its hex code and its job: text, background, primary, accent. The generator checks each one for text on white and against your text colour.</li>
                <li>Name your heading and body fonts, tick the weights you use and set a base size.</li>
                <li>Pick three words for how you sound, then list a few words you use and a few you avoid.</li>
                <li>Read the preview as a stranger would. Fix anything vague, then press Save as PDF and choose Save as PDF in the print window.</li>
                <li>Put the PDF and your logo files behind one link, and send that link to everyone who makes things for you.</li>
            </ol>
            <Figure
                src="/assets/blog/one-page-brand-guidelines/brand-style-guide-generator-brand-logo.webp"
                width={1000}
                height={266}
                copies={[480, 640]}
                alt="The Brand and Logo parts of the brand style guide generator filled in for Monsoon Loaf, a made-up bakery: marks show 1 the brand name box, 2 the logo button, which reads Change logo once a logo is loaded, and 3 the minimum logo size box holding 120 pixels"
                caption="Step 2 for our made-up bakery. The brand name (1) is the only field the generator insists on. The logo (2) stays in your browser, and the minimum size (3) is the width below which the logo stops being readable."
            />
            <Figure
                src="/assets/blog/one-page-brand-guidelines/brand-style-guide-generator-colors-annotated.webp"
                width={1000}
                height={521}
                copies={[480, 640]}
                alt="The Colors part of the brand style guide generator with four colours for Monsoon Loaf: Loaf navy, Crust, Cream and Sage, each with a name, hex code, picker and role; marks on the Crust row show 1 the name, 2 the hex code, 3 the role, Primary, and 4 the generator's contrast line, which reads Large text only on white at 3.61 to 1"
                caption="Step 3. Each colour gets a name (1), a hex code (2) and a job (3). The line under the row (4) is the generator's check: Crust passes only for large text, at 3.61 to 1 on white."
            />
            <Figure
                src="/assets/blog/one-page-brand-guidelines/brand-style-guide-generator-fonts-voice-save.webp"
                width={1000}
                height={612}
                copies={[480, 640]}
                alt="The Typography and Voice parts of the brand style guide generator for Monsoon Loaf, with Georgia as the heading font, Arial as the body font, weights 400 and 700, and the words Warm, Plain and Local; marks show 1 the heading font box, 2 the three voice words and 3 the Save as PDF button, which was not pressed for this picture"
                caption="Steps 4 to 6. Name the fonts (1), pick three voice words (2) and, once the preview reads well, press Save as PDF (3), which opens the print window."
            />

            <h2 id="worked-example">Worked example: a made-up bakery</h2>
            <p>The screenshots show the form as we filled it in, and the page it made.</p>
            <p>Monsoon Loaf is our invention, a neighbourhood bakery we made up to show the process. We drew a simple logo for it, an orange loaf in a circle beside the name in navy, and chose four colours: Loaf navy (#1F3A5F) for text, Crust (#C8702E) as the main colour, Cream (#FFF8F0) for backgrounds and Sage (#6E9B88) as an accent. For fonts we used Georgia for headings and Arial for body text, at 16 pixels, because they are installed on most computers and the preview could show them.</p>
            <Figure
                src="/assets/blog/one-page-brand-guidelines/brand-style-guide-generator-preview-annotated.webp"
                width={1000}
                height={1199}
                copies={[480, 640]}
                alt="One-page brand guidelines for Monsoon Loaf, a made-up bakery, from the brand style guide generator, with three numbered marks: 1 on the logo shown on a dark panel, where the navy name nearly disappears; 2 on the contrast line under the Crust colour card, Large text only at 3.61 to 1 on white; and 3 on the Brand voice heading; the page also shows the logo on light, four colour cards with hex codes, Georgia and Arial fonts, and words to use and avoid"
                caption="The finished page for our made-up bakery, 1 December 2026. The logo on the dark panel (1) is the problem we found, the colour card (2) says what Crust may be used for, and the voice block (3) closes the page. Monsoon Loaf does not exist."
            />
            <h3 id="colour-checks">What the colour checks said</h3>
            <p>The generator tests each colour as text on white and against the colour chosen for text. Two of the four were weaker than they looked:</p>
            <div className="blog-table" role="region" aria-label="Colour checks for the example bakery" tabIndex={0}>
                <table>
                    <caption>Colour checks for the made-up bakery, as the generator reported them on 1 December 2026 (sample: four colours)</caption>
                    <thead>
                        <tr><th scope="col">Colour</th><th scope="col">On white</th><th scope="col">Against the text colour</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Loaf navy #1F3A5F</th><td>Body text, 11.48:1</td><td>It is the text colour</td></tr>
                        <tr><th scope="row">Crust #C8702E</th><td>Large text only, 3.61:1</td><td>Large text only, 3.18:1</td></tr>
                        <tr><th scope="row">Cream #FFF8F0</th><td>Not for text, 1.05:1</td><td>Body text, 10.9:1</td></tr>
                        <tr><th scope="row">Sage #6E9B88</th><td>Large text only, 3.13:1</td><td>Large text only, 3.67:1</td></tr>
                    </tbody>
                </table>
            </div>
            <p>So the page now says what each colour may do. Navy carries all body text. Cream is a background for navy text. Crust and Sage are for headings, large buttons with navy or white labels set large, and shapes, never for small text. Under WCAG 2.2, large means at least 24 pixels, or about 18.7 pixels in bold. To check a palette with more colours, every pair both ways, see our guide on how to <Link to="/blogs/brand-color-contrast-check">check brand colours for contrast</Link>.</p>
            <p>The logo itself does not need to pass. According to <a href="https://www.w3.org/TR/WCAG22/#contrast-minimum" target="_blank" rel="noopener noreferrer">WCAG 2.2, success criterion 1.4.3</a>, contrast rules have an exception for brand marks:</p>
            <blockquote cite="https://www.w3.org/TR/WCAG22/#contrast-minimum">
                <p>"Text that is part of a logo or brand name has no contrast requirement."</p>
                <p><cite>W3C, WCAG 2.2</cite>, <a href="https://www.w3.org/TR/WCAG22/#contrast-minimum" target="_blank" rel="noopener noreferrer">Success criterion 1.4.3 Contrast (Minimum), Logotypes</a>.</p>
            </blockquote>
            <h3 id="logo-on-dark">The logo that vanished</h3>
            <p>No rule makes a logo readable, though, and the preview showed the problem at once. On the light panel the logo looked fine. On the dark panel the orange loaf stayed visible, but the navy name almost disappeared. Anyone putting the logo on a dark photo, a black T-shirt or a dark website footer would have hit the same thing. The fix is a second version of the logo with the name in cream or white, named in the guide as "on dark backgrounds". Our post on <Link to="/blogs/logo-file-types">logo file types</Link> explains which files that version needs.</p>
            <h3 id="voice">The voice block</h3>
            <p>We chose Warm, Plain and Local as the three words, then gave them something concrete to hang on. Words we use: "Fresh today", "Baked in Barrackpore", "Ask us". Words we avoid: "Artisanal", "Premium" and one other big claim a small bakery could not prove. A writer can check a draft against a list like that, which no adjective allows.</p>
            <p>When we pressed Save as PDF, the page printed at the paper size set in the print window, A4 or Letter, with the colours and logo as shown. The generator said "Ready to save." once the brand name was in, which is the only field it insists on.</p>

            <h2 id="one-page-vs-full">One page vs a full brand book</h2>
            <div className="blog-table" role="region" aria-label="One page vs a full brand book" tabIndex={0}>
                <table>
                    <caption>One page vs a full brand book, our view for small businesses</caption>
                    <thead>
                        <tr><th scope="col"></th><th scope="col">One page</th><th scope="col">Full brand book</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Best for</th><td>One location, a few people making things</td><td>Several products, teams or agencies</td></tr>
                        <tr><th scope="row">Time to make</th><td>An afternoon</td><td>Weeks, usually with a designer</td></tr>
                        <tr><th scope="row">Covers</th><td>Logo, colours, fonts, voice</td><td>Also layouts, photography, templates, print</td></tr>
                        <tr><th scope="row">Risk</th><td>Leaves out rare cases</td><td>Nobody reads it</td></tr>
                    </tbody>
                </table>
            </div>
            <p>If you are still deciding what the brand itself is, the page comes later. Our post on <Link to="/blogs/logo-vs-brand-identity">logo vs brand identity</Link> explains the difference, and our post on <Link to="/blogs/logo-design-cost">what a logo costs</Link> covers the step before.</p>

            <h2 id="fonts-and-licences">Fonts and licences on the page</h2>
            <p>A font is software, and its licence decides where you may use it, so note where each one came from. Open fonts are the easy choice for a small brand. According to <a href="https://fonts.google.com/faq" target="_blank" rel="noopener noreferrer">the Google Fonts FAQ</a>, the fonts in its library are open source and free for business use:</p>
            <blockquote cite="https://fonts.google.com/faq">
                <p>"Yes, you can use them commercially, and even include them within a product that is sold commercially."</p>
                <p><cite>Google Fonts</cite>, <a href="https://fonts.google.com/faq" target="_blank" rel="noopener noreferrer">Frequently asked questions</a>.</p>
            </blockquote>
            <p>Most of those fonts use the SIL Open Font License, which allows use, changes and embedding. According to <a href="https://openfontlicense.org/open-font-license-official-text/" target="_blank" rel="noopener noreferrer">the official text of the SIL Open Font License 1.1</a>, the main thing you may not do is sell the font files on their own. A font bought from a foundry is different: its licence may count computers, website visits or app installs, so write the licence type next to the font name on your page.</p>
            <p>If you want the guide made for you, with the logo versions, colours and fonts chosen and tested, our <Link to="/services/brand-identity-design">brand identity design service</Link> ends with a brand guidelines document, and our <Link to="/services/logo-design">logo design service</Link> can include a version reversed for dark backgrounds.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-what">What should one-page brand guidelines include?</h3>
            <p>Your logo shown on light and dark with its smallest size and clear space, each colour with its hex code and the text it can carry, your heading and body fonts with weights and a base size, and three voice words with words you use and avoid.</p>
            <h3 id="q-enough">Is a one-page brand guide enough for a small business?</h3>
            <p>Usually, yes. A business with one logo and a few people making things for it needs the codes and rules people ask for most, and one page holds them. Add pages only when the same question keeps coming back.</p>
            <h3 id="q-size">What size should one-page brand guidelines be?</h3>
            <p>A4 or US Letter, whichever your printers and staff use, saved as a PDF. That size reads well on a screen too. Keep the logo files and the PDF together behind one link, so nobody uses an old copy.</p>
            <h3 id="q-free">Can I make brand guidelines for free?</h3>
            <p>Yes. Our brand style guide generator is free, needs no account and uses no AI: you fill in the blocks, it checks your colours and you save a PDF from your browser. Nothing you type or upload is sent anywhere.</p>
            <h3 id="q-update">How often should I update my brand guidelines?</h3>
            <p>Whenever something on the page changes, such as a new logo version, colour or font. Put the date on the page, replace the PDF behind the same link and tell the people who use it. A yearly look catches anything that has drifted.</p>

            <h2 id="methodology">Our methodology</h2>
            <p>We drew a placeholder logo for a made-up bakery, entered it with four colours, two fonts and voice words in our brand style guide generator in Chrome on Windows on 1 December 2026, and captured the preview. Contrast figures are the generator's own, computed with WCAG 2.2's formula. Quotes come from WCAG 2.2, the Google Fonts FAQ and the SIL Open Font License 1.1, read on 1 December 2026.</p>
            <h3 id="limitations">Limitations of this example</h3>
            <p>Monsoon Loaf is invented, so the page shows the method, not a brand that has been tested with customers. A real brand also needs its logo files in the right formats and, often, print colours, which one page leaves out. The preview shows a font only if it is installed on the device, so a designer should check the PDF on a computer that has your fonts.</p>
        </>
    );
}
`;export{e as default};