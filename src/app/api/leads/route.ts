import { NextResponse } from 'next/server';

// Local serverless filesystem is not a durable or authorized CRM.
// Keep the endpoint fail-closed until a durable, consent-aware integration
// is configured. The current website sends enquiries via user-confirmed WhatsApp.
export async function POST() {
  return NextResponse.json({ success: false, error: 'Lead storage is not configured. Please send your enquiry via WhatsApp.' }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
}

// Leads contain private contact information; never publicly list records.
export async function GET() {
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405, headers: { Allow: 'POST', 'Cache-Control': 'no-store' } });
}
