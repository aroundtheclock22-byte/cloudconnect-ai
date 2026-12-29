import type { Metadata } from 'next';
import { legal } from '@/lib/legal';

export const metadata: Metadata = { title: 'SMS Terms and Conditions · CloudConnect AI' };

/** Terms for text messages sent from business numbers on this platform; linked from the A2P 10DLC campaign registration. */
export default function SmsTerms() {
  const { email } = legal();
  return (
    <>
      <h1>SMS Terms and Conditions</h1>
      <p className="text-sm text-slate-500">Last updated December 29, 2026</p>
      <p>
        These terms cover text messages sent through CloudConnect AI by Around The Clock Construction &amp; Repair LLC and the
        businesses it operates: Around The Clock Construction and Doctor Bird Food &amp; Beverage.
      </p>

      <h2>Program description</h2>
      <p>
        We send customer care messages: replies to your texts, follow-ups on estimates and service requests, appointment
        confirmations, and booking and order updates. We do not send marketing messages through this program.
      </p>

      <h2>How you opt in</h2>
      <p>
        You opt in by texting or calling one of our business numbers, by requesting service on our website, or by asking us for
        updates during a service visit. Consent to receive texts is not a condition of any purchase.
      </p>

      <h2>Message frequency and cost</h2>
      <ul>
        <li>Message frequency varies with your requests and appointments.</li>
        <li>Message and data rates may apply, according to your mobile plan.</li>
      </ul>

      <h2>Opting out and help</h2>
      <ul>
        <li>Reply <strong>STOP</strong> at any time to stop receiving messages. We will send one message confirming you are unsubscribed.</li>
        <li>Reply <strong>START</strong> to subscribe again.</li>
        <li>Reply <strong>HELP</strong> for help{email ? <>, or email <a href={`mailto:${email}`}>{email}</a></> : <>, or see our <a href="/support">support page</a></>}.</li>
      </ul>

      <h2>Carriers</h2>
      <p>Mobile carriers are not liable for delayed or undelivered messages.</p>

      <h2>Privacy</h2>
      <p>
        No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. Text
        messaging originator opt-in data and consent will not be shared with any third parties. See our{' '}
        <a href="/privacy">Privacy Policy</a>.
      </p>
    </>
  );
}
