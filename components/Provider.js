
// /app/providers.jsx
'use client';

import { SessionProvider } from 'next-auth/react';

/**
 * Wraps the application with the NextAuth SessionProvider.
 * This is necessary for using hooks like useSession() and signIn() in client components.
 */
export default function NextAuthProviders({ children }) {
  return (
    <SessionProvider>
      {children}
    </SessionProvider>
  );
}
