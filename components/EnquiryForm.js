'use client';
import { useState } from 'react';
import { company } from '../lib/content';
import Icon from './Icon';
const blank = { name: '', email: '', telephone: '', company: '', message: '' };
export default function EnquiryForm() {
  const [form, setForm] = useState(blank);
  const [review, setReview] = useState(null);
  const [error, setError] = useState('');
  const change = e => { setForm({ ...form, [e.target.name]: e.target.value }); setReview(null); setError(''); };
  const handleSubmit = e => {
    e.preventDefault();
    const cleaned = Object.fromEntries(Object.entries(form).map(([k,v]) => [k,v.trim()]));
    if (!cleaned.name || cleaned.message.length < 3) {
      setError('Please enter your name and a message of at least three characters.');
      return;
    }
    setError('');
    setReview(cleaned);
  };
  const mailBody = review ? ['Hello Himalayan ICT Solutions,', '', review.message, '', 'Name: '+review.name, 'Email: '+review.email, 'Telephone: '+(review.telephone || 'Not provided'), 'Company: '+(review.company || 'Not provided')].join('\n') : '';
  const mailto = 'mailto:'+company.email+'?subject='+encodeURIComponent('Website enquiry')+'&body='+encodeURIComponent(mailBody);
  return <form id="enquiry" className="enquiry-card" onSubmit={handleSubmit}>
    <span className="kicker">Enquiries</span><h2>Send us a message</h2>
    <p>Tell us about your requirements.</p>
    <p className="form-note"><strong>Frontend preview:</strong> this form validates and prepares your enquiry. It does not send or save anything.</p>
    <div className="form-fields">
      <label>Your name <span>*</span><input name="name" autoComplete="name" value={form.name} onChange={change} placeholder="Full name" required maxLength="100"/></label>
      <label>Your email <span>*</span><input name="email" type="email" autoComplete="email" value={form.email} onChange={change} placeholder="name@example.com" required maxLength="254"/></label>
      <label>Telephone <small>(optional)</small><input name="telephone" type="tel" autoComplete="tel" value={form.telephone} onChange={change} placeholder="Include country code" maxLength="32"/></label>
      <label>Company <small>(optional)</small><input name="company" autoComplete="organization" value={form.company} onChange={change} placeholder="Company / organisation" maxLength="150"/></label>
      <label className="full-field">Your message <span>*</span><textarea name="message" value={form.message} onChange={change} rows="5" required minLength="3" maxLength="2000" placeholder="What would you like to discuss?"/></label>
    </div>
    {error && <p role="alert" className="form-error">{error}</p>}
    <button className="button button-primary" type="submit">Review enquiry <Icon name="arrow" size={18}/></button>
    {review && <div role="status" className="review-card"><div className="review-title"><Icon name="check"/> Enquiry prepared — not sent</div><p>Check the details before opening your email app.</p><dl><dt>Name</dt><dd>{review.name}</dd><dt>Email</dt><dd>{review.email}</dd><dt>Telephone</dt><dd>{review.telephone || 'Not provided'}</dd><dt>Company</dt><dd>{review.company || 'Not provided'}</dd><dt>Message</dt><dd className="message-preview">{review.message}</dd></dl><div className="actions"><a href={mailto} className="button button-primary">Open email draft <Icon name="mail" size={18}/></a><button type="button" className="button button-neutral" onClick={() => setReview(null)}>Edit details</button></div></div>}
  </form>;
}
