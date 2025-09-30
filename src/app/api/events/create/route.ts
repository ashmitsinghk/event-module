import { NextRequest, NextResponse } from 'next/server';
import { createEvent } from '@/lib/event';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const event = await createEvent(body);
    return NextResponse.json({ message: 'Event created', event }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: 'Error creating event', error }, { status: 500 });
  }
}
