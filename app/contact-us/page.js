import PageBanner from '../../components/PageBanner';
import EnquiryForm from '../../components/EnquiryForm';
import Icon from '../../components/Icon';
import { company } from '../../lib/content';

export const metadata = { title: 'Contact Us', description: 'Contact Himalayan ICT Solutions to discuss your website and digital requirements.' };
export default function Contact() {
  return <><PageBanner title="Contact Us"/><section className="section contact-section"><div className="wrap contact-grid">
    <div className="contact-info"><span className="kicker">Contact information</span><h2>Get in touch</h2><p>For web design, development, marketing or website management enquiries, contact us using the details below.</p>
      <a className="info-row" href={company.map} target="_blank" rel="noreferrer"><div className="info-icon"><Icon name="pin" size={25}/></div><div><h3>Find us</h3><p>{company.address}</p><span className="text-link">Open in Maps <Icon name="external" size={15}/></span></div></a>
      <a className="info-row" href={'mailto:' + company.email}><div className="info-icon"><Icon name="mail" size={25}/></div><div><h3>Email us</h3><p>{company.email}</p></div></a>
      <div className="contact-help"><Icon name="globe" size={26}/><div><h3>Tell us what you need</h3><p>Share your requirements so the appropriate solution can be discussed.</p></div></div>
    </div><EnquiryForm/>
  </div></section></>;
}
