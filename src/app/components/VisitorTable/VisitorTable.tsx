"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation"; // To refresh page after edits

interface VisitorLog {
  ip: string;
  country: string;
  city?: string;
  userAgent: string;
  date: string;
  time: string;
  status?: string;
}

interface Props {
  initialLogs: VisitorLog[];
}

export default function VisitorTable({ initialLogs }: Props) {
  const router = useRouter();
  const [logs, setLogs] = useState<VisitorLog[]>(initialLogs);
  
  // Filters
  const [filterCountry, setFilterCountry] = useState("");
  const [filterDate, setFilterDate] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

  // Selection & Editing States
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editFormData, setEditFormData] = useState<Partial<VisitorLog>>({});
  const [isSaving, setIsSaving] = useState(false);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 10;

  // --- DERIVED DATA ---
  
  // We attach the ORIGINAL index to filtered logs so we know which one to delete/edit in the real array
  const logsWithIndices = logs.map((log, index) => ({ ...log, originalIndex: index }));

  const filteredLogs = logsWithIndices.filter((log) => {
    const matchesCountry = filterCountry ? log.country === filterCountry : true;
    const currentStatus = log.status || "ALLOWED";
    const matchesStatus = filterStatus ? currentStatus === filterStatus : true;
    
    let matchesDate = true;
    if (filterDate) {
        const logDateObj = new Date(log.date);
        const filterDateObj = new Date(filterDate);
        matchesDate = 
            logDateObj.getDate() === filterDateObj.getDate() &&
            logDateObj.getMonth() === filterDateObj.getMonth() &&
            logDateObj.getFullYear() === filterDateObj.getFullYear();
    }
    // Only show if it matches filters
    return matchesCountry && matchesStatus && matchesDate;
  });

  const totalPages = Math.max(1, Math.ceil(filteredLogs.length / ITEMS_PER_PAGE));
  const sortedLogs = [...filteredLogs].reverse();
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentLogs = sortedLogs.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  const showingFrom = filteredLogs.length === 0 ? 0 : startIndex + 1;
  const showingTo = Math.min(filteredLogs.length, startIndex + currentLogs.length);
  const visibleOriginalIndices = currentLogs.map((log) => log.originalIndex);
  const allVisibleSelected =
    visibleOriginalIndices.length > 0 &&
    visibleOriginalIndices.every((idx) => selectedIndices.includes(idx));

  useEffect(() => {
    setCurrentPage(1);
  }, [filterCountry, filterDate, filterStatus]);

  useEffect(() => {
    const maxPage = Math.max(1, Math.ceil(filteredLogs.length / ITEMS_PER_PAGE));
    if (currentPage > maxPage) {
      setCurrentPage(maxPage);
    }
  }, [filteredLogs.length, currentPage]);

  // Unique Countries for dropdown — exclude empty values
  const countries = Array.from(
    new Set(
      logs
        .map((log) => (typeof log.country === 'string' ? log.country.trim() : ''))
        .filter((c) => c)
    )
  ).sort();

  // --- HANDLERS ---

  const getBrowserName = (userAgent: string): string => {
    if (!userAgent) return 'Unknown';

    // The order of checks is important to avoid mis-identifying browsers
    // like Chrome as Safari.
    if (userAgent.includes('Firefox')) return 'Firefox';
    if (userAgent.includes('Edg')) return 'Edge'; // Chromium Edge
    if (userAgent.includes('Edge')) return 'Edge'; // Legacy Edge
    if (userAgent.includes('Chrome') && !userAgent.includes('Chromium')) return 'Chrome';
    if (userAgent.includes('Chromium')) return 'Chromium';
    if (userAgent.includes('Safari') && !userAgent.includes('Chrome') && !userAgent.includes('Chromium')) return 'Safari';
    if (userAgent.includes('MSIE') || userAgent.includes('Trident/')) return 'Internet Explorer';
    if (userAgent.includes('Opera') || userAgent.includes('OPR')) return 'Opera';

    // Fallback for bots or other clients
    if (userAgent.toLowerCase().includes('bot')) return 'Bot';
    if (userAgent.toLowerCase().includes('curl')) return 'cURL';
    if (userAgent.toLowerCase().includes('wget')) return 'Wget';

    return 'Other';
  };

  const getOsName = (userAgent: string): string => {
    if (!userAgent) return 'Unknown';

    if (userAgent.includes('Windows NT 10.0')) return 'Windows 10/11';
    if (userAgent.includes('Windows NT 6.3')) return 'Windows 8.1';
    if (userAgent.includes('Windows NT 6.2')) return 'Windows 8';
    if (userAgent.includes('Windows NT 6.1')) return 'Windows 7';
    if (userAgent.includes('Windows NT 6.0')) return 'Windows Vista';
    if (userAgent.includes('Windows NT 5.1')) return 'Windows XP';
    if (userAgent.includes('Windows')) return 'Windows';
    if (userAgent.includes('Macintosh')) return 'macOS';
    if (userAgent.includes('Android')) return 'Android';
    if (userAgent.includes('iPhone') || userAgent.includes('iPad') || userAgent.includes('iPod')) return 'iOS';
    if (userAgent.includes('Linux')) return 'Linux';
    if (userAgent.includes('CrOS')) return 'Chrome OS';

    return 'Other';
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString; // Return original if invalid
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Month is 0-indexed
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const formatCsvValue = (value: string | undefined | null) => {
    const stringValue = value ?? "";
    const sanitized = stringValue.replace(/"/g, '""');
    return /[",\n]/.test(sanitized) ? `"${sanitized}"` : sanitized;
  };

  const exportToCsv = () => {
    if (filteredLogs.length === 0) {
      alert("No visitor logs match the current filters.");
      return;
    }

    const header = ["Date", "Time", "Country", "City", "IP", "User Agent", "Status"];
    const rows = filteredLogs.map((log) => [
      formatDate(log.date) || "",
      log.time || "",
      log.country || "",
      log.city || "",
      log.ip || "",
      log.userAgent || "",
      log.status || "ALLOWED",
    ]);

    const csvString = [
      header.join(","),
      ...rows.map((row) => row.map(formatCsvValue).join(",")),
    ].join("\r\n");

    const blob = new Blob([csvString], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const timestamp = new Date().toISOString().split("T")[0];
    link.href = url;
    link.setAttribute("download", `visitor-logs-${timestamp}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // 1. API Call Helper
  const callApi = async (action: string, payload: any) => {
    setIsSaving(true);
    try {
      const res = await fetch('/api/visitor-logs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, payload }),
      });
      const data = await res.json();
      if (data.success) {
        setLogs(data.logs); // Update local state
        setEditingIndex(null);
        setSelectedIndices([]); // Clear selection
        router.refresh(); // Refresh server data
      }
    } catch (error) {
      alert("Operation failed. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  // 2. Checkbox Logic
  const toggleSelect = (originalIndex: number) => {
    setSelectedIndices(prev => 
      prev.includes(originalIndex) 
        ? prev.filter(i => i !== originalIndex) 
        : [...prev, originalIndex]
    );
  };

  const toggleSelectAll = () => {
    if (allVisibleSelected) {
      setSelectedIndices((prev) => prev.filter((idx) => !visibleOriginalIndices.includes(idx)));
    } else {
      setSelectedIndices((prev) => Array.from(new Set([...prev, ...visibleOriginalIndices])));
    }
  };

  // 3. Edit Logic
  const startEdit = (index: number, log: VisitorLog) => {
    setEditingIndex(index);
    setEditFormData(log);
  };

  const saveEdit = () => {
    if (editingIndex !== null) {
      callApi('UPDATE', { index: editingIndex, data: editFormData });
    }
  };

  // 4. Delete Logic
  const deleteSingle = (index: number) => {
    if (confirm("Are you sure you want to delete this log?")) {
      callApi('DELETE', [index]);
    }
  };

  const deleteBulk = () => {
    if (confirm(`Delete ${selectedIndices.length} records?`)) {
      callApi('DELETE', selectedIndices);
    }
  };

  // 5. Bulk Status Change
  const bulkStatusChange = (status: string) => {
    callApi('BULK_STATUS', { indices: selectedIndices, status });
  };

  return (
    <div className="card shadow-lg border-0 h-100 flex flex-col overflow-hidden bg-white m-0">
      {/* HEADER WITH BULK ACTIONS */}
      <div className="card-header bg-white border-0 border-bottom d-flex flex-column
       flex-md-row align-items-start align-items-md-center
        justify-content-between px-3 px-sm-4">
        <div>
          <h5 className="mb-1 fw-bold">Tracking</h5>
        </div>

        <div className="d-flex flex-wrap gap-2 w-100 w-md-auto justify-content-start justify-content-md-end mt-2 mt-md-0">
          {selectedIndices.length > 0 ? (
            <>
              <button className="btn btn-sm btn-outline-success flex-fill flex-md-grow-0" onClick={() => bulkStatusChange("ALLOWED")}>
                <i className="fa-solid fa-check me-1"></i> Allow Selected
              </button>
              <button className="btn btn-sm btn-outline-warning flex-fill flex-md-grow-0" onClick={() => bulkStatusChange("BLOCKED")}>
                <i className="fa-solid fa-ban me-1"></i> Block Selected
              </button>
              <button className="btn btn-sm btn-danger flex-fill flex-md-grow-0" onClick={deleteBulk}>
                <i className="fa-solid fa-trash me-1"></i> Delete ({selectedIndices.length})
              </button>
            </>
          ) : (
            <span className="badge text-bg-light fw-600 text-muted text-lg px-2 py-2 border text-nowrap ">
              Total filtered logs: {filteredLogs.length}
            </span>
          )}
        </div>
      </div>
      
      <div className="card-body d-flex flex-column overflow-hidden p-1">
        {/* FILTERS */}
        <div className="row  gx-3 p-2 bg-light rounded-3 border mx-0 my-0">
          <div className="col-12 col-md-4 col-xl-3">
            <small className="text-muted text-uppercase fw-bold" style={{ fontSize: '0.7rem' }}>Status</small>
            <select className="form-select form-select-sm mt-1" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
              <option value="">All</option>
              <option value="ALLOWED">Allowed</option>
              <option value="BLOCKED">Blocked</option>
            </select>
          </div>
          <div className="col-12 col-md-4 col-xl-3">
            <small className="text-muted text-uppercase fw-bold" style={{ fontSize: '0.7rem' }}>Country</small>
            <select className="form-select form-select-sm mt-1" value={filterCountry} onChange={(e) => setFilterCountry(e.target.value)}>
              <option value="">All</option>
              {countries.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="col-12 col-md-4 col-xl-3">
            <small className="text-muted text-uppercase fw-bold" style={{ fontSize: '0.7rem' }}>Date</small>
            <input
              type={filterDate ? 'date' : 'text'}
              onFocus={(e) => (e.target.type = 'date')}
              className="form-control form-control-sm mt-1"
              value={filterDate}
              placeholder="DD/MM/YYYY"
              onChange={(e) => setFilterDate(e.target.value)} />
          </div>
          <div className="col-12 col-xl-3 d-flex flex-row align-items-end gap-2">
            <button
              className="btn btn-sm btn-secondary w-100"
              onClick={() => { setFilterCountry(""); setFilterDate(""); setFilterStatus(""); }}
            >
              Reset
            </button>
            <button
              className="btn btn-sm btn-primary w-100 text-nowrap"
              onClick={exportToCsv}
            >
              <i className="fa-solid fa-file-export me-1"></i> Export
            </button>
          </div>
        </div>

        {/* TABLE */}
        <div className="table-responsive flex-grow-1 border rounded">
          <table className="table table-hover align-middle mb-0" style={{ minWidth: '600px' }}>
            <thead className="table-light">
              <tr className="text-uppercase" style={{ fontSize: '0.75rem' }}>
                <th style={{ width: '20px' }}>
                  <input type="checkbox" className="form-check-input" 
                    checked={allVisibleSelected}
                    onChange={toggleSelectAll} 
                  />
                </th>
                <th style={{ width: '100px' }}>Status</th>
                <th style={{ width: '120px' }}>Date</th>
                <th style={{ width: '150px' }}>Time</th>
                <th style={{ width: '120px' }}>Location</th>
                <th style={{ width: '120px' }}>City</th>
                <th style={{ width: '120px' }}>IP Address</th>
                <th style={{ width: '120px' }}>Device / User Agent</th>
                <th className="text-end" style={{ width: '120px' }}>Actions</th>
              </tr>
            </thead>
            <tbody style={{ fontSize: '0.85rem' }}>
              {currentLogs.map((log) => { 
                const isEditing = editingIndex === log.originalIndex;
                const isSelected = selectedIndices.includes(log.originalIndex);

                return (
                  <tr key={log.originalIndex} className={isSelected ? "table-primary" : ""}>
                    
                    {/* CHECKBOX */}
                    <td>
                      <input 
                        type="checkbox" 
                        className="form-check-input"
                        checked={isSelected}
                        onChange={() => toggleSelect(log.originalIndex)}
                      />
                    </td>

                    {/* STATUS */}
                    <td>
                      {isEditing ? (
                        <select 
                          className="form-select form-select-sm"
                          value={editFormData.status || "ALLOWED"}
                          onChange={(e) => setEditFormData({...editFormData, status: e.target.value})}
                        >
                          <option value="ALLOWED">ALLOWED</option>
                          <option value="BLOCKED">BLOCKED</option>
                        </select>
                      ) : (
                        <span className={`badge ${log.status === "BLOCKED" ? "bg-danger" : "bg-success"}`}>
                          {log.status || "ALLOWED"}
                        </span>
                      )}
                    </td>

                    {/* DETAILS (Date/Time) */}
                    <td>
                      <div className="d-flex align-items-center">
                        <span className="text-normal text-lg">{formatDate(log.date)}</span>
                      </div>
                    </td>
                    <td>
                      <div className="d-flex align-items-center ">
                        <span className="text-normal text-lg text-muted">{log.time}</span>
                      </div>
                    </td>

                    {/* LOCATION (Country/City) */}
                    <td>
                      {isEditing ? (
                        <div className="d-flex flex-column gap-1">
                          <input className="form-control form-control-sm" placeholder="Country" value={editFormData.country} onChange={(e) => setEditFormData({...editFormData, country: e.target.value})} />
                        </div>
                      ) : (
                        <div className="d-flex align-items-center gap-2 text-lg">
                          <span className="text-nowrap">{log.country || '-'}</span>
                        </div>
                      )}
                    </td>
                    <td>
                      {isEditing ? (
                        <div className="d-flex flex-column gap-1">
                          <input className="form-control form-control-sm" placeholder="City" value={editFormData.city} onChange={(e) => setEditFormData({...editFormData, city: e.target.value})} />
                        </div>
                      ) : (
                        <div className="d-flex align-items-center gap-2 text-lg">
                          {log.city && <span className="text-muted text-truncate">{log.city}</span>}
                        </div>
                      )}
                    </td>

                    {/* IP  */}
                    <td>
                       <code className="text-black bg-light text-lg px-2 py-2 rounded border ">{log.ip}</code>
                    </td>
                    
                    {/* DEVICE */}
                    <td style={{ maxWidth: '300px' }}>
                       <div className="text-truncate text-muted text-md" title={log.userAgent}>
                          {getBrowserName(log.userAgent)} - {getOsName(log.userAgent)}
                       </div>
                    </td>

                    {/* ACTIONS */}
                    <td className="text-end">
                      {isEditing ? (
                        <div className="btn-group btn-group-sm">
                          <button className="btn btn-success" onClick={saveEdit} disabled={isSaving}>
                            <i className="fa-solid fa-save"></i>
                          </button>
                          <button className="btn btn-secondary" onClick={() => setEditingIndex(null)}>
                            <i className="fa-solid fa-times"></i>
                          </button>
                        </div>
                      ) : (
                        <div className="btn-group btn-group-sm">
                          <button className="btn btn-outline-primary" onClick={() => startEdit(log.originalIndex, log)}>
                            <i className="fa-solid fa-pencil"></i>
                          </button>
                          <button className="btn btn-outline-danger" onClick={() => deleteSingle(log.originalIndex)}>
                            <i className="fa-solid fa-trash"></i>
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
              
              {filteredLogs.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-5 text-muted">
                    No logs found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        <div className="mt-1 pt-1 border-top d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
          <div className="d-flex align-items-center gap-3">
            <div className="text-muted small">Rows per page: <strong className="text-dark">10</strong></div>
            <div className="text-muted small border-start ps-3">
              Showing <strong className="text-dark">{showingFrom}</strong> to <strong className="text-dark">{showingTo}</strong> of <strong className="text-dark">{filteredLogs.length}</strong>
            </div>
          </div>

          <div className="d-flex align-items-center gap-2">
            <button
              className="btn btn-sm btn-outline-secondary px-3"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            >
              <i className="fa-solid fa-chevron-left me-1"></i> Previous
            </button>

            <div className="d-flex align-items-center gap-2 mx-1">
              <span className="small text-muted">Page</span>
              <select
                className="form-select form-select-sm w-auto fw-bold"
                value={currentPage}
                onChange={(e) => setCurrentPage(Number(e.target.value))}
              >
                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
                  <option key={page} value={page}>
                    {page}
                  </option>
                ))}
              </select>
              <span className="small text-muted">of {totalPages}</span>
            </div>

            <button
              className="btn btn-sm btn-outline-secondary px-3"
              disabled={currentPage === totalPages || filteredLogs.length === 0}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            >
              Next <i className="fa-solid fa-chevron-right ms-1"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}