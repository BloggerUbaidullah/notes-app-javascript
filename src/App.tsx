import React, { useState, useEffect } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  rectSortingStrategy,
} from '@dnd-kit/sortable';
import { Header } from './components/Header';
import { NoteCard } from './components/NoteCard';
import { NoteModal } from './components/NoteModal';
import { Note } from './types';
import { generateId } from './utils';

const STORAGE_KEY = 'sticky-notes-data';

export default function App() {
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse notes from local storage');
      }
    }
    return [
      {
        id: generateId(),
        title: 'Welcome to Sticky Notes!',
        content: 'This is a modern, minimal sticky notes app.\n\n- Drag and drop to reorder\n- Search notes by title\n- Add, edit, and delete notes\n- Everything is saved locally',
        color: 'yellow',
        createdAt: Date.now(),
        updatedAt: Date.now(),
      },
      {
        id: generateId(),
        title: 'Ideas for the weekend',
        content: '1. Go hiking in the mountains\n2. Try that new cafe downtown\n3. Read a book\n4. Meal prep for the week',
        color: 'blue',
        createdAt: Date.now() - 100000,
        updatedAt: Date.now() - 100000,
      },
      {
        id: generateId(),
        title: 'Grocery List',
        content: '- Almond milk\n- Eggs\n- Spinach\n- Avocados\n- Whole wheat bread\n- Coffee beans',
        color: 'green',
        createdAt: Date.now() - 200000,
        updatedAt: Date.now() - 200000,
      }
    ];
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setNotes((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const handleSaveNote = (noteData: Partial<Note>) => {
    if (editingNote) {
      setNotes((prev) =>
        prev.map((n) =>
          n.id === editingNote.id
            ? { ...n, ...noteData, updatedAt: Date.now() }
            : n
        )
      );
    } else {
      const newNote: Note = {
        id: generateId(),
        title: noteData.title || '',
        content: noteData.content || '',
        color: noteData.color || 'yellow',
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      setNotes((prev) => [newNote, ...prev]);
    }
  };

  const handleDeleteNote = (id: string) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      setNotes((prev) => prev.filter((n) => n.id !== id));
    }
  };

  const openAddModal = () => {
    setEditingNote(null);
    setIsModalOpen(true);
  };

  const openEditModal = (note: Note) => {
    setEditingNote(note);
    setIsModalOpen(true);
  };

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    note.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-black selection:text-white">
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onAddNote={openAddModal}
      />

      <main className="max-w-7xl mx-auto px-6 py-8">
        {filteredNotes.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
              <span className="text-4xl">📝</span>
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">No notes found</h2>
            <p className="text-gray-500 max-w-sm">
              {searchQuery
                ? `We couldn't find any notes matching "${searchQuery}".`
                : "You don't have any notes yet. Create your first note to get started!"}
            </p>
            {!searchQuery && (
              <button
                onClick={openAddModal}
                className="mt-8 px-6 py-3 bg-black text-white rounded-xl font-medium hover:bg-gray-800 transition-colors"
              >
                Create Note
              </button>
            )}
          </div>
        ) : (
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              <SortableContext items={filteredNotes.map((n) => n.id)} strategy={rectSortingStrategy}>
                {filteredNotes.map((note) => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    onEdit={openEditModal}
                    onDelete={handleDeleteNote}
                  />
                ))}
              </SortableContext>
            </div>
          </DndContext>
        )}
      </main>

      <footer className="py-6 text-center text-sm text-gray-400 font-medium">
        &copy; 2026 Designed &amp; Developed by Ubaidullah
      </footer>

      <NoteModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveNote}
        note={editingNote}
      />
    </div>
  );
}
