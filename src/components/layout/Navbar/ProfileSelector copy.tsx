import React, { useState } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/store/store';
import { setActiveProfile } from '@/store/slices/profileSlice';
import { fetchSubProfiles } from '@/actions/profileActions';
import { getAllSubProfileNotes } from '@/actions/notesActions';

const ProfileSelector: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const profiles = useSelector((state: RootState) => state.profile.profiles) || [];
  console.log(profiles);
  const activeProfile = useSelector((state: RootState) => state.profile.activeProfile);
  // const subProfiles = useSelector((state: RootState) => state.profile.subProfiles);
  // console.log(subProfiles);

  // const profiles = [
  //   {
  //     _id: "6821e691ae72d24d999ae3c8",
  //     name: "default",
  //     target: "example.com",
  //     description: "demo",
  //     notes: [],
  //     history: [],
  //     mds: ["6821ed2eae72d24d999ae525", "6821edb8ae72d24d999ae546"],
  //     sub_profiles: [
  //       {
  //         _id: "68236ae2444c16625d7348d7",
  //         name: "yyy",
  //         target: "yyy",
  //         description: "yyy",
  //         profile: "6821e691ae72d24d999ae3c8",
  //         __v: 0
  //       },
  //       {
  //         _id: "68236b78444c16625d7348fb",
  //         name: "wert",
  //         target: "rggvtg",
  //         description: "rgrgr",
  //         profile: "6821e691ae72d24d999ae3c8",
  //         __v: 0
  //       }
  //     ],
  //     __v: 2
  //   },
  //   {
  //     _id: "6822eb198ae7265998c74bae",
  //     name: "securethread",
  //     target: "www.securethread.io",
  //     description: "A cysber security compliance organization",
  //     notes: [
  //       "68239770444c16625d734e4a",
  //       "68239a20444c16625d734e9c",
  //       "68239ab2444c16625d734ea4"
  //     ],
  //     mds: [],
  //     sub_profiles: [
  //       {
  //         _id: "6822ff848ae7265998c74bb3",
  //         name: "attack surface mapping",
  //         target: "asmuser.securethread.io",
  //         description: "Attack surface mapping",
  //         profile: "6822eb198ae7265998c74bae",
  //         __v: 0,
  //         notes: ["682304ecc3ad3c7ae77489fe"]
  //       },
  //       {
  //         _id: "68234061444c16625d734647",
  //         name: "securethread",
  //         target: "vervrv",
  //         description: "vvvfv",
  //         profile: "6822eb198ae7265998c74bae",
  //         __v: 0
  //       },
  //       {
  //         _id: "68235024444c16625d73478d",
  //         name: "kio",
  //         target: "bb",
  //         description: "bb",
  //         profile: "6822eb198ae7265998c74bae",
  //         __v: 0
  //       }
  //     ],
  //     __v: 4,
  //     history: []
  //   },
  //   {
  //     _id: "68238b9f444c16625d734c03",
  //     name: "peoplemaketh",
  //     target: "Peoplemaketh.com",
  //     description: "hii",
  //     notes: ["682390ed444c16625d734d44"],
  //     history: [],
  //     mds: [],
  //     sub_profiles: [
  //       {
  //         _id: "68238bc6444c16625d734c15",
  //         name: "people1",
  //         target: "wertyuio",
  //         description: "fuiop",
  //         profile: "68238b9f444c16625d734c03",
  //         __v: 0
  //       },
  //       {
  //         _id: "68238bee444c16625d734c22",
  //         name: "people2",
  //         target: "kkk",
  //         description: "kkk",
  //         profile: "68238b9f444c16625d734c03",
  //         __v: 0
  //       },
  //       {
  //         _id: "68238e2a444c16625d734c9b",
  //         name: "helo 33",
  //         target: "ll",
  //         description: "ll",
  //         profile: "68238b9f444c16625d734c03",
  //         __v: 0
  //       },
  //       {
  //         _id: "68238ee5444c16625d734cf3",
  //         name: "we",
  //         target: "ghj",
  //         description: "ghjk",
  //         profile: "68238b9f444c16625d734c03",
  //         __v: 0
  //       }
  //     ],
  //     __v: 4
  //   }
  // ];
  


const [selectedProfile, setSelectedProfile] = useState<string>('');
const [selectedSubProfile, setSelectedSubProfile] = useState<string>('');

const handleProfileChange = async (value: string) => {
  setSelectedProfile(value);
  dispatch(setActiveProfile(value));
  localStorage.setItem('selectedProfile', value);
  // Reset sub-profile when main profile changes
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

const selectedProfileData = profiles.find(p => p.name === selectedProfile);

return (
  <div className="flex flex- gap-2">
    <Select value={activeProfile || 'default'} onValueChange={handleProfileChange}>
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
      <Select value={selectedSubProfile || ''} onValueChange={handleSubProfileChange}>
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