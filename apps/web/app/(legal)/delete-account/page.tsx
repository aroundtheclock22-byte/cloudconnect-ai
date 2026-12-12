import type { Metadata } from 'next';
import { legal } from '@/lib/legal';

export const metadata: Metadata = { title: 'Delete your account · CloudConnect AI' };

export default function DeleteAccount() {
  const { email } = legal();
  return (
    <>
      <h1>Delete your CloudConnect account</h1>
      <p>You can permanently delete your CloudConnect AI account yourself at any time.</p>

      <h2>In the iPhone or Android app</h2>
      <ul>
        <li>Open CloudConnect and go to the <strong>Settings</strong> tab.</li>
        <li>Tap <strong>Delete account</strong>, enter your password to confirm, and tap <strong>Delete</strong>.</li>
      </ul>

      <h2>Without the app</h2>
      <p>{email ? <>Email <a href={`mailto:${email}?subject=Delete%20my%20CloudConnect%20account`}>{email}</a> from the address you sign in with and ask us to delete your account. We complete requests within 7 days.</> : <>Ask your organization&apos;s CloudConnect administrator to delete your user.</>}</p>

      <h2>What is deleted</h2>
      <ul>
        <li>Erased immediately: your name, email, password, sign-in methods, two-factor settings, registered devices and push tokens, and contacts you saved personally.</li>
        <li>Kept by your organization: call logs, voicemails, recordings and messages that are part of your organization&apos;s business records. They are no longer linked to your name and follow your organization&apos;s retention settings.</li>
        <li>Backups containing your data are overwritten within 30 days.</li>
      </ul>
      <p>If you are the only owner of an organization that still has other members, make another member an owner first.</p>
    </>
  );
}
