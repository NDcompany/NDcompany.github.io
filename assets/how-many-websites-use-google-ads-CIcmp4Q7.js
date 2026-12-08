var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>Far fewer websites carry Google Ads tracking than spending surveys suggest. In November 2026 we read the code of 9,948 random homepages. Only 318 of them (3.2%) carried a Google Ads tag in their own HTML, the code that reports a sale or an enquiry back to Google Ads. Google Tag Manager, which can load an Ads tag out of sight, was on 1,109 of them (11.2%) when we read them again. Even counting every one of those, at most 13.0% of the homepages in our sample showed any sign of Google Ads.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>In our 2026 sample of 9,948 random homepages, 3.2% carried a Google Ads tag in their own code.</li>
                    <li>Google Tag Manager was on 11.2% of the homepages in our sample, so the true share with Ads tracking sits between 3.2% and 13.0%.</li>
                    <li>WordPress sites carried a visible Ads tag most often, at 4.1% in our sample. Hosted builders such as Wix and GoDaddy showed almost none in the page code, because they add marketing tags through their own settings.</li>
                    <li>Australian and UK domains led our 2026 sample, at 5.4% and 4.2%, against 1.1% for German .de sites.</li>
                    <li>Spending data tells a different story: Ramp reports Google Ads spend at 57% of its small and mid-sized business customers. Ads can run without a tag, so page code understates advertising.</li>
                </ul>
            </Callout>

            <h2 id="how-many">How many websites use Google Ads?</h2>
            <p>A Google Ads tag is a small piece of code that tells Google Ads when a visitor from an ad does something useful, such as buying or filling in a form. Advertisers who want to know which ads work install it, usually on every page. According to Google's own Ads help page on <a href="https://support.google.com/google-ads/answer/7548399?hl=en" target="_blank" rel="noopener noreferrer">using the Google tag for conversion tracking</a>:</p>
            <blockquote cite="https://support.google.com/google-ads/answer/7548399?hl=en">
                <p>The Google tag should be installed on every page of your website.</p>
                <cite>Google Ads Help, use the Google tag for Google Ads conversion tracking</cite>
            </blockquote>
            <p>That makes the homepage a fair place to look. In our 2026 sample of 9,948 homepages, 318 (3.2%) carried an Ads tag we could see in the page's own code: an AW- conversion ID, Google's conversion script or the older conversion tag. In all, 2,154 homepages (21.7% of the sample) loaded the Google tag, and when we read them again, 1,880 of 9,921 (18.9%) loaded it with no Ads ID, usually for Google Analytics. The Google tag is the same script for both, so a site can add Ads tracking later without new code.</p>

            <h2 id="tag-manager">Visible Ads tag vs Google Tag Manager</h2>
            <p>Google Tag Manager is the main reason a page can run Ads tracking without showing it. According to the <a href="https://support.google.com/tagmanager/answer/6102821?hl=en" target="_blank" rel="noopener noreferrer">Tag Manager introduction in Google's help centre</a>:</p>
            <blockquote cite="https://support.google.com/tagmanager/answer/6102821?hl=en">
                <p>Google Tag Manager is a tag management system that allows you to set up and manage tags on your site without changing your website's code.</p>
                <cite>Tag Manager Help, introduction to Tag Manager</cite>
            </blockquote>
            <p>A site with Tag Manager may load an Ads tag from inside its container, and we cannot see inside the container from the page. So we read the same homepages again on 30 November 2026 and counted every Tag Manager container ID. 9,921 answered, and 1,109 of them (11.2% of our sample) had a container. 971 of those had no visible Ads tag, so they are the ones that might run Ads unseen. In practice, the true share of homepages with Ads tracking lies between 3.2% and 13.0% in our sample. Popular sites used Tag Manager far more: 51 of the 139 homepages in the Tranco top 1 million had a container (36.7%), against 10.8% of the rest.</p>
            <p>Google is not the only ad platform with a tag. In the same 2026 reread, 649 homepages (6.5%) loaded Meta's pixel, the code that reports visits and sales back to Facebook and Instagram ads. That is twice the visible Google Ads share. Microsoft's ads tag appeared on 19 (0.2%).</p>

            <h2 id="platforms">Google Ads tags by website platform</h2>
            <p>The platform a site runs on changes what we can see. WordPress sites carried a visible Ads tag most often in our 2026 sample, at 156 of 3,771 (4.1%). Sites on other or unknown platforms came to 3.3%. Wix came to 1.0% and GoDaddy's builder to 0 of 280. A low figure on a builder does not mean its users never advertise. Hosted builders such as Wix can add tracking codes through their own marketing settings, which may load after the page code we read.</p>
            <Chart
                type="bar"
                unit="%"
                title="Homepages with a visible Google Ads tag, by platform (sample read November 2026)"
                data={[
                    ['WordPress', 4.1],
                    ['Other or unknown', 3.3],
                    ['Wix', 1.0],
                    ['GoDaddy builder', 0],
                ]}
                source="N&D Co. read of 9,948 random homepages, November 2026"
            />

            <h2 id="countries">Which countries advertise most?</h2>
            <p>Country domains showed a clear spread in our 2026 sample. Australian .au homepages carried an Ads tag most often, at 24 of 442 (5.4%), followed by UK .uk sites at 4.2%. The .com ending, which includes many US businesses, came to 3.3%. German .de sites were lowest, at 3 of 274 (1.1%), and .org sites, often charities and clubs, came to 2.1%. Tag Manager followed the same order in the reread: 19.7% of .au homepages had a container, against 14.2% of .uk, 11.5% of .com and 4.4% of .de.</p>
            <Chart
                type="bar"
                unit="%"
                title="Homepages with a visible Google Ads tag, by domain ending (sample read November 2026)"
                data={[
                    ['.au', 5.4],
                    ['.uk', 4.2],
                    ['.com', 3.3],
                    ['Other country', 2.9],
                    ['.org', 2.1],
                    ['.net', 2.1],
                    ['.de', 1.1],
                ]}
                source="N&D Co. read of 9,948 random homepages, November 2026; endings with 200 or more sites"
            />
            <p>Popularity made little difference to visible tags. Sites in the Tranco top 1 million, a research ranking of popular websites, carried one at 2.8% in our sample, against 3.2% for the rest. However, only 141 of the sampled homepages were in the top 1 million, so that comparison is rough.</p>

            <h2 id="surveys">Why surveys say most businesses advertise</h2>
            <p>Spending data and page code measure different things. According to <a href="https://ramp.com/vendors/google-ads" target="_blank" rel="noopener noreferrer">Ramp's Google Ads vendor page</a>, built from the card and bill payments of its own business customers, Google Ads spend shows up at 57% of small and mid-sized businesses and 54% of micro businesses. That is a share of Ramp's own customers, companies that pay their bills through its platform. Our sample is every kind of website, including blogs, clubs and hobby sites. In addition, a business can buy ads with no tag at all, send ad visitors to a separate landing page or hide the tag in Tag Manager. As a result, our 3.2% is a floor for websites with Ads tracking, not a count of advertisers.</p>
            <p>The gap may also mean that some advertisers pay for clicks without measuring what those clicks do. Without a conversion tag, Google Ads cannot tell which keywords bring enquiries, and its conversion-based bidding has no conversions to aim at. Our guide to <Link to="/blogs/seo-or-google-ads-first">whether to start with SEO or Google Ads</Link> compares the two for a small business, using the same homepage sample.</p>

            <h2 id="small-business">Should a small business run Google Ads?</h2>
            <p>Google Ads is a paid channel: you pay for each click, and the visits stop when the budget does. For a small business it needs three things in place to be worth the money. The first is a page that answers the search. The second is a conversion tag, so you know which ads pay. The third is a budget you can hold for long enough to learn. The best practice is to measure from the first day, because ads run without tracking produce nothing to learn from.</p>
            <ul>
                <li>Install the Google tag on every page and set up at least one conversion, such as a form sent or a call.</li>
                <li>If you use Tag Manager, check in Tag Assistant that the Ads tag fires.</li>
                <li>Send ad visitors to a page that answers the ad, not only to the homepage.</li>
                <li>Review search terms each week for the first month and remove the ones that waste money.</li>
            </ul>
            <p>Our <Link to="/services/digital-marketing">Google Ads management service</Link> sets up the tracking before the first ad runs, and agencies can resell the same work through our <Link to="/white-label/google-ads">white-label Google Ads</Link> service.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="do-small-businesses-use-google-ads">Do most small businesses use Google Ads?</h3>
            <p>Not on their websites. In our 2026 sample of 9,948 random homepages, 3.2% carried a visible Google Ads tag, and at most 13.0% showed any sign of it. Ramp's spend data shows Google Ads at 57% of its small and mid-sized business customers, a narrower group: businesses that pay through Ramp.</p>
            <h3 id="ads-without-tag">Can I run Google Ads without a tag on my website?</h3>
            <p>Yes. Ads run without any tag, but Google Ads then cannot see which clicks became sales or enquiries. Google's help centre says the Google tag should be on every page. In our 2026 reread, 18.9% of homepages loaded the Google tag with no Ads ID at all.</p>
            <h3 id="what-is-aw-id">What is an AW- ID?</h3>
            <p>An AW- ID is the identifier of a Google Ads account in the Google tag. A page that loads the Google tag with an AW- ID is set up to send conversions to Google Ads. It was one of the three signs we counted in our 2026 sample of 9,948 homepages.</p>
            <h3 id="tag-manager-hide">Does Google Tag Manager hide Google Ads?</h3>
            <p>It can. Tag Manager loads tags from a container, so an Ads tag inside it does not appear in the page code. In our 2026 sample, 11.2% of homepages had a Tag Manager container, and 971 of those showed no visible Ads tag.</p>
            <h3 id="which-countries">Which countries' websites use Google Ads most?</h3>
            <p>In our 2026 sample, Australian .au homepages carried a visible Ads tag most often, at 5.4%. UK .uk sites came next at 4.2% and .com at 3.3%. German .de sites were lowest, at 1.1%.</p>

            <h2 id="method">Our methodology</h2>
            <p>We took a random 10,000 of the homepages from our 2026 study of 76,158 websites, which comes from <a href="https://commoncrawl.org/" target="_blank" rel="noopener noreferrer">Common Crawl</a>'s December 2025 crawl, one website in 40. We read each homepage with <Link to="/open-source/shoutingtoad">ShoutingToad</Link>, our own open-source crawler, once on 30 November 2026 for the Ads markers and again the same night with a pattern for Tag Manager container IDs and other ad pixels. 9,948 homepages answered with a normal page. We counted an Ads tag when the page code held an AW- ID, Google's conversion script or the older conversion tag. We measured platform from the same study and popularity from the Tranco top 1 million list of 30 November 2026.</p>
            <p>Our analysis was checked by hand. In the first read, 39 of 40 random homepages loaded for us, and all 39 matched the crawler on the Ads tag. In the reread, we fetched 20 random homepages per figure: the Ads tag matched on 20 of 20, Tag Manager on all 19 that answered and the Meta pixel on 19 of 20. The reread first lost 8,253 pages to a network fault on our own server, and every one of them was read again successfully at a slower pace. The figures are in a <a href="/assets/data/google-ads-websites-2026.csv">CSV file of the study's results</a>, with no website named.</p>

            <h3 id="ethics">Ethics</h3>
            <p>We read only public homepages, one ordinary request per page, and ran no scripts on them. <Link to="/open-source/shoutingtoad">ShoutingToad</Link> ran with its default settings, so it obeyed each site's robots.txt, the file our <Link to="/tools/ai-crawler-checker">free AI crawler checker</Link> reads, and named itself in its user agent, with a link to its source code. The pages lost to our own network fault were read again at a slower pace, not all at once. We publish totals only, and no website in the sample is named.</p>

            <h2 id="limitations">Limitations of this data</h2>
            <p>Although the sample is large, it reads only the homepage and only the code the server sends. A tag that a script, a cookie banner or Tag Manager adds later stays out of view, so the visible share is a floor. In contrast, the Tag Manager share is a ceiling, because most containers hold analytics rather than ads. The sample is every kind of website, not only businesses, so it says how many websites carry Ads tracking, not how many companies advertise.</p>
            <p>Each share is an estimate from a sample, so it has a margin of error. The ranges below are 95% confidence intervals, worked out with the Wilson score method from the counts in our CSV. The Ads tag share of 3.2% (318 of 9,948 homepages) runs from 2.9% to 3.6%, and Tag Manager's 11.2% (1,109 of the 9,921 we read again) from 10.6% to 11.8%. WordPress's 4.1% runs from 3.5% to 4.8%. Each country ending rests on a few hundred sites, so its range is wider: .au 5.4% (3.7% to 8.0%), .uk 4.2% (2.7% to 6.4%) and .de 1.1% (0.4% to 3.2%). These ranges cover sampling error only, not the floor and ceiling above.</p>
        </>
    );
}
`;export{e as default};