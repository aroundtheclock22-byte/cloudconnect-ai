import type { Metadata } from 'next';
import { legal } from '@/lib/legal';

export const metadata: Metadata = { title: 'Terms of Service · CloudConnect AI' };

export default function Terms() {
  const { company, email, updated } = legal();
  return (
    <>
      <h1>Terms of Service</h1>
      <p className="text-sm text-slate-500">Last updated {updated}</p>
      <p>These terms govern use of CloudConnect AI, provided by {company}. By signing in you agree to them.</p>

      <h2>Accounts</h2>
      <p>Accounts are issued by an organization to its members. Keep your password private and tell your administrator or us if you suspect misuse.</p>

      <h2>Acceptable use</h2>
      <ul>
        <li>Follow all laws that apply to calls and messages, including consent rules for recording calls and for sending texts.</li>
        <li>Do not send spam, unsolicited marketing or messages to people who have opted out (replying STOP opts a recipient out).</li>
        <li>Do not use the service for fraud, harassment, robocalling or spoofing caller ID.</li>
        <li>Do not try to break, overload or bypass the security of the service.</li>
      </ul>

      <h2>Emergency calls</h2>
      <p>
        CloudConnect is an internet calling service. It is not a replacement for a regular phone for emergency calls. Emergency
        calls may not connect, or may not share your exact location, if your internet connection, power or device fails.
        Keep another way to reach emergency services.
      </p>

      <h2>Billing</h2>
      <p>Organizations pay the fees in their plan. Phone numbers, calling and messaging may carry usage charges shown in the admin portal.</p>

      <h2>Service changes and availability</h2>
      <p>We work to keep the service available but do not guarantee it will be uninterrupted. We may change or discontinue features with reasonable notice.</p>

      <h2>Ending use</h2>
      <p>You may stop using the service and delete your account at any time. We may suspend accounts that break these terms.</p>

      <h2>Disclaimers and liability</h2>
      <p>
        The service is provided &ldquo;as is&rdquo;. To the extent the law allows, {company} is not liable for indirect or
        consequential damages, and our total liability is limited to the fees paid for the service in the 12 months before the claim.
      </p>

      <h2>Contact</h2>
      <p>{email ? <>Questions about these terms: <a href={`mailto:${email}`}>{email}</a>.</> : <>Questions about these terms: see the <a href="/support">support page</a>.</>}</p>
    </>
  );
}
