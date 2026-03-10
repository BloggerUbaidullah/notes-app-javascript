import React from 'react';
import { Search, Plus } from 'lucide-react';
import { cn } from '../utils';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onAddNote: () => void;
}

export function Header({ searchQuery, setSearchQuery, onAddNote }: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-gray-200 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-lg leading-none">N</span>
        </div>
        <h1 className="text-xl font-semibold text-gray-900 tracking-tight">Notes</h1>
      </div>

      <div className="flex-1 max-w-md w-full relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-4 w-4 text-gray-400" />
        </div>
        <input
          type="text"
          placeholder="Search notes by title..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-black focus:border-black transition-colors sm:text-sm"
        />
      </div>

      <button
        onClick={onAddNote}
        className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-xl hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black w-full sm:w-auto justify-center"
      >
        <Plus className="h-4 w-4" />
        <span className="font-medium text-sm">Add Note</span>
      </button>
    </header>
  );
}
