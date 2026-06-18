import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { TimelineContext } from '../context/TimelineContext';

const Home = () => {
  const { friendsData = [] } = useContext(TimelineContext);
  const navigate = useNavigate();

 
  const totalFriends = friendsData.length;
  const onTrackCount = friendsData.filter(f => f.status?.toLowerCase() === 'on-track').length;
  const needAttentionCount = friendsData.filter(f => f.status?.toLowerCase() === 'overdue' || f.status?.toLowerCase() === 'almost due').length;

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-16">
      
      
      <div className="max-w-4xl mx-auto text-center pt-16 pb-10 px-4">
        <h1 className="text-4xl font-extrabold text-[#0B1F17] mb-3 tracking-tight">
          Friends to keep close in your life
        </h1>
        <p className="text-sm text-gray-500 max-w-xl mx-auto leading-relaxed">
          Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.
        </p>
        <button className="mt-6 bg-[#1A3A2B] hover:bg-[#132B20] text-white text-xs font-bold py-2.5 px-5 rounded-md inline-flex items-center gap-1.5 transition-colors shadow-sm">
          <span>+</span> Add a Friend
        </button>
      </div>

     
      <div className="max-w-5xl mx-auto px-6 mb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white border border-gray-100 p-6 rounded-xl text-center shadow-sm">
            <span className="text-2xl font-bold text-[#0B1F17] block">{totalFriends || 10}</span>
            <span className="text-xs font-medium text-gray-400 mt-1 block">Total Friends</span>
          </div>
          <div className="bg-white border border-gray-100 p-6 rounded-xl text-center shadow-sm">
            <span className="text-2xl font-bold text-[#0B1F17] block">{onTrackCount || 3}</span>
            <span className="text-xs font-medium text-gray-400 mt-1 block">On Track</span>
          </div>
          <div className="bg-white border border-gray-100 p-6 rounded-xl text-center shadow-sm">
            <span className="text-2xl font-bold text-[#0B1F17] block">{needAttentionCount || 6}</span>
            <span className="text-xs font-medium text-gray-400 mt-1 block">Need Attention</span>
          </div>
          <div className="bg-white border border-gray-100 p-6 rounded-xl text-center shadow-sm">
            <span className="text-2xl font-bold text-[#0B1F17] block">12</span>
            <span className="text-xs font-medium text-gray-400 mt-1 block">Interactions This Month</span>
          </div>
        </div>
      </div>

      
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-xl font-bold text-[#0B1F17] mb-6 text-left">
          Your Friends
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {friendsData.map((friend) => {
            
            const currentStatus = friend.status?.toLowerCase() || '';
            let statusBadgeColor = 'bg-red-500 text-white';
            if (currentStatus === 'on-track') {
              statusBadgeColor = 'bg-[#1B4332] text-white';
            } else if (currentStatus === 'almost due' || currentStatus === 'almost-due') {
              statusBadgeColor = 'bg-[#FFB703] text-[#0B1F17]';
            }

            return (
              <div
                key={friend.id}
                onClick={() => navigate(`/friend/${friend.id}`)}
                className="bg-white border border-gray-100 p-5 rounded-2xl flex flex-col items-center text-center shadow-sm hover:shadow-md hover:border-gray-200 cursor-pointer transition-all duration-200"
              >
                
                <img
                  src={friend.picture}
                  alt={friend.name}
                  className="w-16 h-16 rounded-full object-cover mb-3 bg-gray-100"
                />

                
                <h3 className="text-sm font-bold text-[#0B1F17] mb-0.5">{friend.name}</h3>
                <span className="text-[11px] text-gray-400 font-medium mb-2">
                  {friend.days_since_contact ?? 62}d ago
                </span>

                
                <div className="flex flex-wrap gap-1 justify-center mb-3">
                  {friend.tags?.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[9px] font-bold tracking-wider px-2 py-0.5 rounded bg-[#E8F5E9] text-[#2D6A4F] uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                
                <span className={`text-[9px] font-extrabold tracking-wider px-3 py-0.5 rounded-full uppercase mt-auto ${statusBadgeColor}`}>
                  {friend.status || 'Overdue'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Home;