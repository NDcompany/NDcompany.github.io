var e=`import { Link } from 'react-router-dom';
import { Callout, Code, Figure } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>Spammers find your email address in five main ways. They run crawlers that copy addresses from web pages, they buy or swap lists from data breaches, they guess common names such as info@ and sales@, they collect sign-ups that get shared, and they read the address books of hacked mailboxes. Only one of the five is fully under your control: what your own website publishes. On 1 December 2026 we checked ours. MailGrab, our own open-source crawler, read 165 pages of ndcompany.in and found 11 strings shaped like email addresses. Only 2 of them were ours.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>Address harvesting is the use of a crawler that reads web pages and copies anything shaped like an email address. It is the route you can check yourself.</li>
                    <li>Our check of 165 pages on our own site found 11 address-shaped strings in 1 December 2026: 2 of ours, 5 other organisations' addresses we quote in posts, 1 placeholder and 3 that were not addresses at all.</li>
                    <li>Our main address, hello@ndcompany.in, was on all 165 pages, because it sits in the footer. We publish it on purpose; a role address like it is easy to filter and to replace.</li>
                    <li>Breached lists and guessed role addresses reach you whatever your website shows, so a website check is one step, not the whole answer.</li>
                    <li>Only check sites you own or have written permission to check. MailGrab is an audit tool, not a way to build a mailing list.</li>
                </ul>
            </Callout>

            <h2 id="how-do-spammers-get-your-email">How do spammers get your email address?</h2>
            <p>Spam is unsolicited bulk email, and it needs a list of addresses before anything else. The five routes below are the ones most guides agree on. The first is the only one where looking at your own site tells you something useful. The rest you deal with through your mail provider, your passwords and what you sign up for. In practice most inboxes get spam from three or four routes at once, so no single fix stops all of it. Our guide to <Link to="/blogs/contact-form-spam">contact form spam</Link> covers the other door spammers use, the form on your site.</p>
            <ol>
                <li>Crawlers that read web pages and copy addresses (harvesting).</li>
                <li>Data breaches, where a service you used loses its customer list.</li>
                <li>Guessing: role addresses and common first names at your domain.</li>
                <li>Sign-up forms, contests and directories that share or sell their lists.</li>
                <li>Hacked mailboxes of people who have written to you.</li>
            </ol>

            <h2 id="harvesting">1. Crawlers that read web pages</h2>
            <p>A harvester is a program that visits web pages one after another and keeps every piece of text that looks like name@domain.tld. It does not need to understand the page. A pattern match on the raw HTML is enough, and it finds plain text, mailto: links and addresses inside scripts alike. MailGrab works the same way, which is why it is useful for an audit. For example, its pattern found hello@ndcompany.in on all 165 of our pages in our 2026 check, because the address is in the footer. A spammer's crawler reading the same 165 pages would find it just as easily.</p>
            <p>The law treats harvesting as a serious matter in some countries. According to the US <a href="https://www.law.cornell.edu/uscode/text/15/7704" target="_blank" rel="noopener noreferrer">CAN-SPAM Act, 15 U.S.C. 7704(b)</a>, sending unlawful commercial email to addresses gathered by automated means from a website that promised not to share them is an aggravated violation. The same section, written in 2003, names the guessing method described below. It does not make harvesting legal anywhere else, and it does not stop crawlers run from other countries. As a result, the practical defence is to decide what you publish.</p>

            <h2 id="breaches">2. Data breaches</h2>
            <p>A data breach is when a company you gave your address to loses its customer database, and the list is then traded or published. This route has nothing to do with your website. Your address can leak from a shop, a forum or a software service you used in 2015 and forgot about. <a href="https://haveibeenpwned.com/" target="_blank" rel="noopener noreferrer">Have I Been Pwned</a> is a free service that tells you which known breaches include your address. Search it for every address your business uses, not only your own. In addition, change the password on any account that appears there, and turn on two-step sign-in. A breached address gets spam for years, so a filter is the only real help for it.</p>

            <h2 id="guessing">3. Guessing role addresses and common names</h2>
            <p>A role address is a mailbox for a job, not a person, such as info@, sales@ or support@. RFC 2142, a 1997 internet standard, lists these names so that people can reach an organisation without knowing who works there. Spammers use the same list. They also combine common first names, letters and numbers with your domain and send to all of them. Most bounce, but the ones that do not are kept. In particular, a small business with one or two staff often uses firstname@ as its main address, which is the easiest kind to guess.</p>
            <blockquote cite="https://www.rfc-editor.org/rfc/rfc2142">
                <p>Mailbox names are provided for both operations and business functions.</p>
                <cite>RFC 2142, Mailbox Names for Common Services, Roles and Functions</cite>
            </blockquote>
            <p>The CAN-SPAM Act names this method too. It calls it generating addresses "by combining names, letters, or numbers into numerous permutations", in the passage quoted below. Since a guessed address never had to appear anywhere, hiding it on your website does not help. What helps is a good spam filter at your mail provider and not using an obvious personal address as your public contact.</p>
            <blockquote cite="https://www.law.cornell.edu/uscode/text/15/7704">
                <p>the electronic mail address of the recipient was obtained using an automated means that generates possible electronic mail addresses by combining names, letters, or numbers into numerous permutations.</p>
                <cite>15 U.S.C. 7704(b)(1)(A)(ii), the CAN-SPAM Act</cite>
            </blockquote>

            <h2 id="lists-and-mailboxes">4 and 5. Shared lists and hacked mailboxes</h2>
            <p>Some lists are built from consent, just not consent to what happens later. A trade show badge scan, a contest entry or a free download form can end up on a list that is sold or shared. In addition, when a supplier's or client's mailbox is hacked, the attacker reads its address book and sent mail, and your address goes with it. Those messages often look more convincing, since they can quote a real thread. Our posts on a <Link to="/blogs/fiverr-fake-order-scam">fake Fiverr order message</Link> and the <Link to="/blogs/quatgio-scam-email">Quatgio scam email</Link> show what that kind of message looks like when it arrives.</p>

            <h2 id="check-your-site">How to check which addresses your website shows</h2>
            <p>The audit is a crawl of your own site that lists every address and the page it was found on. You can do it by hand on a small site: open each page, press Ctrl+U to view the source and search for "@". That works for 10 pages, not for 165. A crawler does the same search on every page and keeps the results. We use <Link to="/open-source/mailgrab">MailGrab</Link>, which our founder wrote and publishes under the MIT licence. It respects robots.txt by default and drops known placeholder addresses such as email@example.com. These are the steps we ran on 1 December 2026, from a fresh folder, against our own site only.</p>
            <ol>
                <li>Download MailGrab from GitHub into an empty folder and install its requirements in a virtual environment. Read the code first if you have never run it.</li>
                <li>Run it on your own homepage, kept to your own domain, with the sitemap added so pages with few links are not missed. Keep the speed gentle: 4 requests at a time with a short pause.</li>
                <li>Open <code>_emails.csv</code>. Each row is one address and one page it was found on.</li>
                <li>Sort the addresses into yours, other people's, placeholders and false matches, then decide what to change.</li>
            </ol>
            <Code lang="bash" title="The command we ran on our own site">{\`python MailGrab.py --url https://ndcompany.in/ --depth 500 --same-domain --use-sitemap --concurrency 4 --delay 0.25 --quiet\`}</Code>
            <Figure
                src="/assets/blog/how-spammers-find-your-email/mailgrab-results.webp"
                width={1200}
                height={521}
                copies={[480, 640]}
                alt="MailGrab results for ndcompany.in, 1 December 2026, grouped by address: hello@ndcompany.in on 165 pages, audit@ndcompany.in on 2, four reporting addresses and one scam sender address quoted in our posts, the placeholder name@domain.com, and three false matches such as ends@the.of"
                caption="What MailGrab found on our own site, 1 December 2026, from its _emails.csv grouped by address. Only the first two are ours."
            />

            <h2 id="what-we-found">What we found on our own site</h2>
            <p>We found 11 strings shaped like email addresses on 165 pages. In our 2026 sample, 2 were ours on purpose, 5 belonged to other organisations, 1 was a placeholder and 3 were not addresses at all. The table lists every one. Specifically, the 5 outside addresses are the reporting mailboxes of Shopify, the UK's National Cyber Security Centre, India's CERT-In and the Anti-Phishing Working Group, plus one scam sender we quoted as evidence. We publish those on purpose too, because a reader needs them to report a scam.</p>
            <div className="blog-table" role="region" aria-label="Addresses MailGrab found on ndcompany.in" tabIndex={0}>
                <table>
                    <caption>Every address-shaped string on 165 pages of ndcompany.in, MailGrab 2.0.0, 1 December 2026</caption>
                    <thead>
                        <tr><th scope="col">What it is</th><th scope="col">Strings</th><th scope="col">Pages</th><th scope="col">What we do about it</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Our main address, hello@</th><td>1</td><td>165</td><td>Keep: it is the address we want people to use</td></tr>
                        <tr><th scope="row">Our audit address, audit@</th><td>1</td><td>2</td><td>Keep: it sends free audit reports</td></tr>
                        <tr><th scope="row">Reporting addresses we quote</th><td>4</td><td>2</td><td>Keep: readers need them to report scams</td></tr>
                        <tr><th scope="row">A scam sender we quote</th><td>1</td><td>1</td><td>Keep: it is the evidence in a scam warning</td></tr>
                        <tr><th scope="row">A placeholder, name@domain.com</th><td>1</td><td>1</td><td>Fine: an example on the MailGrab page</td></tr>
                        <tr><th scope="row">Not an address</th><td>3</td><td>2</td><td>Ignore: prose such as "ends at the dot of" read as one</td></tr>
                    </tbody>
                </table>
            </div>
            <p>The 3 false matches are worth a look. MailGrab also reads addresses written as "name at domain dot com", and a sentence on 2 of our pages happened to fit that shape. For example, it read "ends@the.of" out of ordinary text. A spammer's crawler that decodes the same trick would make the same mistake and simply get bounces. However, it also shows why writing your address in words is a weak disguise. Our post on <Link to="/blogs/hide-email-address-from-spammers">hiding your email address from spammers</Link> tests each method against a crawler.</p>

            <h2 id="plain-text-vs-form">Plain text address vs contact form</h2>
            <p>The main difference is who can read the address. A plain text address is on every page, for every crawler, and also for every customer who wants to write from their own mail app. A contact form keeps the address off the page completely, so harvesters find nothing, but the form becomes the target instead. We use both: one role address in the footer and a form with server checks. In our 2026 check, the form added no address to any of the 165 pages. That is what we suggest to clients of our <Link to="/services/website-design-development">website design and development service</Link>.</p>
            <div className="blog-table" role="region" aria-label="Plain text address compared to a contact form" tabIndex={0}>
                <table>
                    <caption>Publishing an address compared to a form only</caption>
                    <thead>
                        <tr><th scope="col">Question</th><th scope="col">Plain text address</th><th scope="col">Contact form only</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Can a harvester copy it?</th><td>Yes</td><td>No address on the page</td></tr>
                        <tr><th scope="row">Can a customer write from their own mail app?</th><td>Yes</td><td>No</td></tr>
                        <tr><th scope="row">Does it get spam?</th><td>Yes, to that address</td><td>Yes, through the form</td></tr>
                        <tr><th scope="row">What filters the spam?</th><td>Your mail provider</td><td>Checks on your server</td></tr>
                    </tbody>
                </table>
            </div>

            <h2 id="what-to-do">What to do with what you find</h2>
            <p>Start with the addresses that are yours and should not be public. That usually means a personal address on an old page, a staff address in a PDF, or a test address left in a template. Remove them or replace them with one role address that you can filter, forward and change later. Then check what you publish on purpose. According to the FTC's guide on <a href="https://consumer.ftc.gov/articles/how-get-less-spam-your-email" target="_blank" rel="noopener noreferrer">how to get less spam in your email</a>, updated in September 2024, filters miss some spam, so check your junk folder now and then. Finally, give each agency or freelancer their own login, never your mailbox password, as our <Link to="/blogs/agency-access-guide">agency access guide</Link> explains.</p>
            <blockquote cite="https://consumer.ftc.gov/articles/how-get-less-spam-your-email">
                <p>Filters aren't perfect, so even emails that make it past the filter might still be spam.</p>
                <cite>US Federal Trade Commission, How To Get Less Spam in Your Email</cite>
            </blockquote>
            <ul>
                <li>Use one role address, such as hello@ or contact@, for the website, and keep personal addresses off it.</li>
                <li>Search PDFs, price lists and old pages too. MailGrab skips PDF files, so open those by hand.</li>
                <li>Check Have I Been Pwned for every address the business uses.</li>
                <li>Never reply to spam or click its unsubscribe link if the sender looks suspicious; a reply confirms the address is read.</li>
            </ul>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="why-am-i-getting-so-much-spam">Why am I suddenly getting so much spam?</h3>
            <p>A sudden rise usually means your address reached a new list: a breach, a newly published page, or a guessed role address that did not bounce. Check Have I Been Pwned, then crawl your site. In our 2026 check, one footer address showed on all 165 pages.</p>
            <h3 id="can-spammers-see-a-mailto-link">Can spammers read a mailto: link?</h3>
            <p>Yes. A mailto: link is plain text in the page's HTML, and harvesters read it as easily as visible text. MailGrab reads mailto: links on purpose. A contact form, or an address you accept will get spam, are the honest options.</p>
            <h3 id="is-email-harvesting-illegal">Is email harvesting illegal?</h3>
            <p>It depends on the country and what is done with the list. According to 15 U.S.C. 7704(b), the US CAN-SPAM Act treats spam sent to harvested or guessed addresses as an aggravated violation. Privacy laws such as the GDPR also cover collecting addresses of identifiable people. This is not legal advice.</p>
            <h3 id="should-i-put-my-email-on-my-website">Should I put my email address on my website?</h3>
            <p>Usually yes, as one role address. Customers expect it, and many prefer writing from their own mail app. Pair it with a good spam filter. We publish hello@ndcompany.in on every page and accept the spam that brings.</p>
            <h3 id="how-to-check-my-site">How do I check which email addresses my website shows?</h3>
            <p>Crawl your own site with a tool that lists each address and its page, such as MailGrab, then search your PDFs by hand. Our 2026 run covered 165 pages with one command. Only check sites you own or have permission to check.</p>

            <h2 id="method">Our methodology</h2>
            <p>We tested MailGrab 2.0.0 from its GitHub repository on 1 December 2026, cloned into an empty folder and run in its own Python environment. We ran it once, on our own site only, with the command shown above. It requested 419 URLs: the 165 HTML pages of the live site and 254 image files. We measured each address from its <code>_emails.csv</code> and <code>_results.json</code> files, then sorted every one of the 11 strings by hand. Our analysis checked each source page in a browser to confirm where the string appears.</p>

            <h2 id="limitations">Limitations of this test</h2>
            <p>One crawler on one site is a small test. MailGrab is a simple crawler, so "not found by MailGrab" does not mean a spammer's tool cannot find it. It does not run JavaScript and it skips PDF files, which are common places for addresses. There is also a drawback we found in our own tool: with the sitemap option, it also requested the 254 image files our sitemap lists, because it reads every location in the file. Despite that, the image requests found no addresses and cost little on our own site.</p>
        </>
    );
}
`;export{e as default};