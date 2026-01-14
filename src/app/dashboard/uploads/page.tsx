import Sidebar from '@/app/components/dashboard/sidebar';
import SeoBlogList from './SeoBlogList'; // Import the SeoBlogList component
import Uploads from '@/app/components/dashboard/uploads'; // Corrected import for default export and removed .tsx extension
// --- THE MAIN PAGE COMPONENT ---
export default function UploadsPage() {
 
 
   return (
      <div className="flex min-h-screen bg-gray-50 overflow-hidden">
        <Sidebar />
  
        {/* Main content */} 
        <div className="w-full h-full overflow-y-auto">
          <Uploads />
           <SeoBlogList />;
        </div>
      </div>
    );
}