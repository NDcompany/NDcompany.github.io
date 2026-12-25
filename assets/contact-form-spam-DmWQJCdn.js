var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>Contact form spam is unwanted messages that bots and spammers send through your website's form. To stop it without annoying the people who write to you, check every message on your server in several small ways. Keep any visible puzzle for the rare visitor who looks like a bot. A hidden trap field, field checks and an invisible check from a service such as Cloudflare Turnstile catch most automated spam, and nobody has to pick out traffic lights. We counted what real websites do on 28 and 29 November 2026. Of 76,158 random homepages, 31,017 (40.7%) had a contact or enquiry form, and only 14.1% of those loaded a captcha script in their HTML. The rest rely on whatever their platform does behind the scenes, or on nothing.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>40.7% of the 76,158 homepages we read have a form that is not a search box. 14.1% of those form pages load a captcha script.</li>
                    <li>reCAPTCHA is on 3,946 form pages, Cloudflare Turnstile on 330 and hCaptcha on 43. A few load two at once.</li>
                    <li>On WordPress, 19.9% of form pages load a captcha. On Wix and GoDaddy's builder almost none do in the HTML, so whatever those builders do happens out of sight.</li>
                    <li>A puzzle can cost you real enquiries and shuts out some disabled visitors. A hidden trap field, server checks and an invisible check stop most bots without one.</li>
                    <li>Check every token on your server and keep your own record of used tokens. In October 2026 Cloudflare's check accepted one of our tokens twice, a few seconds apart.</li>
                    <li>Flag likely spam instead of deleting it, and save each message before you show the thank-you note, so a real enquiry is never lost.</li>
                </ul>
            </Callout>

            <h2 id="our-method">Our methodology</h2>
            <p>We took a random sample of websites from <a href="https://commoncrawl.org/" target="_blank" rel="noopener noreferrer">Common Crawl</a>, which is the open archive of the web. The sample is 1 in 40 of the registered domains in its December 2025 crawl, from pages it tagged as English. On 28 and 29 November 2026 we read one homepage per site with <Link to="/open-source/shoutingtoad">ShoutingToad</Link>, our own open-source crawler. ShoutingToad is the crawler we built for studies like this one. It made one ordinary request per page, obeyed robots.txt and ran no scripts. 76,158 homepages answered with a page. We counted a form when the HTML had a form that was not a search box, a form plugin by its file names, and a captcha by the script it loads. We then fetched 20 random flagged homepages again for each check and confirmed them with a second parser. All 20 reCAPTCHA pages and all 20 Turnstile pages were right, and 18 of 20 pages we had marked as having no captcha script really had none.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We only read public homepages. Our crawler named itself in its user agent and sent one ordinary request per page. It never filled in or sent a form. It obeyed robots.txt, so the 525 homepages that keep it out are not in the data. Our CSV holds totals only and names no website.</p>
            <h3 id="limitations">Limitations of this data</h3>
            <p>One caveat shapes everything below. We see the HTML a site sends in 2026, not what runs later. A form that loads its check when someone starts typing, as ours does, counts as having no captcha script. That is why 13,567 homepages mention a captcha somewhere in their code but only 5,915 load one up front. Read our figures as what a site does before anyone touches the form. The sample also began with pages Common Crawl tagged as English, so it holds no .nl sites. For the Netherlands we ran a separate, mostly Dutch-language sample with the same method, shown under Dutch websites vs the main sample.</p>
            <p>Each share also carries sampling error. As 95% confidence intervals, worked out with the Wilson score method from the counts in our CSV, the 40.7% of 76,158 homepages with a form runs from 40.4% to 41.1%, and the 14.1% of 31,017 form pages that load a captcha script runs from 13.7% to 14.4%. reCAPTCHA alone, at 12.7%, runs from 12.4% to 13.1%, and WordPress form pages load a captcha on 19.9% of 16,414 (19.3% to 20.6%).</p>

            <h2 id="how-many-protect-forms">How many websites protect their contact forms?</h2>
            <p>A web form is any box a visitor fills in and sends, and forms are common. 31,017 of the 76,158 homepages, 40.7%, carry a form that is not a search box. That includes a contact form, a quote request, a newsletter sign-up or a login. Only 4,359 of those 31,017 form pages, 14.1%, load a captcha script in the HTML.</p>
            <div className="blog-table" role="region" aria-label="Captchas on homepages with a form" tabIndex={0}>
                <table>
                    <caption>Which captcha script the 31,017 homepages with a form load, 28 to 29 November 2026</caption>
                    <thead>
                        <tr><th scope="col">Captcha script in the HTML</th><th scope="col">Form pages</th><th scope="col">Share of form pages</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">None</th><td>26,658</td><td>85.9%</td></tr>
                        <tr><th scope="row">reCAPTCHA</th><td>3,946</td><td>12.7%</td></tr>
                        <tr><th scope="row">Cloudflare Turnstile</th><td>330</td><td>1.1%</td></tr>
                        <tr><th scope="row">hCaptcha</th><td>43</td><td>0.1%</td></tr>
                        <tr><th scope="row">Two at once (reCAPTCHA with Turnstile or hCaptcha)</th><td>37</td><td>0.1%</td></tr>
                        <tr><th scope="row">Friendly Captcha</th><td>3</td><td>under 0.1%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>The platform made the biggest difference. On WordPress the owner picks a form plugin and adds a captcha, and our data shows about one in five form pages had one. Website builders run their forms their own way, and almost none of their pages load a captcha.</p>
            <Chart
                type="bar"
                unit="%"
                title="Homepages with a form that load a captcha script, by platform"
                data={[
                    ['WordPress (16,414 form pages)', 19.9],
                    ['Drupal (104)', 11.5],
                    ['Other or unknown (9,414)', 11.2],
                    ['Joomla (111)', 6.3],
                    ['GoDaddy builder (1,343)', 0.3],
                    ['Wix (3,423)', 0],
                ]}
                source="N&D Co. study of 76,158 homepages, read 28 to 29 November 2026"
                note="Share of each platform's homepages with a non-search form that load reCAPTCHA, Turnstile, hCaptcha or Friendly Captcha in their HTML. Drupal and Joomla are small samples."
            />
            <p>Wix is a website builder that runs its own forms, so do not read the Wix and GoDaddy figures as unprotected forms. A builder can check entries on its own servers or load a check only when someone starts to type, although our crawl sees neither. What the figures do show is that on a builder the spam protection is the builder's choice. On WordPress it is yours, and four in five WordPress form pages load no captcha script.</p>
            <p>Plain http is the unencrypted form of https. 9,007 of the homepages still load over plain http, and 2,018 of those have a form. Anything typed into them travels unencrypted, for example a name, an email address or a phone number. According to <a href="https://blog.chromium.org/2018/05/evolving-chromes-security-indicators.html" target="_blank" rel="noopener noreferrer">the Chromium blog on Chrome's security indicators</a>, Chrome marks such pages "Not secure". If your site is one of them, moving to https comes before any spam work. Our <Link to="/blogs/technical-seo-checklist">technical SEO checklist</Link> covers the move.</p>
            <h3 id="netherlands">Dutch websites vs the main sample</h3>
            <p>The Dutch sample is a second run of this study on .nl domains, because the main sample held none. It used the same December 2025 crawl and the same 1 in 40 rule but any language, so most of its 13,827 homepages are in Dutch and the main sample is mostly English. We read them on 30 November 2026. Forms were about as common in the Dutch sample, on 41.5% of homepages against 40.7%. Dutch form pages loaded a captcha script more often, though: 20.8% of them did, against 14.1% in the main sample, and so did 24.8% of Dutch WordPress form pages. Our post on <Link to="/blogs/dutch-website-security">how secure Dutch websites are</Link> covers the rest of that sample.</p>
            <div className="blog-table" role="region" aria-label="Dutch sample compared with the main sample" tabIndex={0}>
                <table>
                    <caption>Main sample vs Dutch (.nl) sample, homepages read 28 to 30 November 2026</caption>
                    <thead>
                        <tr><th scope="col">Measure</th><th scope="col">Main sample (76,158 homepages)</th><th scope="col">Dutch sample (13,827 homepages)</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Homepages with a form that is not a search box</th><td>31,017 (40.7%)</td><td>5,733 (41.5%)</td></tr>
                        <tr><th scope="row">Form pages that load a captcha script</th><td>4,359 (14.1%)</td><td>1,193 (20.8%)</td></tr>
                        <tr><th scope="row">Form pages with reCAPTCHA</th><td>3,946 (12.7%)</td><td>1,080 (18.8%)</td></tr>
                        <tr><th scope="row">Form pages with Cloudflare Turnstile</th><td>330 (1.1%)</td><td>84 (1.5%)</td></tr>
                        <tr><th scope="row">Form pages with hCaptcha</th><td>43 (0.1%)</td><td>21 (0.4%)</td></tr>
                        <tr><th scope="row">WordPress form pages that load a captcha script</th><td>19.9%</td><td>24.8%</td></tr>
                        <tr><th scope="row">Homepages with a known form tool</th><td>10,474 (13.8%)</td><td>2,603 (18.8%)</td></tr>
                        <tr><th scope="row">Homepages with Contact Form 7</th><td>7,612</td><td>1,957</td></tr>
                        <tr><th scope="row">Known form tool pages that load a captcha script</th><td>30.7%</td><td>41.5%</td></tr>
                        <tr><th scope="row">Plain http homepages with a form</th><td>2,018 of 9,007</td><td>283 of 1,186</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Plain http is rarer in the Dutch sample: 1,186 of the 13,827 homepages (8.6%) still load over it, against 11.8% in the main sample, and 283 of those have a form. Our hand check of the Dutch set confirmed all 19 reCAPTCHA pages that still answered, and 20 of 20 pages each for Turnstile, Contact Form 7 and forms that are not a search box. Of 20 pages we had marked as having no captcha script, 18 really had none, the same result as in the main sample.</p>

            <h2 id="why-captchas-annoy">Why a visible captcha costs you enquiries</h2>
            <p>A captcha is a test that asks a visitor to prove they are human before they can send a form. Each step between a visitor and the Send button is a point where they can give up. Anyone who gives up sends nothing, so you never find out what the captcha cost you.</p>
            <p>Puzzles are also hard for some disabled visitors. The W3C is the body that writes the web's accessibility standards, and it has a whole note on this problem. According to its note <a href="https://www.w3.org/TR/turingtest/" target="_blank" rel="noopener noreferrer">Inaccessibility of CAPTCHA on w3.org</a>, published in 2021, traditional captchas remain a problem for people with disabilities and are also getting easier for bots to beat. The note puts the problem this way:</p>
            <blockquote cite="https://www.w3.org/TR/turingtest/">
                <p>"Unfortunately the very nature of the interactive task inherently excludes many people with disabilities, resulting in a denial of service to these users."</p>
                <p><cite>W3C</cite>, <a href="https://www.w3.org/TR/turingtest/" target="_blank" rel="noopener noreferrer">Inaccessibility of CAPTCHA, Group Draft Note, 16 December 2021</a>.</p>
            </blockquote>
            <p>It asks site owners to weigh whether a captcha does its job at all. The same note suggests a hidden honeypot field as an approach that is easy to add and should be considered.</p>
            <p>The newer checks mostly avoid the puzzle. According to <a href="https://developers.cloudflare.com/turnstile/" target="_blank" rel="noopener noreferrer">Cloudflare's Turnstile documentation</a>, Managed mode shows a checkbox only when a visitor looks risky, and other modes never ask anything. Google's <a href="https://developers.google.com/recaptcha/docs/v3" target="_blank" rel="noopener noreferrer">reCAPTCHA v3 guide</a> gives each request a score without asking the visitor to do anything and leaves the decision to your site. <a href="https://docs.hcaptcha.com/" target="_blank" rel="noopener noreferrer">hCaptcha's developer guide</a> works the same way, with a token your server checks. Each check still sends some of the visitor's data, such as their IP address, to a third party, so your privacy policy has to name it.</p>
            <p>Each of the three includes a free option. Turnstile is on Cloudflare's <a href="https://developers.cloudflare.com/turnstile/plans/" target="_blank" rel="noopener noreferrer">Turnstile Free plan</a>. reCAPTCHA is now part of Google Cloud Fraud Defense, whose <a href="https://cloud.google.com/recaptcha/docs/compare-tiers" target="_blank" rel="noopener noreferrer">Essentials tier is free up to 10,000 assessments a month</a> but needs a Google Cloud billing account. hCaptcha lists a free plan on <a href="https://www.hcaptcha.com/pricing" target="_blank" rel="noopener noreferrer">hCaptcha's pricing page</a>. We checked all three pages on 30 November 2026.</p>

            <h2 id="stop-spam-without-a-puzzle">How to stop contact form spam without a puzzle</h2>
            <p>No single check stops all spam. Several cheap ones in a row do most of the work, and none of them asks a real visitor to do anything. This is the best practice we follow, in the order a message meets each check.</p>
            <ol>
                <li><strong>A hidden trap field.</strong> A trap field is an extra field that people never see. Many bots fill in every field they find, so a message with that field filled in almost certainly came from one. Hide it from screen readers as well as from the eye, take it out of the tab order and switch off autofill, or a real visitor's browser may fill it in and lose their message.</li>
                <li><strong>Checks on the fields themselves.</strong> Field checks are the cheapest layer. Give every field a maximum length, check the email address has a valid shape and refuse a name that holds a web link or an email address. A real person's name never does, and when you refuse it, tell the visitor why so they can fix it.</li>
                <li><strong>An invisible human check, verified on your server.</strong> Turnstile, reCAPTCHA v3 and hCaptcha all give the browser a token, which is a short code your server checks. That token proves nothing until your server sends it to the provider and gets a yes. A check that runs only in the browser stops nothing, because a bot simply skips it.</li>
                <li><strong>Origin and rate limits.</strong> An origin check is a test of which page sent the message. Accept a message only from your own website's pages, and limit how many messages one visitor can send in a short time. <a href="https://developers.cloudflare.com/waf/rate-limiting-rules/" target="_blank" rel="noopener noreferrer">Cloudflare's rate limiting rules</a> can do the second without any code.</li>
                <li><strong>Flag doubtful messages, do not drop them.</strong> Some spam is written by people, and no check can tell it from a real enquiry with certainty. Mark a message that looks like spam, for example in the email subject, and let a person decide.</li>
                <li><strong>Save first, then say thank you.</strong> This step is the one that protects real enquiries. Store every message before your page tells the visitor it was sent. An email can fail, and the visitor will never send the message again.</li>
            </ol>
            <p>If spam still gets through after all six, a spam filtering service that reads the message text is the next step. The trade-off is that it sends your messages to another company. On WordPress the best known is <a href="https://akismet.com/" target="_blank" rel="noopener noreferrer">Akismet, Automattic's spam filter</a>. Add a visible challenge last, and only for visitors who already look like bots, which is what Turnstile's Managed mode does on its own.</p>

            <h2 id="what-we-built">What we built for our own contact form</h2>
            <p>Our site is a static site: the pages are plain files with no server of our own behind them. So <Link to="/#contact">the contact form on our homepage</Link> sends each message to a small program on Cloudflare, a Worker, which checks it, saves it and emails it to us. We built it in October 2026 to replace our old site's form, a Google Form. That form had collected the usual spam: links stuffed into the name field and the same few offers again and again.</p>
            <p>The Worker's checks, in the order they run, are below. We do not publish the exact limits or word lists, because they would help the people we are keeping out. As a result, the list says what each check does, not how strict it is.</p>
            <ul>
                <li>Turnstile is Cloudflare's human check. In Managed mode, it loads only when a visitor first clicks or tabs into the form. Nobody who just reads the page downloads it, and the page stays fast. Most visitors never see it; it shows a checkbox only when it is unsure.</li>
                <li>A hidden trap field sits in the form, hidden from people and screen readers and is never reached with the Tab key. When it is filled in, the Worker answers as if the message was sent and stores nothing, so a bot learns nothing.</li>
                <li>Each Turnstile token is checked twice. Cloudflare's documentation says a Turnstile token is meant for one use. On 20 October 2026, as we tested the form, Cloudflare's check accepted the same token twice, a few seconds apart. That fits what Cloudflare now writes in its <a href="https://developers.cloudflare.com/turnstile/get-started/server-side-validation/" target="_blank" rel="noopener noreferrer">Turnstile server-side validation guide</a>: the reuse check is eventually consistent, and requests close together may both succeed. So after Cloudflare says yes, our Worker checks its own record: it keeps a fingerprint of each token it accepts for a day and refuses a second use itself.</li>
                <li>A name with a link or an email address in it is refused, and the form asks the visitor for just their name.</li>
                <li>Likely spam is marked, never refused. A message that looks like the spam our old form received is still saved and emailed, with "[Likely spam]" at the start of the subject and a line saying why. A real enquiry can mention the same things, and we would rather read one spam message than lose one client. Marked messages also do not count as leads in our analytics.</li>
                <li>The database is the first stop for every message. Only when that works does the visitor see "Thank you". If the email to us fails, the message waits in the database.</li>
                <li>Links in the message arrive in our inbox as text that cannot be clicked, and the monthly backup file marks any cell that starts like a spreadsheet formula, so opening a spam message cannot run anything.</li>
            </ul>
            <p>We also limit how many requests one visitor can send in a few seconds, using a Cloudflare rate limit rule in front of the Worker. Cloudflare's own guide explains why our second token check matters:</p>
            <blockquote cite="https://developers.cloudflare.com/turnstile/get-started/server-side-validation/">
                <p>"Turnstile tokens are intended for single use, but token-reuse detection is eventually consistent."</p>
                <p><cite>Cloudflare</cite>, <a href="https://developers.cloudflare.com/turnstile/get-started/server-side-validation/" target="_blank" rel="noopener noreferrer">Turnstile server-side validation</a>.</p>
            </blockquote>
            <p>The form stores no IP address. The visitor's IP goes only to Turnstile's check, which needs it. Our <Link to="/privacy">privacy policy</Link> names each service the form uses.</p>

            <h2 id="static-site-forms">Form service vs your own function on a static website</h2>
            <p>A static site is a set of plain files with no server to receive a form. That is true whether it is built with a static site generator, exported from a builder or written by hand. You have two practical options.</p>
            <ul>
                <li>A form service is a hosted tool: you point the form at the service's address and it emails you each message. It is the quickest route. Formspree is a form service of this kind, and it was on 37 homepages in our sample. Before you choose one, check where it stores messages, how long it keeps them and what spam checks its plan includes.</li>
                <li>A small function of your own is the other route: a Cloudflare Worker or a similar function, like ours, gives you every check in the list above and keeps the messages in your own account. It needs a developer to set up. Cloudflare's free Workers plan covers our form.</li>
            </ul>
            <p>Either way, the human check must be verified on the service or your function, never in the page. A static page can show the Turnstile widget, but only the server side can tell whether the token is real.</p>

            <h2 id="form-plugins">Which form plugins load a captcha</h2>
            <p>A form plugin is an add-on that draws the form on a WordPress page. Most of the forms we could identify were WordPress plugins: 10,290 of the 10,474 homepages with a known form tool. How often a captcha appears depends a lot on the plugin.</p>
            <div className="blog-table" role="region" aria-label="Captcha use by form plugin" tabIndex={0}>
                <table>
                    <caption>Homepages with each form plugin or embedded form service that also load a captcha script, 28 to 29 November 2026</caption>
                    <thead>
                        <tr><th scope="col">Form plugin or service</th><th scope="col">Homepages</th><th scope="col">With a captcha script</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Contact Form 7</th><td>7,612</td><td>2,303 (30.3%)</td></tr>
                        <tr><th scope="row">Gravity Forms</th><td>1,071</td><td>574 (53.6%)</td></tr>
                        <tr><th scope="row">WPForms</th><td>918</td><td>196 (21.4%)</td></tr>
                        <tr><th scope="row">Formidable</th><td>294</td><td>58 (19.7%)</td></tr>
                        <tr><th scope="row">Fluent Forms</th><td>246</td><td>39 (15.9%)</td></tr>
                        <tr><th scope="row">Ninja Forms</th><td>149</td><td>31 (20.8%)</td></tr>
                        <tr><th scope="row">HubSpot forms</th><td>115</td><td>8 (7.0%)</td></tr>
                        <tr><th scope="row">Formspree</th><td>37</td><td>0</td></tr>
                    </tbody>
                </table>
            </div>
            <p>A low share is not a verdict on a plugin. A plugin with its own hidden field, or a service such as HubSpot that checks messages on its own servers, needs no captcha script in the page. Our hand check also found that one of 20 pages we had counted as Contact Form 7 used something else. So treat the table as a picture of what owners switch on, and look up what your own plugin does before you add another layer.</p>
            <p>If your form plugin lacks the human check you want, a separate plugin can add it. The free <a href="https://wordpress.org/plugins/hcaptcha-for-forms-and-more/" target="_blank" rel="noopener noreferrer">hCaptcha for WP plugin on WordPress.org</a> lists Contact Form 7 among the plugins it works with. Its page says it can wait for a visitor to interact with the page before it loads the hCaptcha script, so people who only read the page never download it. We have not tested it ourselves.</p>

            <h2 id="checklist">A checklist for your contact form</h2>
            <p>This checklist is a quick test. Go through it on your own site, or ask whoever built it. Each one takes minutes to check.</p>
            <ol>
                <li>The page with the form loads over https, with no warning in the browser.</li>
                <li>Send yourself a test message. It arrives, and so does a reply to it.</li>
                <li>There is a hidden trap field, and it is hidden from screen readers too.</li>
                <li>If you use Turnstile, reCAPTCHA or hCaptcha, its token is checked on the server. That check needs the provider's secret key, so if your setup never asked for one, find out how the token is checked.</li>
                <li>Nobody has to solve a puzzle unless the check is unsure about them.</li>
                <li>Messages are saved somewhere besides your inbox: in the plugin, the form service or a database.</li>
                <li>Doubtful messages are marked or held for review, not deleted without a trace.</li>
                <li>Your privacy policy names the form service and the human check.</li>
                <li>The form works with a keyboard alone, and every field has a label a screen reader announces. Our <Link to="/blogs/small-business-website-accessibility-study">study of small business website accessibility</Link> lists the failures we found most often.</li>
            </ol>
            <p>Some messages that get past all of this are not ordinary spam. A fake client brief is one example: agencies in particular get messages that pose as client briefs and lead to a fake sign-in page. We wrote up one we received in <Link to="/blogs/quatgio-scam-email">the Quatgio scam email</Link>. A form cannot stop those, so read an unexpected brief carefully before you click its links.</p>
            <p>If you would rather have someone build or fix your form, it is part of our <Link to="/services/website-design-development">website design and development service</Link>. If you are planning a new site, put the form's checks into the brief from the start: our guide to <Link to="/blogs/plan-a-business-website">planning a business website</Link> shows what else belongs there.</p>

            <h2 id="questions">Frequently asked questions</h2>
            <h3 id="q-stop-spam">How do I stop spam on my contact form without a captcha?</h3>
            <p>Add a hidden trap field, check every field on your server and verify an invisible human check such as Cloudflare Turnstile on your server. Save every message and flag doubtful ones. In 2026 we counted 31,017 homepages with a form, and 85.9% of them loaded no captcha script. So most sites already rely on checks like these, or on nothing.</p>
            <h3 id="q-honeypot">What is a honeypot field?</h3>
            <p>A honeypot field is a form field that people never see but many bots fill in. A message with that field filled in almost certainly came from a bot. The W3C's 2021 note on captcha accessibility suggests it as an approach that is easy to add. Hide it from screen readers and switch off autofill.</p>
            <h3 id="q-recaptcha-turnstile">reCAPTCHA vs Turnstile: which is better for a small website?</h3>
            <p>Both can check visitors without a puzzle, and both have a free option. In our 2026 sample, reCAPTCHA was on 3,946 form pages and Turnstile on 330. reCAPTCHA's free Essentials tier needs a Google Cloud billing account. Turnstile's Managed mode shows a checkbox only to visitors who look risky.</p>
            <h3 id="q-static">How do I add a contact form to a static website?</h3>
            <p>Point the form at a form service that emails you each message, or at a small function of your own, such as a Cloudflare Worker. Our own form runs on a Worker that checks, saves and emails each message. Formspree was on 37 homepages in our 2026 sample. Verify the human check on the server, never in the page.</p>
            <h3 id="q-captcha-hurt">Do captchas cost you enquiries?</h3>
            <p>A visible puzzle can. Each extra step before the Send button is a point where a visitor can give up, and you never see the messages that were not sent. The W3C's 2021 note also says traditional captchas exclude many people with disabilities. An invisible check avoids most of that cost.</p>

            <h2 id="the-data">The data</h2>
            <p>The data file is a CSV with the counts behind every figure in this post. Download the <a href="/assets/data/contact-forms-captchas-2026.csv">CSV file of forms and captchas by platform, connection and form plugin</a>. It holds aggregate counts only and names no website. The study read each homepage once, on 28 or 29 November 2026, so a site may have changed since.</p>
        </>
    );
}
`;export{e as default};