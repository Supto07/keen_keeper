import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { TimelineProvider } from './context/TimelineContext';


import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import FriendDetails from './pages/FriendDetails';
import Timeline from './pages/Timeline';
import Stats from './pages/Stats';
import NotFound from './pages/NotFound';

function App() {
  return (
    <TimelineProvider>
      <Router>
        
        <Toaster />
        
        
        <div className="flex flex-col min-h-screen bg-[#F8F9FA]">
          
          <Navbar />
          
          
          <main className="flex-grow w-full px-4 md:px-8 py-6">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/friend/:id" element={<FriendDetails />} />
              <Route path="/timeline" element={<Timeline />} />
              <Route path="/stats" element={<Stats />} />
             
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          
          
          <Footer />
        </div>
      </Router>
    </TimelineProvider>
  );
}

export default App;