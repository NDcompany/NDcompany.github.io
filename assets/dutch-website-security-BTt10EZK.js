var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>Dutch websites are mostly encrypted but thinly protected. On 30 November 2026 we read the homepages of 13,827 .nl websites drawn at random. In our sample, 91.4% load over HTTPS, which is higher than the 88.2% we found in our main study of 76,158 mostly English homepages. Yet 55.5% of the Dutch homepages send none of the six security headers a browser can use to protect visitors. This post shows what we measured, how the Netherlands compares and what a business owner can fix in an afternoon.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>In our 2026 sample, 12,641 of 13,827 .nl homepages (91.4%) use HTTPS.</li>
                    <li>Only 29.6% of those HTTPS homepages in the sample send HSTS, the header that keeps browsers on HTTPS.</li>
                    <li>7,668 Dutch homepages in the sample (55.5%) send none of six security headers, against 47.3% in our main sample.</li>
                    <li>WordPress runs 53.1% of the Dutch sample, and 67.6% of those WordPress homepages send no security header at all.</li>
                    <li>Dutch form pages in the sample load a captcha more often: 20.8% against 14.1% in the main study.</li>
                    <li>Of 762 Dutch sites with language versions in the sample, 77.6% get every version right.</li>
                </ul>
            </Callout>

            <h2 id="our-method">Our methodology</h2>
            <p>Our methodology is a passive read of each homepage, the same view any visitor's browser gets. <a href="https://commoncrawl.org/" target="_blank" rel="noopener noreferrer">Common Crawl</a>, a free public archive of the web, saved its December 2025 crawl. From its index we took one site in 40 among the .nl domains, in any language, and one homepage per domain. We then read those 16,943 homepages ourselves on 30 November 2026 with <Link to="/open-source/shoutingtoad">ShoutingToad</Link>, our own open-source crawler. We checked 13,827 homepages that answered with a normal page, and our data covers those 13,827. In practice, most of them are Dutch-language pages: 10,657 declare Dutch as their language, 1,686 English and 1,421 none.</p>
            <p>We analyzed only what a browser receives: the response headers, the HTML and the addresses of the files a page loads. Nothing here is a scan for holes or an attack. The method is the same one we used for our main sample of 76,158 homepages, which holds no .nl sites, so the two can be set side by side. That comparison has one catch, though. The main sample is mostly English-language pages, and this one is mostly Dutch, so the two describe different parts of the web.</p>
            <h3 id="hand-check">How we checked our own counts</h3>
            <p>A hand check is a second look at a random handful of the sites behind a figure. For each key figure we fetched up to 20 flagged homepages again on 30 November 2026. HSTS, CSP, old WordPress branches, old jQuery, Contact Form 7, Turnstile and active mixed content were confirmed on 20 of 20. reCAPTCHA was confirmed on all 19 that still answered, and the PHP version on 16 of 20, because 4 sites had updated or hidden it since. The full counts are in our <a href="/assets/data/website-security-2026.csv">data file (CSV)</a>.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read each homepage with one ordinary request, as a visitor's browser would, and tested nothing on the sites. ShoutingToad ran with its default settings, so it obeyed each site's robots.txt, the file our <Link to="/tools/ai-crawler-checker">free AI crawler checker</Link> reads, and named itself in its user agent. The 71 homepages whose robots.txt kept it out are left out of the data. We publish counts only, so no site in the sample is named.</p>

            <h2 id="https">Is HTTPS the norm on Dutch websites?</h2>
            <p>HTTPS is the encrypted version of the web's protocol, and on Dutch websites it is close to universal. In our 2026 sample, 12,641 of 13,827 homepages (91.4%) load over HTTPS, and only 1,186 still answer on plain http. Compared to our main study, which found 88.2%, that is higher. HSTS is much rarer. It is the header that tells a browser to use HTTPS for a site every time, so a visitor cannot be quietly moved to an unencrypted connection. Just 3,740 of the HTTPS homepages in our sample (29.6%) send it, against 39.7% in the main sample.</p>
            <p>The Dutch government already treats both as basic protection. According to <a href="https://www.forumstandaardisatie.nl/open-standaarden/https-en-hsts" target="_blank" rel="noopener noreferrer">Forum Standaardisatie, the Dutch standards body for government</a>, public organisations have been legally required to use HTTPS and HSTS on their public websites since 1 July 2023. Its page gives the reason in one line:</p>
            <blockquote cite="https://www.forumstandaardisatie.nl/open-standaarden/https-en-hsts">
                <p>Beide standaarden zijn basisbeveiliging tegen ongewenste omleidingen en het onderscheppen van webverkeer.</p>
                <cite><a href="https://www.forumstandaardisatie.nl/open-standaarden/https-en-hsts" target="_blank" rel="noopener noreferrer">Forum Standaardisatie, HTTPS en HSTS</a></cite>
            </blockquote>
            <p>In English: both standards are basic security against unwanted redirects and the interception of web traffic. The rule binds government bodies, not businesses. Still, it shows what the Dutch state treats as the minimum, and in our sample seven in ten .nl homepages on HTTPS fall short of it. Our <Link to="/blogs/technical-seo-checklist">technical SEO checklist</Link> covers finishing the move to HTTPS.</p>

            <h2 id="headers">What are security headers, and how many Dutch sites send them?</h2>
            <p>Security headers are short instructions a server sends with every page, telling the browser how to protect the visitor. We counted six: HSTS, Content-Security-Policy, frame protection, X-Content-Type-Options, Referrer-Policy and Permissions-Policy. In our 2026 sample, 7,668 Dutch homepages (55.5%) send none of them, and only 417 (3.0%) send all six. Frame protection is on 23.1% and nosniff on 30.1%. Content-Security-Policy, the strongest, appears on 12.9%, and only 4.4% include a rule for scripts, which is the part that blocks injected code.</p>
            <Chart
                type="bar"
                title="How many of six security headers each .nl homepage sends"
                data={[
                    ['None', 7668],
                    ['One', 1922],
                    ['Two', 1303],
                    ['Three', 1179],
                    ['Four', 829],
                    ['Five', 509],
                    ['All six', 417],
                ]}
                source="N&D Co. study of 13,827 .nl homepages, read 30 November 2026"
                note="Number of homepages. Headers read from each homepage's response."
            />

            <h2 id="wordpress">WordPress vs other platforms on .nl sites</h2>
            <p>The platform is the software a site runs on, and in our data it decides most of the result. WordPress runs 7,342 of the Dutch homepages in our sample (53.1%), far more than the 38.1% we found in the main study. For example, 4,963 of those Dutch WordPress homepages (67.6%) send no security header at all, because WordPress leaves headers to the host or a plugin. In contrast, all 456 Wix homepages in the sample send at least one. Wix is a hosted website builder, and it sets headers on its own servers for every customer. As a result, a Dutch business on WordPress has to ask its host or <Link to="/services/website-design-development">web developer</Link> to add them.</p>
            <div className="blog-table" role="region" aria-label="Security headers by platform, Dutch sample" tabIndex={0}>
                <table>
                    <caption>Dutch sample by platform, homepages read 30 November 2026</caption>
                    <thead>
                        <tr><th scope="col">Platform</th><th scope="col">Homepages</th><th scope="col">HTTPS</th><th scope="col">No security header</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">WordPress</th><td>7,342</td><td>95.7%</td><td>67.6%</td></tr>
                        <tr><th scope="row">Wix</th><td>456</td><td>100%</td><td>0%</td></tr>
                        <tr><th scope="row">Other or unknown</th><td>5,730</td><td>85.3%</td><td>46.1%</td></tr>
                        <tr><th scope="row">Joomla, Drupal and 9 other named platforms</th><td>299</td><td>91.0%</td><td>22.1%</td></tr>
                    </tbody>
                </table>
            </div>

            <h2 id="outdated">Out-of-date software on Dutch websites</h2>
            <p>Out-of-date software is code that no longer gets security fixes, and visitors can often see its version number. Of the 5,793 Dutch WordPress sites in our sample that show their version, 1,731 (29.9%) run a branch older than 7.1, and 1,095 (18.9%) are missing the latest security release of their own branch. According to <a href="https://wordpress.org/about/security/" target="_blank" rel="noopener noreferrer">WordPress.org's security page</a>, only the newest version is officially supported, and fixes for older branches come as a courtesy.</p>
            <p>PHP, the language WordPress runs on, lags too. In our 2026 sample, 4,014 Dutch homepages show their PHP version, and 1,154 of them (28.7%) run PHP 8.1 or older, which <a href="https://www.php.net/supported-versions.php" target="_blank" rel="noopener noreferrer">php.net's supported versions page</a> lists as out of support. That is better than the 43.4% in our main study. jQuery, a common JavaScript library, is older than 3.5.0 on 820 of the 6,481 Dutch pages in the sample that show its version (12.7%). Your host sets the PHP version, so this is usually one request to them.</p>

            <h2 id="forms">Contact forms and captchas on Dutch sites</h2>
            <p>A contact form is the most common way a Dutch site takes enquiries, and it is a common target for spam bots. In our 2026 sample, 5,733 Dutch homepages (41.5%) have a form that is not a search box, close to the 40.7% in the main study. Contact Form 7, a free WordPress form plugin, alone runs on 1,957 of them. Dutch sites protect forms more often, however. A captcha script loads on 1,193 of the Dutch form pages (20.8%), against 14.1% in the main sample. We also found forms on 283 of the 1,186 Dutch homepages in the sample that still answer on plain http, so anything typed there travels unencrypted.</p>

            <h2 id="multilingual">Multilingual Dutch websites: Dutch, English, German and French</h2>
            <p>A multilingual website is one whose pages name their other language versions with hreflang tags. In our 2026 sample, 766 Dutch homepages (5.5%) name two or more languages, fewer than the 7.6% in the main study. The most common languages are Dutch on 733 sites, English on 706, German on 258 and French on 126. Of the 762 sites we could check fully, 591 (77.6%) get every version right, and 322 (42.3%) have no x-default for visitors whose language is not listed. Across their 1,580 language versions in the sample, 85.3% link back exactly and 4.7% are broken.</p>

            <h2 id="compare">Dutch sample vs main sample</h2>
            <p>The table below sets the two samples side by side. Read it with the language difference in mind: the Dutch sample is mostly Dutch-language sites of all kinds, and the main sample mostly English-language ones.</p>
            <div className="blog-table" role="region" aria-label="Dutch sample compared with the main sample" tabIndex={0}>
                <table>
                    <caption>Main sample vs Dutch (.nl) sample, homepages read 28 to 30 November 2026</caption>
                    <thead>
                        <tr><th scope="col">Measure</th><th scope="col">Main sample</th><th scope="col">Dutch sample</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Homepages</th><td>76,158</td><td>13,827</td></tr>
                        <tr><th scope="row">HTTPS</th><td>88.2%</td><td>91.4%</td></tr>
                        <tr><th scope="row">HSTS (HTTPS pages)</th><td>39.7%</td><td>29.6%</td></tr>
                        <tr><th scope="row">No security header</th><td>47.3%</td><td>55.5%</td></tr>
                        <tr><th scope="row">WordPress</th><td>38.1%</td><td>53.1%</td></tr>
                        <tr><th scope="row">Old PHP (8.1 or older)</th><td>43.4%</td><td>28.7%</td></tr>
                        <tr><th scope="row">Form pages with captcha</th><td>14.1%</td><td>20.8%</td></tr>
                        <tr><th scope="row">Two or more languages</th><td>7.6%</td><td>5.5%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>The full figures for the main sample are in <a href="/assets/data/website-security-2026.csv">our study data (CSV)</a>, beside the Dutch rows.</p>

            <h2 id="check-yours">How to check your own site</h2>
            <p>The quickest free check is the website test on <a href="https://internet.nl/" target="_blank" rel="noopener noreferrer">Internet.nl</a>, which reports HTTPS, HSTS and the security headers in plain Dutch or English. Its own site describes who runs it:</p>
            <blockquote cite="https://internet.nl/faqs/https/">
                <p>Internet.nl is an initiative of the Internet community and the Dutch government.</p>
                <cite><a href="https://internet.nl/faqs/https/" target="_blank" rel="noopener noreferrer">Internet.nl, Secure website connection (HTTPS)</a></cite>
            </blockquote>
            <ul>
                <li>Run the Internet.nl website test on your domain and note every red item. Best practice is to fix them one at a time and run the test again after each change.</li>
                <li>Ask your host to switch on HSTS and to move PHP to a supported version.</li>
                <li>On WordPress, update to the newest release and keep automatic security updates on.</li>
                <li>Check that every form page loads over HTTPS and has some spam protection.</li>
                <li>If you run language versions, test that each one links back to the others.</li>
            </ul>
            <p>We build and look after websites for businesses in the Netherlands from India, and we work in English. Our <Link to="/nl/website-laten-maken">Dutch page on having a website made</Link> lists what each package includes, and the <Link to="/locations/netherlands">Netherlands page</Link> explains how we work with Dutch clients.</p>

            <h2 id="limitations">Limitations of this data</h2>
            <p>Every sample has limits, and this one has four that matter. Despite them, the figures are a fair picture of .nl websites as Common Crawl saw them in December 2025 and as they answered in November 2026.</p>
            <ul>
                <li>It is a random sample of .nl websites, not a list of businesses, so shops, clubs, blogs and personal sites all count once.</li>
                <li>We read headers only. A site can set protections in other ways, for example a Content-Security-Policy in a meta tag, which this method does not see.</li>
                <li>The comparison with the main sample is not like for like, because the language and the platform mix differ.</li>
                <li>Of the 16,943 sites we read, 3,116 are not in the base of 13,827: 2,382 had no normal homepage, 514 redirected to another site, 149 failed with a network error on our side and 71 were blocked by robots.txt.</li>
            </ul>
            <p>Each share also has a margin of error, because it comes from a sample. With 95% confidence intervals, worked out with the Wilson score method from the counts in our CSV, the margins are small: HTTPS 91.4% (90.9% to 91.9%), HSTS on 29.6% of HTTPS homepages (28.8% to 30.4%), none of the six headers 55.5% (54.6% to 56.3%), WordPress 53.1% (52.3% to 53.9%) and WordPress sites with no header 67.6% (66.5% to 68.7%). These intervals cover sampling error only, not the four limits above.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-https">Do Dutch websites have to use HTTPS?</h3>
            <p>Government websites do. According to Forum Standaardisatie, Dutch public organisations have been legally required to use HTTPS and HSTS since 1 July 2023. For businesses there is no such rule, but <a href="https://blog.chromium.org/2018/05/evolving-chromes-security-indicators.html" target="_blank" rel="noopener noreferrer">Chrome marks plain http pages as not secure</a>, and in our 2026 sample 91.4% of .nl homepages already use HTTPS.</p>
            <h3 id="q-headers">What is the most important security header to add first?</h3>
            <p>HSTS is the usual first step, because it keeps every visit on HTTPS once a browser has seen it. In our 2026 sample only 29.6% of Dutch HTTPS homepages send it. After that, frame protection and X-Content-Type-Options are quick to add, and Content-Security-Policy takes the most care.</p>
            <h3 id="q-wordpress">Is WordPress less secure than Wix?</h3>
            <p>Not as software, but it leaves more to you. In our 2026 sample, 67.6% of Dutch WordPress homepages sent no security header, and every Wix homepage sent at least one, because Wix sets them for all customers. On WordPress, your host or developer has to add headers and keep versions current.</p>
            <h3 id="q-test">How can I test my website's security for free?</h3>
            <p>Use the website test on Internet.nl, an initiative of the internet community and the Dutch government. It checks HTTPS, HSTS and the main security headers and explains each result. Your browser's developer tools also show the headers a page sends, under the Network tab.</p>
            <h3 id="q-compare">Are Dutch websites more secure than others?</h3>
            <p>On some measures. In our 2026 samples, Dutch homepages use HTTPS more often (91.4% against 88.2%) and run old PHP less often, but they send no security header more often (55.5% against 47.3%). The difference is mostly WordPress, which runs 53.1% of the Dutch sample.</p>
        </>
    );
}
`;export{e as default};