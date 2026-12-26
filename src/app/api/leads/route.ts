import { NextRequest, NextResponse } from 'next/server';
import { isRateLimited, isValidAdminSecret } from '@/lib/server/rate-limit';

const WHATSAPP_NUMBER = '255716002790';
const MAX_RECENT_LEADS = 200;

interface CapturedLead {
  id: string;
  name?: string;
  phone: string;
  whatsapp: string;
  product: string;
  location: string;
  quantity: string;
  description: string;
  source: string;
  createdAt: string;
}

const recentLeads: CapturedLead[] = [];

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function buildWhatsAppFallback(lead: CapturedLead): string {
  const lines = [
    'Hi Tanzibaba!',
    '',
    'I need a price estimate:',
    lead.name ? `Name: ${lead.name}` : '',
    lead.product ? `Product: ${lead.product}` : '',
    lead.location ? `Location: ${lead.location}` : '',
    lead.quantity ? `Quantity: ${lead.quantity}` : '',
    lead.description ? `Details: ${lead.description}` : '',
    `Phone: ${lead.phone}`,
    lead.whatsapp && lead.whatsapp !== lead.phone ? `WhatsApp: ${lead.whatsapp}` : '',
    `Ref: ${lead.id}`,
  ].filter(Boolean);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

async function forwardLeadNotifications(lead: CapturedLead): Promise<{ emailed: boolean; webhooked: boolean }> {
  let emailed = false;
  let webhooked = false;

  const resendKey = process.env.RESEND_API_KEY?.trim();
  const notifyTo = process.env.NOTIFICATION_EMAIL?.trim() || 'info@zanzibaba.com';
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || 'notifications@zanzibaba.com';

  if (resendKey) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [notifyTo],
          subject: `New Tanzibaba Materials Lead (${lead.product || 'General'}) — ${lead.location || 'Tanzania'}`,
          text: [
            `Ref: ${lead.id}`,
            `Name: ${lead.name || 'Not specified'}`,
            `Phone: ${lead.phone}`,
            `WhatsApp: ${lead.whatsapp}`,
            `Product: ${lead.product || 'Not specified'}`,
            `Location: ${lead.location || 'Not specified'}`,
            `Quantity: ${lead.quantity || 'Not specified'}`,
            `Details: ${lead.description || 'None'}`,
            `Source: ${lead.source}`,
            `Created At: ${lead.createdAt}`,
          ].join('\n'),
        }),
        signal: AbortSignal.timeout(8000),
      });
      emailed = res.ok;
    } catch {
      emailed = false;
    }
  }

  const webhookUrl = process.env.LEADS_WEBHOOK_URL?.trim();
  if (webhookUrl && /^https:\/\//i.test(webhookUrl)) {
    try {
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(lead),
        signal: AbortSignal.timeout(8000),
      });
      webhooked = res.ok;
    } catch {
      webhooked = false;
    }
  }

  return { emailed, webhooked };
}

export async function POST(request: NextRequest) {
  if (isRateLimited('leads-post', request, 10, 60_000)) {
    return NextResponse.json(
      { success: false, error: 'Too many requests. Please wait a minute or message us directly on WhatsApp.' },
      { status: 429, headers: { 'Cache-Control': 'private, no-store' } }
    );
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const phone = cleanString(body.phone ?? body.phoneNumber ?? body.whatsapp ?? body.whatsappNumber, 40);
    const whatsapp = cleanString(body.whatsapp ?? body.whatsappNumber, 40) || phone;

    if (!phone || phone.length < 7) {
      return NextResponse.json(
        { success: false, error: 'Please provide a valid phone or WhatsApp number.' },
        { status: 400, headers: { 'Cache-Control': 'private, no-store' } }
      );
    }

    const lead: CapturedLead = {
      id: `TZB-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
      name: cleanString(body.name ?? body.fullName, 120) || undefined,
      phone,
      whatsapp,
      product: cleanString(body.product ?? body.productCategory, 160),
      location: cleanString(body.location ?? body.siteLocation ?? body.district, 160),
      quantity: cleanString(body.quantity, 100),
      description: cleanString(body.description ?? body.specialRequirements, 1200),
      source: cleanString(body.source, 80) || 'website_lead_capture',
      createdAt: new Date().toISOString(),
    };

    recentLeads.unshift(lead);
    if (recentLeads.length > MAX_RECENT_LEADS) {
      recentLeads.length = MAX_RECENT_LEADS;
    }

    const delivery = await forwardLeadNotifications(lead);
    const whatsappUrl = buildWhatsAppFallback(lead);

    return NextResponse.json(
      { success: true, id: lead.id, whatsappUrl, ...delivery },
      { status: 201, headers: { 'Cache-Control': 'private, no-store' } }
    );
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid lead payload.' },
      { status: 400, headers: { 'Cache-Control': 'private, no-store' } }
    );
  }
}

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  const bearer = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;
  const headerSecret = request.headers.get('x-admin-secret');

  if (!isValidAdminSecret(bearer || headerSecret, 'LEADS_ADMIN_SECRET')) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401, headers: { 'Cache-Control': 'private, no-store' } }
    );
  }

  return NextResponse.json(
    { leads: recentLeads, count: recentLeads.length },
    { status: 200, headers: { 'Cache-Control': 'private, no-store' } }
  );
}
