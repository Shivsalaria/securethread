import { useState, useEffect } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/redux/store/store';
import { setActiveProfile } from '@/redux/slices/profileSlice';
import { fetchProfiles, fetchSubProfiles } from '@/redux/asyncthunk/profile';
import { resetSubProfiles } from '@/redux/slices/Subprofile';

interface SubProfile {
  _id: string;
  name: string;
}

interface Profile {
  _id: string;
  name: string;
  target: string;
  description: string;
  notes: string[];
  mds: string[];
  sub_profiles: SubProfile[];
  __v: number;
}

const DEFAULT_PROFILE: Profile = {
  _id: '682453f90786358821af775e',
  name: 'default',
  target: 'example.com',
  description: 'demo',
  notes: ['68f0a83191efa8bd2b3e4d1b'],
  mds: ['6824977d0f56ceb1e530a596', '6825f37079c1be1032ba6dff'],
  sub_profiles: [],
  __v: 0
};

interface ProfileSelectorProps {
  subProfiles?: SubProfile[];
}

const ProfileSelector: React.FC<ProfileSelectorProps> = ({ subProfiles: externalSubProfiles }) => {
  const dispatch = useDispatch<AppDispatch>();
  const profiles = useSelector((state: RootState) => state.profile.profiles) as Profile[] | undefined;
  const profilesOrDefault: Profile[] = Array.isArray(profiles) && profiles.length > 0 ? profiles : [DEFAULT_PROFILE];
  const activeProfile = useSelector((state: RootState) => state.profile.activeProfile);
  const subProfilesFromStore = useSelector((state: RootState) => state.subprofile.subProfiles);
  const subProfiles = externalSubProfiles ?? subProfilesFromStore;
  const [selectedProfileId, setSelectedProfileId] = useState<string>('');
  const [selectedSubProfileId, setSelectedSubProfileId] = useState<string>('');

  useEffect(() => {
    dispatch(fetchProfiles({}))
      .unwrap()
      .then((loadedProfiles) => {
        console.log('Profiles fetched for selector:', loadedProfiles);
      })
      .catch((err) => console.error('Failed to load profiles:', err));
  }, [dispatch]);
      


  useEffect(() => {
    if (subProfiles && subProfiles.length > 0) {
      console.log('Loaded sub profiles for selector:', subProfiles);
    } else {
      console.log('No sub profiles available for current selection.');
    }
  }, [subProfiles]);

  useEffect(() => {
    const savedProfileName = localStorage.getItem('selectedProfile');
    const savedProfileId = localStorage.getItem('selectedProfileId');
    const savedSubProfile = localStorage.getItem('selectedSubProfile');

    if (savedProfileName) {
      dispatch(setActiveProfile(savedProfileName));
    }

    if (savedProfileId) {
      setSelectedProfileId(savedProfileId);
      dispatch(fetchSubProfiles({ profileId: savedProfileId }))
        .unwrap()
        .then((loadedSubProfiles) => {
          console.log('Sub profiles fetched for saved profile:', loadedSubProfiles);
        })
        .catch((err) => console.error('Failed to load sub profiles for saved profile:', err));
    }

    if (savedSubProfile) {
      setSelectedSubProfileId(savedSubProfile);
    }
  }, [dispatch]);

  useEffect(() => {
    if (!activeProfile) {
      return;
    }

    const profileList = Array.isArray(profiles) && profiles.length > 0 ? profiles : [DEFAULT_PROFILE];
    const matchingProfile = profileList.find((profile) => profile.name === activeProfile);
    if (matchingProfile && matchingProfile._id !== selectedProfileId) {
      setSelectedProfileId(matchingProfile._id);
      localStorage.setItem('selectedProfileId', matchingProfile._id);
      dispatch(fetchSubProfiles({ profileId: matchingProfile._id }))
        .unwrap()
        .then((loadedSubProfiles) => {
          console.log('Sub profiles fetched for active profile:', loadedSubProfiles);
        })
        .catch((err) => console.error('Failed to load sub profiles for active profile:', err));
    }
  }, [activeProfile, profiles, selectedProfileId, dispatch]);

  const emitSubProfileChange = (subprofileId: string) => {
    window.dispatchEvent(new CustomEvent('subprofilechange', { detail: subprofileId }));
  };

  const handleProfileChange = async (value: string) => {
    setSelectedProfileId(value);
    const selectedProfileDetails = profilesOrDefault.find((profile) => profile._id === value);
    if (selectedProfileDetails) {
      dispatch(setActiveProfile(selectedProfileDetails.name));
      localStorage.setItem('selectedProfile', selectedProfileDetails.name);
      localStorage.setItem('selectedProfileId', selectedProfileDetails._id);
    } else {
      dispatch(setActiveProfile(null));
      localStorage.removeItem('selectedProfile');
      localStorage.removeItem('selectedProfileId');
    }

    setSelectedSubProfileId('');
    localStorage.removeItem('selectedSubProfile');
    emitSubProfileChange('');
    dispatch(resetSubProfiles());
    try {
      const loadedSubProfiles = await dispatch(fetchSubProfiles({ profileId: value })).unwrap();
      console.log('Sub profiles fetched for selected profile:', loadedSubProfiles);
    } catch (error) {
      console.error('Error fetching sub-profiles:', error);
    }
  };

  const handleSubProfileChange = (subprofileId: string) => {
    setSelectedSubProfileId(subprofileId);
    localStorage.setItem('selectedSubProfile', subprofileId);
    emitSubProfileChange(subprofileId);
  };

  return (
    <div className="flex flex- gap-2">
      <Select value={selectedProfileId} onValueChange={handleProfileChange}>
        <SelectTrigger className="w-[350px] !rounded-button bg-white">
          <SelectValue placeholder="Select Target Profile" />
        </SelectTrigger>
        <SelectContent>
          {profilesOrDefault?.map((profile) => (
            <SelectItem
              key={profile._id}
              value={profile._id}
            >
              <div className="flex items-center">
                <i className="fas fa-crosshairs mr-2 text-gray-500"></i>
                <div>
                  <div className="font-medium text-gray-800 w-60">{profile.name}</div>
                  <div className="text-xs text-gray-500">{profile.target}</div>
                </div>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {subProfiles && subProfiles.length > 0 && (
        <Select value={selectedSubProfileId} onValueChange={handleSubProfileChange}>
          <SelectTrigger className="w-[350px] !rounded-button bg-white">
            <SelectValue placeholder="Select Sub Profile" />
          </SelectTrigger>
          <SelectContent>
            {subProfiles?.map((subProfile, index) => {
              if (!subProfile || !subProfile._id) {
                console.warn('Skipping invalid sub profile entry at index', index, subProfile);
                return null;
              }
              console.log('Rendering sub profile option:', subProfile);
              return (
                <SelectItem
                  key={subProfile._id}
                  value={subProfile._id}
                >
                  <div className="flex items-center">
                    <i className="fas fa-crosshairs mr-2 text-gray-500"></i>
                    <div>
                      <div className="font-medium text-gray-800 w-60">{subProfile.name}</div>
                    </div>
                  </div>
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>
      )}
    </div>
  );
};

export default ProfileSelector; 