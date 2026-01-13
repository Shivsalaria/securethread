import React, { useEffect, useState } from 'react';
import socketService from '../../redux/services/socketService';
import { Button } from '../ui/button';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from '../ui/drawer';
import { ScrollArea } from '../ui/scroll-area';

type DirectoryItem = {
  name: string;
  path: string;
  isDirectory: boolean;
  size?: number;
  error?: boolean;
};

type DirectoryContents = {
  items: DirectoryItem[];
  parentPath?: string;
};

type SocketError = {
  message: string;
};

type FileSystemProps = {
  onClose?: () => void;
};

const FileSystem: React.FC<FileSystemProps> = ({ onClose }) => {
  const [directoryContents, setDirectoryContents] = useState<DirectoryContents | null>(null);
  const [currentPath, setCurrentPath] = useState<string>('~/');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [downloadingFile, setDownloadingFile] = useState<string | null>(null);

  // Load directory contents on component mount and path change
  useEffect(() => {
    loadDirectory(currentPath);
  }, [currentPath]);

  // Set up socket event listeners
  useEffect(() => {
    // Ensure socket is connected
    if (!socketService.socket) {
      socketService.connect();
    }
    
    const socket = socketService.socket;
    if (!socket) {
      setError('Socket not available');
      setLoading(false);
      return;
    }
    
    // Handle directory listing response
    const handleDirectoryListed = (data: DirectoryContents): void => {
      setDirectoryContents(data);
      setLoading(false);
    };
    
    // Handle errors
    const handleError = ({ message }: SocketError): void => {
      setError(message);
      setLoading(false);
    };
    
    // Register event listeners
    socket.on('directory_listed', handleDirectoryListed);
    socket.on('error', handleError);
    
    // Clean up event listeners on unmount
    return () => {
      if (socket) {
        socket.off('directory_listed', handleDirectoryListed);
        socket.off('error', handleError);
      }
    };
  }, []);

  // Load directory contents
  const loadDirectory = (path: string): void => {
    setLoading(true);
    setError(null);
    socketService?.listDirectory(path);
  };

  // Navigate to a directory
  const navigateToDirectory = (path: string): void => {
    // Add current path to history before navigating
    if (currentPath !== path) {
      const newHistory = [...history.slice(0, historyIndex + 1), currentPath];
      setHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
      setCurrentPath(path);
    }
  };

  // Navigate to parent directory
  const navigateToParent = (): void => {
    if (directoryContents && directoryContents.parentPath) {
      navigateToDirectory(directoryContents.parentPath);
    }
  };

  // Handle back navigation
  const handleBack = (): void => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setCurrentPath(history[historyIndex - 1]);
    }
  };

  // Handle forward navigation
  const handleForward = (): void => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setCurrentPath(history[historyIndex + 1]);
    }
  };

  // Handle home navigation
  const navigateToHome = (): void => {
    navigateToDirectory('~/');
  };

  // Format file size for display
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Render icon based on file type
  const renderIcon = (item: DirectoryItem): React.ReactElement => {
    if (item.isDirectory) {
      return <span className="file-icon directory-icon">📁</span>;
    } else if (item.name.endsWith('.js') || item.name.endsWith('.jsx')) {
      return <span className="file-icon js-icon">📄</span>;
    } else if (item.name.endsWith('.html') || item.name.endsWith('.htm')) {
      return <span className="file-icon html-icon">📄</span>;
    } else if (item.name.endsWith('.css')) {
      return <span className="file-icon css-icon">📄</span>;
    } else if (item.name.endsWith('.json')) {
      return <span className="file-icon json-icon">📄</span>;
    } else if (item.name.endsWith('.txt') || item.name.endsWith('.md') || 
               item.name.startsWith('.bash') || item.name === '.dmrc') {
      return <span className="file-icon text-icon">📝</span>;
    } else if (item.name.endsWith('.jpg') || item.name.endsWith('.jpeg') || 
               item.name.endsWith('.png') || item.name.endsWith('.gif')) {
      return <span className="file-icon image-icon">🖼️</span>;
    } else if (item.name.endsWith('.mp3') || item.name.endsWith('.wav') || 
               item.name.endsWith('.ogg')) {
      return <span className="file-icon audio-icon">🎵</span>;
    } else if (item.name.endsWith('.mp4') || item.name.endsWith('.avi') || 
               item.name.endsWith('.mov')) {
      return <span className="file-icon video-icon">🎬</span>;
    } else if (item.name.endsWith('.pdf')) {
      return <span className="file-icon pdf-icon">📑</span>;
    } else if (item.name.endsWith('.zip') || item.name.endsWith('.tar') || 
               item.name.endsWith('.gz') || item.name.endsWith('.rar')) {
      return <span className="file-icon archive-icon">🗜️</span>;
    } else {
      return <span className="file-icon file-icon">📄</span>;
    }
  };
  
  // Handle file download
  const handleDownload = (e: React.MouseEvent<HTMLButtonElement>, item: DirectoryItem): void => {
    e.stopPropagation(); // Prevent clicking on the file item
    
    if (item.isDirectory || item.error) {
      return; // Cannot download directories or files with errors
    }
    
    try {
      // Set downloading status
      setDownloadingFile(item.name);
      
      // Create the download URL with the file path
      const downloadUrl = `/api/download?path=${encodeURIComponent(item.path)}`;
      
      // Create a temporary link element
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.setAttribute('download', item.name); // Suggest filename
      
      // Append to the document, click it, and remove it
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Show success message briefly
      setTimeout(() => {
        setDownloadingFile(null);
      }, 2000);
    } catch (error) {
      console.error('Error downloading file:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      setError(`Failed to download ${item.name}: ${errorMessage}`);
      setDownloadingFile(null);
    }
  };

  return (
    <Drawer open onOpenChange={(open: boolean) => { if (!open) onClose?.(); }}>
      <DrawerContent className="p-0 w-full sm:max-w-md md:max-w-lg bg-gray-900 border-gray-700">
        <DrawerHeader className="flex flex-row items-center justify-between px-4 py-3 border-b border-gray-700 bg-gray-800">
          <DrawerTitle className="font-semibold text-gray-100 text-lg">File System</DrawerTitle>
          <div className="flex-1 font-mono text-gray-300 truncate px-2 text-sm">{currentPath}</div>
        </DrawerHeader>

        <div className="flex gap-2 p-2 bg-gray-800 border-b border-gray-700">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={handleBack} 
            disabled={historyIndex <= 0}
            className="border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            ←
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={handleForward} 
            disabled={historyIndex >= history.length - 1}
            className="border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            →
          </Button>
          <Button 
            variant="secondary" 
            size="sm" 
            onClick={navigateToHome}
            className="bg-gray-700 text-gray-200 hover:bg-gray-600"
          >
            Home
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={navigateToParent} 
            disabled={!directoryContents || !directoryContents.parentPath}
            className="border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Up
          </Button>
          <Button 
            variant="default" 
            size="sm" 
            onClick={() => loadDirectory(currentPath)}
            className="bg-blue-600 hover:bg-blue-700 text-white border-0"
          >
            Refresh
          </Button>
        </div>

        <ScrollArea className="p-2 h-[100vh] bg-gray-900 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-gray-800">
          {loading ? (
            <div className="p-5 text-center text-gray-400">Loading...</div>
          ) : error ? (
            <div className="p-5 text-center text-red-400 font-medium">{error}</div>
          ) : directoryContents && directoryContents.items.length > 0 ? (
            <div className="flex flex-col">
              {directoryContents.items.map((item, index) => (
                <div
                  key={index}
                  className={`group flex items-center px-3 py-2.5 rounded-md cursor-pointer hover:bg-gray-800 transition-colors ${item.isDirectory ? 'font-medium text-blue-400' : 'text-gray-200'} ${item.error ? 'text-gray-500 cursor-default' : ''}`}
                  onClick={() => item.isDirectory && !item.error && navigateToDirectory(item.path)}
                >
                  <span className="mr-3 text-lg">{renderIcon(item)}</span>
                  <div className="flex-1 truncate text-gray-200">{item.name}</div>
                  {!item.isDirectory && !item.error && (
                    <>
                      <div className="ml-2 text-xs text-gray-400 font-mono">{item.size !== undefined ? formatFileSize(item.size) : 'N/A'}</div>
                      <Button
                        variant={downloadingFile === item.name ? 'secondary' : 'default'}
                        size="icon"
                        className={`ml-2 w-7 h-7 opacity-0 group-hover:opacity-100 transition ${downloadingFile === item.name ? 'animate-pulse bg-blue-600' : 'bg-gray-700 hover:bg-gray-600 text-gray-200'}`}
                        onClick={(e) => handleDownload(e, item)}
                        title="Download file"
                        disabled={downloadingFile === item.name}
                      >
                        {downloadingFile === item.name ? '⏳' : '⤓'}
                      </Button>
                    </>
                  )}
                  {item.error && (
                    <div className="ml-2 text-xs text-red-400 font-medium">Access denied</div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="p-5 text-center text-gray-400">This directory is empty.</div>
          )}
        </ScrollArea>
      </DrawerContent>
    </Drawer>
  );
};

export default FileSystem;
