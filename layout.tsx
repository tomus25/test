import './globals.css';
import { Inter, JetBrains_Mono } from 'next/font/google';
import type { Metadata } from 'next';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  title: 'ReceiptVault — Smart receipts & warranty locker',
  description: 'Forward receipts. We auto‑organize, track return windows, and keep warranties in one place. Tax-ready exports.',
  openGraph: {
    title: 'ReceiptVault',
    description: 'Smart receipts & warranty locker',
    images: ['/favicon.svg'],
    type: 'website'
  },
  icons: { icon: '/favicon.svg' }
};

function FacebookPixel(){
  const id = process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID;
  if(!id) return null;
  return (
    <>
      <script dangerouslySetInnerHTML={{__html:`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod? n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode!.insertBefore(t,s)}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js'); fbq('init', '${id}'); fbq('track', 'PageView');`}} />
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img height="1" width="1" style={{display:'none'}} src={`https://www.facebook.com/tr?id=${id}&ev=PageView&noscript=1`} alt="" />
      </noscript>
    </>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }){
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body>
        <FacebookPixel />
        {children}
      </body>
    </html>
  );
}
