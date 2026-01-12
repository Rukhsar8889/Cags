import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const filePath = path.join(process.cwd(), 'visitor_logs.json');

function getLogs() {
  if (!fs.existsSync(filePath)) return [];
  try {
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
  } catch (e) {
    return [];
  }
}

function saveLogs(logs: any[]) {
  fs.writeFileSync(filePath, JSON.stringify(logs, null, 2));
}

// --- ADD THIS GET METHOD ---
export async function GET() {
  const logs = getLogs();
  return NextResponse.json(logs);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, payload } = body;
    let logs = getLogs();

    if (action === 'DELETE') {
      const indicesToDelete = new Set(payload);
      logs = logs.filter((_: any, index: number) => !indicesToDelete.has(index));
    }
    else if (action === 'UPDATE') {
      const { index, data } = payload;
      if (logs[index]) {
        logs[index] = { ...logs[index], ...data };
      }
    }
    else if (action === 'BULK_STATUS') {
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