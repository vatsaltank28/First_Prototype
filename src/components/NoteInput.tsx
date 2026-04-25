import React, { useState, useEffect, useRef } from 'react';
import { X, Sparkles, Send, Loader2, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { categorizeNote } from '../services/geminiService';
import { Note } from '../types';

interface NoteInputProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (note: Note) => void;
}

export const NoteInput: React.FC<NoteInputProps> = ({ isOpen, onClose, onSave }) => {
  const [content, setContent] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => textAreaRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const handleSave = async () => {
    if (!content.trim() || isProcessing) return;

    setIsProcessing(true);
    try {
      const classification = await categorizeNote(content);
      
      const newNote: Note = {
        id: crypto.randomUUID(),
        content,
        category: classification.category,
        title: classification.title,
        priority: classification.priority,
        assignee: classification.assignee,
        dueDate: classification.dueDate,
        reportedBy: classification.reportedBy,
        type: classification.type,
        createdAt: Date.now(),
        author: 'Current User',
        authorAvatar: 'https://lh3.googleusercontent.com/a/ACg8ocL_U0Y9M_9H_3U8Y_4Y_5Y_6Y_7Y=s96-c',
        votes: 0,
        replies: 0
      };

      onSave(newNote);
      setContent('');
      onClose();
    } catch (error) {
      console.error('Failed to save note:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      handleSave();
    }
    if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
              <div className="flex items-center gap-2">
                <Sparkles className="text-blue-600" size={18} />
                <h3 className="font-bold text-gray-900">New smart note</h3>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg text-gray-400 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6">
              <textarea
                ref={textAreaRef}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="What occurred in the meeting? (e.g. 'We decided to use AWS', 'Sarah will fix the UI bug by Friday')"
                className="w-full h-40 bg-transparent text-gray-900 placeholder:text-gray-400 resize-none outline-none text-lg leading-relaxed font-sans"
              />
            </div>

            <div className="p-4 bg-gray-50 flex items-center justify-between border-t border-gray-100">
              <div className="flex items-center gap-2 text-gray-400">
                <Info size={14} />
                <span className="text-[10px] uppercase font-bold tracking-wider">AI will categorize your note</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-gray-400 text-xs hidden sm:block">Press Ctrl + Enter to save</span>
                <button 
                  onClick={handleSave}
                  disabled={!content.trim() || isProcessing}
                  className="bg-gray-900 text-white px-6 py-2 rounded-md font-bold flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-800 transition-all shadow-lg active:scale-95"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Capturing...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Post Note
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
