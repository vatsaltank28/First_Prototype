/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { NoteCard } from './components/NoteCard';
import { NoteInput } from './components/NoteInput';
import { Note } from './types';
import { ChevronRight, Calendar, Users, CheckCircle, Gavel, AlertCircle, MessageSquare, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const INITIAL_NOTES: Note[] = [
  {
    id: '1',
    category: 'action',
    title: 'Finalize UI kit for mobile',
    content: 'Complete the migration of all legacy components to the new 4px grid system.',
    priority: 'high',
    assignee: 'Sarah Jenkins',
    assigneeAvatar: 'https://i.pravatar.cc/150?u=sarah',
    dueDate: 'Oct 28',
    createdAt: Date.now() - 3600000 * 24
  },
  {
    id: '2',
    category: 'action',
    title: 'Refine API documentation',
    content: 'Update the developer portal with the new authentication endpoints.',
    priority: 'medium',
    assignee: 'Marcus Chen',
    assigneeAvatar: 'https://i.pravatar.cc/150?u=marcus',
    dueDate: 'Oct 31',
    createdAt: Date.now() - 3600000 * 24
  },
  {
    id: '3',
    category: 'decision',
    title: 'Cloud Vendor: AWS',
    content: 'Unanimous agreement to proceed with AWS for infrastructure scaling.',
    createdAt: Date.now() - 3600000 * 48
  },
  {
    id: '4',
    category: 'decision',
    title: 'Release Schedule',
    content: 'Bi-weekly sprints with feature flags for all new experimental modules.',
    createdAt: Date.now() - 3600000 * 48
  },
  {
    id: '5',
    category: 'problem',
    type: 'Tech Blocker',
    title: 'DB Latency in Production',
    content: 'PostgreSQL queries are exceeding 200ms during peak load, affecting dashboard refresh rates.',
    reportedBy: 'Elena Glass',
    reporterAvatar: 'https://i.pravatar.cc/150?u=elena',
    createdAt: Date.now() - 3600000 * 2
  },
  {
    id: '6',
    category: 'discussion',
    author: 'Aria Stark',
    authorAvatar: 'https://i.pravatar.cc/150?u=aria',
    title: 'Should we reconsider the sidebar navigation on tablets?',
    content: 'User feedback from the latest beta suggests the sidebar takes up too much real estate on 10-inch screens. We discussed moving to a bottom nav or collapsible rail.',
    votes: 14,
    replies: 8,
    createdAt: Date.now() - 3600000 * 2
  }
];

export default function App() {
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem('debrief_notes');
    return saved ? JSON.parse(saved) : INITIAL_NOTES;
  });
  const [isInputOpen, setIsInputOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    localStorage.setItem('debrief_notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Shortcut for new note: Alt + N or Meta + K
      if ((e.altKey && e.key === 'n') || (e.metaKey && e.key === 'k')) {
        e.preventDefault();
        setIsInputOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const addNote = (newNote: Note) => {
    setNotes([newNote, ...notes]);
  };

  const filteredNotes = notes.filter(n => 
    n.content.toLowerCase().includes(searchQuery.toLowerCase()) || 
    n.title?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const actions = filteredNotes.filter(n => n.category === 'action');
  const decisions = filteredNotes.filter(n => n.category === 'decision');
  const problems = filteredNotes.filter(n => n.category === 'problem');
  const discussions = filteredNotes.filter(n => n.category === 'discussion');

  return (
    <div className="min-h-screen bg-app-bg text-app-text-main">
      <TopBar onSearch={setSearchQuery} />
      <Sidebar onNewNote={() => setIsInputOpen(true)} />
      
      <main className="ml-64 pt-24 px-10 pb-20 max-w-7xl mx-auto flex gap-12">
        <div className="flex-1">
          <header className="mb-12">
            <div className="flex items-center gap-4 text-xs font-semibold text-gray-400 mb-4 uppercase tracking-[0.2em]">
              <span>Work</span>
              <ChevronRight size={14} />
              <span className="text-gray-900">Roadmap Review</span>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-8">Debrief</h1>
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Calendar size={14} />
                April 25, 2026
              </div>
              <div className="flex items-center gap-2">
                <Users size={14} />
                
              </div>
            </div>
          </header>

          <div className="grid grid-cols-1 gap-12">
            {/* Live Categorization Grid */}
            <div className="space-y-6">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-6">Live Categorization</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <AnimatePresence mode="popLayout">
                  {filteredNotes.map(note => (
                    <motion.div 
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      key={note.id}
                    >
                      <NoteCard note={note} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Right Insight Sidebar */}
        <aside className="w-80 hidden xl:flex flex-col border-l border-gray-200 pl-12 sticky top-24 self-start h-[calc(100vh-8rem)]">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-6">Summary</h3>
          <div className="space-y-4 mb-12">
            <div className="flex justify-between items-center bg-white p-3 rounded-md border border-gray-100">
              <span className="text-xs text-gray-500 font-medium">Actions</span>
              <span className="bg-blue-50 text-blue-600 font-bold text-[10px] px-2 py-0.5 rounded">{actions.length}</span>
            </div>
            <div className="flex justify-between items-center bg-white p-3 rounded-md border border-gray-100">
              <span className="text-xs text-gray-500 font-medium">Decisions</span>
              <span className="bg-green-50 text-green-600 font-bold text-[10px] px-2 py-0.5 rounded">{decisions.length}</span>
            </div>
            <div className="flex justify-between items-center bg-white p-3 rounded-md border border-gray-100">
              <span className="text-xs text-gray-500 font-medium">Problems</span>
              <span className="bg-red-50 text-red-600 font-bold text-[10px] px-2 py-0.5 rounded">{problems.length}</span>
            </div>
            <div className="flex justify-between items-center bg-white p-3 rounded-md border border-gray-100">
              <span className="text-xs text-gray-500 font-medium">Discussions</span>
              <span className="bg-blue-50 text-blue-600 font-bold text-[10px] px-2 py-0.5 rounded">{actions.length}</span>
            </div>
          </div>

          <div className="mt-auto">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-4">Shortcuts</h3>
            <div className="grid grid-cols-1 gap-2">
              <div className="bg-gray-100 p-2 rounded flex justify-between">
                <span className="text-[10px] text-gray-500 uppercase font-semibold">New Note</span>
                <span className="text-[10px] font-mono text-gray-400">Ctrl+N</span>
              </div>
              <div className="bg-gray-100 p-2 rounded flex justify-between">
                <span className="text-[10px] text-gray-500 uppercase font-semibold">Search</span>
                <span className="text-[10px] font-mono text-gray-400">Ctrl+K</span>
              </div>
            </div>
          </div>
        </aside>
      </main>

      {/* Simplified FAB */}
      <button 
        onClick={() => setIsInputOpen(true)}
        className="fixed bottom-10 right-10 w-14 h-14 bg-blue-600 text-white rounded-full shadow-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-50 group"
      >
        <Plus size={24} />
      </button>

      <NoteInput 
        isOpen={isInputOpen} 
        onClose={() => setIsInputOpen(false)} 
        onSave={addNote} 
      />
    </div>
  );
}

