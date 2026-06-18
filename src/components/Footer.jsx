import React from 'react';

import instagramLogo from '../../assets/instagram.png';
import facebookLogo from '../../assets/facebook.png';
import twitterLogo from '../../assets/twitter.png';

const Footer = () => {
  return (
    <footer className="w-full bg-[#1B4332] text-white py-12 px-6 mt-auto">
      <div className="max-w-6xl mx-auto text-center flex flex-col items-center gap-6">
        
        <h2 className="text-4xl font-bold tracking-wider text-white m-0">KeenKeeper</h2>
        
        
        <p className="text-gray-300 text-sm leading-relaxed m-0 md:block hidden whitespace-nowrap">
          Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.
        </p>
        <p className="text-gray-300 text-sm leading-relaxed m-0 md:hidden block">
          Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.
        </p>
        
        
        <div className="flex flex-col items-center gap-3">
          <span className="text-xs font-semibold tracking-widest text-[#74C69D] uppercase">Social Links</span>
          <div className="flex items-center gap-4">
            
            <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:bg-gray-200 transition-colors shadow-sm overflow-hidden p-2">
              <img src={instagramLogo} alt="Instagram" className="w-full h-full object-contain" />
            </a>
           
            <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:bg-gray-200 transition-colors shadow-sm overflow-hidden p-2">
              <img src={facebookLogo} alt="Facebook" className="w-full h-full object-contain" />
            </a>
            
            <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:bg-gray-200 transition-colors shadow-sm overflow-hidden p-2">
              <img src={twitterLogo} alt="Twitter" className="w-full h-full object-contain" />
            </a>
          </div>
        </div>
        
        
        <div className="w-full border-t border-[#2D6A4F] my-4"></div>
        
        
        <div className="w-full flex flex-col md:flex-row items-center justify-between text-xs text-gray-400 gap-4">
          <div>© 2026 KeenKeeper. All rights reserved.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;