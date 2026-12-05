var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>Most WordPress sites run a current version, but a large minority do not. We read 29,005 WordPress homepages in a random sample on 28 and 29 November 2026, and 23,028 of them showed their version. 66% of those ran the current 7.1 branch, and 20% were missing the latest security release of their own branch. The bigger change comes on 1 January 2027. PHP 8.2 then loses security support, and 57% of the WordPress sites in our sample that show their PHP version will be running a PHP release that no longer gets security fixes.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>Of 23,028 WordPress homepages that showed a version in November 2026, 15,166 (66%) ran the 7.1 branch and 7,855 (34%) an older branch. The other 7 showed a number above 7.1.</li>
                    <li>4,510 sites in our sample (20%) were missing the latest security release of their own branch. 1,778 (8%) still ran a version older than 6.0.</li>
                    <li>9,684 WordPress homepages showed their PHP version. 39% of them already ran PHP 8.1 or older, which gets no security fixes. With PHP 8.2 ending on 31 December 2026, that share in our sample rises to 57% in 2027.</li>
                    <li>Elementor appeared on 27% of WordPress homepages in our sample, and 52% showed no page builder at all.</li>
                    <li>Sites on an older WordPress branch were twice as likely to run unsupported PHP: 58% against 27% on 7.1, in our 2026 sample.</li>
                </ul>
            </Callout>

            <p>This post is the WordPress detail behind two of our studies. Our <Link to="/blogs/website-security-study">study of what 76,158 homepages show about website security</Link> covers headers and HTTPS on every kind of site, and our <Link to="/blogs/dutch-website-security">study of 13,827 Dutch homepages</Link> does the same for the Netherlands. Here we look only at the WordPress sites in those samples.</p>

            <h2 id="our-methodology">Our methodology</h2>
            <p>Common Crawl is an open archive of the web. We took its December 2025 index and kept one registered domain in 40, chosen by a hash, which gives a random sample of English-language sites. Our own crawler then read each homepage live on 28 and 29 November 2026. 76,158 homepages answered with a page, and 29,005 of them (38%) ran WordPress, judged by the generator tag or the files a WordPress page loads. We measured only what any visitor's browser receives. We did not log in, probe or test any site.</p>
            <p>A WordPress site's version shows in a generator tag or in the version number on its core files, and 23,028 of the 29,005 sites (79%) showed one. We compared each version with the releases WordPress.org listed on 30 November 2026. PHP shows only when the server sends an X-Powered-By header with it, which 9,684 WordPress homepages did. We also ran the same steps on a separate sample of 13,827 Dutch .nl homepages, which held 7,342 WordPress sites.</p>
            <h3 id="hand-checks">How we checked our own counts</h3>
            <p>We re-read 20 random homepages live for each new figure on 30 November 2026. 19 of the 19 that answered still missed their branch's security release, and 19 of 19 still showing a version ran 7.1. Elementor and WooCommerce matched on 20 of 20 each. Old PHP matched on 19 of 20, because one server now hides its PHP version. You can <a href="/assets/data/wordpress-versions-2026.csv">download the totals behind this post</a> as a CSV file, with no site named.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read only public homepages, one request each, and saw only what any visitor's browser receives. ShoutingToad ran with its default settings, so it obeyed each site's robots.txt and named itself in its user agent. We did not log in, probe or test any site, and no site is named in our data or in this post.</p>

            <h2 id="limitations">Limitations of this data</h2>
            <p>Although the sample is random, these figures show only what sites reveal. 21% of WordPress sites in our sample hide their version, and two thirds hide their PHP version, so we cannot tell whether those sites are current. A site can also patch a plugin or move hosts the day after we read it. Plugins appear only when they load a file on the homepage. As a result, a plugin used only on a contact page or in the admin area does not count. Finally, the sample is mostly English-language sites, which is why we checked the Netherlands separately.</p>
            <p>Each share comes from our sample, so here are its 95% confidence intervals, worked out from the counts in our CSV with the Wilson score method. The 7.1 branch ran on 65.9% of sites showing a version (65.2% to 66.5%), and 19.6% missed their branch's latest security release (19.1% to 20.1%). Of the sites showing PHP, 39.4% ran 8.1 or older (38.4% to 40.3%), and 56.8% will run an unsupported release in 2027 (55.8% to 57.8%). Unsupported PHP ran on 57.9% of sites on an older branch (56.2% to 59.5%) against 27.1% of sites on 7.1 (25.9% to 28.4%). With samples this large, every interval is within about one point of its share.</p>

            <h2 id="which-versions">Which WordPress versions do sites run?</h2>
            <p>A branch is the first two numbers of a WordPress version, such as 7.1. The 7.1 branch is the current one, and it ran on 15,166 of the 23,028 sites in our sample that showed a version, or 66%. According to the <a href="https://api.wordpress.org/core/version-check/1.7/" target="_blank" rel="noopener noreferrer">WordPress.org release feed</a>, its newest release on 30 November 2026 was 7.1.5, and 14,230 sites (62%) had it. The rest spread thinly over a long tail. For example, 1,220 sites ran 6.8, 1,191 ran 6.9 and 1,017 ran 7.0. In contrast, 1,778 sites (8% in our sample) still ran a version older than 6.0, the oldest being 3.x releases.</p>
            <Chart
                type="bar"
                title="WordPress branch on 23,028 homepages that showed a version, November 2026"
                data={[
                    ['7.1', 15166],
                    ['7.0', 1017],
                    ['6.9', 1191],
                    ['6.8', 1220],
                    ['6.0 to 6.7', 2649],
                    ['5.x', 1251],
                    ['4.x or older', 527],
                ]}
                source="N&D Co. study of 76,158 random homepages, read 28 and 29 November 2026"
                note="Number of homepages. 7 sites showed a number above 7.1, a test build or a misreported version, and are left out of the chart."
            />

            <h2 id="security-releases">How many WordPress sites miss a security release?</h2>
            <p>A security release is a small update, such as 7.1.5, that fixes known flaws. An older branch is not always unsafe. According to the <a href="https://wordpress.org/about/security/" target="_blank" rel="noopener noreferrer">WordPress.org security page</a>, only the latest version is officially supported, and the Security Team backports fixes to older branches as a courtesy through automatic updates. Of the 7,855 sites on an older branch in our sample, 4,295 (55%) had their branch's newest release. The other 3,560 had neither the current branch nor its latest patch.</p>
            <blockquote cite="https://developer.wordpress.org/advanced-administration/security/hardening/">
                <p>"Older versions of WordPress are not maintained with security updates."</p>
                <p><cite>WordPress Advanced Administration Handbook</cite>, <a href="https://developer.wordpress.org/advanced-administration/security/hardening/" target="_blank" rel="noopener noreferrer">Hardening WordPress</a>.</p>
            </blockquote>
            <p>Counting every branch, 4,510 of the 23,028 sites (20% in our 2026 sample) were missing the latest security release of their own branch. That is roughly one WordPress site in five. Backports also stop at some point: WordPress.org listed patches back to 6.1 on 30 November 2026, so the 1,778 sites below 6.0 have no patched release to move to within their branch. Therefore, the only fix for them is a full update, and a jump that large can break an old theme or plugin.</p>

            <h2 id="php-versions">Which PHP versions run behind WordPress?</h2>
            <p>PHP is the language WordPress runs on, and each PHP release gets security fixes for a fixed time. According to the <a href="https://www.php.net/supported-versions.php" target="_blank" rel="noopener noreferrer">php.net supported versions table</a>, PHP 8.2 receives security fixes until 31 December 2026, PHP 8.3 until 31 December 2027 and PHP 8.4 until 31 December 2028. Anything older than 8.2 already gets none.</p>
            <blockquote cite="https://www.php.net/supported-versions.php">
                <p>"Once the four years of support are completed, the branch reaches its end of life and is no longer supported."</p>
                <p><cite>PHP project</cite>, <a href="https://www.php.net/supported-versions.php" target="_blank" rel="noopener noreferrer">Supported Versions</a>.</p>
            </blockquote>
            <p>Of the 9,684 WordPress homepages that showed their PHP version, 3,811 (39% in our sample) ran PHP 8.1 or older in November 2026. 2,414 (25%) were still on PHP 7 or older. Another 1,688 sites ran PHP 8.2, which loses support at the end of 2026. As a result, 5,499 of these sites (57%) will run unsupported PHP on 1 January 2027 unless their host or developer upgrades them first.</p>
            <Chart
                type="bar"
                title="PHP version behind 9,684 WordPress homepages that showed it, November 2026"
                data={[
                    ['8.4 or newer', 1933],
                    ['8.3', 2252],
                    ['8.2', 1688],
                    ['8.0 or 8.1', 1397],
                    ['7.x', 2207],
                    ['5.x or older', 207],
                ]}
                source="N&D Co. study of 76,158 random homepages, read 28 and 29 November 2026"
                sourceUrl="https://www.php.net/supported-versions.php"
                note="Number of homepages. Only sites that send their PHP version in a header are counted."
            />
            <p>Old WordPress and old PHP travel together, despite being updated by different tools. Among sites on the 7.1 branch that showed PHP, 1,308 of 4,827 (27% in our sample) ran unsupported PHP. Among sites on an older branch, the share was 2,042 of 3,528, or 58%. In practice, a site that misses WordPress updates is about twice as likely to miss the PHP updates under it too.</p>

            <h2 id="jquery">How many WordPress sites load an old jQuery?</h2>
            <p>jQuery is a JavaScript library that WordPress has bundled for years. 22,574 WordPress homepages in our sample (78%) showed which jQuery they loaded, and 1,677 of them (7% in 2026) loaded a version older than 3.5.0. The jQuery project fixed two cross-site scripting flaws in <a href="https://blog.jquery.com/2020/04/10/jquery-3-5-0-released/" target="_blank" rel="noopener noreferrer">jQuery 3.5.0, released on 10 April 2020</a>. Across all 76,158 homepages, including non-WordPress sites, the share was 19%, so WordPress sites do better here. WordPress bundles jQuery with its core files, so updating WordPress updates jQuery as well.</p>

            <h2 id="page-builders">Page builders vs the block editor</h2>
            <p>A page builder is a plugin or theme that replaces the WordPress block editor with its own drag-and-drop design tool. Elementor appeared on 7,757 WordPress homepages, or 27% in our sample. Next came WPBakery on 9%, Divi on 8%, Beaver Builder on 2% and Avada on 1%. In contrast, 15,134 sites (52%) showed no page builder, which usually means the block editor or a classic theme. The most common themes were Hello Elementor (2,413 sites), Divi (2,091) and Astra (1,687). To see how your own theme and builder affect page speed, our <Link to="/blogs/core-web-vitals-explained">guide to Core Web Vitals</Link> shows how to measure it.</p>
            <Chart
                type="bar"
                unit="%"
                title="Page builder seen on 29,005 WordPress homepages, November 2026"
                data={[
                    ['Elementor', 26.7],
                    ['WPBakery', 8.8],
                    ['Divi', 7.6],
                    ['Beaver Builder', 2.0],
                    ['Avada', 1.4],
                    ['None seen', 52.2],
                ]}
                source="N&D Co. study of 76,158 random homepages, read 28 and 29 November 2026"
                note="Share of WordPress homepages. A site can use more than one builder."
            />
            <p>Plugins add more code to keep current. 24,581 WordPress homepages (85% in our sample) loaded at least one plugin file, and the median site loaded four. The most common were Elementor, Contact Form 7 (7,451 sites, 26%), Elementor Pro, WooCommerce (14%), Slider Revolution (11%) and WPBakery. WooCommerce is the plugin that adds a shop to WordPress, and Contact Form 7 is a form plugin. Each one is a separate piece of code with its own release cycle, so a site with ten plugins has ten more things to keep current.</p>

            <h2 id="by-country">WordPress versions by country domain</h2>
            <p>The picture is similar everywhere, with a few gaps. The table compares the larger country domains in our sample with the .com sites. Swiss sites were the most likely to run 7.1 and Italian sites the least. In addition, PHP support varied more than WordPress versions: Danish and Dutch sites showing PHP were the least likely to run an unsupported release, and French and Italian sites the most likely.</p>
            <div className="blog-table" role="region" aria-label="WordPress versions and PHP by country domain" tabIndex={0}>
                <table>
                    <caption>WordPress homepages by domain, our sample of November 2026. Netherlands from our separate .nl sample.</caption>
                    <thead>
                        <tr><th scope="col">Domain</th><th scope="col">WordPress sites</th><th scope="col">On 7.1</th><th scope="col">Missing a security release</th><th scope="col">PHP 8.1 or older</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">.com</th><td>15,580</td><td>66.5%</td><td>18.6%</td><td>40.1%</td></tr>
                        <tr><th scope="row">Netherlands (.nl)</th><td>7,342</td><td>70.1%</td><td>18.9%</td><td>26.6%</td></tr>
                        <tr><th scope="row">Australia (.au)</th><td>1,550</td><td>67.6%</td><td>19.3%</td><td>33.1%</td></tr>
                        <tr><th scope="row">UK (.uk)</th><td>1,485</td><td>64.7%</td><td>18.9%</td><td>33.8%</td></tr>
                        <tr><th scope="row">Germany (.de)</th><td>1,049</td><td>63.6%</td><td>20.4%</td><td>27.8%</td></tr>
                        <tr><th scope="row">Switzerland (.ch)</th><td>832</td><td>70.7%</td><td>14.4%</td><td>31.6%</td></tr>
                        <tr><th scope="row">Denmark (.dk)</th><td>581</td><td>67.0%</td><td>25.2%</td><td>20.6%</td></tr>
                        <tr><th scope="row">Italy (.it)</th><td>526</td><td>57.6%</td><td>24.6%</td><td>45.2%</td></tr>
                        <tr><th scope="row">France (.fr)</th><td>291</td><td>62.1%</td><td>17.0%</td><td>48.6%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Percentages for versions are of sites showing a version, and PHP percentages are of sites showing PHP. Smaller domains carry wider margins of error. For example, the French figure rests on 142 sites that showed PHP in our sample.</p>

            <h2 id="check-your-site">How to check your own WordPress site</h2>
            <p>As a best practice, check your site once a month. You need only an administrator login.</p>
            <ol>
                <li>Open Dashboard, then Updates. WordPress shows your version and whether a newer one exists.</li>
                <li>Open Tools, then Site Health, then Info. The Server section shows your PHP version. If it starts with 8.2 or lower, ask your host to move you to 8.3 or newer before 2027.</li>
                <li>Open Plugins and remove anything you no longer use. Update the rest, one at a time, after a backup.</li>
                <li>Turn on automatic updates for minor WordPress releases if your host has not already, so security patches arrive without waiting for you.</li>
            </ol>
            <p>If this list is more than you want to do each month, a maintenance plan covers it. Our study of <Link to="/blogs/website-maintenance-cost">what 316 US website maintenance plans charge</Link> shows the going rates and what the plans include. We also build and update WordPress sites as part of our <Link to="/services/website-design-development">website design and development service</Link>. If you would rather hire help, <Link to="/blogs/hire-wordpress-developer-india">what 30 Indian agency websites show about WordPress developers</Link> is a starting point, and agencies can read <Link to="/blogs/white-label-wordpress-development">what 16 white label WordPress providers charge</Link>.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="faq-latest">What is the latest version of WordPress?</h3>
            <p>The latest WordPress release was 7.1.5 on 30 November 2026, according to the WordPress.org release feed. In our sample of 23,028 sites showing a version, 62% ran exactly that release and 66% ran some 7.1 release.</p>
            <h3 id="faq-outdated">How many WordPress sites are outdated?</h3>
            <p>In our random sample from November 2026, 34% of WordPress sites showing a version ran an older branch than 7.1, and 20% were missing their own branch's latest security release. Sites hiding their version are not counted, so the true share may differ.</p>
            <h3 id="faq-php">Is PHP 8.2 still supported in 2027?</h3>
            <p>No. According to php.net, PHP 8.2 gets security fixes until 31 December 2026 only. In our 2026 sample, 1,688 WordPress homepages showing PHP ran 8.2, and together with older releases that makes 57% that will run unsupported PHP in 2027.</p>
            <h3 id="faq-elementor">How many WordPress sites use Elementor?</h3>
            <p>Elementor appeared on 27% of the 29,005 WordPress homepages in our November 2026 sample, more than any other page builder. 52% showed no page builder, which usually means the block editor or a classic theme.</p>
            <h3 id="faq-update">Is it safe to update WordPress?</h3>
            <p>Updating is safer than staying behind, but take a backup first. An update can break an old theme or plugin, so if your site is far behind, such as below 6.0, test the update on a copy of the site before the live one.</p>
        </>
    );
}
`;export{e as default};