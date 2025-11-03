/**
 * FileSystem Component
 * 
 * Displays and navigates the file system starting from the home directory
 */
import React, { useEffect, useState } from 'react';
import socketService from '../../services/socketService';
import './FileSystem.css';

const FileSystem = ({ onClose }) => {
  // State for directory contents and navigation
  const [directoryContents, setDirectoryContents] = useState(null);
  const [currentPath, setCurrentPath] = useState('~/');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [downloadingFile, setDownloadingFile] = useState(null);

  // Load directory contents on component mount and path change
  useEffect(() => {
    loadDirectory(currentPath);
  }, [currentPath]);

  // Set up socket event listeners
  useEffect(() => {
    // Handle directory listing response
    const handleDirectoryListed = (data) => {
      setDirectoryContents(data);
      setLoading(false);
    };
    
    // Handle errors
    const handleError = ({ message }) => {
      setError(message);
      setLoading(false);
    };
    
    // Register event listeners
    socketService.socket.on('directory_listed', handleDirectoryListed);
    socketService.socket.on('error', handleError);
    
    // Clean up event listeners on unmount
    return () => {
      socketService.socket.off('directory_listed', handleDirectoryListed);
      socketService.socket.off('error', handleError);
    };
  }, []);

  // Load directory contents
  const loadDirectory = (path) => {
    setLoading(true);
    setError(null);
    socketService?.listDirectory(path);
  };

  // Navigate to a directory
  const navigateToDirectory = (path) => {
    // Add current path to history before navigating
    if (currentPath !== path) {
      const newHistory = [...history.slice(0, historyIndex + 1), currentPath];
      setHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
      setCurrentPath(path);
    }
  };

  // Navigate to parent directory
  const navigateToParent = () => {
    if (directoryContents && directoryContents.parentPath) {
      navigateToDirectory(directoryContents.parentPath);
    }
  };

  // Handle back navigation
  const handleBack = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setCurrentPath(history[historyIndex - 1]);
    }
  };

  // Handle forward navigation
  const handleForward = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setCurrentPath(history[historyIndex + 1]);
    }
  };

  // Handle home navigation
  const navigateToHome = () => {
    navigateToDirectory('~/');
  };

  // Format file size for display
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Render icon based on file type
  const renderIcon = (item) => {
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
  const handleDownload = (e, item) => {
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
      setError(`Failed to download ${item.name}: ${error.message}`);
      setDownloadingFile(null);
    }
  };

  return (
    <div className="file-system-container">
      <div className="file-system-header">
        <div className="file-system-title">
          File System
        </div>
        <div className="file-system-path">
          {currentPath}
        </div>
        <button className="file-system-close-button" onClick={onClose}>
          &times;
        </button>
      </div>

      <div className="file-system-toolbar">
        <button 
          className="toolbar-button" 
          onClick={handleBack}
          disabled={historyIndex <= 0}
        >
          ←
        </button>
        <button 
          className="toolbar-button" 
          onClick={handleForward}
          disabled={historyIndex >= history.length - 1}
        >
          →
        </button>
        <button 
          className="toolbar-button" 
          onClick={navigateToHome}
        >
          Home
        </button>
        <button 
          className="toolbar-button" 
          onClick={navigateToParent}
          disabled={!directoryContents || !directoryContents.parentPath}
        >
          Up
        </button>
        <button 
          className="toolbar-button" 
          onClick={() => loadDirectory(currentPath)}
        >
          Refresh
        </button>
      </div>

      <div className="file-system-content">
        {loading ? (
          <div className="loading-message">Loading...</div>
        ) : error ? (
          <div className="error-message">{error}</div>
        ) : directoryContents && directoryContents.items.length > 0 ? (
          <div className="file-list">
            {directoryContents.items.map((item, index) => (
              <div
                key={index}
                className={`file-item ${item.isDirectory ? 'directory' : 'file'} ${item.error ? 'error' : ''}`}
                onClick={() => item.isDirectory && !item.error && navigateToDirectory(item.path)}
              >
                {renderIcon(item)}
                <div className="file-name">{item.name}</div>
                {!item.isDirectory && !item.error && (
                  <>
                    <div className="file-size">{formatFileSize(item.size)}</div>
                    <button 
                      className={`download-button ${downloadingFile === item.name ? 'downloading' : ''}`}
                      onClick={(e) => handleDownload(e, item)}
                      title="Download file"
                      disabled={downloadingFile === item.name}
                    >
                      {downloadingFile === item.name ? '⏳' : '⤓'}
                    </button>
                  </>
                )}
                {item.error && (
                  <div className="file-error">Access denied</div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-directory">This directory is empty.</div>
        )}
      </div>
    </div>
  );
};

export default FileSystem;