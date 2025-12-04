import { executeQuery } from '@/lib/database';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      fullName,
      city,
      country,
      district,
      email,
      phone,
      message,
      consent,
    } = body;

    // Simple validation
    if (!fullName || !city || !country || !district || !email || !phone || !message) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    const query = `
      INSERT INTO contact_us (
        full_name, city, country, district, email, phone, message, consent
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
      RETURNING id
    `;

    const params = [
      fullName,
      city,
      country,
      district,
      email,
      phone,
      message,
      consent,
    ];

    const result = await executeQuery(query, params);

    return NextResponse.json({
      success: true,
      id: result.rows[0].id,
    });
  } catch (err: any) {
    console.error("Contact form save error:", err);
    return NextResponse.json(
      { success: false, error: "Server error" },
      { status: 500 }
    );
  }
}
