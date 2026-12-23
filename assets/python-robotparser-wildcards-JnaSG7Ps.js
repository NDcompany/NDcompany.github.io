var e=`import { Link } from 'react-router-dom';
import { Callout, Chart, Code } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>Python's robots.txt parser, <code>urllib.robotparser</code>, reads the <code>*</code> and <code>$</code> wildcards only from Python 3.13.14, 3.14.5 and 3.15.0. Every earlier release, 3.12 and older included, treats them as plain characters, so a rule such as <code>Disallow: /*.pdf$</code> blocks nothing. The same 2026 update also changed which rule wins when two rules match. We ran the old and the new parser over 187,664 real robots.txt files from small business websites, and on 70.5% of them the two gave a different answer for at least one address the file's own rules name (<a href="/assets/data/python-robotparser-2026.csv">our data, as a CSV</a>).</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>CPython added RFC 9309 matching (wildcards, longest match, merged groups) in one change, first released in 3.14.5 on 10 May 2026 and 3.13.14 on 10 June 2026. Python 3.12 and older never get it.</li>
                    <li>38.3% of the 187,664 robots.txt files we tested use <code>*</code> or <code>$</code> in a path, and the old parser misreads almost all of them.</li>
                    <li>On 44.6% of the files, the old parser would let a crawler fetch at least one address that the file blocks.</li>
                    <li>31.7% of the files have WordPress's <code>Allow: /wp-admin/admin-ajax.php</code> line, which the old parser overrules because it takes the first matching rule, not the longest.</li>
                    <li>Both versions cut the user agent at the first slash, so passing a full browser-style user agent string never matches a group written for your crawler by name.</li>
                </ul>
            </Callout>

            <p>This guide is for developers who write crawlers, scrapers or SEO tools in Python. It shows what changed, which versions behave which way, what that did to real files, and how to make your crawler give the same answer whatever Python it runs on. We found the problem when we documented <Link to="/open-source/mailgrab">MailGrab</Link>, our open-source Python crawler, which relies on this module. If you build crawlers for clients, our <Link to="/services/software-development">software development</Link> team writes them the same way.</p>

            <h2 id="which-versions">Which Python versions support robots.txt wildcards</h2>
            <p>According to <a href="https://github.com/python/cpython/pull/138908" target="_blank" rel="noopener noreferrer">CPython pull request 138908</a>, the change was merged on 4 May 2026 and backported to the two maintained branches. The changelogs list it under <a href="https://docs.python.org/3.14/whatsnew/changelog.html#python-3-14-5-final" target="_blank" rel="noopener noreferrer">Python 3.14.5 final</a> and <a href="https://docs.python.org/3.13/whatsnew/changelog.html#python-3-13-14-final" target="_blank" rel="noopener noreferrer">Python 3.13.14 final</a>, and it was in 3.15 from the first release. The <a href="https://docs.python.org/3/library/urllib.robotparser.html" target="_blank" rel="noopener noreferrer">module's documentation</a> carries no "changed in version" note for it, which is why most answers online still say the parser has no wildcard support. The changelog entry itself is one line:</p>
            <blockquote cite="https://docs.python.org/3.13/whatsnew/changelog.html#python-3-13-14-final">
                <p>"Support RFC 9309 in urllib.robotparser."</p>
                <p><cite>Python Software Foundation</cite>, <a href="https://docs.python.org/3.13/whatsnew/changelog.html#python-3-13-14-final" target="_blank" rel="noopener noreferrer">Python 3.13.14 changelog</a>.</p>
            </blockquote>
            <div className="blog-table" role="region" aria-label="Python versions and robots.txt matching" tabIndex={0}>
                <table>
                    <caption>How urllib.robotparser matches rules, by Python release (from the CPython changelogs and source)</caption>
                    <thead>
                        <tr><th scope="col">Python release</th><th scope="col">* and $ in paths</th><th scope="col">Which rule wins</th><th scope="col">Repeated groups for one agent</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">3.12 and older</th><td>Plain characters</td><td>The first matching rule</td><td>Only the first group is read</td></tr>
                        <tr><th scope="row">3.13.0 to 3.13.13</th><td>Plain characters</td><td>The first matching rule</td><td>Only the first group is read</td></tr>
                        <tr><th scope="row">3.13.14 and later</th><td>Wildcard and end anchor</td><td>The longest match, Allow on a tie</td><td>Merged</td></tr>
                        <tr><th scope="row">3.14.0 to 3.14.4</th><td>Plain characters</td><td>The first matching rule</td><td>Only the first group is read</td></tr>
                        <tr><th scope="row">3.14.5 and later, 3.15</th><td>Wildcard and end anchor</td><td>The longest match, Allow on a tie</td><td>Merged</td></tr>
                    </tbody>
                </table>
            </div>
            <p>To see which side of the line your crawler is on, run <code>python3 -c "import sys; print(sys.version)"</code> on the machine it runs on, not on your laptop. Linux distributions and Docker images often pin an older patch release: Debian 13 ships Python 3.13.5, which still has the old parser.</p>

            <h2 id="old-parser">What the old parser did with a wildcard rule</h2>
            <p>The old code said in its own header that it followed the 1996 robots.txt draft at robotstxt.org. That draft had no wildcards. The standard that has them is RFC 9309, published in September 2022. According to <a href="https://www.rfc-editor.org/rfc/rfc9309#section-2.2.3" target="_blank" rel="noopener noreferrer">RFC 9309, section 2.2.3</a>, <code>*</code> stands for any run of characters and a <code>$</code> at the end means the address must end there. The old parser compared each rule to the start of the path, character for character, so <code>/*.pdf$</code> could only match an address that literally began with an asterisk.</p>
            <Code title="Same code, two answers">{\`from urllib.robotparser import RobotFileParser

rp = RobotFileParser()
rp.parse("User-agent: *\\\\nDisallow: /*.pdf$".splitlines())
print(rp.can_fetch("ExampleBot", "https://example.com/files/price-list.pdf"))

# Python 3.13.13 and older:   True  (the PDF is fetched)
# Python 3.13.14, 3.14.5, 3.15: False (the rule blocks it)\`}</Code>
            <p>A trailing asterisk was a quieter trap. In RFC 9309 <code>Disallow: /private*</code> means the same as <code>Disallow: /private</code>. The old parser read it as a path ending in an asterisk, so <code>/private/</code> stayed open. 28.1% of the files in our test end at least one path with <code>*</code> (<a href="/assets/data/python-robotparser-2026.csv">CSV</a>).</p>

            <h2 id="longest-match">Longest match: why WordPress sites got different answers</h2>
            <p>The second change matters even for files with no wildcards. According to <a href="https://www.rfc-editor.org/rfc/rfc9309#section-2.2.2" target="_blank" rel="noopener noreferrer">RFC 9309, section 2.2.2</a>, the most specific match wins, and an Allow wins a tie with an equal Disallow:</p>
            <blockquote cite="https://www.rfc-editor.org/rfc/rfc9309#section-2.2.2">
                <p>"The most specific match found MUST be used. The most specific match is the match that has the most octets."</p>
                <p><cite>IETF, RFC 9309</cite>, <a href="https://www.rfc-editor.org/rfc/rfc9309#section-2.2.2" target="_blank" rel="noopener noreferrer">Robots Exclusion Protocol, section 2.2.2</a>.</p>
            </blockquote>
            <p>The old parser stopped at the first rule in the file that matched.</p>
            <p>WordPress shows the difference best. Its default robots.txt, written by the <a href="https://developer.wordpress.org/reference/functions/do_robots/" target="_blank" rel="noopener noreferrer"><code>do_robots()</code> function</a>, puts <code>Disallow: /wp-admin/</code> first and <code>Allow: /wp-admin/admin-ajax.php</code> after it. Under the standard the longer Allow wins and the AJAX endpoint is open. Under the old parser the Disallow comes first, so it wins.</p>
            <Code title="WordPress's default rules, and what each parser answers for /wp-admin/admin-ajax.php">{\`User-agent: *
Disallow: /wp-admin/
Allow: /wp-admin/admin-ajax.php

# old parser (first match):    blocked
# new parser (longest match):  allowed, as RFC 9309 and Google read it\`}</Code>
            <p>Rule order also caused the opposite mistake. Files that start with <code>Allow: /</code> or an empty <code>Disallow:</code> and list their real blocks below it were read by the old parser as "everything open", because the first line already matched. A file with <code>Allow: /</code> then <code>Disallow: /api/</code> kept <code>/api/</code> open to an old Python crawler and closed to everyone else.</p>
            <p>The third change is groups. When a file has two <code>User-agent: *</code> groups, which happens when a plugin or a CDN adds its own block, the standard merges them. The old parser read only the first. 7.4% of the files in our test have more than one <code>*</code> group (<a href="/assets/data/python-robotparser-2026.csv">CSV</a>).</p>

            <h2 id="real-files">Old vs new parser on 187,664 real robots.txt files</h2>
            <p>We took the robots.txt files our <Link to="/blogs/check-ai-crawlers-robots-txt">AI crawler tracker</Link> fetched from 311,427 small business websites on 17 and 18 December 2026, the same kind of files we studied for <Link to="/blogs/ai-crawler-blocking-study">our AI crawler blocking study</Link>. 187,664 of them returned a file with at least one Allow or Disallow rule. For each file we built test addresses from its own rules, then asked the old parser and the new one whether a crawler may fetch each address. The methodology section below has the details, and <a href="/assets/data/python-robotparser-2026.csv">the counts are in our CSV</a>.</p>
            <Chart
                type="bar"
                unit="%"
                title="Share of 187,664 robots.txt files, December 2026 (answers compare the old parser with the new)"
                data={[
                    ['Answers differ', 70.5],
                    ['Opens blocked addresses', 44.6],
                    ['Uses * or $', 38.3],
                    ['Blocks open addresses', 37.8],
                    ['Allows admin-ajax', 31.7],
                    ['Repeated * groups', 7.4],
                ]}
                source="N&D Co. study of robots.txt files from small business websites, fetched 17 and 18 December 2026"
                sourceUrl="/assets/data/python-robotparser-2026.csv"
            />
            <p>The two parsers disagreed on 132,388 files, 70.5% of them, for a crawler with no group of its own. For Googlebot, which many files name, the share was 69.4%. Both kinds of mistake were common: on 44.6% of the files the old parser would open something the file closes, and on 37.8% it would close something the file opens. Many files have both (<a href="/assets/data/python-robotparser-2026.csv">CSV</a>).</p>
            <p>Each disagreement has a cause, and we sorted the files by the first cause that applies. Files with a wildcard disagreed almost every time. So did files with WordPress's admin-ajax line. Repeated <code>*</code> groups changed the answer in about a third of the files that had them, and the remaining rule-order cases in about a fifth.</p>
            <Chart
                type="bar"
                unit="%"
                title="Files where the old and new parser disagree, by first cause (71,955, 48,642, 4,886 and 62,181 files)"
                data={[
                    ['Wildcards', 98.3],
                    ['WordPress admin-ajax line', 98.8],
                    ['Repeated * groups', 30.0],
                    ['Other rule order', 19.5],
                ]}
                source="N&D Co. study of robots.txt files from small business websites, fetched 17 and 18 December 2026"
                sourceUrl="/assets/data/python-robotparser-2026.csv"
            />
            <p>So the Python version is part of your crawler's behaviour. The same script, run against the same site, fetches different pages on 3.13.13 and on 3.13.14. If your tool reports which pages a site blocks, as an <Link to="/blogs/crawl-website-seo-audit">SEO crawl</Link> does, its report can change with a patch upgrade.</p>

            <h2 id="user-agent-trap">The user-agent trap both versions share</h2>
            <p>One thing did not change. <code>can_fetch()</code> takes the user agent, cuts it at the first <code>/</code> and lower-cases what is left. A full browser-style string such as <code>Mozilla/5.0 (compatible; ExampleBot/1.0)</code> becomes <code>mozilla</code>, which no group names, so the crawler always falls back to the <code>*</code> group. A site owner who wrote a group for your bot by name is ignored.</p>
            <Code title="Pass the product token, not the header">{\`rp.parse("User-agent: examplebot\\\\nDisallow: /".splitlines())

rp.can_fetch("Mozilla/5.0 (compatible; ExampleBot/1.0)", url)  # True: the group is missed
rp.can_fetch("ExampleBot", url)                                  # False: the group applies\`}</Code>
            <p>Send the full string in your HTTP header if you like, but give <code>can_fetch()</code> only the product token. RFC 9309 asks crawlers to match on that token, as <a href="https://www.rfc-editor.org/rfc/rfc9309#section-2.2.1" target="_blank" rel="noopener noreferrer">section 2.2.1</a> describes.</p>

            <h2 id="google-difference">Where new Python and Google still differ</h2>
            <p>The new parser follows RFC 9309 closely. We checked it against a set of known answers from the standard, all correct. One edge case differs from Google: a <code>$</code> that is not the last character of a path. Google's open-source parser, in the <code>Matches</code> function of <a href="https://github.com/google/robotstxt" target="_blank" rel="noopener noreferrer">google/robotstxt</a>, treats it as an ordinary character. The new Python parser raises an error inside and drops the whole rule, so the path it meant to block stays open. Only 10 of the 187,664 files have such a rule, so it is rare, but if you see one, write the <code>$</code> as <code>%24</code>.</p>

            <h2 id="how-to-check">How to check your crawler</h2>
            <ol>
                <li>Print <code>sys.version</code> where the crawler runs. 3.13.14 or later, or 3.14.5 or later, means RFC 9309 matching.</li>
                <li>Run the PDF example above on that machine. <code>False</code> means wildcards work.</li>
                <li>Check what you pass to <code>can_fetch()</code>. It should be your bot's name, with no slash and no version.</li>
                <li>If you must run on 3.12 or older, either copy the new <code>robotparser.py</code> from the CPython 3.13 branch into your project (it uses only public standard library calls; we ran our known-answer test with it on Python 3.9, 3.10 and 3.12, and the licence is the PSF licence) or use a maintained third-party parser that states RFC 9309 support. Test either with the cases in this post.</li>
                <li>Log the rule that blocked each skipped address. When a site owner asks why you fetched or skipped a page, you can answer.</li>
            </ol>
            <p>For a list of other robots.txt and crawl checks worth running on your own site, see our <Link to="/blogs/technical-seo-checklist">technical SEO checklist</Link>, or ask us for a <Link to="/services/seo-services">technical SEO review</Link>.</p>

            <h2 id="mailgrab">What MailGrab does</h2>
            <p>MailGrab, our open-source crawler that lists the email addresses a website publishes, follows robots.txt by default through <code>urllib.robotparser</code>. That means its wildcard handling depends on the Python you install it on, and the table above applies to it as to any other script. It also sends a full user agent string, so a group named for MailGrab is read only if you set the user agent to the bare name with its <code>--user-agent</code> option. Our desktop crawler, <Link to="/open-source/shoutingtoad">ShoutingToad</Link>, is written in Rust and does its own RFC 9309 matching, so it does not depend on a Python version.</p>

            <h2 id="faq">Questions people ask</h2>
            <h3 id="faq-wildcards">Does Python's robotparser support wildcards?</h3>
            <p>Yes, from Python 3.13.14, 3.14.5 and 3.15.0. Earlier releases, including all of 3.12 and older, treat <code>*</code> and <code>$</code> as plain characters.</p>
            <h3 id="faq-crawl-delay">Did the update change Crawl-delay?</h3>
            <p>No. <code>crawl_delay()</code> still reads whole seconds only, on old and new versions. A delay such as <code>0.5</code> is ignored and the method returns <code>None</code>, so set your own minimum delay.</p>
            <h3 id="faq-which-wins">If two rules match, which one does Python use?</h3>
            <p>On the new versions, the longer rule, and Allow when the two are the same length, as RFC 9309 says. On the old versions, whichever comes first in the file.</p>
            <h3 id="faq-google">Does Google read robots.txt the same way as the new parser?</h3>
            <p>Almost. Both follow RFC 9309. The one difference we found is a <code>$</code> in the middle of a path, which Google treats as a literal character and the new Python parser drops.</p>

            <h2 id="methodology">Our methodology</h2>
            <p>The files come from the December 2026 run of our AI crawler tracker, which requested /robots.txt once from each of 311,427 small business websites our other studies had confirmed, with our own user agent and no attempt to get past bot checks. 251,157 answered 200 with a body, and 187,664 of those had at least one Allow or Disallow rule with a path; those are the files we report on.</p>
            <p>The old parser is the standard library of Python 3.13.5. The new one is CPython's own <code>Lib/urllib/robotparser.py</code> from the 3.13 branch at commit 05f0b61e6d67, which contains the RFC 9309 change, run on the same Python. For each file we turned every rule path into a test address (each <code>*</code> replaced by a letter, a final <code>$</code> removed), added the same address with one more letter to test the end anchor, added the homepage, and asked both parsers about each address for two agents: ExampleBot, which no file names, and Googlebot. A file counts as disagreeing if any answer differs. Before the run, both parsers were checked against eight known answers taken from RFC 9309's rules. The scripts are in our research folder and the totals are in <a href="/assets/data/python-robotparser-2026.csv">the CSV</a>, with 95% confidence intervals.</p>

            <h3 id="ethics">Ethics</h3>
            <p>We read only robots.txt, a file sites publish for crawlers to read, at most one request per site, at a pace of 25 requests a second across all sites and one second between requests to the same host. Our user agent names us. We report totals only and name no site.</p>

            <h2 id="limitations">Limitations of this test</h2>
            <p>The test addresses are built from each file's own rules, not taken from a crawl of the site, so the shares tell you how often the two parsers can disagree on a file, not how many real pages a crawler would fetch differently. Each file was fetched once. The sites are small business websites, so large sites, which often have longer files, may differ. The cause of each disagreement is assigned by the first rule type a file contains, so a file with both a wildcard and the WordPress line counts under wildcards.</p>
        </>
    );
}
`;export{e as default};