import sql from '@/app/api/utils/sql';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, service, preferred_date, preferred_time, message } = body;

    if (!name || !email || !service || !preferred_date || !preferred_time) {
      return Response.json({ error: 'Missing required fields.' }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return Response.json({ error: 'Invalid email address.' }, { status: 400 });
    }

    const [booking] = await sql`
      INSERT INTO bookings (name, email, phone, service, preferred_date, preferred_time, message)
      VALUES (${name}, ${email}, ${phone || null}, ${service}, ${preferred_date}, ${preferred_time}, ${message || null})
      RETURNING id, name, email, service, preferred_date, preferred_time, status, created_at
    `;

    return Response.json({ success: true, booking }, { status: 201 });
  } catch (error) {
    console.error('Booking creation error:', error);
    return Response.json({ error: 'Failed to save booking. Please try again.' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const bookings = await sql`
      SELECT id, name, email, service, preferred_date, preferred_time, status, created_at
      FROM bookings
      ORDER BY created_at DESC
    `;
    return Response.json({ bookings });
  } catch (error) {
    console.error('Bookings fetch error:', error);
    return Response.json({ error: 'Failed to fetch bookings.' }, { status: 500 });
  }
}
