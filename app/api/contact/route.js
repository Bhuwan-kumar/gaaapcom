import { NextResponse } from 'next/server';

// Receives contact-form submissions.
// Connect this to your email provider (e.g. Resend, Nodemailer/SMTP) or CRM where marked below.
export async function POST(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request body' }, { status: 400 });
  }

  const { name = '', email = '', phone = '', subject = '', message = '' } = data;
  const errors = [];
  if (name.trim().length < 2) errors.push('name');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('email');
  if (!/^[+\d][\d\s-]{7,15}$/.test(phone.trim())) errors.push('phone');
  if (!subject) errors.push('subject');
  if (message.trim().length < 10) errors.push('message');

  if (errors.length) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  // TODO: send an email or save to your CRM here.
  console.log('[contact] New enquiry:', { name, email, phone, subject });

  return NextResponse.json({ ok: true });
}
