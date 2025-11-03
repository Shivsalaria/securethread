import { useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { Toaster } from "@/components/ui/toaster";
import ExternalAppRoutes from './routes/AppRoutes';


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
  const [activeProfile, setActiveProfile] = useState<string | null>(null);
  const [profiles] = useState<Profile[]>([]);
  const [showProfileDialog, setShowProfileDialog] = useState(false);
  const [newProfile, setNewProfile] = useState<NewProfileType>({ name: '', target: '', description: '' });
  const [isAuthenticated, setIsAuthenticated] = useState(false);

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
        setIsAuthenticated={setIsAuthenticated}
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