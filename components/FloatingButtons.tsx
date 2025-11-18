
import React from 'react';
import { WhatsAppIcon, ChatIcon } from './icons/FloatingIcons';

const FloatingButtons: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center space-y-4">
        <a 
            href="https://wa.me/923001234567" // Replace with your WhatsApp number
            target="_blank" 
            rel="noopener noreferrer" 
            className="bg-green-500 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 hover:scale-110 transition-all duration-300"
            aria-label="Contact on WhatsApp"
        >
            <WhatsAppIcon className="w-8 h-8"/>
        </a>
        <button 
            className="bg-brand-blue text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:bg-brand-blue/80 hover:scale-110 transition-all duration-300"
            aria-label="Open support chat"
            onClick={() => alert('Live chat support coming soon!')}
        >
            <ChatIcon className="w-7 h-7"/>
        </button>
    </div>
  );
};

export default FloatingButtons;
