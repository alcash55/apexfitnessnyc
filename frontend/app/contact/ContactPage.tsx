'use client';

import { useState } from 'react';

import useContact from './useContact';

import ContactSubmit from '@/app/contact/ContactSubmit';
import ContactHoneypot from '@/app/contact/ContactHoneypot';
import ContactConsent from '@/app/contact/ContactConsent';
import ContactHeader from '@/app/contact/ContactHeader';
import ContactReachFields from '@/app/contact/ContactReachFields';
import ContactNameFields from '@/app/contact/ContactNameFields';

export default function ContactPage(): React.JSX.Element {
  const { form, setForm, submit, status, message, fieldErrors } = useContact();
  const [consent, setConsent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value,
    });
  };

  function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!consent) return;
    void submit();
  }

  return (
    <div className="section" style={{ minHeight: 'calc(100vh - 72px)' }}>
      <div className="section-inner">
        <ContactHeader />

        <form className="max-w-[860px] flex flex-col gap-8" noValidate onSubmit={handleSubmit}>
          <ContactNameFields form={form} handleChange={handleChange} fieldErrors={fieldErrors} />

          <ContactReachFields form={form} handleChange={handleChange} fieldErrors={fieldErrors} />

          <ContactConsent consent={consent} setConsent={setConsent} />

          <ContactHoneypot form={form} handleChange={handleChange} />

          <ContactSubmit consent={consent} status={status} message={message} />
        </form>
      </div>
    </div>
  );
}
