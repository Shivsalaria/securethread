import React, { useRef, useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';

interface DeleteProfileDropdownProps {
  onDeleteProfile: (profileName: string, e: React.MouseEvent) => void;
}

const DeleteProfileDropdown: React.FC<DeleteProfileDropdownProps> = ({ onDeleteProfile }) => {
  const [showDeleteDropdown, setShowDeleteDropdown] = useState(false);
  const deleteDropdownRef = useRef<HTMLDivElement>(null);
  const profiles = useSelector((state: RootState) => state.profile.profiles);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (deleteDropdownRef.current && !deleteDropdownRef.current.contains(event.target as Node)) {
        setShowDeleteDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={deleteDropdownRef}>
      <button
        className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
        onClick={() => setShowDeleteDropdown((prev) => !prev)}
        title="Delete Profiles"
      >
        <i className="fas fa-trash text-red-500"></i>
      </button>
      {showDeleteDropdown && (
        <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded shadow-lg z-50">
          <div className="py-2">
            {profiles?.length === 0 && (
              <div className="px-4 py-2 text-gray-500 text-sm">No profiles</div>
            )}
            {profiles?.map((profile, index) => (
              index !== 0 && (
                <div
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onDeleteProfile(profile.name, e);
                  }}
                  key={profile._id} 
                  className="flex items-center justify-between px-4 py-2 hover:bg-gray-50"
                >
                  <div className="flex items-center">
                    <i className="fas fa-crosshairs mr-2 text-gray-500"></i>
                    <span className="font-medium text-gray-800">{profile.name}</span>
                  </div>
                  <button
                    className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
                    title={`Delete ${profile.name}`}
                  >
                    <i className="fas fa-trash text-red-500"></i>
                  </button>
                </div>
              )
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DeleteProfileDropdown; 