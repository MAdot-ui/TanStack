import { createRootRoute, HeadContent, Scripts } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import normalizeCss from 'normalize.css?url';
import * as React from 'react';
import materialIcons from './material-icons.css?url';

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Rent a house' },
    ],
    links: [
      { rel: 'icon', type: 'image/png', href: '/home-logo.png' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap' },
      { rel: 'stylesheet', href: normalizeCss },
      { rel: 'stylesheet', href: materialIcons },
    ],
  }),
  shellComponent: RootComponent,
});

function RootComponent({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body style={{ fontFamily: "'Roboto', sans-serif" }}>
        <main>{children}</main>
        <TanStackRouterDevtools />
        <Scripts />
      </body>
    </html>
  );
}
