import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Edit2, Trash2, GripVertical } from 'lucide-react';
import { Note } from '../types';
import { cn, NOTE_COLORS, NOTE_COLORS_HOVER } from '../utils';

interface NoteCardProps {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
}

export function NoteCard({ note, onEdit, onDelete }: NoteCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: note.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 10 : 1,
  };

  const colorClass = NOTE_COLORS[note.color] || NOTE_COLORS.yellow;
  const hoverClass = NOTE_COLORS_HOVER[note.color] || NOTE_COLORS_HOVER.yellow;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'group relative flex flex-col p-5 rounded-2xl border shadow-sm transition-all duration-200 ease-out h-[280px]',
        colorClass,
        hoverClass,
        isDragging && 'opacity-50 scale-105 shadow-xl rotate-2 z-50',
        !isDragging && 'hover:-translate-y-1 hover:shadow-md'
      )}
    >
      <div className="flex items-start justify-between mb-3 gap-2">
        <h3 className="font-semibold text-lg leading-tight line-clamp-2 break-words text-gray-900 flex-1">
          {note.title || 'Untitled Note'}
        </h3>
        <div
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing p-1 -mr-2 text-gray-400 hover:text-gray-700 transition-colors opacity-0 group-hover:opacity-100 touch-none"
        >
          <GripVertical className="h-5 w-5" />
        </div>
      </div>

      <p className="text-sm text-gray-700 whitespace-pre-wrap break-words flex-1 overflow-hidden line-clamp-[6] mb-4">
        {note.content}
      </p>

      <div className="flex items-center justify-between mt-auto pt-4 border-t border-black/5">
        <span className="text-xs text-gray-500 font-medium tracking-wide uppercase">
          {new Date(note.updatedAt).toLocaleDateString(undefined, {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          })}
        </span>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit(note);
            }}
            className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-white/50 rounded-lg transition-colors"
            title="Edit Note"
          >
            <Edit2 className="h-4 w-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(note.id);
            }}
            className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-white/50 rounded-lg transition-colors"
            title="Delete Note"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
