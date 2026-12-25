var e=`import { Link } from 'react-router-dom';
import { Callout, Figure } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>You can approve Claude Code permission prompts from your phone in two ways. Anthropic's own <a href="https://code.claude.com/docs/en/remote-control" target="_blank" rel="noopener noreferrer">Remote Control</a> connects the Claude app on iOS or Android to a Claude Code session on your computer, on Pro, Max, Ultra, Team and Enterprise plans. The other way is a PermissionRequest hook, a documented Claude Code feature, that hands each prompt to a program on your own PC, which passes it to your phone. <Link to="/open-source/chernobyl">CHERNOBYL</Link>, our free Android app, works the second way and shows Claude Code next to Codex, OpenCode and Antigravity on one screen. This guide explains both, from Anthropic's docs read on 1 December 2026 and our own tests.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>Anthropic's Remote Control works on Pro, Max, Ultra, Team and Enterprise plans; according to <a href="https://code.claude.com/docs/en/remote-control" target="_blank" rel="noopener noreferrer">its docs</a>, API keys are not supported.</li>
                    <li>With Remote Control connected, <a href="https://code.claude.com/docs/en/remote-control" target="_blank" rel="noopener noreferrer">Anthropic's docs</a> say the session transcript is stored on Anthropic's servers.</li>
                    <li>A PermissionRequest hook runs the moment Claude Code is about to ask you, and can allow or deny for you.</li>
                    <li>CHERNOBYL's hook waits 120 seconds for the phone; with no answer, or no phone connected, the PC asks as usual.</li>
                    <li>We verified the hook round trip live with Claude Code 2.1.322, at a cost of $0.0062 in model use.</li>
                </ul>
            </Callout>

            <h2 id="remote-control">What is Claude Code Remote Control?</h2>
            <p>Claude Code Remote Control is Anthropic's feature for continuing a local Claude Code session from a phone, tablet or browser. You start it with claude --remote-control or the /remote-control command, then open the session from claude.ai/code or the Claude app, where a computer icon with a green dot marks it online. According to <a href="https://code.claude.com/docs/en/remote-control" target="_blank" rel="noopener noreferrer">Anthropic's Remote Control documentation</a>, it needs one of the paid plans named above, and on Team and Enterprise an Owner must switch it on first. Anthropic describes it like this:</p>
            <blockquote cite="https://code.claude.com/docs/en/remote-control">
                <p>"Remote Control connects claude.ai/code or the Claude app for iOS and Android to a Claude Code session running on your machine."</p>
                <p><cite>Claude Code documentation</cite>, <a href="https://code.claude.com/docs/en/remote-control" target="_blank" rel="noopener noreferrer">Continue local sessions from any device with Remote Control</a></p>
            </blockquote>
            <p>Permission prompts are part of it. In /config, the setting Push when actions required sends a phone notification for permission prompts and questions, and the docs say forwarded permission prompts stay open until you answer them. The same page explains the traffic: your machine makes outbound HTTPS requests only, opens no inbound ports, and the Anthropic API routes messages between the phone and the session. In addition, the transcript is stored on Anthropic's servers for as long as Remote Control is connected. If you already pay for a Claude plan and use one agent, this is the simplest option.</p>

            <h2 id="hook">What is a PermissionRequest hook?</h2>
            <p>A PermissionRequest hook is a command that Claude Code runs whenever it is about to show you a permission dialog. Hooks are configured in your settings.json file, and the hook can answer allow or deny on your behalf, or stay silent and let the normal dialog decide. According to <a href="https://code.claude.com/docs/en/hooks" target="_blank" rel="noopener noreferrer">Anthropic's hooks reference</a>, the event fires only when a prompt is coming, unlike PreToolUse, which runs before every tool call. The reference puts it plainly:</p>
            <blockquote cite="https://code.claude.com/docs/en/hooks">
                <p>"Runs when Claude Code is about to ask you for permission to use a tool."</p>
                <p><cite>Claude Code documentation</cite>, <a href="https://code.claude.com/docs/en/hooks" target="_blank" rel="noopener noreferrer">Hooks reference, PermissionRequest</a></p>
            </blockquote>
            <p>For example, a hook that returns a decision with the behavior allow grants the permission, and a deny can carry a message that tells Claude why. A phone tool needs nothing more: it catches the prompt, asks a person and returns the answer, and the program in the middle decides where your prompts travel.</p>

            <h2 id="chernobyl">How CHERNOBYL sends Claude Code prompts to an Android phone</h2>
            <p>CHERNOBYL is a free, GPL-3.0 Android app with a Windows companion, released on 22 November 2026 and built by our founder. It is independent and not made by or affiliated with Anthropic. Its companion installs one PermissionRequest hook in your user settings.json, which hands each prompt to the companion on the same PC, which sends it to your paired phone. The phone shows the exact command and folder with Allow once and Deny. Specifically, if the phone does not answer within 120 seconds, or no phone is connected, the hook steps aside and the PC asks as usual, so a forgotten phone never blocks a session.</p>
            <p>Three things differ from a cloud option. There is no CHERNOBYL account or server, so the prompts go from your PC to your phone and nowhere else. The phone also lists sessions started in a terminal or VS Code, follows them live and can fork one to continue it on the phone. Finally, the same screen holds Codex, OpenCode and Antigravity sessions, which our <Link to="/blogs/antigravity-remote-control-phone">guide to controlling Antigravity from your phone</Link> covers. Claude Code itself still sends your prompts to Anthropic, as it does at the desk.</p>
            <Figure src="/assets/blog/approve-claude-code-from-phone/chernobyl-claude-approval.webp" width={1280} height={916} copies={[320, 480, 640, 960]} alt="Three CHERNOBYL phone screens for a Claude Code session in demo mode: an approval card for npm test with Allow and Deny, the More options with always allow in this project and deny with a reason, and the session's plan with three of four steps done" caption="A Claude Code approval on the phone, its extra options, and the plan as the session runs. Demo data on an Android 15 emulator, marked Simulation." />

            <h2 id="hook-vs-phone">Hook approvals vs sessions started on the phone</h2>
            <p>CHERNOBYL handles Claude Code in two ways, and the main difference is who started the session. A session you start from the phone runs under the companion, and its prompts arrive inside the conversation with the full set of options, such as a rule saved to the project or a deny with a reason. A session started in a terminal or VS Code is reached through the hook, and the phone offers only allow once or deny. Questions and plan approvals of those PC sessions stay on the PC. As a result, the hook is a safety net for work you began at the desk, and a phone-started session is the better fit for a task you begin away from it.</p>

            <h2 id="our-methodology">Our methodology</h2>
            <p>We verified the hook end to end on 12 November 2026 with Claude Code 2.1.322 on Windows, using the Haiku model. A headless claude -p run in a temporary folder, with the hook installed from a settings file, asked to write a file; the hook reached the companion, a connected client allowed it, and hello.txt was written. The model use cost $0.0062. Sessions driven from the phone were checked live with Claude Code 2.1.310, and the release app was tested on an Android 15 emulator against a real companion. We also read Anthropic's Remote Control and hooks pages on 1 December 2026 for every statement about Claude Code itself.</p>
            <h3 id="limitations">Limitations of this test</h3>
            <p>One behaviour is assumed, not verified. In an interactive terminal or VS Code session, we expect Claude Code to show its own dialog as the hook waits and to cancel the hook when you answer on the PC, because the docs say whichever side decides first applies; a headless test cannot exercise that. The app has also been tested on emulators, not a physical phone, and no independent security assessment has been done. We did not test Anthropic's Remote Control ourselves; what this post says about it comes from Anthropic's docs. Nevertheless, both routes use documented Claude Code features.</p>

            <h2 id="set-up">How to set it up step by step</h2>
            <p>Setup needs no commands. It works with Windows 10 or 11 and Android 7.0 or later, and it starts from the <a href="https://github.com/NDcompany/Chernobyl/releases" target="_blank" rel="noopener noreferrer">CHERNOBYL releases page on GitHub</a>. Sign in to Claude Code once in a terminal first, because the companion uses that sign-in and never copies it:</p>
            <ol>
                <li>Download CHERNOBYL-Setup.exe, the phone app's APK and SHA256SUMS.txt, and check the hashes.</li>
                <li>Open CHERNOBYL-Setup.exe on the PC and press Add a folder for each project. Tick "When Claude Code on this PC asks for permission, ask my phone too", then press Continue. That installs the hook, after backing up settings.json to settings.json.chernobyl-backup.</li>
                <li>Install the APK on the phone and open it. Tap Connect your computer, then Scan the code, and point the camera at the code on the PC. Keep that code to yourself, because whoever scans it can control your agents.</li>
                <li>Start Claude Code in a terminal as usual. The next permission prompt also appears on the phone.</li>
            </ol>
            <p>Windows may warn you the first time, because the file is not signed with a paid certificate yet. After you check its hash, choose More info and Run anyway. If you prefer the command line, or use OpenCode too, the <a href="https://github.com/NDcompany/Chernobyl/wiki/Set-up-with-the-script" target="_blank" rel="noopener noreferrer">setup script's guide</a> covers the same steps.</p>
            <p>The installer adds exactly one entry, keeps every other key and hook, and refuses a settings file it cannot read instead of rewriting it. To undo it, run the companion with --uninstall-hooks, which removes only that entry. Treat approvals like any access you hand out: our <Link to="/blogs/agency-access-guide">agency access guide</Link> argues for the lowest role that does the job, and a once-only Allow is that rule for an agent. If you need a phone tool like this built for your own team, see our <Link to="/services/mobile-app-development">mobile app development</Link> and <Link to="/services/software-development">software development</Link> services.</p>

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-official">Can I approve Claude Code from the Claude app?</h3>
            <p>Yes, through Remote Control on a Pro, Max, Ultra, Team or Enterprise plan. According to <a href="https://code.claude.com/docs/en/remote-control" target="_blank" rel="noopener noreferrer">Anthropic's docs</a>, a push can arrive for permission prompts once you enable Push when actions required in /config.</p>
            <h3 id="q-api-key">Does Remote Control work with an API key?</h3>
            <p>No. <a href="https://code.claude.com/docs/en/remote-control" target="_blank" rel="noopener noreferrer">Anthropic's Remote Control page</a> says API keys are not supported. A PermissionRequest hook works with any sign-in, because it runs inside Claude Code on your own machine.</p>
            <h3 id="q-no-answer">What happens if I do not answer on my phone?</h3>
            <p>With CHERNOBYL's hook, the PC asks as usual after 120 seconds, or at once when no phone is connected. You can shorten the wait when you install the hook.</p>
            <h3 id="q-always">Can I always allow a command from the phone?</h3>
            <p>For sessions started on the phone, yes: the options include a rule saved to the project. For terminal and VS Code sessions reached through the hook, the phone offers allow once or deny only.</p>
            <h3 id="q-undo">How do I remove the hook?</h3>
            <p>Run the companion with --uninstall-hooks. It removes only CHERNOBYL's entry, and the backup it made at install time stays beside your settings.json if you want the old file back.</p>
        </>
    );
}
`;export{e as default};