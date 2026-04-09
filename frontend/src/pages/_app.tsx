import '@/styles/globals.css';
import type { AppProps } from 'next/app';
import { useEffect } from 'react';
import { initErrorReporter } from '@/lib/errorReporter';
import AppLayout from '@/components/layout/AppLayout';

export default function App({ Component, pageProps }: AppProps) {
  useEffect(() => { initErrorReporter(); }, []);
  return (
    <AppLayout>
      <Component {...pageProps} />
    </AppLayout>
  );
}