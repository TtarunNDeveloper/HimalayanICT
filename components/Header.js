'use client';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { company, nav } from '../lib/content';
import Icon from './Icon';

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const normalize = (value) => value.replace(/\/$/, '') || '/';
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <div className="topbar"><div className="wrap topbar-inner">
      <span className="preview-label"><span className="status-dot"/> WEBSITE UNDER CONSTRUCTION</span>
      <a href={company.map} target="_blank" rel="noreferrer"><Icon name="pin" size={15}/><span>{company.address}</span></a>
    </div></div>
    <header className="site-header">
      <div className="wrap brand-row">
        <Link href="/" onClick={() => setOpen(false)} className="brand" aria-label={company.name + " home"}>
          <img src="/images/logo.png" alt={company.name} width="635" height="86"/>
        </Link>
        <Link className="brand-action" href="/contact-us/"><Icon name="mail" size={19}/> Get in touch <Icon name="arrow" size={16}/></Link>
        <button type="button" className="menu-button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}><Icon name={open ? "close" : "menu"}/></button>
      </div>
      <nav id="site-navigation" className={'nav ' + (open ? 'open' : '')} aria-label="Main navigation" onKeyDown={(e) => { if (e.key === 'Escape') setOpen(false); }}>
        <div className="wrap nav-inner">{nav.map(([label, href]) => <Link key={href} href={href} aria-current={normalize(pathname) === normalize(href) ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>)}</div>
      </nav>
    </header>
  </>;
}
