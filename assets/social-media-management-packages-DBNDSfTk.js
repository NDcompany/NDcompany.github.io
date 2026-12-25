var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post.jsx';

export default function SocialMediaManagementPackages() {
    return (
        <>
            <p>Social media management packages usually promise a set number of posts a month on two networks, with a monthly report. We compared 179 of them, all priced in US dollars, from 101 agency websites in December 2026. The median package costs $500 a month and covers 13 posts. Only 38% of agencies say in the package that they answer comments or messages, so check that line before you sign.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>We read 179 monthly social media packages in US dollars from 101 agency websites, crawled 14 to 19 December 2026. The median package costs $500 a month, and half cost between $299 and $999.</li>
                    <li>Where a package states a number of posts, the median is 13 a month. It is 12 under $300, 13 at $300 to $699 and 19 from $700 up.</li>
                    <li>51% of agencies list a report, 38% list replies to comments or messages, 36% list video or reels and 24% list paid ads.</li>
                    <li>At 42 agencies that state posts on two or more priced plans, the dearest plan costs twice as much as the cheapest and has twice the posts.</li>
                </ul>
            </Callout>

            <p>This post counts what other agencies put in their packages. For what we do each month and our own starting prices, see our <Link to="/services/social-media-management">social media management</Link> page.</p>

            <h2 id="our-methodology">Our methodology</h2>
            <p>We started from Common Crawl's domain web graph for September to November 2026 and kept domains whose names suggest a marketing, web or SEO agency. Our crawler, ShoutingToad, read their homepages, kept the sites that call themselves an agency, and then read up to six key pages of each, pricing and package pages among them. It did so in two passes: 14 and 15 December, and 18 and 19 December 2026.</p>
            <p>A script found the prices on those pages and kept the text after each one. That gave 342 social media packages with a dollar price, from 189 websites. Then we cut the list down:</p>
            <ol>
                <li>Where several websites publish the same price table, we kept one of them. That left 332 packages.</li>
                <li>Two AI models labelled each package separately: is it a monthly plan, how many posts, how many networks, and what else it lists. They agreed on whether to keep it in 328 of the 332 cases.</li>
                <li>Every kept package was then read once more by an AI model. That corrected wrong labels and dropped ads-only plans, one-off work and prices that belonged to the plan next to them.</li>
                <li>A bare dollar sign is not always the US dollar, so we searched every saved page of these sites for another currency or a home country. Agencies pricing in Canadian, Australian, New Zealand, Trinidad or Bahamian dollars were dropped.</li>
            </ol>
            <p>That left 179 packages from 101 agencies. The totals are in <a href="/assets/data/social-media-package-contents-by-price-2026.csv" download>our CSV file (social-media-package-contents-by-price-2026.csv)</a>.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read only public pages. ShoutingToad obeyed each site's robots.txt, named itself in its user agent and filled in no forms. No agency is named in this post or in the file, and the rows with agency names stay on our own machine.</p>
            <h3 id="limitations">Limitations of this data</h3>
            <p>A package page shows what an agency chose to write down. An agency may answer comments for every client and never say so, and we would count it as not listed. Agencies that only quote on request are not in the sample at all, and they may well charge more.</p>
            <p>Of the 179 packages, 150 state a number of posts and 135 a number of networks. Weekly and daily counts were turned into monthly ones. A post in one package can be a stock photo with a caption and in another a designed carousel, so the price per post compares quantity, not quality.</p>
            <p>The shares are per agency: one with three plans counts once, split across them. The 95% confidence interval for the median price of $500 runs from $496 to $699, and for the median of 13 posts from 12 to 16. For the 38% that list replies it runs from 30% to 48%. Every interval is in <a href="/assets/data/social-media-package-contents-by-price-2026.csv" download>the CSV</a>.</p>

            <h2 id="what-is-included">What does social media management include?</h2>
            <p>Social media management is a monthly service that plans, makes and publishes posts for a business. Most packages say how many posts and on how many networks. The median is two networks, most often Facebook and Instagram. Beyond that, the lists vary a lot. These are the shares of the 101 agencies that name each item, according to <a href="/assets/data/social-media-package-contents-by-price-2026.csv" download>our December 2026 sample</a>:</p>
            <Chart
                type="bar"
                unit="%"
                title="Share of 101 agencies whose social media packages list each item"
                data={[
                    ['A report', 51],
                    ['Replies to customers', 38],
                    ['Video or reels', 36],
                    ['Paid or boosted ads', 24],
                ]}
                source="N&D Co. study of 179 social media packages on 101 agency websites, read 14 to 19 December 2026"
            />
            <p>Replies are the surprise. A customer who asks a question under your post expects an answer from you, and nearly two agencies in three do not mention it. If nobody is named for the job, it is yours.</p>

            <h2 id="by-price">Social media management packages by price</h2>
            <p>We split the packages into three price bands. All figures come from <a href="/assets/data/social-media-package-contents-by-price-2026.csv" download>our study file</a>.</p>
            <div className="blog-table" role="region" aria-label="Social media packages by price band" tabIndex={0}>
                <table>
                    <caption>Monthly social media packages in US dollars by price band, December 2026</caption>
                    <thead>
                        <tr><th scope="col">Price a month</th><th scope="col">Packages</th><th scope="col">Median price</th><th scope="col">Median posts</th><th scope="col">Median price per post</th><th scope="col">Video</th><th scope="col">Replies</th><th scope="col">Paid ads</th><th scope="col">Report</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Under $300</th><td>47</td><td>$199</td><td>12</td><td>$16</td><td>25%</td><td>33%</td><td>13%</td><td>57%</td></tr>
                        <tr><th scope="row">$300 to $699</th><td>59</td><td>$499</td><td>13</td><td>$34</td><td>38%</td><td>41%</td><td>29%</td><td>60%</td></tr>
                        <tr><th scope="row">$700 or more</th><td>73</td><td>$1,120</td><td>19</td><td>$72</td><td>52%</td><td>47%</td><td>36%</td><td>50%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>The price per post grows much faster than the number of posts. Under $300 a post works out at $16, and at $700 or more it is $72. $16 does not buy much research, writing and design, so expect templates and stock pictures there. That can be fine for a shop that only wants to look open.</p>
            <p>Video is the clearest difference. It is on the list at a quarter of the agencies in the cheapest band and about half in the top one. A report is about as common at every price.</p>

            <h2 id="how-many-posts">How many posts a month do you get?</h2>
            <p>The most common number is 12 a month, three a week. The middle half of the packages runs from about 10 to 22, in <a href="/assets/data/social-media-package-contents-by-price-2026.csv" download>our sample</a>.</p>
            <Chart
                type="column"
                title="Median posts a month in a social media package, by monthly price"
                data={[
                    ['Under $300', 12],
                    ['$300 to $699', 13],
                    ['$700 or more', 19],
                ]}
                source="N&D Co. study of 150 social media packages that state a number of posts, read 14 to 19 December 2026"
            />
            <p>Is 13 enough? According to <a href="https://buffer.com/resources/how-often-to-post-on-instagram/" target="_blank" rel="noopener noreferrer">Buffer's study of more than 2 million Instagram posts</a>, yes, if they all go to one network:</p>
            <blockquote cite="https://buffer.com/resources/how-often-to-post-on-instagram/">
                <p>"posting 3-5 times per week on Instagram is likely the sweet spot"</p>
                <p><cite>Kirsti Lang, Buffer</cite>, <a href="https://buffer.com/resources/how-often-to-post-on-instagram/" target="_blank" rel="noopener noreferrer">How often to post on Instagram</a></p>
            </blockquote>
            <p>Thirteen posts a month is three a week. So ask whether "12 posts" means 12 pieces shown on every network, or 12 in total split between them. Only 6 of the 179 packages in <a href="/assets/data/social-media-package-contents-by-price-2026.csv" download>our sample</a> say outright that the number is for each network.</p>

            <h2 id="dearer-plan">What does the more expensive plan add?</h2>
            <p>Comparing the plans of one agency is fairer than comparing agencies. We could do it at 42 agencies that state posts on two or more plans, in <a href="/assets/data/social-media-package-contents-by-price-2026.csv" download>the same data</a>. The dearest plan costs twice as much as the cheapest at the median, and has twice as many posts. At 38 of the 42 it has more posts, and at only 12 is a post cheaper than on the smallest plan. Buying in bulk seldom earns a discount.</p>
            <p>What changes is the kind of work. At 48 agencies with two or more priced plans, video is listed on 17 of the cheapest plans and 27 of the dearest, and replies on 16 and 26. Paid ads go from 8 to 23. If you need one of those three, find the first plan that names it and ignore the post count.</p>

            <h2 id="often-missing">What is often missing from a social media package?</h2>
            <p>These are the gaps we met most often as we read the 179 packages in <a href="/assets/data/social-media-package-contents-by-price-2026.csv" download>our sample</a>.</p>
            <ul>
                <li>Replies are not mentioned in 104 packages. Ask who answers comments and messages, on which days and how fast.</li>
                <li>The ad budget is usually yours to pay. Six packages say so, and four include a small one of $50 to $250 a month. The rest that list ads leave it unsaid.</li>
                <li>Filming on site or a photo shoot is named in 8 packages. In the others, expect to send your own pictures and clips.</li>
                <li>A minimum term is stated in 4 packages, from 4 to 12 months. Silence is not the same as no minimum, so ask for it in writing.</li>
            </ul>

            <h2 id="fake-followers">Should a package promise followers?</h2>
            <p>Be careful with any plan that sells a number of followers or likes. Fake ones do not buy anything, and in the United States paying for them can break the law. According to <a href="https://www.law.cornell.edu/cfr/text/16/465.8" target="_blank" rel="noopener noreferrer">16 CFR 465.8</a>, a Federal Trade Commission rule, both sides of the sale are covered. Among the acts it bans, when the buyer uses them to mislead people about a business and knew or should have known they were fake:</p>
            <blockquote cite="https://www.law.cornell.edu/cfr/text/16/465.8">
                <p>"Purchase or procure fake indicators of social media influence that they knew or should have known to be fake"</p>
                <p><cite>16 CFR 465.8(b)</cite>, <a href="https://www.law.cornell.edu/cfr/text/16/465.8" target="_blank" rel="noopener noreferrer">Misuse of fake indicators of social media influence</a></p>
            </blockquote>
            <p>Ask how the agency plans to reach new people. Good answers name the posts, the ads and the audience. This is general information, not legal advice.</p>

            <h2 id="package-vs-own">Social media package vs doing it yourself</h2>
            <p>Do it yourself if you can keep up two or three posts a week and like talking to customers. Your own photos of real work often look more honest than a template, and nobody answers a question about your business faster than you.</p>
            <p>A package makes sense when the posts keep slipping, or when you need design and video you cannot make. A middle way works too: the agency plans, designs and schedules, and you answer the comments. Say which of the two you want before you compare prices, then get answers to these:</p>
            <ol>
                <li>How many posts, on which networks, and is the number for each network or in total?</li>
                <li>How many of them are videos, and who films?</li>
                <li>Who replies to comments and messages, and within how many hours?</li>
                <li>Do I approve posts before they go out?</li>
                <li>Is there a minimum term, and what happens to the content if I leave?</li>
                <li>Do the pages and the ad account stay in my name?</li>
            </ol>
            <p>The last one matters most. Our <Link to="/blogs/agency-access-guide">guide to agency access</Link> shows how to let an agency post without handing over the account. When the first report arrives, our post on how to <Link to="/blogs/check-ads-agency-report">check an agency's report</Link> helps you read it.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-cost">How much does social media management cost per month?</h3>
            <p>The median is $500 a month, according to <a href="/assets/data/social-media-package-contents-by-price-2026.csv" download>our December 2026 sample</a> of 179 packages from 101 agency websites. A quarter cost $299 or less, and a quarter cost $999 or more.</p>
            <h3 id="q-small-business">How much should a small business pay for 12 posts a month?</h3>
            <p>41 packages in <a href="/assets/data/social-media-package-contents-by-price-2026.csv" download>our data</a> offer 12 or 13 posts a month. Their median price is $495, and the middle half runs from $299 to about $725. The dearer ones tend to add video, replies or ads, so compare those first.</p>
            <h3 id="q-networks">How many networks should a package cover?</h3>
            <p>Two is the median in <a href="/assets/data/social-media-package-contents-by-price-2026.csv" download>our sample</a>. One network done well is a better start than five that get the same picture. Pick the one where your customers already message you.</p>
            <h3 id="q-ads">Do social media packages include ads?</h3>
            <p>Some do. 24% of the agencies in <a href="/assets/data/social-media-package-contents-by-price-2026.csv" download>our sample</a> list paid ads or boosted posts, and 36% in the band from $700 up. The money paid to the network usually comes on top.</p>
            <h3 id="q-other-packages">What do other agency packages include?</h3>
            <p>We read two other kinds the same way: <Link to="/blogs/whats-included-in-an-seo-package">what an SEO package includes</Link> and <Link to="/blogs/whats-included-in-a-website-package">what a website package includes</Link>.</p>
        </>
    );
}
`;export{e as default};