import type { Metadata, Viewport } from 'next';
import { Inter, Roboto_Mono } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const robotoMono = Roboto_Mono({
  variable: '--font-roboto-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#29abe2',
};

export const metadata: Metadata = {
  title: 'SheetSync',
  description: 'Next-Gen Inventory Management',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'SheetSync',
  },
  icons: {
    icon: '/logo.ico',
    apple: '/logo-pwa.jpg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
       <head>
        <link rel="icon" href="/logo.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/logo-pwa.jpg" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Recover from stale deployment chunks without repeatedly clearing all offline data.
              (function() {
                var recoveryKey = 'last_chunk_recovery';
                function recover() {
                  try {
                    var lastReload = Number(sessionStorage.getItem(recoveryKey) || 0);
                    var now = Date.now();
                    if (now - lastReload < 10000) return;
                    sessionStorage.setItem(recoveryKey, String(now));
                    window.location.reload();
                  } catch (_) {
                    window.location.reload();
                  }
                }

                window.addEventListener('error', function(event) {
                  var message = event && event.message || '';
                  if (/Loading chunk [\\d]+ failed|ChunkLoadError/i.test(message)) recover();
                }, true);

                window.addEventListener('unhandledrejection', function(event) {
                  var reason = event && event.reason;
                  var message = reason && reason.message || '';
                  if (/Loading chunk [\\d]+ failed|ChunkLoadError/i.test(message)) recover();
                });
              })();

              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js').then(function(registration) {
                    registration.update();
                  }).catch(function(error) {
                    console.error('SheetSync: SW Error', error);
                  });
                });
              }
            `,
          }}
        />
      </head>
      <body className={`${inter.variable} ${robotoMono.variable} font-sans antialiased`} suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
