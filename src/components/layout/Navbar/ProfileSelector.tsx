import React, { useState, useEffect } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/redux/store/store';
import { setActiveProfile } from '@/redux/slices/profileSlice';
import { fetchSubProfiles } from '@/redux/asyncthunk/profile';
import { getAllSubProfileNotes } from '@/redux/asyncthunk/notes';

const ProfileSelector: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const profiles = useSelector((state: RootState) => state.profile.profiles) || [];
  const activeProfile = useSelector((state: RootState) => state.profile.activeProfile);
  const [selectedProfile, setSelectedProfile] = useState<string>('');
  const [selectedSubProfile, setSelectedSubProfile] = useState<string>('');

  useEffect(() => {
    // Load selected profile and subprofile from localStorage on component mount
    const savedProfile = localStorage.getItem('selectedProfile');
    const savedSubProfile = localStorage.getItem('selectedSubProfile');
    
    if (savedProfile) {
      setSelectedProfile(savedProfile);
      dispatch(setActiveProfile(savedProfile));
      dispatch(fetchSubProfiles(savedProfile));
    }
    
    if (savedSubProfile) {
      setSelectedSubProfile(savedSubProfile);
      dispatch(getAllSubProfileNotes(savedSubProfile));
    }
  }, [dispatch]);

  const handleProfileChange = async (value: string) => {
    setSelectedProfile(value);
    dispatch(setActiveProfile(value));
    localStorage.setItem('selectedProfile', value);
    setSelectedSubProfile('');
    localStorage.removeItem('selectedSubProfile');
    try {
      await dispatch(fetchSubProfiles(value));
    } catch (error) {
      console.error('Error fetching sub-profiles:', error);
    }
  };

  const handleSubProfileChange = async (subprofileId: string) => {
    setSelectedSubProfile(subprofileId);
    localStorage.setItem('selectedSubProfile', subprofileId);
    try {
      await dispatch(getAllSubProfileNotes(subprofileId));
    } catch (error) {
      console.error('Error fetching sub-profile notes:', error);
    }
  };

  const selectedProfileData = profiles?.find(p => p.name === selectedProfile);

  return (
    <div className="flex flex- gap-2">
      <Select value={selectedProfile || activeProfile || 'default'} onValueChange={handleProfileChange}>
        <SelectTrigger className="w-[350px] !rounded-button bg-white">
          <SelectValue placeholder="Select Target Profile" />
        </SelectTrigger>
        <SelectContent>
          {profiles?.map((profile) => (
            <SelectItem
              key={profile._id}
              value={profile.name}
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

      {selectedProfileData && selectedProfileData.sub_profiles?.length > 0 && (
        <Select value={selectedSubProfile} onValueChange={handleSubProfileChange}>
          <SelectTrigger className="w-[350px] !rounded-button bg-white">
            <SelectValue placeholder="Select Sub Profile" />
          </SelectTrigger>
          <SelectContent>
            {selectedProfileData.sub_profiles?.map((subProfile) => (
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
            ))}
          </SelectContent>
        </Select>
      )}
    </div>
  );
};

export default ProfileSelector; 