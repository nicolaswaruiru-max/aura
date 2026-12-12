'use client';

import { useEffect, useState } from 'react';

type Result = { status: string; message?: string; packageName?: string; amount?: number; currency?: string; reference?: string };
const money = (n: number) => `KSh ${n.toLocaleString('en-KE')}`;

export default function PaymentComplete() {
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const reference = new URLSearchParams(window.location.search).get('reference');
    if (!reference) { setResult({ status: 'pending', message: 'No payment reference was provided.' }); setLoading(false); return; }
    fetch(`/api/paystack/verify?reference=${encodeURIComponent(reference)}`, { cache: 'no-store' })
      .then(async response => { const data = await response.json(); if (!response.ok) throw new Error(data.error || 'Unable to verify payment.'); return data; })
      .then(setResult).catch(() => setResult({ status: 'pending', message: 'We could not confirm your payment just yet. Please contact us with your payment reference.' }))
      .finally(() => setLoading(false));
  }, []);
  const success = result?.status === 'success';
  return <main className="payment-page"><section className="payment-card"><a className="brand" href="/"><span className="brand-mark">a<span>.</span></span><span>AURA<span className="brand-light">TECH</span></span></a>{loading ? <><div className="payment-icon" style={{ marginTop: 35 }}>◌</div><h1>Checking your payment…</h1><p>One moment while we confirm your transaction securely with Paystack.</p></> : success ? <><div className="payment-icon" style={{ marginTop: 35 }}>✓</div><h1>Payment confirmed.</h1><p>Thanks for choosing Aura Tech. Your <b>{result.packageName}</b> package is paid for. We’ll follow up using the email you provided to confirm next steps.</p><p><b>{money(result.amount || 0)}</b> paid securely via Paystack.</p><a className="button button-dark" href="/">Back to Aura Tech <span>↗</span></a></> : <><div className="payment-icon" style={{ marginTop: 35, color: '#9b752f' }}>!</div><h1>We’re still checking.</h1><p>{result?.message || 'Your payment has not been confirmed yet.'} If you completed payment, please contact Aura Tech and share the reference below.</p><a className="button button-dark" href="mailto:hello@auratech.co.ke">Contact Aura Tech <span>↗</span></a></>}{result?.reference && <p className="payment-ref">Payment reference: {result.reference}</p>}</section></main>;
}
