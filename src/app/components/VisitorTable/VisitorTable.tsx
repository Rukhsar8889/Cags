"use client";

import React, { useState } from "react";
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

  // Unique Countries for dropdown — exclude empty/unknown values
  const countries = Array.from(
    new Set(
      logs
        .map((log) => (typeof log.country === 'string' ? log.country.trim() : ''))
        .filter((c) => c && !/unknown/i.test(c))
    )
  ).sort();

  // --- HANDLERS ---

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
    if (selectedIndices.length === filteredLogs.length) {
      setSelectedIndices([]);
    } else {
      setSelectedIndices(filteredLogs.map(l => l.originalIndex));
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
    <div className="card shadow-sm">
      {/* HEADER WITH BULK ACTIONS */}
      <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center flex-wrap gap-2">
        <h5 className="mb-0 fw-bold">Visitor Logs</h5>
        
        {selectedIndices.length > 0 && (
          <div className="d-flex gap-2">
            <button className="btn btn-sm btn-outline-success" onClick={() => bulkStatusChange("ALLOWED")}>
              <i className="fa-solid fa-check me-1"></i> Allow Selected
            </button>
            <button className="btn btn-sm btn-outline-warning" onClick={() => bulkStatusChange("BLOCKED")}>
              <i className="fa-solid fa-ban me-1"></i> Block Selected
            </button>
            <button className="btn btn-sm btn-danger" onClick={deleteBulk}>
              <i className="fa-solid fa-trash me-1"></i> Delete ({selectedIndices.length})
            </button>
          </div>
        )}
      </div>
      
      <div className="card-body">
        {/* FILTERS */}
        <div className="row g-3 mb-4 bg-light p-3 rounded mx-0">
          <div className="col-md-3">
            <small className="text-muted text-uppercase fw-bold">Status</small>
            <select className="form-select form-select-sm mt-1" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
              <option value="">All</option>
              <option value="ALLOWED">Allowed</option>
              <option value="BLOCKED">Blocked</option>
            </select>
          </div>
          <div className="col-md-3">
            <small className="text-muted text-uppercase fw-bold">Country</small>
            <select className="form-select form-select-sm mt-1" value={filterCountry} onChange={(e) => setFilterCountry(e.target.value)}>
              <option value="">All</option>
              {countries.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="col-md-3">
            <small className="text-muted text-uppercase fw-bold">Date</small>
            <input type="date" className="form-control form-control-sm mt-1" value={filterDate} onChange={(e) => setFilterDate(e.target.value)} />
          </div>
          <div className="col-md-3 d-flex align-items-end">
             <button className="btn btn-sm btn-secondary w-100" onClick={() => { setFilterCountry(""); setFilterDate(""); setFilterStatus(""); }}>Reset</button>
          </div>
        </div>

        {/* TABLE */}
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th style={{ width: '40px' }}>
                  <input type="checkbox" className="form-check-input" 
                    checked={filteredLogs.length > 0 && selectedIndices.length === filteredLogs.length}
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
              {filteredLogs.slice().reverse().map((log) => { // Reverse to show newest first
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
      </div>
    </div>
  );
}
