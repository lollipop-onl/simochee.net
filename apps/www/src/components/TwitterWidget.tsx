import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    twttr?: {
      widgets: {
        createTweet: (
          tweetId: string,
          container: HTMLElement,
          options: Record<string, unknown>,
        ) => Promise<void>;
      };
    };
  }
}

function loadTwitterScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.twttr) {
      resolve();
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://platform.twitter.com/widgets.js';
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('twitter widget load failed'));
    document.head.appendChild(script);
  });
}

export function TwitterWidget({ tweetId }: { tweetId: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const init = async () => {
      await loadTwitterScript();
      if (containerRef.current && window.twttr) {
        window.twttr.widgets.createTweet(tweetId, containerRef.current, {
          theme: 'light',
        });
      }
    };
    init();
  }, [tweetId]);

  return <div ref={containerRef} className="grid place-items-center" />;
}
