var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>What's included in a website package is usually a design, a stated number of pages, a mobile layout and a contact form. We compared 252 website packages, all priced in US dollars, from 152 agency websites. The median package costs $1,632 and covers 8 pages. What it seldom includes in writing is hosting (15 packages) or the words on the pages (11 packages). Paying more buys few extra pages until the price passes $4,000.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>We read 252 one-time website packages in US dollars from 152 agency websites, crawled 14 to 19 December 2026. The median package costs $1,632 and covers 8 pages.</li>
                    <li>The median page count is 5 under $1,000, 7 at $1,000 to $1,999, 8 at $2,000 to $3,999 and 12 at $4,000 or more.</li>
                    <li>Only 15 of the 252 packages (6%) say hosting is included, and 11 (4%) say the agency writes the words for the pages.</li>
                    <li>43 packages (17%) state how long support lasts after launch. The median is 30 days.</li>
                    <li>Eight agency websites sell nearly the same 15 to 20 page package at prices from $1,999 to $5,330.</li>
                </ul>
            </Callout>

            <p>This post is about what the package contains. For the running costs around it, such as a domain, hosting and card fees, read <Link to="/blogs/small-business-website-cost">what a small business website costs</Link>. For what we build and our own starting prices, see our <Link to="/services/website-design-development">website design and development</Link> page.</p>

            <h2 id="our-methodology">Our methodology</h2>
            <p>We started from Common Crawl's domain web graph for September to November 2026 and kept domains whose names suggest a marketing, web or SEO agency. Our crawler, ShoutingToad, read their homepages, kept the sites that call themselves an agency, and then read up to six key pages of each, pricing and package pages among them. It did so in two passes: 14 and 15 December, and 18 and 19 December 2026.</p>
            <p>A script found the prices on those pages and kept the text after each one, up to the next price or 600 characters. That gave 1,166 website packages with a dollar price and no monthly fee, from 440 agency websites. Three problems in that list had to be fixed first.</p>
            <ol>
                <li>Many websites publish the same package text. We grouped sites that share it and kept one site per group.</li>
                <li>A price on a page is often not a website package. We kept the packages that state a page count, which left 390, and an AI model read all 390 one by one. We dropped 77 that were a care plan, SEO work or a price that belonged to the package next to it.</li>
                <li>A bare dollar sign is not always the US dollar. We searched every saved page of these sites for another currency or a home country, and dropped 20 packages from 13 agencies in Canada or Australia.</li>
            </ol>
            <p>After removing reworded copies of two templates, 252 packages from 152 agencies were left. The totals for each price band are in <a href="/assets/data/website-package-contents-by-price-2026.csv" download>our CSV file (website-package-contents-by-price-2026.csv)</a>.</p>
            <h3 id="ethics">Ethics</h3>
            <p>We read only public pages. ShoutingToad obeyed each site's robots.txt, named itself in its user agent and filled in no forms. No agency is named in this post or in the file, and the rows with agency names stay on our own machine.</p>
            <h3 id="limitations">Limitations of this data</h3>
            <p>A package page shows what an agency chose to write down. An agency may include hosting and say so elsewhere, or in the quote, and we would miss it. We also read only the text that follows each price, so a list shared by every package, printed once at the top of the page, is not counted. Treat the counts for hosting, writing and support as what a buyer sees next to the price.</p>
            <p>Our sample leaves out packages that state no page count, and custom work with no published price. Our records place 47 of the 152 agencies in the United States and 9 in India, and for 85 the website gave no clear country. A site that charges in another dollar and never says so on the pages we saved would still be counted.</p>
            <p>The 95% confidence interval for each median comes from resampling the agencies 2,000 times. For the median price of $1,632 it runs from $1,468 to $2,000, for the median of 8 pages from 6 to 10, and for the median price per page of $204 from $180 to $275. Every interval is in <a href="/assets/data/website-package-contents-by-price-2026.csv" download>the CSV</a>.</p>

            <h2 id="what-is-included">What does a website package include?</h2>
            <p>A website package is a set price for building a website of a stated size. These are the items we could count, by the share of the 252 packages that mention them, according to <a href="/assets/data/website-package-contents-by-price-2026.csv" download>our December 2026 sample</a>:</p>
            <Chart
                type="bar"
                unit="%"
                title="Share of 252 website packages that mention each item next to the price"
                data={[
                    ['Some kind of SEO', 56],
                    ['Mobile or responsive layout', 47],
                    ['Contact form', 40],
                    ['CMS or site builder', 31],
                    ['Stated support period', 17],
                    ['Rounds of revisions', 16],
                    ['Hosting included', 6],
                    ['Agency writes the words', 4],
                ]}
                source="N&D Co. study of 252 website packages on 152 agency websites, read 14 to 19 December 2026"
                note="An AI model read hosting, writing and support in context. The other rows count packages that mention the item."
            />
            <p>SEO leads the list, though the wording is loose. It is often "basic SEO", "SEO friendly" or "on-page SEO" with nothing about what will be done. Ask for the list of tasks: page titles, descriptions, headings, a sitemap and Search Console in your name would be a fair start. A monthly SEO service is different work, and we covered it in <Link to="/blogs/whats-included-in-an-seo-package">what an SEO package includes</Link>.</p>
            <p>A mobile layout is mentioned by fewer than half of the packages. The rest may simply take it for granted, so get it in writing. Google reads the mobile version of your site first, and its advice is short:</p>
            <blockquote cite="https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing">
                <p>"Make sure that your mobile site contains the same content as your desktop site."</p>
                <p><cite>Google Search Central</cite>, <a href="https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing" target="_blank" rel="noopener noreferrer">Mobile-first indexing best practices</a></p>
            </blockquote>

            <h2 id="by-price">Website package prices: what changes as you pay more?</h2>
            <p>The price per page changes far more than the number of pages. We split the packages into five price bands. All figures come from <a href="/assets/data/website-package-contents-by-price-2026.csv" download>our study file</a>, and the middle half is the range between the lowest and highest quarter of packages.</p>
            <div className="blog-table" role="region" aria-label="Website packages by price band" tabIndex={0}>
                <table>
                    <caption>One-time website packages in US dollars by price band, December 2026</caption>
                    <thead>
                        <tr><th scope="col">Package price</th><th scope="col">Packages</th><th scope="col">Agencies</th><th scope="col">Median price</th><th scope="col">Median pages</th><th scope="col">Middle half</th><th scope="col">Median price per page</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Under $500</th><td>40</td><td>30</td><td>$350</td><td>5</td><td>3.5 to 10</td><td>$50</td></tr>
                        <tr><th scope="row">$500 to $999</th><td>46</td><td>36</td><td>$749</td><td>5</td><td>5 to 10</td><td>$110</td></tr>
                        <tr><th scope="row">$1,000 to $1,999</th><td>53</td><td>45</td><td>$1,499</td><td>7</td><td>5 to 10</td><td>$200</td></tr>
                        <tr><th scope="row">$2,000 to $3,999</th><td>66</td><td>59</td><td>$2,550</td><td>8</td><td>5 to 12</td><td>$367</td></tr>
                        <tr><th scope="row">$4,000 or more</th><td>47</td><td>39</td><td>$5,000</td><td>12</td><td>8 to 20</td><td>$500</td></tr>
                    </tbody>
                </table>
            </div>
            <p>From the cheapest band to $2,000 to $3,999, the median price is seven times higher and the page count goes only from 5 to 8. The median price per page climbs from $50 to $367. A page count alone tells you little about whether a quote is fair. Of the 75 packages that offer exactly 5 pages, 16 cost $500 or less and 27 cost $2,000 or more.</p>
            <p>The page count does not show what the extra money buys. It should be work you can name: a design made for you instead of a theme, words written for you, more rounds of changes. Ask each agency how many hours the price covers and what fills them.</p>

            <h2 id="how-many-pages">How many pages do website packages include?</h2>
            <p>A page here is one address on your site, such as Home, About or Contact. Five is the most common count: 75 of the 252 packages offer exactly 5 pages and 51 offer 10. About 42% stop at 5 or fewer, and 73% at 10 or fewer, in <a href="/assets/data/website-package-contents-by-price-2026.csv" download>our sample</a>.</p>
            <Chart
                type="column"
                title="Median pages in a website package, by package price"
                data={[
                    ['Under $500', 5],
                    ['$500 to $999', 5],
                    ['$1,000 to $1,999', 7],
                    ['$2,000 to $3,999', 8],
                    ['$4,000 or more', 12],
                ]}
                source="N&D Co. study of 252 website packages, read 14 to 19 December 2026"
            />
            <p>More than half of the packages say "up to", so the number is a limit and you may get fewer. Count the pages you need before you compare prices. A business with four services in two towns can use up a five-page package on its services alone. Our guide on how to <Link to="/blogs/plan-a-business-website">plan a business website</Link> helps you make that list first.</p>

            <h2 id="often-missing">What is often missing from a website package?</h2>
            <p>These four are the ones to ask about. The counts are from <a href="/assets/data/website-package-contents-by-price-2026.csv" download>our 252 packages</a>, read in context.</p>
            <ul>
                <li>Hosting is stated as included in 15 packages. Eight of those cover only the first month or the first year, and 6 other packages say outright that hosting is not in the price.</li>
                <li>The words are included in 11 packages, from 7 agencies. In the rest, check who writes them, because the site cannot launch without its text.</li>
                <li>Support has a stated length in 43 packages, with a median of 30 days. After that you pay for changes or make them yourself. Our post on <Link to="/blogs/website-maintenance-cost">website maintenance costs</Link> shows what that can come to.</li>
                <li>Accessibility is mentioned in 11 packages (4%). If people with disabilities need to use your site, and some will, ask which standard the agency tests against.</li>
            </ul>
            <p>A security certificate is seldom worth paying extra for. It appears in 8% of the packages, and according to <a href="https://letsencrypt.org/about/" target="_blank" rel="noopener noreferrer">Let's Encrypt</a>, a nonprofit certificate authority, anyone who owns a domain name can get a trusted one at zero cost.</p>

            <h2 id="who-holds-the-domain">Who should register the domain name?</h2>
            <p>You should, in your own name, even when the package includes a free domain. The registrant is the person or business that holds the rights to a domain name. According to <a href="https://www.icann.org/resources/pages/faqs-84-2012-02-25-en" target="_blank" rel="noopener noreferrer">ICANN</a>, which accredits the companies that sell domains, a developer who registers it for you may be the one on record:</p>
            <blockquote cite="https://www.icann.org/resources/pages/faqs-84-2012-02-25-en">
                <p>"If you have outsourced a third-party, such as a developer, to help manage your domain name, they may have registered the domain name using their own contact details (even if you have paid them to register and manage the domain name)."</p>
                <p><cite>ICANN</cite>, <a href="https://www.icann.org/resources/pages/faqs-84-2012-02-25-en" target="_blank" rel="noopener noreferrer">FAQs for registrants</a></p>
            </blockquote>
            <p>Buy the domain yourself and give the agency access to it. Our <Link to="/blogs/agency-access-guide">guide to agency access</Link> covers how to share accounts without handing them over.</p>

            <h2 id="copied-price-tables">Why do so many agencies show the same package?</h2>
            <p>We did not expect this one. A single package of 15 to 20 pages, with a slider, 10 stock images and unlimited revisions, appears on 8 agency websites. The first 17 features on the list are the same on all 8, and the lists differ a little after that. The lowest price is $1,999, the median is $3,199 and the highest is $5,330, as <a href="/assets/data/website-package-copied-tables-2026.csv" download>our file on copied packages</a> shows. We opened all 8 pages again on 23 December 2026 to compare the lists, and the lowest and highest prices had not changed.</p>
            <p>Those 8 belong to a group of 66 websites, out of the 440 in our first list, that share package text with one another. Half of the 66 share at least 83% of their package wording with their closest match. In a second group of 22 sites, two sites picked at random share almost every phrase, according to <a href="/assets/data/website-package-copied-tables-2026.csv" download>the same file</a>.</p>
            <p>We cannot tell from the pages who is behind them. It may be one company with many names, resellers of one supplier, or plain copying. For a buyer the check takes a minute:</p>
            <ol>
                <li>Copy one full sentence or a long line from the package list.</li>
                <li>Search for it in quotation marks.</li>
                <li>If other agencies show the same line at another price, ask who will do the work and to see two sites they built.</li>
            </ol>

            <h2 id="fixed-vs-custom">Fixed package vs custom quote: which is better?</h2>
            <p>A fixed package suits a small site with a known list of pages, where you have the text and pictures ready. You know the price on day one and can compare it with others. A custom quote suits a site with a shop, bookings, several languages or old pages to move, because a page count says nothing about that work.</p>
            <p>Either way, the written scope matters more than the label. Before you pay, get answers to these:</p>
            <ol>
                <li>How many pages, and what does one more cost?</li>
                <li>Who writes the words and finds the pictures?</li>
                <li>Is hosting included, for how long, and what does it cost after that?</li>
                <li>Will the domain, hosting and Analytics accounts be in my name?</li>
                <li>How many rounds of changes do I get, and how long does support last?</li>
                <li>Is the design made for us, or a theme?</li>
            </ol>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-price">How much does a website package cost?</h3>
            <p>The median is $1,632 for a one-time package, according to <a href="/assets/data/website-package-contents-by-price-2026.csv" download>our December 2026 sample</a> of 252 packages from 152 agency websites. A quarter cost less than about $750, and a quarter cost $3,500 or more.</p>
            <h3 id="q-five-pages">How much is a 5-page website?</h3>
            <p>Packages of 2 to 5 pages have a median price of $1,115 in <a href="/assets/data/website-package-contents-by-price-2026.csv" download>our data</a>. The spread is wide: the middle half runs from $500 to about $2,350.</p>
            <h3 id="q-pages">How many pages should a small business website have?</h3>
            <p>As many as you have separate things to say. A home page, a page for each service, an about page and a contact page is a good start. That comes to about 7 pages for a business with four services, close to the median of 8 in <a href="/assets/data/website-package-contents-by-price-2026.csv" download>our sample</a>.</p>
            <h3 id="q-hosting">Do website packages include hosting?</h3>
            <p>Seldom in writing. 15 of the 252 packages in <a href="/assets/data/website-package-contents-by-price-2026.csv" download>our sample</a> say so next to the price, and 8 of them cover the first year or less. Ask what the renewal costs and whether you can move the site elsewhere.</p>
            <h3 id="q-support">How long should support last after launch?</h3>
            <p>30 days is the median among the 43 packages in <a href="/assets/data/website-package-contents-by-price-2026.csv" download>our sample</a> that state a period. That is enough to find most small faults, but check that it covers fixing them and not only answering questions.</p>
        </>
    );
}
`;export{e as default};