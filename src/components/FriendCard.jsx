import React from 'react';
import { useNavigate } from 'react-router-dom';

const FriendCard = ({ friend }) => {
  const navigate = useNavigate();
  const { id, name, picture, days_since_contact, status, tags } = friend;

 
  const statusStyles = {
    'on-track': 'bg-green-100 text-green-700',
    'almost due': 'bg-amber-100 text-amber-700',
    'overdue': 'bg-red-100 text-red-700',
  };

  return (
    <div 
      onClick={() => navigate(`/friend/${id}`)}
      className="bg-white rounded-xl p-6 border border-[#e5e4e7] hover:border-brand-dark shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer text-center flex flex-col items-center justify-between"
    >
      
      <img 
        src={picture} 
        alt={name} 
        className="w-20 h-20 rounded-full object-cover border-2 border-gray-100 mb-3"
      />

      
      <div>
        <h3 className="font-bold text-lg text-[#08060d]">{name}</h3>
        <p className="text-xs text-gray-400 mb-3">{days_since_contact}d ago</p>
      </div>

      
      <div className="flex flex-wrap gap-1 justify-center mb-4">
        {tags.map((tag, index) => (
          <span 
            key={index} 
            className="text-[10px] font-bold tracking-wider px-2 py-0.5 rounded bg-gray-100 text-gray-500 uppercase"
          >
            {tag}
          </span>
        ))}
      </div>

      
      <span className={`text-xs font-semibold px-3 py-1 rounded-full capitalize ${statusStyles[status] || 'bg-gray-100 text-gray-600'}`}>
        {status}
      </span>
    </div>
  );
};

export default FriendCard;