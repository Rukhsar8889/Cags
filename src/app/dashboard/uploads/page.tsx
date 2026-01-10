import fs from 'fs';
import path from 'path';
// Import your existing component
import BlogpostUpload from '@/app/components/dashboard/uploads';
import Sidebar from '@/app/components/dashboard/sidebar';
import SeoBlogList from '@/app/components/blogs/SeoBlogList';
export const dynamic = 'force-dynamic';

export default function TrackingPage() {
  const filePath = path.join(process.cwd(), 'visitor_logs.json');
  
  // Logic to read the file stays here (Server Side)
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
    <div className="flex min-h-screen bg-gray-50">
          <Sidebar />
      
      {/* Call your component here */}
      <div className="w-full p-2">
        <BlogpostUpload />
        <SeoBlogList />
      </div>
    </div>
  );
}