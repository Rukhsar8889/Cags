import Sidebar from './sidebar';

// This is the part you must update to fix the error
interface DashboardProps {
  children: React.ReactNode;
  userEmail: string; // Add this line!
}

export default function Dashboard({ children, userEmail }: DashboardProps) { 
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="flex items-center gap-2">
          </div>
        </header>
        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  );
}