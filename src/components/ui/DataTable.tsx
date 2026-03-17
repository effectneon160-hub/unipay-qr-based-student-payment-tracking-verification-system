import React, { useMemo, useState } from 'react';
import { ChevronDownIcon, ChevronUpIcon } from 'lucide-react';
export interface Column<T> {
  header: string;
  accessor: keyof T | ((row: T) => React.ReactNode);
  sortable?: boolean;
  className?: string;
}
interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  onRowClick?: (row: T) => void;
  emptyMessage?: string;
}
export function DataTable<T>({
  columns,
  data,
  onRowClick,
  emptyMessage = 'No data available'
}: DataTableProps<T>) {
  const [sortConfig, setSortConfig] = useState<{
    key: number;
    direction: 'asc' | 'desc';
  } | null>(null);
  const handleSort = (index: number, column: Column<T>) => {
    if (!column.sortable) return;
    let direction: 'asc' | 'desc' = 'asc';
    if (
    sortConfig &&
    sortConfig.key === index &&
    sortConfig.direction === 'asc')
    {
      direction = 'desc';
    }
    setSortConfig({
      key: index,
      direction
    });
  };
  const sortedData = useMemo(() => {
    if (!sortConfig) return data;
    const column = columns[sortConfig.key];
    const sortableAccessor = column.accessor;
    return [...data].sort((a, b) => {
      let aValue: any =
      typeof sortableAccessor === 'function' ?
      sortableAccessor(a) :
      a[sortableAccessor as keyof T];
      let bValue: any =
      typeof sortableAccessor === 'function' ?
      sortableAccessor(b) :
      b[sortableAccessor as keyof T];
      if (typeof aValue === 'string') aValue = aValue.toLowerCase();
      if (typeof bValue === 'string') bValue = bValue.toLowerCase();
      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [data, sortConfig, columns]);
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full text-left text-sm text-slate-600">
        <thead className="bg-slate-50 text-slate-900 border-b border-slate-200">
          <tr>
            {columns.map((col, idx) =>
            <th
              key={idx}
              className={`px-6 py-4 font-semibold ${col.sortable ? 'cursor-pointer hover:bg-slate-100 transition-colors' : ''} ${col.className || ''}`}
              onClick={() => handleSort(idx, col)}>
              
                <div className="flex items-center space-x-1">
                  <span>{col.header}</span>
                  {col.sortable &&
                <span className="flex flex-col text-slate-400">
                      <ChevronUpIcon
                    className={`w-3 h-3 -mb-1 ${sortConfig?.key === idx && sortConfig.direction === 'asc' ? 'text-indigo-600' : ''}`} />
                  
                      <ChevronDownIcon
                    className={`w-3 h-3 ${sortConfig?.key === idx && sortConfig.direction === 'desc' ? 'text-indigo-600' : ''}`} />
                  
                    </span>
                }
                </div>
              </th>
            )}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {sortedData.length > 0 ?
          sortedData.map((row, rowIdx) =>
          <tr
            key={rowIdx}
            className={`hover:bg-slate-50 transition-colors ${onRowClick ? 'cursor-pointer' : ''}`}
            onClick={() => onRowClick && onRowClick(row)}>
            
                {columns.map((col, colIdx) =>
            <td
              key={colIdx}
              className={`px-6 py-4 whitespace-nowrap ${col.className || ''}`}>
              
                    {typeof col.accessor === 'function' ?
              col.accessor(row) :
              row[col.accessor as keyof T] as React.ReactNode}
                  </td>
            )}
              </tr>
          ) :

          <tr>
              <td
              colSpan={columns.length}
              className="px-6 py-8 text-center text-slate-500">
              
                {emptyMessage}
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>);

}