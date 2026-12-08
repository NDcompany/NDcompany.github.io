var e=`import { Link } from 'react-router-dom';
import { Callout, Code, Figure } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>To add restaurant schema markup to your website, write a short block of JSON-LD code that uses the Restaurant type from schema.org, fill in at least your name and address, add your hours, cuisine, price range and menu link, paste it into the page it describes and test it with Google's Rich Results Test. Restaurant schema markup is code that tells search engines the facts about a restaurant in a form they read without guessing. Below we build one for a made-up restaurant, step by step, and show the full code.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>Google requires only two properties for a local business: its name and its address. Everything else is recommended.</li>
                    <li>Use the most specific type that fits, such as Restaurant, CafeOrCoffeeShop or BarOrPub, not the general LocalBusiness.</li>
                    <li>Hours past midnight go in one entry, such as 12:00 to 01:00, and a closed day is written as 00:00 to 00:00.</li>
                    <li>Google does not promise to show anything from the markup. It must match what visitors see on the page.</li>
                </ul>
            </Callout>

            <p>This guide is for restaurant, cafe and bar owners and the people who build their sites. You do not need to write code: our free <Link to="/tools/restaurant-schema-generator">restaurant schema generator</Link> writes it from a form, and this post explains each choice so you know what you are pasting. The example restaurant, Example Fish Kitchen in Barrackpore, does not exist. We made it up on 1 December 2026 to show every field.</p>

            <h2 id="what-it-is">What restaurant schema markup is and what Google does with it</h2>
            <p>Schema markup is a shared vocabulary, kept at schema.org, for describing things on a web page in a way machines can read. JSON-LD is the format <a href="https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data" target="_blank" rel="noopener noreferrer">Google's introduction to structured data</a> recommends: a block of code inside a <code>script</code> tag that visitors never see. For a restaurant, the markup says what kind of place it is, where it is, when it opens and what it serves. Google can use those facts in local results and in its knowledge of your business, and it asks for the most precise type that fits. According to <a href="https://developers.google.com/search/docs/appearance/structured-data/local-business" target="_blank" rel="noopener noreferrer">Google's local business structured data guide</a>:</p>
            <blockquote cite="https://developers.google.com/search/docs/appearance/structured-data/local-business">
                <p>"Use the most specific LocalBusiness sub-type possible; for example, Restaurant, DaySpa, HealthClub, and so on."</p>
                <p><cite>Google Search Central</cite>, <a href="https://developers.google.com/search/docs/appearance/structured-data/local-business" target="_blank" rel="noopener noreferrer">Local business (LocalBusiness) structured data</a>.</p>
            </blockquote>
            <p>Markup is not a ranking trick, and it does not buy you a special result. According to <a href="https://developers.google.com/search/docs/appearance/structured-data/sd-policies" target="_blank" rel="noopener noreferrer">Google's general structured data guidelines</a>, even correct code may show nothing:</p>
            <blockquote cite="https://developers.google.com/search/docs/appearance/structured-data/sd-policies">
                <p>"Important: Google does not guarantee that your structured data will show up in search results, even if your page is marked up correctly according to the Rich Results Test."</p>
                <p><cite>Google Search Central</cite>, <a href="https://developers.google.com/search/docs/appearance/structured-data/sd-policies" target="_blank" rel="noopener noreferrer">General structured data guidelines</a>.</p>
            </blockquote>
            <p>So treat it as a way to state your facts once, clearly, in the same words as your page and your Google Business Profile. Our <Link to="/blogs/google-business-profile-guide">Google Business Profile guide</Link> covers the profile, which matters more for the map results, although markup still helps Google read your page. For example, a clear name and address leaves it less to guess.</p>

            <h2 id="what-to-include">What to include in restaurant schema markup</h2>
            <p>Google splits the properties into required and recommended. The table lists the ones that matter for a food place, with Google's own rules from its local business guide (updated 8 September 2026).</p>
            <div className="blog-table" role="region" aria-label="Restaurant schema properties" tabIndex={0}>
                <table>
                    <caption>Restaurant schema properties and Google's rules, from Google's local business guide</caption>
                    <thead>
                        <tr><th scope="col">Property</th><th scope="col">Google says</th><th scope="col">Notes</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">name</th><td>Required</td><td>The name customers know, as on your signboard</td></tr>
                        <tr><th scope="row">address</th><td>Required</td><td>Include as many parts as you can: street, city, region, postal code, country</td></tr>
                        <tr><th scope="row">telephone</th><td>Recommended</td><td>With the country and area code</td></tr>
                        <tr><th scope="row">openingHoursSpecification</th><td>Recommended</td><td>One entry per set of days with the same hours</td></tr>
                        <tr><th scope="row">priceRange</th><td>Recommended</td><td>Under 100 characters, or Google shows none</td></tr>
                        <tr><th scope="row">servesCuisine</th><td>Recommended</td><td>The kinds of food you serve</td></tr>
                        <tr><th scope="row">menu</th><td>Recommended for food places</td><td>The full address of your menu page</td></tr>
                        <tr><th scope="row">geo</th><td>Recommended</td><td>Latitude and longitude to at least 5 decimal places</td></tr>
                        <tr><th scope="row">url</th><td>Recommended</td><td>The page for this location</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Photos also count. The generator reminds you that Google needs at least one image to show a business in its restaurant carousel, so add the addresses of a few real photos of the food, the room or the front.</p>

            <h2 id="how-to-add">How to add restaurant schema markup, step by step</h2>
            <ol>
                <li>Open the <Link to="/tools/restaurant-schema-generator">restaurant schema generator</Link> and pick the type: restaurant, cafe, bar, bakery or another local business.</li>
                <li>Fill in the name and the full address exactly as they appear on your site and your Business Profile.</li>
                <li>Add the phone with its country code, a price range such as ₹₹ or $$, your cuisines and the link to your menu page.</li>
                <li>Set the hours in groups of days that share the same times. Use one row for hours past midnight and tick Closed all day for days you shut.</li>
                <li>Read the list under the code: anything Google requires is marked, and so is anything it recommends that you left out.</li>
                <li>Copy the code into the page it describes, usually the homepage or the contact page. On WordPress, Wix, Squarespace or Shopify, use the setting or plugin that adds custom code to one page.</li>
                <li>Test the live page in Google's Rich Results Test, then ask Search Console to crawl it again.</li>
            </ol>

            <h2 id="worked-example">Worked example: a made-up restaurant</h2>
            <p>The screenshots show each part of the form as we filled it in.</p>
            <p>Example Fish Kitchen is our invention: a Bengali fish restaurant at 12 Example Road, Barrackpore, open 12:00 to 23:00 from Tuesday to Thursday and on Sunday, 12:00 to 01:00 on Friday and Saturday, and closed on Monday. We used example.com addresses and left out the phone and coordinates on purpose, because any number or map point we invented could belong to a real person or place.</p>
            <Figure
                src="/assets/blog/restaurant-schema-markup/restaurant-schema-generator-basics-address.webp"
                width={1000}
                height={544}
                copies={[480, 640]}
                alt="The Basics and Address parts of the restaurant schema generator filled in for Example Fish Kitchen, a made-up restaurant: marks show 1 the business name box, 2 the price range box holding two rupee signs, 3 the street address box holding 12 Example Road and 4 the country box holding IN, with Barrackpore, West Bengal and 700120 in the city, region and postal code boxes"
                caption="Steps 2 and 3 for our made-up restaurant. The name (1), the price range (2), the street address (3) and the two-letter country code (4), typed as they would appear on the restaurant's own page."
            />
            <Figure
                src="/assets/blog/restaurant-schema-markup/restaurant-schema-generator-hours-annotated.webp"
                width={1000}
                height={941}
                copies={[480, 640]}
                alt="The Food details and Opening hours parts of the restaurant schema generator for Example Fish Kitchen: marks show 1 the cuisines box holding Bengali and Seafood, 2 the first day group, Tuesday, Wednesday, Thursday and Sunday, opening at 12:00 PM and closing at 11:00 PM, 3 the second group, Friday and Saturday, opening at 12:00 PM and closing at 01:00 AM, and 4 the third group, Monday, ticked Closed all day"
                caption="Step 4. Days that share the same hours go in one group (2). Hours past midnight stay in one row, so Friday and Saturday close at 01:00 (3), and a day the restaurant shuts is ticked Closed all day (4)."
            />
            <Figure
                src="/assets/blog/restaurant-schema-markup/restaurant-schema-generator-copy-code-checks.webp"
                width={1000}
                height={379}
                copies={[480, 640]}
                alt="The end of the restaurant schema generator: marks show 1 the top of the generated JSON-LD code, 2 the Copy code button, and 3 the Google recommends box listing three details still missing, a photo, a phone number and coordinates"
                caption="Steps 5 and 6. The code (1) updates as you type, Copy code (2) copies it with its script tag, and the Google recommends box (3) lists what is still missing."
            />
            <p>This is the full code the generator wrote. The <code>script</code> tag around it is part of what you paste:</p>
            <Code lang="html" title="Restaurant schema markup for Example Fish Kitchen, a made-up example">{\`<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": "https://example.com/#business",
  "url": "https://example.com/",
  "name": "Example Fish Kitchen",
  "description": "A made-up Bengali fish restaurant, used as an example.",
  "priceRange": "₹₹",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "12 Example Road",
    "addressLocality": "Barrackpore",
    "addressRegion": "West Bengal",
    "postalCode": "700120",
    "addressCountry": "IN"
  },
  "servesCuisine": ["Bengali", "Seafood"],
  "menu": "https://example.com/menu",
  "acceptsReservations": true,
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Tuesday", "Wednesday", "Thursday", "Sunday"],
      "opens": "12:00",
      "closes": "23:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Saturday", "Friday"],
      "opens": "12:00",
      "closes": "01:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Monday",
      "opens": "00:00",
      "closes": "00:00"
    }
  ]
}
<\/script>\`}</Code>
            <h3 id="late-nights">Late nights and closed days</h3>
            <p>The weekend entry closes at 01:00, after it opens at 12:00. That looks wrong but is what Google asks for: its guide says hours past midnight go in a single entry, not split across two days. The Monday entry opens and closes at 00:00, which is Google's way of saying closed all day. Leaving Monday out would only mean "no hours given", not "closed".</p>
            <h3 id="what-was-left">What the generator still asked for</h3>
            <p>Under the code, the generator listed three recommended details we had left out: a photo, a phone number and coordinates. For a real restaurant we would fill all three. Required details were complete, so the code was valid as it stood. In particular, the photo matters, because the carousel needs one.</p>
            <Figure
                src="/assets/blog/restaurant-schema-markup/schema-checks.webp"
                width={1100}
                height={144}
                copies={[480, 640]}
                alt="The generator's list of details Google recommends for the made-up restaurant: at least one photo, a phone number with country and area code, and latitude and longitude"
                caption="Recommendations the generator listed for the example. Google requires none of them, but recommends all three."
            />

            <h2 id="restaurant-vs-localbusiness">Restaurant vs LocalBusiness, and menu vs hasMenu</h2>
            <p>Two choices confuse people, because different sources answer them differently.</p>
            <div className="blog-table" role="region" aria-label="Restaurant vs LocalBusiness and menu vs hasMenu" tabIndex={0}>
                <table>
                    <caption>Two schema choices for a restaurant, from Google's guide and schema.org</caption>
                    <thead>
                        <tr><th scope="col">Choice</th><th scope="col">What to use</th><th scope="col">Why</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Restaurant vs LocalBusiness</th><td>Restaurant, or CafeOrCoffeeShop, BarOrPub or Bakery</td><td>Google asks for the most specific type; LocalBusiness only when no food type fits</td></tr>
                        <tr><th scope="row">menu vs hasMenu</th><td>menu, with the full address of your menu page</td><td>Google's guide names menu; schema.org lists hasMenu as its newer name</td></tr>
                    </tbody>
                </table>
            </div>
            <p>On the second point, according to <a href="https://schema.org/menu" target="_blank" rel="noopener noreferrer">schema.org's page for menu</a>, the term has been superseded by <a href="https://schema.org/hasMenu" target="_blank" rel="noopener noreferrer">hasMenu</a>, with the same meaning. Google's guide still lists <code>menu</code> as the property it reads for food places, so the generator writes <code>menu</code>. Because both describe the same thing, it is safe either way.</p>

            <h2 id="mistakes">Mistakes that make markup useless</h2>
            <ul>
                <li>Markup that does not match the page. Google's guidelines say not to mark up content that is not visible to readers, so the hours and address in the code must also be on the page.</li>
                <li>Old hours. When the hours change for a festival season or for good, change the markup with the page and the Business Profile.</li>
                <li>A price range written as a sentence. Keep it short, such as ₹₹ or ₹300 to ₹600 per person.</li>
                <li>The same restaurant code on every page of a chain. Each branch needs its own page and its own markup.</li>
                <li>A menu that is only a photo. A PDF works as the link, but a menu written as text on a page is easier for search engines and screen readers.</li>
            </ul>
            <p>Markup is one small part of being found, and it carries a small trade-off: when your hours change, the code must change too. That said, for the rest, see our <Link to="/blogs/local-seo-audit">local SEO audit checklist</Link>, our <Link to="/blogs/restaurant-ad-ideas">restaurant ad examples</Link> for paid reach and our <Link to="/blogs/food-restaurant-logo-ideas">food logo ideas</Link> for the brand. If you would rather hand it all over, our page on <Link to="/restaurant-marketing">restaurant marketing and branding</Link> shows what we do for food businesses, and our <Link to="/services/seo-services">SEO service</Link> includes structured data.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-stars">Will schema markup give my restaurant stars in Google?</h3>
            <p>No. <a href="https://developers.google.com/search/docs/appearance/structured-data/review-snippet" target="_blank" rel="noopener noreferrer">Google's review snippet rules</a> do not allow self-serving reviews, which a business marks up about itself. Stars in local results come from Google reviews on your Business Profile. Markup states your facts, and Google decides what to show.</p>
            <h3 id="q-where">Where do I put restaurant schema markup?</h3>
            <p>In the page it describes, usually the homepage or contact page, inside the head or the body. On a site builder, use the option that adds custom code to one page. A chain should put each branch's markup on that branch's own page.</p>
            <h3 id="q-delivery-menu">Can I link my delivery app menu as the menu?</h3>
            <p>You can, but a menu page on your own site is better. Google's guide asks for the full address of the menu, and a page you control stays correct when a delivery app changes its links or drops your listing.</p>
            <h3 id="q-test">How do I test my schema markup?</h3>
            <p>Paste the page address into Google's Rich Results Test, which shows whether Google can read the markup and lists any errors. The Schema Markup Validator checks it against schema.org. Then use URL Inspection in Search Console to ask Google to crawl the page again.</p>
            <h3 id="q-wordpress">Do I need a plugin to add schema on WordPress?</h3>
            <p>No. You can paste the JSON-LD into a custom HTML block or a header code setting for that page. An SEO plugin can write it for you too. Use one or the other, not both, or the page may describe the restaurant twice.</p>

            <h2 id="methodology">Our methodology</h2>
            <p>We built the made-up restaurant in our restaurant schema generator in Chrome on Windows on 1 December 2026 and copied its output unchanged, apart from putting the cuisine and day lists on one line. Every rule quoted comes from Google's local business guide (updated 8 September 2026), Google's general structured data guidelines (updated 10 July 2026) and schema.org version 30.1, all read on 1 December 2026.</p>
            <h3 id="limitations">Limitations of this guide</h3>
            <p>The example is invented, so it shows the code, not what Google did with it: a made-up restaurant has no real page for Google to crawl. Google changes what it shows from structured data without notice, and its restaurant results also depend on the Business Profile, reviews and distance, which markup does not touch.</p>
        </>
    );
}
`;export{e as default};