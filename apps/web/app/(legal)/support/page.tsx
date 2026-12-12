import type { Metadata } from 'next';
import { legal } from '@/lib/legal';

export const metadata: Metadata = { title: 'Support · CloudConnect AI' };

export default function Support() {
  const { email } = legal();
  return (
    <>
      <h1>Support</h1>
      <p>Need help with CloudConnect AI on the web, iPhone or Android? {email ? <>Email <a href={`mailto:${email}`}>{email}</a> and we will reply within one business day.</> : <>Contact your organization&apos;s CloudConnect administrator.</>}</p>

      <h2>Common questions</h2>
      <h3 className="mt-5 font-semibold">How do I get an account?</h3>
      <p>Your organization&apos;s administrator invites you from the admin portal. Sign in with the email address the invitation was sent to.</p>
      <h3 className="mt-5 font-semibold">Incoming calls don&apos;t ring on my phone</h3>
      <p>Allow notifications and microphone access for CloudConnect in your phone&apos;s Settings, then sign out and back in. On Android, also allow &ldquo;Display over other apps&rdquo; / full-screen notifications if asked.</p>
      <h3 className="mt-5 font-semibold">The other person can&apos;t hear me</h3>
      <p>Check that CloudConnect has microphone permission and that no other app is using the microphone.</p>
      <h3 className="mt-5 font-semibold">My text message failed</h3>
      <p>The message shows the carrier&apos;s reason. Business texting in the US requires the sending number to be registered (A2P 10DLC) by your administrator.</p>
      <h3 className="mt-5 font-semibold">How do I delete my account?</h3>
      <p>See <a href="/delete-account">Delete your account</a>.</p>
    </>
  );
}
