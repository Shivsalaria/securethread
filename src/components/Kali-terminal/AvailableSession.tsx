import React, { useEffect, useState } from 'react';
import socketService from '../../redux/services/socketService.ts';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';

// Type definitions
type Session = {
  sessionId: string;
  name: string;
  lastActivity: string;
};

type AvailableSessionProps = {
  open: boolean;
  onConnect: (sessionId: string) => void;
  onCancel: () => void;
  onDelete: (sessionId: string) => void;
  connectedSessionIds?: Set<string>;
};

const AvailableSession: React.FC<AvailableSessionProps> = ({ open, onConnect, onCancel, onDelete, connectedSessionIds }) => {
  // State for sessions list and delete confirmation
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [sessionToDelete, setSessionToDelete] = useState<string | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState<boolean>(false);

  useEffect(() => {
    // Only fetch sessions when dialog is open
    if (open) {
      setLoading(true);
      
      // Ensure socket is connected
      if (!socketService.socket) {
        socketService.connect();
      }
      
      const socket = socketService.socket;
      if (!socket) {
        console.error('Socket not available');
        setLoading(false);
        return;
      }
      
      // Request available sessions from the server
      socketService.getSessions();
      
      // Set up event listener for available sessions response
      const handleAvailableSessions = (sessionsList: Session[]) => {
        setSessions(sessionsList);
        setLoading(false);
      };
      
      // Register the event listener
      socket.on('available_sessions', handleAvailableSessions);
      
      // Clean up the event listener when component unmounts or dialog closes
      return () => {
        if (socket) {
          socket.off('available_sessions', handleAvailableSessions);
        }
      };
    }
  }, [open]);

  // Format date for display
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  // Handle connect button click
  const handleConnect = (sessionId: string): void => {
    onConnect(sessionId);
  };
  
  // Handle delete button click - show confirmation dialog
  const handleDeleteClick = (sessionId: string): void => {
    setSessionToDelete(sessionId);
    setDeleteDialogOpen(true);
  };
  
  // Confirm deletion
  const confirmDelete = (): void => {
    if (sessionToDelete) {
      onDelete(sessionToDelete);
      setSessionToDelete(null);
      setDeleteDialogOpen(false);
    }
  };
  
  // Cancel deletion
  const cancelDelete = (): void => {
    setSessionToDelete(null);
    setDeleteDialogOpen(false);
  };

  return (
    <>
      {/* Main Available Sessions Dialog */}
      <Dialog open={open} onOpenChange={onCancel}>
        <DialogContent className="max-w-[600px] sm:max-w-[600px] bg-gray-900 border-gray-700 text-gray-100">
          <DialogHeader>
            <DialogTitle className="text-gray-100 text-xl font-semibold">Available Sessions</DialogTitle>
          </DialogHeader>
          
          <Separator className="bg-gray-700" />
          
          {/* Content */}
          <div className="max-h-[400px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-gray-800">
            {loading ? (
              <div className="py-8 text-center text-gray-400">Loading sessions...</div>
            ) : sessions.length === 0 ? (
              <div className="py-8 text-center text-gray-400">No available sessions</div>
            ) : (
              <div className="space-y-0">
                {sessions.map((session, index) => (
                  <div key={session.sessionId}>
                    <div className="flex items-center justify-between py-4 px-1 hover:bg-gray-800 rounded-md transition-colors">
                      <div className="flex-1">
                        <div className="mb-1.5 font-medium text-gray-100">
                          session: <span className="text-blue-400">"{session.name}"</span>
                        </div>
                        <div className="text-sm text-gray-400">
                          last activity: <span className="text-gray-300">{formatDate(session.lastActivity)}</span>
                        </div>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <Button 
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDeleteClick(session.sessionId)}
                          className="bg-red-600 hover:bg-red-700 text-white border-0"
                        >
                          delete
                        </Button>
                        <Button 
                          variant="default"
                          size="sm"
                          onClick={() => {
                            const isConnected = connectedSessionIds?.has(session.sessionId);
                            if (!isConnected) {
                              handleConnect(session.sessionId);
                            }
                          }}
                          disabled={connectedSessionIds?.has(session.sessionId)}
                          className={`${connectedSessionIds?.has(session.sessionId) ? 'bg-gray-700 text-gray-400 cursor-not-allowed border-gray-600' : 'bg-green-600 hover:bg-green-700 text-white border-0'}`}
                        >
                          {connectedSessionIds?.has(session.sessionId) ? 'connected' : 'connect'}
                        </Button>
                      </div>
                    </div>
                    {index < sessions.length - 1 && <Separator className="bg-gray-700" />}
                  </div>
                ))}
              </div>
            )}
          </div>
          
          <Separator className="bg-gray-700" />
          
          {/* Footer */}
          <DialogFooter>
            <Button 
              variant="outline"
              onClick={onCancel}
              className="border-gray-600 text-gray-300 bg-gray-800"
            >
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="max-w-[350px] sm:max-w-[350px] bg-gray-900 border-gray-700 text-gray-100">
          <DialogHeader>
            <DialogTitle className="text-gray-100 text-xl font-semibold">Delete Session</DialogTitle>
            <DialogDescription className="text-center text-gray-400">
              Are you sure you want to delete this session?
              <br />
              <span className="text-red-400 font-medium">This action cannot be undone.</span>
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-center">
            <Button 
              variant="outline"
              onClick={cancelDelete}
              className="border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-gray-100"
            >
              Cancel
            </Button>
            <Button 
              variant="destructive"
              onClick={confirmDelete}
              className="bg-red-600 hover:bg-red-700 text-white border-0"
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
    </>
  );
};

export default AvailableSession;
