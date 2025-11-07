import React, { useState, useEffect } from 'react';
import '@uiw/react-md-editor/markdown-editor.css';
import '@uiw/react-markdown-preview/markdown.css';
import MDEditor from '@uiw/react-md-editor';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faSave, faPlus } from '@fortawesome/free-solid-svg-icons';
import { useLocation } from 'react-router-dom';
import { createMd, updateMd, getMd } from '../../redux/asyncthunk/md';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store/store';

interface MarkdownProps {
    value?: string;
    onChange?: (value: string | undefined) => void;
    path_name?: string;
}

export const getLastPathSegment = (path: string) => {
    return path.split('/').pop() || '';
};

const Markdown: React.FC<MarkdownProps> = ({ onChange }) => {
    const activeProfile = useSelector((state: RootState) => state.profile.activeProfile);
    const [markdownValue, setMarkdownValue] = useState<string | undefined>("");
    const [isEditing, setIsEditing] = useState(false);
    const [savedContent, setSavedContent] = useState<string | undefined>("");
    const [isSaving, setIsSaving] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const location = useLocation();
    const dispatch = useDispatch() as any;

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            try {
                const pathname = `${getLastPathSegment(location.pathname)}`;
                if (!pathname) {
                    setMarkdownValue("");
                    setSavedContent("");
                    return;
                }
                
                const response = await dispatch(getMd(pathname)).unwrap();
                if (response && response.data && response.data.content) {
                    setMarkdownValue(response.data.content);
                    setSavedContent(response.data.content);
                } else {
                    setMarkdownValue("");
                    setSavedContent("");
                }
            } catch (error) {
                console.error('Error fetching markdown:', error);
                setMarkdownValue("");
                setSavedContent("");
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, [location.pathname, activeProfile, dispatch]);

    const handleChange = (newValue: string | undefined) => {
        setMarkdownValue(newValue);
        if (onChange) {
            onChange(newValue);
        }
    };

    const handleSave = async () => {
        try {
            if (!activeProfile) return;
            
            setIsSaving(true);
            const payload = {
                path_name: getLastPathSegment(location.pathname),
                content: markdownValue || "",
                profileName: activeProfile
            };
            
            if (savedContent) {
                await dispatch(updateMd(payload));
            } else {
                await dispatch(createMd(payload));
            }
            
            setSavedContent(markdownValue);
            setIsEditing(false);
        } catch (error) {
            console.error('Error saving content:', error);
        } finally {
            setIsSaving(false);
        }
    };

    const handleEdit = () => {
        setIsEditing(true);
    };

    const renderButton = () => {
        if (isLoading) return null;
        
        if (isEditing) {
            return (
                <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="px-4 bg-blue-500 text-white rounded hover:bg-blue-600 flex items-center gap-2 disabled:opacity-50 mt-2"
                >
                    <FontAwesomeIcon icon={faSave} className="w-4 h-4" />
                    {isSaving ? 'Saving...' : 'Update'}
                </button>
            );
        }

        if (!savedContent) {
            return (
                <button
                    onClick={handleEdit}
                    className="px-4 bg-green-500 text-white rounded hover:bg-green-600 flex items-center gap-2 mt-2"
                >
                    <FontAwesomeIcon icon={faPlus} className="w-4 h-4" />
                    Add
                </button>
            );
        }

        return (
            <button
                onClick={handleEdit}
                className="px-4 bg-green-500 text-white rounded hover:bg-green-600 flex items-center gap-2 mt-2"
            >
                <FontAwesomeIcon icon={faEdit} className="w-4 h-4" />
                Edit
            </button>
        );
    };

    if (isLoading) {
        return null;
    }

    if (!getLastPathSegment(location.pathname)) {
        return null;
    }

    return (
        <div>
            <div className="w-full h-[88vh] flex flex-col">
                <div className="flex justify-start mb-1">
                    {renderButton()}
                </div>
                <div className="flex-1 min-h-0 mt-[50px] border p-2 border-gray-300 rounded-sm">
                    {isEditing ? (
                        <div className="h-full">
                            <MDEditor
                                value={markdownValue}
                                onChange={handleChange}
                                height="100%"
                                preview="edit"
                                className="w-full h-full mt-8 border-2 border-gray-300 rounded-lg"
                            />
                        </div>
                    ) : (
                        <div className="h-full overflow-y-auto prose max-w-none">
                            {savedContent ? (
                                <MDEditor.Markdown source={savedContent} />
                            ) : null}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Markdown;
