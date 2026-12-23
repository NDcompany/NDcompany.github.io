var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>When a website is down, the cause is almost always one of five things. It is the domain or its DNS, the HTTPS certificate, a server error, a server that does not answer, or a page that is gone. Check them in that order, from a device outside your own network. We know how often each one happens. Between 27 and 30 November 2026, we requested 481,330 pages on 94,034 websites that all worked in December 2025. A year later, 5.0% of the pages sat on a domain that no longer existed. 2.9% gave no response, 2.5% had broken HTTPS and 1.4% returned a server error. In all, 12,026 of the websites (12.8%) could not be reached at all, for one of those four reasons.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>First check from outside your own network, such as a phone on mobile data. If it loads there, the fault is on your computer or network, not your website.</li>
                    <li>The commonest way a whole website disappeared in our study was its domain. On 6,221 of 94,034 sites (6.6%), every page's domain had stopped resolving.</li>
                    <li>Of 11,854 pages with broken HTTPS in our sample, 31.4% had a certificate for the wrong name. 27.0% had an expired one, and 15.9% one from an issuer browsers do not trust.</li>
                    <li>Of 6,971 server errors in our sample, 40.2% were a 500 and 22.4% a 503. Another 29.8% were Cloudflare's own codes from 520 to 530. They mean Cloudflare could not reach the server behind it.</li>
                    <li>Google slows its crawling when your server returns 5xx errors. It keeps indexed pages for some time, but eventually drops them. A short outage is fine. One that lasts is not.</li>
                </ul>
            </Callout>

            <h2 id="down-for-everyone">First: is it down for everyone, or only for you?</h2>
            <p>The first check is the simplest one. Open the website from somewhere else before you change anything. A phone on mobile data is the best test. It skips your router, your network's DNS and your browser's cache in one go. A private browser window rules out a stale cache or a broken extension. Google Chrome and Apple Safari both have one. If the site loads there, your website is fine and the problem is local. Restart the router, clear the browser cache or ask whoever runs your network.</p>
            <p>If it fails everywhere, note exactly what you see. The message is the clue to which of the five causes it is:</p>
            <ul>
                <li>The site cannot be reached, or its address cannot be found: the domain or DNS.</li>
                <li>A full-page privacy warning: the certificate.</li>
                <li>A page with a number such as 500, 503 or 522: a server error.</li>
                <li>A page that loads for a long time and gives up: no response.</li>
                <li>A "not found" page on a site that otherwise works: the page is gone, not the website.</li>
            </ul>

            <h2 id="study">What breaks most often</h2>
            <p>Our study is a record of what happened to 481,330 web pages over a year, not of outages that last an hour. A page that fails a year later fails in the same ways a live website goes down, though. So the shares still show which faults are common. In particular, we found that a domain that no longer resolves was the largest single cause in November 2026, at 5.0% of pages.</p>
            <Chart
                type="bar"
                unit="%"
                title="Pages that could not be reached in November 2026, by cause"
                data={[
                    ['Domain no longer resolves', 5.0],
                    ['No response', 2.9],
                    ['Broken HTTPS', 2.5],
                    ['Server error (5xx)', 1.4],
                ]}
                source="N&D Co. study of 481,330 pages on 94,034 websites, checked 27 to 30 November 2026"
                note="Share of all 481,330 pages checked. All of these pages answered normally in Common Crawl's December 2025 crawl. Another 8.2% answered but returned 404 or 410: the website worked, the page was gone."
            />
            <div className="blog-table" role="region" aria-label="Websites that could not be reached at all" tabIndex={0}>
                <table>
                    <caption>94,034 websites in the study: those where every sampled page failed the same way</caption>
                    <thead>
                        <tr><th scope="col">Every page on the site</th><th scope="col">Websites</th><th scope="col">Share of websites</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Domain no longer resolves</th><td>6,221</td><td>6.6%</td></tr>
                        <tr><th scope="row">No response</th><td>2,449</td><td>2.6%</td></tr>
                        <tr><th scope="row">Broken HTTPS</th><td>2,296</td><td>2.4%</td></tr>
                        <tr><th scope="row">Server error</th><td>1,060</td><td>1.1%</td></tr>
                        <tr><th scope="row">Any of the four</th><td>12,026</td><td>12.8%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>A domain that still does not resolve a year later is most likely one that has been given up. The owner may have closed the business or stopped renewing it. For a business that is still trading, renewals are therefore the first thing to check. A lapsed domain is a single fault that takes the whole website down, and the email with it. In our 2026 sample it was the commonest way a website vanished, on 6,221 of 94,034 sites (6.6%).</p>

            <h2 id="domain-dns">1. The domain or its DNS</h2>
            <p>DNS is the system that turns a domain name into the address of the server. The registrar is the company you pay for the domain. If the browser cannot find the address at all, the domain is the problem. It has expired, its DNS settings changed, or the DNS provider is having trouble. It was the biggest cause in our study: 24,097 pages, 5.0% of the total in November 2026.</p>
            <p>Domains expire quietly. According to ICANN's <a href="https://www.icann.org/resources/pages/errp-2013-02-28-en" target="_blank" rel="noopener noreferrer">Expired Registration Recovery Policy</a>, the registrar of a common generic ending such as .com must warn the owner at least twice before expiry. The warnings come "approximately one month" and "approximately one week" before, and once more within five days after. Those emails go to whatever address was on the registration. That is often a former employee's or an agency's. Country endings such as .uk or .nl are part of a different system, and follow their own registry's rules.</p>
            <ul>
                <li>Log in to your registrar and check the expiry date. Make sure auto-renew is on and the card on file still works.</li>
                <li>Check the nameservers. If someone moved hosting or email lately, the domain may now point somewhere else.</li>
                <li>Check the DNS records at the provider the nameservers name. The A or CNAME record is the one for the website. The MX records are the ones for email, which usually break at the same time.</li>
                <li>If you renewed or changed something in the last day, wait. DNS changes can take hours to reach every network.</li>
            </ul>

            <h2 id="certificate">2. The HTTPS certificate</h2>
            <p>An HTTPS certificate is the file that proves to a browser that the website is the one it claims to be. A full-page privacy warning means the browser does not trust that certificate, and most visitors will not click past it. 11,854 pages (2.5%) failed this way in our study, and on 2,296 websites every page did. The reasons:</p>
            <div className="blog-table" role="region" aria-label="Why HTTPS failed" tabIndex={0}>
                <table>
                    <caption>11,854 pages with broken HTTPS, by the reason the connection failed</caption>
                    <thead>
                        <tr><th scope="col">Reason</th><th scope="col">Share</th><th scope="col">What it usually means</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Certificate for a different name</th><td>31.4%</td><td>The certificate covers another domain, or the bare domain but not www (or the reverse), often after a move to a new host</td></tr>
                        <tr><th scope="row">Certificate expired</th><td>27.0%</td><td>Automatic renewal stopped working, or nobody renewed a manual certificate</td></tr>
                        <tr><th scope="row">Issuer not trusted</th><td>15.9%</td><td>A self-made certificate, or a missing link in the certificate chain</td></tr>
                        <tr><th scope="row">The server refused or broke off the secure connection</th><td>22.6%</td><td>The server cannot offer HTTPS for that name at all, or its settings are broken</td></tr>
                        <tr><th scope="row">Other certificate errors</th><td>3.1%</td><td>Rarer certificate faults</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Expiry is the easiest to prevent. According to <a href="https://letsencrypt.org/docs/faq/" target="_blank" rel="noopener noreferrer">Let's Encrypt's FAQ</a>, from the free certificate authority most hosts use, its default certificates "are valid for 90 days". As a result, renewal has to be automatic, and automatic jobs fail silently. In our sample, 27.0% of the broken certificates had simply expired. Ask your host whether renewal is automatic and where its errors are reported. If you moved hosts, check that the new certificate covers every name people use, with and without www. Our <Link to="/blogs/website-security-study">study of website security across 76,158 homepages</Link> covers the HTTPS settings that sit around the certificate.</p>

            <h2 id="server-errors">3. Server errors: 500, 503 and the 52x codes</h2>
            <p>A 5xx error is a status code that means the request reached a server and the server failed. 6,971 pages in our sample (1.4%) returned one.</p>
            <Chart
                type="bar"
                unit="%"
                title="Server errors by code"
                data={[
                    ['500', 40.2],
                    ['503', 22.4],
                    ['522', 14.3],
                    ['502', 5.5],
                    ['520', 4.5],
                    ['521', 3.9],
                    ['526', 2.5],
                    ['525', 2.4],
                    ['Other', 4.2],
                ]}
                source="N&D Co. study, 6,971 pages that returned a server error, 27 to 30 November 2026"
                note="Share of server errors. 'Other' includes 530, 523, 511, 509 and rarer codes."
            />
            <ul>
                <li>500: MDN's reference on the <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/500" target="_blank" rel="noopener noreferrer">500 Internal Server Error</a> calls it "a generic 'catch-all' response". The real cause is in the server's error log: often a plugin or theme update, a full disk or a broken setting. On WordPress, think back to what changed last.</li>
                <li>503: a 503 is the code a server sends when it cannot handle the request for now, for example during maintenance. MDN's page on <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/503" target="_blank" rel="noopener noreferrer">503 Service Unavailable</a> gives the usual reasons, quoted below.</li>
                <li>520 to 530: these come from Cloudflare, not your server. They say Cloudflare could not get a proper answer from the server behind it. According to Cloudflare's guide to its <a href="https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/" target="_blank" rel="noopener noreferrer">5xx errors</a>, 521 means "web server is down" and 526 an "invalid SSL certificate". The guide's first step is "to first contact your hosting provider or site administrator". 29.8% of the server errors in our study were these codes.</li>
                <li>502 and 504: a server in front got a bad answer or none from the application behind it. That front server is often a proxy or load balancer.</li>
            </ul>
            <blockquote cite="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/503">
                <p>Common causes are that a server is down for maintenance or overloaded.</p>
                <cite>MDN Web Docs, 503 Service Unavailable</cite>
            </blockquote>

            <h2 id="no-response">4. No response at all</h2>
            <p>A timeout is the browser giving up on a server that does not answer. The server may be switched off, overloaded or blocked by a firewall, or the host may have stopped serving the account. In our 2026 sample, 13,792 pages (2.9%) gave no response. Of those, 65.4% timed out, 11.8% had the connection cut and 9.5% refused it outright. The rest failed in the middle of the conversation.</p>
            <ul>
                <li>Check your host's status page and your account's email for outage, suspension or usage notices.</li>
                <li>Think about what changed. It may be a new firewall or security plugin, or a server restart. It may be a new IP address that the DNS does not point to yet.</li>
                <li>If only some visitors cannot connect, a firewall may be blocking a country or a network.</li>
            </ul>

            <h2 id="page-gone">5. Page gone vs website down</h2>
            <p>A "not found" page on a website that otherwise loads means that one address no longer exists. This is a different fault from a website that is down, and it was the largest single change in our study. In November 2026, 8.2% of pages returned 404 or 410, and half of them were on websites that were still online. Usually a page was deleted, renamed or left behind in a redesign. If people still visit that address, redirect it to the page that replaced it. Our guide to <Link to="/blogs/website-redesign-without-losing-seo">redesigning a website without losing SEO</Link> covers this, with the rest of the study.</p>

            <h2 id="google">What Google does when your site is down</h2>
            <p>A short outage costs little in search. According to Google's official documentation on <a href="https://developers.google.com/crawling/docs/troubleshooting/http-status-codes" target="_blank" rel="noopener noreferrer">how HTTP status codes affect its crawlers</a>, "already indexed URLs are preserved in the index, but eventually dropped". The same page, updated in 2026, describes what happens first:</p>
            <blockquote cite="https://developers.google.com/crawling/docs/troubleshooting/http-status-codes">
                <p>5xx and 429 server errors prompt Google's crawlers to temporarily slow down with crawling.</p>
                <cite>Google Search Central, how HTTP status codes affect Google's crawlers</cite>
            </blockquote>
            <p>In practice, fix the fault quickly, but do not panic over an hour. Google slows down first and drops pages only if the errors go on. Search Console's Crawl Stats report shows when that happens. The trade-off is time. The longer the errors last, the closer the site gets to the point where Google starts dropping indexed pages.</p>
            <p>If you have to take the site down on purpose, Google's guide to <a href="https://developers.google.com/search/docs/crawling-indexing/pause-online-business" target="_blank" rel="noopener noreferrer">pausing your business online</a> is the best practice to follow. It says: "If you need to urgently disable the site for 1-2 days, then return an informational error page with a 503 HTTP response status code". For longer, it advises keeping an indexable homepage that explains the situation. After an outage, Search Console's Pages report and its crawl stats show what Google ran into. Our <Link to="/blogs/technical-seo-checklist">technical SEO checklist</Link> covers what to check after you are back.</p>

            <h2 id="checklist">Website down checklist</h2>
            <ol>
                <li>Open the site on a phone using mobile data. If it works there, the problem is your device or network.</li>
                <li>Read the error. Cannot find the address is the domain or DNS, and a privacy warning is the certificate. A 5xx number is the server, endless loading is no response, and "not found" is the page.</li>
                <li>Domain: check the expiry date, auto-renew, the card on file and the nameservers at your registrar.</li>
                <li>DNS: check the website and email records at your DNS provider, and wait if you changed them in the last day.</li>
                <li>Certificate: check its expiry date and the names it covers, with and without www, and whether renewal is automatic.</li>
                <li>Server error: read the server's error log and undo the last change. For a code from 520 to 530, start with the host, not Cloudflare.</li>
                <li>No response: check the host's status page, your account for suspension notices and any new firewall rules.</li>
                <li>Page gone: redirect the old address to its replacement.</li>
                <li>Afterwards: check Search Console for crawl errors, and set a reminder for the next domain and hosting renewal dates.</li>
            </ol>
            <p>You may prefer someone else to watch the renewals, certificates and errors. A maintenance package is available separately with our <Link to="/services/website-design-development">website design and development service</Link>.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="why-is-my-website-down">Why is my website down?</h3>
            <p>A website is usually down for one of five reasons: the domain or DNS, the certificate, a server error, no response, or a missing page. In our 2026 sample of 481,330 pages, a dead domain was the commonest cause, at 5.0% of pages. No response came next, at 2.9%.</p>
            <h3 id="how-long-before-google-drops">How long can a website be down before Google drops it?</h3>
            <p>Google gives no fixed number of days. Google Search Central's crawling documentation, updated in 2026, says server errors first slow its crawlers down. It says indexed pages are kept but "eventually dropped". For a planned break of 1 to 2 days, Google's pause guide recommends a 503 page.</p>
            <h3 id="what-is-a-52x-error">What is a 520 to 530 error?</h3>
            <p>A code from 520 to 530 is an error page from Cloudflare, a service in front of many websites. It says Cloudflare could not reach your server. These codes made up 29.8% of the server errors in our 2026 sample. Cloudflare's own guide says to contact your host first.</p>
            <h3 id="503-vs-404">503 vs 404: which should a closed website return?</h3>
            <p>The main difference is time. A 503 is the right code for a short, planned break: Google Search Central's pause guide recommends it for 1 to 2 days. A 404 tells crawlers the page does not exist. It suits a page that is gone for good, not a website that will be back. In our 2026 sample, 8.2% of pages returned a 404 or 410.</p>
            <h3 id="stop-domain-expiring">How do I stop my domain from expiring?</h3>
            <p>Turn on auto-renew at your registrar, keep the card on file current and make sure the contact email is one you read. According to ICANN's Expired Registration Recovery Policy, registrars of .com and similar endings send reminders about one month and one week before expiry. In <a href="#method">our 2026 sample</a>, 6.6% of websites had a domain that stopped resolving.</p>

            <h2 id="method">Our methodology</h2>
            <p>Common Crawl is a free public archive of web pages. We took pages from <a href="https://commoncrawl.org/" target="_blank" rel="noopener noreferrer">Common Crawl</a>'s December 2025 crawl. They were English pages that answered normally, on a random 1 in 40 of websites, up to 10 pages each. Between 27 and 30 November 2026 we tested each page again with <Link to="/open-source/shoutingtoad">ShoutingToad</Link>, our own open-source crawler, from a server in India. We left out pages that refused our crawler and lookups that failed on our side. That leaves 481,330 pages on 94,034 websites. We checked 481,330 pages in all, and we measured every outcome from the crawler's own records.</p>
            <p>Our analysis was checked by hand. We rechecked every page that had failed with an error on our side. We also compared 20 random pages per outcome with what a browser saw, and 176 of 200 agreed. The full method is in our <Link to="/blogs/website-redesign-without-losing-seo">redesign study</Link>. The results are in a <a href="/assets/data/url-survival-2026.csv">CSV file of the study's results</a>, without the page addresses, so no website in the sample is named. However, the file includes every outcome count behind this post.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We requested only public pages that Common Crawl had already saved, up to 10 per website. ShoutingToad obeyed each site's robots.txt and named itself in its user agent, and pages that refused it were left out. No page address or website is named in our data or in this post.</p>

            <h2 id="limitations">Limitations of this data</h2>
            <p>"No response" was the least stable result in our 2026 recheck. 5 of 20 such pages answered on a second try two days later, so read that 2.9% share as an upper bound. Despite the size of the sample, one check from one country, India, cannot tell a closed business from a short outage. The shares show how often each fault happens, not how many businesses have closed.</p>
            <p>The 95% confidence intervals, worked out with the Wilson score method from the counts in our CSV, are narrow because the sample is large. 6.6% of websites had a domain that stopped resolving (6.5% to 6.8%), and 12.8% could not be reached at all (12.6% to 13.0%). Of broken HTTPS pages, 31.4% had a certificate for the wrong name (30.6% to 32.3%) and 27.0% an expired one (26.2% to 27.8%). Of server errors, 40.2% were a 500 (39.1% to 41.4%) and 29.8% a Cloudflare 52x code (28.8% to 30.9%). Pages from one website are not independent of each other, so read these as the narrowest likely ranges.</p>
        </>
    );
}
`;export{e as default};