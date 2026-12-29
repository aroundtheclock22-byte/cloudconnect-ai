import Link from 'next/link';

/** Public legal/support pages linked from the App Store and Google Play listings. No sign-in required. */
export const dynamic = 'force-dynamic';

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white text-slate-800">
      <header className="border-b border-slate-200">
        <nav className="mx-auto flex max-w-3xl flex-wrap items-center gap-x-5 gap-y-2 px-4 py-4 text-sm">
          <Link href="/" className="mr-auto font-semibold text-brand-700">CloudConnect AI</Link>
          <Link href="/privacy" className="text-slate-600 hover:text-slate-900">Privacy</Link>
          <Link href="/terms" className="text-slate-600 hover:text-slate-900">Terms</Link>
          <Link href="/sms-terms" className="text-slate-600 hover:text-slate-900">SMS terms</Link>
          <Link href="/support" className="text-slate-600 hover:text-slate-900">Support</Link>
          <Link href="/delete-account" className="text-slate-600 hover:text-slate-900">Delete account</Link>
        </nav>
      </header>
      <main className="legal mx-auto max-w-3xl px-4 py-10 leading-relaxed [&_h1]:mb-2 [&_h1]:text-3xl [&_h1]:font-semibold [&_h2]:mb-2 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-semibold [&_li]:mt-1 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6 [&_a]:text-brand-700 [&_a]:underline">
        {children}
      </main>
    </div>
  );
}
