import React, { useState, useEffect } from 'react';
import '@uiw/react-md-editor/markdown-editor.css';
import '@uiw/react-markdown-preview/markdown.css';
import MDEditor from '@uiw/react-md-editor';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faSave, faPlus } from '@fortawesome/free-solid-svg-icons';
import { useLocation } from 'react-router-dom';
import { createMd, updateMd, getMd } from '@/redux/asyncthunk/md';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/redux/store/store';
import { Button } from '@/components/ui/button';
import ToolSuggestionDrawer from '@/components/common/ToolSuggestionDrawer';

interface MarkdownProps {
    value?: string;
    onChange?: (value: string | undefined) => void;
    path_name?: string;
    actionSlot?: React.ReactNode;
}

export const getLastPathSegment = (path: string) => {
    return path.split('/').pop() || '';
};

const getInitialMessage = (hasSubprofile: boolean) => {
    const base = '##  Welcome to Red Team Framework';
    const subtitle = hasSubprofile
        ? '### 🎯 Start Here for Sub-Profile Tool Tracking'
        : '### 🎯 Start Here for Profile Tool Tracking';
    const intro =
        'Use this Tool Tracking editor to plan, brief, and document everything for your profile or sub-profile.';
    const steps = [
        'Click `Add Tool Tracking` (or `Edit`) to unlock the editor.',
        'Use headings for phases, bullet lists for actions, and code blocks for commands.',
        'Hit `Save` anytime—your draft stays tied to this route and profile.',
    ];
    const checklist = steps.map((step, idx) => `${idx + 1}. ${step}`).join('\n');
    return `${base}\n${subtitle}\n\n${intro}\n\n---\n\n**Quick Launch Checklist**\n${checklist}\n\n> Need inspo? Drop intel, SOPs, or next-run ideas right here.`;
};

const Markdown: React.FC<MarkdownProps> = ({ onChange, actionSlot }) => {
    const dispatch = useDispatch<AppDispatch>();
    const location = useLocation();
    const activeProfile = useSelector((state: RootState) => state.profile.activeProfile);
    const profiles = useSelector((state: RootState) => state.profile.profiles);
    const { document: mdDocument, loading: mdLoading, saving: mdSaving } = useSelector((state: RootState) => state.md);

    const profilesArray = Array.isArray(profiles) ? profiles : [];
    const activeProfileDetails = profilesArray.find(profile => profile.name === activeProfile);
    const activeProfileId = activeProfileDetails?._id || '';

    const [markdownValue, setMarkdownValue] = useState<string | undefined>('');
    const [isEditing, setIsEditing] = useState(false);
    const [selectedSubProfileId, setSelectedSubProfileId] = useState<string>(() => localStorage.getItem('selectedSubProfile') || '');

    const effectiveSubProfileId = selectedSubProfileId && selectedSubProfileId !== 'null' ? selectedSubProfileId : '';
    const subprofileId = effectiveSubProfileId || undefined;
    const currentPathName = location.pathname || '/';
    const documentContent = mdDocument?.content ?? '';
    const initialMessage = getInitialMessage(Boolean(subprofileId));
    const hasExistingDoc = Boolean(mdDocument?._id ?? mdDocument?.id);

    useEffect(() => {
        const handleSubProfileChange = (event: Event) => {
            const detail = (event as CustomEvent<string>).detail || '';
            setSelectedSubProfileId(detail);
        };

        window.addEventListener('subprofilechange', handleSubProfileChange);
        return () => {
            window.removeEventListener('subprofilechange', handleSubProfileChange);
        };
    }, []);

    useEffect(() => {
        const savedSubProfile = localStorage.getItem('selectedSubProfile') || '';
        setSelectedSubProfileId(savedSubProfile);
    }, [activeProfileId]);

    useEffect(() => {
        if (!activeProfileId) {
            setMarkdownValue('');
            return;
        }

        dispatch(getMd({
            profileId: activeProfileId,
            subprofileId,
            pathName: currentPathName || '/',
        }));
    }, [dispatch, activeProfileId, subprofileId, currentPathName]);

    useEffect(() => {
        if (!isEditing) {
            setMarkdownValue(documentContent);
            if (onChange) {
                onChange(documentContent);
            }
        }
    }, [documentContent, isEditing, onChange]);

    useEffect(() => {
        setIsEditing(false);
    }, [activeProfileId, subprofileId, currentPathName]);

    const handleChange = (newValue: string | undefined) => {
        setMarkdownValue(newValue);
        if (onChange) {
            onChange(newValue);
        }
    };

    const handleSave = async () => {
        if (!activeProfileId) return;

        const payload = {
            path_name: currentPathName || '/',
            content: markdownValue || '',
            profile: activeProfileId,
            subprofile: subprofileId,
        };

        try {
            if (hasExistingDoc) {
                const id = mdDocument?._id || mdDocument?.id;
                if (!id) return;
                await dispatch(updateMd({ ...payload, id })).unwrap();
            } else {
                await dispatch(createMd(payload)).unwrap();
            }
            setIsEditing(false);
        } catch (error) {
            console.error('Error saving content:', error);
        }
    };

    const handleEdit = () => {
        if (!documentContent) {
            const initialContent = initialMessage;
            setMarkdownValue(initialContent);
            if (onChange) {
                onChange(initialContent);
            }
        }
        setIsEditing(true);
    };

    const renderButton = () => {
        if (mdLoading && !mdDocument && !isEditing) {
            return null;
        }

        if (!activeProfileId) return null;

        const baseClasses = "group flex items-center gap-2 rounded-sm border border-emerald-400/40 bg-emerald-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-emerald-500/20 hover:text-blue-300";

        if (isEditing) {
            return (
                <Button
                    onClick={handleSave}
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
                    onClick={handleEdit}
                    className={baseClasses}
                >
                    <FontAwesomeIcon icon={faPlus} className="w-4 h-4 mr-2" />
                    Tool Tracking
                </Button>
            );
        }

        return (
            <Button
                onClick={handleEdit}
                className={baseClasses}
            >
                <FontAwesomeIcon icon={faEdit} className="w-4 h-4 mr-2" />
                    Edit Tool Tracking
            </Button>
        );
    };

    if (!activeProfileId || (mdLoading && !mdDocument)) {
        return null;
    }

    return (
        <div className="relative h-full text-slate-100">
            <div className="flex justify-end gap-2 mb-3">
                {actionSlot}
                {renderButton()}
                <ToolSuggestionDrawer disabled={!activeProfileId} />
            </div>
            <div className="w-full h-[calc(100%-40px)] flex flex-col">
                <div className="flex-1 min-h-0 border border-white/10 rounded-md p-0 bg-[#030817] shadow-[0_25px_80px_rgba(2,8,23,0.85)]">
                    {isEditing ? (
                        <div className="h-full rounded-md border border-white/5 bg-[#050f22] p-1" data-color-mode="dark">
                            <MDEditor
                                value={markdownValue}
                                onChange={handleChange}
                                preview="edit"
                                height="100%"
                                className="w-full h-full rounded-md"
                                style={{
                                    backgroundColor: '#050f22',
                                    color: '#e2e8f0',
                                }}
                            />
                        </div>
                    ) : (
                        <div className="h-full overflow-y-auto prose prose-invert max-w-none rounded-md border border-white/5 bg-[#050f22] p-4 shadow-inner shadow-black/40">
                            <div data-color-mode="dark">
                                <MDEditor.Markdown
                                    source={documentContent || initialMessage}
                                    className="text-slate-100"
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Markdown;
