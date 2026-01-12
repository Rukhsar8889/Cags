import { executeQuery } from '@/lib/database';
import { NextResponse } from 'next/server';

type LoginPayload = {
  username?: string;
  password?: string;
};

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as LoginPayload;
    const usernameInput = body.username?.trim() ?? "";
    const passwordInput = body.password?.trim() ?? "";

    // 1. Check if we are receiving the data
    if (!usernameInput || !passwordInput) {
       return NextResponse.json({ error: 'Missing username or password input' }, { status: 400 });
    }

    // 2. Query the database (Using TRIM to ignore hidden spaces in the DB)
    // We strictly look for the username
    const result = await executeQuery(
      'SELECT * FROM public."user" WHERE TRIM(username) = $1',
      [usernameInput]
    );

    const user = result.rows[0];

    // --- DEBUGGING: Specific Error Messages ---

    // Scenario A: User does not exist
    if (!user) {
      console.log(`❌ User '${usernameInput}' not found. DB Connection might be pointing to wrong DB.`);
      return NextResponse.json({ 
        error: `User '${usernameInput}' not found in this database.` 
      }, { status: 401 });
    }

    // Scenario B: User exists, check password
    // Note: We trim the DB password too, just in case
    const dbPassword =
      typeof user.password === "string" ? user.password.trim() : "";

    if (dbPassword !== passwordInput) {
      console.log(`❌ Password mismatch for ${usernameInput}.`);
      return NextResponse.json({ 
        error: `Incorrect password. DB expects: '${dbPassword}', You sent: '${passwordInput}'` 
      }, { status: 401 });
    }

    // 3. Success
    const response = NextResponse.json({ success: true });
    response.cookies.set("next-auth.session-token", `session-${user.id}`, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24, 
    });

    return response;

  } catch (error: any) {
    console.error('CRITICAL DATABASE ERROR:', error);
    return NextResponse.json({ 
      error: `Database Connection Failed: ${error.message}` 
    }, { status: 500 });
  }
}