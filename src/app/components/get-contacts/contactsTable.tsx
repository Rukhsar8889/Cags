'use client';

import { useState, useEffect, useMemo } from 'react';
import * as XLSX from 'xlsx';

// Added 'consent' to the type definition as requested in the column sequence
type Contact = {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  city: string;
  country: string;
  district: string;
  message: string;
  language?: string;
  consent?: boolean; // Assumed boolean, adjust if string
  created_at: string;
};

export default function ContactsTable() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [itemsPerPage, setItemsPerPage] = useState(15);
  
  // Track which specific ID is currently being deleted
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [isBulkDeleting, setIsBulkDeleting] = useState(false);

  // --- PAGINATION STATE ---
  const [currentPage, setCurrentPage] = useState(1);

  // Filter Logic (memoized so pagination effects can safely use it)
  const filteredContacts = useMemo(() => 
    contacts.filter((contact) =>
      contact.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (contact.phone && contact.phone.includes(searchTerm)) ||
      (contact.district && contact.district.toLowerCase().includes(searchTerm.toLowerCase()))
    ),
    [contacts, searchTerm]
  );

  // 1️⃣ Fetch Data
  useEffect(() => {
    fetchContacts();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, itemsPerPage]);

  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(filteredContacts.length / itemsPerPage));
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [filteredContacts.length, itemsPerPage, currentPage]);

  const fetchContacts = async () => {
    try {
      const res = await fetch('/api/get-contacts');
      const json = await res.json();
      if (json.success) {
        setContacts(json.data);
      } else {
        console.error('Failed to fetch:', json.error);
      }
    } catch (error) {
      console.error('Error loading contacts:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // 3️⃣ Pagination Logic
  const totalPages = Math.max(1, Math.ceil(filteredContacts.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = filteredContacts.slice(startIndex, startIndex + itemsPerPage);
  const showingFrom = filteredContacts.length === 0 ? 0 : startIndex + 1;
  const showingTo = Math.min(filteredContacts.length, startIndex + currentData.length);
  const pageOptions = Array.from({ length: totalPages }, (_, idx) => idx + 1);

  // 4️⃣ Selection Logic
  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      const visibleIds = currentData.map((c) => c.id);
      const newSelection = Array.from(new Set([...selectedIds, ...visibleIds]));
      setSelectedIds(newSelection);
    } else {
      const visibleIds = currentData.map((c) => c.id);
      setSelectedIds(selectedIds.filter(id => !visibleIds.includes(id)));
    }
  };

  const handleSelectOne = (id: number) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((sid) => sid !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  // 5️⃣ INLINE DELETE HANDLER
  const handleDeleteRow = async (id: number) => {
    if (!confirm('Are you sure you want to delete this record?')) return;
    
    setDeletingId(id); 
    try {
      const res = await fetch('/api/get-contacts', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids: [id] }),
      });

      if (!res.ok) {
        let errorMessage = `HTTP error! Status: ${res.status}`;
        try {
          const errorJson = await res.json();
          errorMessage = errorJson.error || errorMessage;
        } catch (e) {
          // Not a JSON response
        }
        throw new Error(errorMessage);
      }

      const json = await res.json();
      if (json.success) {
        setContacts((prev) => prev.filter((c) => c.id !== id));
        setSelectedIds((prev) => prev.filter((sid) => sid !== id));
      } else {
        throw new Error(json.error || 'Failed to delete record due to an unknown server error.');
      }
    } catch (error) {
      console.error('Error deleting item:', error);
      alert(`Error deleting item: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setDeletingId(null);
    }
  };

  const handleBulkDelete = async () => {
    if (!confirm(`Are you sure you want to delete ${selectedIds.length} selected record(s)?`)) {
      return;
    }

    setIsBulkDeleting(true);
    try {
      const res = await fetch('/api/get-contacts', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids: selectedIds }),
      });

      if (!res.ok) {
        let errorMessage = `HTTP error! Status: ${res.status}`;
        try {
          const errorJson = await res.json();
          errorMessage = errorJson.error || errorMessage;
        } catch (e) {
          // Response was not JSON, do nothing extra
        }
        throw new Error(errorMessage);
      }

      const json = await res.json();
      if (json.success) {
        setContacts((prev) => prev.filter((c) => !selectedIds.includes(c.id)));
        setSelectedIds([]);
        alert(`Successfully deleted ${selectedIds.length} record(s).`);
      } else {
        throw new Error(json.error || 'Failed to delete records due to an unknown server error.');
      }
    } catch (error) {
      console.error('An error occurred while deleting records:', error);
      alert(`An error occurred while deleting records: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsBulkDeleting(false);
    }
  };

  const handleBulkExport = () => {
    const dataToExport = contacts.filter(c => selectedIds.includes(c.id));
    
    if (dataToExport.length === 0) {
      alert('No data to export');
      return;
    }

    // Format data for Excel
    const excelData = dataToExport.map((contact, index) => ({
      'S.No': index + 1,
      'Date': formatDate(contact.created_at),
      'Name': contact.full_name,
      'Email': contact.email,
      'Phone': contact.phone || '-',
      'Country': contact.country || '-',
      'City': contact.city || '-',
      'District': contact.district || '-',
      'Message': contact.message || '-',
      'Language': contact.language || '-',
      'Consent': contact.consent ? 'Yes' : 'No',
    }));

    // Create workbook and worksheet
    const ws = XLSX.utils.json_to_sheet(excelData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Contacts');

    // Set column widths
    const colWidths = [
      { wch: 6 },  // S.No
      { wch: 20 }, // Date
      { wch: 20 }, // Name
      { wch: 25 }, // Email
      { wch: 15 }, // Phone
      { wch: 15 }, // Country
      { wch: 15 }, // City
      { wch: 15 }, // District
      { wch: 30 }, // Message
      { wch: 10 }, // Language
      { wch: 10 }, // Consent
    ];
    ws['!cols'] = colWidths;

    // Generate filename with timestamp
    const timestamp = new Date().toISOString().slice(0, 10);
    const filename = `contacts_selected_${timestamp}.xlsx`;

    // Download the file
    XLSX.writeFile(wb, filename);
  };

  // Export to Excel with optional filtering
  const handleExportToExcel = (useFiltered: boolean = false) => {
    const dataToExport = useFiltered ? filteredContacts : contacts;
    
    if (dataToExport.length === 0) {
      alert('No data to export');
      return;
    }

    // Format data for Excel
    const excelData = dataToExport.map((contact, index) => ({
      'S.No': index + 1,
      'Date': formatDate(contact.created_at),
      'Name': contact.full_name,
      'Email': contact.email,
      'Phone': contact.phone || '-',
      'Country': contact.country || '-',
      'City': contact.city || '-',
      'District': contact.district || '-',
      'Message': contact.message || '-',
      'Language': contact.language || '-',
      'Consent': contact.consent ? 'Yes' : 'No',
    }));

    // Create workbook and worksheet
    const ws = XLSX.utils.json_to_sheet(excelData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Contacts');

    // Set column widths
    const colWidths = [
      { wch: 6 },  // S.No
      { wch: 20 }, // Date
      { wch: 20 }, // Name
      { wch: 25 }, // Email
      { wch: 15 }, // Phone
      { wch: 15 }, // Country
      { wch: 15 }, // City
      { wch: 15 }, // District
      { wch: 30 }, // Message
      { wch: 10 }, // Language
      { wch: 10 }, // Consent
    ];
    ws['!cols'] = colWidths;

    // Generate filename with timestamp
    const timestamp = new Date().toISOString().slice(0, 10);
    const filename = useFiltered ? `contacts_filtered_${timestamp}.xlsx` : `contacts_all_${timestamp}.xlsx`;

    // Download the file
    XLSX.writeFile(wb, filename);
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const allVisibleSelected = currentData.length > 0 && currentData.every(c => selectedIds.includes(c.id));

  if (isLoading) return <div className="p-12 text-center text-sm font-medium 
  text-black">Loading contacts...</div>;

  return (
    <div className="w-full m-0">
      
      {/* HEADER & CONTROLS */}
      <div className="flex flex-col md:flex-row justify-between items-start 
      md:items-center bg-white p-2 rounded-lg shadow-sm border 
      border-gray-200">
        <div>
          <h3 className="text-md font-bold text-black">Contact List</h3>
          <p className="text-sm text-gray-500 mt-1">
            Total records: {filteredContacts.length}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row w-full md:w-auto gap-3">
            <input
                type="text"
                placeholder="Search records..."
                className="w-full sm:w-64 px-3 py-2 text-xs border border-gray-300 rounded 
                focus:outline-none 
                focus:ring-1 focus:ring-gray-400 text-black placeholder-gray-400"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="flex gap-2 flex-wrap">
              <button 
                onClick={() => handleExportToExcel(true)} 
                className="px-3 py-2 text-xs font-semibold bg-green-600 text-white rounded 
                hover:bg-green-700 
                transition flex items-center gap-1 whitespace-nowrap"
                title="Export filtered results"
              >
                Export Filtered
              </button>
              <button 
                onClick={() => handleExportToExcel(false)} 
                className="px-3 py-2 text-xs font-semibold bg-blue-600 text-white rounded 
                hover:bg-blue-700 
                transition flex items-center gap-1 whitespace-nowrap"
                title="Export all data"
              >
                Export All
              </button>
              {selectedIds.length > 0 && (
                <>
                  <button 
                      onClick={handleBulkExport} 
                      className="px-3 py-2 text-xs font-semibold bg-black text-white rounded 
                      hover:bg-gray-800 
                      transition flex items-center gap-1 whitespace-nowrap"
                      title="Export selected records"
                  >
                      Export Selected ({selectedIds.length})
                  </button>
                  <button
                    onClick={handleBulkDelete}
                    disabled={isBulkDeleting}
                    className="px-3 py-2 text-xs font-semibold bg-red-600 text-white rounded hover:bg-red-700 transition flex items-center gap-1 whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Delete selected records"
                  >
                    {isBulkDeleting ? 'Deleting...' : `Delete Selected (${selectedIds.length})`}
                  </button>
                </>
              )}
            </div>
        </div>
      </div>

      {/* TABLE CONTAINER */}
      <div className="w-full overflow-hidden bg-white rounded-lg shadow border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[100%] border-collapse text-left">
            {/* Table Header */}
            <thead className="bg-gray-100 border-b border-gray-200">
              <tr>
                <th className="px-4   w-10">
                  <input
                    type="checkbox"
                    onChange={handleSelectAll}
                    checked={allVisibleSelected}
                    className="rounded border-gray-400 text-black focus:ring-0 cursor-pointer"
                  />
                </th>
                <th className="px-2 py-2 text-sm font-bold text-black uppercase text-center 
                tracking-wider">S.No</th>
                <th className="px-4 py-2 text-sm  font-bold text-black uppercase tracking-wider
                 text-center ">Date</th>
                <th className="px-4 py-2 text-sm  font-bold text-black uppercase tracking-wider text-center 
                whitespace-nowrap ">Name</th>
                <th className="px-4 py-2 text-sm  font-bold text-black uppercase tracking-wider text-center 
                whitespace-nowrap">Email</th>
                <th className="px-4 py-2 text-sm  font-bold text-black uppercase tracking-wider text-center 
                whitespace-nowrap">Phone</th>
                <th className="px-4 py-2 text-sm font-bold text-black uppercase tracking-wider text-center 
                whitespace-nowrap">Country</th>
                <th className="px-4 py-2 text-sm  font-bold text-black uppercase tracking-wider text-center 
                whitespace-nowrap">City</th>
                <th className="px-4 py-2 text-sm  font-bold text-black uppercase tracking-wider text-center 
                whitespace-nowrap">District</th>
                <th className="px-4 py-2 text-sm  font-bold text-black uppercase tracking-wider text-center 
                whitespace-nowrap ">Message</th>
                <th className="px-2 py-2 text-sm  font-bold text-black uppercase tracking-wider text-center 
                whitespace-nowrap">Lang</th>
                <th className="px-2 py-2 text-sm  font-bold text-black uppercase tracking-wider text-center 
                whitespace-nowrap">Consent</th>
                <th className="px-2 py-2 text-sm font-bold text-black uppercase tracking-wider text-center 
                sticky right-0 bg-gray-100 z-10 shadow-sm">Action</th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-gray-100">
              {currentData.length > 0 ? (
                currentData.map((contact, index) => {
                    const isSelected = selectedIds.includes(contact.id);
                    return (
                        <tr 
                          key={contact.id} 
                          className={`text-center
                            group transition-colors duration-150 ease-in-out align-top
                            ${isSelected ? 'bg-blue-50' : 'even:bg-gray-50 hover:bg-blue-50/30'}
                          `}
                        >
                          {/* Checkbox */}
                          <td className="px-4    align-top">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => handleSelectOne(contact.id)}
                              className="rounded border-gray-300 text-black focus:ring-0 cursor-pointer"
                            />
                          </td>

                          {/* 1. S.No */}
                          <td className="px-4   text-center text-sm text-black align-top font-medium">
                            {startIndex + index + 1}
                          </td>

                          {/* 2. Date */}
                          <td className="px-4 text-sm text-center text-black align-top font-normal whitespace-nowrap">
                            {formatDate(contact.created_at)}
                          </td>

                          {/* 3. Name */}
                          <td className="px-4 text-sm text-center text-black align-top font-medium whitespace-nowrap">
                            {contact.full_name}
                          </td>

                          {/* 4. Email */}
                          <td className="px-4   text-sm  text-center text-black align-top ">
                             <div className='line-clamp-2 leading-relaxed'>
                               {contact.email}
                               </div>
                           
                          </td>

                          {/* 5. Phone */}
                          <td className="px-4    text-sm text-center text-black align-top ">
                           <div className='line-clamp-2 leading-relaxed'>
                            {contact.phone}
                            </div>
                            
                          </td>

                          {/* 6. Country */}
                          <td className="px-4    text-sm text-center text-black align-top ">
                            <div className='line-clamp-2 leading-relaxed'>
                            {contact.country}
                            </div>
                          </td>

                          {/* 7. City */}
                          <td className="px-4   text-sm text-center text-black align-top ">
                            <div className='line-clamp-2 leading-relaxed'>
                            {contact.city}
                            </div>
                          </td>

                          {/* 8. District */}
                          <td className="px-4   text-sm text-center text-black align-top">
                            <div className='line-clamp-2 leading-relaxed'>
                            {contact.district || '-'}
                            </div>
                          </td>

                          {/* 9. Message */}
                          <td className="px-4   max-w-[250px]  text-sm text-center text-black align-top font-medium whitespace-nowrap">
                            <div className="line-clamp-2 text-sm leading-relaxed" title={contact.message}>
                                {contact.message}
                            </div>
                          </td>

                          {/* 11. Lang */}
                          <td className="px-4   text-center text-sm text-black align-top uppercase">
                            <span className="px-4  py-2 bg-yellow-100 rounded text-sm font-semibold">
                                {contact.language || 'EN'}
                            </span>
                          </td>
                          {/* 10. Consent (Boolean/String handling) */}
                          <td className="px-4   text-center text-sm text-black align-top text-center">
                             {/* Adjust logic depending on your actual data shape */}
                             {contact.consent ? (
                                <span className="text-green-600 font-bold">Yes</span>
                             ) : (
                                <span className="text-gray-400">No</span>
                             )}
                          </td>


                          {/* 12. Actions (Delete) - Sticky Right */}
                          <td className={`
                            px-2   text-center align-top sticky right-0 z-10 border-l border-gray-100
                            ${isSelected ? 'bg-blue-50' : 'bg-white group-even:bg-gray-50 group-hover:bg-blue-50/30'}
                          `}>
                            <button 
                              onClick={() => handleDeleteRow(contact.id)}
                              disabled={deletingId === contact.id}
                              className="text-gray-400 hover:text-red-600 transition disabled:opacity-50"
                              title="Delete Record"
                            >
                              {deletingId === contact.id ? (
                                <svg className="animate-spin h-4 w-4 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                              ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                                  <path fillRule="evenodd" d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H8.084a3 3 0 0 1-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452Zm-3.552 5.576a.75.75 0 1 0-1.498.058l.5 8.5a.75.75 0 0 0 1.498-.058l-.5-8.5Zm4.8 0a.75.75 0 1 0-1.5 0v8.5a.75.75 0 0 0 1.5 0v-8.5Zm3.302.029a.75.75 0 1 0-1.498-.058l-.5 8.5a.75.75 0 0 0 1.498.058l.5-8.5Z" clipRule="evenodd" />
                                </svg>
                              )}
                            </button>
                          </td>
                        </tr>
                    );
                })
              ) : (
                <tr>
                  <td colSpan={13} className="px-4 py-8 text-center text-xs text-gray-500">
                    No contacts found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* FOOTER PAGINATION */}
        <div className="flex flex-col lg:flex-row flex-wrap gap-3 lg:items-center justify-between px-4   bg-white border-t border-gray-200">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span className="text-gray-500">Rows per page:</span>
            <select
              value={itemsPerPage}
              onChange={(e) => setItemsPerPage(Number(e.target.value))}
              className="border border-gray-300 rounded px-2 py-1 text-black focus:outline-none focus:ring-1 focus:ring-gray-400"
            >
              {[5, 10, 20, 30, 50, 100].map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>

          <span className="text-xs text-gray-500">
            Showing <span className="font-semibold text-black">{showingFrom}</span>-
            <span className="font-semibold text-black">{showingTo}</span> of{" "}
            <span className="font-semibold text-black">{filteredContacts.length}</span>
          </span>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 text-xs border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 text-black"
            >
              Previous
            </button>

            <select
              value={currentPage}
              onChange={(e) => setCurrentPage(Number(e.target.value))}
              className="border border-gray-300 rounded px-2 py-1 text-xs text-black focus:outline-none focus:ring-1 focus:ring-gray-400"
            >
              {pageOptions.map((page) => (
                <option key={page} value={page}>
                  Page {page}
                </option>
              ))}
            </select>

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages || filteredContacts.length === 0}
              className="px-3 py-1 text-xs border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 text-black"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}