
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', usage: 4.2 },
  { name: 'Tue', usage: 3.5 },
  { name: 'Wed', usage: 5.1 },
  { name: 'Thu', usage: 4.5 },
  { name: 'Fri', usage: 6.0 },
  { name: 'Sat', usage: 8.3 },
  { name: 'Sun', usage: 7.1 },
];

const DashboardMockup: React.FC = () => {
  return (
    <section id="dashboard" className="py-20 md:py-32 bg-black bg-opacity-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">Monitor Your Energy Usage</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">
            Our app provides real-time insights into your energy consumption, helping you save money and reduce your carbon footprint.
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-brand-card/70 backdrop-blur-lg border border-white/10 rounded-2xl p-4 md:p-8 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h3 className="text-xl font-bold text-white">Weekly Energy Insights</h3>
                    <p className="text-gray-400 text-sm">Total this week: 38.7 kWh</p>
                </div>
                 <div className="flex items-center space-x-2 text-sm text-green-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>8% Savings vs Last Week</span>
                </div>
            </div>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <AreaChart
                data={data}
                margin={{
                  top: 10,
                  right: 30,
                  left: 0,
                  bottom: 0,
                }}
              >
                <defs>
                  <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00A9FF" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#00A9FF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                <XAxis dataKey="name" stroke="#9CA3AF" />
                <YAxis unit=" kWh" stroke="#9CA3AF" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.8)',
                    borderColor: 'rgba(255, 255, 255, 0.2)',
                    color: '#F1F5F9',
                  }}
                />
                <Area type="monotone" dataKey="usage" stroke="#00A9FF" fillOpacity={1} fill="url(#colorUsage)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardMockup;
