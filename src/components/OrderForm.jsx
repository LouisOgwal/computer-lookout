// components/OrderForm.jsx
import { useState } from 'react';
import styles from './OrderForm.module.css';

export default function OrderForm() {
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    const data = new FormData(e.target);

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
      });
      const json = await res.json();

      if (json.success) {
        setStatus('success');
        e.target.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h3>Request a Repair</h3>

      {/* Web3Forms config — hidden fields */}
      <input type="hidden" name="access_key" value="YOUR_WEB3FORMS_KEY" />
      <input type="hidden" name="subject" value="New Repair Request from Website" />
      <input type="hidden" name="from_name" value="Repair Website" />

      <input name="name" placeholder="Your name" required />
      <input name="email" type="email" placeholder="Your email" required />
      <input name="phone" placeholder="Your phone" required />
      <textarea name="issue" placeholder="Describe the device / issue" rows={4} required />

      <button type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Submit Request'}
      </button>

      {status === 'success' && (
        <p className={styles.success}>✅ Request sent! We'll reply to your email soon.</p>
      )}
      {status === 'error' && (
        <p className={styles.error}>❌ Something went wrong. Please try WhatsApp instead.</p>
      )}
    </form>
  );
}