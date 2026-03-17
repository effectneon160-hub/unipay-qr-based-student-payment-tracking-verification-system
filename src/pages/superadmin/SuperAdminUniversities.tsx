import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  SearchIcon,
  PlusIcon,
  BuildingIcon,
  UsersIcon,
  DollarSignIcon,
  ShieldIcon,
  TrendingUpIcon } from
'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer } from
'recharts';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Modal } from '../../components/ui/Modal';
import { StatsCard } from '../../components/ui/StatsCard';
import { mockUniversities, getUsersByUniversity } from '../../data/mockData';
import { University, UserRole } from '../../types';
const mockGrowthData: Record<string, number> = {
  u1: 12,
  u2: 8,
  u3: 15
};
export const SuperAdminUniversities = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedUniversity, setSelectedUniversity] =
  useState<University | null>(null);
  const totalStudents = mockUniversities.reduce(
    (acc, curr) => acc + curr.studentCount,
    0
  );
  const totalRevenue = mockUniversities.reduce(
    (acc, curr) => acc + curr.revenue,
    0
  );
  const filteredAndSortedUniversities = useMemo(() => {
    let filtered = mockUniversities.filter(
      (u) =>
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.location.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return filtered.sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      } else if (sortBy === 'revenue') {
        return b.revenue - a.revenue;
      } else if (sortBy === 'students') {
        return b.studentCount - a.studentCount;
      }
      return 0;
    });
  }, [searchQuery, sortBy]);
  const getRevenueChartData = (revenue: number) => {
    return [
    {
      name: 'M1',
      revenue: revenue * 0.12
    },
    {
      name: 'M2',
      revenue: revenue * 0.14
    },
    {
      name: 'M3',
      revenue: revenue * 0.18
    },
    {
      name: 'M4',
      revenue: revenue * 0.2
    },
    {
      name: 'M5',
      revenue: revenue * 0.16
    },
    {
      name: 'M6',
      revenue: revenue * 0.2
    }];

  };
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      className="space-y-6">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Universities</h1>
          <p className="text-slate-500 mt-1">
            Manage institutions on the UniPay platform.
          </p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm">
          
          <PlusIcon className="w-4 h-4 mr-2" />
          Add University
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard
          title="Total Universities"
          value={mockUniversities.length}
          icon={<BuildingIcon className="w-6 h-6" />}
          change={1}
          changeType="positive"
          delay={0.1} />
        
        <StatsCard
          title="Total Students"
          value={totalStudents.toLocaleString()}
          icon={<UsersIcon className="w-6 h-6" />}
          change={12}
          changeType="positive"
          delay={0.2} />
        
        <StatsCard
          title="Total Revenue"
          value={`$${(totalRevenue / 1000000).toFixed(1)}M`}
          icon={<DollarSignIcon className="w-6 h-6" />}
          change={8}
          changeType="positive"
          delay={0.3} />
        
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-4 justify-between items-center">
        <div className="relative w-full sm:max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Search universities by name or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
          
        </div>
        <div className="w-full sm:w-auto">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full sm:w-auto px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white">
            
            <option value="name">Sort by: Name (A-Z)</option>
            <option value="revenue">Revenue (High → Low)</option>
            <option value="students">Students (High → Low)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAndSortedUniversities.map((uni, index) =>
        <motion.div
          key={uni.id}
          initial={{
            opacity: 0,
            scale: 0.95
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          transition={{
            delay: index * 0.1
          }}
          onClick={() => setSelectedUniversity(uni)}
          className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer overflow-hidden flex flex-col">
          
            <div className="p-6 flex-1">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                  <BuildingIcon className="w-6 h-6" />
                </div>
                <StatusBadge status={uni.status} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-1">
                {uni.name}
              </h3>
              <p className="text-sm text-slate-500 mb-6">{uni.location}</p>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                    Students
                  </p>
                  <p className="font-semibold text-slate-900 flex items-center">
                    <UsersIcon className="w-4 h-4 mr-1.5 text-slate-400" />
                    {uni.studentCount.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                    Revenue
                  </p>
                  <div className="flex items-center space-x-2">
                    <p className="font-semibold text-slate-900 flex items-center">
                      <DollarSignIcon className="w-4 h-4 mr-1 text-slate-400" />
                      {(uni.revenue / 1000000).toFixed(1)}M
                    </p>
                    <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-emerald-50 text-emerald-700">
                      <TrendingUpIcon className="w-3 h-3 mr-0.5" />+
                      {mockGrowthData[uni.id] || 5}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-slate-50 px-6 py-3 border-t border-slate-100 flex justify-between items-center">
              <span className="text-sm text-slate-600 flex items-center">
                <ShieldIcon className="w-4 h-4 mr-1.5 text-slate-400" />
                {uni.adminCount} Admins
              </span>
              <span className="text-sm font-medium text-indigo-600 hover:text-indigo-700">
                Manage &rarr;
              </span>
            </div>
          </motion.div>
        )}
      </div>

      {/* Add University Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New University">
        
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            setIsAddModalOpen(false);
            alert('University added');
          }}>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              University Name
            </label>
            <input
              type="text"
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="e.g. University of Example" />
            
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Location
            </label>
            <input
              type="text"
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="e.g. City, State" />
            
          </div>
          <div className="pt-4 border-t border-slate-100 flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => setIsAddModalOpen(false)}
              className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
              
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
              
              Add University
            </button>
          </div>
        </form>
      </Modal>

      {/* University Detail Modal */}
      <Modal
        isOpen={!!selectedUniversity}
        onClose={() => setSelectedUniversity(null)}
        title="University Details"
        maxWidth="max-w-2xl">
        
        {selectedUniversity &&
        (() => {
          const admins = getUsersByUniversity(selectedUniversity.id).filter(
            (u) => u.role === UserRole.ADMIN
          );
          const revenueChartData = getRevenueChartData(
            selectedUniversity.revenue
          );
          return (
            <div className="space-y-6">
                <div className="flex justify-between items-start p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">
                      {selectedUniversity.name}
                    </h3>
                    <p className="text-sm text-slate-500">
                      {selectedUniversity.location}
                    </p>
                  </div>
                  <StatusBadge status={selectedUniversity.status} />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 border border-slate-200 rounded-xl">
                    <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                      Total Students
                    </p>
                    <p className="text-xl font-bold text-slate-900">
                      {selectedUniversity.studentCount.toLocaleString()}
                    </p>
                  </div>
                  <div className="p-4 border border-slate-200 rounded-xl">
                    <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                      Total Revenue
                    </p>
                    <p className="text-xl font-bold text-slate-900">
                      ${(selectedUniversity.revenue / 1000000).toFixed(1)}M
                    </p>
                  </div>
                  <div className="p-4 border border-slate-200 rounded-xl">
                    <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                      Active Admins
                    </p>
                    <p className="text-xl font-bold text-slate-900">
                      {selectedUniversity.adminCount}
                    </p>
                  </div>
                </div>

                {/* Revenue Mini Chart */}
                <div className="border border-slate-200 rounded-xl p-4">
                  <h4 className="text-sm font-semibold text-slate-900 mb-4">
                    Monthly Revenue Trend
                  </h4>
                  <div className="h-40">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                      data={revenueChartData}
                      margin={{
                        top: 0,
                        right: 0,
                        left: -20,
                        bottom: 0
                      }}>
                      
                        <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="#f1f5f9" />
                      
                        <XAxis
                        dataKey="name"
                        axisLine={false}
                        tickLine={false}
                        tick={{
                          fill: '#64748b',
                          fontSize: 10
                        }} />
                      
                        <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{
                          fill: '#64748b',
                          fontSize: 10
                        }}
                        tickFormatter={(value) =>
                        `$${(value / 1000).toFixed(0)}k`
                        } />
                      
                        <Tooltip
                        cursor={{
                          fill: '#f8fafc'
                        }}
                        contentStyle={{
                          borderRadius: '8px',
                          border: 'none',
                          boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                        }}
                        formatter={(value: number) => [
                        `$${value.toLocaleString(undefined, {
                          maximumFractionDigits: 0
                        })}`,
                        'Revenue']
                        } />
                      
                        <Bar
                        dataKey="revenue"
                        fill="#4f46e5"
                        radius={[4, 4, 0, 0]} />
                      
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="font-semibold text-slate-900">
                      Assigned Administrators
                    </h4>
                    <button className="text-sm text-indigo-600 font-medium hover:text-indigo-700">
                      + Assign Admin
                    </button>
                  </div>
                  <div className="border border-slate-200 rounded-xl overflow-hidden">
                    <ul className="divide-y divide-slate-100">
                      {admins.map((admin) =>
                    <li
                      key={admin.id}
                      className="p-3 flex items-center justify-between hover:bg-slate-50">
                      
                          <div className="flex items-center space-x-3">
                            <img
                          src={admin.avatar}
                          alt={admin.name}
                          className="w-8 h-8 rounded-full border border-slate-200" />
                        
                            <div>
                              <p className="text-sm font-medium text-slate-900">
                                {admin.name}
                              </p>
                              <p className="text-xs text-slate-500">
                                {admin.email}
                              </p>
                            </div>
                          </div>
                          <button className="text-xs text-rose-600 hover:text-rose-700 font-medium">
                            Remove
                          </button>
                        </li>
                    )}
                      {admins.length === 0 &&
                    <li className="p-4 text-center text-sm text-slate-500">
                          No admins assigned yet.
                        </li>
                    }
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                  <button
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${selectedUniversity.status === 'active' ? 'bg-rose-50 text-rose-600 hover:bg-rose-100' : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'}`}
                  onClick={() =>
                  alert(`Toggled status for ${selectedUniversity.name}`)
                  }>
                  
                    {selectedUniversity.status === 'active' ?
                  'Disable University' :
                  'Enable University'}
                  </button>
                  <button
                  onClick={() => setSelectedUniversity(null)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors">
                  
                    Close
                  </button>
                </div>
              </div>);

        })()}
      </Modal>
    </motion.div>);

};