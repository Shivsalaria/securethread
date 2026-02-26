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
      <DialogContent className="sm:max-w-md bg-[#020617] border border-slate-800 text-slate-100 rounded-xl shadow-2xl">
        <DialogHeader className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-500/10 border border-red-500/30">
              <i className="fa-solid fa-triangle-exclamation text-red-400 text-sm" />
            </div>
            <div>
              <DialogTitle className="text-sm font-semibold tracking-tight">
                Delete {isSubProfile ? 'Sub Profile' : 'Profile'}
              </DialogTitle>
              <p className="mt-1 text-[11px] text-slate-400">
                This action is permanent and cannot be undone.
              </p>
            </div>
          </div>
          <DialogDescription className="mt-1 text-xs text-slate-300">
            Are you sure you want to delete {isSubProfile ? 'the sub profile' : 'the profile'}{' '}
            <span className="font-semibold text-slate-50">"{profileToDelete}"</span>?
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="mt-6 flex justify-end gap-2">
          <Button
            variant="outline"
            onClick={() => setShowDeleteDialog(false)}
            className="!rounded-button whitespace-nowrap border-slate-600 bg-slate-900/60 text-slate-200 hover:bg-slate-800 hover:border-slate-500"
          >
            Cancel
          </Button>
          <Button
            onClick={onConfirmDelete}
            className="!rounded-button whitespace-nowrap bg-red-600 hover:bg-red-500 text-white shadow-md shadow-red-900/40"
          >
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteProfileDialog; 