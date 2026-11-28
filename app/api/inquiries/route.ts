import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { enquirySchema } from '@/lib/validation';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Please check the form fields and try again.' }, { status: 400 });
  }

  const { name, phone, email, topic, message } = parsed.data;
  const storedMessage = `[${topic}]${message ? ` ${message}` : ''}`.slice(0, 1200);

  try {
    await prisma.contactInquiry.create({
      data: {
        name,
        phone,
        email: email || null,
        message: storedMessage,
      },
    });

    return NextResponse.json(
      {
        persisted: true,
        message: "Your enquiry has been received. The PITBULL team will be in touch.",
      },
      { status: 201 },
    );
  } catch (error) {
    console.error('Could not persist contact enquiry:', error);
    return NextResponse.json(
      {
        persisted: false,
        message:
          "We couldn't save your enquiry just now. Please WhatsApp or call the team so your message reaches us.",
      },
      { status: 202 },
    );
  }
}
