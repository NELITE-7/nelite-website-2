import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, org, subject, message } = body;

    // Validate required fields
    if (!firstName || !lastName || !email) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    // ── OPTION A: Log submission (development / no email service) ──
    console.log('📬 New NELITE contact submission:', {
      name: `${firstName} ${lastName}`,
      email,
      org:     org     || '—',
      subject: subject || '—',
      message: message || '—',
      timestamp: new Date().toISOString(),
    });

    // ── OPTION B: Forward via email service (Resend, SendGrid, etc.) ──
    // Uncomment and configure when you have an email provider set up.
    //
    // import { Resend } from 'resend';
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: 'noreply@nelite.io',
    //   to:   'hello@nelite.io',
    //   subject: `[NELITE Website] ${subject || 'New Enquiry'} from ${firstName} ${lastName}`,
    //   html: `
    //     <p><strong>Name:</strong> ${firstName} ${lastName}</p>
    //     <p><strong>Email:</strong> ${email}</p>
    //     <p><strong>Organization:</strong> ${org || '—'}</p>
    //     <p><strong>Subject:</strong> ${subject || '—'}</p>
    //     <p><strong>Message:</strong></p>
    //     <p>${message || '—'}</p>
    //   `,
    // });

    // ── OPTION C: Store in Supabase (when DB is needed) ──
    //
    // import { createClient } from '@supabase/supabase-js';
    // const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);
    // const { error } = await supabase.from('contact_submissions').insert([{
    //   first_name: firstName, last_name: lastName,
    //   email, org, subject, message,
    //   created_at: new Date().toISOString(),
    // }]);
    // if (error) throw error;

    return NextResponse.json(
      { success: true, message: 'Submission received' },
      { status: 200 }
    );

  } catch (err) {
    console.error('Contact form error:', err);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
