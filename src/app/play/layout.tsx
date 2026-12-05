import type { Viewport } from 'next';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#f0e7d8',
};

export default function PlayLayout({ children }: { children: React.ReactNode }) {
  return children;
}
