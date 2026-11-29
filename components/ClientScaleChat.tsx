'use client';

import { useEffect } from 'react';

type ClientScaleCommand = [string, unknown];

declare global {
  interface Window {
    ClientScaleIQ?: ClientScaleCommand[];
  }
}

const sdkUrl = 'https://cdn.clientscaleiq.com/v1/sdk.js';

export default function ClientScaleChat({ siteKey }: { siteKey?: string }) {
  useEffect(() => {
    const key = siteKey?.trim();
    if (!key || document.querySelector('script[data-clientscaleiq-sdk]')) return;

    const queue = window.ClientScaleIQ ?? (window.ClientScaleIQ = []);
    queue.push([
      'init',
      {
        siteKey: key,
        chat: {
          enabled: true,
          greeting: 'Hi! Ask us anything about Vasai Realtors.',
          suggestedPrompts: [
            'What properties do you deal in?',
            'What are your office hours?',
            'How do I schedule a site visit?',
          ],
        },
      },
    ]);

    const script = document.createElement('script');
    script.src = sdkUrl;
    script.async = true;
    script.dataset.clientscaleiqSdk = 'true';
    document.head.append(script);
  }, [siteKey]);

  return null;
}
