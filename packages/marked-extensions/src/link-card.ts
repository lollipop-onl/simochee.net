import { MarkedExtension } from 'marked';

export const linkCard: MarkedExtension = {
  renderer: {
    paragraph({ text }: { text: string }) {
      if (/^<link-card url=".+?"><\/link-card>$/.test(text)) {
        return text;
      }

      return `<p>${text}</p>`;
    },
    link({
      href,
      title,
      text,
    }: {
      href: string;
      title?: string | null | undefined;
      text: string;
    }) {
      if (href === text) {
        return `<link-card url="${href}"></link-card>`;
      }

      const titleAttr = title ? ` title="${title}"` : '';
      return `<a href="${href}"${titleAttr}>${text}</a>`;
    },
  },
};
