import { useState, useEffect } from 'react';

type OgpData = {
  title: string;
  description?: string;
  imageUrl?: string;
  siteName?: string;
};

export function LinkCard({ url }: { url: string }) {
  const [data, setData] = useState<OgpData | undefined>();

  const domain = (() => {
    try {
      return new URL(url).hostname;
    } catch {
      return '';
    }
  })();

  useEffect(() => {
    const fetchInfo = async () => {
      const workerEndpoint = new URL(
        import.meta.env.PUBLIC_WORKER_OGP_ENDPOINT,
      );
      const target = new URL(url);
      target.hash = '';
      workerEndpoint.searchParams.append('url', target.toString());

      const res = await fetch(workerEndpoint);
      if (!res.ok) return;
      setData(await res.json());
    };
    fetchInfo();
  }, [url]);

  if (!data) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer">
        {url}
      </a>
    );
  }

  return (
    <div>
      <a
        className="border-divider hover:bg-secondary block overflow-hidden rounded-md border no-underline"
        href={url}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="flex h-32 items-center justify-between gap-2">
          <span className="overflow-hidden p-4">
            <span className="text-body line-clamp-1 space-x-2 text-xs">
              <img
                className="inline h-4 w-4"
                src={`https://www.google.com/s2/favicons?domain=${domain}`}
                alt=""
              />
              <span className="leading-md">{data.siteName || domain}</span>
            </span>
            <span className="text-md text-body mt-2 line-clamp-2 font-medium">
              {data.title}
            </span>
            {data.description && (
              <span className="text-description mt-1 line-clamp-1 text-sm">
                {data.description}
              </span>
            )}
          </span>
          {data.imageUrl && (
            <img
              className="aspect-square h-full object-cover md:aspect-auto"
              src={data.imageUrl}
              alt="リンク先ページのサムネイル"
              loading="lazy"
            />
          )}
        </span>
      </a>
    </div>
  );
}
