var e=`import { Link } from 'react-router-dom';
import { Callout, Figure } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>Yes, you can control Google Antigravity from your phone, and since 20 August 2026 Google has its own way to do it. Antigravity Remote Control, added in Antigravity App version 2.9.1, opens your desktop sessions in a phone browser at antigravity.google.com once you sign in with the same Google Account. If you would rather keep the phone away from any cloud dashboard, a second route is <Link to="/open-source/chernobyl">CHERNOBYL</Link>, our free Android app, which drives the Antigravity CLI through a small companion on your own PC. This guide covers both, from Google's documentation read on 1 December 2026 and our own test runs.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>Google shipped Antigravity Remote Control in App version 2.9.1 on 20 August 2026; <a href="https://antigravity.google/changelog" target="_blank" rel="noopener noreferrer">the changelog's</a> latest release on 1 December 2026 was 2.36.0.</li>
                    <li>Google's dashboard needs the same Google Account on the phone and the PC, and the PC must be awake and online.</li>
                    <li>CHERNOBYL drives agy through its Agent Client Protocol mode and answers its permission prompts once at a time, with no account and no relay.</li>
                    <li>In our 15 November 2026 run, one Allow on the phone let agy write a file, and Stop ended the reply at 355 characters.</li>
                    <li>CHERNOBYL's Antigravity link is tested on emulators and one PC only; no independent security review has been done.</li>
                </ul>
            </Callout>

            <h2 id="google-remote-control">What is Antigravity Remote Control?</h2>
            <p>Antigravity Remote Control is Google's built-in feature for reaching a running Antigravity session from another device. According to <a href="https://antigravity.google/changelog" target="_blank" rel="noopener noreferrer">Google's Antigravity changelog</a>, version 2.9.1 of 20 August 2026 introduced it, "with proactive push notifications when agents complete tasks or require input". It covers both the Antigravity App and the Antigravity CLI, and it is the first thing to try if you already sign in to Antigravity with a Google Account. The official documentation puts it in one sentence:</p>
            <blockquote cite="https://antigravity.google/docs/remote-control">
                <p>"Antigravity Remote Control allows you to securely connect to and drive your Antigravity desktop sessions and CLI instances running across your machines from any web browser."</p>
                <p><cite>Google Antigravity documentation</cite>, <a href="https://antigravity.google/docs/remote-control" target="_blank" rel="noopener noreferrer">Remote Control</a></p>
            </blockquote>
            <p>From the phone you can view active conversations, start new tasks, review implementation plans and inspect artifacts, according to the same page. Approvals work too. For example, when the CLI pauses for a yes or no tool confirmation, Google's docs say the prompt can be answered on either side:</p>
            <blockquote cite="https://antigravity.google/docs/remote-control">
                <p>"When the agent pauses for a tool confirmation (y/n) or asks an interactive clarifying question, you can respond from either your local terminal or the remote UI."</p>
                <p><cite>Google Antigravity documentation</cite>, <a href="https://antigravity.google/docs/remote-control" target="_blank" rel="noopener noreferrer">Remote Control, CLI interactive mode</a></p>
            </blockquote>

            <h2 id="turn-it-on">How do you turn on Remote Control in Antigravity?</h2>
            <p>Turning it on is a settings switch in the app and a slash command in the CLI. The steps below come from <a href="https://antigravity.google/docs/remote-control" target="_blank" rel="noopener noreferrer">Google's Remote Control page</a> as it read on 1 December 2026, and they take about 2 minutes on a machine that is already signed in:</p>
            <ol>
                <li>In the Antigravity App, open Settings (Ctrl and comma on Windows), go to Application and switch on Enable Remote Control. A Device Name is optional.</li>
                <li>In the CLI, type /remote-control inside a session, or start one with agy --remote-control. The tunnel lasts as long as that terminal.</li>
                <li>For an always-on machine, run agy remote-control start. On Windows it starts at boot only when you run it from an Administrator prompt.</li>
                <li>On the phone, open antigravity.google.com, sign in with the same Google Account and pick the machine in the instance switcher.</li>
                <li>To get alerts, add the web app to your home screen, which Google says enables push notifications when agents finish or ask for input.</li>
            </ol>
            <p>Two limits matter in practice. First, the host machine has to stay awake with an internet connection; the troubleshooting section lists a sleeping or suspended machine as the first cause of a missing instance. Second, an interactive CLI tunnel closes when you exit the terminal, so the daemon is the best practice for a desk PC you leave running. As a result, the app switch or the daemon suits a desk PC, and the interactive command suits one long task you step away from.</p>

            <h2 id="local-companion">What does a local companion do differently?</h2>
            <p>A local companion is a program on your own PC that the phone talks to directly, with no vendor dashboard in between. CHERNOBYL is one: a free, GPL-3.0 Android app plus a Windows companion, built by our founder and released on 22 November 2026. Version 0.2.0, out on 24 December 2026, added a Windows app, so setting it up needs no commands. It is an independent project, not made by or affiliated with Google. The companion starts the Antigravity CLI in its Agent Client Protocol mode, which <a href="https://antigravity.google/docs/cli/acp" target="_blank" rel="noopener noreferrer">Google documents as agy acp</a>, a JSON-RPC server that editors such as Zed use.</p>
            <p>In practice, the phone needs no Google Account, because it pairs with the PC once by a QR code that works for 5 minutes. Messages between the two are encrypted end to end after pairing, and there is no CHERNOBYL server to store them. The same phone screen also shows Claude Code, Codex and OpenCode sessions, so a mixed setup sits on one list. In contrast, Google's dashboard covers Antigravity alone, and its traffic path is not described on the docs page. The agent itself still sends your prompts to Google, as it does at the desk.</p>
            <Figure src="/assets/blog/antigravity-remote-control-phone/chernobyl-phone-approval-flow.webp" width={1280} height={916} copies={[320, 480, 640, 960]} alt="Three CHERNOBYL phone screens in demo mode: the welcome screen with Pair with a host and Explore the demo, a session waiting with an Allow and Deny card for a test command, and the approvals list with one high risk request" caption="CHERNOBYL's welcome, approval and approvals screens, from the built-in demo on an Android 15 emulator, in the first version. Pair with a host is now called Connect your computer. Demo data is marked Simulation." />

            <h2 id="allow-once">Allow once vs always allow: why the phone offers once only</h2>
            <p>Agy's own permission prompts offer an allow-once answer and broader "always" rules, and the main difference is how long the answer lasts. CHERNOBYL shows Antigravity's prompts inline in the conversation with agy's own labels, but only the once-only options reach the phone, and the companion never writes agy's settings. That is a deliberate trade-off. A rule saved from a small screen in a hurry can widen what an agent runs for weeks, compared to a single answer that covers one command. The same thinking applies to people: our <Link to="/blogs/agency-access-guide">guide to giving an agency access</Link> argues for the lowest role that does the job, and an agent deserves the same care. Agy's own allow-list still applies, so writes inside the workspace that agy allows by default run without asking the phone.</p>

            <h2 id="our-methodology">Our methodology</h2>
            <p>We tested CHERNOBYL against the real Antigravity CLI on one Windows PC with the owner's own sign-in. The first live run, on 12 November 2026 with agy 1.5.6, covered creating a session, approving a command, a follow-up, an interrupt and resuming in a new process, using about 75,000 tokens. On 15 November 2026 we repeated it from the signed release app on an Android emulator. Agy asked "Antigravity wants to run a command: echo hi &gt; note.txt" as an inline card with Allow and Deny. We tapped Allow, the file was written with the text hi, and Stop ended the next reply at 355 characters, with the turn marked interrupted. That turn used 26,465 tokens in and 951 out, and the model sheet listed 6 models that agy reported.</p>
            <h3 id="limitations">Limitations of this test</h3>
            <p>The runs above used emulators and one PC, not a physical phone, so camera scanning and phone makers' battery settings are unconfirmed. The screenshots in this post come from the app's demo mode on 22 November 2026, because the recordings of the live run contain our own machine details and were not published. We did not test Google's Remote Control ourselves; everything said about it comes from Google's pages, quoted and linked. No independent security assessment of CHERNOBYL has been done either, and our own tests are not a substitute for one. Agy may also change its ACP behaviour in a later version, since we verified 1.5.6 only.</p>

            <h2 id="set-up">How to set up CHERNOBYL for Antigravity</h2>
            <p>Setting it up takes four steps and no commands. The PC side runs on Windows 10 or 11 only today, and the Android app needs Android 7.0 or later. Sign in to agy once in a terminal first, because CHERNOBYL uses that sign-in and never copies it:</p>
            <ol>
                <li>Download CHERNOBYL-Setup.exe, the phone app's APK and SHA256SUMS.txt from the <a href="https://github.com/NDcompany/Chernobyl/releases" target="_blank" rel="noopener noreferrer">CHERNOBYL releases page on GitHub</a>, and check the hashes.</li>
                <li>Open CHERNOBYL-Setup.exe on the PC, press Add a folder for each project the agent may use, leave Antigravity ticked and press Continue.</li>
                <li>Install the APK on the phone and open it. Tap Connect your computer, then Scan the code, and point the camera at the code on the PC. Keep that code to yourself, because whoever scans it can control your agents.</li>
                <li>Pick Antigravity on the New task screen, choose a folder and describe the job.</li>
            </ol>
            <p>Windows may warn you the first time, because the file is not signed with a paid certificate yet. Check its hash, then choose More info and Run anyway. If you also use OpenCode, or want to set every option yourself, follow the <a href="https://github.com/NDcompany/Chernobyl/wiki/Set-up-with-the-script" target="_blank" rel="noopener noreferrer">guide to the setup script</a> instead.</p>
            <p>One gotcha cost us a run. Agy runs commands through Windows PowerShell found on PATH, so a companion started with a trimmed PATH that lacks the WindowsPowerShell folder makes every approved command fail. If approvals succeed on the phone but nothing happens on the PC, check PATH first. If you want an app like this built for your own team, it is the kind of work our <Link to="/services/mobile-app-development">mobile app development</Link> service covers, and our <Link to="/blogs/app-development-cost-india">guide to app development costs in India</Link> shows what such a build usually costs.</p>
            <Figure src="/assets/blog/antigravity-remote-control-phone/chernobyl-phone-dashboard.webp" width={1280} height={916} copies={[320, 480, 640, 960]} alt="Three CHERNOBYL phone screens in demo mode: the home dashboard with hosts, agents and approvals, a running Codex session at 45 percent with a Stop button, and the audit history of approval decisions" caption="Home, a running session and the audit history, which stays on the phone. Demo data on an Android 15 emulator." />
            <p>Remote access deserves the same care as any login. At home the phone connects over your own Wi-Fi; away from home it needs a tunnel you run yourself, such as Tailscale or ngrok, and the companion then insists on the encrypted session for every command. Our <Link to="/blogs/website-security-study">website security study</Link> found that 47% of 76,158 homepages send none of six common security headers, and a tunnel to your PC is a bigger door than a website.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-official">Does Antigravity have an official phone app?</h3>
            <p>No native app is named in Google's docs. Remote Control is a web dashboard at antigravity.google.com that you can add to a phone's home screen for push notifications, according to <a href="https://antigravity.google/docs/remote-control" target="_blank" rel="noopener noreferrer">Google's documentation</a> read on 1 December 2026.</p>
            <h3 id="q-asleep">Can I control Antigravity when my PC is asleep?</h3>
            <p>No. Both routes drive the agent on your own machine, so the PC must be awake and online. For work that continues with the computer off, Google offers separate remote agents in the cloud, which this guide does not cover.</p>
            <h3 id="q-approve">Can I approve Antigravity commands from my phone?</h3>
            <p>Yes. Google's Remote Control lets you answer tool confirmations from the browser, and CHERNOBYL shows each agy prompt with the exact command and Allow or Deny, once at a time, on Android.</p>
            <h3 id="q-account">Do I need a Google Account on the phone?</h3>
            <p>For Google's dashboard, yes: the same account as the PC. For CHERNOBYL, no. The phone pairs with your PC by a one-time QR code, and only the PC needs agy signed in.</p>
            <h3 id="q-iphone">Does CHERNOBYL work on an iPhone or a Mac?</h3>
            <p>Not today. The phone app is Android only, with a separate client for Android 4.4 tablets, and the companion runs on Windows. Google's dashboard works in any modern browser, iPhone included.</p>
        </>
    );
}
`;export{e as default};