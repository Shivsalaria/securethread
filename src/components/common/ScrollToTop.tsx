import React from 'react';
import { Button } from "@/components/ui/button";

interface ScrollToTopProps {
  targetId: string;
}

const ScrollToTop: React.FC<ScrollToTopProps> = ({ targetId }) => {
  return (
    <div className="absolute bottom-20 right-6">
      <Button 
        onClick={() => {
          const contentSection = document.getElementById(targetId);
          if (contentSection) {
            contentSection.scrollIntoView({ behavior: 'smooth' });
          }
        }}
        className="bg-blue-500 hover:bg-blue-600 text-white rounded-full p-2 shadow-lg z-10"
      >
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          className="h-6 w-6 animate-bounce" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M19 14l-7 7m0 0l-7-7m7 7V3" 
          />
        </svg>
      </Button>
    </div>
  );
};

export default ScrollToTop; 