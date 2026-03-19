import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

// Type definitions
type NewTerminalModalProps = {
  onSubmit: (name: string) => void;
  onCancel: () => void;
  defaultName?: string;
  existingSessionNames?: string[];
};

const NewTerminalModal: React.FC<NewTerminalModalProps> = ({
  onSubmit,
  onCancel,
  defaultName,
  existingSessionNames = [],
}) => {
  // State for terminal name input (pre-filled from defaultName but still editable)
  const [terminalName, setTerminalName] = useState<string>(defaultName || '');

  const normalizedInput = terminalName.trim().toLowerCase();
  const hasDuplicateName = existingSessionNames.some(
    (name) => name.trim().toLowerCase() === normalizedInput,
  );
  const isSubmitDisabled = !terminalName.trim() || hasDuplicateName;

  // Handle form submission
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (isSubmitDisabled) return;
    // Pass terminal name to parent component
    onSubmit(terminalName.trim());
  };

  return (
    <Dialog open={true} onOpenChange={(open: boolean) => { if (!open) onCancel(); }}>
      <DialogContent className="bg-gray-900 text-gray-200 border-gray-600">
        <DialogHeader>
          <DialogTitle className="text-[#00ff00]">Create New Terminal Session</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <Input
            type="text"
            value={terminalName}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTerminalName(e.target.value)}
            placeholder="Enter a name for the terminal (e.g., kali-terminal-1)"
            autoFocus
            className="mb-5 bg-[#1a1a1a] border-gray-600 text-gray-200 placeholder:text-gray-500"
          />
          {hasDuplicateName && (
            <p className="-mt-3 mb-4 text-xs text-red-400">
              Session with this name already exists. Please choose a different name.
            </p>
          )}
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              className="bg-[#3a3a3a] hover:bg-[#454545] text-gray-200 border-gray-600"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitDisabled}
              className="bg-[#00aa00] hover:bg-[#00cc00] text-black font-semibold"
            >
              Create Terminal
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default NewTerminalModal;

