import Link from 'next/link';
import { company } from '../lib/content';
import Icon from './Icon';

export default function Footer() {
  return <footer className="footer" id="footer">
    <div className="wrap footer-grid">
      <div><span className="footer-logo"><img src="/images/logo.png" width="635" height="86" alt={company.name}/></span>
      <p>Web design, development, marketing and management services.</p>
      <Link href="/contact-us/" className="button button-light">Get in touch <Icon name="arrow" size={18}/></Link></div>
      <div><h2>Useful information</h2><div className="footer-details"><a href={company.map} target="_blank" rel="noreferrer"><Icon name="pin"/><span>{company.address}</span></a>
        <a href={'mailto:' + company.email}><Icon name="mail"/><span>{company.email}</span></a></div>
      <div className="footer-nav"><Link href="/about-us/">About us</Link><Link href="/solutions/">Solutions</Link><Link href="/contact-us/">Contact us</Link></div></div>
      <div><h2>Find map location</h2><a className="map-card" href={company.map} target="_blank" rel="noreferrer"><div className="map-art" aria-hidden="true"><i/><i/><i/><i/><span><Icon name="pin" size={30}/></span></div><span>Covent Garden, London <Icon name="external" size={16}/></span></a></div>
    </div>
    <div className="wrap footer-bottom"><span>© {new Date().getFullYear()} Himalayan ICT Solutions. All rights reserved.</span><a href="#top">Back to top <Icon name="up" size={17}/></a></div>
  </footer>;
}
