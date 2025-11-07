import React, { useState, useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProfileDialog } from '@/components/profile/ProfileDialog';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/redux/store/store';
import { setActiveProfile, setProfiles } from '@/redux/slices/profileSlice';
import { deleteProfile, fetchProfiles, fetchSubProfiles, deleteSubProfile } from '../../redux/asyncthunk/profile';
import ProfileSelector from './Navbar/ProfileSelector';
import DeleteProfileDropdown from './Navbar/DeleteProfileDropdown';
import DeleteProfileDialog from './Navbar/DeleteProfileDialog';
import { useLocation, Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChartLine } from '@fortawesome/free-solid-svg-icons';
import { frameworkData } from './Routes';
import Swal from 'sweetalert2';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { faHome, faWrench, faBook, faLifeRing, faGear, faRightFromBracket } from '@fortawesome/free-solid-svg-icons';

interface TopbarProps {
  getLastPathSegment: (path: string) => string;
  onLogout: () => void;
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

const Topbar: React.FC<TopbarProps> = ({ getLastPathSegment, onLogout }) => {
  const dispatch = useDispatch<AppDispatch>();
  const activeProfile = useSelector((state: RootState) => state.profile.activeProfile);
  const location = useLocation();  
  const [showProfileDialog, setShowProfileDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [profileToDelete, setProfileToDelete] = useState<string>('');
  const [subProfileToDelete, setSubProfileToDelete] = useState<{profileName: string, subProfileName: string} | null>(null);
  const [newProfile, setNewProfile] = useState({
    name: '',
    target: '',
    description: ''
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response: any = await dispatch(fetchProfiles());
        const profilesList = response?.payload?.data ?? response?.payload ?? [];
        dispatch(setProfiles(profilesList));
        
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

  const handleDeleteSubProfile = (profileName: string, subProfileName: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSubProfileToDelete({ profileName, subProfileName });
    setShowDeleteDialog(true);
  };

  const confirmDelete = async () => {
    try {
      if (subProfileToDelete) {
        const response: any = await dispatch(deleteSubProfile({ profileName: subProfileToDelete.profileName, subProfileName: subProfileToDelete.subProfileName }));
        const profilesList = response?.payload?.data ?? response?.payload ?? [];
        dispatch(setProfiles(profilesList));
        setSubProfileToDelete(null);
      } else {
        if (profileToDelete === activeProfile) {
          dispatch(setActiveProfile(''));
          localStorage.removeItem('selectedProfile');
        }
        const response: any = await dispatch(deleteProfile(profileToDelete));
        const profilesList = response?.payload?.data ?? response?.payload ?? [];
        dispatch(setProfiles(profilesList));
      }
      setShowDeleteDialog(false);
    } catch (error) {
      console.error('Error deleting profile:', error);
    }
  };

  const onAddProfile = async () => {
    try {
      const response: any = await dispatch(fetchProfiles());
      const profilesList = response?.payload?.data ?? response?.payload ?? [];
      dispatch(setProfiles(profilesList));

      if (newProfile.name) {
        dispatch(setActiveProfile(newProfile.name));
      }

      setShowProfileDialog(false);
      setNewProfile({ name: '', target: '', description: '' });
    } catch (error) {
      console.error('Error adding profile:', error);
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
    }
  };

  const handleLogoutClick = async () => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: 'Are you sure you want to logout?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, logout!'
    });
    if (result.isConfirmed) {
      onLogout();
    }
  };

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      <div className="flex items-center">
        <Badge variant="outline" className="bg-blue-50 capitalize text-blue-600 border-blue-200 text-sm">
          <FontAwesomeIcon icon={getIconForPath(location.pathname) || faChartLine} className="mr-1" />
          {getLastPathSegment(location.pathname)}
        </Badge>
      </div>

      <div className="flex items-center space-x-4">
        <ProfileSelector />
        <DeleteProfileDropdown 
          onDeleteProfile={handleDeleteProfile} 
          onDeleteSubProfile={handleDeleteSubProfile}
        />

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
          profileToDelete={subProfileToDelete ? `${subProfileToDelete.profileName} > ${subProfileToDelete.subProfileName}` : profileToDelete}
          onConfirmDelete={confirmDelete}
        />

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full p-0 w-9 h-9">
              <div className="w-9 h-9 rounded bg-gray-200 border-gray-300 text-gray-700 flex items-center justify-center font-medium">
                {activeProfile ? activeProfile[0]?.toUpperCase() : 'U'}
              </div>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-64 mx-4 p-0">
            <div className="px-4 py-3 border-b">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-200 text-gray-700 flex items-center justify-center font-semibold">
                  {activeProfile ? activeProfile[0]?.toUpperCase() : 'U'}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-medium truncate">{activeProfile || 'User'}</div>
                  <div className="text-xs text-gray-500 truncate">Profile</div>
                </div>
              </div>
            </div>
            <div className="py-1">
              <Link to="/" className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100">
                <FontAwesomeIcon icon={faHome} className="text-gray-600" />
                <span className="text-sm">Dashboard</span>
              </Link>
              <Link to="/tools" className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100">
                <FontAwesomeIcon icon={faWrench} className="text-gray-600" />
                <span className="text-sm">Tools</span>
              </Link>
              <Link to="/knowledge" className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100">
                <FontAwesomeIcon icon={faBook} className="text-gray-600" />
                <span className="text-sm">Knowledge Base</span>
              </Link>
            </div>
            <div className="py-1 border-t">
              <button className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-100 text-left" onClick={() => {}}>
                <FontAwesomeIcon icon={faGear} className="text-gray-600" />
                <span className="text-sm">Settings</span>
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-100 text-left" onClick={() => {}}>
                <FontAwesomeIcon icon={faLifeRing} className="text-gray-600" />
                <span className="text-sm">Support</span>
              </button>
            </div>
            <div className="border-t p-3">
              <Button size="sm" onClick={handleLogoutClick} className="w-full bg-red-600 hover:bg-red-700 text-white flex items-center gap-2">
                <FontAwesomeIcon icon={faRightFromBracket} />
                Logout
              </Button>
            </div>
          </PopoverContent>
        </Popover>

        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          multiple
        />
      </div>
    </header>
  );
};

export default Topbar; 