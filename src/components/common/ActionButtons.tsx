import React, { useEffect, useState } from 'react';
// import { useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store/store';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSave } from '@fortawesome/free-solid-svg-icons';
import { Button } from '@/components/ui/button';
import { Notes } from './Notes';
import { MarkdownDrawer } from './MarkdownDrawer';
import ToolSuggestionDrawer from './ToolSuggestionDrawer';
import MitigationDrawer from './Mitigation';

interface ActionButtonsProps {
    terminalConnected?: boolean;
    closeAllSignal?: number;
    onAnyDrawerOpen?: () => void;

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
    terminalConnected = true,
    closeAllSignal = 0,
    onAnyDrawerOpen,
    isEditing = false,
    mdLoading = false,
    mdDocument = null,
    hasExistingDoc = false,
    mdSaving = false,
    onSave,
}) => {
    // const location = useLocation();
    const activeProfile = useSelector((state: RootState) => state.profile.activeProfile);
    const profiles = useSelector((state: RootState) => state.profile.profiles);
    const profilesArray = Array.isArray(profiles) ? profiles : [];
    const activeProfileDetails = profilesArray.find(profile => profile.name === activeProfile);
    const activeProfileId = activeProfileDetails?._id || '';

    // const [c2DialogOpen, setC2DialogOpen] = useState(false);
    const [notesDrawerOpen, setNotesDrawerOpen] = useState(false);
    const [markdownDrawerOpen, setMarkdownDrawerOpen] = useState(false);
    const [toolSuggestionOpen, setToolSuggestionOpen] = useState(false);
    const [mitigationOpen, setMitigationOpen] = useState(false);
    // const currentPathName = location.pathname || '/';

    const baseClasses = "group flex items-center gap-2 rounded-sm border border-white/5 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500/20 hover:text-blue-300";

    useEffect(() => {
        setNotesDrawerOpen(false);
        setMarkdownDrawerOpen(false);
        setToolSuggestionOpen(false);
        setMitigationOpen(false);
    }, [closeAllSignal]);

    const openFindings = () => {
        onAnyDrawerOpen?.();
        setMarkdownDrawerOpen(false);
        setToolSuggestionOpen(false);
        setMitigationOpen(false);
        setNotesDrawerOpen(true);
    };

    const openReadme = () => {
        onAnyDrawerOpen?.();
        setNotesDrawerOpen(false);
        setToolSuggestionOpen(false);
        setMitigationOpen(false);
        setMarkdownDrawerOpen(true);
    };

    const handleToolSuggestionOpenChange = (nextOpen: boolean) => {
        if (nextOpen) {
            onAnyDrawerOpen?.();
            setNotesDrawerOpen(false);
            setMarkdownDrawerOpen(false);
            setMitigationOpen(false);
        }
        setToolSuggestionOpen(nextOpen);
    };

    const handleMitigationOpenChange = (nextOpen: boolean) => {
        if (nextOpen) {
            onAnyDrawerOpen?.();
            setNotesDrawerOpen(false);
            setMarkdownDrawerOpen(false);
            setToolSuggestionOpen(false);
        }
        setMitigationOpen(nextOpen);
    };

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
    };

    // const renderC2ChannelButton = () => {
    //     // Only show on paths that contain /commandAndControl/
    //     if (!currentPathName.includes('/commandAndControl/')) {
    //         return null;
    //     }

    //     if (!activeProfileId) return null;

    //     return (
    //         <>
    //             <Button
    //                 onClick={() => setC2DialogOpen(true)}
    //                 className={baseClasses}
    //             >
    //                 C2 channel
    //             </Button>
    //             <Dialog open={c2DialogOpen} onOpenChange={setC2DialogOpen}>
    //                 <DialogContent className="fixed inset-0 z-50 h-screen w-screen max-w-none translate-x-0 translate-y-0 bg-transparent border-none p-0 overflow-hidden [&>button]:hidden">
    //                     <div className="h-full w-full relative">
    //                         <DialogClose className="fixed right-6 top-6 z-[100] rounded-full bg-black/80 hover:bg-black text-white p-3 transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white/50 shadow-lg border border-white/20">
    //                             <X className="h-6 w-6" />
    //                             <span className="sr-only">Close</span>
    //                         </DialogClose>
    //                         <C2Channel />
    //                     </div>
    //                 </DialogContent>
    //             </Dialog>
    //         </>
    //     );
    // };

    if (!activeProfileId) {
        return null;
    }

    return (
        <>
            <Button
                onClick={openFindings}
                variant="outline"
                className={baseClasses}
            >
                Findings
            </Button>
            <Button
                onClick={openReadme}
                variant="outline"
                className={baseClasses}
            >
               Read Me
            </Button>
            <Notes open={notesDrawerOpen} onOpenChange={setNotesDrawerOpen} />
            <MarkdownDrawer open={markdownDrawerOpen} onOpenChange={setMarkdownDrawerOpen} />
            {terminalConnected && renderToolTrackingButton()}
            <ToolSuggestionDrawer
                disabled={!activeProfileId}
                open={toolSuggestionOpen}
                onOpenChange={handleToolSuggestionOpenChange}
            />
            {terminalConnected && (
                <MitigationDrawer
                    disabled={!activeProfileId}
                    open={mitigationOpen}
                    onOpenChange={handleMitigationOpenChange}
                />
            )}
        </>
    );
};

