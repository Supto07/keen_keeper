import React, { useContext } from 'react';
import { TimelineContext } from '../context/TimelineContext';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const Stats = () => {
  const { interactions = [], loading } = useContext(TimelineContext);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20 w-full">
        <div className="w-10 h-10 border-4 border-gray-200 border-t-[#1B4332] rounded-full animate-spin"></div>
      </div>
    );
  }

 
  const textCount = interactions.filter(i => i.type?.toLowerCase() === 'text').length;
  const callCount = interactions.filter(i => i.type?.toLowerCase() === 'call').length;
  const videoCount = interactions.filter(i => i.type?.toLowerCase() === 'video').length;

  
  const chartData = [
    { name: 'Text', value: textCount || 4 },
    { name: 'Call', value: callCount || 5 },
    { name: 'Video', value: videoCount || 3 },
  ];

  
  const COLORS = ['#8A2BE2', '#2D5A43', '#32A869'];

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-16 pt-12">
      <div className="max-w-4xl mx-auto px-6">
        
       
        <h1 className="text-3xl font-black text-[#0B1F17] mb-8 tracking-tight text-left">
          Friendship Analytics
        </h1>

        
        <div className="bg-white border border-gray-100 p-8 rounded-2xl shadow-sm text-left relative">
          <h3 className="text-xs font-bold text-[#2D5A43] uppercase tracking-wider mb-2">
            By Interaction Type
          </h3>

          
          <div className="w-full h-72 flex justify-center items-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1A3A2B', 
                    borderRadius: '8px', 
                    color: '#fff', 
                    fontSize: '12px',
                    fontWeight: 'bold',
                    border: 'none',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                  }}
                  itemStyle={{ color: '#fff' }}
                />
                
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={75} 
                  outerRadius={100}
                  paddingAngle={5} 
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={COLORS[index % COLORS.length]} 
                      className="transition-all duration-300 hover:opacity-80 outline-none cursor-pointer"
                    />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          
          <div className="flex justify-center items-center gap-6 text-xs font-semibold text-gray-500 mt-4">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#8A2BE2]"></span>
              <span>Text</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2D5A43]"></span>
              <span>Call</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#32A869]"></span>
              <span>Video</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Stats;