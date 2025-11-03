import React, { useState, useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProfileDialog } from '@/components/profile/ProfileDialog';
import { getFormattedDate } from '@/utils/dateUtils';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/store/store';
import { setActiveProfile, setProfiles } from '@/store/slices/profileSlice';
import { deleteProfile, fetchProfiles, fetchSubProfiles } from '@/actions/profileActions';
import ProfileSelector from './Navbar/ProfileSelector';
import DeleteProfileDropdown from './Navbar/DeleteProfileDropdown';
import DeleteProfileDialog from './Navbar/DeleteProfileDialog';
import { useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChartLine } from '@fortawesome/free-solid-svg-icons';
import { frameworkData } from './Routes';

interface TopbarProps {
  getLastPathSegment: (path: string) => string;
}

const getIconForPath = (path: string) => {

  const segments = path.split('/').filter(Boolean);
  if (segments.length === 0) return null;
  const category = frameworkData.find(cat => cat.id === segments[0]);
  if (!category) return null;

  if (segments.length > 1) {
    const technique = category.techniques.find(tech => 
      tech.name.toLowerCase().replace(/\s+/g, '-') === segments[1]
    );
    if (technique) return technique.icon;

    if (segments.length > 2) {
      const technique = category.techniques.find(tech => 
        tech.name.toLowerCase().replace(/\s+/g, '-') === segments[1]
      );
      if (technique?.subtechniques) {
        const subtechnique = technique.subtechniques.find(sub => 
          sub.name.toLowerCase().replace(/\s+/g, '-') === segments[2]
        );
        if (subtechnique) return subtechnique.icon;
      }
    }
  }

  return category.icon;
};

const Topbar: React.FC<TopbarProps> = ({ getLastPathSegment }) => {
  const dispatch = useDispatch<AppDispatch>();
  const activeProfile = useSelector((state: RootState) => state.profile.activeProfile);
  const location = useLocation();  
  const [showProfileDialog, setShowProfileDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [profileToDelete, setProfileToDelete] = useState<string>('');
  const [newProfile, setNewProfile] = useState({
    name: '',
    target: '',
    description: ''
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await dispatch(fetchProfiles());
        dispatch(setProfiles(response));
        
        const savedProfile = localStorage.getItem('selectedProfile');
        if (savedProfile) {
          dispatch(setActiveProfile(savedProfile));
          await dispatch(fetchSubProfiles(savedProfile));
        }
      } catch (error) {
        console.error('Error fetching profile:', error);
      }
    };
    fetchProfile();
  }, [dispatch]);

  const handleDeleteProfile = (profileName: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setProfileToDelete(profileName);
    setShowDeleteDialog(true);
  };

  const confirmDelete = async () => {
    try {
      if (profileToDelete === activeProfile) {
        dispatch(setActiveProfile(''));
        localStorage.removeItem('selectedProfile');
      }
      const response = await dispatch(deleteProfile(profileToDelete));
      dispatch(setProfiles(response));
      setShowDeleteDialog(false);
    } catch (error) {
      console.error('Error deleting profile:', error);
    }
  };

  const onAddProfile = async () => {
    try {
      const response = await dispatch(fetchProfiles());
      dispatch(setProfiles(response));

      if (newProfile.name) {
        dispatch(setActiveProfile(newProfile.name));
        // localStorage.setItem('selectedProfile', newProfile.name);
      }

      setShowProfileDialog(false);
      setNewProfile({ name: '', target: '', description: '' });
    } catch (error) {
      console.error('Error adding profile:', error);
    }
  };

  // const handleFileExplorerClick = () => {
  //   fileInputRef.current?.click();
  // };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
    }
  };

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      <div className="flex items-center">
        {/* <h1 className="text-xl font-semibold text-gray-800">Dashboard</h1> */}
        <Badge variant="outline" className="bg-blue-50 capitalize text-blue-600 border-blue-200 text-sm">
          <FontAwesomeIcon icon={getIconForPath(location.pathname) || faChartLine} className="mr-1" />
          {getLastPathSegment(location.pathname)}
        </Badge>
      </div>

      <div className="flex items-center space-x-4">
        <ProfileSelector />
        <DeleteProfileDropdown onDeleteProfile={handleDeleteProfile} />

        {/* Vertical Divider */}
        <div className="border-l border-gray-300 h-10" />

        <ProfileDialog
          showProfileDialog={showProfileDialog}
          setShowProfileDialog={setShowProfileDialog}
          newProfile={newProfile}
          setNewProfile={setNewProfile}
          onAddProfile={onAddProfile}
        />

        <DeleteProfileDialog
          showDeleteDialog={showDeleteDialog}
          setShowDeleteDialog={setShowDeleteDialog}
          profileToDelete={profileToDelete}
          onConfirmDelete={confirmDelete}
        />

        <Button variant="outline" size="sm" className="!rounded-button whitespace-nowrap border-gray-300 text-gray-700">
          <i className="fas fa-calendar-alt mr-2"></i>
          {getFormattedDate()}
        </Button>

        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          multiple
        />
        {/* <Button 
          variant="outline" 
          size="sm" 
          className="!rounded-button whitespace-nowrap border-gray-300 text-gray-700"
          onClick={handleFileExplorerClick}
        >
          <i className="fas fa-folder-open mr-2"></i>
          File Explorer
        </Button> */}

      </div>
    </header>
  );
};

export default Topbar; 