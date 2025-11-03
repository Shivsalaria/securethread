import React from 'react';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";

interface DeleteProfileDialogProps {
  showDeleteDialog: boolean;
  setShowDeleteDialog: (show: boolean) => void;
  profileToDelete: string;
  onConfirmDelete: () => void;
}

const DeleteProfileDialog: React.FC<DeleteProfileDialogProps> = ({
  showDeleteDialog,
  setShowDeleteDialog,
  profileToDelete,
  onConfirmDelete
}) => {
  const isSubProfile = profileToDelete.includes(' > ');

  return (
    <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Delete {isSubProfile ? 'Sub Profile' : 'Profile'}</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete {isSubProfile ? 'the sub profile' : 'the profile'} "{profileToDelete}"? This action cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex justify-end space-x-2 mt-4">
          <Button 
            variant="outline" 
            onClick={() => setShowDeleteDialog(false)} 
            className="!rounded-button whitespace-nowrap"
          >
            Cancel
          </Button>
          <Button 
            onClick={onConfirmDelete} 
            className="!rounded-button whitespace-nowrap bg-red-500 hover:bg-red-600 text-white"
          >
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteProfileDialog; 