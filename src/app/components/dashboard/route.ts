import { executeQuery } from '@/lib/database';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  try {
    // Assuming a 'trackings' table exists in your database
    // Adjust the query to match your actual tracking table schema
    const query = `
      SELECT id, visitor_id, page_visited, timestamp
      FROM trackings
      ORDER BY timestamp DESC
    `;

    const result = await executeQuery(query);

    return NextResponse.json({
      success: true,
      data: result.rows,
    });
  } catch (err: any) {
    console.error("Error fetching tracking data:", err);
    return NextResponse.json(
      { success: false, error: "Server error" },
      { status: 500 }
    );
  }
}
