var e=`import { Link } from 'react-router-dom';
import { Callout, Chart } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>Schools, colleges and coaching institutes do SEO by making sure Google can find and read one clear page for each thing a parent or student searches for (admissions, fees, courses, results, how to reach the campus), by keeping an accurate Google Business Profile for each campus, and by collecting genuine reviews. There is no trick to it. According to <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener noreferrer">Google's SEO starter guide</a>, "there are no secrets here that'll automatically rank your site first in Google", so the work is mostly clear information, put where people and search engines can reach it.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>In our 30 October 2026 check of Kolkata businesses on Google Maps, 50 of 70 schools (71%) listed no website, and 24 of 70 coaching centres (34%) listed none.</li>
                    <li>Give each campus its own Google Business Profile with the real name, a precise address and a link to that campus's page. Our <Link to="/resources/google-business-profile-checklist">Google Business Profile checklist</Link> fits on one page.</li>
                    <li>Put fees, admission steps, courses and results on pages of their own, as text, with titles that say what the page is.</li>
                    <li>Google bans review incentives, including discounts and free services in exchange for a review, and says merchants should not selectively ask for positive reviews.</li>
                    <li>Make Bengali or Hindi pages only if you will keep them complete, and link each translation to the others.</li>
                </ul>
            </Callout>

            <h2 id="what-seo-means">What does SEO mean for a school or coaching institute?</h2>
            <p>It means being found by people who are choosing an institution. For example, a parent might search "CBSE school near me" on a phone, a student might search "NEET coaching fees Kolkata", and a college applicant might search a course name plus your city. Each search should lead to a page that answers it.</p>
            <p>Two Google facts shape the work. First, Google "uses the mobile version of a site's content, crawled with the smartphone agent, for indexing and ranking" (<a href="https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing" target="_blank" rel="noopener noreferrer">Google Search Central on mobile-first indexing</a>), so what a phone shows is what counts. Second, Google's own guidance is that people-first content is "created primarily for people, and not to manipulate search engine rankings" (<a href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content" target="_blank" rel="noopener noreferrer">Google Search Central on helpful content</a>). For an institution, that means real facts: the fee, the date, the board, the batch size, who teaches.</p>
            <p>Nobody can promise you a first-page position, and we will not. However, what you can do is remove the reasons you are missed: find what blocks you, fix it, then measure.</p>

            <h2 id="the-gap">How many schools and coaching centres are missing a website?</h2>
            <p>Most schools. In our check of 901 Kolkata businesses on Google Maps on 30 October 2026, we found that 50 of 70 schools listed no website, the third highest share of the 14 kinds of business we looked at. We counted a business as having none when its Google Maps profile listed none, so a school with a site it never added to its profile is counted in the 71%. That is still a lost chance: the profile is where many parents land first.</p>
            <Chart
                type="bar"
                title="Kolkata listings on Google Maps with no website, by kind of business"
                unit="%"
                data={[
                    ['Schools', 71],
                    ['All 14 kinds', 52],
                    ['Coaching centres', 34],
                ]}
                source="N&D Co. survey of Google Maps listings in Kolkata, 30 October 2026"
                note="All 14 kinds: the 901 businesses in the study. Up to 70 open businesses per kind of business: 50 of 70 schools and 24 of 70 coaching centres listed no website. 901 businesses across 14 kinds in all. Kolkata only; other cities may differ."
            />
            <p>Coaching centres do better on having a site: 24 of 70 listed none. Of the 42 working coaching centre homepages we checked, 40% carried local business structured data, and their median mobile PageSpeed score was 55 out of 100. The full method and every figure are in our <Link to="/blogs/kolkata-small-business-websites">study of Kolkata small-business websites</Link>.</p>

            <h2 id="pages-needed">Which pages does an institution need?</h2>
            <p>Start from what people search, then make one page per need. A single page called "Admissions and more" cannot answer five questions well. This table is our suggested starting set, not a rule from Google.</p>
            <div className="blog-table" role="region" aria-label="Pages an educational institution needs and the search each one answers" tabIndex={0}>
                <table>
                    <caption>Pages to build, by what the visitor wants</caption>
                    <thead>
                        <tr>
                            <th scope="col">Page</th>
                            <th scope="col">Who searches for it</th>
                            <th scope="col">What it should state</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Admissions</th><td>Parents, applicants</td><td>Classes or courses open, eligibility, dates, documents, how to apply, who to call</td></tr>
                        <tr><th scope="row">Fees</th><td>Parents, students</td><td>Fee per class, course or batch, what it covers, payment dates</td></tr>
                        <tr><th scope="row">One page per course or class group</th><td>Students, coaching applicants</td><td>Syllabus or board, duration, timings, teachers, entry test if any</td></tr>
                        <tr><th scope="row">Results</th><td>Parents, students</td><td>Year, exam, pass rate and toppers, with permission for any name or photo</td></tr>
                        <tr><th scope="row">Campus and contact</th><td>Anyone nearby</td><td>Full address, phone, map link, how to reach it, office timings</td></tr>
                        <tr><th scope="row">About and faculty</th><td>Parents</td><td>Affiliation, years of operation, leadership, who writes or checks the content</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Write each in plain text a phone can read. Google asks whether it is "self-evident to your visitors who authored your content", so name the principal, the head of department or the admissions office on the page that speaks for them. In practice, to see when people search for your admissions pages, open the performance report in Search Console and compare your queries month by month over the last 12 months before you plan the year's updates.</p>

            <h2 id="business-profile">How should each campus use Google Business Profile?</h2>
            <p>Your Google Business Profile is the card people see in Google Maps and in the local results. Google's guidelines say: "Do not create more than one page for each location of your business", and "all locations must have the same name unless" the real-world name varies by location (<a href="https://support.google.com/business/answer/3038177?hl=en" target="_blank" rel="noopener noreferrer">Google Business Profile Help, guidelines for representing your business</a>). In practice, one profile per campus, each with its own address and phone number.</p>
            <ul>
                <li><strong>Use the real name.</strong> The guidelines say your name "should reflect your business's real-world name" and that "including unnecessary information in your business name isn't permitted". No "Best CBSE school in Barrackpore" in the name field.</li>
                <li><strong>Give a precise address.</strong> The guidelines ask for "a precise, accurate address and/or service area". Pick the closest category and "use as few categories as possible".</li>
                <li><strong>Link the right page.</strong> Google asks for "a website that represents your individual business location", so link each campus profile to that campus's page, not only a homepage that mentions all of them.</li>
                <li><strong>Mind the hours field.</strong> The same page says certain businesses "shouldn't provide hours", including "those with varied hours (like schedules for different types of activities, including showtimes, worship services, or classes)", and its list of examples includes "Schools and universities". If your timings vary by batch or class, put them on your website instead.</li>
                <li><strong>Departments are separate.</strong> Google lets "publicly-facing departments that operate as distinct entities" have their own page, with a name different from the main business and "distinct categories". Google adds that "typically such departments have a separate customer entrance". In our reading, a class or a course is not a department, so do not make a profile for each.</li>
            </ul>
            <p>Our <Link to="/blogs/google-business-profile-guide">Google Business Profile guide</Link> covers verification and fixing duplicates, and our <Link to="/blogs/local-seo-audit">local SEO audit checklist</Link> covers consistency across other directories. According to <a href="https://support.google.com/business/answer/7091?hl=en" target="_blank" rel="noopener noreferrer">Google Business Profile Help on local ranking</a>, local results are mainly based on relevance, distance and popularity, and nobody can buy a better place:</p>
            <blockquote cite="https://support.google.com/business/answer/7091?hl=en">
                <p>"There's no way to request or pay for a better local ranking on Google."</p>
                <p><cite>Google Business Profile Help</cite>, <a href="https://support.google.com/business/answer/7091?hl=en" target="_blank" rel="noopener noreferrer">Tips to improve your local ranking on Google</a></p>
            </blockquote>

            <h2 id="titles-urls">How should we write titles, descriptions and URLs?</h2>
            <p>A page title should be "unique to the page, clear and concise, and accurately describes the contents of the page" (<a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener noreferrer">Google's SEO starter guide</a>, checked in December 2026). Google also says to "avoid repeated or boilerplate text" in titles (<a href="https://developers.google.com/search/docs/appearance/title-link" target="_blank" rel="noopener noreferrer">Google Search Central on title links</a>). In particular, many institution sites give every page the same title, the school's name. A better set looks like this, with your own name and facts in place of the examples:</p>
            <ul>
                <li><code>Class 11 admission 2027-28 | Example School, Barrackpore</code> for the admissions page.</li>
                <li><code>JEE Main coaching: batches, timings and fees | Example Institute</code> for a course page.</li>
                <li><code>Class 12 board results 2026 | Example School</code> for the results page.</li>
            </ul>
            <p>Meta descriptions follow the same rule: Google says a good one is "short, unique to one particular page, and includes the most relevant points of the page" (same starter guide), and that "identical or similar descriptions on every page of a site aren't helpful" (<a href="https://developers.google.com/search/docs/appearance/snippet" target="_blank" rel="noopener noreferrer">Google Search Central on snippets</a>).</p>
            <p>For URLs, Google says to "include words in the URL that may be useful for users", and a URL "that only contains random identifiers is less helpful". <code>/admissions/class-11</code> beats <code>/page.php?id=47</code>. Link between your own pages with descriptive anchor text, for example "Class 11 admission steps", never "click here".</p>

            <h2 id="structured-data">Does structured data help a school?</h2>
            <p>It helps Google read your details, but it does not promise a rich result. Google says Organization markup "can help Google better understand your organization's administrative details", has "no required properties", and recommends properties such as <code>name</code>, <code>url</code>, <code>logo</code>, <code>address</code> and <code>contactPoint</code>, along with "the most specific schema.org subtype" that fits (<a href="https://developers.google.com/search/docs/appearance/structured-data/organization" target="_blank" rel="noopener noreferrer">Google Search Central on Organization structured data</a>). Schema.org lists <a href="https://schema.org/School" target="_blank" rel="noopener noreferrer">School</a> as a type under <a href="https://schema.org/EducationalOrganization" target="_blank" rel="noopener noreferrer">EducationalOrganization</a>, with <code>CollegeOrUniversity</code>, <code>HighSchool</code> and <code>Preschool</code> beside it, so a school can use the type that matches it. Its homepage should also say the same name and address as its Business Profile.</p>
            <p>Coaching institutes with several courses can look at Google's course list markup. Its rules, as of December 2026: "You must mark up at least three courses", and you must add carousel markup to a summary page (<a href="https://developers.google.com/search/docs/appearance/structured-data/course" target="_blank" rel="noopener noreferrer">Google Search Central on course list structured data</a>). However, the page adds that "Google does not guarantee that features that consume structured data will show up in search results". Build the course pages first, then add the markup. Our <Link to="/blogs/technical-seo-checklist">technical SEO checklist</Link> shows how to test it.</p>

            <h2 id="languages">Should we publish pages in Bengali or Hindi?</h2>
            <p>Only if you will keep them complete. Although some families may search in Bengali or Hindi, a page that is half translated helps nobody. As of December 2026, Google says to use hreflang when you have "multiple versions of a page for different languages or regions", and that "each language version must list itself as well as all other language versions" (<a href="https://developers.google.com/search/docs/specialty/international/localized-versions" target="_blank" rel="noopener noreferrer">Google Search Central on localized versions</a>). It also says localized versions "are only considered duplicates if the main content of the page remains untranslated".</p>
            <p>So a real Bengali admissions page, with the same fees and dates as the English one, can sit beside it with hreflang linking both. In contrast, a Bengali menu above an English page cannot. If you only publish in English, add no hreflang at all.</p>

            <h2 id="results-notices">Results and notices: web page vs PDF</h2>
            <p>Put the key facts on a web page and offer the PDF as a download. For instance, many institutions publish results and prospectuses as PDFs or photos of a noticeboard. Google lists "Adobe Portable Document Format (.pdf)" among the file types it can index (<a href="https://developers.google.com/search/docs/crawling-indexing/indexable-file-types" target="_blank" rel="noopener noreferrer">Google Search Central on indexable file types</a>), so a PDF can show up in search. However, a web page is easier to read on a phone, easier to update and easier to link to.</p>
            <p>For photos of the campus, classrooms or a notice, according to Google's image guide, alt text is "the most important attribute" for image metadata, and stuffing it with keywords looks like spam (<a href="https://developers.google.com/search/docs/appearance/google-images" target="_blank" rel="noopener noreferrer">Google Search Central on image SEO</a>). Describe the picture in 1 sentence. For results, show pass rates and the toppers who agreed to be named; that is our advice, not a Google rule, but a child's name and marks do not belong on a public page without the family's consent.</p>

            <h2 id="reviews">How do reviews work for institutions?</h2>
            <p>Reviews help your local ranking, and Google's rules on asking for them are strict. Google says "more reviews and positive ratings can help your business's local ranking" (<a href="https://support.google.com/business/answer/7091?hl=en" target="_blank" rel="noopener noreferrer">Google Business Profile Help on local ranking</a>).</p>
            <p>Its content policy bans reviews posted in exchange for payment, discounts or free goods or services, and bars merchants who "selectively solicit positive reviews", who "require or pressure users to leave ratings" or who ask that "specific content be included" (<a href="https://support.google.com/contributionpolicy/answer/7400114?hl=en" target="_blank" rel="noopener noreferrer">Google Maps prohibited and restricted content policy</a>). Business Profile Help adds that offering incentives like "free or discounted goods or services" for reviews is "strictly prohibited" (<a href="https://support.google.com/business/answer/3474122?hl=en" target="_blank" rel="noopener noreferrer">Google Business Profile Help on reviews</a>).</p>
            <blockquote cite="https://support.google.com/contributionpolicy/answer/7400114?hl=en">
                <p>"We do not allow merchants to: Offer incentives ... in exchange for posting any review or revision or removal of a negative review. Discourage or prohibit negative reviews, or selectively solicit positive reviews from customers"</p>
                <p><cite>Google Maps</cite>, <a href="https://support.google.com/contributionpolicy/answer/7400114?hl=en" target="_blank" rel="noopener noreferrer">Prohibited and restricted content policy</a></p>
            </blockquote>
            <p>For a school that rules out a fee discount, a free test series or an entry in a lucky draw for a review. It also rules out the principal telling staff to post a certain number. The policy names "a conflict of interest" including "current or former employment" as a reason to remove content. As a result, staff reviews are a poor idea.</p>
            <p>What you can do: ask every family and student, not just the happy ones, to leave a review and share your review link or QR code. Google says "you can ask customers to visit a Google link or scan a QR code". As a matter of best practice, reply to every review, and keep personal details out of your replies.</p>

            <h2 id="speed-phones">Does site speed matter for a school website?</h2>
            <p>It matters, within limits. Google says "Core Web Vitals are used by our ranking systems", and also that good scores do not guarantee a top position (<a href="https://developers.google.com/search/docs/appearance/page-experience" target="_blank" rel="noopener noreferrer">Google Search Central on page experience</a>). A fee page that is slow on a phone is a poor first impression. Large gallery photos, a video on the homepage and a slider of banners are common causes of slow pages on any site. Our <Link to="/blogs/core-web-vitals-explained">Core Web Vitals guide</Link> explains how to read your scores, and <Link to="/tools/rankguru">RankGuru</Link> checks the titles, descriptions and headings of a page for free.</p>
            <p>Check for accidental blocks too. A <code>noindex</code> rule makes Google "drop that page entirely from Google Search results", and if robots.txt blocks the page, Google never sees that rule, so the page can still appear in results (<a href="https://developers.google.com/search/docs/crawling-indexing/block-indexing" target="_blank" rel="noopener noreferrer">Google Search Central on blocking indexing</a>). Admission pages built on a test site and then copied to the live one can arrive with <code>noindex</code> still set.</p>

            <h2 id="locality-pages">Should a coaching institute make a page for every locality?</h2>
            <p>No, only for a real centre. Pages for "coaching in Salt Lake", "coaching in Dum Dum" and "coaching in Barrackpore" that differ only in the place name are the thing Google's spam policies warn against. They list "having multiple domain names or pages targeted at specific regions or cities that funnel users to one page" as doorway abuse (<a href="https://developers.google.com/search/docs/essentials/spam-policies" target="_blank" rel="noopener noreferrer">Google Search spam policies</a>). A page for a real centre with its own address, batches and teachers is fine. A page that exists only to catch a search is not.</p>

            <h2 id="first-month">What should we do in the first month?</h2>
            <p>Fix what parents see first: your search results on a phone, each campus profile, and the pages for fees and admissions. In this order:</p>
            <ol>
                <li>Search your own institution and its main courses on a phone. Note what appears, and what a parent would see first.</li>
                <li>Claim or fix each campus's Google Business Profile: name, address, phone, category, website link.</li>
                <li>If there is no website, plan one with the pages in the table above. Our guide to <Link to="/blogs/website-cost-india">what a website costs in India</Link> sets out the yearly costs, and a <Link to="/services/website-design-development">website design and development</Link> brief should list those pages.</li>
                <li>Give every page a unique title and description, and move fees and dates out of images into text.</li>
                <li>Add a review link to your admissions desk, your receipts and your WhatsApp reply, with no incentive attached.</li>
                <li>Run a check on the homepage and the admissions page, then read the performance report in Search Console by month. Our <Link to="/blogs/free-seo-audit-how-it-works">free SEO audit</Link> reads a site the same way.</li>
            </ol>
            <p>A Kolkata institution can see how we approach local search in the city on our page about <Link to="/locations/india/west-bengal/kolkata/seo">SEO in Kolkata</Link>.</p>

            <h2 id="methodology">Our methodology</h2>
            <p>This guide rests on Google's own documentation and one check of our own. On 30 October 2026 we checked 901 open businesses on Google Maps in Kolkata, up to 70 per kind of business, and recorded whether each profile listed a website. For the 42 working coaching centre homepages we also ran PageSpeed Insights and looked for local business structured data. The full method is in our <Link to="/blogs/kolkata-small-business-websites">Kolkata website study</Link>. On 5 December 2026 we read every Google page quoted here again. Google's local ranking page now sums up its factors as relevance, distance and popularity, and still heads the third section "Prominence", so we updated our wording.</p>

            <h3 id="limitations">Limitations of this guide</h3>
            <p>Our counts cover Kolkata only and 1 day of listings, 30 October 2026. A school that has a website but never added it to its profile counts as having none. That said, Google does not publish how it weighs its ranking factors, so nothing here promises a position. And our advice on naming students is our own view, not legal advice.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="need-website">Does a school need a website if it has a Google Business Profile?</h3>
            <p>Yes, if it wants the profile to send parents somewhere useful. Google asks for a website that represents each business location, and a profile with no site leaves fees and admission steps unanswered. In our Kolkata check, 50 of 70 school profiles listed no website.</p>
            <h3 id="pay-for-ranking">Can a school pay Google for a better local ranking?</h3>
            <p>No. Google Business Profile Help says there is no way to request or pay for a better local ranking. Local results depend mainly on relevance, distance and how well known the business is, which reviews and links to your site feed into.</p>
            <h3 id="profile-per-batch">Should every coaching batch get its own Business Profile?</h3>
            <p>No. Google allows one profile per location, plus departments that operate as distinct entities, typically with their own entrance. A batch, class or course is none of those, so it belongs on a page of your website, not in a separate profile.</p>
            <h3 id="discount-for-review">Can we offer a fee discount for a Google review?</h3>
            <p>No. Google's Maps policy bans incentives such as payment, discounts or free goods and services in exchange for a review. You may ask every family and student for a review and share a Google review link or QR code, with nothing offered in return.</p>
            <h3 id="hreflang-needed">Do we need hreflang for a Bengali version of our site?</h3>
            <p>Only once a complete Bengali version exists. Google says each language version must list itself and every other version. A site that publishes only in English should add no hreflang, and a half-translated page helps neither parents nor search engines.</p>

            <p>None of this needs a large budget. It needs someone at the institution who keeps the facts current each admission cycle and replies to reviews. If you want help, <Link to="/services/seo-services">our SEO team</Link> can start with an audit of what you have.</p>
        </>
    );
}
`;export{e as default};