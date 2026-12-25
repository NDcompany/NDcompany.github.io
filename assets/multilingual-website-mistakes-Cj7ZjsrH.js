var e=`import { Link } from 'react-router-dom';
import { Callout, Chart, Code } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>About one multilingual website in four gets at least one of its language versions wrong. We read the homepages of 76,158 randomly chosen websites on 28 and 29 November 2026. 5,783 of them used hreflang tags to point Google to at least one version in another language. We opened each of those 13,614 language versions to see whether it answered and pointed back. 4,396 sites (76.0%) got every version right. The other 1,387 had at least one problem version. It was broken, redirected, marked noindex, missing its return link or marked as a copy. The commonest mistake was a translation that names the main page as its canonical. That tells Google the translation is only a duplicate.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>7.6% of the 76,158 homepages we read declared two or more languages with hreflang tags.</li>
                    <li>In our sample, 83.4% of the 13,614 language versions those homepages listed linked back to the homepage at exactly the same address. 7.5% had hreflang tags that did not mention it at all, and 3.9% were broken.</li>
                    <li>In our sample, 866 language versions (6.4%) named another page as their canonical. 588 of them named the homepage or another language version, which tells Google the translation is a copy.</li>
                    <li>In our sample, 40.4% of the sites had no x-default, the fallback for visitors whose language the site does not offer. Google recommends one but does not require it.</li>
                    <li>18 sites used a code that does not exist, such as en-UK. The United Kingdom's code is GB, so Google ignores the region part of en-UK.</li>
                    <li>Google ignores the html lang attribute when it decides a page's language, but screen readers use it. It disagreed with the hreflang code on 3.7% of versions.</li>
                </ul>
            </Callout>

            <p>If your second language is Arabic, read our look at <Link to="/blogs/bilingual-websites-dubai">bilingual English and Arabic websites in Dubai</Link> too. It covers right-to-left layout and fonts, which this study does not.</p>

            <h2 id="how-we-checked">Our methodology</h2>
            <p><a href="https://commoncrawl.org/" target="_blank" rel="noopener noreferrer">Common Crawl</a> is the open archive of the web, and it is where we started. From its December 2025 crawl we took pages that Common Crawl tagged as English. We picked one website in 40 at random and kept each site's homepage, 99,123 in all. On 28 and 29 November 2026 we read them with <Link to="/open-source/shoutingtoad">ShoutingToad</Link>, our own open-source crawler. It obeys robots.txt and makes one ordinary request per page, as a browser does. 76,158 homepages answered with a page. The rest had gone, refused our crawler or failed with an error.</p>
            <p>A homepage counted as multilingual when its hreflang tags named at least two languages. For each of those Common Crawl homepages we then read, on 28 and 29 November 2026, every other address its tags listed, up to 11 per site. That came to 13,614 language versions on 5,783 sites. For each version we measured whether it answered and whether it redirected first. We also checked whether its own hreflang tags pointed back to the homepage. Then we read its canonical tag, any noindex and its html lang attribute. Then we tested our analysis. We fetched ten random versions for each of the four commonest problems again, with a separate script. All ten were confirmed every time. An earlier check of 20 versions without an exact return link confirmed all 20.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read only public pages, one ordinary request each. ShoutingToad ran with its default settings, so it obeyed each site's robots.txt and named itself in its user agent; the 525 homepages whose robots.txt kept it out are left out of the data. Our data numbers the sites in random order and names none.</p>

            <h3 id="limits">Limitations of this data</h3>
            <p>The sample has two limits. First, it began with pages Common Crawl tagged as English. So almost every site in it has English as one of its languages. It also holds no .nl sites, so we ran a separate, mostly Dutch-language sample with the same method, shown under Dutch websites vs the main sample. As a result, the study describes sites that add other languages to English, or English to their own. Second, in November 2026 we checked 5,783 homepage sets only, not the inner pages. That is a real caveat, because inner pages are often added later, and their tags are more likely to be wrong.</p>
            <p>The site shares also carry sampling error. As 95% confidence intervals, worked out with the Wilson score method from the counts in our CSV, the 76.0% of 5,783 sites that got every version right runs from 74.9% to 77.1%, and the 40.4% with no x-default from 39.1% to 41.6%. In the Dutch sample of 762 sites, 77.6% got every version right (74.5% to 80.4%) and 42.3% had no x-default (38.8% to 45.8%). Those ranges overlap the main sample's, so neither gap is clearly larger than sampling error.</p>

            <h2 id="how-many-sites">How many websites have more than one language?</h2>
            <p>A multilingual website is one whose hreflang tags name two or more languages. Our 2026 data shows that 7,407 of the 76,158 homepages (9.7%) had hreflang tags, and 5,819 (7.6%) named two or more languages. Most multilingual sites stop at two. 3,611 of the 5,783 sites we checked further list exactly two languages, and 626 list six or more.</p>
            <Chart
                type="column"
                title="Languages declared on 5,783 multilingual homepages"
                data={[
                    ['2', 3611],
                    ['3', 956],
                    ['4', 384],
                    ['5', 205],
                    ['6 or more', 626],
                ]}
                source="N&D Co. study of 76,158 random homepages, read 28 and 29 November 2026"
                note="Number of websites, counted by the languages named in their hreflang tags. One site whose two codes name the same language is left out."
            />
            <p>English is on almost every site in this sample. After it, the languages most often offered were German (2,044 sites), French (1,832), Spanish (1,474) and Italian (1,072). Dutch was on 483 sites and Arabic on 424.</p>

            <h2 id="what-goes-wrong">What goes wrong with the language versions?</h2>
            <p>Hreflang is the tag that tells Google Search which pages are translations of each other. According to the official documentation from Google Search Central on <a href="https://developers.google.com/search/docs/specialty/international/localized-versions" target="_blank" rel="noopener noreferrer">telling Google about localized versions of your page</a>, each version must list itself and every other version at its full address. The links have to go both ways. The rule stops another website from claiming to be a translation of yours. Google puts it plainly:</p>
            <blockquote cite="https://developers.google.com/search/docs/specialty/international/localized-versions">
                <p>"If two pages don't both point to each other, the tags will be ignored."</p>
                <p><cite>Google Search Central, <a href="https://developers.google.com/search/docs/specialty/international/localized-versions" target="_blank" rel="noopener noreferrer">Tell Google about localized versions of your page</a></cite></p>
            </blockquote>
            <p>Every language version we opened ended in one of five ways:</p>
            <Chart
                type="bar"
                title="What 13,614 language versions answered"
                data={[
                    ['Linked back, same address', 11360],
                    ['Linked back, another spelling', 405],
                    ['Hreflang, no link back', 1021],
                    ['No hreflang at all', 303],
                    ['Broken', 525],
                ]}
                source="N&D Co. study of 5,783 multilingual homepages, read 28 and 29 November 2026"
                note="Number of language versions. Another spelling means http instead of https, with or without www, or a trailing slash. Broken means an error or no page after any redirects."
            />
            <p>Counted by website, these are the problems we found and how many of the 5,783 sites had each one at least once:</p>
            <div className="blog-table" role="region" aria-label="Hreflang problems on 5,783 multilingual websites" tabIndex={0}>
                <table>
                    <caption>Hreflang problems on 5,783 multilingual homepages, 28 and 29 November 2026</caption>
                    <thead>
                        <tr><th scope="col">Problem</th><th scope="col">Sites</th><th scope="col">Share</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">No x-default</th><td>2,334</td><td>40.4%</td></tr>
                        <tr><th scope="row">A version names another page as canonical</th><td>493</td><td>8.5%</td></tr>
                        <tr><th scope="row">A version redirects before it answers</th><td>439</td><td>7.6%</td></tr>
                        <tr><th scope="row">The homepage does not list itself</th><td>397</td><td>6.9%</td></tr>
                        <tr><th scope="row">A version has hreflang but no link back</th><td>268</td><td>4.6%</td></tr>
                        <tr><th scope="row">html lang differs from the hreflang code</th><td>267</td><td>4.6%</td></tr>
                        <tr><th scope="row">A version has no hreflang at all</th><td>202</td><td>3.5%</td></tr>
                        <tr><th scope="row">A version is broken</th><td>170</td><td>2.9%</td></tr>
                        <tr><th scope="row">A return link uses another spelling of the address</th><td>149</td><td>2.6%</td></tr>
                        <tr><th scope="row">A version is marked noindex</th><td>61</td><td>1.1%</td></tr>
                        <tr><th scope="row">A code that does not exist</th><td>18</td><td>0.3%</td></tr>
                    </tbody>
                </table>
            </div>

            <h3 id="no-return-link">Versions that do not point back</h3>
            <p>A return link is the hreflang tag on a translation that points back to the original. In our sample, 1,324 language versions (9.7%) did not link back to the homepage at all. 1,021 had hreflang tags that left it out, and 303 had no hreflang tags. In particular, if you add a language later and tag only the new pages, the old pages are left without return links. The troubleshooting section from Google Search Central lists missing return links first among the common mistakes. It says annotations without them "may be ignored or not interpreted correctly".</p>

            <h3 id="another-spelling">Return links to another spelling of the address</h3>
            <p>Another spelling is the same address written a different way. In our sample, 405 versions (3.0%) did link back, but to a different spelling of the homepage's address. For example, they used http where the site uses https, added or dropped www, or added or dropped a closing slash. Google Search Central asks for the fully qualified address, including https or http. Its documentation does not say it will treat two spellings as the same page. So write each address exactly as the page's own canonical tag writes it.</p>

            <h3 id="canonical">Translations that call themselves a copy</h3>
            <p>A canonical tag is the tag that names the main version of a page. In our sample, 866 language versions (6.4%) named another address as their canonical. 534 of them named the homepage they are a translation of, and 54 named another language version. On those 588 pages the site tells Google Search two things at once. This is a translation, and this is only a copy of the main page.</p>
            <p>According to the Google Search Central page on <a href="https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls" target="_blank" rel="noopener noreferrer">consolidating duplicate URLs</a>, with hreflang you should "specify a canonical page in the same language". Its localized versions page adds that translations are only duplicates "if the main content of the page remains untranslated". So a translated page should name itself as canonical. If yours do not, check your theme or translation plugin. A canonical tag copied from the main language onto every version gives exactly this result, which we found on 588 versions (4.3%).</p>

            <h3 id="redirects-and-errors">Redirects, broken versions and noindex</h3>
            <p>A redirect is an address that sends the visitor on to another one. In our sample, 685 versions (5.0%) redirected before they answered. 262 of those only moved to another spelling of the same address, often from http to https. The other 423 went to a different address. 525 versions (3.9%) never answered with a page. They ended in an error, such as a 404 or a server error, or gave no answer at all. When a tag points at a redirect, the address in your tags is not the page that answers. List the final address instead. A broken version needs fixing or removing from every list that names it.</p>
            <p>A noindex is the tag that keeps a page out of Google Search results, and 102 versions (0.7%) answered but carried one. Listing a page in hreflang and also telling Google not to index it cannot work. A page that is not in the index cannot be shown to anyone.</p>

            <h3 id="netherlands">Dutch websites vs the main sample</h3>
            <p>The Dutch sample is a second run of this study on .nl domains, because the main sample began with English-tagged pages and held none. It used the same December 2025 crawl and the same 1 in 40 rule but any language, so most of its 13,827 homepages are in Dutch. We read them, and every language version they listed, on 30 November 2026. Dutch sites were less often multilingual: 766 homepages (5.5%) named two or more languages, against 7.6% in the main sample. Of the 762 with a version to check, 591 (77.6%) got every version right, against 76.0%.</p>
            <div className="blog-table" role="region" aria-label="Dutch sample compared with the main sample" tabIndex={0}>
                <table>
                    <caption>Main sample vs Dutch (.nl) sample, multilingual homepages read 28 to 30 November 2026</caption>
                    <thead>
                        <tr><th scope="col">Measure</th><th scope="col">Main sample (76,158 homepages)</th><th scope="col">Dutch sample (13,827 homepages)</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Homepages naming two or more languages</th><td>5,819 (7.6%)</td><td>766 (5.5%)</td></tr>
                        <tr><th scope="row">Multilingual sites checked</th><td>5,783</td><td>762</td></tr>
                        <tr><th scope="row">Sites with no x-default</th><td>40.4%</td><td>42.3%</td></tr>
                        <tr><th scope="row">Sites that got every version right</th><td>76.0%</td><td>77.6%</td></tr>
                        <tr><th scope="row">Versions that link back at the same address</th><td>83.4% of 13,614</td><td>85.3% of 1,580</td></tr>
                        <tr><th scope="row">Broken versions</th><td>3.9%</td><td>4.7%</td></tr>
                        <tr><th scope="row">Languages most often named</th><td>English on almost all, German 2,044, French 1,832</td><td>Dutch 733, English 706, German 258, French 126</td></tr>
                    </tbody>
                </table>
            </div>
            <p>In other words, Dutch sites got their language versions right about as often as the sites in the main sample, and missed x-default slightly more often. Dutch and English were the two languages most of the 762 sites named. Our hand check of the Dutch set confirmed 18 of 20 versions we had marked as having no exact return link. We set up our own Dutch pages by the same rules, and <a href="#our-dutch-pages">what we did on our own Dutch pages</a>, further down, covers the tags we used and the one mistake we made.</p>

            <h2 id="codes">Language and country codes</h2>
            <p>An hreflang value is a language code from <a href="https://www.loc.gov/standards/iso639-2/php/code_list.php" target="_blank" rel="noopener noreferrer">ISO 639-1, listed by the Library of Congress</a>. It can add a region code in <a href="https://developers.google.com/search/docs/specialty/international/localized-versions" target="_blank" rel="noopener noreferrer">ISO 3166-1 alpha-2 format, as Google Search Central specifies</a>. So en, en-GB and de-AT are fine. A country on its own is not. The example from Google Search Central is be, the code for Belarusian, not Belgium. Script codes work too, such as zh-Hant for Chinese in traditional characters.</p>
            <p>Only 18 sites used a code that does not exist, so codes are the rarest mistake in our sample. The ones we found were en-UK, en_GB and pt_PT with an underscore, an empty value, and inventions such as china and en-eu-new. en-UK looks right but is not: the United Kingdom's ISO code is GB. Google's page says that using EU, UN or UK in hreflang "doesn't have an effect on Google Search".</p>
            <p>x-default is the other value. It names the page for visitors whose language you do not offer, often a language chooser or your main language. Google Search Central says it is recommended, and it was designed for language selector pages. 2,334 sites (40.4%) had none. That is not an error, since Google calls x-default recommended rather than required. Still, it is the easiest gap on this list to close.</p>

            <h2 id="html-lang">The html lang attribute vs hreflang</h2>
            <p>The lang attribute is a short code on the html tag at the top of a page, such as lang="de". The main difference from hreflang is who reads it. According to the Google Search Central guide to <a href="https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites" target="_blank" rel="noopener noreferrer">multi-regional and multilingual sites</a>, Google Search works out a page's language from its visible text:</p>
            <blockquote cite="https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites">
                <p>"Google uses the visible content of your page to determine its language. We don't use any code-level language information such as lang attributes, or the URL."</p>
                <p><cite>Google Search Central, <a href="https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites" target="_blank" rel="noopener noreferrer">Managing multi-regional and multilingual sites</a></cite></p>
            </blockquote>
            <p>Therefore a wrong lang attribute does not change your rankings. It still matters to people, though. The accessibility standard <a href="https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html" target="_blank" rel="noopener noreferrer">WCAG 2.2, success criterion 3.1.1 Language of Page</a>, asks for it. Screen readers use it to load the right pronunciation rules. A German page marked as English is read aloud with English sounds. 504 versions (3.7%), on 267 sites (4.6%), had an html lang that disagreed with the code the homepage gave them. Our <Link to="/blogs/small-business-website-accessibility-study">accessibility study of small business websites</Link> found pages with no lang attribute at all among the common failures.</p>

            <h2 id="our-dutch-pages">What we did on our own Dutch pages</h2>
            <p>Dutch is the second language on this site. We work in English, and since October 2026 this site also has pages in Dutch for clients in the Netherlands. Four of them are translations of English service pages, among them <Link to="/nl/website-laten-maken">our Dutch website page</Link>, which pairs with <Link to="/services/website-design-development">the English website design page</Link>. Each pair lists the same three tags, on both pages:</p>
            <Code lang="html" title="On both the English and the Dutch page">{\`<link rel="alternate" hreflang="en" href="https://ndcompany.in/services/website-design-development">
<link rel="alternate" hreflang="nl" href="https://ndcompany.in/nl/website-laten-maken">
<link rel="alternate" hreflang="x-default" href="https://ndcompany.in/services/website-design-development">\`}</Code>
            <p>Each page's canonical names itself, so the Dutch page never calls itself a copy of the English one. The x-default is the English page, because that is the language we work in. Our other Dutch pages have no English twin, such as the city pages and a page for building contractors. Those carry no hreflang tags at all, because there is nothing to pair them with. A tag pointing at a page that is not a translation would be wrong.</p>
            <p>We made one mistake that had nothing to do with tags. We published six Dutch city and trade pages on 6 November 2026 from one template. Each shared most of its text with its siblings. Within days Search Console showed two of them as "Crawled, currently not indexed". On 11 November we gave each one its own local section, written from sourced local facts, and its own questions. On 30 November Google's URL Inspection showed all six, and the four translated pages, as "Submitted and indexed". Each had its own address as the canonical Google chose. In Search Console the Dutch pages had no more than 8 impressions a day in early November. From 14 to 27 November they had between 111 and 211 a day. They were new pages, though, so we cannot say how much of that rise the rewrite caused. They have not brought a click yet.</p>
            <p>The Dutch was written for us and then checked by AI reviewers from different model makers, not by a paid native speaker. The pages say plainly that we work in English. Our header and footer stay in English on the Dutch pages too. Google's guide prefers one language for content and navigation on each page, so this is a compromise. We made it because every project is run in English. If you sell in the Netherlands, our <Link to="/locations/netherlands">page for clients in the Netherlands</Link> lists what we do there.</p>

            <h2 id="how-to-check">How to check your own multilingual website</h2>
            <p>A first check is a job you can do without special software. Open each language version of your homepage and one inner page. View the source and look for the hreflang tags in the head. The list below includes every check we ran in this study:</p>
            <ol>
                <li>Every version lists every other version and itself, with full https addresses.</li>
                <li>Every address in the tags opens the page directly, with no redirect, no error and no noindex.</li>
                <li>Each version's canonical tag names its own address, written exactly as the hreflang tags write it.</li>
                <li>The codes are a language, optionally followed by a country: en-GB, not en-UK or en_GB, and never a country alone.</li>
                <li>There is an x-default that points to your main language or your language chooser.</li>
                <li>The html lang attribute matches the language the page is written in.</li>
                <li>In Google Search Console, URL Inspection shows each language version as indexed, with its own address as the canonical Google chose.</li>
            </ol>
            <p>Tags can live in the HTML head, in an HTTP header or in your XML sitemap. Google treats the three ways the same. In practice, pick one, because two sets that disagree are harder to keep right. Our <Link to="/blogs/technical-seo-checklist">technical SEO checklist</Link> covers canonical tags, redirects and sitemaps in more depth. If you would rather have someone check the whole set for you, that is part of our <Link to="/services/seo-services">SEO services</Link>.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="what-is-hreflang">What is hreflang?</h3>
            <p>Hreflang is a tag that tells Google Search which pages are translations of each other and which language and country each one is for. Every version lists itself and all the others, and the links must go both ways, or Google Search ignores them. In our sample, 7,407 of 76,158 homepages (9.7%) used hreflang tags, and 5,819 named two or more languages.</p>
            <h3 id="is-x-default-required">Is x-default required?</h3>
            <p>No. Google Search Central calls x-default recommended, not required, although it does suggest one for unmatched languages. It names the page for visitors whose language you do not offer, such as a language chooser. In our sample of 5,783 multilingual sites, 40.4% had none, so it is the easiest gap to close.</p>
            <h3 id="is-en-uk-wrong">Why is en-UK wrong in hreflang?</h3>
            <p>The United Kingdom's ISO country code is GB, not UK, so the right value is en-GB. Google says UK, EU and UN in hreflang have no effect on Google Search. 18 sites in our sample used a code that does not exist.</p>
            <h3 id="canonical-on-translations">Should a translated page have its own canonical?</h3>
            <p>Yes. A translated page should name itself as canonical. Google Search Central asks for a canonical page in the same language. A translation that names the original is treated as a copy. 588 versions (4.3%) in our sample did exactly that.</p>
            <h3 id="does-google-use-lang">Does Google use the html lang attribute?</h3>
            <p>No. Google Search works out a page's language from its visible text and ignores lang attributes. Despite that, the attribute still matters, because screen readers use it to choose how to pronounce the words. In our sample, 504 versions (3.7%) had a lang attribute that disagreed with their hreflang code.</p>

            <h2 id="the-data">The data</h2>
            <p>The numbers for all 5,783 sites are in <a href="/assets/data/multilingual-sites-2026.csv" download>a CSV file (multilingual-sites-2026.csv)</a>: how many languages each site declares, how many versions we checked, and which of eleven problems we found. The file includes no site names: sites are numbered in random order. It is part of the same study as our posts on <Link to="/blogs/website-security-study">website security</Link> and <Link to="/blogs/contact-form-spam">contact form spam</Link>. We plan to repeat the study with the same method next year.</p>
        </>
    );
}
`;export{e as default};