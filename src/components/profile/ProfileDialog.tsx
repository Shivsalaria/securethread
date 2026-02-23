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
        <Button className="group flex items-center border border-white/10 bg-[#1e293b]/90 pt-3 pb-2.5  text-sm font-semibold text-slate-100 hover:bg-[#1e293b] hover:border-emerald-500/30 hover:text-emerald-300 tracking-wide transition-colors duration-200">
          Create Profile
        </Button>
      </DialogTrigger>
      <DialogContent className=" border-2 border-emerald-500/20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 backdrop-blur-xl shadow-2xl shadow-emerald-500/10 dark:border-emerald-500/30">
        <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-emerald-500/5 via-transparent to-teal-500/5 pointer-events-none" />
        <DialogHeader className="relative">
          <div className="flex items-center gap-3 mb-1">
            <div className="p-1 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 shadow-lg shadow-emerald-500/20">
              <i className="fas fa-plus text-emerald-400 text-lg p-2"></i>
            </div>
            <DialogTitle className="text-xl font-bold text-white dark:text-slate-100">
              Create New Target Profile
            </DialogTitle>
          </div>
          <DialogDescription className="text-slate-400 dark:text-slate-400 text-sm">
            Create a new profile or sub-profile to track security assessment for a specific target.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4 relative">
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
                <SelectTrigger className="w-full !rounded-button bg-slate-800/50 border-slate-600/50 text-slate-100">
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
              className="bg-slate-800/50 border-slate-600/50 text-slate-100 placeholder:text-slate-500 focus:border-emerald-400/40 focus:ring-emerald-400/40"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-slate-200">Target</Label>
            <Input
              placeholder="e.g. example.com"
              value={newProfile.target}
              onChange={(e) => setNewProfile({...newProfile, target: e.target.value})}
              className="bg-slate-800/50 border-slate-600/50 text-slate-100 placeholder:text-slate-500 focus:border-emerald-400/40 focus:ring-emerald-400/40"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-slate-200">Description</Label>
            <Input
              placeholder="Brief description of the target"
              value={newProfile.description}
              onChange={(e) => setNewProfile({...newProfile, description: e.target.value})}
              className="bg-slate-800/50 border-slate-600/50 text-slate-100 placeholder:text-slate-500 focus:border-emerald-400/40 focus:ring-emerald-400/40"
            />
          </div>
        </div>
        <DialogFooter className="relative">
          <Button 
            variant="outline" 
            onClick={() => {
              setShowProfileDialog(false);
              setIsSubProfile(false);
              setNewProfile({ name: "", target: "", description: "", parentId: "" });
            }} 
            className="h-10 !rounded-button whitespace-nowrap border-2 border-slate-600/60 dark:border-slate-500/50 text-slate-200 dark:text-slate-200 hover:bg-slate-700/70 dark:hover:bg-slate-700/70 hover:border-slate-500/70 font-medium bg-slate-800/50 dark:bg-slate-800/50 transition-all duration-200"
          >
            Cancel
          </Button>
          <Button 
            onClick={isSubProfile ? handleCreateSubProfile : handleCreateProfile} 
            className="h-10 !rounded-button whitespace-nowrap bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border-2 border-emerald-400/40 hover:border-emerald-400/60 font-medium transition-all duration-200"
          >
            Create Profile
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}; 