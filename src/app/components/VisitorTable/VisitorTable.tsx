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
  const ITEMS_PER_PAGE = 5;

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

  // Unique Countries for dropdown — exclude empty/unknown values
  const countries = Array.from(
    new Set(
      logs
        .map((log) => (typeof log.country === 'string' ? log.country.trim() : ''))
        .filter((c) => c && !/unknown/i.test(c))
    )
  ).sort();

  // --- HANDLERS ---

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
      log.date || "",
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
    <div className="card shadow-lg border-0 h-full flex flex-col overflow-hidden bg-white m-0">
      {/* HEADER WITH BULK ACTIONS */}
      <div className="card-header bg-white border-0 border-bottom d-flex flex-column
       flex-md-row align-items-start align-items-md-center
        justify-content-between px-3 px-sm-4">
        <div>
          <h5 className="mb-1 fw-bold">Tracking</h5>
        </div>

        <div className="d-flex flex-wrap gap-2 w-100 w-md-auto justify-content-start justify-content-md-end">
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
            <span className="badge text-bg-light fw-semibold px-3 py-2">
              Total filtered logs: {filteredLogs.length}
            </span>
          )}
        </div>
      </div>
      
      <div className="card-body d-flex flex-column overflow-hidden">
        {/* FILTERS */}
        <div className="row gy-3 gx-3 gx-lg-4 bg-light  rounded-3 ">
          <div className="col-12 col-md-4 col-xl-3">
            <small className="text-muted text-uppercase fw-bold">Status</small>
            <select className="form-select form-select-sm mt-1" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
              <option value="">All</option>
              <option value="ALLOWED">Allowed</option>
              <option value="BLOCKED">Blocked</option>
            </select>
          </div>
          <div className="col-12 col-md-4 col-xl-3">
            <small className="text-muted text-uppercase fw-bold">Country</small>
            <select className="form-select form-select-sm mt-1" value={filterCountry} onChange={(e) => setFilterCountry(e.target.value)}>
              <option value="">All</option>
              {countries.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="col-12 col-md-4 col-xl-3">
            <small className="text-muted text-uppercase fw-bold">Date</small>
            <input type="date" className="form-control form-control-sm mt-1" value={filterDate} onChange={(e) => setFilterDate(e.target.value)} />
          </div>
          <div className="col-12 col-xl-3 d-flex flex-column flex-sm-row align-items-stretch align-items-sm-end gap-2">
            <button
              className="btn btn-sm btn-secondary w-100"
              onClick={() => { setFilterCountry(""); setFilterDate(""); setFilterStatus(""); }}
            >
              Reset Filters
            </button>
            <button
              className="btn btn-sm btn-primary w-100"
              onClick={exportToCsv}
            >
              <i className="fa-solid fa-file-export me-1"></i>
              Export CSV
            </button>
          </div>
        </div>

        {/* TABLE */}
        <div className="table-responsive w-full flex-grow-1 overflow-auto px-1">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th style={{ width: '40px' }}>
                  <input type="checkbox" className="form-check-input" 
                    checked={allVisibleSelected}
                    onChange={toggleSelectAll} 
                  />
                </th>
                <th>Status</th>
                <th>Details</th>
                <th>Location</th>
                <th>IP / Device</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentLogs.map((log) => { // Paginated & newest first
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
                      <div className="fw-bold">{log.date}</div>
                      <small className="text-muted">{log.time}</small>
                    </td>

                    {/* LOCATION (Country/City) */}
                    <td>
                      {isEditing ? (
                        <div className="d-flex flex-column gap-1">
                          <input className="form-control form-control-sm" placeholder="Country" value={editFormData.country} onChange={(e) => setEditFormData({...editFormData, country: e.target.value})} />
                          <input className="form-control form-control-sm" placeholder="City" value={editFormData.city} onChange={(e) => setEditFormData({...editFormData, city: e.target.value})} />
                        </div>
                      ) : (
                        <div>
                          <div>{log.country || '-'}</div>
                          <small className="text-muted">{log.city || "-"}</small>
                        </div>
                      )}
                    </td>

                    {/* IP / DEVICE */}
                    <td>
                       <code className="d-block text-dark">{log.ip}</code>
                       <small className="text-muted d-block text-truncate" style={{maxWidth: '200px'}}>{log.userAgent}</small>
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
                  <td colSpan={6} className="text-center py-5 text-muted">
                    No logs found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        <div className="d-flex flex-column flex-lg-row align-items-lg-center 
        justify-content-between">
          <div className="text-muted small">Rows per page: <strong className="text-dark">5</strong></div>

          <div className="text-muted small">
            Showing <strong className="text-dark">{showingFrom}</strong>-
            <strong className="text-dark">{showingTo}</strong> of{" "}
            <strong className="text-dark">{filteredLogs.length}</strong>
          </div>

          <div className="d-flex align-items-center gap-2">
            <button
              className="btn btn-sm btn-outline-secondary"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            >
              Previous
            </button>

            <select
              className="form-select form-select-sm w-auto"
              value={currentPage}
              onChange={(e) => setCurrentPage(Number(e.target.value))}
            >
              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
                <option key={page} value={page}>
                  Page {page}
                </option>
              ))}
            </select>

            <button
              className="btn btn-sm btn-outline-secondary"
              disabled={currentPage === totalPages || filteredLogs.length === 0}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
