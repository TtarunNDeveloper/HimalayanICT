import Link from 'next/link';
import Icon from './Icon';
import { services } from '../lib/content';

export default function Services({ items = services, detail = false }) {
  return <div className="service-grid">{items.map(service => <article className="service-card" key={service.id} id={detail ? service.id : undefined}>
    <div className="service-image"><img src={service.image} alt="" width="768" height="538" loading="lazy"/></div>
    <div className="service-body"><span className="service-category">{service.group}</span><h3>{service.title}</h3><p>{service.description}</p>
      <Link className="text-link" href={detail ? '/contact-us/#enquiry' : '/solutions/#' + service.id}>{detail ? "Enquire about this service" : "Explore service"} <Icon name="arrow" size={17}/></Link>
    </div>
  </article>)}</div>;
}
