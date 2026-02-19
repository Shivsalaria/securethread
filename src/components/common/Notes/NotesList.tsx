import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '@/redux/store/store';
import { getFindingsBySubTechnique } from '@/redux/asyncthunk/notes';
import { clearFindings } from '@/redux/slices/notesSlice';
import { useLocation } from 'react-router-dom';
import { extractAttackProfileFromPath, removeFirstSegmentFromPath } from '@/utils/findingsUtils';
import {
    Card,
    CardHeader,
    CardTitle,
    CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, Calendar, FileText, CheckCircle2 } from 'lucide-react';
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
    orderedNotes,
    loading,
    expandedNote: _expandedNote,
    onExpandedChange: _onExpandedChange,
    onEdit,
    onDelete,
}) => {
    const dispatch = useDispatch<AppDispatch>();
    const location = useLocation();
    const activeProfile = useSelector((state: RootState) => state.profile.activeProfile);
    const profiles = useSelector((state: RootState) => state.profile.profiles);
    const profilesArray = Array.isArray(profiles) ? profiles : [];
    const activeProfileDetails = profilesArray.find(profile => profile.name === activeProfile);
    const currentPathName = location.pathname || '/';
    
    // Extract attackProfile from path
    const extractedAttackProfile = extractAttackProfileFromPath(currentPathName);
    
    // Get findings from Redux state
    const { findings, loading: findingsLoading } = useSelector((state: RootState) => state.notes);
    const findingsList = Array.isArray(findings) ? findings : [];
    // console.log('findingsList', findingsList);

    // Build sub-technique path from current route
    // Use the utility function to remove first segment and convert to snake_case
    const subTechniquePath = removeFirstSegmentFromPath(currentPathName);

    // Fetch findings by sub-technique when component mounts or path changes
    useEffect(() => {
        if (!activeProfileDetails?._id || !extractedAttackProfile || !subTechniquePath) return;

        dispatch(clearFindings());
        dispatch(getFindingsBySubTechnique({
            profileId: activeProfileDetails._id,
            path: subTechniquePath,
            page: 1,
            limit: 100,
            attackProfile: extractedAttackProfile,
        }));
    }, [dispatch, activeProfileDetails?._id, extractedAttackProfile, subTechniquePath]);

    // Use findings if available, otherwise fall back to notes
    const displayData = findingsList.length > 0 ? findingsList : orderedNotes;
    const isLoading = findingsLoading || loading;

    return (
        <div className="space-y-4">
            {isLoading ? (
                <div className="text-center text-slate-400 py-8">Loading findings...</div>
            ) : displayData.length === 0 ? (
                <div className="py-6">
                    <div className="relative overflow-hidden rounded-2xl border border-slate-700/70 bg-[#020617] px-6 py-7 shadow-lg shadow-black/60">
                        <div className="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(circle_at_top,_rgba(37,99,235,0.18),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(16,185,129,0.12),_transparent_55%)]" />
                        <div className="relative flex flex-col items-center gap-4 text-center">
                            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 border border-emerald-400/50">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.9)]" />
                                <span className="text-[11px] font-semibold tracking-[0.18em] text-emerald-200 uppercase">
                                    No findings yet for this path
                                </span>
                            </div>
                            <div className="space-y-1 max-w-2xl">
                                <p className="text-sm font-semibold text-slate-50">
                                    Capture your first finding for this technique.
                                </p>
                                <p className="text-xs text-slate-300">
                                    Log impact, reproduction steps, and attach evidence so you can track and report issues later.
                                </p>
                            </div>
                            {/* No extra button here; main Add/Save button lives in the form */}
                        </div>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4">
                    {displayData.map((item) => (
                        <Card
                            key={item._id || item.id}
                            className="border border-white/10 rounded-lg bg-[#040c1b] shadow-lg shadow-black/40 hover:shadow-emerald-500/20 transition-all duration-200 text-slate-100 overflow-hidden"
                        >
                            <CardHeader className="pb-3">
                                <div className="flex justify-between items-start gap-4">
                                    <div className="flex-1 min-w-0">
                                        <CardTitle className="text-lg font-semibold text-white mb-2 break-words">
                                            {item.title}
                                        </CardTitle>
                                        <div className="flex items-center gap-3 text-xs text-slate-400">
                                            <div className="flex items-center gap-1">
                                                <Calendar className="h-3 w-3" />
                                                <span>{new Date(item.createdAt).toLocaleString()}</span>
                                            </div>
                                            {(item as any).status && (
                                                <div className="flex items-center gap-1">
                                                    <CheckCircle2 className="h-3 w-3" />
                                                    <span className="capitalize">{(item as any).status}</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex space-x-2 flex-shrink-0">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => onEdit(item as Note)}
                                            className="h-8 w-8 text-slate-300 hover:bg-white/10 hover:text-white"
                                            title="Edit"
                                        >
                                            <Pencil className="h-4 w-4" />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => onDelete(item._id || item.id)}
                                            className="h-8 w-8 text-rose-300 hover:bg-rose-500/10 hover:text-rose-400"
                                            title="Delete"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {item.description && (
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2 text-xs font-medium text-slate-400 uppercase tracking-wide">
                                            <FileText className="h-3 w-3" />
                                            <span>Description</span>
                                        </div>
                                        <div className="bg-[#050f22] p-4 rounded-lg border border-white/5">
                                            <p className="text-sm text-slate-200 whitespace-pre-wrap break-words leading-relaxed">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>
                                )}
                                {item.image && (
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2 text-xs font-medium text-slate-400 uppercase tracking-wide">
                                            <span>Attachment</span>
                                        </div>
                                        <div className="flex justify-center bg-[#050f22] p-4 rounded-lg border border-white/5">
                                            <img
                                                src={item.image}
                                                alt={`${item.title} attachment`}
                                                className="max-w-full h-auto max-h-[400px] object-contain rounded border border-white/10"
                                            />
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
};

