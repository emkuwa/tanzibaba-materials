import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import { AuthProvider } from '@/lib/auth';
import { business } from '@/data/businessFacts';
import { AnalyticsProviders } from '@/lib/analytics/providers';

const siteUrl = 'https://materials.tanzibaba.com';
const gaId = 'G-7KYD1RMSV9';
const pixelId = '984823598215170';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Tanzibaba — Premium Concrete, Aggregates & Building Materials Supplier | Tanzania',
    template: '%s | Tanzibaba — Premium Building Materials Tanzania',
  },
  description: 'Tanzibaba is Tanzania\'s premium building materials supplier. Premium ready-mix concrete, aggregates, gravel, washed sand, road base, concrete blocks, paving blocks and construction materials delivered across Tanzania.',
  keywords: ['premium concrete Tanzania', 'ready mix concrete Dar es Salaam', 'premium aggregates Tanzania', 'building materials Tanzania', 'washed sand Tanzania', 'concrete blocks Tanzania', 'construction materials Tanzania', 'premium building materials Tanzania'],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Tanzibaba — Premium Concrete, Aggregates & Building Materials Supplier | Tanzania',
    description: 'Tanzania\'s leading building materials supplier. Premium concrete, aggregates, blocks and construction materials.',
    url: siteUrl,
    siteName: 'Tanzibaba',
    type: 'website',
    locale: 'en_TZ',
    images: [{ url: '/images/og-brand-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tanzibaba — Premium Concrete, Aggregates & Building Materials Supplier',
    description: 'Tanzania\'s leading building materials supplier. Premium concrete, aggregates, blocks and construction materials.',
    images: ['/images/og-brand-image.png'],
  },
  verification: {
    google: 'Z_ScDUGbP5OYWvLJ-m3k0LS-pAmuKwds5VVkZm-4vcM',
  },
  category: 'construction',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization', '@id': siteUrl + '/#organization',
      name: business.name, url: siteUrl, logo: siteUrl + business.logo,
      telephone: business.phone, email: business.email,
      contactPoint: { '@type': 'ContactPoint', telephone: business.phone, contactType: 'customer service', availableLanguage: business.languages },
      areaServed: business.serviceAreas.map(name => ({ '@type': 'Place', name })),
      knowsAbout: ['Ready-mix concrete', 'Construction aggregates', 'Reinforcement steel', 'Pressure pipes', 'Construction boards', 'Concrete pumping'],
    },
    { '@type': 'WebSite', '@id': siteUrl + '/#website', name: business.name, url: siteUrl, publisher: { '@id': siteUrl + '/#organization' }, inLanguage: ['en', 'sw'] },
    // Legacy #business references remain supported without guessing a physical address.
    { '@type': 'Organization', '@id': siteUrl + '/#business', name: business.name, url: siteUrl, sameAs: { '@id': siteUrl + '/#organization' } },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/svg+xml" href="/images/logo/tanzibaba.svg" />
        <link rel="alternate icon" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#22c55e" />
        <Script id="gtm-base" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];`}
        </Script>
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtag/js?id=${gaId}'+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${gaId}');
            window.gtag = function(){ window.dataLayer.push(arguments); }
            gtag('js', new Date());
            gtag('config', '${gaId}');
          `}
        </Script>
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window,document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${pixelId}');
            fbq('track', 'PageView');
          `}
        </Script>
      </head>
      <body>
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element -- direct Meta no-JavaScript tracking pixel; optimization would change its semantics */}
          <img height="1" width="1" style={{ display: 'none' }} alt="" src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`} />
        </noscript>
        <AnalyticsProviders>
          <AuthProvider>{children}</AuthProvider>
        </AnalyticsProviders>
        {/* Raw script (not next/script) so entity JSON-LD is present in SSR HTML for crawlers */}
        <script
          id="schema-org"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Script id="whatsapp-tracking" strategy="afterInteractive">
          {`
            document.addEventListener('click', function(e) {
              // WhatsApp clicks
              var waTarget = e.target.closest('a[href*="wa.me"]');
              if (waTarget && typeof gtag !== 'undefined') {
                gtag('event', 'whatsapp_click', { 'event_category': 'contact', 'event_label': window.location.pathname });
              }
              // Phone clicks
              var telTarget = e.target.closest('a[href^="tel:"]');
              if (telTarget && typeof gtag !== 'undefined') {
                gtag('event', 'phone_click', { 'event_category': 'contact', 'event_label': telTarget.href.replace('tel:', '') });
              }
              // Get Price / Quote buttons
              var btnTarget = e.target.closest('button');
              if (btnTarget) {
                var txt = btnTarget.textContent || '';
                if ((txt.indexOf('Get Price') !== -1 || txt.indexOf('Get Quote') !== -1 || txt.indexOf('Send via WhatsApp') !== -1) && typeof gtag !== 'undefined') {
                  gtag('event', 'quote_request', { 'event_category': 'conversion', 'event_label': window.location.pathname });
                }
              }
            });
          `}
        </Script>
        <Script id="scroll-depth" strategy="afterInteractive">
          {`
            var tracked = {};
            window.addEventListener('scroll', function() {
              var h = document.documentElement.scrollHeight - window.innerHeight;
              if (h > 0) {
                var p = Math.round((window.scrollY / h) * 100);
                [25, 50, 75, 100].forEach(function(t) {
                  if (p >= t && !tracked[t]) {
                    tracked[t] = true;
                    if (typeof gtag !== 'undefined') {
                      gtag('event', 'scroll_depth', { 'event_category': 'engagement', 'event_label': t + '%', 'value': t });
                    }
                  }
                });
              }
            });
          `}
        </Script>
      </body>
    </html>
  );
}
