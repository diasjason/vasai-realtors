'use client';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { enquiryInterests, enquiryLocations, enquiryConfigurations, purchaseBudgets, rentalBudgets, isRentalCategory, type EnquiryContext } from '../lib/enquiry';
import { whatsapp } from '../lib/catalog';

export default function EnquiryForm({ context, close, onEvent }: {
  context: EnquiryContext;
  close?: () => void;
  onEvent?: (event: string) => void;
}) {
  const [category, setCategory] = useState(() => enquiryInterests.some(item => item.category === context.category) ? context.category : '');
  const [result, setResult] = useState<{id: string; crmAccepted: boolean} | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [renderedAt] = useState(() => Date.now());
  const requestId = useRef('');
  const submitting = useRef(false);
  const interestEdited = useRef(false);
  useEffect(() => {
    if (!interestEdited.current) setCategory(enquiryInterests.some(item => item.category === context.category) ? context.category : '');
  }, [context.category]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    submitting.current = true;
    setError('');
    setBusy(true);
    if (!requestId.current) requestId.current = crypto.randomUUID();
    const fields = new FormData(event.currentTarget);
    const interest = enquiryInterests.find(item => item.category === category);
    const query = new URLSearchParams(window.location.search);
    const payload = {
      ...Object.fromEntries(fields.entries()),
      formVariant: 'master',
      interestedIn: interest?.label,
      category,
      consent: fields.get('consent') === 'on',
      renderedAt,
      requestId: requestId.current,
      service: context.service || interest?.label || category,
      sourceCategory: context.category,
      source: window.location.pathname,
      propertyId: context.propertyId,
      projectId: context.projectId,
      projectName: context.projectName,
      contextBudget: context.budget,
      utm: {
        source: query.get('utm_source') || undefined,
        medium: query.get('utm_medium') || undefined,
        campaign: query.get('utm_campaign') || undefined,
      },
    };
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(payload),
      });
      const data = await response.json() as {id: string; crmAccepted: boolean; error?: string};
      if (!response.ok) throw new Error(data.error || 'Unable to confirm your enquiry. Please retry.');
      setResult(data);
      sessionStorage.setItem('vr-enquired', '1');
      // Successful enquiries are counted by the server after the durable save.

      if (context.popup) onEvent?.('popup_conversion');
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Unable to send. Please retry.');
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  }

  if (result) return <div className="form-success" role="status">
    <CheckCircle2 size={42}/>
    <h3>Your requirement is saved.</h3>
    <p>{result.crmAccepted ? 'Our enquiry system accepted your details. The team can now review your requirement.' : 'Your details are safely saved in the website enquiry inbox. CRM delivery is pending and is flagged for the team to retry.'}</p>
    <small>Reference: {result.id.slice(0,8).toUpperCase()}</small>
    <a className="btn outline" target="_blank" rel="noopener noreferrer" href={whatsapp + '?text=' + encodeURIComponent('Hello Vasai Realtors, I have shared a ' + category + ' enquiry. Reference ' + result.id.slice(0,8).toUpperCase() + '. Please assist me.')} onClick={() => onEvent?.('whatsapp_click')}>Also contact on WhatsApp <ArrowUpRight size={18}/></a>
    {close && <button className="text-link" onClick={close}>Back to exploring <ArrowRight size={16}/></button>}
  </div>;

  return <form onSubmit={submit} className="enquiry-form master-enquiry-form">
    <div className="fields master-enquiry-fields">
      <label>Full Name <span>*</span><input name="name" autoComplete="name" placeholder="Enter your full name." required maxLength={100}/></label>
      <label>Mobile Number <span>*</span><input name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="Enter your mobile number." pattern="(\+91 ?)?[6-9][0-9]{9}" title="Enter a valid 10-digit Indian mobile number, optionally preceded by +91" required/></label>
      <label>Interested In <span>*</span><select name="interestedIn" required value={category} onChange={event => {interestEdited.current = true; setCategory(event.target.value)}}>
        <option value="" disabled>Select your requirement</option>
        {enquiryInterests.map(item => <option key={item.category} value={item.category}>{item.label}</option>)}
      </select></label>
      <label>Preferred Location <span>*</span><select name="location" required defaultValue={enquiryLocations.includes(context.location || '') ? context.location : ''}>
        <option value="" disabled>Select your location</option>
        {enquiryLocations.map(value => <option key={value}>{value}</option>)}
      </select></label>
      <label>Configuration <span>*</span><select name="configuration" required defaultValue="">
        <option value="" disabled>Select configuration</option>
        {enquiryConfigurations.map(value => <option key={value}>{value}</option>)}
      </select></label>
      <label>Budget / Expected Price<select name="budget" required defaultValue="" key={isRentalCategory(category) ? 'rental' : 'purchase'}>
        <option value="" disabled>Select your budget</option>
        {(isRentalCategory(category) ? rentalBudgets : purchaseBudgets).map(value => <option key={value}>{value}</option>)}
      </select></label>
      <label className="full">Additional Requirements<textarea name="notes" rows={6} placeholder="Tell us more about your property requirements..." maxLength={6000}/></label>
    </div>
    <label className="consent"><input name="consent" type="checkbox" required/><span>I agree to be contacted by Vasai Realtors by phone, WhatsApp or email about this enquiry. <a href="https://vasai-realtors.clientscaleiq.chatgpt.site/privacy">Privacy policy</a></span></label>
    {error && <div className="error" role="alert">{error}</div>}
    <button className="btn gold wide" type="submit" disabled={busy}>{busy ? 'Saving your enquiry…' : 'GET FREE PROPERTY ASSISTANCE'}<ArrowUpRight size={18}/></button>
  </form>;
}
