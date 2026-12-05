var e=`import { Link } from 'react-router-dom';
import { Callout, Chart, Figure } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>For a small organisation, workflow automation pays off most when it removes the hand-offs between people. Speeding up a single task matters less. The work that eats a small team's day is finding a record and chasing a missing document. It is telling someone what happens next and checking who is dealing with what. Put every case in one record that moves through clear stages, and those jobs shrink. We built that kind of system for Bangali Oikya Manch, a community service organisation in West Bengal. According to the organisation's own figures, it handled about 5 to 6 cases a day by hand. With the platform, a typical day reached 30 to 40, about 5 to 6.7 times as many. This post shows how we chose what to automate and what to measure. It also covers when to build software and when to buy it.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>Map one case from start to finish before you choose a tool. Count how often information changes hands. That is where the time goes.</li>
                    <li>Build around one record per case, with named stages. Then nobody has to rebuild the picture from paper, files and messages.</li>
                    <li>Measure before you change anything. Count cases finished a day, time from request to decision and how often a case comes back.</li>
                    <li>A form plus a spreadsheet, or an off-the-shelf tool, is enough for many small teams. Custom software earns its cost when the process has several roles, its own documents and its own rules.</li>
                    <li>Bangali Oikya Manch reports 5 to 6 cases a day before the platform. With it, a typical day has 30 to 40. Those are its own confirmed figures, not an audit. We do not credit the whole rise to the software.</li>
                </ul>
            </Callout>

            <h2 id="what-it-means">What does workflow automation mean for a small organisation?</h2>
            <p>Workflow automation is the practice of letting software move a piece of work from one step to the next. For example, the software records the case, tells the next person, reminds the applicant and produces the paperwork. For a large company that often means connecting big systems. For a small organisation it usually means something plainer. The team stops keeping the state of each case in people's heads, paper files and message threads. It keeps it in one place that everyone can see.</p>
            <p>The trap is the visible task, the one that is easy to point at and automate. An online form is the usual example. It looks like progress, and it does replace paper intake. In contrast, the work after the form is less visible. Once someone submits a form, the case still needs a person to review it and ask for a missing document. Someone must approve it, book a time and prepare papers. If those steps stay manual, the form only moves the pile from the desk to the inbox.</p>

            <h2 id="the-case">The case: a community organisation and its applications</h2>
            <p>Bangali Oikya Manch is a nonprofit community service organisation in Madhyamgram, West Bengal. It helps applicants through an administrative process with a lot of documents. The process includes collecting their details and documents, reviewing them, arranging appointments and preparing the supporting paperwork. Before the platform, nearly all of that happened by hand. Details went on paper and documents were sorted by hand. Appointments were arranged separately, and staff had to find a record before they could act on it.</p>
            <p>The project came to us through a referral, and we sponsored it. N&D Co. built the platform free of charge as a contribution to the work of Bangali Oikya Manch. We built an applicant portal joined to an internal case management system. We built 3 roles into it: applicants, administrators and super administrators. The <Link to="/projects/bangali-oikya-manch">full case study</Link> shows the platform in 22 screenshots.</p>
            <Chart
                type="column"
                unit=""
                title="Cases handled a day, as reported by Bangali Oikya Manch"
                data={[
                    ['Before, by hand', 6, '5 to 6'],
                    ['Typical day, after', 30, '30 to 40'],
                    ['Busiest reported day', 75, '75+'],
                ]}
                source="Bangali Oikya Manch's figures, confirmed for our case study"
                note="Each column is drawn at the cautious end of its figure: 6, the top of the old range; 30, the bottom of the typical range; 75, the floor of the reported peak."
            />
            <h2 id="our-methodology">Our methodology</h2>
            <p>Our analysis rests on the figures Bangali Oikya Manch gave us for our case study. They are cases handled a day, before the platform and with it. The organisation confirmed them together with what counts as one case. We measured nothing on its premises ourselves. We tested the platform on a test system with test records. The screenshots in our case study come from it. The multiples are our own arithmetic. The old maximum was 6 a day. Against that, a typical day is 5 to 6.7 times as many cases, and the busiest day at least 12.5 times.</p>

            <h3 id="limits">Limitations of this data</h3>
            <p>The main caveat is that nobody has audited these figures. They are the organisation's own confirmed numbers. Although the counts are real, the organisation may also have changed its staffing or its process in the same period. The rise reaches 12.5 times on the busiest day. Despite that, we do not say the software alone caused it. The Bangali Oikya Manch case study says the same. What we can say is where the platform took work away, because we designed it to.</p>

            <h2 id="find-the-step">How do you find the step worth automating?</h2>
            <p>The step worth automating is usually a hand-off, not a task. Follow one case from the first contact to the last, and write down every time information changes hands. At Bangali Oikya Manch, we found that one application touched the same 5 kinds of information several times over. They were personal details, documents, status, appointment and instructions. As a result, the bottleneck was not any single step. It was information moving between applicants, staff, documents, appointments and decisions.</p>
            <ol>
                <li><strong>List the stages a case goes through.</strong> Received, under review, waiting for the applicant, approved, booked, done. If staff use different words for the same stage, agree on one.</li>
                <li><strong>Mark every hand-off.</strong> A hand-off is the moment a case moves from one person to another, or from staff back to the applicant. Each one is a place where it can stall.</li>
                <li><strong>Mark every repeated question.</strong> "Where is my application?" and "Which document is missing?" are signs that the status lives in someone's head.</li>
                <li><strong>Mark the paperwork made by hand.</strong> Documents typed again from details you already have are the easiest work to automate.</li>
                <li><strong>Pick the step with the most hand-offs first,</strong> not the one that looks most modern.</li>
            </ol>
            <div className="blog-table" role="region" aria-label="Where the manual process lost time" tabIndex={0}>
                <table>
                    <caption>Where the manual process lost time at Bangali Oikya Manch, and what replaced it</caption>
                    <thead>
                        <tr><th scope="col">Area</th><th scope="col">By hand</th><th scope="col">With the platform</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Intake</th><td>Paper and manual entry</td><td>A structured online form</td></tr>
                        <tr><th scope="row">Case records</th><td>Scattered, kept by hand</td><td>One record per case</td></tr>
                        <tr><th scope="row">Documents</th><td>Collected and sorted by hand</td><td>Uploaded and linked to the case</td></tr>
                        <tr><th scope="row">Who handles it</th><td>Coordinated by hand</td><td>Each case assigned to one administrator</td></tr>
                        <tr><th scope="row">Updates to applicants</th><td>Repeated follow-up</td><td>Instructions and notifications on the case</td></tr>
                        <tr><th scope="row">Paperwork</th><td>Prepared by hand each time</td><td>Generated from templates</td></tr>
                        <tr><th scope="row">Overview</th><td>Only what staff could count</td><td>Reports and an activity log</td></tr>
                    </tbody>
                </table>
            </div>

            <h2 id="measure-first">What should you measure before you automate?</h2>
            <p>The baseline is the number you count before you build, because afterwards you cannot go back and count. Bangali Oikya Manch gave us one figure for the old process: 5 to 6 cases a day. That one number is what the whole result, a rise of 5 to 6.7 times, rests on. It is a good number. On our next project we will ask for a few more, counted the same way before and after.</p>
            <div className="blog-table" role="region" aria-label="What to measure before and after" tabIndex={0}>
                <table>
                    <caption>Five numbers worth counting before and after automating a process</caption>
                    <thead>
                        <tr><th scope="col">Measure</th><th scope="col">How to count it</th><th scope="col">What it tells you</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Cases finished a day</th><td>A tally at the end of each day for two or three weeks</td><td>Capacity, the headline figure</td></tr>
                        <tr><th scope="row">Days from request to decision</th><td>The date each case arrived and the date it was decided</td><td>How long people wait</td></tr>
                        <tr><th scope="row">Cases sent back</th><td>How often a case returns for a missing or wrong document</td><td>Whether intake is clear</td></tr>
                        <tr><th scope="row">"Where is my case?" contacts</th><td>Calls and messages asking for a status</td><td>Whether people can see their status</td></tr>
                        <tr><th scope="row">Staff time per case</th><td>A rough log for a sample of cases</td><td>Whether the gain is real or just more hours</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Agree on what counts as one case before you start. A case that is half finished on Friday and done on Monday must not count twice. Bangali Oikya Manch confirmed its definition with its figures. That is the only reason we are comfortable publishing them.</p>

            <h2 id="build-or-buy">Build vs buy: should you build software or buy it?</h2>
            <p>Buying is the right start for most small organisations, and building is the exception. The table below includes 3 ways to automate. A shared spreadsheet behind an online form handles a simple intake. An off-the-shelf case or ticket tool handles a queue with statuses. Custom software makes sense when the process has rules of its own that a general tool cannot follow without workarounds. Cost is the trade-off: you pay to build it and to maintain it. Our guide to <Link to="/blogs/app-development-cost-india">app development costs in India</Link> shows what a custom build usually costs, and our guide on <Link to="/blogs/outsource-web-development-india">outsourcing web development to India</Link> covers contracts and time zones if you hire abroad.</p>
            <div className="blog-table" role="region" aria-label="Build or buy for a small organisation" tabIndex={0}>
                <table>
                    <caption>Three ways to automate a process, and when each one fits</caption>
                    <thead>
                        <tr><th scope="col">Option</th><th scope="col">Fits when</th><th scope="col">Watch out for</th></tr>
                    </thead>
                    <tbody>
                        <tr><th scope="row">Online form and a spreadsheet</th><td>One person handles each case, there are few stages and no documents to generate</td><td>Several people editing the same sheet, no record of who changed what</td></tr>
                        <tr><th scope="row">Off-the-shelf tool or no-code workflow</th><td>A queue with statuses, assignment and email updates that the tool already supports</td><td>Monthly fees per user, rules the tool cannot express, data held by a third party</td></tr>
                        <tr><th scope="row">Custom software</th><td>Several roles with different permissions, your own documents generated from the data, rules specific to your process</td><td>The cost to build and to maintain, and depending on whoever built it</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Custom software is the option Bangali Oikya Manch needed. Its 3 roles (applicants, administrators and super administrators) each needed their own screens and permissions. Each approved case needed several supporting documents produced from the data already collected. And the review had its own paths: on hold with a query, sent back for clarification, approved in 2 stages. A general form tool would have handled the intake and left everything after it manual again.</p>

            <h2 id="design-choices">Which design choices made the difference?</h2>
            <p>The design choices that mattered were about data, not looks. The pages themselves were simple. The hard part was keeping information, permissions, documents, notifications and status consistent at every stage. These 5 decisions did most of the work:</p>
            <ul>
                <li><strong>One record per case.</strong> The record includes the applicant's details, documents, status, assigned administrator, instructions and appointment. Nobody pieces a case together from separate places.</li>
                <li><strong>Named stages.</strong> Each stage is a named status: assigned, under review, on hold, approved or rejected. The next action depends on the stage. Staff work from a queue sorted by stage instead of a pile.</li>
                <li><strong>Separate roles.</strong> Applicants see their own case. Administrators see the cases assigned to them, and super administrators see everything. This follows the principle of least privilege. The glossary of the National Institute of Standards and Technology (NIST) defines it below.</li>
                <li><strong>Messages tied to events.</strong> A status change or an instruction reaches the applicant on their dashboard and by email. Staff stop repeating the same update by phone.</li>
                <li><strong>Paperwork from templates.</strong> The supporting documents are generated from the stored application, with a record of who generated them and when. Nobody types them again each time.</li>
            </ul>
            <p>The two screenshots below come from a test system with made-up records, and we marked the parts that carry these decisions.</p>
            <Figure
                src="/assets/blog/workflow-automation-small-organisation/case-management-application-record-stage-role-assignment.webp"
                width={1000}
                height={920}
                copies={[480, 640]}
                alt="One case record in the case management system, on a test system with a made-up applicant and blurred details. The APPROVED stage badge is marked 1, the applicant and form details in one place are marked 2, the Super Admin role under Your Permissions is marked 3, and the Currently Assigned To box is marked 4"
                caption="One record per case, from the test system. The stage (1), the applicant's details (2), the viewer's role (3) and the assigned administrator (4) all sit on one page, so nobody pieces a case together from separate places."
            />
            <p>According to the <a href="https://csrc.nist.gov/glossary/term/least_privilege" target="_blank" rel="noopener noreferrer">NIST glossary entry on least privilege</a>, the principle comes from US government security standards:</p>
            <blockquote cite="https://csrc.nist.gov/glossary/term/least_privilege">
                <p>"A security principle that a system should restrict the access privileges of users (or processes acting on behalf of users) to the minimum necessary to accomplish assigned tasks."</p>
                <p><cite>NIST Computer Security Resource Center, <a href="https://csrc.nist.gov/glossary/term/least_privilege" target="_blank" rel="noopener noreferrer">Glossary: least privilege</a></cite></p>
            </blockquote>
            <p>An activity log is a record of logins and actions, and we kept one. It costs little to build. It answers the question every small team eventually asks: who changed this case, and when? According to the <a href="https://csrc.nist.gov/glossary/term/audit_trail" target="_blank" rel="noopener noreferrer">NIST glossary entry on audit trails</a>, a full audit trail goes further than our simple log:</p>
            <blockquote cite="https://csrc.nist.gov/glossary/term/audit_trail">
                <p>"A chronological record that reconstructs and examines the sequence of activities surrounding or leading to a specific operation, procedure, or event"</p>
                <p><cite>NIST Computer Security Resource Center, <a href="https://csrc.nist.gov/glossary/term/audit_trail" target="_blank" rel="noopener noreferrer">Glossary: audit trail</a></cite></p>
            </blockquote>
            <Figure
                src="/assets/blog/workflow-automation-small-organisation/case-management-activity-log-filters-timeline.webp"
                width={1000}
                height={441}
                copies={[480, 640]}
                alt="The activity log screen of the case management system on a test system. The summary tiles for total, login, form and admin activities are marked 1, the filters for action type, user, entity and dates are marked 2, and the timeline entry showing who deleted an administrator and when is marked 3"
                caption="Our activity log, from the test system. The tiles (1) count what happened, the filters (2) narrow it by action, user, entity or date, and each timeline entry (3) says who did what and when."
            />

            <h2 id="different-users">Do different users need different tools?</h2>
            <p>Different users are often the reason for a second tool, because automation should fit the people using it. The portal asks applicants to register with an email address, fill in their own form and upload their documents. That suits people who can do it themselves. Many of the people who visit an advocate who is a member of Bangali Oikya Manch cannot. Most are elderly and have little experience with computers, so his team prepares their papers for them. For that office we built a separate <Link to="/projects/affidavit-generator-software">Windows desktop app, the Affidavit Generator</Link>. A member of the team fills in one form. The app then writes the documents from templates, ready to print. Same goal, different tool, because the people and the setting were different.</p>
            <p>This is the practical lesson for any small organisation. In particular, do not force every user through one channel because it is the newest. Ask where each group of people actually comes to you, and automate there.</p>

            <h2 id="where-to-start">Where to start this month</h2>
            <ol>
                <li>Write down the stages of your most common case and agree on their names.</li>
                <li>Count cases finished a day, and days from request to decision, for two or three weeks.</li>
                <li>Mark the hand-offs and the repeated questions, and pick the step with the most.</li>
                <li>Try a form and a shared tracker first. If you are working around the tool more than with it, write down why. Those reasons are your requirements.</li>
                <li>If you build, build around one record per case, and keep counting the same numbers afterwards.</li>
            </ol>
            <h2 id="questions">Questions people ask</h2>
            <h3 id="what-is-workflow-automation">What is workflow automation?</h3>
            <p>Workflow automation is software that moves a piece of work from one step to the next. It records the case, tells the next person and produces the paperwork. For a small organisation it mostly means keeping every case in 1 record that everyone can see. At Bangali Oikya Manch, that record serves all 3 roles.</p>
            <h3 id="how-much-faster">How much more work did Bangali Oikya Manch handle?</h3>
            <p>According to Bangali Oikya Manch's own confirmed figures, it handled 5 to 6 cases a day by hand. With the platform, a typical day reached 30 to 40. Its busiest day reached 75 or more. By our arithmetic that is 5 to 6.7 times as many cases.</p>
            <h3 id="software-alone">Did the software alone cause the rise?</h3>
            <p>We do not say so. The rise of 5 to 6.7 times on a typical day is the figure Bangali Oikya Manch reports. Nobody has audited it. The organisation may also have changed its staffing or process in the same period. What the platform did was remove hand-offs, which is where the old process lost its time.</p>
            <h3 id="automate-first">What should a small organisation automate first?</h3>
            <p>Automate the step with the most hand-offs and repeated questions, not the one that looks most modern. Count cases finished a day and days from request to decision for 2 or 3 weeks first. Then you have a baseline to compare.</p>
            <h3 id="custom-worth-it">Is custom software worth it for a small organisation?</h3>
            <p>Custom software is worth it only when the process has several roles, its own documents and its own rules. In practice, a form with a spreadsheet, or an off-the-shelf tool, is enough for many small teams. It costs far less to start and to keep running.</p>

            <p>If you <Link to="/blogs/plan-a-business-website">plan a website</Link> or a portal as part of this, the same rule applies. Decide what each page must do for the case before deciding how it looks. And if your process has outgrown spreadsheets and messages, our <Link to="/services/software-development">software development</Link> service starts where this post does. It begins with a map of the workflow and the numbers to beat.</p>
        </>
    );
}
`;export{e as default};