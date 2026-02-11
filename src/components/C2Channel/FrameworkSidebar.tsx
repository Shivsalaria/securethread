import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { C2Framework } from '@/redux/types/C2Framework';
import { Server, RefreshCw, Plus, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { FontAwesomeIcon } from './FontAwesomeIcon';

interface FrameworkSidebarProps {
  frameworks: C2Framework[];
  currentFramework: C2Framework | null;
  loading: boolean;
  onSelectFramework: (framework: C2Framework | null) => void;
  onInitializeFrameworks: () => void;
  onAddFramework: () => void;
  onDeleteFramework: (frameworkId: string) => void;
}

export const FrameworkSidebar: React.FC<FrameworkSidebarProps> = ({
  frameworks,
  currentFramework,
  loading,
  onSelectFramework,
  onInitializeFrameworks,
  onAddFramework,
  onDeleteFramework,
}) => {
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [frameworkToDelete, setFrameworkToDelete] = useState<C2Framework | null>(null);

  const handleDeleteClick = (e: React.MouseEvent, framework: C2Framework) => {
    e.stopPropagation();
    setFrameworkToDelete(framework);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (frameworkToDelete) {
      onDeleteFramework(frameworkToDelete._id);
      setDeleteDialogOpen(false);
      setFrameworkToDelete(null);
    }
  };

  const handleCancelDelete = () => {
    setDeleteDialogOpen(false);
    setFrameworkToDelete(null);
  };

  return (
    <div className="w-[280px] bg-[#0a0f1e] border-r border-cyan-500/20 flex flex-col overflow-hidden">
      <div className="p-5 border-b border-cyan-500/20">
        <h2 className="text-sm text-cyan-400 uppercase tracking-wider mb-4 font-bold flex items-center gap-2">
          <Server className="h-4 w-4" />
          C2 Frameworks
        </h2>
        <Button
          onClick={onInitializeFrameworks}
          disabled={loading}
          className="w-full bg-gradient-to-r from-cyan-500/20 to-blue-600/20 border border-cyan-500/40 text-cyan-300 hover:from-cyan-500/30 hover:to-blue-600/30 text-xs font-semibold h-9"
          size="sm"
        >
          <RefreshCw className={cn("h-3 w-3 mr-2", loading && "animate-spin")} />
          Initialize Frameworks
        </Button>
        <Button
          onClick={onAddFramework}
          className="w-full mt-2 bg-gradient-to-r from-cyan-500/30 to-blue-600/30 border border-cyan-500/40 text-cyan-300 hover:from-cyan-500/40 hover:to-blue-600/40 text-xs font-semibold h-9"
          size="sm"
        >
          <Plus className="h-3 w-3 mr-2" />
          Add Custom Framework
        </Button>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-2.5">
          {loading && frameworks.length === 0 ? (
            <div className="text-center py-8 text-cyan-400 text-sm">Loading frameworks...</div>
          ) : frameworks.length === 0 ? (
            <div className="text-center py-8 text-slate-500 text-xs">
              <p>No frameworks found.</p>
              <p className="mt-2">Click "Initialize Frameworks" to get started.</p>
            </div>
          ) : (
            frameworks.map((fw) => (
              <div
                key={fw._id}
                onClick={() =>
                  onSelectFramework(
                    currentFramework?._id === fw._id ? null : fw
                  )
                }
                className={cn(
                  "p-4 mb-2 rounded-lg cursor-pointer transition-all relative",
                  "bg-slate-900/60 border-2 border-transparent hover:border-cyan-500/30 hover:bg-slate-900/90",
                  currentFramework?._id === fw._id &&
                    "bg-cyan-500/10 border-cyan-500 shadow-[0_0_20px_rgba(34,211,238,0.2)]"
                )}
              >
                <h3 className="text-sm text-slate-100 font-semibold mb-1.5 flex items-center gap-2">
                  <FontAwesomeIcon icon={fw.icon || ''} className="text-cyan-400" />
                  {fw.name}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                  {fw.description}
                </p>
                <span
                  className={cn(
                    "absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded",
                    fw.isCustom
                      ? "bg-cyan-500/20 text-cyan-400"
                      : "bg-slate-700/50 text-slate-400"
                  )}
                >
                  {fw.isCustom ? 'CUSTOM' : 'BUILT-IN'}
                </span>
                <button
                  onClick={(e) => handleDeleteClick(e, fw)}
                  className="absolute bottom-3 right-3 p-1.5 rounded hover:bg-red-500/20 transition-colors group"
                  title="Delete framework"
                >
                  <Trash2 className="h-3.5 w-3.5 text-red-500 group-hover:text-red-400" />
                </button>
              </div>
            ))
          )}
        </div>
      </ScrollArea>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="sm:max-w-md bg-slate-900 border-cyan-500/20">
          <DialogHeader>
            <DialogTitle className="text-slate-100">Delete Framework</DialogTitle>
            <DialogDescription className="text-slate-400">
              Are you sure you want to delete this framework? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          {frameworkToDelete && (
            <div className="py-4 px-2 bg-slate-800/50 rounded-lg border border-slate-700/50">
              <div className="flex items-center gap-2">
                <FontAwesomeIcon icon={frameworkToDelete.icon || ''} className="text-cyan-400" />
                <span className="text-slate-200 font-semibold">{frameworkToDelete.name}</span>
              </div>
            </div>
          )}
          <DialogFooter className="flex justify-end space-x-2 mt-4">
            <Button
              variant="outline"
              onClick={handleCancelDelete}
              className="!rounded-button whitespace-nowrap border-slate-700 text-slate-300 hover:bg-slate-800"
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirmDelete}
              className="!rounded-button whitespace-nowrap bg-red-500 hover:bg-red-600 text-white"
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

