export interface Profile {
  id: string;
  name: string;
  target: string;
}

export interface NewProfile {
  name: string;
  target: string;
  description: string;
  parentId?: string;
}

export interface TopbarProps {
  activeProfile: string | null;
  setActiveProfile: (profile: string | null) => void;
  profiles: Profile[];
  showProfileDialog: boolean;
  setShowProfileDialog: (show: boolean) => void;
  newProfile: NewProfile;
  setNewProfile: (profile: NewProfile) => void;
  onAddProfile: () => void;
} 