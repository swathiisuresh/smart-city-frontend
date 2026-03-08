import React, { useEffect, useState } from 'react';
import Sidebar from '../../components/admin/Sidebar';
import { getAdminStatsAPI } from '../../services/allAPI';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

function Reports() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    approvedPermits: 0,
    resolvedComplaints: 0,
    pendingPermits: 0,
    pendingComplaints: 0
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    const token = sessionStorage.getItem("token");
    const reqHeader = { "Authorization": `Bearer ${token}` };
    try {
      const result = await getAdminStatsAPI(reqHeader);
      if (result.status === 200) {
        setStats(result.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Data mapping for the chart
  const chartData = [
    { name: 'Permits (Approved)', value: stats.approvedPermits, color: '#A75020' },
    { name: 'Permits (Pending)', value: stats.pendingPermits, color: '#D4D4D4' },
    { name: 'Grievances (Resolved)', value: stats.resolvedComplaints, color: '#0C0502' },
    { name: 'Grievances (Pending)', value: stats.pendingComplaints, color: '#E5E5E5' },
  ];

  return (
    <div className="flex bg-[#F4F4F4] min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-24 p-12 lg:p-20">
        <header className="mb-20">
          <span className="text-[10px] tracking-[0.4em] text-[#A75020] uppercase font-bold">Analytics & Audits</span>
          <h1 className="text-6xl font-serif italic tracking-tighter mt-4">System Intelligence</h1>
        </header>

        {/* METRICS SECTION */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 items-center">
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-serif leading-snug italic">Live Ecosystem <br /> Breakdown</h2>
            <p className="mt-6 text-[10px] text-gray-400 uppercase tracking-widest leading-relaxed">
              Real-time monitoring of departmental efficiency and citizen engagement metrics.
            </p>
          </div>
          <div className="lg:col-span-8 grid grid-cols-2 gap-px bg-black/5 border border-black/5">
            <div className="bg-white p-10">
              <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-2">Total Users</p>
              <p className="text-5xl font-serif tracking-tighter">{stats.totalUsers}</p>
            </div>
            <div className="bg-white p-10">
              <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-2">Completion Rate</p>
              <p className="text-5xl font-serif tracking-tighter">
                {stats.approvedPermits + stats.resolvedComplaints}
              </p>
            </div>
          </div>
        </section>

        {/* CHART SECTION */}
        <div className="bg-white p-12 border border-black/5 rounded-sm shadow-sm">
          <h3 className="text-[10px] uppercase tracking-[0.5em] font-bold mb-12 text-gray-400">Activity Distribution</h3>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0F0F0" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, family: 'monospace', fill: '#999' }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, family: 'monospace', fill: '#999' }} 
                />
                <Tooltip 
                  cursor={{ fill: '#F9F9F9' }}
                  contentStyle={{ borderRadius: '0px', border: '1px solid #EEE', fontFamily: 'serif' }}
                />
                <Bar dataKey="value" radius={[2, 2, 0, 0]} barSize={60}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reports;