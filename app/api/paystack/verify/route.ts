import { NextResponse } from 'next/server';

const PRODUCTS: Record<string, { name: string; amount: number }> = {
  discovery: { name: 'Quick Start', amount: 100 },
  'launch-site': { name: 'Starter Website', amount: 10000 },
  'business-site': { name: 'Business Website', amount: 30000 },
  'commerce-site': { name: 'Commerce Website', amount: 75000 },
  'ai-chatbot': { name: 'AI Chatbot', amount: 80000 },
  automation: { name: 'Business Automation', amount: 100000 },
  'growth-suite': { name: 'Growth Suite', amount: 200000 },
  custom: { name: 'Custom Build', amount: 500000 },
};

export async function GET(request: Request) {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) return NextResponse.json({ error: 'Payments are not configured.' }, { status: 503 });
  const reference = new URL(request.url).searchParams.get('reference')?.trim();
  if (!reference || reference.length > 120 || !/^[A-Za-z0-9._-]+$/.test(reference)) {
    return NextResponse.json({ error: 'A valid payment reference is required.' }, { status: 400 });
  }
  try {
    const response = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
      headers: { Authorization: `Bearer ${secret}` }, cache: 'no-store',
    });
    const result = await response.json();
    if (!response.ok || !result.status || !result.data) {
      return NextResponse.json({ status: 'pending', message: 'We could not confirm this payment yet.' }, { status: 200 });
    }
    const transaction = result.data;
    const packageId = transaction.metadata?.package_id;
    const product = typeof packageId === 'string' ? PRODUCTS[packageId] : undefined;
    const paid = transaction.status === 'success' && transaction.currency === 'KES' && product && Number(transaction.amount) === product.amount * 100;
    if (!paid) {
      return NextResponse.json({ status: transaction.status === 'success' ? 'mismatch' : transaction.status || 'pending', message: transaction.status === 'success' ? 'Payment amount could not be matched to this package. Please contact Aura Tech.' : 'Payment is not confirmed yet.' });
    }
    return NextResponse.json({ status: 'success', packageName: product.name, amount: product.amount, currency: 'KES', reference: transaction.reference });
  } catch (error) {
    console.error('Payment verification error:', error);
    return NextResponse.json({ status: 'pending', message: 'We could not confirm this payment yet.' });
  }
}
