var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>Start with the SEO basics on your own website, and add Google Ads when two things are true: you have a page worth paying to send people to, and you can afford to spend money as you learn what works. If you need calls this month, ads are the faster of the two, because SEO changes can take from a few hours to several months to show in Google. If your budget is small and people already search for what you sell, SEO costs nothing per visitor once it works. On 30 November 2026 we read 9,948 homepages picked at random from the web. 3.2% had a Google Ads tag in their own HTML, and those sites had the three search basics we checked more often than the rest: 86.5% against 58.7%.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>Google Ads and Google's search results are separate. Google says it does not take payment to crawl a site more often or rank it higher, so ads buy a place in the ad slots only.</li>
                    <li>An ad's place is set by Ad Rank: your bid, the quality of your ad and landing page, minimum thresholds, the searcher's context and your ad assets. A better page can win a higher spot for less money.</li>
                    <li>Ads can start bringing visits as soon as they are approved and win auctions. SEO changes can take from a few hours to several months to show.</li>
                    <li>In our study of 9,948 homepages, 318 (3.2%) carried a Google Ads tag in their own HTML. This is a lower count, because Tag Manager can load the tag out of sight.</li>
                    <li>Of the homepages with an Ads tag, 86.5% had a title, a meta description and no noindex. Of the rest, 58.7% did. 43 advertisers still missed at least one of the three.</li>
                    <li>87.4% of the advertisers' homepages in our sample had a meta description, against 59.6% of the rest. That was the biggest gap of any basic we checked.</li>
                    <li>The page work is shared. Google's ad quality looks at your landing page, and the same relevant, useful page is what search ranks.</li>
                </ul>
            </Callout>

            <h2 id="two-systems">SEO and Google Ads in one minute</h2>
            <p>A Google Search results page is made of two kinds of results. Ads carry a label that marks them as ads and usually sit at the top or the bottom. The rest are the search results. According to the Google Ads Help page on <a href="https://support.google.com/google-ads/answer/1722080?hl=en" target="_blank" rel="noopener noreferrer">how search results differ from ads</a>, the two are kept apart:</p>
            <blockquote cite="https://support.google.com/google-ads/answer/1722080?hl=en">
                <p>"Google's search results are independent of Google's advertising programs."</p>
                <p><cite>Google Ads Help, <a href="https://support.google.com/google-ads/answer/1722080?hl=en" target="_blank" rel="noopener noreferrer">How search results differ from ads</a></cite></p>
            </blockquote>
            <p>SEO (search engine optimisation) is the work of making your site easy for Google to find, understand and show in those search results. You pay for the work, your time or someone else's, but you never pay Google. According to the official documentation from Google Search Central on <a href="https://developers.google.com/search/docs/fundamentals/how-search-works" target="_blank" rel="noopener noreferrer">how Google Search works</a>, Google "doesn't accept payment to crawl a site more frequently, or rank it higher."</p>
            <p>Google Ads is the advertising program that sells the ad slots. You choose the searches you want to appear for, write an ad, and pay when someone clicks it. As a result, it is also called pay per click, or PPC. According to the Google Ads Help definition of <a href="https://support.google.com/google-ads/answer/116495?hl=en" target="_blank" rel="noopener noreferrer">cost per click</a>, you set the most you will pay for a click, and you are often charged less.</p>

            <h2 id="side-by-side">SEO vs Google Ads side by side</h2>
            <p>SEO and Google Ads are two different ways onto the same Google Search page. The main difference is how you pay, how fast they move and what happens when you stop. The table below includes six points to compare them on. The Google side of each row comes from the Google Ads Help and Google Search Central pages linked below, read on 30 November 2026.</p>
            <div className="blog-table" role="region" aria-label="SEO and Google Ads compared" tabIndex={0}>
                <table>
                    <caption>SEO and Google Ads compared, from Google's own documentation, read 30 November 2026</caption>
                    <thead>
                        <tr><th scope="col">Question</th><th scope="col">SEO</th><th scope="col">Google Ads</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">What you pay Google</th><td>Nothing. Google takes no payment for rankings.</td><td>The cost of each click, up to the bid you set.</td></tr>
                        <tr><th scope="row">What sets your position</th><td>Relevance to the search and signals such as links to your page.</td><td>Ad Rank: bid, ad and landing page quality, thresholds, context and assets.</td></tr>
                        <tr><th scope="row">How soon it can work</th><td>A change can take a few hours to several months to show.</td><td>As soon as the ads are approved and win auctions.</td></tr>
                        <tr><th scope="row">Spending risk</th><td>Your time or fees, with no promise of a ranking.</td><td>A day can cost up to twice your average daily budget, a month no more than 30.4 times it.</td></tr>
                        <tr><th scope="row">When you stop paying</th><td>The pages stay in the index. Rankings can still change over time.</td><td>The ads stop showing.</td></tr>
                        <tr><th scope="row">What it needs from your site</th><td>Pages that answer the search and that Google can crawl and index.</td><td>A landing page that is relevant and useful to the person who clicked.</td></tr>
                    </tbody>
                </table>
            </div>
            <p>The spending row comes from the Google Ads Help page on <a href="https://support.google.com/google-ads/answer/2375423?hl=en" target="_blank" rel="noopener noreferrer">overdelivery and the average daily budget</a>: "your campaign might spend up to twice your average daily budget" on a given day, and at the end of the month you will have spent "no more than 30.4 times your average daily budget." Plan your budget by the month, not the day.</p>
            <p>The timing row comes from the <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener noreferrer">SEO starter guide</a> by Google Search Central: "Some changes might take effect in a few hours, others could take several months." Our post on <Link to="/blogs/how-long-does-seo-take">how long SEO takes</Link> shows what those months looked like for our own site after it relaunched.</p>

            <h2 id="ad-rank">How Google decides which ad shows</h2>
            <p>Ad Rank is the score Google Ads uses to decide where an ad appears. Paying more does not buy the top spot on its own. Each search runs an auction, and the Google Ads Help page <a href="https://support.google.com/google-ads/answer/1722122?hl=en" target="_blank" rel="noopener noreferrer">About Ad Rank</a> lists six things that decide where an ad appears, if it appears at all:</p>
            <ul>
                <li>Your bid, the most you will pay for a click.</li>
                <li>The quality of your ad and landing page, including how relevant and useful the page is and how easy it is to get around.</li>
                <li>The Ad Rank thresholds, minimum scores an ad must reach to show at all.</li>
                <li>How close the competing ads are in the auction.</li>
                <li>The context of the search: the words, the person's location, device and the time.</li>
                <li>The expected effect of your ad assets, such as a phone number or extra links.</li>
            </ul>
            <p>The Google Ads Help <a href="https://support.google.com/google-ads/answer/142918?hl=en" target="_blank" rel="noopener noreferrer">glossary entry on the auction</a> adds the part that matters most for a small budget. Even if a competitor bids more than you, "you can still win a higher position" at a lower price "with highly relevant keywords and ads." In practice, relevance can therefore do more for you than a bigger bid.</p>
            <p>Quality Score is the number Google shows you to judge that quality, from 1 to 10 for each keyword. The Google Ads Help page <a href="https://support.google.com/google-ads/answer/6167118?hl=en" target="_blank" rel="noopener noreferrer">About Quality Score</a> says it combines expected clickthrough rate, ad relevance and landing page experience, and that it "is not an input in the ad auction". It is a diagnostic tool. The same page says that "information obtained from any of Google's various crawlers may be used to assess ad quality." So a thin or confusing page can cost you in both places.</p>

            <h2 id="our-method">Our methodology</h2>
            <p>Our question was how many websites pay for Google Ads, and whether those sites have the basics that search, and the ads' landing page checks, depend on. For an earlier study we took a random sample of English-language websites from <a href="https://commoncrawl.org/" target="_blank" rel="noopener noreferrer">Common Crawl</a>, the open archive of the web, from its December 2025 crawl. From the homepages in that sample that answered with a normal web page, we picked 10,000 at random and read each one again on 30 November 2026 with <Link to="/open-source/shoutingtoad">ShoutingToad</Link>, our own open-source crawler. 9,948 answered with a web page that day.</p>
            <p>On each homepage we looked for a Google Ads tag in the page's own HTML: a conversion ID that starts with AW-, the googleadservices.com address, or the older google_conversion_id script. Then we measured three search basics from the Google Search Central starter guide: a title, a meta description, and no noindex rule telling Google to leave the page out. We also counted pages with no H1 heading. Finally we tested our analysis by hand. We checked a random 40 pages against what the crawler saw, and 39 of them loaded for us. On all 39, the Ads tag, title and meta description we found matched what the crawler recorded.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read only public homepages, one ordinary request per page. ShoutingToad ran with its default settings, so it obeyed each site's robots.txt and named itself in its user agent. Our data has one numbered row per site and names none.</p>

            <h3 id="limits">Limitations of this data</h3>
            <p>The sample has two limits. First, it is random websites, most of them small, and it includes a few parked domains, so it is not a list of businesses. Second, a business can run ads with no tag on its homepage at all. For example, the tag can sit on a landing page, come through Google Tag Manager, or be missing because nobody set up conversion tracking. That caveat matters: read 3.2% as the share of our 2026 sample that shows an Ads tag on the homepage, the least it could be.</p>
            <p>The figures also carry sampling error. As 95% confidence intervals, worked out with the Wilson score method from the counts in our CSV, the 3.2% (318 of 9,948) runs from 2.9% to 3.6%. The comparison rests on only 318 tagged homepages, so its ranges are wider: 86.5% of them had all three basics (82.3% to 89.8%), against 58.7% of the other 9,630 (57.7% to 59.7%). Those ranges do not overlap, so the gap is larger than sampling error alone would explain.</p>

            <h2 id="what-we-found">What 9,948 homepages show</h2>
            <p>A Google Ads tag is the code that records which ad clicks turn into enquiries or sales. In our sample, 318 of the 9,948 homepages (3.2%) carried one in their own HTML.</p>
            <p>Our data shows that the sites with an Ads tag did better on every basic we checked: 86.5% had all three, compared to 58.7% of the rest. We think the reason is simple. Someone set up the tag, and a site with a marketing budget is more likely to have had someone look at it, although the study cannot prove that.</p>
            <Chart
                type="bar"
                unit="%"
                title="Search basics on homepages with and without a Google Ads tag"
                series={[
                    { name: 'With a Google Ads tag', data: [['Title', 99.7], ['Meta description', 87.4], ['H1 heading', 71.1], ['Indexable', 99.1]] },
                    { name: 'Without one', data: [['Title', 96.3], ['Meta description', 59.6], ['H1 heading', 64.7], ['Indexable', 97.3]] },
                ]}
                source="N&D Co. study of 9,948 homepages, read 30 November 2026"
                note="Share of homepages. Google Ads tag: an AW- conversion ID, googleadservices.com or google_conversion_id in the page's HTML."
            />
            <p>The biggest gap is the meta description, which is the short summary Google may show under your title in the results. In our sample, 87.4% of the advertisers had one, against 59.6% of the other homepages. Thin pages split the same way: 13.2% of advertisers' homepages had fewer than 200 words, against 33.4% of the rest.</p>
            <p>Still, 43 of the 318 sites with an Ads tag (13.5%) missed at least one of the three basics. 40 had no meta description, 3 told Google not to index the homepage at all, and 1 had no title. Each of those takes minutes to fix.</p>
            <div className="blog-table" role="region" aria-label="Search basics by Google Ads tag" tabIndex={0}>
                <table>
                    <caption>Search basics on 9,948 homepages, 30 November 2026</caption>
                    <thead>
                        <tr><th scope="col">Basic</th><th scope="col">With a Google Ads tag (318)</th><th scope="col">Without one (9,630)</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Title</th><td>99.7%</td><td>96.3%</td></tr>
                        <tr><th scope="row">Meta description</th><td>87.4%</td><td>59.6%</td></tr>
                        <tr><th scope="row">At least one H1 heading</th><td>71.1%</td><td>64.7%</td></tr>
                        <tr><th scope="row">Indexable (no noindex)</th><td>99.1%</td><td>97.3%</td></tr>
                        <tr><th scope="row">All of title, meta description and no noindex</th><td>86.5%</td><td>58.7%</td></tr>
                        <tr><th scope="row">Fewer than 200 words</th><td>13.2%</td><td>33.4%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>None of the three basics guarantees a ranking. Google decides which title and description to show, and a page can rank without a meta description. But they cost almost nothing to fix, and they tell you whether anyone has looked at the site with search in mind. If yours are missing, our <Link to="/blogs/technical-seo-checklist">technical SEO checklist</Link> walks through the rest.</p>

            <h2 id="ads-first">When Google Ads should come first</h2>
            <p>Google Ads is the better first step when speed is worth more to you than cost per visitor. That usually means:</p>
            <ul>
                <li>You need enquiries within weeks: a new business, a seasonal offer or an empty calendar.</li>
                <li>You sell something people search for with clear intent, such as an emergency repair or a booking.</li>
                <li>You have a landing page that answers the search and makes the next step easy, because that page is part of your ad quality.</li>
                <li>You can spend money on clicks as you learn which searches bring customers, and you track what each enquiry costs.</li>
                <li>You want to test which words people use before you build pages for them. The search terms report in Ads shows you the real searches behind each click.</li>
            </ul>
            <p>Conversion tracking is the part of Google Ads that shows which clicks became enquiries. Set it up before you start, and decide in advance what an enquiry is worth to you. In our sample, only 318 homepages (3.2%) carried the tag that does this. Our guide to <Link to="/blogs/check-ads-agency-report">checking an ads report</Link> shows how to compare the platform's numbers with your own.</p>

            <h2 id="seo-first">When SEO should come first</h2>
            <p>SEO is the better first step for a business that can wait months for the return and would rather not pay for every visit:</p>
            <ul>
                <li>Your budget is small, and paying for clicks would use it up before you know which searches bring customers.</li>
                <li>Your site has the problems our study found: no meta description, a thin homepage, or a page that tells Google to stay away. Ads would send paid visitors to the same weak page.</li>
                <li>You serve a local area. For many local searches Google also shows businesses on a map, and that listing is free. Our <Link to="/blogs/local-seo-audit">local SEO audit</Link> shows what to check.</li>
                <li>People ask questions before they buy, and a helpful guide can answer them for years.</li>
            </ul>
            <p>A promise of first place in search is a warning sign. According to the Google Search Central page <a href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo" target="_blank" rel="noopener noreferrer">Do you need an SEO?</a>, a promised ranking is a reason to look elsewhere:</p>
            <blockquote cite="https://developers.google.com/search/docs/fundamentals/do-i-need-seo">
                <p>"If they guarantee you that their changes will give you first place in search results, find someone else."</p>
                <p><cite>Google Search Central, <a href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo" target="_blank" rel="noopener noreferrer">Do you need an SEO?</a></cite></p>
            </blockquote>

            <h2 id="both">Doing both without paying twice</h2>
            <p>The overlap between the two is larger than the budgets suggest. For instance, the landing page that earns a good landing page experience in Google Ads is a relevant, useful page that answers the search, which is also what SEO aims for. The search terms report in Google Ads tells you which words bring customers, so you know which pages to write. And when your page ranks well for a search, you can test whether the ad on the same search is still worth its cost.</p>
            <p>The order we suggest to most small businesses: fix the basics first, which is days of work, not months. Then run a small, tracked Google Ads campaign on your clearest searches during the months the SEO work builds in Google Search, and move money toward whichever channel brings enquiries at a cost you can live with.</p>

            <h2 id="our-prices">What SEO and Google Ads cost with us</h2>
            <p>Our pricing is set per service, and we do both, so we have no reason to push you toward one. Our <Link to="/services/seo-services">SEO service</Link> starts at $129 a month. Our <Link to="/services/digital-marketing">Google Ads and Meta ads management</Link> starts at $95 a month for one channel, and the ad spend is a separate cost: you pay it to Google directly, so you always see what the clicks cost. Every quote is set in writing before work starts.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="pay-to-rank">Can you pay Google to rank higher?</h3>
            <p>No. According to Google Search Central, Google does not accept payment to crawl a site more often or rank it higher. Money buys a place in the ad slots only, and those carry a label that marks them as ads. In our sample of 9,948 homepages, only 3.2% showed a Google Ads tag.</p>
            <h3 id="ads-help-seo">Do Google Ads help SEO rankings?</h3>
            <p>No. Google Ads Help says the search results are independent of the advertising programs. In practice, ads can still help SEO indirectly: the search terms report shows which words bring customers, so you know which pages to write. Our 2026 sample points the same way: 87.4% of advertisers had a meta description, compared to 59.6% of other sites, although that is a link, not proof.</p>
            <h3 id="what-is-ad-rank">What is Ad Rank?</h3>
            <p>Ad Rank is the score that decides where an ad shows, if at all. It is built from six things: your bid, ad and landing page quality, the thresholds, the competition, the search context and your ad assets. The Google Ads Help page About Ad Rank lists all six, and the list includes the thresholds, a minimum score an ad must reach to show at all.</p>
            <h3 id="how-fast">How fast do SEO and Google Ads work?</h3>
            <p>Google Ads can bring visits as soon as the ads are approved and win auctions. According to the Google Search Central starter guide, SEO changes can take from a few hours to several months to show in the results. Speed has a trade-off: a day of ads can cost up to twice your average daily budget, and a month no more than 30.4 times it.</p>
            <h3 id="quality-score">What is Quality Score?</h3>
            <p>Quality Score is a diagnostic number from 1 to 10 for each keyword. It combines expected clickthrough rate, ad relevance and landing page experience. Google Ads Help says it is not an input in the ad auction itself. Despite that, it is worth watching, because it shows what to fix.</p>

            <h2 id="the-data">The data</h2>
            <p>The full dataset is a CSV file you can download: <a href="/assets/data/seo-ads-homepages-2026.csv">the data for all 9,948 homepages</a>. It includes one row per site, numbered rather than named, with a column for each check in this post. The file is part of the same 2026 study as our posts on <Link to="/blogs/website-security-study">website security</Link> and <Link to="/blogs/contact-form-spam">contact form spam</Link>, which read the full sample of 76,158 homepages.</p>
        </>
    );
}
`;export{e as default};