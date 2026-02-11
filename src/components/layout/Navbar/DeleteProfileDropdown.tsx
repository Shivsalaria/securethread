import { useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store/store';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface DeleteProfileDropdownProps {
  onDeleteProfile: (profileName: string, e: React.MouseEvent) => void;
  onDeleteSubProfile: (
    profileName: string,
    subProfileName: string,
    subProfileId: string,
    e: React.MouseEvent
  ) => void;
}

const DeleteProfileDropdown: React.FC<DeleteProfileDropdownProps> = ({ onDeleteProfile, onDeleteSubProfile }) => {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [expandedFolders, setExpandedFolders] = useState<{ [key: string]: boolean }>({});
  const profiles = useSelector((state: RootState) => state.profile.profiles);
  const profilesList = Array.isArray(profiles) ? profiles : (profiles ? [profiles] : []);

  const toggleFolder = (profileId: string) => {
    setExpandedFolders(prev => ({
      ...prev,
      [profileId]: !prev[profileId]
    }));
  };

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="h-9 w-9 rounded-full border border-white/5 text-red-200 shadow-[0_4px_14px_rgba(248,113,113,0.25)] transition hover:border-red-300 hover:bg-red-500/25 hover:text-white"
        onClick={() => setShowDeleteModal(true)}
        title="Delete Profiles"
      >
        <i className="fas fa-trash text-current"></i>
      </Button>

      <Dialog open={showDeleteModal} onOpenChange={setShowDeleteModal}>
        <DialogContent className="sm:max-w-md border-2 border-red-500/20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 backdrop-blur-xl shadow-2xl shadow-red-500/10 dark:border-red-500/30">
          <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-red-500/5 via-transparent to-orange-500/5 pointer-events-none" />
          <DialogHeader className="relative">
            <div className="flex items-center gap-3 mb-1">
              <div className="p-1 rounded-xl bg-gradient-to-br from-red-500/20 to-orange-500/20 border border-red-500/30 shadow-lg shadow-red-500/20">
                <i className="fas fa-trash text-red-400 text-lg p-2"></i>
              </div>
              <DialogTitle className="text-xl font-bold text-white dark:text-slate-100">
                Delete Profiles
              </DialogTitle>
            </div>
            <DialogDescription className="text-slate-400 dark:text-slate-400 text-sm">
              Select a profile to delete. This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-2 max-h-[60vh] overflow-y-auto relative">
            {profilesList.length === 0 && (
              <div className="px-4 py-3 text-slate-500 dark:text-slate-500 text-sm rounded-lg bg-slate-800/30 dark:bg-slate-800/30 border border-slate-700/50">
                No profiles to delete
              </div>
            )}
            {profilesList.map((profile, index) => (
              index !== 0 && (
                <div key={profile._id} className="mb-2">
                  {/* Main Profile */}
                  <div className="flex items-center justify-between px-4 py-2.5 rounded-lg bg-slate-800/50 dark:bg-slate-800/50 hover:bg-slate-700/60 dark:hover:bg-slate-700/60 border border-slate-700/40 dark:border-slate-600/40 transition-all duration-200 group">
                    <div className="flex items-center cursor-pointer flex-1 min-w-0" onClick={() => toggleFolder(profile._id)}>
                      <i className={`fas ${expandedFolders[profile._id] ? 'fa-chevron-down' : 'fa-chevron-right'} mr-2.5 text-slate-400 dark:text-slate-400 transition-transform duration-200 flex-shrink-0`}></i>
                      <i className="fas fa-folder mr-2.5 text-amber-400 dark:text-amber-400 flex-shrink-0"></i>
                      <span className="font-medium text-slate-200 dark:text-slate-200 truncate">{profile.name}</span>
                    </div>
                    <Button 
                      className="rounded-full bg-slate-700/60 dark:bg-slate-700/60 hover:bg-red-500/30 dark:hover:bg-red-500/30 border border-slate-600/50 hover:border-red-500/50 transition-all duration-200 flex-shrink-0 ml-2 group-hover:scale-105"
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        onDeleteProfile(profile.name, e);
                        setShowDeleteModal(false);
                      }}
                    >
                      <i className="fas fa-trash text-red-400 dark:text-red-400"></i>
                    </Button>
                  </div>
                  
                  {/* Sub Profiles */}
                  {profile.sub_profiles && profile.sub_profiles.length > 0 && expandedFolders[profile._id] && (
                    <div className="ml-6 mt-1.5 space-y-1 border-l-2 border-slate-600/50 dark:border-slate-600/50 pl-3">
                      {profile.sub_profiles.map((subProfile, idx) => {
                        if (!subProfile?._id || !subProfile?.name) {
                          console.warn('Skipping invalid sub profile entry in delete dropdown', idx, subProfile);
                          return null;
                        }
                        return (
                          <div
                            key={subProfile._id}
                            className="flex items-center justify-between px-3 py-2 rounded-md bg-slate-800/30 dark:bg-slate-800/30 hover:bg-slate-700/50 dark:hover:bg-slate-700/50 border border-slate-700/30 dark:border-slate-600/30 transition-all duration-200 group"
                          >
                            <div className="flex items-center min-w-0 flex-1">
                              <i className="fas fa-file mr-2.5 text-sky-400 dark:text-sky-400 flex-shrink-0"></i>
                              <span className="font-medium text-slate-300 dark:text-slate-300 truncate">{subProfile.name}</span>
                            </div>
                            <Button 
                              className="rounded-full bg-slate-700/50 dark:bg-slate-700/50 hover:bg-red-500/30 dark:hover:bg-red-500/30 border border-slate-600/40 hover:border-red-500/50 transition-all duration-200 flex-shrink-0 ml-2 group-hover:scale-105"
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                onDeleteSubProfile(profile.name, subProfile.name, subProfile._id, e);
                                setShowDeleteModal(false);
                              }}
                            >
                              <i className="fas fa-trash text-red-400 dark:text-red-400"></i>
                            </Button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )
            ))}
          </div>

          <DialogFooter className="relative">
            <Button 
              variant="outline" 
              onClick={() => setShowDeleteModal(false)}
              className="h-10 border-2 border-slate-600/60 dark:border-slate-500/50 text-slate-200 dark:text-slate-200 hover:bg-slate-700/70 dark:hover:bg-slate-700/70 hover:border-slate-500/70 font-medium bg-slate-800/50 dark:bg-slate-800/50 transition-all duration-200"
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default DeleteProfileDropdown; 