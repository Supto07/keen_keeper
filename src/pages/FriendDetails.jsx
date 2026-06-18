import React, { useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { TimelineContext } from '../context/TimelineContext';
import { Phone, MessageSquare, Video, Bell, Archive, Trash2 } from 'lucide-react';


const FriendDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { friendsData, loading, addInteraction } = useContext(TimelineContext);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20 w-full">
        <div className="w-10 h-10 border-4 border-gray-200 border-t-[#1B4332] rounded-full animate-spin"></div>
      </div>
    );
  }

  const friend = friendsData?.find((f) => f.id === parseInt(id));

  if (!friend) {
    return (
      <div className="text-center py-20 bg-white border border-gray-100 rounded-xl max-w-xl mx-auto shadow-sm">
        <h2 className="text-xl font-bold text-red-500">Friend not found!</h2>
        <button onClick={() => navigate('/')} className="mt-4 px-4 py-2 bg-[#1B4332] text-white rounded-md text-sm font-medium">
          Back to Home
        </button>
      </div>
    );
  }

  const { name, picture, status, tags = [], bio, email, days_since_contact, goal, next_due_date } = friend;

  const currentStatus = status?.toLowerCase() || '';
  let statusColors = 'bg-red-500 text-white'; 
  if (currentStatus === 'on-track') {
    statusColors = 'bg-green-500 text-white';
  } else if (currentStatus === 'almost due' || currentStatus === 'almost-due') {
    statusColors = 'bg-orange-500 text-white';
  }

  const formatDueDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    try {
      return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch (e) {
      return dateStr;
    }
  };

  
  const handleLogInteraction = (type) => {
    
    addInteraction(name, type);
    
    
    if (typeof toast !== 'undefined') {
      toast.success(`${type} logged with ${name}!`);
    } else {
      
      const toastElement = document.createElement('div');
      toastElement.className = "fixed bottom-5 right-5 bg-[#1B4332] text-white px-6 py-3.5 rounded-xl shadow-2xl text-xs font-bold z-50 transition-all duration-300";
      toastElement.innerText = `✔️ ${type} logged with ${name}!`;
      document.body.appendChild(toastElement);
      
      setTimeout(() => {
        toastElement.style.opacity = '0';
        setTimeout(() => toastElement.remove(), 300);
      }, 2500);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 bg-[#F8FAFC] min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start text-center md:text-left">
        
       
        <div className="space-y-4">
          <div className="bg-white border border-[#e5e4e7] p-6 rounded-xl flex flex-col items-center justify-center shadow-sm">
            <img src={picture} alt={name} className="w-24 h-24 rounded-full object-cover border-2 border-gray-100 mb-4" />
            <h2 className="text-xl font-bold text-[#08060d] mb-2">{name}</h2>
            <span className={`text-[10px] font-extrabold tracking-wider px-3 py-0.5 rounded-full uppercase ${statusColors} mb-1.5`}>
              {status || 'Overdue'}
            </span>
            <div className="flex flex-wrap gap-1 justify-center mb-4">
              {tags.map((tag, i) => (
                <span key={i} className="text-[9px] font-bold tracking-widest px-2 py-0.5 rounded bg-[#E8F5E9] text-[#2D6A4F] uppercase">
                  {tag}
                </span>
              ))}
            </div>
            <p className="text-sm italic text-gray-500 max-w-[220px] text-center mb-4">
              {bio ? `"${bio}"` : '"No notes added"'}
            </p>
            <p className="text-xs text-gray-400 font-medium">
              Preferred: <span className="text-gray-500">{email ? 'email' : 'None'}</span>
            </p>
          </div>

          <div className="bg-white border border-[#e5e4e7] rounded-xl overflow-hidden divide-y divide-gray-100 shadow-sm">
            <button className="w-full flex items-center justify-center gap-2 py-3.5 text-xs font-bold text-gray-700 hover:bg-gray-50 bg-white"><Bell size={14} /> Snooze 2 Weeks</button>
            <button className="w-full flex items-center justify-center gap-2 py-3.5 text-xs font-bold text-gray-700 hover:bg-gray-50 bg-white"><Archive size={14} /> Archive</button>
            <button className="w-full flex items-center justify-center gap-2 py-3.5 text-xs font-bold text-red-500 hover:bg-red-50 bg-white"><Trash2 size={14} /> Delete</button>
          </div>
        </div>

        
        <div className="md:col-span-2 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white border border-[#e5e4e7] p-5 rounded-xl text-center shadow-sm flex flex-col justify-center items-center">
              <span className="text-3xl font-bold text-[#1B4332]">{days_since_contact ?? 0}</span>
              <span className="text-xs font-semibold text-gray-400 mt-2">Days Since Contact</span>
            </div>
            <div className="bg-white border border-[#e5e4e7] p-5 rounded-xl text-center shadow-sm flex flex-col justify-center items-center">
              <span className="text-3xl font-bold text-[#1B4332]">{goal ?? 0}</span>
              <span className="text-xs font-semibold text-gray-400 mt-2">Goal (Days)</span>
            </div>
            <div className="bg-white border border-[#e5e4e7] p-5 rounded-xl text-center shadow-sm flex flex-col justify-center items-center">
              <span className="text-2xl font-black text-[#1B4332]">{formatDueDate(next_due_date)}</span>
              <span className="text-xs font-semibold text-gray-400 mt-3">Next Due</span>
            </div>
          </div>

          <div className="bg-white border border-[#e5e4e7] p-6 rounded-xl shadow-sm flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-[#2D6A4F] mb-3">Relationship Goal</h4>
              <p className="text-sm text-gray-500 font-medium m-0">Connect every <span className="font-bold text-[#08060d]">{goal ?? 30} days</span></p>
            </div>
            <button className="px-3 py-1 border border-gray-200 rounded-md text-xs font-bold text-gray-600 bg-white">Edit</button>
          </div>

          
          <div className="bg-white border border-[#e5e4e7] p-6 rounded-xl shadow-sm text-left space-y-4">
            <h4 className="text-sm font-bold text-[#2D6A4F] m-0">Quick Check-In</h4>
            <div className="grid grid-cols-3 gap-4">
              <button onClick={() => handleLogInteraction('Call')} className="flex flex-col items-center justify-center py-6 rounded-xl border border-gray-100 bg-[#F8FAFC] hover:border-[#1B4332] transition-all text-gray-700">
                <Phone size={18} /> <span className="text-xs font-bold mt-1">Call</span>
              </button>
              <button onClick={() => handleLogInteraction('Text')} className="flex flex-col items-center justify-center py-6 rounded-xl border border-gray-100 bg-[#F8FAFC] hover:border-[#1B4332] transition-all text-gray-700">
                <MessageSquare size={18} /> <span className="text-xs font-bold mt-1">Text</span>
              </button>
              <button onClick={() => handleLogInteraction('Video')} className="flex flex-col items-center justify-center py-6 rounded-xl border border-gray-100 bg-[#F8FAFC] hover:border-[#1B4332] transition-all text-gray-700">
                <Video size={18} /> <span className="text-xs font-bold mt-1">Video</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default FriendDetails;