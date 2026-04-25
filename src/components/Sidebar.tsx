import React from 'react';
import { 
  Plus, 
  Folder, 
  CheckCircle, 
  Gavel, 
  MessageSquare, 
  AlertCircle, 
  Settings, 
  Archive,
  Briefcase
} from 'lucide-react';

interface SidebarProps {
  onNewNote: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onNewNote }) => {
  const menuItems = [
    { icon: <Folder size={18} />, label: 'All Meetings', active: true },
    { icon: <CheckCircle size={18} />, label: 'Action Items' },
    { icon: <Gavel size={18} />, label: 'Decisions' },
    { icon: <MessageSquare size={18} />, label: 'Discussion' },
    { icon: <AlertCircle size={18} />, label: 'Problems' },
  ];

  return (
    <aside id="sidebar" className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-app-border flex flex-col pt-6 p-4 gap-2 z-40">
      <div className="flex items-center gap-2 mb-8 px-2">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
          <div className="w-4 h-0.5 bg-white"></div>
        </div>
        <span className="font-bold text-lg tracking-tight text-app-text-main">ScribeAI</span>
      </div>

      <button 
        onClick={onNewNote}
        className="w-full bg-gray-900 text-white py-2.5 rounded-md font-medium mb-6 flex items-center justify-center gap-2 active:scale-[0.97] transition-transform hover:bg-gray-800 shadow-sm"
      >
        <Plus size={18} />
        New Note
      </button>

      <nav className="flex-1 space-y-1">
        <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2 px-3">Navigation</div>
        {menuItems.map((item, idx) => (
          <a 
            key={idx}
            href="#" 
            className={`flex items-center gap-3 px-3 py-2 rounded-md transition-all duration-200 ${
              item.active 
                ? 'bg-blue-50 text-blue-700 font-semibold' 
                : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            {item.icon}
            <span className="text-sm">{item.label}</span>
          </a>
        ))}
      </nav>

      <div className="mt-auto p-4 border-t border-gray-100 -mx-4 -mb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-xs font-bold">JD</div>
          <div>
            <p className="text-sm font-semibold">User Account</p>
            <p className="text-[11px] text-gray-400">Pro Plan</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
