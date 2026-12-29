import type { Metadata } from 'next';
import { legal } from '@/lib/legal';

export const metadata: Metadata = { title: 'Privacy Policy · CloudConnect AI' };

export default function Privacy() {
  const { company, email, updated } = legal();
  return (
    <>
      <h1>Privacy Policy</h1>
      <p className="text-sm text-slate-500">Last updated {updated}</p>
      <p>
        {company === 'CloudConnect AI' ? 'We provide' : <>{company} (&ldquo;we&rdquo;) provides</>} CloudConnect AI, a business phone, messaging and meeting service used by organizations
        and their staff. This policy explains what we collect through the CloudConnect website and the iOS and Android apps,
        why, and the choices you have.
      </p>

      <h2>Who controls your data</h2>
      <p>
        CloudConnect accounts are created by an organization (usually your employer) for its members. For call, message and
        meeting content, the organization decides how the service is used and we process that data on its behalf. Requests
        about that content can go to your organization&apos;s administrator or to us.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li><strong>Account details:</strong> name, work email, job title, password (stored only as a salted hash) and sign-in method.</li>
        <li><strong>Phone numbers and call records:</strong> numbers called and calling, time, duration, direction and call quality metrics.</li>
        <li><strong>Audio:</strong> the microphone is used only during a call or meeting you start or answer. Calls and voicemails are recorded only when your organization turns recording on.</li>
        <li><strong>Messages:</strong> text messages and team chat you send and receive through the service.</li>
        <li><strong>Contacts you add:</strong> names, numbers and companies that you or your organization enter. The apps do not read the contacts stored on your phone.</li>
        <li><strong>AI features:</strong> when your organization enables them, call recordings, voicemails and messages are transcribed and summarized.</li>
        <li><strong>Device data:</strong> a push notification token so incoming calls and messages can reach your phone, plus app version and operating system.</li>
        <li><strong>Security logs:</strong> IP address, browser or device type and sign-in times, used to protect accounts and investigate abuse.</li>
      </ul>
      <p>We do not use advertising identifiers, show ads, track you across other companies&apos; apps or websites, or sell personal data.</p>
      <p>No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. Text messaging originator opt-in data and consent will not be shared with any third parties. See the <a href="/sms-terms">SMS terms</a>.</p>

      <h2>How we use it</h2>
      <ul>
        <li>To connect calls, deliver messages and run meetings.</li>
        <li>To show your call history, voicemail, messages and contacts on each of your devices.</li>
        <li>To provide AI transcription and summaries when enabled.</li>
        <li>To bill your organization, keep the service secure and meet legal obligations such as carrier and emergency-calling rules.</li>
      </ul>

      <h2>Service providers</h2>
      <p>We share data only with providers that run parts of the service for us, under contracts that limit their use of it:</p>
      <ul>
        <li>Twilio — telephone network connectivity, SMS delivery and call media.</li>
        <li>Railway — application hosting and databases (United States).</li>
        <li>Apple Push Notification service and Google Firebase Cloud Messaging — delivering incoming-call and message alerts.</li>
        <li>An AI model provider — transcription and summaries, only when AI features are enabled.</li>
        <li>Stripe — payment processing for organizations that pay by card.</li>
      </ul>
      <p>We may also disclose data when the law requires it, for example in response to a valid court order.</p>

      <h2>Security</h2>
      <p>
        Data is encrypted in transit (TLS) and calls use encrypted media (SRTP). Sign-in tokens are kept in the iOS Keychain or
        Android Keystore. Each organization&apos;s data is isolated at the database level.
      </p>

      <h2>Retention</h2>
      <p>
        We keep data while your organization&apos;s account is active. Organizations can set retention periods for recordings
        and messages. When you delete your account, your profile, sign-in methods, devices and personal contacts are erased
        right away; call and message records that belong to your organization are kept but no longer linked to your name.
        Backups roll off within 30 days.
      </p>

      <h2>Your choices and rights</h2>
      <ul>
        <li>You can review and update your profile in the app or on the web.</li>
        <li>You can delete your account at any time in the app (Settings &rarr; Delete account) or as described on our <a href="/delete-account">account deletion page</a>.</li>
        <li>Depending on where you live, you may have the right to access, correct, export or delete your data, or to object to processing. Contact us to make a request.</li>
      </ul>

      <h2>Children</h2>
      <p>CloudConnect is a business service and is not directed to children under 16.</p>

      <h2>Changes</h2>
      <p>We will post changes here and update the date above. Significant changes will also be announced in the app.</p>

      <h2>Contact</h2>
      <p>{email ? <>Email <a href={`mailto:${email}`}>{email}</a> with any privacy question or request.</> : <>Use the <a href="/support">support page</a> for any privacy question or request.</>}</p>
    </>
  );
}
