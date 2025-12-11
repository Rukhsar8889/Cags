import fs from 'fs';
import path from 'path';
import VisitorTable from "../components/VisitorTable/VisitorTable";

// Force dynamic rendering so we see new logs on every refresh
export const dynamic = 'force-dynamic';

export default function LogsPage() {
  // 1. Define path to json file
  const filePath = path.join(process.cwd(), 'visitor_logs.json');
  
  // 2. Read and parse file
  let logs = [];
  try {
    if (fs.existsSync(filePath)) {
      const fileContent = fs.readFileSync(filePath, 'utf-8');
      logs = JSON.parse(fileContent);
      // Sanitize older entries: normalize unknown values to empty so UI doesn't show 'Unknown Country'/'Unknown City'
      logs = logs.map((l: any) => ({
        ...l,
        country: l.country && typeof l.country === 'string' && /unknown/i.test(l.country) ? '' : (l.country || ''),
        city: l.city && typeof l.city === 'string' && /unknown/i.test(l.city) ? '' : (l.city || ''),
      }));
    }
  } catch (error) {
    console.error("Error reading logs:", error);
    logs = [];
  }

  return (
    <div className="container py-5">
      <div className="row mb-4">
        <div className="col">
          <h1 className="fw-bold ">Website Traffic</h1>
          <p className="text-muted">Real-time monitoring of visitor access and blocked attempts.</p>
        </div>
      </div>
      
      {/* 3. Pass data to the client component */}
      <VisitorTable initialLogs={logs} />
    </div>
  );
}