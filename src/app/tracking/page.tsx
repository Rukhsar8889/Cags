import fs from 'fs';
import path from 'path';
import VisitorTable from "../components/VisitorTable/VisitorTable";

// Force dynamic rendering so we see new logs on every refresh
export const dynamic = 'force-dynamic';

interface VisitorTableLog {
  ip: string;
  country: string;
  city?: string;
  userAgent: string;
  date: string;
  time: string;
  status?: string;
}

export default function LogsPage() {
  // 1. Define path to json file
  const filePath = path.join(process.cwd(), 'visitor_logs.json');
  
  // 2. Read and parse file
  let logs: VisitorTableLog[] = [];
  try {
    if (fs.existsSync(filePath)) {
      const fileContent = fs.readFileSync(filePath, 'utf-8');
      const parsed = JSON.parse(fileContent) as unknown;
      const rows = Array.isArray(parsed) ? (parsed as unknown[]) : [];
      // Sanitize older entries: normalize unknown values to empty so UI doesn't show 'Unknown Country'/'Unknown City'
      logs = rows.map((row) => {
        const r = (row ?? {}) as Record<string, unknown>;
        const countryRaw = typeof r.country === 'string' ? r.country : '';
        const cityRaw = typeof r.city === 'string' ? r.city : '';

        return {
          ip: typeof r.ip === 'string' ? r.ip : '',
          userAgent: typeof r.userAgent === 'string' ? r.userAgent : '',
          date: typeof r.date === 'string' ? r.date : '',
          time: typeof r.time === 'string' ? r.time : '',
          status: typeof r.status === 'string' ? r.status : undefined,
          country: countryRaw && /unknown/i.test(countryRaw) ? '' : countryRaw,
          city: cityRaw && /unknown/i.test(cityRaw) ? '' : cityRaw,
        };
      });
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