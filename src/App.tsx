import { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, useLocation } from 'react-router-dom';
import { Toaster } from "@/components/ui/toaster";
import ExternalAppRoutes from './routes/AppRoutes';
import { useAppDispatch, useAppSelector } from '@/redux/store/hooks';
import { restoreSession } from '@/modules/auth/redux/authSlice';
import { fetchUserProfile, healthCheck } from '@/modules/auth/redux/asyncthunk/auth';
import { setApiBaseUrl } from '@/redux/services/ApiPath';
import authSocketService from '@/modules/auth/services/socketService';
import {
  setOnlineUsers,
  setUserOnline,
  setUserOffline,
  incrementUnread,
  addMessage,
  markMessageDeleted,
} from '@/modules/auth/redux/chatSlice';
import { OnlineUser, ChatMessage } from '@/modules/auth/redux/types/Chat';

type Profile = {
  id: string;
  name: string;
  target: string;
};

type NewProfileType = {
  name: string;
  target: string;
  description: string;
};

// Inner component so it can use useLocation (needs to be inside Router)
const AppInner = ({
  isAuthenticated,
  activeProfile,
  setActiveProfile,
  profiles,
  showProfileDialog,
  setShowProfileDialog,
  newProfile,
  setNewProfile,
  onAddProfile,
}: any) => {
  const dispatch = useAppDispatch();
  const { user, token } = useAppSelector((state) => state.auth);
  const location = useLocation();
  const socketListenersAttached = useRef(false);

  // Restore session on mount
  useEffect(() => {
    const storedToken = localStorage.getItem('rtf_token');
    const userStr = localStorage.getItem('rtf_user');
    if (storedToken && userStr) {
      try {
        const storedUser = JSON.parse(userStr);
        dispatch(restoreSession({ user: storedUser, token: storedToken }));
        if (storedUser?.hostEndpoint) {
          setApiBaseUrl(storedUser.hostEndpoint);
          const healthUrl = storedUser.hostEndpoint.trim().replace(/\/+$/, '') + '/health';
          dispatch(healthCheck(healthUrl));
        }
        dispatch(fetchUserProfile());
      } catch (error) {
        console.error('Failed to restore session:', error);
        localStorage.removeItem('rtf_token');
        localStorage.removeItem('rtf_user');
      }
    }
  }, [dispatch]);

  // Global auth socket — connect for every authenticated user
  useEffect(() => {
    if (isAuthenticated && token && user) {
      authSocketService.connect(token);
    } else {
      authSocketService.disconnect();
      socketListenersAttached.current = false;
    }
  }, [isAuthenticated, token, user]);

  // Global socket listeners: presence + unread count
  // Runs after socket connects; attaches once per session.
  useEffect(() => {
    if (!isAuthenticated || !token) return;

    const attachListeners = () => {
      const socket = authSocketService.getSocket();
      if (!socket || socketListenersAttached.current) return;
      socketListenersAttached.current = true;

      // ── Presence ──────────────────────────────────────────────────────────
      socket.on('online-users-list', ({ users }: { users: OnlineUser[] }) => {
        dispatch(setOnlineUsers(users));
      });
      socket.on('user-online', (u: OnlineUser) => {
        dispatch(setUserOnline(u));
      });
      socket.on('user-offline', (u: OnlineUser) => {
        dispatch(setUserOffline(u));
      });

      // ── New message: update unread if not on chat page ────────────────────
      socket.on('chat:message', (msg: ChatMessage) => {
        // Always push to store so ChatPage gets it via Redux
        dispatch(addMessage(msg));
        // Only increment unread if user is not currently on the chat route
        if (!window.location.pathname.startsWith('/chat')) {
          dispatch(incrementUnread());
        }
      });

      // ── Deleted message: reflect in store globally ─────────────────────
      socket.on('chat:message-deleted', ({ messageId }: { messageId: string }) => {
        dispatch(markMessageDeleted(messageId));
      });
    };

    // Socket might not be connected yet; wait for connect event and also try immediately
    const socket = authSocketService.getSocket();
    if (socket) {
      attachListeners();
      socket.on('connect', attachListeners);
    }

    return () => {
      const s = authSocketService.getSocket();
      if (s) {
        s.off('connect', attachListeners);
        if (socketListenersAttached.current) {
          s.off('online-users-list');
          s.off('user-online');
          s.off('user-offline');
          s.off('chat:message');
          s.off('chat:message-deleted');
          socketListenersAttached.current = false;
        }
      }
    };
  }, [isAuthenticated, token, dispatch]);

  // Suppress lint warning — location is used only to re-render on route change
  void location;

  return (
    <ExternalAppRoutes
      isAuthenticated={isAuthenticated}
      activeProfile={activeProfile}
      setActiveProfile={setActiveProfile}
      profiles={profiles}
      showProfileDialog={showProfileDialog}
      setShowProfileDialog={setShowProfileDialog}
      newProfile={newProfile}
      setNewProfile={setNewProfile}
      onAddProfile={onAddProfile}
    />
  );
};

const App = () => {
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const [activeProfile, setActiveProfile] = useState<string | null>(null);
  const [profiles] = useState<Profile[]>([]);
  const [showProfileDialog, setShowProfileDialog] = useState(false);
  const [newProfile, setNewProfile] = useState<NewProfileType>({ name: '', target: '', description: '' });

  const onAddProfile = () => {
    const newId = String(profiles.length + 1);
    setActiveProfile(newId);
    setShowProfileDialog(false);
    setNewProfile({ name: '', target: '', description: '' });
  };

  return (
    <Router>
      <AppInner
        isAuthenticated={isAuthenticated}
        activeProfile={activeProfile}
        setActiveProfile={setActiveProfile}
        profiles={profiles}
        showProfileDialog={showProfileDialog}
        setShowProfileDialog={setShowProfileDialog}
        newProfile={newProfile}
        setNewProfile={setNewProfile}
        onAddProfile={onAddProfile}
      />
      <Toaster />
    </Router>
  );
};

export default App;
