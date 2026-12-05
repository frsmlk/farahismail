import type { Viewport } from 'next';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#6f651e',
};

export default function PlayLayout({ children }: { children: React.ReactNode }) {
  return children;
}
