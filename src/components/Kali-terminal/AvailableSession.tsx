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
        <DialogContent className="max-w-[600px] sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Available Sessions</DialogTitle>
          </DialogHeader>
          
          <Separator />
          
          {/* Content */}
          <div className="max-h-[400px] overflow-y-auto">
            {loading ? (
              <div className="py-8 text-center text-muted-foreground">Loading sessions...</div>
            ) : sessions.length === 0 ? (
              <div className="py-8 text-center text-muted-foreground">No available sessions</div>
            ) : (
              <div className="space-y-0">
                {sessions.map((session, index) => (
                  <div key={session.sessionId}>
                    <div className="flex items-center justify-between py-4">
                      <div className="flex-1">
                        <div className="mb-1.5 font-medium">
                          session: "{session.name}"
                        </div>
                        <div className="text-sm text-muted-foreground">
                          last activity: {formatDate(session.lastActivity)}
                        </div>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <Button 
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDeleteClick(session.sessionId)}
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
                          className={`${connectedSessionIds?.has(session.sessionId) ? 'bg-gray-300 text-gray-600 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 text-white'}`}
                        >
                          {connectedSessionIds?.has(session.sessionId) ? 'connected' : 'connect'}
                        </Button>
                      </div>
                    </div>
                    {index < sessions.length - 1 && <Separator />}
                  </div>
                ))}
              </div>
            )}
          </div>
          
          <Separator />
          
          {/* Footer */}
          <DialogFooter>
            <Button 
              variant="outline"
              onClick={onCancel}
            >
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="max-w-[350px] sm:max-w-[350px]">
          <DialogHeader>
            <DialogTitle>Delete Session</DialogTitle>
            <DialogDescription className="text-center">
              Are you sure you want to delete this session?
              <br />
              This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-center">
            <Button 
              variant="outline"
              onClick={cancelDelete}
            >
              Cancel
            </Button>
            <Button 
              variant="destructive"
              onClick={confirmDelete}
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
