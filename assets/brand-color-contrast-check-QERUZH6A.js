var e=`import { Link } from 'react-router-dom';
import { Callout, Figure } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>To check your brand colours for contrast, put every colour in a grid against every other colour, both ways round, and compare each pair's contrast ratio with the WCAG minimums: 4.5:1 for body text, 3:1 for large text, buttons and icons. A contrast ratio is a number from 1:1 to 21:1 that says how far apart two colours are in lightness. We ran our own six brand colours through that grid on 1 December 2026. Our purple failed on white at 2.72:1, and one pair missed body text by 0.01.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>Body text needs 4.5:1 against its background, and large text, buttons and icons need 3:1, under WCAG 2.2 level AA.</li>
                    <li>Low contrast text was the most common failure in our study, on 232 of 385 US small business homepages (60%).</li>
                    <li>Our own purple scored 2.72:1 on white and 7.26:1 on our dark background, so we use it only in dark mode.</li>
                    <li>A ratio of 4.49:1 fails. The W3C says the numbers are thresholds and must not be rounded up.</li>
                </ul>
            </Callout>

            <p>This guide is for business owners, designers and marketers who have a set of brand colours and want to know which ones they can put text on. It explains the numbers, shows how to test a whole palette at once with our free <Link to="/tools/color-palette-contrast-checker">color palette contrast checker</Link>, and walks through our own palette, failures included. If you are writing the rules down for others, our guide to <Link to="/blogs/brand-style-guide">what goes into a brand style guide</Link> shows where the results belong.</p>

            <h2 id="what-the-numbers-mean">What the contrast numbers mean</h2>
            <p>The contrast ratio compares the relative luminance of two colours, which is how light each one looks to the eye once red, green and blue are weighted. Black on white is 21:1, the highest possible, and a colour on itself is 1:1. The minimum for text comes from WCAG 2.2, the W3C's accessibility standard. According to <a href="https://www.w3.org/TR/WCAG22/#contrast-minimum" target="_blank" rel="noopener noreferrer">WCAG 2.2, success criterion 1.4.3</a>, the rule reads:</p>
            <blockquote cite="https://www.w3.org/TR/WCAG22/#contrast-minimum">
                <p>"The visual presentation of text and images of text has a contrast ratio of at least 4.5:1, except for the following:"</p>
                <p><cite>W3C, WCAG 2.2</cite>, <a href="https://www.w3.org/TR/WCAG22/#contrast-minimum" target="_blank" rel="noopener noreferrer">Success criterion 1.4.3 Contrast (Minimum)</a>.</p>
            </blockquote>
            <p>The first exception is large text, which needs 3:1. WCAG defines large as at least 18 point, or 14 point bold, which is about 24 pixels, or about 18.7 pixels in bold, on a web page. A second rule, success criterion 1.4.11, asks for 3:1 for the parts of buttons, form fields and icons that people need to see to use them. A stricter level, AAA, asks for 7:1 for body text, but the W3C does not expect whole sites to meet it.</p>
            <p>The W3C is firm that the minimums are hard lines. According to <a href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html" target="_blank" rel="noopener noreferrer">the W3C's Understanding page for 1.4.3</a>, a near miss is a miss:</p>
            <blockquote cite="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html">
                <p>"When comparing the computed contrast ratio to the Success Criterion ratio, the computed values should not be rounded (e.g., 4.499:1 would not meet the 4.5:1 threshold)."</p>
                <p><cite>W3C Web Accessibility Initiative</cite>, <a href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html" target="_blank" rel="noopener noreferrer">Understanding SC 1.4.3: Contrast (Minimum)</a>.</p>
            </blockquote>
            <p>The same page explains where 4.5:1 comes from: it makes up for the loss of contrast sensitivity of someone with vision of about 20/40, which it describes as typical at around age 80. Customers in their sixties and seventies, people reading a phone in sunlight and anyone with a cheap or dimmed screen all benefit.</p>

            <h2 id="why-every-pair">Why check every pair, not one</h2>
            <p>A brand rarely has one text colour on one background. Buttons put white on the brand colour, footers put light text on dark, and social posts mix all of them. Testing one pair at a time misses the combinations nobody thought to test, and those are where failures hide. Low contrast is the most common problem on the web. According to <a href="https://webaim.org/projects/million/#contrast" target="_blank" rel="noopener noreferrer">WebAIM's 2026 report on the top million home pages</a>, low contrast text was found on 83.9% of them, with 34 separate cases per page on average.</p>
            <p>Small businesses are no different. In our <Link to="/blogs/small-business-website-accessibility-study">study of 385 US small business homepages</Link> in November 2026, text with too little contrast was the most common failure, on 232 of them. Most of it starts as a design choice, such as pale grey body text or a light brand colour used for links, so the palette is the cheapest place to fix it: once, before anyone builds a page.</p>

            <h2 id="how-to-check">How to check a brand palette for contrast, step by step</h2>
            <p>You need your colours as hex codes, such as #11121A. If you only have a logo file, the checker can pick its main colours out of it in your browser.</p>
            <ol>
                <li>List every colour you use for text, backgrounds, buttons and icons, with a short name for each. Include white and your darkest colour, even if they feel too obvious to count.</li>
                <li>Paste the list into the <Link to="/tools/color-palette-contrast-checker">color palette contrast checker</Link>, or add the colours one by one. It takes up to 12.</li>
                <li>Read the grid. Each row is a text colour and each column a background, so every pair appears twice, once each way round.</li>
                <li>Mark each pair by its job: body text (4.5:1), large text and buttons (3:1), or decoration only (below 3:1).</li>
                <li>For a colour that fails where you need it, try the darker or lighter shade of the same hue that the checker suggests, and test it again.</li>
                <li>Copy the passing pairs or download them as a CSV, and put them in your style guide so nobody has to guess.</li>
            </ol>
            <Figure
                src="/assets/blog/brand-color-contrast-check/color-palette-contrast-checker-add-colors.webp"
                width={1000}
                height={593}
                copies={[480, 640]}
                alt="The color palette contrast checker with our six brand colours entered, each row with a name, a hex code and a colour picker; marks show 1 the name box, 2 the hex box and 3 the Paste a list button, which fills every row from one line of text"
                caption="Steps 1 and 2. Give each colour a name (1) and a hex or RGB code (2), or paste a list (3) and the checker fills the rows for you."
            />

            <h2 id="our-palette">Our own palette in the grid</h2>
            <p>The screenshots below are from a real run of the checker on our own colours.</p>
            <p>We tested the six colours our site uses most: Ink (#11121A) for text, White, Night (#0A0A0F) for the dark theme's background, Logo backdrop (#333446) behind our logo, Purple (#A78BFA) as the dark theme's accent and Grey (#6B6B6B) for quieter text. The grid had 30 pairs. Eight of them passed AAA, our main text pairs among them, and 12 failed even the 3:1 for large text.</p>
            <Figure
                src="/assets/blog/brand-color-contrast-check/color-palette-contrast-checker-grid-annotated.webp"
                width={1000}
                height={720}
                copies={[480, 640]}
                alt="Contrast grid from the color palette contrast checker for our six brand colours on 1 December 2026, with four numbered marks: 1 on the Purple row, the text colour; 2 on the White column, the background; 3 on their crossing, Purple text on White at 2.72 to 1, marked Fails; 4 on Logo backdrop text on Purple, 4.49 to 1, marked Large text only; every other pair shows its ratio and the labels it earns"
                caption="Our brand colours in the color palette contrast checker, 1 December 2026. Rows are the text colour (1) and columns the background (2). Purple on white (3) fails at 2.72 to 1, and the logo backdrop on purple (4) reaches large text only at 4.49 to 1."
            />
            <div className="blog-table" role="region" aria-label="Pairs from our palette" tabIndex={0}>
                <table>
                    <caption>Pairs from our palette, measured on 1 December 2026 (sample: our six brand colours)</caption>
                    <thead>
                        <tr><th scope="col">Text on background</th><th scope="col">Ratio</th><th scope="col">Good for</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Ink on White</th><td>18.66:1</td><td>Body text, AAA</td></tr>
                        <tr><th scope="row">White on Night</th><td>19.75:1</td><td>Body text, AAA</td></tr>
                        <tr><th scope="row">Purple on Night</th><td>7.26:1</td><td>Body text, AAA</td></tr>
                        <tr><th scope="row">Grey on White</th><td>5.33:1</td><td>Body text</td></tr>
                        <tr><th scope="row">Logo backdrop on Purple</th><td>4.49:1</td><td>Large text only</td></tr>
                        <tr><th scope="row">Grey on Night</th><td>3.71:1</td><td>Large text only</td></tr>
                        <tr><th scope="row">Purple on White</th><td>2.72:1</td><td>Not for text</td></tr>
                    </tbody>
                </table>
            </div>
            <h3 id="purple">The purple that only works in the dark</h3>
            <p>Purple on white came out at 2.72:1, well under even the 3:1 for large text. On our Night background it reached 7.26:1, an AAA pass. That matches how we already use it: our site keeps purple for the dark theme's links, borders and highlights and never puts it on white. If we ever wanted purple text on white, the checker's nearest passing shade was #7E55F8 at 4.62:1, a deeper version of the same hue.</p>
            <h3 id="near-miss">A near miss we cannot round up</h3>
            <p>Logo backdrop text on a purple background scored 4.49:1. A designer eyeballing that would call it fine, and a checker that rounds to one decimal would show 4.5. Under the W3C's rule it fails for body text and passes only for large text, so we would use that pair for a heading or a big button label, never a paragraph.</p>
            <h3 id="grey">The grey that passes on one side only</h3>
            <p>Grey passed for body text on white at 5.33:1 and dropped to large text only on Night at 3.71:1. That is an easy trap with dark themes: a grey chosen for the light version gets carried over to the dark one and fails there. Our dark theme uses a lighter grey, #B8B8D1, for its quieter text.</p>

            <h2 id="body-vs-large-vs-buttons">Body text vs large text vs buttons: what each pair can do</h2>
            <p>A pair that fails for one job can still be right for another. This is how we read each band of the grid:</p>
            <div className="blog-table" role="region" aria-label="What each contrast band allows" tabIndex={0}>
                <table>
                    <caption>What each contrast band allows, from WCAG 2.2 level AA</caption>
                    <thead>
                        <tr><th scope="col">Ratio</th><th scope="col">Body text</th><th scope="col">Large text</th><th scope="col">Buttons, icons, field borders</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">7:1 and above</th><td>Yes, AAA</td><td>Yes</td><td>Yes</td></tr>
                        <tr><th scope="row">4.5:1 to under 7:1</th><td>Yes</td><td>Yes</td><td>Yes</td></tr>
                        <tr><th scope="row">3:1 to under 4.5:1</th><td>No</td><td>Yes</td><td>Yes</td></tr>
                        <tr><th scope="row">Under 3:1</th><td>No</td><td>No</td><td>Decoration only</td></tr>
                    </tbody>
                </table>
            </div>

            <h2 id="what-to-do">What to do with a colour that fails</h2>
            <p>You rarely need to change a brand colour. You change where it goes:</p>
            <ul>
                <li>Keep a light brand colour for large headings, big buttons with dark text, or backgrounds behind dark text.</li>
                <li>Add a darker shade of the same hue for links and small text on white. The checker suggests the nearest one that passes.</li>
                <li>If the colour works only on dark backgrounds, say so in the style guide, as we do for our purple.</li>
                <li>Never rely on colour alone to show meaning, such as red for an error. Add a word or an icon.</li>
            </ul>
            <Figure
                src="/assets/blog/brand-color-contrast-check/color-palette-contrast-checker-suggested-shades-annotated.webp"
                width={1000}
                height={424}
                copies={[480, 640]}
                alt="The Fixes for failing shades cards in the color palette contrast checker for our palette; on the Purple card, marks show 1 the current colour #a78bfa, 2 the suggested darker shade #7e55f8, 3 its ratio of 4.62 to 1 and 4 the Use this button, which adds the shade to the palette"
                caption="Step 5, the nearest shade that passes. For our purple (1) the checker suggests #7e55f8 (2), a ratio of 4.62 to 1 against white (3). Use this (4) adds it to the palette."
            />
            <p>Your logo itself is exempt. WCAG's own exceptions to 1.4.3 say that "text that is part of a logo or brand name has no contrast requirement", according to <a href="https://www.w3.org/TR/WCAG22/#contrast-minimum" target="_blank" rel="noopener noreferrer">the text of WCAG 2.2</a>. That covers the logo, not the tagline or menu set in the same colours beside it.</p>
            <p>If your brand colours are still being chosen, test them before anything is printed. Our <Link to="/services/brand-identity-design">brand identity design service</Link> checks every pair before a palette is signed off, and our <Link to="/services/website-design-development">website design and development service</Link> builds the site with the pairs that pass. For the difference between a logo and the system around it, see <Link to="/blogs/logo-vs-brand-identity">logo vs brand identity</Link>.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-good-ratio">What is a good contrast ratio for text?</h3>
            <p>At least 4.5:1 for normal text and 3:1 for large text, the WCAG 2.2 level AA minimums. Large means at least 24 pixels, or about 18.7 pixels in bold. Black on white is 21:1, and 7:1 meets the stricter AAA level.</p>
            <h3 id="q-many-colours">How do I check more than two colours at once?</h3>
            <p>Use a palette checker that builds a grid, so each colour is tested as text and as background against every other one. Our color palette contrast checker takes up to 12 colours and runs in your browser, with nothing uploaded.</p>
            <h3 id="q-wcag-22">Did WCAG 2.2 change the contrast rules?</h3>
            <p>No. The contrast criteria, 1.4.3, 1.4.6 and 1.4.11, read the same in WCAG 2.1 and 2.2. Version 2.2 added other criteria, such as focus appearance and target size, so a palette that passed under 2.1 still passes.</p>
            <h3 id="q-buttons">What contrast do buttons need?</h3>
            <p>The button's text needs 4.5:1 against the button colour, or 3:1 if it is large. The button's edge, or anything else that shows it is a button, needs 3:1 against the colour around it, under success criterion 1.4.11.</p>
            <h3 id="q-brand-fails">What if my main brand colour fails on white?</h3>
            <p>Keep it, and change where it goes. Use it for large headings, backgrounds behind dark text or buttons with dark labels, and add a darker shade of the same hue for links and small text. Write both into your style guide.</p>

            <h2 id="methodology">Our methodology</h2>
            <p>We took the six hex codes our site's stylesheets use most often, pasted them into the color palette contrast checker in Chrome on Windows on 1 December 2026, and read all 30 pairs. The checker computes ratios with WCAG 2.2's relative luminance formula and does not round them. Definitions and thresholds come from WCAG 2.2 and the W3C's Understanding pages; the share of failing sites comes from our November 2026 study and WebAIM's February 2026 report.</p>
            <h3 id="limitations">Limitations of this check</h3>
            <p>Contrast is one accessibility check among many, and a palette that passes can still be used badly, for example as thin text over a busy photo. The ratio also says nothing about colour blindness, where two colours with good contrast can still look alike. Our palette is small and mostly very dark or very light, so a brand built on mid-tones will have many more pairs in the middle band.</p>
        </>
    );
}
`;export{e as default};