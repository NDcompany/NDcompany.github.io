var e=`import { Link } from 'react-router-dom';
import { Callout, Chart, Code } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>An SEO check in GitHub Actions is a job that fetches or crawls your site after each build or deploy and exits with a non-zero code when it finds a problem bad enough to block the release, such as a <code>noindex</code> tag on a page that should rank or a canonical pointing at the wrong address. GitHub marks the run as failed, so the mistake stops at the pull request instead of reaching Google. We set one up for ndcompany.in with our open-source crawler and ran it three times on GitHub's own runners: it crawled about 2,440 addresses in under two and a half minutes each time, passed twice and failed once, for a reason worth knowing before you set yours up.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>Our three runs on GitHub's standard Linux runner crawled 2,441 to 2,445 addresses of ndcompany.in in 83 to 138 seconds, and each whole job took 1 minute 29 seconds to 2 minutes 24 seconds.</li>
                    <li>Failing on every high-priority finding broke the build on the first try, because of 16 query-string copies of two pages. Failing only on findings that are new since the last passing crawl gave 0 new issues and a green build.</li>
                    <li>Outside sites made the results noisy: 83 external links answered 403 to the GitHub runner, against 35 from our own connection, and between two runs 5 external warnings appeared and 4 went away.</li>
                    <li>Hard fails should be the few problems that cost rankings at once: a key page that stops answering 200, a <code>noindex</code> it should not carry, a wrong canonical, or a robots.txt that blocks the site. Everything else belongs in the report.</li>
                    <li>A 20-line shell script covers your most important pages with nothing to install. A crawler covers the rest of the site.</li>
                </ul>
            </Callout>

            <p>This guide is for developers and technical SEOs who ship sites through GitHub. It covers what the check should catch, a script you can paste today, a full-site crawl in a workflow, how to stop the job failing on problems you already know about, and what our own runs showed. If your site is built for you by an agency, the same check works as a condition of every handover; our <Link to="/services/website-design-development">website design and development</Link> team runs it on the sites we build.</p>

            <h2 id="what-to-catch">What an SEO check in CI should catch</h2>
            <p>Most SEO damage from a deploy comes from a handful of changes that look harmless in code review: a template that adds <code>noindex</code> to every page because a staging setting leaked into production, a canonical tag built from the wrong variable, a renamed route with no redirect, or a robots.txt copied from a test server. Each of these can take pages out of Google within days, and none shows up as a broken page in a browser. According to <a href="https://developers.google.com/search/docs/crawling-indexing/block-indexing" target="_blank" rel="noopener noreferrer">Google's documentation on blocking indexing</a>, the effect of a stray tag is total:</p>
            <blockquote cite="https://developers.google.com/search/docs/crawling-indexing/block-indexing">
                <p>"Google will drop that page entirely from Google Search results, regardless of whether other sites link to it."</p>
                <p><cite>Google Search Central</cite>, <a href="https://developers.google.com/search/docs/crawling-indexing/block-indexing" target="_blank" rel="noopener noreferrer">Block Search indexing with noindex</a>.</p>
            </blockquote>
            <p>So the check has two jobs. It must stop the release on the few problems that cost traffic at once, and it must report everything else without blocking anyone. A check that fails on every missing alt text gets switched off within a week. This is the split we use:</p>
            <div className="blog-table" role="region" aria-label="SEO checks for a deploy pipeline" tabIndex={0}>
                <table>
                    <caption>Which SEO problems should fail a build, and which only belong in the report</caption>
                    <thead>
                        <tr><th scope="col">Check</th><th scope="col">Why it matters</th><th scope="col">Fail the build?</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Key pages answer 200</th><td>A 404 or 5xx on the homepage or a top landing page loses its traffic</td><td>Yes</td></tr>
                        <tr><th scope="row"><code>noindex</code> in a meta tag or an <code>X-Robots-Tag</code> header</th><td>The page leaves Google's results</td><td>Yes, on pages meant to rank</td></tr>
                        <tr><th scope="row">Canonical points at the page itself</th><td>A wrong canonical asks Google to index another address instead</td><td>Yes, on key pages</td></tr>
                        <tr><th scope="row">robots.txt does not block the site</th><td>A <code>Disallow: /</code> stops crawling of everything</td><td>Yes</td></tr>
                        <tr><th scope="row">Broken internal links and redirect chains</th><td>Wasted crawling and dead ends for visitors</td><td>Only new ones</td></tr>
                        <tr><th scope="row">hreflang return links</th><td>Language versions that do not point to each other are ignored</td><td>Only new ones</td></tr>
                        <tr><th scope="row">Titles, descriptions, alt text, page weight</th><td>Quality and click-through, not indexing</td><td>No, report only</td></tr>
                        <tr><th scope="row">External links</th><td>Other sites change without telling you</td><td>No, report only</td></tr>
                    </tbody>
                </table>
            </div>
            <p>According to <a href="https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls" target="_blank" rel="noopener noreferrer">Google's guide to duplicate URLs</a>, a canonical link is "a strong signal that the specified URL should become canonical", which is why a wrong one on a key page is worth a red build. Our <Link to="/blogs/technical-seo-checklist">technical SEO checklist</Link> covers the rest of these checks in more depth, outside CI.</p>

            <h2 id="shell-script">The smallest check: a shell script for your key pages</h2>
            <p>You do not need a crawler to catch the worst mistakes on the pages that matter most. This script reads a list of addresses, one per line, and fails if any of them does not answer 200, carries <code>noindex</code> in a header or a meta tag, or names a different canonical. It needs only <code>curl</code>, <code>grep</code> and bash 4 or newer, which every GitHub Linux runner has.</p>
            <Code lang="bash" title="seo-smoke.sh: fail on status, noindex or canonical problems">{\`#!/usr/bin/env bash
# Usage: ./seo-smoke.sh urls.txt   (one absolute URL per line)
fail=0
mapfile -t urls < "$1"
for url in "\\\${urls[@]}"; do
  [ -z "$url" ] && continue
  headers=$(mktemp); body=$(mktemp)
  code=$(curl -sS -L -o "$body" -D "$headers" -w '%{http_code}' -A 'seo-smoke/1.0' "$url")
  problems=""
  [ "$code" = 200 ] || problems="$problems status=$code;"
  grep -qi '^x-robots-tag:.*noindex' "$headers" && problems="$problems noindex header;"
  grep -qiE '<meta[^>]+name="robots"[^>]+noindex' "$body" && problems="$problems noindex meta;"
  canonical=$(grep -oiE '<link[^>]+rel="canonical"[^>]*>' "$body" | grep -oiE 'href="[^"]+"' | head -1 | cut -d'"' -f2)
  [ "$canonical" = "$url" ] || problems="$problems canonical=\\\${canonical:-missing};"
  if [ -n "$problems" ]; then echo "FAIL $url:$problems"; fail=1; else echo "ok   $url"; fi
  rm -f "$headers" "$body"
done
exit $fail\`}</Code>
            <p>We ran it against five addresses on our own site. Three passed. The other two failed, for different reasons:</p>
            <Code title="Output on ndcompany.in">{\`ok   https://ndcompany.in/
ok   https://ndcompany.in/services
ok   https://ndcompany.in/blogs/technical-seo-checklist
FAIL https://ndcompany.in/services/: canonical=https://ndcompany.in/services;
FAIL https://ndcompany.in/no-such-page: status=404; noindex meta; canonical=missing;\`}</Code>
            <p>The missing page failed for the right reasons. The trailing-slash address failed although our site is doing the right thing: <code>/services/</code> serves the same page and names <code>/services</code> as its canonical. The lesson is to list each page by its canonical address, the one in your sitemap, never a variant. The regular expressions are deliberately simple and expect <code>rel</code> before <code>href</code>; if your templates order attributes differently, parse the HTML properly instead. Add the script to any workflow as one step, <code>bash seo-smoke.sh urls.txt</code>, after your deploy to a preview address.</p>

            <h2 id="full-crawl">Crawl the whole site in GitHub Actions</h2>
            <p>A list of key pages misses the page nobody thought of: the old blog post whose template broke, or the category page that lost its canonical. For that you crawl the whole site from the start page, the way a search engine would. We use <Link to="/open-source/shoutingtoad">ShoutingToad</Link>, the free, open-source SEO crawler we publish, because it runs as a single command-line program on Linux, Mac and Windows with no account, and because version 1.0.0 has the options a pipeline needs. Its desktop app writes this workflow for you (Reports, then CI workflow); this is the version that keeps a baseline, with our address in it and the release pinned:</p>
            <Code title=".github/workflows/seo-audit.yml">{\`name: SEO audit (ShoutingToad)

on:
  push:
    branches: [main]
  schedule:
    - cron: "0 3 * * 1"
  workflow_dispatch:

jobs:
  seo-audit:
    runs-on: ubuntu-latest
    steps:
      - name: Download ShoutingToad
        run: |
          curl -fsSL -o shouting-toad.tar.gz \\\\
            https://github.com/NDcompany/ShoutingToad/releases/download/v1.0.0/shouting-toad-x86_64-unknown-linux-gnu.tar.gz
          tar -xzf shouting-toad.tar.gz
          chmod +x shouting-toad

      - name: Restore the previous crawl
        uses: actions/cache/restore@v4
        with:
          path: seo-baseline
          key: seo-baseline-\\\${{ github.run_id }}
          restore-keys: seo-baseline-

      - name: Crawl, audit and compare with the previous crawl
        run: |
          ./shouting-toad crawl "https://ndcompany.in/" --max-urls 5000 --out seo-report \\\\
            --baseline seo-baseline/crawl.shoutingtoad --fail-on-new high \\\\
            --summary-md seo-report/summary.md --badge seo-report/seo-badge.svg

      - name: Job summary
        if: always()
        run: cat seo-report/summary.md >> "$GITHUB_STEP_SUMMARY" || true

      - name: Keep this crawl as the next baseline
        if: success()
        run: mkdir -p seo-baseline && cp seo-report/crawl.shoutingtoad seo-baseline/

      - name: Save the baseline
        if: success()
        uses: actions/cache/save@v4
        with:
          path: seo-baseline
          key: seo-baseline-\\\${{ github.run_id }}

      - name: Upload report
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: seo-report
          path: seo-report\`}</Code>
            <p>The generated file downloads the latest release. We pin a version instead, so a new release with new checks never turns a build red on a day nobody changed the site; move the pin on purpose, when you have time to read what is new. The crawl exits with 0 when it passes, 2 when it finds problems at or above your threshold, and 1 when the crawl itself fails. GitHub's own rule does the rest:</p>
            <blockquote cite="https://docs.github.com/en/actions/sharing-automations/creating-actions/setting-exit-codes-for-actions">
                <p>"GitHub uses the exit code to set the action's check run status, which can be success or failure."</p>
                <p><cite>GitHub Docs</cite>, <a href="https://docs.github.com/en/actions/sharing-automations/creating-actions/setting-exit-codes-for-actions" target="_blank" rel="noopener noreferrer">Setting exit codes for actions</a>.</p>
            </blockquote>

            <h3 id="choose-threshold">Choose what fails the build</h3>
            <p>Two options decide it. <code>--fail-on high</code> (or <code>medium</code>, or <code>low</code>) fails on any finding of that priority or above, anywhere on the site. <code>--fail-on-check</code> takes the ID of one check, as listed in the report's <code>issues.csv</code>, and can be repeated, so you can fail only on the handful from the table above and leave the rest to the report. On a site you have never audited, start with the second, or with the baseline below.</p>

            <h3 id="baseline">Fail only on new problems</h3>
            <p>A site with old problems fails every run until all of them are fixed, which is how quality checks get deleted. The baseline solves that: <code>--baseline</code> compares this crawl with the last passing one, and <code>--fail-on-new high</code> fails only on high-priority findings that were not there before. The workflow keeps the last passing crawl in the Actions cache, and a missing baseline counts as the first run, so the first run always passes and sets the starting point. According to <a href="https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching" target="_blank" rel="noopener noreferrer">GitHub's caching reference</a>, GitHub removes cache entries "that have not been accessed in over 7 days", so the weekly schedule in the workflow also keeps the baseline alive on a quiet repository.</p>

            <h3 id="summary-badge">The job summary and the badge</h3>
            <p><code>--summary-md</code> writes a short Markdown report, and the workflow appends it to the run's page. According to <a href="https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-commands" target="_blank" rel="noopener noreferrer">GitHub's workflow commands reference</a>, job summaries support GitHub flavored Markdown and each step's summary is limited to 1 MiB, far more than this one needs. <code>--badge</code> writes a small SVG with the site's health score, coloured by the score, which you can commit or publish next to your README. The full reports, including <code>report.html</code> and a CSV per check, go up as a build artifact.</p>

            <h2 id="our-runs">What happened when we ran it on ndcompany.in</h2>
            <p>We pushed the workflow to a temporary branch of our site's repository on 18 December 2026 and let it run three times on GitHub's standard <code>ubuntu-latest</code> runner, crawling the live site with ShoutingToad 1.0.0 and its default six threads. The first two runs used the baseline workflow above. The third failed on any high-priority finding, to see what a strict threshold would have done.</p>
            <Chart
                type="column"
                unit=" s"
                title="Crawl time of ndcompany.in in GitHub Actions, three runs on 18 December 2026 (about 2,440 addresses each)"
                data={[
                    ['Run 1, first', 95.2],
                    ['Run 2, baseline', 137.6],
                    ['Run 3, strict', 83.3],
                ]}
                source="N&D Co. GitHub Actions runs of ShoutingToad 1.0.0 against ndcompany.in, 18 December 2026"
            />
            <p>The first run crawled 2,445 addresses in 95.2 seconds and scored 83 out of 100. It had nothing to compare with, so it passed and saved its crawl. The second restored that crawl, found 0 new issues, 5 new warnings and 4 fixed ones, all of them about external links, and passed. The third crawled 2,441 addresses in 83.3 seconds and failed with exit code 2. The three jobs took 1 minute 41 seconds, 2 minutes 24 seconds and 1 minute 29 seconds from start to finish, including the download.</p>
            <Chart
                type="bar"
                title="Findings in the first run, by type (474 checks run on 2,445 addresses)"
                data={[
                    ['Issues', 2],
                    ['Warnings', 19],
                    ['Opportunities', 23],
                ]}
                source="N&D Co. GitHub Actions run of ShoutingToad 1.0.0 against ndcompany.in, 18 December 2026"
            />
            <p>The strict run failed on a high-priority hreflang finding: 16 pages "do not link back" to the language versions they name. All 16 are filtered copies of two of our pages, such as the homepage with <code>?service=</code> on the end, which our service pages link to so the contact form opens with that service chosen. Each copy serves the same HTML as the clean page, language tags included, and names the clean page as its canonical. So the finding is accurate but low in impact: search engines fold each copy into its clean page, and the crawler's own separate warning says these pages are not canonical. A known, minor finding like this should not turn every build red, and that is what a baseline is for. We have also logged a change for ShoutingToad to rank the return-link check lower on pages that are not canonical. According to <a href="https://developers.google.com/search/docs/specialty/international/localized-versions" target="_blank" rel="noopener noreferrer">Google's hreflang guidelines</a>, "if two pages don't both point to each other, the tags will be ignored", which makes the check worth having on real language versions. Read our <Link to="/blogs/multilingual-website-mistakes">multilingual website mistakes</Link> guide for those.</p>
            <p>The other issue was real. 16 pages, our study posts and the research page, carried a Dataset node for our data archive with a name but no description, and <a href="https://developers.google.com/search/docs/appearance/structured-data/dataset" target="_blank" rel="noopener noreferrer">Google's Dataset documentation</a> lists the description as required. We added one. The node had gone in the same week, and none of our other checks had flagged it.</p>

            <h2 id="preview-vs-production">Preview vs production: where to point the check</h2>
            <p>Our runs crawled the live site, which tells you about a problem after it has shipped. To stop it before, crawl the preview or staging address your deploy creates, then promote the build only if the job passes. If your host posts a deployment status to GitHub when a preview is ready, a workflow can start on that event and read the preview address from it. Two settings on the preview need care: preview sites usually send <code>noindex</code> on purpose, so turn that check off there or expect it, and a password-protected preview needs a token the crawler can send. Run the full crawl on production once a week as well, to catch what changed outside your code, such as an expired redirect or a plugin update.</p>

            <h2 id="false-failures">False failures and how to avoid them</h2>
            <p>Nearly all the noise in our runs came from other people's servers. 83 external links answered 403 Forbidden to the GitHub runner, against 35 when we crawled the same site from our own connection, most likely because many sites refuse traffic that comes from a data centre. A few answered 429 Too Many Requests. Between two runs a few minutes apart, 5 external warnings appeared and 4 vanished, with no change on our side. That is why we keep external links out of the pass or fail decision in our own setup: the job reports them, and we look at them by hand once a month, as our <Link to="/blogs/find-broken-links">guide to finding broken links</Link> describes.</p>
            <p>The second source of trouble is time. On an evening when our connection could not reach GitHub, a trial crawl from our own machine took 43 minutes instead of a few, because 217 external links each waited out their timeout. A runner on a good network will not see that often, but a host that stops answering can stretch any job. Set a job timeout in the workflow, lower the crawler's request timeout with <code>--timeout</code>, or skip external links in CI with <code>--no-external</code> and check them in a separate weekly job. Keep the crawler's user agent honest and its pace polite on any site you do not own; never try to get past a bot check.</p>

            <h2 id="faq">Questions people ask</h2>
            <h3 id="faq-slow">Does an SEO crawl slow down the pipeline?</h3>
            <p>On our site of about 2,440 addresses, the crawl took 83 to 138 seconds on a standard runner. Run it as a separate job after the deploy, not before the build, so it never holds up the code itself; a larger site can cap the crawl with <code>--max-urls</code>.</p>
            <h3 id="faq-pr">Can the check comment on a pull request?</h3>
            <p>Yes. The <code>--summary-md</code> file is plain Markdown, so a step that posts it as a pull request comment with GitHub's command-line tool works. We kept it in the job summary, which needs no extra permissions.</p>
            <h3 id="faq-generators">Does it work with any static site generator or framework?</h3>
            <p>Yes, because it crawls the built site over HTTP, not your source code. For a JavaScript app that renders in the browser, check that the HTML the server sends contains your titles and canonicals; our guide to <Link to="/blogs/react-seo-single-page-apps">SEO for React apps</Link> explains why that matters.</p>
            <h3 id="faq-paid">Do I need a paid service or an API key?</h3>
            <p>No. The shell script and ShoutingToad both run on the runner itself, with no account and no key. According to <a href="https://docs.github.com/en/billing/managing-billing-for-your-products/managing-billing-for-github-actions/about-billing-for-github-actions" target="_blank" rel="noopener noreferrer">GitHub's billing documentation</a>, standard runners are free for public repositories; private ones use the account's included minutes.</p>

            <h2 id="methodology">Our methodology</h2>
            <p>The workflow ran on a temporary branch of our site's private repository, on GitHub's <code>ubuntu-latest</code> runner, on 18 December 2026. Each run downloaded the ShoutingToad 1.0.0 release for Linux and crawled https://ndcompany.in/ with <code>--max-urls 5000</code> and the default six threads, obeying our robots.txt. Run 1 had no cached baseline, run 2 restored run 1's crawl from the Actions cache, and run 3 used <code>--fail-on high</code> with no baseline. Crawl times and counts are the crawler's own output; job times are GitHub's start and end times for each job. The comparison from our own connection was a crawl of the same site from our own connection that evening, with a development build of the same crawler and four threads. The shell script ran from a Windows PC with Git Bash against five addresses of the live site. We kept the logs, summaries and the report of run 1.</p>

            <h2 id="limitations">Limitations of this test</h2>
            <p>These are three runs on one site of about 2,440 addresses, on one day, against production rather than a preview, so the timings tell you the order of magnitude, not what your site will take. External results depend on the runner's network and change from run to run. The findings come from one crawler's checks; a different tool would weigh some problems differently. We wrote ShoutingToad, so read this as a description of how we work, and test any crawler on your own site before you let it block a release. For a full audit of what the crawl reports, see <Link to="/blogs/crawl-website-seo-audit">how to crawl a website for an SEO audit</Link>, or ask us for a <Link to="/services/seo-services">technical SEO review</Link>.</p>
        </>
    );
}
`;export{e as default};