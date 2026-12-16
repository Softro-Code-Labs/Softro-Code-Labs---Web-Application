import { fontClasses, themeScript } from '../fonts';
import { site } from '@/content/site';
import '../globals.css';
import './card.css';
export const metadata = {
  metadataBase: new URL(site.url),
  robots: {
    index: false,
    follow: false
  },
  title: 'Business card | Softro Code Labs'
};
export default function CardLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return <html lang="en" className={fontClasses} suppressHydrationWarning><head><script dangerouslySetInnerHTML={{
        __html: themeScript
      }} /></head><body><main className="dc">{children}</main></body></html>;
}
