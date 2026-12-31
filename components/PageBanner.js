import Link from 'next/link';
import Icon from './Icon';
export default function PageBanner({ title }) {
  return <section className="page-banner"><div className="wrap"><div className="breadcrumbs"><Link href="/">Home</Link><Icon name="chevron" size={15}/><span aria-current="page">{title}</span></div><h1>{title}</h1></div></section>;
}
