import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileTextIcon,
  UploadIcon,
  EyeIcon,
  DownloadIcon,
  SearchIcon,
  FilterIcon,
  CheckCircleIcon,
  AlertCircleIcon,
  ClockIcon } from
'lucide-react';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Modal } from '../../components/ui/Modal';
import { FileUpload } from '../../components/ui/FileUpload';
import { useAuth } from '../../contexts/AuthContext';
import { getDocumentsByStudent } from '../../data/mockData';
import { Document } from '../../types';
// Mock required documents checklist
const requiredDocsList = [
{
  id: 'req1',
  name: 'Official High School Transcript',
  type: 'Transcript',
  required: true
},
{
  id: 'req2',
  name: 'Government Issued ID',
  type: 'ID Proof',
  required: true
},
{
  id: 'req3',
  name: 'Immunization Records',
  type: 'Health Record',
  required: true
},
{
  id: 'req4',
  name: 'Financial Affidavit',
  type: 'Immigration',
  required: false
} // conditional
];
export const StudentDocuments = () => {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('all');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  // Mock data
  const allDocuments = getDocumentsByStudent(currentUser?.id || 's1');
  // Filter logic
  const filteredDocs = allDocuments.filter((doc) => {
    const matchesTab = activeTab === 'all' || doc.status === activeTab;
    const matchesSearch =
    doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.type.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });
  const handleUpload = (file: File) => {
    // In a real app, this would upload to S3/backend
    console.log('Uploading file:', file.name);
    setIsUploadModalOpen(false);
    // Show success toast here
  };
  // Determine status of required docs based on uploaded docs
  const getRequirementStatus = (reqType: string) => {
    const uploaded = allDocuments.find((d) => d.type === reqType);
    if (!uploaded)
    return {
      status: 'missing',
      text: 'Not Uploaded',
      color: 'text-rose-600 bg-rose-50 border-rose-200',
      icon: AlertCircleIcon
    };
    if (uploaded.status === 'verified')
    return {
      status: 'verified',
      text: 'Verified',
      color: 'text-emerald-600 bg-emerald-50 border-emerald-200',
      icon: CheckCircleIcon
    };
    if (uploaded.status === 'rejected')
    return {
      status: 'rejected',
      text: 'Rejected',
      color: 'text-rose-600 bg-rose-50 border-rose-200',
      icon: AlertCircleIcon
    };
    return {
      status: 'pending',
      text: 'In Review',
      color: 'text-amber-600 bg-amber-50 border-amber-200',
      icon: ClockIcon
    };
  };
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Documents</h1>
          <p className="text-slate-500 mt-1">
            Manage your academic and verification documents.
          </p>
        </div>
        <button
          onClick={() => setIsUploadModalOpen(true)}
          className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm">
          
          <UploadIcon className="w-4 h-4 mr-2" />
          Upload Document
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex space-x-1 bg-slate-100 p-1 rounded-lg w-full sm:w-auto overflow-x-auto">
          {['all', 'verified', 'pending', 'rejected'].map((tab) =>
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 text-sm font-medium rounded-md capitalize whitespace-nowrap transition-all ${activeTab === tab ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}>
            
              {tab}
            </button>
          )}
        </div>

        <div className="relative w-full sm:w-64">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Search documents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
          
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Document Grid */}
        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredDocs.length > 0 ?
          filteredDocs.map((doc, index) =>
          <motion.div
            key={doc.id}
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: index * 0.05
            }}
            className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col">
            
                <div className="p-5 flex-1">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-indigo-50 rounded-lg text-indigo-600">
                      <FileTextIcon className="w-6 h-6" />
                    </div>
                    <StatusBadge status={doc.status} />
                  </div>
                  <h3
                className="font-semibold text-slate-900 truncate"
                title={doc.name}>
                
                    {doc.name}
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">{doc.type}</p>

                  {doc.notes && doc.status === 'rejected' &&
              <div className="mt-3 p-2 bg-rose-50 border border-rose-100 rounded text-xs text-rose-700">
                      <span className="font-semibold">Note:</span> {doc.notes}
                    </div>
              }
                </div>
                <div className="bg-slate-50 px-5 py-3 border-t border-slate-100 flex justify-between items-center">
                  <span className="text-xs text-slate-500">
                    {new Date(doc.uploadDate).toLocaleDateString()}
                  </span>
                  <div className="flex space-x-2">
                    <button
                  onClick={() => setSelectedDoc(doc)}
                  className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors"
                  title="View Details">
                  
                      <EyeIcon className="w-4 h-4" />
                    </button>
                    <button
                  className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors"
                  title="Download">
                  
                      <DownloadIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
          ) :

          <div className="col-span-full py-12 text-center bg-white rounded-xl border border-slate-200 border-dashed">
              <FileTextIcon className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-lg font-medium text-slate-900">
                No documents found
              </h3>
              <p className="text-slate-500 mt-1">
                Try adjusting your filters or upload a new document.
              </p>
            </div>
          }
        </div>

        {/* Requirements Checklist Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden sticky top-24">
            <div className="p-4 border-b border-slate-100 bg-slate-50">
              <h3 className="font-semibold text-slate-900 flex items-center">
                <CheckCircleIcon className="w-5 h-5 mr-2 text-indigo-600" />
                Required Documents
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Ensure all required files are verified to complete enrollment.
              </p>
            </div>
            <div className="divide-y divide-slate-100">
              {requiredDocsList.map((req) => {
                const statusInfo = getRequirementStatus(req.type);
                const StatusIcon = statusInfo.icon;
                return (
                  <div
                    key={req.id}
                    className="p-4 hover:bg-slate-50 transition-colors">
                    
                    <div className="flex justify-between items-start mb-2">
                      <p className="text-sm font-medium text-slate-900 leading-tight pr-2">
                        {req.name}
                      </p>
                      {req.required &&
                      <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded shrink-0">
                          Req
                        </span>
                      }
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-slate-500">{req.type}</span>
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium border ${statusInfo.color}`}>
                        
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {statusInfo.text}
                      </span>
                    </div>
                  </div>);

              })}
            </div>
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      <Modal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        title="Upload Document">
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Document Type
            </label>
            <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white">
              <option>Transcript</option>
              <option>ID Proof (Passport/National ID)</option>
              <option>Health Record</option>
              <option>Immigration Document</option>
              <option>Other Certificate</option>
            </select>
          </div>
          <div className="pt-2">
            <FileUpload onUpload={handleUpload} />
          </div>
        </div>
      </Modal>

      {/* Document Detail Modal */}
      <Modal
        isOpen={!!selectedDoc}
        onClose={() => setSelectedDoc(null)}
        title="Document Details">
        
        {selectedDoc &&
        <div className="space-y-6">
            <div className="flex items-center justify-center p-8 bg-slate-100 rounded-xl border border-slate-200 border-dashed">
              <FileTextIcon className="w-16 h-16 text-slate-400" />
              {/* In a real app, this would be an actual preview of the PDF/Image */}
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-slate-500 mb-1">File Name</p>
                <p className="font-medium text-slate-900">{selectedDoc.name}</p>
              </div>
              <div>
                <p className="text-slate-500 mb-1">Document Type</p>
                <p className="font-medium text-slate-900">{selectedDoc.type}</p>
              </div>
              <div>
                <p className="text-slate-500 mb-1">Upload Date</p>
                <p className="font-medium text-slate-900">
                  {new Date(selectedDoc.uploadDate).toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-slate-500 mb-1">Status</p>
                <StatusBadge status={selectedDoc.status} />
              </div>
            </div>

            {selectedDoc.notes &&
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <p className="text-sm font-medium text-slate-700 mb-1">
                  Admin Notes
                </p>
                <p className="text-sm text-slate-600">{selectedDoc.notes}</p>
              </div>
          }

            <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100">
              <button
              onClick={() => setSelectedDoc(null)}
              className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
              
                Close
              </button>
              <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center">
                <DownloadIcon className="w-4 h-4 mr-2" />
                Download File
              </button>
            </div>
          </div>
        }
      </Modal>
    </div>);

};