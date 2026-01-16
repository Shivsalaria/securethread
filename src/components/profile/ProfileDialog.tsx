import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { createProfile, createSubProfile } from '@/redux/asyncthunk/profile';
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store/store";
import { NewProfile } from '@/types/topbar';
import { SubProfileCreatePayload } from '@/redux/types/Profile';

interface ProfileDialogProps {
  showProfileDialog: boolean;
  setShowProfileDialog: (show: boolean) => void;
  newProfile: NewProfile; 
  setNewProfile: (profile: NewProfile) => void;
  onAddProfile: () => void;
}

export const ProfileDialog: React.FC<ProfileDialogProps> = ({
  showProfileDialog,
  setShowProfileDialog,
  newProfile,
  setNewProfile,
  onAddProfile
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const profiles = useSelector((state: RootState) => state.profile.profiles);
  const profilesArray = Array.isArray(profiles) ? profiles : [];
  const [isSubProfile, setIsSubProfile] = useState(false);

  const handleCreateProfile = async () => {
    try {
      if (!newProfile.name || !newProfile.target) {
        return;
      }

      const payload = {
        name: newProfile.name,
        target: newProfile.target,
        description: newProfile.description || "",
      };

      await dispatch(createProfile(payload));
      setShowProfileDialog(false);
      setNewProfile({ name: "", target: "", description: "", });
      setIsSubProfile(false);
      onAddProfile();
    } catch (error) {
      console.error('API call failed:', error);
    }
  };


  const handleCreateSubProfile = async () => {
    try {
      if (!newProfile.name || !newProfile.target || !newProfile.parentId) {
        return;
      }
      const selectedParentProfile = profilesArray.find(profile => profile._id === newProfile.parentId);
      if (!selectedParentProfile) {
        return;
      }
      const payload: SubProfileCreatePayload = {
        name: newProfile.name,
        target: newProfile.target,
        description: newProfile.description || "",
        profile: selectedParentProfile._id,
      };

      await dispatch(createSubProfile(payload));
      setShowProfileDialog(false);
      setNewProfile({ name: "", target: "", description: "", parentId: "" });
      setIsSubProfile(false);
      onAddProfile();
    } catch (error) {
      console.error('API call failed:', error);
    }
  };


  return (
    <Dialog open={showProfileDialog} onOpenChange={setShowProfileDialog}>
      <DialogTrigger asChild>
        <Button className="group flex items-center gap-2 rounded-sm border border-white/5 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500/20 hover:text-blue-300">
          New Profile
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-[#050f22] border-white/10 shadow-[0_25px_80px_rgba(2,8,23,0.85)]">
        <DialogHeader>
          <DialogTitle className="text-slate-100">Create New Target Profile</DialogTitle>
          <DialogDescription className="text-slate-400">
            Create a new profile or sub-profile to track security assessment for a specific target.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="flex items-center space-x-2 mb-4">
            <Label className="text-slate-200">Profile Type</Label>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <input
                  type="radio"
                  id="mainProfile"
                  checked={!isSubProfile}
                  onChange={() => setIsSubProfile(false)}
                  className="text-emerald-400 accent-emerald-400"
                />
                <Label htmlFor="mainProfile" className="text-slate-200">Main Profile</Label>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="radio"
                  id="subProfile"
                  checked={isSubProfile}
                  onChange={() => setIsSubProfile(true)}
                  className="text-emerald-400 accent-emerald-400"
                />
                <Label htmlFor="subProfile" className="text-slate-200">Sub Profile</Label>
              </div>
            </div>
          </div>

          {isSubProfile && (
            <div className="space-y-2">
              <Label className="text-slate-200">Parent Profile</Label>
              <Select 
                value={newProfile.parentId} 
                onValueChange={(value) => setNewProfile({ ...newProfile, parentId: value })}
              >
                <SelectTrigger className="w-full !rounded-button">
                  <SelectValue placeholder="Select Parent Profile" />
                </SelectTrigger>
                <SelectContent>
                  {profilesArray.map((profile) => (
                    <SelectItem key={profile._id} value={profile._id}>
                      {profile.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="space-y-2">
            <Label className="text-slate-200">Profile Name</Label>
            <Input
              placeholder="e.g. Production Environment"
              value={newProfile.name}
              onChange={(e) => setNewProfile({...newProfile, name: e.target.value})}
              className="bg-[#0b1a30]/95 border-white/10 text-slate-100 placeholder:text-slate-500 focus:border-emerald-400/40 focus:ring-emerald-400/40"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-slate-200">Target</Label>
            <Input
              placeholder="e.g. example.com"
              value={newProfile.target}
              onChange={(e) => setNewProfile({...newProfile, target: e.target.value})}
              className="bg-[#0b1a30]/95 border-white/10 text-slate-100 placeholder:text-slate-500 focus:border-emerald-400/40 focus:ring-emerald-400/40"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-slate-200">Description</Label>
            <Input
              placeholder="Brief description of the target"
              value={newProfile.description}
              onChange={(e) => setNewProfile({...newProfile, description: e.target.value})}
              className="bg-[#0b1a30]/95 border-white/10 text-slate-100 placeholder:text-slate-500 focus:border-emerald-400/40 focus:ring-emerald-400/40"
            />
          </div>
        </div>
        <DialogFooter>
          <Button 
            variant="outline" 
            onClick={() => {
              setShowProfileDialog(false);
              setIsSubProfile(false);
              setNewProfile({ name: "", target: "", description: "", parentId: "" });
            }} 
            className="!rounded-button whitespace-nowrap border-white/20 bg-transparent text-slate-200 hover:bg-white/10 hover:text-white"
          >
            Cancel
          </Button>
          <Button 
            onClick={isSubProfile ? handleCreateSubProfile : handleCreateProfile} 
            className="!rounded-button whitespace-nowrap bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-400/40"
          >
            Create Profile
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}; 