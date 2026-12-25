var e=`import { Link } from 'react-router-dom';
import { Callout, Figure } from '../../components/post';

export default function Post() {
    return (
        <>
            <p>An old Android tablet can be a desk screen for your AI coding agents, even one stuck on Android 4.4 KitKat. <Link to="/open-source/chernobyl">CHERNOBYL</Link>, our free open-source app, has a separate client of about 300 KB built for Android 4.4. It pairs with a companion on your Windows PC and shows Claude Code, Codex, OpenCode and Antigravity sessions, their live output and their permission prompts, with no Google Play services and no cloud server. This guide explains what makes Android 4.4 hard for modern apps, how we worked around it, and how to set up the tablet in about 20 minutes.</p>

            <Callout title="Key takeaways">
                <ul>
                    <li>The main CHERNOBYL app needs Android 7.0; the KitKat client runs on Android 4.4 (API level 19) at about 300 KB.</li>
                    <li><a href="https://developer.android.com/reference/javax/net/ssl/SSLSocket" target="_blank" rel="noopener noreferrer">Android supports TLS 1.2</a> from API level 16 but switches it on by default only from API level 20, so a KitKat app must turn it on itself.</li>
                    <li><a href="https://letsencrypt.org/docs/certificate-compatibility/" target="_blank" rel="noopener noreferrer">Let's Encrypt lists</a> Android 7.1.1 and later as trusting ISRG Root X1, so the tablet client bundles the ISRG roots that Android 4.4 lacks.</li>
                    <li>On an Android 4.4.2 emulator, the client showed 4 of 4 hosts online and approved a command for 3 of 4 agents; Codex was at its usage limit.</li>
                    <li>All testing so far used emulators; a run on a physical tablet is still to come.</li>
                </ul>
            </Callout>

            <h2 id="what-it-is">What is an AI agent dashboard on a tablet?</h2>
            <p>An AI agent dashboard is a screen that shows what your coding agents are doing and lets you answer them, without sitting at the PC that runs them. On a tablet propped beside the monitor, it shows each running session, the latest output and every request waiting for an answer, such as a command to run or a file to change. In practice that saves walking back to the desk, or switching windows, every time a long task might need you. The tablet does none of the work: the agents still run on your PC with their own sign-ins, and the tablet only watches and answers.</p>
            <p>A spare tablet suits the job because it can sit on a charger all day with the screen on. A spare tablet is often an old one, and that is where the trouble starts. The CHERNOBYL phone app is built with React Native and needs Android 7.0 or later, so it cannot install on anything older. Our founder's own tablet runs Android 4.4.2, which is why the second client exists at all.</p>

            <h2 id="why-hard">Why is Android 4.4 hard for modern apps?</h2>
            <p>Android 4.4 is missing three things a secure connection to your PC needs today. First, encryption of the connection: according to <a href="https://developer.android.com/reference/javax/net/ssl/SSLSocket" target="_blank" rel="noopener noreferrer">Android's SSLSocket reference</a>, client sockets support TLS 1.2 from API level 16 but enable it by default only from API level 20. Android 4.4 is API level 19, so an app that does nothing gets the older TLS 1.0. The tablet client switches TLS 1.2 on before every connection, adds the stronger ECDHE suites the device has, and drops RC4, NULL and export suites.</p>
            <p>Second, trust in the certificates of a tunnel. Free tunnels such as ngrok use Let's Encrypt certificates, and according to <a href="https://letsencrypt.org/docs/certificate-compatibility/" target="_blank" rel="noopener noreferrer">Let's Encrypt's compatibility page</a>, Android trusts its ISRG Root X1 only from version 7.1.1. The page states the rule like this:</p>
            <blockquote cite="https://letsencrypt.org/docs/certificate-compatibility/">
                <p>"The determining factor for whether a platform can validate Let's Encrypt certificates is whether that platform trusts ISRG's 'ISRG Root X1' or 'ISRG Root X2' certificates."</p>
                <p><cite>Let's Encrypt</cite>, <a href="https://letsencrypt.org/docs/certificate-compatibility/" target="_blank" rel="noopener noreferrer">Certificate Compatibility</a></p>
            </blockquote>
            <p>Our first tunnel test failed with "Trust anchor for certification path not found" for exactly that reason. The client now trusts the system store plus ISRG Root X1 and X2, bundled in the app and checked against Let's Encrypt's published fingerprints; nothing is pinned or skipped. After that fix, the emulator negotiated TLS 1.2 with an ngrok address in our test.</p>
            <p>Third, the cipher CHERNOBYL uses for its own end to end layer. The phone and the PC seal every message with ChaCha20-Poly1305. According to <a href="https://www.rfc-editor.org/rfc/rfc8439" target="_blank" rel="noopener noreferrer">the IETF's RFC 8439</a>, the document that defines it, the algorithm joins two parts:</p>
            <blockquote cite="https://www.rfc-editor.org/rfc/rfc8439">
                <p>"This document defines the ChaCha20 stream cipher as well as the use of the Poly1305 authenticator, both as stand-alone algorithms and as a 'combined mode', or Authenticated Encryption with Associated Data (AEAD) algorithm."</p>
                <p><cite>IETF</cite>, <a href="https://www.rfc-editor.org/rfc/rfc8439" target="_blank" rel="noopener noreferrer">RFC 8439</a></p>
            </blockquote>
            <p>KitKat's built-in Java crypto has no ChaCha20-Poly1305, so the tablet client carries its own plain Java version. As a result, it reads and writes the same encrypted messages as the main app, byte for byte, and the companion treats it like any other paired device.</p>
            <Figure src="/assets/blog/old-android-tablet-ai-agent-dashboard/chernobyl-tablet-home.webp" width={1280} height={800} copies={[320, 480, 640, 960]} alt="CHERNOBYL home screen on an Android 4.4 tablet emulator: 2 of 3 hosts online, 4 of 5 agents, 2 running sessions and 3 pending approvals as tiles, above a list of Claude Code, OpenCode, Codex and two more demo agents marked Simulated" caption="Home on the Android 4.4 client: hosts, agents, running sessions and approvals at a glance. Demo data, marked Simulated." />

            <h2 id="kitkat-vs-main">The Android 4.4 client vs the main app</h2>
            <p>The tablet client is a separate app, written against the plain Android framework in Java 8, compared to the main app's React Native and Expo. Its one outside library is ZXing, an open-source QR code reader, and it needs no Google Play services, which most old tablets lack. It is signed with both the old v1 and the newer v2 scheme, because Android 4.4 checks only v1. Pairing keys are sealed with a data key that an RSA key in the Android Keystore protects, since KitKat's Keystore has no AES keys.</p>
            <p>What you can do is close to the main app: pair by pasting the companion's pairing line or scanning its QR code, follow live sessions, approve or deny requests with the agent's own options, start a new task, browse project files, review git changes and get alerts. On a screen 720 dp wide or more it shows the session list and the conversation side by side. In contrast, sign-in with biometrics, the agent detail screen and photos from the gallery are not built.</p>
            <Figure src="/assets/blog/old-android-tablet-ai-agent-dashboard/chernobyl-tablet-approval.webp" width={1280} height={800} copies={[320, 480, 640, 960]} alt="CHERNOBYL tablet client with the sessions list on the left and an OpenCode session on the right waiting for approval to run npm install, marked medium risk, with Allow once, Allow for session and Deny buttons" caption="An approval inside a session: the exact command, its risk and three answers. Demo data on the Android 4.4 emulator." />

            <h2 id="our-methodology">Our methodology</h2>
            <p>We tested the tablet client on 15 and 16 November 2026 on an Android 4.4.2 emulator with a Nexus 7 profile, paired by paste with one companion running all four agents on their real sign-ins. It showed 4 of 4 hosts online and 7 of 7 agents. One short prompt to each agent streamed a reply from Claude Code, OpenCode and Antigravity, and one Allow tap each let all three run their command. Stop ended an Antigravity reply after 13.2 seconds and an OpenCode reply at 253 characters. Codex could not take part, because the account had reached its usage limit, which the tablet showed. The client's 40 unit tests, including the RFC 8439 test vectors, all pass.</p>
            <h3 id="limitations">Limitations of this test</h3>
            <p>Every run so far used an emulator, not a physical tablet. Camera scanning of the QR code is untested, because the emulator camera shows no QR, so only the paste path is proven. Old tablets also differ: KitKat may sleep the CPU and Wi-Fi with the screen off, and removing or changing the lock screen can wipe its Keystore, after which the tablet must pair again. No independent security assessment of CHERNOBYL has been done either. The screenshots here show the app's demo data, not our live runs.</p>

            <h2 id="set-up">How to set up the tablet step by step</h2>
            <p>The setup takes about 20 minutes, and it assumes the CHERNOBYL companion already runs on your Windows PC. Set it up with the <a href="https://github.com/NDcompany/Chernobyl/wiki/Set-up-with-the-script" target="_blank" rel="noopener noreferrer">setup script</a>, not the Windows app: the tablet asks for an access token, which only the script prints. For a phone, the Windows app is enough, as our guides to <Link to="/blogs/antigravity-remote-control-phone">controlling Antigravity from your phone</Link> and <Link to="/blogs/approve-claude-code-from-phone">approving Claude Code prompts from your phone</Link> show. The tablet client is not on Google Play, so it installs from its APK, like any app outside the store. Our post on <Link to="/blogs/play-store-app-store-requirements">Play Store and App Store requirements</Link> explains why many small tools skip the store:</p>
            <ol>
                <li>Download the Android 4.4 tablet client from the <a href="https://github.com/NDcompany/Chernobyl/releases" target="_blank" rel="noopener noreferrer">CHERNOBYL releases page on GitHub</a> and check it against SHA256SUMS.txt.</li>
                <li>On the tablet, open Settings, then Security, and turn on Unknown sources.</li>
                <li>Copy the APK over USB, open it in a file manager and install it. The app opens on its Pair screen.</li>
                <li>On the PC, create a pairing offer for an address the tablet can reach. Offers work once and expire after 5 minutes.</li>
                <li>Paste the pairing line into the first field, or tap Scan QR, type the access token and tap Pair and connect.</li>
            </ol>
            <Figure src="/assets/blog/old-android-tablet-ai-agent-dashboard/chernobyl-tablet-pair.webp" width={1280} height={800} copies={[320, 480, 640, 960]} alt="CHERNOBYL Pair with your PC screen on an Android 4.4 tablet, with an empty field for the companion's pairing line, an optional access token field, and Pair and connect and Scan QR buttons" caption="The Pair screen, before pairing. It also says where the keys are stored." />

            <h2 id="on-the-desk">How to keep the tablet useful on the desk</h2>
            <p>A foreground notification keeps the connection open with the app in the background, which most old tablets need. For example, tick Keep the connection awake in Settings if you want alerts the moment an agent asks, at some cost in battery; otherwise KitKat may hold alerts until it wakes. In addition, the Settings screen turns approval and session-finished alerts on or off and keeps an audit history of your approval decisions on the tablet itself. Leave the tablet on its charger and the screen timeout long, and it works as a second monitor for agents. If you want a tool like this built for older devices your team still owns, that is the work of our <Link to="/services/mobile-app-development">mobile app development</Link> service.</p>
            <Figure src="/assets/blog/old-android-tablet-ai-agent-dashboard/chernobyl-tablet-alerts.webp" width={1280} height={800} copies={[320, 480, 640, 960]} alt="CHERNOBYL tablet settings with switches for approval and finished task alerts, a keep the connection awake option and the audit history of approval decisions" caption="Alerts, keep-awake and the approval history, all kept on the tablet." />

            <h2 id="questions">Questions people ask</h2>
            <h3 id="q-what-to-do">What can I do with an old Android tablet?</h3>
            <p>One practical use is a desk screen for your PC's coding agents. With CHERNOBYL's Android 4.4 client, the tablet shows live sessions and lets you approve commands, and the agents keep running on the PC.</p>
            <h3 id="q-play">Does it need Google Play services?</h3>
            <p>No. The tablet client is about 300 KB, installs from its APK and uses one outside library, ZXing, for reading QR codes. Notifications come from the app itself, not a push service.</p>
            <h3 id="q-away">Does the tablet work away from home?</h3>
            <p>Yes, over a tunnel you run, such as ngrok or Tailscale. The client turns on TLS 1.2 itself and carries the Let's Encrypt roots that Android 4.4 lacks, so ngrok addresses validate.</p>
            <h3 id="q-agents">Which agents does it support?</h3>
            <p>Claude Code, Codex, OpenCode and Google Antigravity, through the same companion as the phone app. In our emulator runs Claude Code, OpenCode and Antigravity answered; Codex was at its usage limit.</p>
            <h3 id="q-older">Will it run on Android 4.3 or older?</h3>
            <p>No. The client's minimum is Android 4.4, API level 19. Anything from Android 7.0 onwards can use the main CHERNOBYL app instead.</p>
        </>
    );
}
`;export{e as default};