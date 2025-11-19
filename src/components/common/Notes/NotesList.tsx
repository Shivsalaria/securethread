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
    <ScrollArea className="h-[70vh] mt-4 pb-20 ">
        <div className="space-y-4">
            {loading ? (
                <div className="text-center text-gray-600">Loading notes...</div>
            ) : notes.length === 0 ? (
                <div className="text-center text-gray-500">No notes found</div>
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
                            className="border rounded-lg mb-3 px-4 bg-white shadow-sm hover:shadow-md transition-shadow duration-200"
                        >
                            <AccordionTrigger className="hover:no-underline py-3">
                                <div className="flex justify-between items-center w-full pr-4">
                                    <div className="flex flex-col items-start">
                                        <h3 className="font-semibold text-left text-gray-800">{note.title}</h3>
                                        <p className="text-xs text-gray-500">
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
                                            className="h-8 w-8 hover:bg-gray-100"
                                        >
                                            <Pencil className="h-4 w-4 text-gray-600" />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                onDelete(note._id);
                                            }}
                                            className="h-8 w-8 hover:bg-red-50"
                                        >
                                            <Trash2 className="h-4 w-4 text-red-500" />
                                        </Button>
                                    </div>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="mx-auto">
                                <div className="space-y-2">
                                    <div className="overflow-y-auto overflow-x-auto w-full">
                                        <p className="text-sm bg-gray-100 p-2 text-gray-600 whitespace-pre-wrap break-all">
                                            {note.description}
                                        </p>
                                    </div>
                                    {note.image && (
                                        <div className="flex justify-center">
                                            <img
                                                src={note.image}
                                                alt={`${note.title} attachment`}
                                                className="w-[300px] h-[300px] object-contain rounded border bg-gray-50"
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

