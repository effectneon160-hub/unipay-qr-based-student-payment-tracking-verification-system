import React, { useState } from 'react';
import {
  CheckCircleIcon,
  XCircleIcon,
  SearchIcon,
  EyeIcon,
  ClockIcon,
  ZapIcon,
  FilterIcon } from
'lucide-react';
import { DataTable } from '../../components/ui/DataTable';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Modal } from '../../components/ui/Modal';
import { useAuth } from '../../contexts/AuthContext';
import { getDocumentsByUniversity, getStudentById } from '../../data/mockData';
import { Document } from '../../types';
export const AdminVerifications = () => {
  const { currentUser } = useAuth();
  const universityId = currentUser?.universityId || 'u1';
  const [activeTab, setActiveTab] = useState('pending');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  // Mock data
  const allDocuments = getDocumentsByUniversity(universityId);
  // Filter logic
  const filteredDocs = allDocuments.filter((doc) => {
    const student = getStudentById(doc.studentId);
    const matchesTab = activeTab === 'all' || doc.status === activeTab;
    const matchesSearch =
    student?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.type.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });
  const toggleRowSelection = (id: string) => {
    setSelectedRows((prev) =>
    prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
    );
  };
  const selectAllRows = () => {
    if (selectedRows.length === filteredDocs.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(filteredDocs.map((d) => d.id));
    }
  };
  const columns = [
  {
    header:
    <input
      type="checkbox"
      className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
      checked={
      selectedRows.length === filteredDocs.length &&
      filteredDocs.length > 0
      }
      onChange={selectAllRows} />,


    accessor: (row: Document) =>
    <input
      type="checkbox"
      className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
      checked={selectedRows.includes(row.id)}
      onChange={() => toggleRowSelection(row.id)}
      onClick={(e) => e.stopPropagation()} />,


    className: 'w-12 text-center'
  },
  {
    header: 'Student',
    accessor: (row: Document) => {
      const student = getStudentById(row.studentId);
      return (
        <div>
            <div className="font-medium text-slate-900">{student?.name}</div>
            <div className="text-xs text-slate-500">{student?.studentId}</div>
          </div>);

    }
  },
  {
    header: 'Document Type',
    accessor: 'type'
  },
  {
    header: 'Submitted',
    accessor: (row: Document) =>
    new Date(row.uploadDate).toLocaleDateString()
  },
  {
    header: 'Status',
    accessor: (row: Document) => <StatusBadge status={row.status} />
  },
  {
    header: 'Actions',
    accessor: (row: Document) =>
    <button
      onClick={() => setSelectedDoc(row)}
      className="text-indigo-600 hover:text-indigo-800 flex items-center text-sm font-medium bg-indigo-50 px-3 py-1.5 rounded-lg transition-colors">
      
          <EyeIcon className="w-4 h-4 mr-1.5" /> Review
        </button>

  }];

  const handleApprove = () => {
    // API call would go here
    setSelectedDoc(null);
  };
  const handleReject = () => {
    // API call would go here
    setSelectedDoc(null);
    setRejectReason('');
  };
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Document Verifications
          </h1>
          <p className="text-slate-500 mt-1">
            Review and approve student document submissions.
          </p>
        </div>
      </div>

      {/* Verification Performance Mini-Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
            <ClockIcon className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">
              Avg. Processing Time
            </p>
            <p className="text-xl font-bold text-slate-900">2.4 Days</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
            <CheckCircleIcon className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">
              Auto-Verified (AI)
            </p>
            <p className="text-xl font-bold text-slate-900">34%</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-lg">
            <ZapIcon className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">
              Pending in Queue
            </p>
            <p className="text-xl font-bold text-slate-900">
              {allDocuments.filter((d) => d.status === 'pending').length}
            </p>
          </div>
        </div>
      </div>

      {/* Controls & Bulk Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center space-x-4 w-full sm:w-auto">
          <div className="flex space-x-1 bg-slate-100 p-1 rounded-lg overflow-x-auto">
            {['pending', 'verified', 'rejected', 'all'].map((tab) =>
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 text-sm font-medium rounded-md capitalize whitespace-nowrap transition-all ${activeTab === tab ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}>
              
                {tab}
              </button>
            )}
          </div>

          {selectedRows.length > 0 &&
          <div className="hidden sm:flex items-center space-x-2 pl-4 border-l border-slate-200">
              <span className="text-sm font-medium text-slate-600">
                {selectedRows.length} selected
              </span>
              <button className="px-3 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-md text-sm font-medium transition-colors">
                Approve All
              </button>
            </div>
          }
        </div>

        <div className="flex items-center space-x-3 w-full sm:w-auto">
          <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors border border-slate-200 sm:border-transparent">
            <FilterIcon className="w-5 h-5" />
          </button>
          <div className="relative w-full sm:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <SearchIcon className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Search student or type..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
            
          </div>
        </div>
      </div>

      {/* Mobile Bulk Actions (visible only when items selected on small screens) */}
      {selectedRows.length > 0 &&
      <div className="sm:hidden flex items-center justify-between bg-indigo-50 p-3 rounded-lg border border-indigo-100">
          <span className="text-sm font-medium text-indigo-800">
            {selectedRows.length} items selected
          </span>
          <button className="px-3 py-1.5 bg-emerald-600 text-white rounded-md text-sm font-medium transition-colors">
            Approve All
          </button>
        </div>
      }

      <DataTable
        columns={columns}
        data={filteredDocs}
        emptyMessage="No documents found matching your criteria." />
      

      {/* Review Modal */}
      <Modal
        isOpen={!!selectedDoc}
        onClose={() => {
          setSelectedDoc(null);
          setRejectReason('');
        }}
        title="Review Document"
        maxWidth="max-w-2xl">
        
        {selectedDoc &&
        (() => {
          const student = getStudentById(selectedDoc.studentId);
          return (
            <div className="space-y-6">
                <div className="flex justify-between items-start p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {student?.name}
                    </h3>
                    <p className="text-sm text-slate-500">
                      {student?.studentId} • {student?.major}
                    </p>
                  </div>
                  <StatusBadge status={selectedDoc.status} />
                </div>

                <div className="aspect-[4/3] bg-slate-100 rounded-xl border border-slate-200 flex items-center justify-center">
                  <p className="text-slate-400 flex flex-col items-center">
                    <EyeIcon className="w-12 h-12 mb-2 opacity-50" />
                    Document Preview (Mock)
                  </p>
                </div>

                {selectedDoc.status === 'pending' &&
              <div className="space-y-4 pt-4 border-t border-slate-100">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        Rejection Reason (Optional)
                      </label>
                      <textarea
                    rows={2}
                    value={rejectReason}
                    onChange={(e) => setRejectReason(e.target.value)}
                    placeholder="If rejecting, please provide a reason..."
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                  
                    </div>
                    <div className="flex justify-end space-x-3">
                      <button
                    onClick={handleReject}
                    className="px-4 py-2 bg-white border border-rose-200 text-rose-600 rounded-lg text-sm font-medium hover:bg-rose-50 transition-colors flex items-center">
                    
                        <XCircleIcon className="w-4 h-4 mr-2" />
                        Reject
                      </button>
                      <button
                    onClick={handleApprove}
                    className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors flex items-center">
                    
                        <CheckCircleIcon className="w-4 h-4 mr-2" />
                        Approve Document
                      </button>
                    </div>
                  </div>
              }
              </div>);

        })()}
      </Modal>
    </div>);

};