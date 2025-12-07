import React from 'react';
import { ScrollArea } from "@/components/ui/scroll-area";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from 'lucide-react';
import { Note } from './types.ts';

interface NotesListProps {
    notes: Note[];
    orderedNotes: Note[];
    loading: boolean;
    expandedNote?: string;
    onExpandedChange: (value: string | undefined) => void;
    onEdit: (note: Note) => void;
    onDelete: (id: string) => void;
}

export const NotesList: React.FC<NotesListProps> = ({
    notes,
    orderedNotes,
    loading,
    expandedNote,
    onExpandedChange,
    onEdit,
    onDelete,
}) => (
    <ScrollArea className="h-[70vh] mt-4 pb-20">
        <div className="space-y-4">
            {loading ? (
                <div className="text-center text-slate-400">Loading notes...</div>
            ) : notes.length === 0 ? (
                <div className="text-center text-slate-500">No notes found</div>
            ) : (
                <Accordion
                    type="single"
                    collapsible
                    className="w-full"
                    value={expandedNote}
                    onValueChange={(value) => onExpandedChange(value || undefined)}
                >
                    {orderedNotes.map((note) => (
                        <AccordionItem
                            key={note._id}
                            value={note._id}
                            className="border border-white/10 rounded-lg mb-3 px-4 bg-[#040c1b] shadow-lg shadow-black/40 hover:shadow-emerald-500/20 transition-shadow duration-200 text-slate-100"
                        >
                            <AccordionTrigger className="hover:no-underline py-3">
                                <div className="flex justify-between items-center w-full pr-4">
                                    <div className="flex flex-col items-start">
                                        <h3 className="font-semibold text-left text-white">{note.title}</h3>
                                        <p className="text-xs text-slate-400">
                                            {new Date(note.createdAt).toLocaleString()}
                                        </p>
                                    </div>
                                    <div className="flex space-x-2">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                onEdit(note);
                                            }}
                                            className="h-8 w-8 text-slate-300 hover:bg-white/10"
                                        >
                                            <Pencil className="h-4 w-4" />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                onDelete(note._id);
                                            }}
                                            className="h-8 w-8 text-rose-300 hover:bg-rose-500/10"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="mx-auto">
                                <div className="space-y-2">
                                    <div className="overflow-y-auto overflow-x-auto w-full">
                                        <p className="text-sm bg-[#050f22] p-4 text-slate-200 whitespace-pre-wrap break-all rounded-lg border border-white/5">
                                            {note.description}
                                        </p>
                                    </div>
                                    {note.image && (
                                        <div className="flex justify-center">
                                            <img
                                                src={note.image}
                                                alt={`${note.title} attachment`}
                                                className="w-[300px] h-[300px] object-contain rounded border border-white/10 bg-[#050f22]"
                                            />
                                        </div>
                                    )}
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            )}
        </div>
    </ScrollArea>
);

