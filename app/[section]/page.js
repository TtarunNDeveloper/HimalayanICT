import Link from 'next/link';
import { notFound } from 'next/navigation';
import { sections, services, capabilities } from '../../lib/content';
import PageBanner from '../../components/PageBanner';
import Services from '../../components/Services';
import Icon from '../../components/Icon';

export function generateStaticParams() {
  return Object.keys(sections).map(section => ({ section }));
}
export const dynamicParams = false;
export async function generateMetadata({params}) {
  const { section } = await params;
  const page = sections[section];
  return page ? { title: page.title, description: page.intro } : {};
}
export default async function Section({params}) {
  const { section } = await params;
  const page = sections[section];
  if (!page) notFound();
  return <><PageBanner title={page.title}/><section className="section"><div className="wrap">
    <div className="section-heading"><span className="kicker">{page.kind === 'pending' ? 'Frontend preview' : 'Himalayan ICT Solutions'}</span><h2>{page.title}</h2><p>{page.intro}</p></div>
    {page.kind === 'pending' && <div className="pending-panel wide"><div className="pending-icon"><Icon name="layout" size={32}/></div><div><h3>Requirements pending confirmation</h3><p>{page.pending}</p><p>This page is a navigation-ready frontend shell. It contains no unapproved business claims or features.</p></div></div>}
    {page.kind === 'about' && <div className="cap-grid about-cap">{capabilities.map(c => <article className="cap-card" key={c.title}><div className="cap-icon"><Icon name={c.icon} size={32}/></div><h3>{c.title}</h3><p>{c.text}</p></article>)}</div>}
    {page.kind === 'services' && <Services detail/>}
    {page.kind === 'management' && <Services detail items={services.filter(s => s.group === 'Management')}/>}
    <div className="section-cta actions"><Link href="/contact-us/" className="button button-primary">Contact us <Icon name="arrow" size={18}/></Link><Link href="/" className="button button-neutral">Back to home</Link></div>
  </div></section></>;
}
