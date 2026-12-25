var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>Website security is the set of protections a site gives its visitors, and most sites stop after the first one. In November 2026 we measured the homepages of 99,123 websites drawn at random from Common Crawl, and 76,158 answered with a page. Our data shows that 88% of those load over HTTPS. However, 47% send none of the six security headers that tell a browser how to protect visitors, and only 2% send all six. The platform is the biggest factor: almost every Wix site sends some of them, against 62% of WordPress sites that send none. In addition, a third of the WordPress sites that show their version run an older branch than the current one.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>In our sample, 67,151 of 76,158 homepages (88.2%) load over HTTPS, and 9,007 still answer on plain http.</li>
                    <li>35,986 homepages in the sample (47.3%) send none of the six security headers we checked, and 1,513 (2.0%) send all six. HSTS, the header that keeps browsers on HTTPS, is on 39.7% of HTTPS homepages.</li>
                    <li>Hosted builders vs WordPress: in the sample, 0.2% of Wix sites and 5.5% of GoDaddy builder sites send no security header, compared to 61.6% of WordPress sites.</li>
                    <li>23,028 WordPress sites in the sample show their version. Of those, 34.1% run a branch older than 7.1, and 19.6% miss their own branch's latest security release.</li>
                    <li>12,334 sites in the sample show their PHP version, and 43.4% of them run PHP 8.1 or older. According to <a href="https://www.php.net/supported-versions.php" target="_blank" rel="noopener noreferrer">php.net</a>, those versions no longer get security fixes.</li>
                    <li>A header check is not a full security audit. It shows what a site tells every visitor's browser, which is also what an attacker sees first.</li>
                </ul>
            </Callout>

            <h2 id="our-method">Our methodology</h2>
            <p>Our methodology is a passive read of homepages, the same view any visitor's browser gets. <a href="https://commoncrawl.org/" target="_blank" rel="noopener noreferrer">Common Crawl</a>, the open archive of the web, made one of its crawls in December 2025. From 60 of its index files we took English pages that answered normally. Then we kept 1 in 40 registered domains at random, which gave 99,123 websites. On 28 and 29 November 2026 we requested each homepage once with <Link to="/open-source/shoutingtoad">ShoutingToad</Link>, our own open-source crawler. It obeyed each site's robots.txt and named itself. It did nothing else on the site, as in our <Link to="/blogs/small-business-website-accessibility-study">accessibility study of 385 US small business homepages</Link>.</p>
            <p>Nothing here is a hack or a scan for holes. We analyzed only what a browser receives: the response headers, the HTML and the addresses of the files the page loads. In total, 76,158 homepages answered with a page, and every figure below is out of those unless it says otherwise. The other 22,965 had gone (6,368 domains no longer resolve), refused us, timed out, moved to another website or failed on our side.</p>
            <h3 id="hand-check">How we checked our own counts</h3>
            <p>A hand check is a second look at a random handful of the sites behind each figure. For every figure we fetched up to 20 flagged homepages again with a separate script, on 29 November 2026, and confirmed the flag ourselves. Every figure in this post held on every site that still answered, with one exception. Specifically, the PHP figure held on 17 of 20 sites, because the other 3 no longer showed an old version when we looked again.</p>
            <h3 id="ethics">Ethics</h3>
            <p>Our crawler made one ordinary request per homepage and read only what a visitor's browser receives. It obeyed each site's robots.txt, so the 525 homepages that keep it out are not in the data. Our hand checks fetched a flagged page a second time and did nothing more. We publish counts only and keep the list of sites to ourselves, because it would point at the weak ones.</p>

            <h2 id="limitations">Limitations of this data</h2>
            <p>Every sample has limits, and this one has four that matter. In practice they make our figures a fair picture of the open web as Common Crawl saw it in 2025 and 2026, although not of any one group of businesses. Keep these caveats in mind before you compare a single figure with your own site:</p>
            <ul>
                <li>It is a random sample of websites, not a list of businesses. It includes shops, firms, clubs, blogs and personal sites, and a famous brand counts once, like everyone else.</li>
                <li>Common Crawl's English tag let in many European sites: in our sample 52,259 pages declare English as their language and 3,335 declare German. The main sample holds UK and Australian domains but no .nl sites, so we ran a separate Dutch sample with the same method (see Dutch websites vs the main sample below). It is mostly Dutch-language, so it is not a like-for-like match for the English one.</li>
                <li>We read the headers of one response. A site that sets its Content-Security-Policy in a meta tag, as ours does, counts as having none. So the true share can only be higher.</li>
                <li>Shopify stores answered our crawler with a 403 refusal. As a result, Shopify is almost missing from the platform figures, despite its size.</li>
            </ul>
            <p>Each share also has a margin of error, though with 76,158 homepages it is small. As 95% confidence intervals, worked out with the Wilson score method from the counts in <a href="/assets/data/website-security-2026.csv">our CSV</a>: HTTPS 88.2% (87.9% to 88.4%), none of the six headers 47.3% (46.9% to 47.6%), all six 2.0% (1.9% to 2.1%), HSTS on 39.7% of HTTPS homepages (39.4% to 40.1%), a WordPress branch older than 7.1 on 34.1% of the 23,028 WordPress sites that show a version (33.5% to 34.7%) and PHP 8.1 or older on 43.4% of the 12,334 that show it (42.6% to 44.3%). Smaller groups are looser, such as GoDaddy's 5.5% of 2,163 sites (4.6% to 6.5%). These intervals cover sampling error only, not the four limits above.</p>

            <h2 id="https">Is HTTPS the norm now?</h2>
            <p>HTTPS is the encrypted version of the web's basic protocol. With it, nobody on the same Wi-Fi can read or change a page on its way. We found that 67,151 of the 76,158 homepages (88.2%) load over HTTPS. That leaves 9,007 on plain http, where Chrome can show a Not secure warning (see <a href="https://support.google.com/chrome/answer/95617" target="_blank" rel="noopener noreferrer">Google's Chrome help on site security</a>). According to <a href="https://developers.google.com/search/docs/appearance/page-experience" target="_blank" rel="noopener noreferrer">Google's page experience guide</a>, Google's core ranking systems look to reward a good page experience. Serving pages securely is one of its questions, so HTTPS matters for search as well as for safety.</p>
            <p>Change is slow. Of the 11,144 sites whose homepage Common Crawl saved on plain http in December 2025, only 2,148 (19.3%) now send visitors on to HTTPS. So four in five of those sites still serve plain http. <a href="https://support.google.com/webmasters/answer/11396518" target="_blank" rel="noopener noreferrer">Search Console's HTTPS report</a> is the quickest way to see whether Google still finds any of your own pages on http.</p>
            <h3 id="hsts">What is HSTS?</h3>
            <p>HSTS (HTTP Strict Transport Security) is the header that tells a browser to use HTTPS for a site every time. That holds even when someone types the address without https or follows an old link. According to <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Strict-Transport-Security" target="_blank" rel="noopener noreferrer">MDN's page on Strict-Transport-Security</a>, a browser that has seen it uses HTTPS straight away on later visits. Only 26,684 of the 67,151 HTTPS homepages (39.7%) send it. Of those, 23,234 ask browsers to remember it for at least a year and 8,772 extend it to subdomains. 5,464 ask to be built into browsers through the preload list. That list exists because, according to MDN, HSTS only takes effect after a browser's first visit over HTTPS.</p>

            <h2 id="security-headers">What are security headers?</h2>
            <p>A security header is a short instruction a website sends with every page, telling the browser what to allow. Each one is a single line of text. The <a href="https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP HTTP headers cheat sheet</a>, part of the OWASP Foundation's official documentation, recommends all six we counted. Our analysis found them far less often than HTTPS itself. The most common, HSTS, is on 39.7% of HTTPS homepages in the sample, and the rarest, Permissions-Policy, is on 7.0%.</p>
            <div className="blog-table" role="region" aria-label="Security headers on 76,158 homepages" tabIndex={0}>
                <table>
                    <caption>Six security headers on 76,158 homepages in our sample, 28 to 29 November 2026</caption>
                    <thead>
                        <tr><th scope="col">Header</th><th scope="col">What it does</th><th scope="col">Homepages that send it</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row"><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Strict-Transport-Security" target="_blank" rel="noopener noreferrer">Strict-Transport-Security (MDN)</a></th><td>Keeps browsers on HTTPS for the site</td><td>39.7% of HTTPS homepages</td></tr>
                        <tr><th scope="row"><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Content-Type-Options" target="_blank" rel="noopener noreferrer">X-Content-Type-Options (MDN)</a></th><td>Stops the browser guessing a file's type, so a file sent as something else is not treated as a script</td><td>33.8%</td></tr>
                        <tr><th scope="row"><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Frame-Options" target="_blank" rel="noopener noreferrer">X-Frame-Options (MDN)</a> or frame-ancestors</th><td>Stops other sites showing your page in a hidden frame to trick clicks</td><td>20.2%</td></tr>
                        <tr><th scope="row"><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy" target="_blank" rel="noopener noreferrer">Content-Security-Policy (MDN)</a></th><td>Lists where scripts and other files may come from, which can block injected code</td><td>16.2% (3.8% limit scripts)</td></tr>
                        <tr><th scope="row"><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Referrer-Policy" target="_blank" rel="noopener noreferrer">Referrer-Policy (MDN)</a></th><td>Limits how much of your page address is passed on when a visitor clicks away</td><td>12.8%</td></tr>
                        <tr><th scope="row"><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Permissions-Policy" target="_blank" rel="noopener noreferrer">Permissions-Policy (MDN)</a></th><td>Turns off features the site never uses, such as the camera or location</td><td>7.0%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Content-Security-Policy is the strongest of the six, because it lists where scripts may come from. It only blocks injected scripts, however, when it includes a rule for scripts. We measured 12,375 homepages that send one, but only 2,892 of them (3.8% of all homepages in the sample) include such a rule. The others set other rules only, so they do not stop an injected script.</p>
            <Chart
                type="bar"
                title="How many of six security headers each homepage sends"
                data={[
                    ['None', 35986],
                    ['One', 11968],
                    ['Two', 14426],
                    ['Three', 6074],
                    ['Four', 3801],
                    ['Five', 2390],
                    ['All six', 1513],
                ]}
                source="N&D Co. study of 76,158 homepages, read 28 to 29 November 2026"
                note="Number of homepages. The six: Strict-Transport-Security, Content-Security-Policy, X-Frame-Options or frame-ancestors, X-Content-Type-Options, Referrer-Policy and Permissions-Policy, read from the homepage's response headers."
            />

            <h2 id="platform">Hosted builders vs WordPress: why the platform decides</h2>
            <p>The platform is the software a site runs on, and in our data it is the biggest single factor. Hosted builders such as Wix and GoDaddy's website builder set headers on their own servers for every customer, so their sites look alike: in the sample, 0.2% of Wix sites and 5.5% of GoDaddy builder sites send no security header. In contrast, WordPress is a system that the owner or the host installs and runs, so its headers depend on whoever set up the server. As a result, 61.6% of WordPress sites send none.</p>
            <Chart
                type="bar"
                unit="%"
                title="Homepages that send none of six security headers, by platform"
                data={[
                    ['Wix (9,381 sites)', 0.2],
                    ['Drupal (279 sites)', 2.2],
                    ['GoDaddy builder, 2,163 sites', 5.5],
                    ['Joomla (326 sites)', 41.7],
                    ['Other, 34,224 sites', 51.5],
                    ['WordPress (29,005 sites)', 61.6],
                ]}
                source="N&D Co. study of 76,158 homepages, read 28 to 29 November 2026"
                note="Platform read from the page's generator tag and file paths."
            />
            <div className="blog-table" role="region" aria-label="Security by platform" tabIndex={0}>
                <table>
                    <caption>HTTPS and security headers by platform in our sample, share of each platform's homepages</caption>
                    <thead>
                        <tr><th scope="col">Platform</th><th scope="col">HTTPS</th><th scope="col">HSTS (of HTTPS)</th><th scope="col">Content-Security-Policy</th><th scope="col">Frame protection</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Wix</th><td>100%</td><td>99.8%</td><td>0%</td><td>0%</td></tr>
                        <tr><th scope="row">GoDaddy website builder</th><td>94.5%</td><td>95.9%</td><td>94.1%</td><td>94.3%</td></tr>
                        <tr><th scope="row">Drupal</th><td>91.4%</td><td>48.6%</td><td>22.2%</td><td>92.1%</td></tr>
                        <tr><th scope="row">WordPress</th><td>94.2%</td><td>16.0%</td><td>15.2%</td><td>13.2%</td></tr>
                        <tr><th scope="row">Joomla</th><td>76.4%</td><td>20.5%</td><td>8.9%</td><td>35.3%</td></tr>
                        <tr><th scope="row">Other or not detected</th><td>79.3%</td><td>38.2%</td><td>17.0%</td><td>26.1%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Neither builder sends all six, despite the high coverage. Wix sites send HSTS but almost never frame protection or a Content-Security-Policy, and no GoDaddy builder site in the sample sent all six. Drupal is a special case: 92.1% of Drupal sites send frame protection, so only 2.2% send no header at all. For WordPress, the main difference is HSTS. 94.2% of WordPress sites use HTTPS, yet only 16.0% of those keep browsers on it with HSTS. In practice, the fix on WordPress is in the server settings or a plugin, which is a job for your host or developer. Our guide to <Link to="/blogs/hire-wordpress-developer-india">hiring a WordPress developer in India</Link>, based on 30 agency websites, can help you pick one.</p>
            <h3 id="by-country">By country domain</h3>
            <p>Country made less difference than platform. In our sample, 44.4% of .com sites sent no security header. UK domains did the same in 47.1% of cases and Australian domains in 43.5%, compared to 58.3% for German .de sites. Australian sites were also the most likely to load over HTTPS, at 95.1%, against 90.4% for UK domains and 89.8% for .com sites.</p>
            <h3 id="netherlands">Dutch websites vs the main sample</h3>
            <p>The Dutch sample is a second run of the same study on .nl domains, because the main sample held none. It used the same December 2025 crawl and the same 1 in 40 rule, but any language, so it is mostly Dutch-language sites: 10,657 of its 13,827 homepages declare Dutch. The main sample is mostly English. We read 16,943 .nl homepages on 30 November 2026, and 13,827 answered with a page. Compared to the main sample, Dutch sites use HTTPS more often (91.4% against 88.2%) but send fewer security headers: 55.5% send none of the six, against 47.3%. Our post on <Link to="/blogs/dutch-website-security">how secure Dutch websites are</Link> covers that sample in full.</p>
            <div className="blog-table" role="region" aria-label="Dutch sample compared with the main sample" tabIndex={0}>
                <table>
                    <caption>Main sample vs Dutch (.nl) sample, homepages read 28 to 30 November 2026</caption>
                    <thead>
                        <tr><th scope="col">Measure</th><th scope="col">Main sample (76,158 homepages)</th><th scope="col">Dutch sample (13,827 homepages)</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Load over HTTPS</th><td>88.2%</td><td>91.4%</td></tr>
                        <tr><th scope="row">HSTS, of HTTPS homepages</th><td>39.7%</td><td>29.6%</td></tr>
                        <tr><th scope="row">Content-Security-Policy</th><td>16.2%</td><td>12.9%</td></tr>
                        <tr><th scope="row">None of the six headers</th><td>47.3%</td><td>55.5%</td></tr>
                        <tr><th scope="row">All six headers</th><td>2.0%</td><td>3.0%</td></tr>
                        <tr><th scope="row">Run WordPress</th><td>38.1%</td><td>53.1%</td></tr>
                        <tr><th scope="row">WordPress on a branch older than 7.1, of those showing a version</th><td>34.1%</td><td>29.9%</td></tr>
                        <tr><th scope="row">PHP 8.1 or older, of those showing PHP</th><td>43.4%</td><td>28.7%</td></tr>
                        <tr><th scope="row">jQuery older than 3.5.0, of those showing a version</th><td>18.9%</td><td>12.7%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Part of the gap is the platform mix. WordPress runs 53.1% of the Dutch homepages in our sample, against 38.1% in the main sample, and 67.6% of Dutch WordPress sites send no security header. Only 17.6% of Dutch WordPress sites on HTTPS send HSTS. Old software is less common in the Dutch sample, however: 29.9% of Dutch WordPress sites that show a version run an older branch than 7.1, and 28.7% of those that show PHP run 8.1 or older. In contrast, Dutch homepages show their PHP version more often, on 29.0% of them against 16.2% in the main sample. Our hand check of the Dutch set held on 20 of 20 sites for every header, WordPress and jQuery figure, and on 16 of 20 for PHP.</p>

            <h2 id="old-software">Old software anyone can see</h2>
            <p>Old software is any version its makers no longer patch, and many sites announce theirs. A version number appears in the page's generator tag, in the addresses of its files or in a header. That helps attackers, because a version number is enough to look up known holes in public advisories. Our study found a visible version of WordPress on 23,028 sites, of PHP on 12,334 and of jQuery on 27,363, out of 76,158 homepages.</p>
            <h3 id="wordpress">WordPress</h3>
            <p>WordPress is the most common platform in our sample: 29,005 homepages (38.1%) run it, and 23,028 of them show which version. According to <a href="https://api.wordpress.org/core/version-check/1.7/" target="_blank" rel="noopener noreferrer">WordPress's own version service</a>, the current release was 7.1.5 on 29 November 2026, and 14,230 of those sites (61.8%) ran it. Another 7,855 (34.1%) ran an older branch than 7.1, and 1,778 (7.7%) still ran something older than 6.0. WordPress's security page puts its support policy plainly:</p>
            <blockquote cite="https://wordpress.org/about/security/">
                <p>only the latest version of WordPress is officially supported</p>
                <cite><a href="https://wordpress.org/about/security/" target="_blank" rel="noopener noreferrer">WordPress.org, Security</a></cite>
            </blockquote>
            <p>An old branch is not automatically unsafe, though. The same page says the security team also backports fixes to older branches as a courtesy, and auto-updates install them. The sharper number is therefore this one. 4,510 sites (19.6%) were missing the latest security release of their own branch. Their own auto-updates should have installed it by 29 November 2026.</p>
            <h3 id="php">PHP</h3>
            <p>PHP is the programming language that WordPress and many other sites run on. In our sample, 12,334 homepages (16.2%) announce their PHP version in the X-Powered-By header. According to <a href="https://www.php.net/supported-versions.php" target="_blank" rel="noopener noreferrer">php.net's supported versions page</a>, only PHP 8.2 to 8.6 still get security fixes. We found 5,356 of those sites (43.4%) on 8.1 or older, including 2,220 on 7.4 and 678 on PHP 5. Another 1,984 run PHP 8.2, whose security support ends on 31 December 2026, a month after our crawl. Your host sets the PHP version, so ask them to move you, or look for the setting in your hosting control panel.</p>
            <h3 id="jquery">jQuery</h3>
            <p>jQuery is a JavaScript library that many themes and plugins load. Of 27,363 pages that show which version they use, 5,162 (18.9%) load one older than 3.5.0. <a href="https://blog.jquery.com/2020/04/10/jquery-3-5-0-released/" target="_blank" rel="noopener noreferrer">jQuery's 3.5.0 release post</a> from 2020 describes that version as a security fix, and <a href="https://github.com/jquery/jquery/security/advisories/GHSA-gxr4-xjj5-5px2" target="_blank" rel="noopener noreferrer">jQuery's advisory on GitHub</a> explains the risk: older versions may run code hidden in HTML from an untrusted source, even after it has been cleaned. That said, it depends on what the site does with jQuery. An old version is a warning sign rather than proof of a hole. In particular, 4,274 pages (15.6%) load a 1.x or 2.x version, branches that <a href="https://jquery.com/support/" target="_blank" rel="noopener noreferrer">jQuery's support page</a> says are no longer supported.</p>

            <h2 id="disclosure">What your server tells strangers</h2>
            <p>Version disclosure is when a server names its software and version in its headers. In our sample, we found 8,645 homepages (11.4%) sending a Server header with a version number, such as a specific Apache or nginx release. Another 18,414 (24.2%) send X-Powered-By, and 12,334 of those name the PHP version. The OWASP cheat sheet linked above recommends removing X-Powered-By and stripping the version from Server, and it explains why:</p>
            <blockquote cite="https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html">
                <p>This information exposes the server to attackers.</p>
                <cite><a href="https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP, HTTP Security Response Headers Cheat Sheet</a></cite>
            </blockquote>
            <p>The same guide notes that attackers have other ways to identify software. Removing version numbers is therefore tidying up rather than protection. Its drawback is that the old software is still there. So on the 24.2% of homepages in our sample that send X-Powered-By, update the software first.</p>

            <h2 id="mixed-content">What is mixed content?</h2>
            <p>Mixed content is an HTTPS page that pulls a file over plain http. According to <a href="https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Mixed_content" target="_blank" rel="noopener noreferrer">MDN's guide to mixed content</a>, browsers upgrade images, video and audio to HTTPS automatically and block everything else. We found 823 HTTPS homepages (1.2%) that load a script or stylesheet over http. Browsers block it, so part of the page probably no longer works. Another 1,713 (2.6%) load an image over http, which browsers now upgrade to HTTPS on their own.</p>

            <h2 id="check-your-site">How to check your own site</h2>
            <p>Checking your own site takes about five minutes and needs no paid scanner. Every check below only reads what your site sends to every visitor. It is the same view we used for 76,158 homepages in November 2026.</p>
            <ol>
                <li>Open your homepage in Chrome, Edge or Firefox, press F12, open the Network tab and reload. Click the first row, your page, and read the Response Headers. Look for the six names in the table above.</li>
                <li>For a second opinion, Mozilla's free <a href="https://developer.mozilla.org/en-US/observatory" target="_blank" rel="noopener noreferrer">HTTP Observatory</a> grades the same headers and explains each finding.</li>
                <li>Type your address with http:// in front and check that you end up on https://. In Search Console's HTTPS report, look for pages Google still finds on http.</li>
                <li>To see versions, right click the page and choose View page source. Search it for the word generator and for ver= in file addresses. On WordPress, the dashboard's Updates screen shows what is out of date, and your host's control panel shows your PHP version.</li>
                <li>With the developer tools still open, look at the Console tab. It lists any file the browser blocked or upgraded.</li>
            </ol>
            <p>A clean result means your site sends the right instructions. It does not mean the site is safe, however. A header check cannot see passwords, shared logins or the plugins behind the page. Those need their own review, which is why we wrote about <Link to="/blogs/agency-access-guide">how much access to give a developer or agency</Link>. Phishing emails are another risk, for example the <Link to="/blogs/quatgio-scam-email">fake client brief that sent us to a fake Google sign-in</Link> in November 2026.</p>

            <h2 id="our-headers">What we send on ndcompany.in</h2>
            <p>Our own site is a set of static pages on GitHub Pages, which cannot add headers of its own. So <a href="https://www.cloudflare.com/" target="_blank" rel="noopener noreferrer">Cloudflare</a> sits in front of it and adds them. On 30 November 2026 every page answered with Strict-Transport-Security for 12 months including subdomains, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy (camera, microphone and location off) and Cross-Origin-Opener-Policy.</p>
            <p>The Content-Security-Policy is the exception, and it shows a caveat of our own method. It sits in a meta tag inside each page, because the build writes the fingerprints of each page's own scripts into it. Only those scripts and the ones they load may run. A header check like the one in this study counts our site as sending five of six, although a browser applies all six. We left the HSTS preload list off on purpose, a trade-off: it builds HTTPS-only into browsers and takes months to undo. Our <Link to="/security-policy">security policy</Link> covers the rest.</p>

            <h2 id="what-to-fix-first">What to fix first</h2>
            <p>The best practice is to fix what protects visitors today first, then add the headers. If your site came out badly, work through it in this order. The first two steps matter most. The rest are settings that whoever runs your server or hosting account can change.</p>
            <ol>
                <li>Move everything to HTTPS and send every http address to its https twin with a permanent redirect. Google's guide on <a href="https://web.dev/articles/enable-https" target="_blank" rel="noopener noreferrer">enabling HTTPS on web.dev</a> covers the steps.</li>
                <li>Update the software. Turn on automatic updates for WordPress core and plugins, and delete plugins and themes you do not use. Ask your host to move you to a supported PHP version.</li>
                <li>Add HSTS, X-Content-Type-Options and frame protection. Each is one line in the server or hosting settings. Start HSTS with a short max-age, then raise it to a year once every page works on HTTPS.</li>
                <li>Add Referrer-Policy and Permissions-Policy, one line each.</li>
                <li>Add a Content-Security-Policy last. It is the strongest of the six and the easiest to get wrong. A policy that misses one script breaks a form, a chat widget or analytics. Test it first with the <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy-Report-Only" target="_blank" rel="noopener noreferrer">report-only version of the header (MDN)</a>, which logs what it would block without blocking it.</li>
                <li>Remove version numbers from the Server and X-Powered-By headers.</li>
            </ol>
            <p>Most of these are settings rather than new code. Our <Link to="/blogs/technical-seo-checklist">technical SEO checklist</Link> covers the HTTPS and redirect steps from the search side. If you would rather hand the job over, it fits into our <Link to="/services/website-design-development">website design and development</Link> work.</p>

            <h2 id="the-data">The data</h2>
            <p>The figures by platform and by domain are in <a href="/assets/data/website-security-2026.csv">website-security-2026.csv</a> (aggregate counts only, no site names). We did not publish the list of sites, because it would point at the weak ones.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-https">Is my website secure if it has HTTPS?</h3>
            <p>Not fully. HTTPS protects the connection, but in our sample 47.3% of homepages sent none of the six security headers, and HTTPS does nothing about old software. A secure site also needs current software, its own logins for each person and the headers above.</p>
            <h3 id="q-headers">What are the most important security headers?</h3>
            <p>Start with Strict-Transport-Security, X-Content-Type-Options and frame protection, because each is one line on the server. In our sample only 39.7% of HTTPS homepages sent the first. Content-Security-Policy is the strongest, though it needs testing first. Referrer-Policy and Permissions-Policy are one line each as well.</p>
            <h3 id="q-wix">Do Wix sites have security headers?</h3>
            <p>Yes, mostly. In our sample 99.8% of Wix sites sent HSTS and only 0.2% sent no security header at all. Wix sites almost never sent frame protection or a Content-Security-Policy, though, so none sent all six.</p>
            <h3 id="q-wordpress">How do I know if my WordPress site is out of date?</h3>
            <p>Open Dashboard, then Updates, in your WordPress admin. It lists waiting core, plugin and theme updates. In our sample, 34.1% of WordPress sites that showed a version ran a branch older than 7.1, the current branch on 29 November 2026.</p>
            <h3 id="q-seo">Does website security affect SEO?</h3>
            <p>HTTPS is part of it: Google's page experience guide asks whether pages are served in a secure fashion. A hacked site is worse, because <a href="https://support.google.com/webmasters/answer/9044101" target="_blank" rel="noopener noreferrer">Search Console's Security issues report</a> shows Google's findings when it decides a site was hacked.</p>
        </>
    );
}
`;export{e as default};