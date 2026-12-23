var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>A website lasts as long as someone keeps renewing its domain, its hosting and its certificate. In practice, about 1 in 7 websites does not last a year. We took 94,034 random websites that all worked in December 2025 and checked every one again in November 2026. 13,785 of them (14.7%) had disappeared: not one of their pages still answered at its own address. The commonest reason was the domain: in 45.1% of those cases, it no longer worked at all.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>Of 94,034 random websites in our 2026 recheck, 14.7% had disappeared within about a year.</li>
                    <li>The domain was the main cause. In 45.1% of the vanished sites in our sample, the domain no longer resolved, and in a registry check of 200 of them, 132 were no longer registered at all.</li>
                    <li>Domain endings matter. In our 2026 sample, 57.3% of .shop sites and 49.2% of .xyz sites had vanished, against 10.4% of .org and 9.2% of .uk sites.</li>
                    <li>Popular sites last longer. Sites in the Tranco top 1 million vanished at 7.2% in our sample, half the 14.8% of the rest.</li>
                    <li>Domain auto-renew, an email address you read and automatic certificate renewal cover the domain and certificate causes, 61.8% of the vanished sites in our sample.</li>
                </ul>
            </Callout>

            <h2 id="how-long">How long do websites last?</h2>
            <p>A website's lifespan is the time it keeps answering at its own address. Nobody can measure that for every site, but a one-year survival rate can be measured, and it is the more useful number for an owner. In our November 2026 sample, 85.3% of websites still answered in some way a year after they were first seen, and 14.7% gave no answer at all at their own address. As a result, the next twelve months of renewals matter more to most businesses than any five-year average.</p>
            <p>For comparison, a 2024 study of archived web pages, published on <a href="https://zenodo.org/records/13687116" target="_blank" rel="noopener noreferrer">Zenodo</a>, gave single pages a median lifespan of 2.3 years. That measures pages, not whole websites. A page also dies in a redesign, which our guide to <Link to="/blogs/website-redesign-without-losing-seo">redesigning a website without losing SEO</Link> covers. This post is about the whole site going away.</p>

            <h2 id="why">Why websites disappear</h2>
            <p>A website disappears for one of five reasons, and our 2026 data shows how often each one happens. We counted a site as gone when every page we checked failed in the same way, or when every page now sent visitors to a different website. The domain was the largest cause by far, at 6,221 of the 13,785 vanished sites. A silent server came next. It was followed by a broken HTTPS certificate on every page, then sites that moved away to another domain and finally servers that returned an error on every page.</p>
            <Chart
                type="bar"
                unit="%"
                title="Why 13,785 websites disappeared within a year (sample checked November 2026)"
                data={[
                    ['Domain gone', 45.1],
                    ['Server silent', 17.8],
                    ['HTTPS broken', 16.7],
                    ['Moved away', 12.8],
                    ['Server error', 7.7],
                ]}
                source="N&D Co. recheck of 94,034 websites, November 2026"
            />

            <h2 id="domain-expired">What happens when a domain expires?</h2>
            <p>An expired domain is the most common way a website ends. ICANN is the body that sets the rules for generic domain endings, and its rules decide what happens next. According to ICANN's <a href="https://www.icann.org/resources/pages/registrant-about-errp-2018-12-07-en" target="_blank" rel="noopener noreferrer">guide to the Expired Registration Recovery Policy</a>, registrars of .com, .net and the other generic endings must warn you before the date:</p>
            <blockquote cite="https://www.icann.org/resources/pages/registrant-about-errp-2018-12-07-en">
                <p>Registrars must send you at least two renewal reminder notices before the domain name expires</p>
                <cite>ICANN, 5 things every domain name registrant should know about the Expired Registration Recovery Policy</cite>
            </blockquote>
            <p>The same guide says the reminders come about one month and one week before expiry, and one more notice follows within five days after it. For a domain deleted eight or more days after expiry, the policy text adds that the registrar must interrupt its DNS for at least the last eight days it can still be renewed. That is the point where the website and the email stop working. What follows depends on the registrar's terms, and ICANN's guide warns that a lapsed domain can be auctioned to a third party.</p>
            <p>We checked how far the vanished domains in our study had gone down that road. We took a random 200 of the 6,221 sites whose domain no longer resolved and asked each registry in November 2026. RDAP is the public lookup that registries run for registration data, and it says whether a domain is registered, when it expires and who the registrar is. The registry answered for 199 of them. 132 (66% of the 200) were no longer registered at all: the owner had let them go and the registry had deleted them. 52 (26%) were still registered, and 25 of those were past the expiry date the registry listed. For the other 15, mostly .top, the registry gave no clear answer.</p>
            <p>A domain that is deleted can be registered again by anyone, for example by someone who wants its old links and traffic. Therefore an expired domain is a risk as well as a loss. Our post on <Link to="/blogs/website-down-what-to-check">what to check when a website is down</Link> starts with the domain for this reason.</p>

            <h2 id="certificates">Expired and broken HTTPS certificates</h2>
            <p>A broken certificate is the second way a working website becomes unusable. Browsers show a full-page warning in place of the site. In our 2026 sample, 2,296 websites had broken HTTPS on every page we checked. Of those, 30.1% had a certificate for the wrong name and 24.0% had an expired one. Another 17.7% had a certificate from an issuer browsers do not trust. A wrong name can mean the site moved to a new host or dropped its www version. Our <Link to="/blogs/website-security-study">study of 76,158 homepages</Link> shows how common weak HTTPS settings are on sites that still work. An expired certificate means renewal stopped. We rechecked 20 of the expired ones by hand, and 17 were still expired.</p>
            <p>Free certificates are short-lived on purpose, which makes automatic renewal the best practice. According to the <a href="https://letsencrypt.org/docs/faq/" target="_blank" rel="noopener noreferrer">Let's Encrypt FAQ</a>:</p>
            <blockquote cite="https://letsencrypt.org/docs/faq/">
                <p>Our default certificates are valid for 90 days.</p>
                <cite>Let's Encrypt, frequently asked questions</cite>
            </blockquote>
            <p>A certificate that lasts 90 days has to renew itself, so a hosting change that breaks renewal shows up within three months. Many hosts, and services such as Cloudflare, renew them automatically. However, the automation only works as long as the domain still points at them.</p>

            <h2 id="endings">Which domain endings vanish most?</h2>
            <p>The domain ending was the strongest pattern in our data. Older endings kept their sites far better than new generic ones such as .shop, .top and .xyz. In our 2026 sample, .uk sites vanished at 9.2% and .org at 10.4%, against 57.3% for .shop. Our data cannot say why. Short projects and tests that were never renewed would produce this pattern, and the new endings are a popular choice for them.</p>
            <Chart
                type="bar"
                unit="%"
                title="Websites that disappeared within a year, by domain ending (sample checked November 2026)"
                data={[
                    ['.shop', 57.3],
                    ['.top', 56.4],
                    ['.store', 50.3],
                    ['.xyz', 49.2],
                    ['.info', 22.6],
                    ['.net', 15.7],
                    ['.au', 14.3],
                    ['.com', 13.6],
                    ['.de', 10.7],
                    ['.org', 10.4],
                    ['.uk', 9.2],
                ]}
                source="N&D Co. recheck of 94,034 websites, November 2026; endings with 170 or more sites"
            />
            <p>The .com ending sat close to the average, with 6,971 of 51,168 sites (13.6%) gone in our 2026 sample. Endings for single countries, other than those shown, came to 13.9% together. New endings work fine for a business, but check the renewal price before you buy, because the renewal is what keeps the site alive.</p>

            <h2 id="popular-vs-long-tail">Popular sites vs the long tail</h2>
            <p>Popular websites disappear far less often than small ones. The Tranco list is a research ranking of the top 1 million websites, built from several public popularity rankings. In our November 2026 sample, 1,662 sites were in its top 1 million, and 7.2% of them had vanished. The other 92,372 sites vanished at 14.8%, about twice the rate. One likely reason: a site with visitors gets noticed when it breaks, and a site with none can lapse without anyone seeing it.</p>

            <h2 id="parked">Parked and for-sale domains</h2>
            <p>Some vanished websites had changed hands. A parked domain is a domain that shows a holding page or a sale offer in place of a website. In our 2026 sample, 1,759 vanished sites sent every page to another website. For 111 of them (6.3%), that other website was a domain marketplace or parking service, which means the domain was parked or listed for sale. We checked 20 of those by hand. 14 had gone to HugeDomains, 3 to Sedo and 3 to Atom. The rest of the moved sites, 93.7%, went to a different working website.</p>

            <h2 id="prevent">How to keep your website from disappearing</h2>
            <p>Two of the three biggest causes in our data, the domain and the certificate, come down to renewals that nobody has to remember. In practice, this checklist covers them:</p>
            <ol>
                <li>Turn on auto-renew for the domain, and renew for several years if the price is fixed.</li>
                <li>Keep a current card on file at the registrar and the host.</li>
                <li>Use a contact email at the registrar that you read and that does not sit on the same domain, so the reminders still arrive if the domain lapses.</li>
                <li>Check that HTTPS renews automatically, and that the certificate covers the address with and without www.</li>
                <li>Write down where the domain, the DNS, the hosting and the email are, and who can log in.</li>
                <li>If you close a business, keep the domain for a year or two or redirect it, so its old links do not go to whoever buys it next.</li>
            </ol>
            <p>If the site brings in customers through <Link to="/services/seo-services">search</Link>, a lapse also costs it the rankings it has built. Renewals, certificates and uptime checks are the core of a website maintenance plan. Our <Link to="/blogs/website-maintenance-cost">study of what US maintenance plans cost</Link> shows what they usually include, and our <Link to="/services/website-design-development">website design and development service</Link> covers new sites.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="average-lifespan">What is the average lifespan of a website?</h3>
            <p>There is no reliable average lifespan for whole websites, because nobody sees every site. What can be measured is one-year survival. In our November 2026 recheck of 94,034 random websites, 85.3% still answered in some way a year later and 14.7% had disappeared completely.</p>
            <h3 id="domain-expires-website">What happens to my website if my domain expires?</h3>
            <p>Your website and email stop working, usually within days. According to ICANN's policy, the registrar must interrupt the domain's DNS before it can be deleted. You can renew in the grace period. Of 200 vanished domains we checked in 2026, 132 had been deleted completely.</p>
            <h3 id="get-domain-back">Can I get an expired domain back?</h3>
            <p>Usually yes, if you act within the grace period, which varies by registrar and ending. After that the domain may go to auction or be deleted. In our 2026 registry check, 66% of vanished domains in the sample were no longer registered, so anyone could take them.</p>
            <h3 id="why-website-disappeared">Why did my website suddenly disappear?</h3>
            <p>A website that disappears suddenly has most often lost its domain. In our 2026 sample, a domain that no longer resolved explained 45.1% of vanished sites. A silent server explained 17.8% and a broken certificate 16.7%. Check the domain's expiry date at your registrar first.</p>
            <h3 id="new-domain-endings">Are new domain endings like .shop riskier?</h3>
            <p>Not in themselves, but sites on them vanished far more often in our data. In our 2026 sample, 57.3% of .shop and 49.2% of .xyz websites were gone within a year, against 13.6% of .com. Our data does not show why; short projects that were never renewed are one likely reason.</p>

            <h2 id="method">Our methodology</h2>
            <p>Common Crawl is a free public archive of the web. We took pages from <a href="https://commoncrawl.org/" target="_blank" rel="noopener noreferrer">Common Crawl</a>'s December 2025 crawl: English pages that answered normally, on a random 1 in 40 of websites, up to 10 pages each. Between 27 and 30 November 2026 we checked every page again with <Link to="/open-source/shoutingtoad">ShoutingToad</Link>, our own open-source crawler. We left out pages that refused our crawler and lookups that failed on our side. That leaves 94,034 websites with at least one checked page.</p>
            <p>We counted a website as disappeared when every checked page had the same fatal result, or every page sent visitors to another website. We measured popularity against the Tranco top 1 million list of 30 November 2026. In our analysis, the RDAP check covered a random 200 of the sites whose domain no longer resolved. Hand checks backed every new figure. Verisign's own registry confirmed 20 of 20 deleted .com and .net domains, and all 20 sampled parked sites had gone to a marketplace. 17 of 20 expired certificates were still expired. The figures are in a <a href="/assets/data/website-disappearance-2026.csv">CSV file of the study's results</a>, with no website named.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We requested only pages that Common Crawl had already found in public, and we changed nothing on any site. ShoutingToad obeyed each site's robots.txt and named itself in its user agent. Pages that refused it were left out, and we did not try another way in. The registry lookups used RDAP, the public service that registries run. We publish totals only, and no website in the sample is named.</p>

            <h2 id="limitations">Limitations of this data</h2>
            <p>Although the sample is large, it has limits. It covers English pages that Common Crawl saw, so it leans towards sites that already had some visibility. We checked once, from one server in India, and a site that was down for a day would count as gone. In our earlier recheck, 5 of 20 "no response" pages answered two days later, so the server-silent share is an upper bound. A site that kept its domain but replaced its content counts as alive. The RDAP check is a sample of 200, so its 66% (132 of 200) has a 95% confidence interval of 59.2% to 72.2%. The trade-off of a one-year window is that it shows how many sites vanish, not how long the survivors will last.</p>
            <p>The other shares rest on far larger counts, so their 95% confidence intervals are narrow. We worked them out with the Wilson score method from the counts in our CSV. The 14.7% of 94,034 sites that disappeared runs from 14.4% to 14.9%, and the 45.1% of the 13,785 lost sites whose domain no longer resolved runs from 44.3% to 46.0%. Smaller groups are looser: .shop at 57.3% (53.2% to 61.2%), .xyz at 49.2% (43.9% to 54.6%) and the Tranco top 1 million at 7.2% (6.1% to 8.6%). These intervals cover sampling error only, not the limits above.</p>
        </>
    );
}
`;export{e as default};