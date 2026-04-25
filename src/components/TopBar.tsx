import React from 'react';
import { Search, Share2, MoreVertical } from 'lucide-react';

interface TopBarProps {
  onSearch: (query: string) => void;
}

export const TopBar: React.FC<TopBarProps> = ({ onSearch }) => {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-app-border flex justify-between items-center px-8 z-50">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4 text-sm text-gray-400 ml-64">
          <span>Work</span>
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <span className="text-app-text-main font-medium">Q3 Roadmap Review</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
          <input 
            type="text" 
            placeholder="Search (Ctrl+K)" 
            onChange={(e) => onSearch(e.target.value)}
            className="pl-10 pr-4 py-1.5 bg-gray-50 border border-transparent rounded-md text-sm focus:bg-white focus:ring-1 focus:ring-blue-600 focus:border-blue-600 outline-none w-48 transition-all"
          />
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs text-gray-400 italic hidden lg:block">Last synced 2m ago</span>
          <button className="px-4 py-1.5 bg-gray-900 text-white rounded text-sm hover:bg-gray-800 transition-colors">Share</button>
        </div>
      </div>
    </header>
  );
};
