import Link from 'next/link';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Icon from '../components/Icon';
import { capabilities } from '../lib/content';
export default function Home() {
  return <>
    <Hero/>
    <section className="section welcome" id="about"><div className="wrap welcome-grid">
      <div><span className="kicker">Who we are</span><h2>Welcome to<br/> Himalayan ICT Solutions</h2><p>We design and develop websites and web applications, bringing together web design, web development, digital marketing and website management.</p><p>Explore our service areas or get in touch to discuss your business requirements.</p><Link href="/about-us/" className="button button-neutral">Learn more <Icon name="arrow" size={18}/></Link></div>
      <div className="welcome-visual" aria-hidden="true"><div className="welcome-tile tile-one"><Icon name="layout" size={44}/><strong>Design</strong><span>Websites</span></div><div className="welcome-tile tile-two"><Icon name="globe" size={36}/><strong>Develop</strong></div><div className="welcome-tile tile-three"><Icon name="megaphone" size={36}/><strong>Market</strong></div><div className="welcome-tile tile-four"><Icon name="settings" size={44}/><strong>Manage</strong><span>Digital presence</span></div></div>
    </div></section>
    <section className="section" id="services"><div className="wrap"><div className="section-heading center"><span className="kicker">What we do</span><h2>Web Development Services</h2><p>Explore the service categories available on our existing website.</p></div><Services/><div className="center section-cta"><Link href="/solutions/" className="button button-neutral">View all services <Icon name="arrow" size={18}/></Link></div></div></section>
    <section className="section capabilities" id="capabilities"><div className="wrap"><div className="section-heading center"><span className="kicker">Our capabilities</span><h2>Our ICT caters for</h2><p>Design, marketing and management for websites and applications.</p></div><div className="cap-grid">{capabilities.map(c => <article className="cap-card" key={c.title}><div className="cap-icon"><Icon name={c.icon} size={32}/></div><h3>{c.title}</h3><p>{c.text}</p></article>)}</div></div></section>
    <section className="section projects" id="projects"><div className="wrap projects-grid"><div><span className="kicker">Portfolio</span><h2>Our websites &amp; projects</h2><p>Explore our website development capabilities and discuss how we can help with your next project.</p><Link className="text-link" href="/contact-us/">Discuss a project <Icon name="arrow" size={18}/></Link></div><div className="pending-panel"><div className="pending-icon"><Icon name="layout" size={32}/></div><div><span className="kicker">Content awaiting approval</span><h3>Project showcase</h3><p>Company and client website details will be added once the project names, descriptions and links are confirmed.</p></div></div></div></section>
    <section className="contact-band"><div className="wrap contact-band-inner"><div><span className="kicker">Let's connect</span><h2>Have a website project in mind?</h2><p>Share your requirements with Himalayan ICT Solutions.</p></div><Link href="/contact-us/" className="button button-primary">Contact us <Icon name="arrow" size={20}/></Link></div></section>
  </>;
}
