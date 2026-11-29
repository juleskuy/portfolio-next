'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function RootRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    const cookieMatch = document.cookie.match(/(?:^|;\s*)NEXT_LOCALE=(en|id)/);
    const browserLang = navigator.language?.toLowerCase().startsWith('id') ? 'id' : 'en';
    const target = cookieMatch ? cookieMatch[1] : browserLang;
    router.replace(`/${target}`);
  }, [router]);

  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-[#111116] px-[16px] font-mono text-caption-10 text-white uppercase">
      <noscript>
        <meta httpEquiv="refresh" content="1;url=/en" />
      </noscript>
      <p>Routing to juleskuy.cloud/en ...</p>
      <div className="mt-[12px] flex gap-[16px] text-[#9285ff]">
        <Link href="/en" className="underline">
          English (/en)
        </Link>
        <Link href="/id" className="underline">
          Indonesia (/id)
        </Link>
      </div>
    </main>
  );
}
