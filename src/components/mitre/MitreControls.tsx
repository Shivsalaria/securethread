import React from 'react';
import { MitreProfile, StatusState, StatusType } from './types';
// import { Button } from '@/components/ui/button';
// import { useToast } from '@/components/ui/use-toast';

interface MitreControlsProps {
  profiles: MitreProfile[];
  currentProfile: string;
  disableActions: boolean;
  status: StatusState;
  statusIcons: Record<StatusType, string>;
  statusClasses: Record<StatusType, string>;
  onProfileChange: (profileName: string) => void;
  onSave?: () => void;
  onReset: () => void;
  onExport: () => void;
  onRefresh?: () => void;
  autoSaveActive?: boolean;
  showActionButtons?: boolean;
}

const MitreControls: React.FC<MitreControlsProps> = ({
  // disableActions,
  // status,
  // statusIcons,
  // statusClasses,
  // onSave,
  // onRefresh,
  // autoSaveActive = true,
  // showActionButtons = true,
}) => {
  // const { toast } = useToast();

  // const handleSave = () => {
  //   if (onSave) {
  //     onSave();
  //     toast({
  //       title: 'Progress saved',
  //       description: 'Latest changes synced successfully.',
  //       duration: 3500,
  //     });
  //   }
  // };

  return (
    <div className="mb-0 absolute top-0 left-[1500px] right-0">
      {/* <div className="flex items-center gap-4 flex-wrap mt-6 pr-48">
        <div className="flex items-center gap-3 text-sm text-gray-400">
          <span className="text-gray-500">
            Auto-save: <span className="text-green-400">{autoSaveActive ? 'Active' : 'Paused'}</span>
          </span>
          <span className={statusClasses[status.type]}>
            {statusIcons[status.type]} {status.message}
          </span>
        </div>
      </div> */}

      {/* {showActionButtons && (
        <div className="absolute bottom-6 right-6 md:fixed z-40 flex flex-col gap-3 items-end">
          <div className="w-full  p-4 flex flex-col gap-3">
            {onSave && (
              <Button onClick={handleSave}
                disabled={disableActions} className="!rounded-button whitespace-nowrap bg-[#8d2ee1e9] hover:bg-[#4d38e8] text-white">
                <i className="fas fa-plus mr-2"></i>
                <span>Save progress</span>
              </Button>
            )}

            {onRefresh && (
              <Button onClick={onRefresh}
                disabled={disableActions} className="!rounded-button whitespace-nowrap bg-[#8d2ee1e9] hover:bg-[#4d38e8] text-white">
                <i className="fas fa-plus mr-2"></i>
                <span>Refresh view</span>
              </Button>
            )}
          </div>
        </div>
      )} */}
    </div>
  );
};

export default MitreControls;

