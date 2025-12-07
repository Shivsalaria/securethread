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
        className="h-9 w-9 rounded-full border border-red-400/30 bg-red-500/10 text-red-200 shadow-[0_4px_14px_rgba(248,113,113,0.25)] transition hover:border-red-300 hover:bg-red-500/25 hover:text-white"
        onClick={() => setShowDeleteModal(true)}
        title="Delete Profiles"
      >
        <i className="fas fa-trash text-current"></i>
      </Button>

      <Dialog open={showDeleteModal} onOpenChange={setShowDeleteModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Delete Profiles</DialogTitle>
            <DialogDescription>
              Select a profile to delete. This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-2 max-h-[60vh] overflow-y-auto">
            {profilesList.length === 0 && (
              <div className="px-4 py-2 text-gray-500 text-sm">No profiles</div>
            )}
            {profilesList.map((profile, index) => (
              index !== 0 && (
                <div key={profile._id} className="mb-2">
                  {/* Main Profile */}
                  <div className="flex items-center justify-between px-4 py-2 hover:bg-gray-50 rounded-md bg-gray-100 transition-colors duration-200">
                    <div className="flex items-center cursor-pointer" onClick={() => toggleFolder(profile._id)}>
                      <i className={`fas ${expandedFolders[profile._id] ? 'fa-chevron-down' : 'fa-chevron-right'} mr-2 text-gray-500 transition-transform duration-200`}></i>
                      <i className="fas fa-folder mr-2 text-yellow-500"></i>
                      <span className="font-medium text-gray-800">{profile.name}</span>
                    </div>
                    <Button 
                      className="rounded-full bg-white hover:bg-gray-200 transition-colors duration-200"
                      variant="destructive"
                      size="sm"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        onDeleteProfile(profile.name, e);
                        setShowDeleteModal(false);
                      }}
                    >
                      <i className="fas fa-trash text-red-500"></i>
                    </Button>
                  </div>
                  
                  {/* Sub Profiles */}
                  {profile.sub_profiles && profile.sub_profiles.length > 0 && expandedFolders[profile._id] && (
                    <div className="ml-6 mt-1 space-y-1">
                      {profile.sub_profiles.map((subProfile, idx) => {
                        if (!subProfile?._id || !subProfile?.name) {
                          console.warn('Skipping invalid sub profile entry in delete dropdown', idx, subProfile);
                          return null;
                        }
                        return (
                          <div
                            key={subProfile._id}
                            className="flex items-center justify-between px-4 py-2 hover:bg-gray-50 rounded-md transition-colors duration-200"
                          >
                            <div className="flex items-center">
                              <i className="fas fa-file mr-2 text-blue-500"></i>
                              <span className="font-medium text-gray-800">{subProfile.name}</span>
                            </div>
                            <Button 
                              className="rounded-full bg-white hover:bg-gray-200 transition-colors duration-200"
                              variant="destructive"
                              size="sm"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                onDeleteSubProfile(profile.name, subProfile.name, subProfile._id, e);
                                setShowDeleteModal(false);
                              }}
                            >
                              <i className="fas fa-trash text-red-500"></i>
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

          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => setShowDeleteModal(false)}
              className="transition-colors duration-200"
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