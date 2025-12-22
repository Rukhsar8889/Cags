import { executeQuery } from '@/lib/database';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    // 1. Query the "user" table safely using double quotes
    const userRes = await executeQuery(
      'SELECT * FROM public."user" WHERE email = $1',
      [email]
    );
    const user = userRes.rows[0];

    // 2. Validate user and password
    if (!user || user.password !== password) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    // 3. Optional: Try to log activity, but don't crash if it fails
    try {
      const ip = req.headers.get('x-forwarded-for') || 'unknown';
      await executeQuery(
        'INSERT INTO public.activity_logs (user_id, action, ip_address) VALUES ($1, $2, $3)',
        [user.id, 'LOGIN', ip]
      );
    } catch (logError) {
      console.warn("Activity log failed, but continuing login:", logError);
    }

    // 4. Set Cookie and Return Success
    const response = NextResponse.json({ success: true });
    response.cookies.set("next-auth.session-token", `session-${user.id}`, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24, // 24 hours
    });

    return response;

  } catch (error) {
    // IMPORTANT: Look at your VS Code terminal for this log!
    console.error('CRITICAL LOGIN ERROR:', error);
    return NextResponse.json({ error: 'Database connection failed' }, { status: 500 });
  }
}