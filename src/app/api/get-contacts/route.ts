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

export async function DELETE(request: Request) {
  console.log('API /api/get-contacts DELETE handler reached.');

  try {
    const body = await request.json();
    const { ids } = body;

    // Validate that 'ids' is a non-empty array
    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return NextResponse.json(
        { success: false, error: 'An array of record IDs must be provided.' },
        { status: 400 } // Bad Request
      );
    }

    // Ensure all IDs are numbers to prevent SQL injection before creating the query
    const sanitizedIds = ids.map(id => parseInt(id, 10)).filter(id => !isNaN(id));

    if (sanitizedIds.length !== ids.length) {
        return NextResponse.json({ success: false, error: 'One or more invalid IDs provided.' }, { status: 400 });
    }

    const query = `DELETE FROM contact_us WHERE id IN (${sanitizedIds.join(',')})`;

    await executeQuery(query);

    return NextResponse.json({ success: true, message: `Successfully deleted ${sanitizedIds.length} record(s).` });

  } catch (err: any) {
    console.error('API DELETE Error:', err);
    return NextResponse.json(
      { success: false, error: 'Failed to delete records from the database.' },
      { status: 500 } // Internal Server Error
    );
  }
}