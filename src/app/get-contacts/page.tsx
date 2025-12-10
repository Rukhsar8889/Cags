import ContactsTable from '../components/get-contacts/contactsTable';

export const metadata = {
  title: 'Admin | Contact Submissions',
};

export default function ContactsPage() {
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-2">
            Manage inquiries and messages from the website.
          </p>
        </div>

        {/* The Contacts Table Component */}
        <ContactsTable />
        
      </div>
    </main>
  );
}