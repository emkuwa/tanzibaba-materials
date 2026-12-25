import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const LEADS_FILE = path.join(process.cwd(), 'data', 'leads.json');

function ensureDataDir() {
  const dir = path.dirname(LEADS_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(LEADS_FILE)) {
    fs.writeFileSync(LEADS_FILE, '[]');
  }
}

function readLeads() {
  ensureDataDir();
  const raw = fs.readFileSync(LEADS_FILE, 'utf-8');
  return JSON.parse(raw);
}

function writeLeads(leads: unknown[]) {
  ensureDataDir();
  fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2));
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const lead = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      ...body,
      createdAt: new Date().toISOString(),
    };

    const leads = readLeads();
    leads.push(lead);
    writeLeads(leads);

    // Do not log contact details or free-text project information.

    return NextResponse.json({ success: true, id: lead.id });
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid request' }, { status: 400 });
  }
}

// Lead records contain private contact information. No public read endpoint.
export async function GET() {
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405, headers: { Allow: 'POST' } });
}
