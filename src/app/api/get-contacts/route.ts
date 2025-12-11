import { executeQuery } from '@/lib/database';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  try {
    const query = `
      SELECT id, full_name, email, city, country, message, district, phone , consent, created_at
      FROM contact_us 
      ORDER BY id DESC
    `;

    const result = await executeQuery(query);

    return NextResponse.json({
      success: true,
      data: result.rows, 
    });
  } catch (err: any) {
    console.error("Error fetching contacts:", {
      message: err?.message,
      code: err?.code,
      detail: err?.detail,
    });
    return NextResponse.json(
      { success: false, error: "Server error" },
      { status: 500 }
    );
  }
}