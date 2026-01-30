import { useState, useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { Toaster } from "@/components/ui/toaster";
import ExternalAppRoutes from './routes/AppRoutes';
import { useAppDispatch, useAppSelector } from '@/redux/store/hooks';
import { restoreSession } from '@/modules/auth/redux/authSlice';
import { fetchUserProfile, healthCheck } from '@/modules/auth/redux/asyncthunk/auth';
import { setApiBaseUrl } from '@/redux/services/ApiPath';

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

const App = () => {
  const dispatch = useAppDispatch();
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  
  const [activeProfile, setActiveProfile] = useState<string | null>(null);
  const [profiles] = useState<Profile[]>([]);
  const [showProfileDialog, setShowProfileDialog] = useState(false);
  const [newProfile, setNewProfile] = useState<NewProfileType>({ name: '', target: '', description: '' });

  // Restore session from localStorage on app init, run health check, and fetch fresh user profile
  useEffect(() => {
    const token = localStorage.getItem('rtf_token');
    const userStr = localStorage.getItem('rtf_user');
    
    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        dispatch(restoreSession({ user, token }));
        if (user?.hostEndpoint) {
          setApiBaseUrl(user.hostEndpoint);
          const healthUrl = user.hostEndpoint.trim().replace(/\/+$/, '') + '/health';
          dispatch(healthCheck(healthUrl));
        }
        // Fetch fresh user profile (includes hostEndpoint, organizationId, licenseId)
        dispatch(fetchUserProfile());
      } catch (error) {
        console.error('Failed to restore session:', error);
        localStorage.removeItem('rtf_token');
        localStorage.removeItem('rtf_user');
      }
    }
  }, [dispatch]);

  const onAddProfile = () => {
    const newId = String(profiles.length + 1);
    setActiveProfile(newId);
    setShowProfileDialog(false);
    setNewProfile({ name: '', target: '', description: '' });
  };

  return (
    <Router>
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
      <Toaster />
    </Router>
  );
};

export default App;