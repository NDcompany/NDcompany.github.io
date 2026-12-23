var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>Business emails most often go to spam because the domain they come from cannot prove the mail is really from it. That proof is three DNS records, SPF, DKIM and DMARC, and a receiving server such as Gmail checks them before it decides where a message goes. In December 2026 we read those records for 157,691 small businesses in 28 countries that run their own email domain. Of these, 13.7% publish no SPF record, 48.5% publish no DMARC record, and 7.1% have none of the three, so a receiving server has nothing to check their mail against. The full counts are in <a href="/assets/data/email-authentication-2026.csv">our CSV</a>.</p>
            <p>The cause depends a lot on who runs your mail. In our data, 1.2% of small businesses on Microsoft 365 have no authentication at all, against 16.5% on Google Workspace or Gmail and 53.1% of those whose mail GoDaddy hosts. This post counts each cause, then gives a ten-minute check you can do in Gmail and the fix for each kind of mail host. If you also get spam through your website, our guide to <Link to="/blogs/contact-form-spam">contact form spam</Link> covers that side.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>21,567 of 157,691 small businesses with email (13.7%) publish no SPF record, the list of servers allowed to send their mail.</li>
                    <li>11,223 (7.1%) have no SPF, no DKIM key and no DMARC record at all, and 12,822 (8.1%) have neither a working SPF record nor a DKIM key, below Google's minimum for every sender.</li>
                    <li>76,512 (48.5%) publish no DMARC record, and only 20,208 (12.8%) have a DMARC policy that tells receivers to reject or quarantine fakes.</li>
                    <li>2,720 (1.7%) have an SPF record that is broken: two records at once, or more than 10 DNS lookups.</li>
                    <li>The mail host matters most: 1.2% of Microsoft 365 domains have nothing, against 16.5% on Google and 53.1% of domains whose mail GoDaddy hosts.</li>
                    <li>We read DNS records, not inboxes. A domain with good records can still land in spam, and the last sections cover why.</li>
                </ul>
            </Callout>

            <h2 id="what-records-do">What SPF, DKIM and DMARC do</h2>
            <p>SPF, DKIM and DMARC are three text records in your domain's DNS, and each answers a different question for the server receiving your mail. SPF (Sender Policy Framework) is a list of the servers allowed to send mail for your domain. DKIM (DomainKeys Identified Mail) is a public key: your mail server signs each message, and the receiver checks the signature against the key in your DNS. DMARC (Domain-based Message Authentication, Reporting and Conformance) tells the receiver what to do when a message fails both checks, and where to send reports about it.</p>
            <p>Without them, anyone can send mail that claims to come from your address, which is how most invoice and payment scams work, as our post on <Link to="/blogs/how-spammers-find-your-email">how spammers find your email</Link> explains. So mail providers treat a domain without these records with suspicion. Google set a minimum for everyone who sends mail to a personal Gmail account:</p>
            <blockquote cite="https://support.google.com/mail/answer/81126">
                <p>All senders: SPF or DKIM</p>
                <cite><a href="https://support.google.com/mail/answer/81126" target="_blank" rel="noopener noreferrer">Google, Email sender guidelines</a></cite>
            </blockquote>
            <p>Senders of close to 5,000 or more messages a day to personal Gmail accounts need all three. According to <a href="https://support.google.com/a/answer/14229414" target="_blank" rel="noopener noreferrer">Google's sender guidelines FAQ</a>, Gmail began ramping up enforcement in November 2025, with temporary and permanent rejections for mail that does not comply. A small business rarely sends that much, so the rule that matters for most of the businesses below is the first one: SPF or DKIM, at least one of the two.</p>

            <h2 id="causes">The causes, from most to least common</h2>
            <p>These are the record problems we found in the DNS of 157,691 small businesses with a mail server, most common first. Each count is out of that total, and the confidence intervals are in <a href="/assets/data/email-authentication-2026.csv">the data file</a>.</p>
            <div className="blog-table" role="region" aria-label="Email record problems among small businesses" tabIndex={0}>
                <table>
                    <caption>Email record problems among 157,691 small businesses with a mail server, December 2026</caption>
                    <thead>
                        <tr><th scope="col">Problem</th><th scope="col">Businesses</th><th scope="col">Share</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">No DMARC record</th><td>76,512</td><td>48.5%</td></tr>
                        <tr><th scope="row">DMARC set to p=none (watch only)</th><td>60,318</td><td>38.3%</td></tr>
                        <tr><th scope="row">Google or Microsoft mail with no DKIM key at its usual name</th><td>32,800</td><td>20.8%</td></tr>
                        <tr><th scope="row">No SPF record</th><td>21,567</td><td>13.7%</td></tr>
                        <tr><th scope="row">No working SPF and no DKIM key</th><td>12,822</td><td>8.1%</td></tr>
                        <tr><th scope="row">No SPF, no DKIM and no DMARC</th><td>11,223</td><td>7.1%</td></tr>
                        <tr><th scope="row">SPF over the 10 lookup limit</th><td>1,420</td><td>0.9%</td></tr>
                        <tr><th scope="row">Two SPF records</th><td>1,300</td><td>0.8%</td></tr>
                        <tr><th scope="row">Two DMARC records</th><td>558</td><td>0.4%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>A missing DMARC record is the most common gap, but it does the least harm on its own. The serious one is the 8.1% with neither a working SPF record nor a DKIM key: their mail falls below Google's minimum for every sender. Across all 244,301 domains with mail that we checked, not only the confirmed small businesses, the shares are almost the same (7.3% with nothing), as <a href="/assets/data/email-authentication-2026.csv">the "every site checked" rows</a> show.</p>

            <h2 id="by-host">Google Workspace vs Microsoft 365 and other mail hosts</h2>
            <p>Your mail host is the company whose servers receive and send your mail, and in our data it decides more than anything else. We found it from each domain's MX record, the DNS entry that says where mail for the domain goes. Some hosts set the records up for their customers. Others leave it to the owner, and many owners have not done it, as the chart shows. Each share is of the host's customers' domains in our sample, and it says nothing about the quality of the host's mail service.</p>
            <Chart
                type="bar"
                unit="%"
                title="Small businesses with no SPF, DKIM or DMARC, by mail host"
                data={[
                    ['GoDaddy', 53.1],
                    ['Google', 16.5],
                    ['OVH', 12.2],
                    ['Own web server', 4.8],
                    ['IONOS', 2.4],
                    ['Strato', 1.6],
                    ['Microsoft 365', 1.2],
                    ['Hostinger', 0.5],
                ]}
                source="N&D Co. study of 157,691 small business domains, DNS read 17 to 19 December 2026"
                sourceUrl="/assets/data/email-authentication-2026.csv"
                note="Share of each host's small business domains in our sample with no SPF record, no DKIM key at any of 24 common names and no DMARC record. Bases: GoDaddy 2,508, Google 23,981, OVH 4,614, own web server 42,673, IONOS 5,703, Strato 2,236, Microsoft 365 21,052, Hostinger 8,085."
            />
            <p>On Microsoft 365, SPF is nearly universal in our data: only 394 of 21,052 small business domains (1.9%) lack it. On Google, 6,700 of 23,981 domains (27.9%) have no SPF record. DKIM is a gap on both: 75.6% of Google-hosted domains publish no key at google._domainkey, the name Google uses by default, and 69.7% of Microsoft 365 domains publish none at the two names Microsoft uses. According to <a href="https://learn.microsoft.com/en-us/defender-office-365/email-authentication-dkim-configure" target="_blank" rel="noopener noreferrer">Microsoft's DKIM guide</a>, no DKIM signing occurs for outbound mail from a custom domain until you set it up.</p>
            <p>Two hosts look odd at first. On Strato, 87.4% of small business domains have no SPF record, yet 94.3% have a DMARC policy that rejects or quarantines failures. Almost all Strato-hosted domains without SPF in our data have names under _domainkey, where DKIM keys live, so their mail can pass DMARC through DKIM alone. That is a valid setup, and it is why we count a domain as unprotected only when every check is missing. GoDaddy is the opposite case: 1,498 of 2,508 domains (59.7%) whose mail it hosts have no SPF, and 1,332 of them have no DKIM key or DMARC record either. If your mail is on GoDaddy's servers, check your records first. The <Link to="/blogs/website-security-study">website security study</Link> found a similar split by platform for security headers.</p>

            <h2 id="no-spf">No SPF and no DKIM: nothing to check</h2>
            <p>A domain with no SPF record and no DKIM key gives the receiver nothing to confirm, so every message from it fails authentication. In <a href="/assets/data/email-authentication-2026.csv">our data</a> that is 12,822 small businesses (8.1%), and 11,223 of them have no DMARC record either. For those businesses, a message from their real mail server and a forged one look the same to Gmail. Their quotes and invoices compete with fakes using the same address.</p>
            <p>The fix is one SPF record, a single TXT record at the root of your domain. It starts with v=spf1, lists your mail host with an include, and ends with ~all or -all. Your mail host publishes the exact line to use. If you send mail through more than one service, such as your mailbox host and a newsletter tool, all of them go into the same record.</p>

            <h2 id="broken-spf">SPF that is there but broken</h2>
            <p>An SPF record can exist and still fail every check. We found two ways it breaks, each on about 1 in 100 small business domains. First, 1,300 domains (0.8%) publish two SPF records, usually because a second service added its own line instead of joining the first. According to <a href="https://www.rfc-editor.org/rfc/rfc7208#section-4.5" target="_blank" rel="noopener noreferrer">RFC 7208, the SPF standard</a>, a receiver that finds more than one record returns a permanent error, so SPF fails for every message.</p>
            <p>Second, 1,420 domains (0.9%) need more than 10 DNS lookups to read their SPF record, because each include points to another record with includes of its own. The standard sets a hard limit:</p>
            <blockquote cite="https://www.rfc-editor.org/rfc/rfc7208#section-4.6.4">
                <p>If this limit is exceeded, the implementation MUST return "permerror".</p>
                <cite><a href="https://www.rfc-editor.org/rfc/rfc7208#section-4.6.4" target="_blank" rel="noopener noreferrer">RFC 7208, section 4.6.4</a></cite>
            </blockquote>
            <p>Both faults are invisible to you as the sender, because your own mail client shows nothing wrong. The fix is to merge everything into one record and remove services you no longer use. A further 65 domains in our data end their SPF record with +all, which allows any server in the world to send as them; that is worse than having no record.</p>

            <h2 id="dmarc">DMARC: missing, watching or enforcing</h2>
            <p>DMARC has three states in practice, and most small businesses are in the first two. A domain can publish no DMARC record, a record with p=none that only asks for reports, or a policy of quarantine or reject that tells receivers to act on fakes. Our counts are below, and the base for each is the 157,691 domains in <a href="/assets/data/email-authentication-2026.csv">our CSV</a>.</p>
            <Chart
                type="column"
                unit="%"
                title="DMARC among 157,691 small businesses with email"
                data={[
                    ['No DMARC', 48.5],
                    ['p=none', 38.3],
                    ['Quarantine or reject', 12.8],
                ]}
                source="N&D Co. study of 157,691 small business domains, DNS read 17 to 19 December 2026"
                sourceUrl="/assets/data/email-authentication-2026.csv"
                note="Share of small business domains with a mail server. 558 domains with two DMARC records and a few with an invalid policy are left out of the three bars."
            />
            <p>p=none is the right place to start, because it changes nothing for your own mail. But it only helps if someone reads the reports, and 59,380 of the 81,179 businesses with DMARC (73.1%) name no address to send them to. For comparison, according to <a href="https://easydmarc.com/blog/dmarc-adoption-report-2026/" target="_blank" rel="noopener noreferrer">EasyDMARC's 2026 adoption report</a>, 52.1% of the top 1.8 million domains had a valid DMARC record in early 2026. Small businesses in our data are level with the big sites on having a record (51.5%), though far fewer enforce it.</p>

            <h2 id="countries-trades">Where it differs: countries and trades</h2>
            <p>The share with nothing at all varies more by country than by trade. It is highest in the United States, where 2,120 of 16,893 small businesses (12.5%) have no SPF, DKIM or DMARC. It is lowest in Spain, Germany and the Netherlands, at 2.0% to 2.4%. In Germany 20.7% have no SPF record, yet only 2.4% have nothing: most of those domains have a DKIM key or a DMARC record instead, as on Strato above. The country figures with their bases are in <a href="/assets/data/email-authentication-2026.csv">the data file</a>.</p>
            <Chart
                type="bar"
                unit="%"
                title="Small businesses with no SPF, DKIM or DMARC, by country"
                data={[
                    ['United States', 12.5],
                    ['United Kingdom', 10.0],
                    ['Canada', 9.8],
                    ['Ireland', 9.3],
                    ['Australia', 8.6],
                    ['France', 6.6],
                    ['India', 4.5],
                    ['Italy', 3.5],
                    ['Germany', 2.4],
                    ['Netherlands', 2.4],
                    ['Spain', 2.0],
                ]}
                source="N&D Co. study of 157,691 small business domains, DNS read 17 to 19 December 2026"
                sourceUrl="/assets/data/email-authentication-2026.csv"
                note="Bases: United States 16,893, United Kingdom 9,158, Canada 8,020, Ireland 4,942, Australia 7,844, France 8,727, India 3,304, Italy 7,260, Germany 9,804, Netherlands 7,694, Spain 6,446."
            />
            <p>Among the 116 trades in our <Link to="/blogs/small-business-website-statistics">small business panel</Link>, the highest shares with nothing are videographers (15.5%), musicians (15.3%) and make-up artists (13.8%), often one-person businesses. Professional services sit at the low end, such as estate agents (3.5%), accountants (4.1%) and lawyers (4.6%). Insurance businesses enforce DMARC most often, at 33.0%, against 12.8% for all small businesses.</p>

            <h2 id="records-fine">When the records are fine and mail still lands in spam</h2>
            <p>Passing all three checks does not put mail in the inbox by itself. If your SPF, DKIM and DMARC all pass and mail still goes to spam, the cause is usually one of these:</p>
            <ul>
                <li>People mark your mail as spam. <a href="https://support.google.com/mail/answer/81126" target="_blank" rel="noopener noreferrer">Google's sender guidelines</a> ask senders to keep the spam rate reported in Postmaster Tools low, and a few complaints from a small list weigh heavily.</li>
                <li>Your domain is new, or it sent nothing for months and then sent a lot at once.</li>
                <li>A newsletter tool sends from your address without being in your SPF record or signing with your DKIM key.</li>
                <li>The message looks like a scam: a link shortener, an attachment from someone the reader has not written to before, or a payment request.</li>
                <li>Your domain lapsed once and someone else used it, which our study of <Link to="/blogs/how-long-do-websites-last">how long websites last</Link> shows is common.</li>
            </ul>

            <h2 id="check">A ten-minute check in Gmail</h2>
            <p>You can see what receivers think of your mail without any tool. Send a message from your business address to a personal Gmail account, then open it there. According to <a href="https://support.google.com/mail/answer/29436" target="_blank" rel="noopener noreferrer">Gmail's help on full headers</a>, on a computer you click More next to Reply, then Show original.</p>
            <ol>
                <li>At the top of the page Gmail shows SPF, DKIM and DMARC, each with PASS or FAIL.</li>
                <li>SPF FAIL or missing: your SPF record does not list the server that sent this message, or you have none.</li>
                <li>DKIM missing: your host is not signing your mail with a key for your domain.</li>
                <li>DMARC FAIL: neither of the first two passed for your own domain, so a policy of quarantine or reject would send this message to spam.</li>
            </ol>
            <p>Do this for every service that sends as you, such as your mailbox, your website's contact form and your newsletter tool. Each one has to pass on its own.</p>

            <h2 id="fix">How to fix it, by mail host</h2>
            <p>The fix takes three DNS records and about an hour, and the details depend on your host. If your website and mail sit with one company, the person who looks after your site can usually add them; we do it as part of <Link to="/services/website-design-development">website design and development</Link>.</p>
            <ul>
                <li>Google Workspace: add the SPF line v=spf1 include:_spf.google.com ~all. Then in the Admin console generate a DKIM key, add it as a TXT record at google._domainkey and click Start authentication. <a href="https://knowledge.workspace.google.com/admin/security/set-up-dkim" target="_blank" rel="noopener noreferrer">Google's DKIM guide</a> has the screens.</li>
                <li>Microsoft 365: SPF is usually there already. Turn on DKIM for your own domain in the Defender portal and add the two CNAME records it shows, selector1 and selector2.</li>
                <li>Your web host's mail, such as GoDaddy, OVH, IONOS or Hostinger: look up the host's SPF include and DKIM settings in its help pages, or ask its support to publish both.</li>
                <li>Everyone: then add DMARC as a TXT record at _dmarc with v=DMARC1; p=none and a rua address for reports. Once the reports show only your own services, move to p=quarantine.</li>
            </ul>
            <p>Publishing your email address on your website does not cause spam filtering, but it does bring more spam to your inbox. Our guide to <Link to="/blogs/hide-email-address-from-spammers">hiding your email address from spammers</Link> covers that.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-why-spam">Why are my business emails going to spam?</h3>
            <p>Most often your domain lacks SPF, DKIM or DMARC, so receivers cannot confirm the mail is yours. In <a href="/assets/data/email-authentication-2026.csv">our data</a> 13.7% of small businesses have no SPF record and 7.1% have none of the three. Check Show original in Gmail to see which one fails.</p>
            <h3 id="q-need-all-three">Do I need SPF, DKIM and DMARC?</h3>
            <p>Google asks every sender to Gmail for SPF or DKIM, and bulk senders of about 5,000 messages a day for all three. For a small business, set up all three anyway: together they stop others sending as you, and DMARC reports show who tries.</p>
            <h3 id="q-two-spf">Can I have two SPF records?</h3>
            <p>No. A domain with two SPF records fails SPF for every message, because the standard treats it as a permanent error. Merge the two into one record with all your services in it. In <a href="/assets/data/email-authentication-2026.csv">our data</a> 0.8% of small businesses have two.</p>
            <h3 id="q-gmail">Why do my emails go to spam in Gmail but not Outlook?</h3>
            <p>Each provider weighs the same records differently, and Gmail has been ramping up enforcement of its sender rules since November 2025. If Show original in Gmail lists a FAIL, fix that record first. If everything passes, look at complaints and how much you send at once.</p>
            <h3 id="q-dmarc-none">Is DMARC p=none enough?</h3>
            <p>As a first step, yes. p=none asks for reports but lets fakes through, so move on to quarantine once the reports look clean. In <a href="/assets/data/email-authentication-2026.csv">our data</a> 38.3% of small businesses stop at p=none and 73.1% of those with DMARC name no report address, so nobody reads what it finds.</p>

            <h2 id="method">Our methodology</h2>
            <p>We read public DNS records only, the same records every receiving mail server reads. The domains are the websites of our <Link to="/blogs/small-business-website-statistics">small business panel</Link>: sites found in the public Common Crawl index by trade words in their address, then confirmed as a real small business from the page itself, in 116 trades and 28 countries. To these we added 120,622 other websites from our earlier studies, for 311,427 domains in all. From 17 to 19 December 2026 we asked public resolvers for each domain's MX, SPF and DMARC records, its DKIM key at the names Google and Microsoft use by default, and whether any name exists under _domainkey.</p>
            <p>Of the 190,805 small businesses, 157,691 have a mail server and a usable answer, and every share in this post is out of them unless it says otherwise. The rest have no mail server in DNS, no longer exist (203) or gave no answer we could use. A mail host is read from the end of the MX record's name; when it points to the business's own domain we call it an own web server. The figures come from the script docs/research/tools/email_post_stats.py in our repository, and the totals are in <a href="/assets/data/email-authentication-2026.csv">our CSV</a> under CC BY 4.0.</p>
            <h3 id="dkim-check">How we checked DKIM</h3>
            <p>DKIM keys sit at a name you choose, so a missing key at one name proves nothing. Under <a href="https://www.rfc-editor.org/rfc/rfc8020" target="_blank" rel="noopener noreferrer">RFC 8020</a>, an answer of NXDOMAIN for _domainkey means no name exists below it, so no key can. We tested that on 21,989 domains whose key we had already found: 1,817 of them (8.3%) still answered NXDOMAIN, so some DNS servers get it wrong. For every domain without a working SPF record that answered NXDOMAIN, we then asked for 24 common key names, and 457 of 20,527 had a key after all. We count a domain as having no DKIM only when all 24 names were empty and every query was answered.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We sent ordinary DNS queries through public resolvers at a limited pace and touched no mail server. No message was sent to anyone. We publish counts only, and we keep the list of domains to ourselves because it would point at the businesses whose mail is easiest to forge. No business, site or agency is named, and a host's share describes its customers' records, not its service. Our other studies and their data files are on our <Link to="/research">research page</Link>.</p>

            <h2 id="limitations">Limitations of this data</h2>
            <p>We read records, not inboxes, so this data cannot say how much of any business's mail lands in spam. Keep these limits in mind:</p>
            <ul>
                <li>A business with good records can still land in spam, and one with no records can reach some inboxes, depending on the receiver and the message.</li>
                <li>DKIM keys at names outside the 24 we tried are missed, so the share with no DKIM is a maximum. For Google and Microsoft mail we only checked their default names, so a business with a custom name counts as missing a key there.</li>
                <li>1,502 of the 311,427 domains (0.5%) kept answering with a server failure after two retries, and we left them out of <a href="/assets/data/email-authentication-2026.csv">the totals</a>.</li>
                <li>The panel is the businesses we could find through Common Crawl. Businesses that use a free Gmail or Outlook address have no domain to check and are not in it.</li>
            </ul>
            <p>Each share has a margin of error, small at this size. As 95% confidence intervals with the Wilson score method: no SPF 13.7% (13.5% to 13.8%), no DMARC 48.5% (48.3% to 48.8%), no SPF, DKIM or DMARC 7.1% (7.0% to 7.2%), a DMARC policy of quarantine or reject 12.8% (12.7% to 13.0%), nothing among Google-hosted domains 16.5% (16.0% to 17.0%) and among domains whose mail GoDaddy hosts 53.1% (51.2% to 55.1%). Groups smaller than 100 domains and counts under 30 are left out of <a href="/assets/data/email-authentication-2026.csv">the data file</a>.</p>
        </>
    );
}
`;export{e as default};