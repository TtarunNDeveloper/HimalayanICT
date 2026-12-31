import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';

export const metadata = {
  title: { default: "Himalayan ICT Solutions | Web Design & Development", template: "%s | Himalayan ICT Solutions" },
  description: "Himalayan ICT Solutions provides web design, development, content creation, marketing and website management services.",
  // Keep this internal frontend review out of search engines until release approval.
  robots: { index: false, follow: false },
};
export default function RootLayout({ children }) {
  return <html lang="en"><body id="top"><Header/><main id="main">{children}</main><Footer/></body></html>;
}
