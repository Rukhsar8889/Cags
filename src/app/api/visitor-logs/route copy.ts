import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const filePath = path.join(process.cwd(), 'visitor_logs.json');

// Helper to read logs
function getLogs() {
  if (!fs.existsSync(filePath)) return [];
  try {
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
  } catch (e) {
    return [];
  }
}

// Helper to save logs
function saveLogs(logs: any[]) {
  fs.writeFileSync(filePath, JSON.stringify(logs, null, 2));
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, payload } = body;
    let logs = getLogs();

    // --- ACTION: DELETE (Single or Bulk) ---
    if (action === 'DELETE') {
      // payload is an array of indices to delete
      const indicesToDelete = new Set(payload);
      
      // ✅ FIX: Added types 'any' for the item and 'number' for the index
      logs = logs.filter((_: any, index: number) => !indicesToDelete.has(index));
    }

    // --- ACTION: UPDATE (Single Record) ---
    else if (action === 'UPDATE') {
      // payload is { index, data }
      const { index, data } = payload;
      if (logs[index]) {
        logs[index] = { ...logs[index], ...data };
      }
    }

    // --- ACTION: BULK UPDATE (e.g., Change Status for multiple) ---
    else if (action === 'BULK_STATUS') {
      // payload is { indices, status }
      const { indices, status } = payload;
      indices.forEach((index: number) => {
        if (logs[index]) {
          logs[index].status = status;
        }
      });
    }

    saveLogs(logs);
    return NextResponse.json({ success: true, logs });

  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to process request' }, { status: 500 });
  }
}