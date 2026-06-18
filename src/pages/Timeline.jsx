import React, { useContext, useState } from 'react';
import { TimelineContext } from '../context/TimelineContext';

const Timeline = () => {
  
  const { interactions = [] } = useContext(TimelineContext);
  
 
  const [filterType, setFilterType] = useState('Filter timeline');

  
  const filteredInteractions = interactions.filter((item) => {
    if (filterType === 'Filter timeline') return true;
    
    
    if (filterType === 'Audio') {
      return item.type?.toLowerCase() === 'audio' || item.type?.toLowerCase() === 'video';
    }
    
    return item.type?.toLowerCase() === filterType.toLowerCase();
  });

  
  const getInteractionIcon = (type) => {
    const t = type?.toLowerCase();
    if (t === 'call') return '📞';
    if (t === 'text' || t === 'message') return '💬';
    if (t === 'video' || t === 'audio') return '📹'; 
    return '📝';
  };

  
  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    try {
      const options = { month: 'long', day: 'numeric', year: 'numeric' };
      return new Date(dateStr).toLocaleDateString('en-US', options);
    } catch (e) {
      return dateStr;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 bg-[#F8FAFC] min-h-screen">
      
      <h1 className="text-4xl font-black text-[#08060d] mb-6 tracking-tight">
        Timeline
      </h1>

      
      <div className="mb-8 max-w-xs">
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="w-full bg-white border border-gray-200 text-gray-600 rounded-lg px-4 py-2.5 text-sm font-medium focus:outline-none focus:border-[#1B4332] shadow-sm appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23666%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22/%3E%3C/svg%3E')] bg-[length:10px_10px] bg-[right_14px_center] bg-no-repeat cursor-pointer"
        >
          <option value="Filter timeline">Filter timeline</option>
          <option value="Call">Call</option>
          <option value="Text">Text</option>
          <option value="Audio">Audio</option>
        </select>
      </div>

      
      <div className="space-y-3.5">
        {filteredInteractions.length > 0 ? (
          filteredInteractions.map((item, index) => (
            <div
              key={item.id || index}
              className="bg-white border border-gray-200 hover:border-[#1B4332] rounded-xl p-4 flex items-center gap-4 shadow-sm transition-all duration-200"
            >
             
              <div className="w-12 h-12 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-xl shadow-inner">
                {getInteractionIcon(item.type)}
              </div>

           
              <div className="flex-1 text-left">
                <h4 className="text-sm font-medium text-gray-500 m-0">
                  
                  <span className="font-bold text-gray-900 capitalize">
                    {item.type?.toLowerCase() === 'video' ? 'Audio' : item.type}
                  </span> with {item.friendName}
                </h4>
                <p className="text-xs font-semibold text-gray-400 mt-1 m-0">
                  {formatDate(item.date)}
                </p>
              </div>
            </div>
          ))
        ) : (
          
          <div className="text-center py-12 bg-white border border-dashed border-gray-200 rounded-xl">
            <p className="text-sm text-gray-400 font-medium">
              No interactions found for "{filterType}".
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Timeline;