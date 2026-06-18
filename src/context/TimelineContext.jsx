import React, { createContext, useState, useEffect } from 'react';

export const TimelineContext = createContext();

export const TimelineProvider = ({ children }) => {
  
  const [friendsData, setFriendsData] = useState([
    { "id": 1, "name": "David Kim", "picture": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150", "email": "david.kim@example.com", "days_since_contact": 62, "status": "almost due", "tags": ["WORK"], "bio": "Former colleague and a great tech mentor. Loves chess.", "goal": 30, "next_due_date": "2026-07-15" },
    { "id": 2, "name": "Emma Wilson", "picture": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150", "email": "emma.w@example.com", "days_since_contact": 62, "status": "overdue", "tags": ["FAMILY"], "bio": "Cousin who loves photography and outdoor camping adventures.", "goal": 30, "next_due_date": "2026-02-27" },
    { "id": 3, "name": "Lisa Nakamura", "picture": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150", "email": "lisa.n@example.com", "days_since_contact": 62, "status": "overdue", "tags": ["WORK"], "bio": "Project partner from university days. Expertise in UI design.", "goal": 45, "next_due_date": "2026-04-10" },
    { "id": 4, "name": "James Wright", "picture": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150", "email": "james.w@example.com", "days_since_contact": 15, "status": "on-track", "tags": ["HOBBY", "TRAVEL"], "bio": "Gym partner and travel enthusiast. Explored 5 countries together.", "goal": 20, "next_due_date": "2026-07-02" },
    { "id": 5, "name": "Sarah Chen", "picture": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150", "email": "sarah.c@example.com", "days_since_contact": 5, "status": "on-track", "tags": ["CLOSE FRIEND"], "bio": "Childhood best friend. Always there to discuss life and startup ideas.", "goal": 7, "next_due_date": "2026-06-24" },
    { "id": 6, "name": "Marcus Johnson", "picture": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150", "email": "marcus.j@example.com", "days_since_contact": 28, "status": "almost due", "tags": ["COLLEGE"], "bio": "Guitarist and music enthusiast. We jam together on weekends.", "goal": 30, "next_due_date": "2026-06-19" },
    { "id": 7, "name": "Olivia Martinez", "picture": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150", "email": "olivia.m@example.com", "days_since_contact": 40, "status": "overdue", "tags": ["NEIGHBOR"], "bio": "Kind neighbor who loves gardening and baking weekend cookies.", "goal": 14, "next_due_date": "2026-05-12" },
    { "id": 8, "name": "Aisha Patel", "picture": "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150", "email": "aisha.p@example.com", "days_since_contact": 12, "status": "on-track", "tags": ["WORK"], "bio": "Marketing manager. Great resource for career advice and industry insights.", "goal": 15, "next_due_date": "2026-06-29" },
    { "id": 9, "name": "Ryan O'Brien", "picture": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150", "email": "ryan.b@example.com", "days_since_contact": 50, "status": "overdue", "tags": ["COLLEGE"], "bio": "Football fan and college roommate. Never misses a Sunday match.", "goal": 30, "next_due_date": "2026-04-25" },
    { "id": 10, "name": "Tom Baker", "picture": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150", "email": "tom.b@example.com", "days_since_contact": 2, "status": "on-track", "tags": ["HOBBY"], "bio": "Co-founder of our local book club. Reads 3 books a month.", "goal": 10, "next_due_date": "2026-06-25" }
  ]);

  const [interactions, setInteractions] = useState(() => {
    const saved = localStorage.getItem('keeper_interactions');
    return saved ? JSON.parse(saved) : [];
  });

  const [loading, setLoading] = useState(false); 
  useEffect(() => {
    localStorage.setItem('keeper_interactions', JSON.stringify(interactions));
  }, [interactions]);

  const addInteraction = (friendName, type) => {
    const newEntry = {
      id: Date.now(),
      friendName,
      type,
      date: new Date().toISOString().split('T')[0]
    };
    setInteractions((prev) => [newEntry, ...prev]);
  };

  return (
    <TimelineContext.Provider value={{ friendsData, interactions, loading, addInteraction }}>
      {children}
    </TimelineContext.Provider>
  );
};