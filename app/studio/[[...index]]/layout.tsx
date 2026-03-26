export const dynamic = 'force-static';

export { metadata } from 'next-sanity/studio';

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
