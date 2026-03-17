import React, { useState, useRef } from 'react';
import { UploadIcon, FileIcon, XIcon, CheckCircleIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
interface FileUploadProps {
  onUpload: (file: File) => void;
  accept?: string;
  maxSizeMB?: number;
}
export const FileUpload: React.FC<FileUploadProps> = ({
  onUpload,
  accept = '.pdf,.jpg,.jpeg,.png',
  maxSizeMB = 5
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };
  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFileSelect(e.target.files[0]);
    }
  };
  const handleFileSelect = (selectedFile: File) => {
    // Check size
    if (selectedFile.size > maxSizeMB * 1024 * 1024) {
      alert(`File size must be less than ${maxSizeMB}MB`);
      return;
    }
    setFile(selectedFile);
  };
  const simulateUpload = () => {
    if (!file) return;
    setIsUploading(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsUploading(false);
            onUpload(file);
          }, 500);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };
  const clearFile = () => {
    setFile(null);
    setProgress(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };
  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        {!file ?
        <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0
          }}
          className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${isDragging ? 'border-indigo-500 bg-indigo-50' : 'border-slate-300 hover:border-indigo-400 bg-slate-50'}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}>
          
            <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept={accept}
            onChange={handleFileInput} />
          
            <div className="mx-auto w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
              <UploadIcon className="w-6 h-6 text-indigo-600" />
            </div>
            <h3 className="text-lg font-medium text-slate-900 mb-1">
              Click to upload or drag and drop
            </h3>
            <p className="text-sm text-slate-500">
              Supported formats: {accept.replace(/\./g, '').toUpperCase()} (Max{' '}
              {maxSizeMB}MB)
            </p>
          </motion.div> :

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.95
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          className="border border-slate-200 rounded-xl p-4 bg-white shadow-sm">
          
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3 overflow-hidden">
                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg shrink-0">
                  <FileIcon className="w-6 h-6" />
                </div>
                <div className="truncate">
                  <p className="text-sm font-medium text-slate-900 truncate">
                    {file.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>
              {!isUploading && progress !== 100 &&
            <button
              onClick={clearFile}
              className="p-1 text-slate-400 hover:text-rose-500 transition-colors rounded-full hover:bg-rose-50">
              
                  <XIcon className="w-5 h-5" />
                </button>
            }
              {progress === 100 &&
            <CheckCircleIcon className="w-6 h-6 text-emerald-500" />
            }
            </div>

            {isUploading &&
          <div className="mb-4">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-500">Uploading...</span>
                  <span className="font-medium text-indigo-600">
                    {progress}%
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                  <motion.div
                className="bg-indigo-600 h-2 rounded-full"
                initial={{
                  width: 0
                }}
                animate={{
                  width: `${progress}%`
                }} />
              
                </div>
              </div>
          }

            {!isUploading && progress !== 100 &&
          <button
            onClick={simulateUpload}
            className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors text-sm">
            
                Confirm Upload
              </button>
          }
          </motion.div>
        }
      </AnimatePresence>
    </div>);

};