'use client';
import { useState } from 'react';
import Link from 'next/link';
import { slides } from '../lib/content';
import Icon from './Icon';
export default function Hero() {
  const [i, setI] = useState(0);
  const slide = slides[i];
  const move = (delta) => setI((i + delta + slides.length) % slides.length);
  return <section className="hero" aria-label="Introduction">
    <div className="wrap hero-grid">
      <div className="hero-copy" aria-live="polite">
        <div className="kicker hero-kicker"><span/> {slide.label}</div>
        <h1>{slide.title}</h1><p>{slide.description}</p>
        <div className="actions"><Link href="/contact-us/" className="button button-primary">Contact us <Icon name="arrow" size={20}/></Link><Link href="#services" className="button button-outline">Explore our services</Link></div>
        <div className="slide-controls" aria-label="Intro slides"><button type="button" onClick={() => move(-1)} aria-label="Previous slide"><Icon name="back" size={20}/></button>{slides.map((s, index) => <button key={s.title} type="button" className={'slide-dot '+(i === index ? 'current' : '')} aria-label={'Show slide '+(index + 1)} aria-pressed={i === index} onClick={() => setI(index)}/>)}<button type="button" onClick={() => move(1)} aria-label="Next slide"><Icon name="chevron" size={20}/></button></div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="orb orb-one"/><div className="orb orb-two"/>
        <div className="browser-art"><div className="window-top"><i/><i/><i/><span/></div><div className="window-content"><div className="art-top"><span>ICT</span><i/><i/><i/></div><div className="art-head"><div><b/><b/><em/><em/><small/></div><div className="art-visual"><div/><div/><div/></div></div><div className="art-cards"><i/><i/><i/></div></div></div>
        <div className="float-art float-left"><Icon name="layout" size={24}/><span>Web design</span></div>
        <div className="float-art float-right"><Icon name="globe" size={24}/><span>Web solutions</span></div>
      </div>
    </div>
  </section>;
}
