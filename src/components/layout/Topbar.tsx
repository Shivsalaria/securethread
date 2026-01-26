import { useState, useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProfileDialog } from '@/components/profile/ProfileDialog';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/redux/store/store';
import { setActiveProfile } from '@/redux/slices/profileSlice';
import { deleteProfile, fetchProfiles, fetchSubProfiles, deleteSubProfile } from '../../redux/asyncthunk/profile';
import ProfileSelector from './Navbar/ProfileSelector';
import DeleteProfileDropdown from './Navbar/DeleteProfileDropdown';
import DeleteProfileDialog from './Navbar/DeleteProfileDialog';
import { useLocation, Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChartLine, faAnglesLeft, faAnglesRight } from '@fortawesome/free-solid-svg-icons';
import { frameworkData } from './Routes';
import Swal from 'sweetalert2';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { faHome, faUser, faRightFromBracket } from '@fortawesome/free-solid-svg-icons';
import AttackPlanDrawer from './AttackPlanDrawer';
import { useNavigate } from 'react-router-dom';

interface TopbarProps {
  getLastPathSegment: (path: string) => string;
  onLogout: () => void;
  isSidebarPinned: boolean;
  setIsSidebarPinned: (pinned: boolean) => void;
}

interface ProfileRecord {
  _id: string;
  name: string;
  target?: string;
  description?: string;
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

const Topbar: React.FC<TopbarProps> = ({ getLastPathSegment, onLogout, isSidebarPinned, setIsSidebarPinned }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const activeProfile = useSelector((state: RootState) => state.profile.activeProfile);
  const profiles = useSelector((state: RootState) => state.profile.profiles);
  const subProfiles = useSelector((state: RootState) => state.subprofile.subProfiles);
  const { user } = useSelector((state: RootState) => state.auth);
  const userName = user?.firstName + ' ' + user?.lastName;
  const userEmail = user?.email;
  const location = useLocation();
  const [showProfileDialog, setShowProfileDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [profileToDelete, setProfileToDelete] = useState<string>('');
  const [subProfileToDelete, setSubProfileToDelete] = useState<{
    profileName: string;
    subProfileName: string;
    subProfileId?: string;
  } | null>(null);
  const [newProfile, setNewProfile] = useState({
    name: '',
    target: '',
    description: ''
  });
  const [isAttckPlanOpen, setIsAttckPlanOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const profilesList = await dispatch(fetchProfiles({})).unwrap() as ProfileRecord[] | undefined;

        let savedProfileName = localStorage.getItem('selectedProfile');
        let savedProfileId = localStorage.getItem('selectedProfileId');

        if (!savedProfileName && profilesList && profilesList.length > 0) {
          savedProfileName = profilesList[0].name;
          savedProfileId = profilesList[0]._id;
          localStorage.setItem('selectedProfile', profilesList[0].name);
          localStorage.setItem('selectedProfileId', profilesList[0]._id);
        }

        if (savedProfileName) {
          dispatch(setActiveProfile(savedProfileName));
        }

        if (!savedProfileId && savedProfileName) {
          const matchedProfile = profilesList?.find((profile) => profile.name === savedProfileName);
          if (matchedProfile?._id) {
            savedProfileId = matchedProfile._id;
            localStorage.setItem('selectedProfileId', matchedProfile._id);
          }
        }

        if (savedProfileId) {
          const fetchedSubProfiles = await dispatch(fetchSubProfiles({ profileId: savedProfileId })).unwrap();
          console.log('Topbar init -> fetchSubProfiles result:', fetchedSubProfiles);
        }
      } catch (error) {
        console.error('Error fetching profile:', error);
      }
    };
    fetchProfile();
  }, [dispatch]);

  const profilesArray = Array.isArray(profiles) ? profiles : [];
  const activeProfileDetails = profilesArray.find(profile => profile.name === activeProfile);
  const activeProfileId = activeProfileDetails?._id || '';
  const profileName = activeProfileDetails?.name || '';
  const profileTarget = activeProfileDetails?.target || '';
  const profileDescription = activeProfileDetails?.description || '';
  const targetDescription = profileTarget || profileDescription || '';

  const handleDeleteProfile = (profileName: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSubProfileToDelete(null);
    setProfileToDelete(profileName);
    setShowDeleteDialog(true);
  };

  const handleDeleteSubProfile = (
    profileName: string,
    subProfileName: string,
    subProfileId: string,
    e: React.MouseEvent
  ) => {
    e.preventDefault();
    e.stopPropagation();
    setProfileToDelete('');
    setSubProfileToDelete({ profileName, subProfileName, subProfileId });
    setShowDeleteDialog(true);
  };

  const handleDeleteDialogVisibility = (open: boolean) => {
    setShowDeleteDialog(open);
    if (!open) {
      setProfileToDelete('');
      setSubProfileToDelete(null);
    }
  };

  const confirmDelete = async () => {
    try {
      if (subProfileToDelete) {
        await dispatch(
          deleteSubProfile({
            profileName: subProfileToDelete.profileName,
            subProfileName: subProfileToDelete.subProfileName,
            subProfileId: subProfileToDelete.subProfileId,
          })
        ).unwrap();
        setSubProfileToDelete(null);
      } else {
        if (profileToDelete === activeProfile) {
          dispatch(setActiveProfile(''));
          localStorage.removeItem('selectedProfile');
          localStorage.removeItem('selectedProfileId');
        }
        await dispatch(deleteProfile(profileToDelete)).unwrap();
      }
      handleDeleteDialogVisibility(false);
    } catch (error) {
      console.error('Error deleting profile:', error);
    }
  };

  const onAddProfile = async () => {
    try {
      const profilesList = await dispatch(fetchProfiles({})).unwrap() as ProfileRecord[] | undefined;

      if (newProfile.name) {
        dispatch(setActiveProfile(newProfile.name));
        localStorage.setItem('selectedProfile', newProfile.name);
        const createdProfile = profilesList?.find((profile) => profile.name === newProfile.name);
        if (createdProfile?._id) {
          localStorage.setItem('selectedProfileId', createdProfile._id);
          const fetchedSubProfiles = await dispatch(fetchSubProfiles({ profileId: createdProfile._id })).unwrap();
          console.log('Topbar onAddProfile -> fetchSubProfiles result:', fetchedSubProfiles);
        }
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
    <header className="h-16 bg-[#1d1d26] border-b border-white/10 flex items-center justify-between px-6 text-slate-100 shadow-lg shadow-black/50">
      <div className="flex items-center gap-4">
        {/* Sidebar Toggle Button */}
        <button
          onClick={() => setIsSidebarPinned(!isSidebarPinned)}
          className={`w-8 h-8 flex items-center justify-center rounded-lg border transition-all duration-200
            ${isSidebarPinned
              ? 'bg-indigo-600 border-indigo-500 text-white shadow-[0_0_10px_rgba(99,102,241,0.3)]'
              : 'bg-[#1e293b] border-slate-700 text-slate-400 hover:bg-slate-700 hover:text-white'
            }`}
          title={isSidebarPinned ? "Unpin Sidebar" : "Pin Sidebar"}
        >
          <FontAwesomeIcon icon={isSidebarPinned ? faAnglesLeft : faAnglesRight} size="xs" />
        </button>

        <Badge
          variant="outline"
          className="border-white/5 bg-[#1e293b]/80 text-slate-100 text-md shadow-sm shadow-black/30 rounded-sm"
        >
          <FontAwesomeIcon
            icon={getIconForPath(location.pathname) || faChartLine}
            className="mr-4 text-emerald-300"
          />
          {getLastPathSegment(location.pathname)}
        </Badge>
      </div>

      <div className="flex items-center space-x-4">
        <AttackPlanDrawer
          isOpen={isAttckPlanOpen}
          onOpenChange={setIsAttckPlanOpen}
          activeProfileId={activeProfileId}
          profileName={profileName}
          targetDescription={targetDescription}
        />
        <ProfileSelector subProfiles={subProfiles} />
        <DeleteProfileDropdown
          onDeleteProfile={handleDeleteProfile}
          onDeleteSubProfile={handleDeleteSubProfile}
        />

        {/* Vertical Divider */}
        <div className="h-10 border-l border-white/10" />

        <ProfileDialog
          showProfileDialog={showProfileDialog}
          setShowProfileDialog={setShowProfileDialog}
          newProfile={newProfile}
          setNewProfile={setNewProfile}
          onAddProfile={onAddProfile}
        />

        <DeleteProfileDialog
          showDeleteDialog={showDeleteDialog}
          setShowDeleteDialog={handleDeleteDialogVisibility}
          profileToDelete={subProfileToDelete ? `${subProfileToDelete.profileName} > ${subProfileToDelete.subProfileName}` : profileToDelete}
          onConfirmDelete={confirmDelete}
        />

        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 rounded-full border border-white/10 bg-[#1e293b] p-0 text-slate-100 hover:bg-[#1e293b]/70"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1e293b]/70 text-sm font-medium text-white">
                {userName ? userName.trim()[0]?.toUpperCase() : 'U'}
              </div>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-64 border border-white/10 bg-[#0b1120]/95 p-0 text-slate-100 shadow-2xl shadow-black/60 backdrop-blur">
            <div className="border-b border-white/5 px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1e293b] font-semibold text-white">
                  {userName ? userName[0]?.toUpperCase() : 'U'}
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium">{userName || 'User'}</div>
                  <div className="truncate text-xs text-slate-400">{userEmail}</div>
                </div>
              </div>
            </div>
            <div className="py-1">
              <Link
                to="/"
                className="flex items-center gap-3 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/5"
              >
                <FontAwesomeIcon icon={faHome} className="text-emerald-300" />
                <span>Dashboard</span>
              </Link>
            </div>
            <div className="border-t border-white/5 py-1">
              <button
                className="flex w-full items-center gap-3 px-4 py-2 text-left text-sm text-slate-200 transition hover:bg-white/5"
                onClick={() => navigate('/profile')}
              >
                <FontAwesomeIcon icon={faUser} className="text-slate-300" />
                <span>Profile</span>
              </button>
            </div>
            <div className="border-t border-white/5 p-3">
              <Button
                size="sm"
                onClick={handleLogoutClick}
                className="flex w-full items-center gap-2 bg-red-600 text-white hover:bg-red-700"
              >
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