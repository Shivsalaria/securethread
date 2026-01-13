import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { PlusCircle } from 'lucide-react';

interface AddFrameworkDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: {
    name: string;
    description: string;
    beaconName: string;
    icon: string;
    channels: string;
  }) => void;
  loading?: boolean;
}

export const AddFrameworkDialog: React.FC<AddFrameworkDialogProps> = ({
  open,
  onOpenChange,
  onSubmit,
  loading,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    beaconName: '',
    icon: 'fas fa-terminal',
    channels: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.description || !formData.beaconName || !formData.channels) {
      return;
    }
    onSubmit(formData);
    setFormData({
      name: '',
      description: '',
      beaconName: '',
      icon: 'fas fa-terminal',
      channels: '',
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-[#0f172a] border-cyan-500/30 text-slate-100 sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-cyan-400 flex items-center gap-2">
            <PlusCircle className="h-5 w-5" />
            Add Custom Framework
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-slate-300 text-xs uppercase tracking-wider">
                Framework Name
              </Label>
              <Input
                id="name"
                placeholder="e.g., Mythic"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-slate-900/80 border-slate-700 text-slate-100 placeholder:text-slate-500"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description" className="text-slate-300 text-xs uppercase tracking-wider">
                Description
              </Label>
              <Textarea
                id="description"
                placeholder="Describe this C2 framework..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="bg-slate-900/80 border-slate-700 text-slate-100 placeholder:text-slate-500 min-h-[80px]"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="beaconName" className="text-slate-300 text-xs uppercase tracking-wider">
                Agent Name
              </Label>
              <Input
                id="beaconName"
                placeholder="e.g., Agent, Payload, Implant"
                value={formData.beaconName}
                onChange={(e) => setFormData({ ...formData, beaconName: e.target.value })}
                className="bg-slate-900/80 border-slate-700 text-slate-100 placeholder:text-slate-500"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="icon" className="text-slate-300 text-xs uppercase tracking-wider">
                Icon (Font Awesome class)
              </Label>
              <Input
                id="icon"
                placeholder="e.g., fas fa-terminal"
                value={formData.icon}
                onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                className="bg-slate-900/80 border-slate-700 text-slate-100 placeholder:text-slate-500"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="channels" className="text-slate-300 text-xs uppercase tracking-wider">
                Communication Channels (comma-separated)
              </Label>
              <Input
                id="channels"
                placeholder="e.g., HTTP(S), DNS, TCP"
                value={formData.channels}
                onChange={(e) => setFormData({ ...formData, channels: e.target.value })}
                className="bg-slate-900/80 border-slate-700 text-slate-100 placeholder:text-slate-500"
                required
              />
              <p className="text-xs text-slate-500">Separate multiple channels with commas</p>
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="bg-slate-800/50 border-slate-700 text-slate-300 hover:bg-slate-700/50"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-600 hover:to-blue-700 font-semibold"
            >
              {loading ? 'Creating...' : 'Create Framework'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

