import fs from 'fs';
import path from 'path';
import Dashboard from '@/app/components/dashboard/dashboard';
import StatCard from '@/app/components/dashboard/cards';
import { Mail, BarChart3 } from 'lucide-react';
import { executeQuery } from '@/lib/database';

export const dynamic = 'force-dynamic';

export default async function Page() {
  let contactTotal = 0;
  try {
    const res = await executeQuery('SELECT COUNT(*) FROM contact_us');
    contactTotal = parseInt(res.rows[0].count);
  } catch (err) { console.error(err); }

  let visitorTotal = 0;
  try {
    const filePath = path.join(process.cwd(), 'visitor_logs.json');
    if (fs.existsSync(filePath)) {
      const logs = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      visitorTotal = logs.length;
    }
  } catch (err) { console.error(err); }

  const userEmail = "sarc007@gmail.com"; 

  return (
    <Dashboard userEmail={userEmail}>
      <div className="w-full">
        <div className="grid grid-cols-2 gap-6 items-stretch w-full">
          
          <StatCard 
            title="Total Contacts" 
            value={contactTotal} 
            icon={Mail} 
            href="/dashboard/get_contacts" 
            color="orange"
            
          >
            <div className="flex items-end justify-between gap-1.5 h-20 mt-4">
              {[30, 50, 45, 80, 60, 75, 50, 90].map((h, i) => (
                <div 
                  key={i} 
                  className="bg-orange-500/20 w-full rounded-t-sm border-t 
                  border-orange-500/40" 
                  style={{ height: `${h}%`, animation: `pulse 2s infinite ${i * 0.1}s` }} 
                />
              ))}
            </div>
          </StatCard>

          <StatCard 
            title="Website Visitors" 
            value={visitorTotal} 
            icon={BarChart3} 
            href="/dashboard/tracking" 
            color="blue"
          >
            <div className="h-20 mt-4 flex flex-col justify-center bg-blue-500/5 
                                 rounded-xl border border-blue-500/10 p-4">
               <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full 
                    bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                  </span>
                  <span className="text-[10px] text-blue-400 font-bold uppercase
                   tracking-widest">Live Pulse</span>
               </div>
               <div className="mt-3 w-full bg-white/5 h-1 rounded-full overflow-hidden">
                  <div className="bg-blue-500 h-full w-3/4 animate-pulse"></div>
               </div>
            </div>
          </StatCard>

        </div>
      </div>
    </Dashboard>
  );
}