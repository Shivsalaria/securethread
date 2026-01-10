import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store/store';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faSave, faPlus } from '@fortawesome/free-solid-svg-icons';
import { Button } from '@/components/ui/button';
import { Notes } from './Notes';
import ToolSuggestionDrawer from './ToolSuggestionDrawer';
import { C2Channel } from '../C2Channel';
import {
    Dialog,
    DialogContent,
    DialogClose,
} from '@/components/ui/dialog';
import { X } from 'lucide-react';

interface ActionButtonsProps {
    // Tool Tracking related props
    isEditing?: boolean;
    mdLoading?: boolean;
    mdDocument?: any;
    hasExistingDoc?: boolean;
    mdSaving?: boolean;
    onEdit?: () => void;
    onSave?: () => void;
}

export const ActionButtons: React.FC<ActionButtonsProps> = ({
    isEditing = false,
    mdLoading = false,
    mdDocument = null,
    hasExistingDoc = false,
    mdSaving = false,
    onEdit,
    onSave,
}) => {
    const location = useLocation();
    const activeProfile = useSelector((state: RootState) => state.profile.activeProfile);
    const profiles = useSelector((state: RootState) => state.profile.profiles);
    const profilesArray = Array.isArray(profiles) ? profiles : [];
    const activeProfileDetails = profilesArray.find(profile => profile.name === activeProfile);
    const activeProfileId = activeProfileDetails?._id || '';

    const [c2DialogOpen, setC2DialogOpen] = useState(false);
    const [notesDrawerOpen, setNotesDrawerOpen] = useState(false);
    const currentPathName = location.pathname || '/';

    const baseClasses = "group flex items-center gap-2 rounded-sm border border-white/5 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500/20 hover:text-blue-300";

    const renderToolTrackingButton = () => {
        if (mdLoading && !mdDocument && !isEditing) {
            return null;
        }

        if (!activeProfileId) return null;

        if (isEditing) {
            return (
                <Button
                    onClick={onSave}
                    disabled={mdSaving}
                    className={`${baseClasses} disabled:opacity-50`}
                >
                    <FontAwesomeIcon icon={faSave} className="w-4 h-4 mr-2" />
                    {mdSaving ? 'Saving...' : hasExistingDoc ? 'Update' : 'Save'}
                </Button>
            );
        }

        if (!hasExistingDoc) {
            return (
                <Button
                    onClick={onEdit}
                    className={baseClasses}
                >
                    <FontAwesomeIcon icon={faPlus} className="w-4 h-4 mr-0" />
                    Tool Tracking
                </Button>
            );
        }

        return (
            <Button
                onClick={onEdit}
                className={baseClasses}
            >
                <FontAwesomeIcon icon={faEdit} className="w-4 h-4 mr-0" />
                Edit Tool Tracking
            </Button>
        );
    };

    const renderC2ChannelButton = () => {
        // Only show on paths that contain /commandAndControl/
        if (!currentPathName.includes('/commandAndControl/')) {
            return null;
        }

        if (!activeProfileId) return null;

        return (
            <>
                <Button
                    onClick={() => setC2DialogOpen(true)}
                    className={baseClasses}
                >
                    C2 channel
                </Button>
                <Dialog open={c2DialogOpen} onOpenChange={setC2DialogOpen}>
                    <DialogContent className="fixed inset-0 z-50 h-screen w-screen max-w-none translate-x-0 translate-y-0 bg-transparent border-none p-0 overflow-hidden [&>button]:hidden">
                        <div className="h-full w-full relative">
                            <DialogClose className="fixed right-6 top-6 z-[100] rounded-full bg-black/80 hover:bg-black text-white p-3 transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white/50 shadow-lg border border-white/20">
                                <X className="h-6 w-6" />
                                <span className="sr-only">Close</span>
                            </DialogClose>
                            <C2Channel />
                        </div>
                    </DialogContent>
                </Dialog>
            </>
        );
    };

    if (!activeProfileId) {
        return null;
    }

    return (
        <>
            <Button
                onClick={() => setNotesDrawerOpen(true)}
                variant="outline"
                className={baseClasses}
            >
                Findings
            </Button>
            <Notes open={notesDrawerOpen} onOpenChange={setNotesDrawerOpen} />
            {renderToolTrackingButton()}
            {renderC2ChannelButton()}
            <ToolSuggestionDrawer disabled={!activeProfileId} />
        </>
    );
};

