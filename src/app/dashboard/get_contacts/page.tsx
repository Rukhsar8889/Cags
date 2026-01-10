import fs from 'fs';
import path from 'path';
// 1. Rename 'contactsTable' to 'ContactsTable' (Capitalized)
import ContactsTable from "@/app/components/get-contacts/contactsTable";
import Sidebar from '@/app/components/dashboard/sidebar';

export const dynamic = 'force-dynamic';

export default function TrackingPage() {
  const filePath = path.join(process.cwd(), 'visitor_logs.json');
  
  let logs = [];
  try {
    if (fs.existsSync(filePath)) {
      const fileContent = fs.readFileSync(filePath, 'utf-8');
      logs = JSON.parse(fileContent);
    }
  } catch (e) {
    logs = [];
  }

  return (
    <div className="flex min-h-screen bg-gray-50 overflow-hidden">
      <Sidebar />
      
      {/* 2. Use the Capitalized name here */}
      <div className="flex-1 h-full overflow-y-auto">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
           <ContactsTable />
        </div>
      </div>
    </div>
  );
}