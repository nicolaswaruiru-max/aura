import { NextResponse } from 'next/server';

const PRODUCTS: Record<string, { name: string; amount: number }> = {
  discovery: { name: 'Quick Start', amount: 300 },
  'launch-site': { name: 'Starter Website', amount: 10000 },
  'business-site': { name: 'Business Website', amount: 30000 },
  'commerce-site': { name: 'Commerce Website', amount: 75000 },
  'ai-chatbot': { name: 'AI Chatbot', amount: 80000 },
  automation: { name: 'Business Automation', amount: 100000 },
  'growth-suite': { name: 'Growth Suite', amount: 200000 },
  custom: { name: 'Custom Build', amount: 500000 },
};

export async function POST(request: Request) {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) return NextResponse.json({ error: 'Payments are not configured yet. Please contact Aura Tech.' }, { status: 503 });

  try {
    const body = await request.json();
    const product = typeof body.packageId === 'string' ? PRODUCTS[body.packageId] : undefined;
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const name = typeof body.name === 'string' ? body.name.trim().slice(0, 100) : '';
    if (!product || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || name.length < 2) {
      return NextResponse.json({ error: 'Please enter a valid name and email, then choose a package.' }, { status: 400 });
    }

    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || new URL(request.url).origin;
    const response = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: { Authorization: `Bearer ${secret}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        amount: product.amount * 100,
        currency: 'KES',
        callback_url: `${baseUrl.replace(/\/$/, '')}/payment/complete`,
        metadata: { package_id: body.packageId, package_name: product.name, customer_name: name, custom_fields: [{ display_name: 'Package', variable_name: 'package', value: product.name }] },
      }),
      cache: 'no-store',
    });
    const result = await response.json();
    if (!response.ok || !result.status || !result.data?.authorization_url) {
      console.error('Paystack initialize failed:', result.message || response.status);
      return NextResponse.json({ error: 'Paystack could not start your payment. Please try again shortly.' }, { status: 502 });
    }
    return NextResponse.json({ authorization_url: result.data.authorization_url });
  } catch (error) {
    console.error('Payment initialization error:', error);
    return NextResponse.json({ error: 'Unable to start checkout right now. Please try again.' }, { status: 500 });
  }
}
