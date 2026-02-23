import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '@/redux/store/store';
import { fetchUsers, updateUser, deleteUser } from '@/modules/auth/redux/asyncthunk/admin';
import { registerUser } from '@/modules/auth/redux/asyncthunk/auth';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Plus, Pencil, Trash2, CheckCircle2, AlertCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { AuthUser } from '@/modules/auth/redux/types/Auth';
import type { TabType } from './index';
import authSocketService from '@/modules/auth/services/socketService';

interface UsersManagementProps {
  activeTab?: TabType;
  onTabChange?: (tab: TabType) => void;
}

export const UsersManagement: React.FC<UsersManagementProps> = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user: currentUser, token } = useSelector((state: RootState) => state.auth);
  const { users, loading } = useSelector((state: RootState) => state.admin);

  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<AuthUser | null>(null);
  const [onlineUsers, setOnlineUsers] = useState<Set<string>>(new Set());

  const [createForm, setCreateForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    role: 'MEMBER' as 'MEMBER' | 'ADMIN',
  });

  const [editForm, setEditForm] = useState({
    firstName: '',
    lastName: '',
    role: 'MEMBER' as 'MEMBER' | 'ADMIN',
    isActive: true,
  });

  useEffect(() => {
    // Only fetch if users are not already in Redux (caching)
    if (users.length === 0) {
      dispatch(fetchUsers(100));
    }
  }, [dispatch, users.length]);

  // Socket.io connection for online/offline status
  useEffect(() => {
    if (!token || !currentUser) return;

    // Only connect for admin users
    if (currentUser.role !== 'ADMIN' && currentUser.role !== 'SUPER_ADMIN') {
      return;
    }

    // console.log('🔌 Connecting to auth socket for user presence...');
    const socket = authSocketService.connect(token);

    if (!socket) {
      // console.error('❌ Failed to connect auth socket');
      return;
    }

    // Listen to online users list
    const handleOnlineUsersList = (data: { users: Array<{ userId: string }> }) => {
      console.log('📋 Online users list received:', data);
      const userIds = new Set<string>();
      if (data.users && Array.isArray(data.users)) {
        data.users.forEach(u => userIds.add(u.userId));
      }
      setOnlineUsers(userIds);
    };

    // Listen to user online event
    const handleUserOnline = (data: { userId: string }) => {
      console.log('🟢 User came online:', data);
      setOnlineUsers(prev => new Set([...prev, data.userId]));
    };

    // Listen to user offline event
    const handleUserOffline = (data: { userId: string }) => {
      // console.log('🔴 User went offline:', data);
      setOnlineUsers(prev => {
        const newSet = new Set(prev);
        newSet.delete(data.userId);
        return newSet;
      });
    };

    // Register event listeners using the service methods
    authSocketService.on('online-users-list', handleOnlineUsersList);
    authSocketService.on('user-online', handleUserOnline);
    authSocketService.on('user-offline', handleUserOffline);

    // Cleanup on unmount
    return () => {
      // console.log('🧹 Cleaning up auth socket listeners...');
      authSocketService.off('online-users-list', handleOnlineUsersList);
      authSocketService.off('user-online', handleUserOnline);
      authSocketService.off('user-offline', handleUserOffline);
      authSocketService.disconnect();
    };
  }, [token, currentUser]);

  const handleCreateUser = async () => {
    if (!currentUser?.organizationId || !currentUser?.licenseId) return;

    await dispatch(
      registerUser({
        ...createForm,
        organizationId: currentUser.organizationId,
        licenseId: currentUser.licenseId,
        password: 'temp', // Backend will generate temp password
      })
    );

    setCreateDialogOpen(false);
    setCreateForm({ firstName: '', lastName: '', email: '', role: 'MEMBER' });
    dispatch(fetchUsers(100));
  };

  const handleEditUser = async () => {
    if (!selectedUser) return;

    await dispatch(
      updateUser({
        userId: selectedUser.id,
        updateData: editForm,
      })
    );

    setEditDialogOpen(false);
    setSelectedUser(null);
  };

  const handleDeleteUser = async () => {
    if (!selectedUser) return;

    await dispatch(deleteUser(selectedUser.id));
    setDeleteDialogOpen(false);
    setSelectedUser(null);
  };

  const openEditDialog = (user: AuthUser) => {
    setSelectedUser(user);
    setEditForm({
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role as 'MEMBER' | 'ADMIN',
      isActive: user.isActive,
    });
    setEditDialogOpen(true);
  };

  const openDeleteDialog = (user: AuthUser) => {
    setSelectedUser(user);
    setDeleteDialogOpen(true);
  };

  return (
    <div className="w-full bg-transparent">
      <div className="w-full mx-auto p-2 md:p-4 space-y-4">
        {/* Header */}
        <div className="relative">
          <div className="relative flex flex-col md:flex-row md:justify-between md:items-center gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-lg shadow-green-500/30">
                  <Plus className="w-4 h-4 md:w-5 md:h-5 text-white" />
                </div>
                {users.length > 0 && (
                  <Badge className="bg-green-500/30 text-green-300 border-green-500/50 px-2 py-1 text-xs font-semibold">
                    {users.filter(u => onlineUsers.has(u.id)).length} Online
                  </Badge>
                )}
              </div>
              <h1 className="text-xl md:text-2xl font-bold text-slate-50 tracking-tight">
                User Management
              </h1>
              <p className="text-xs md:text-sm text-slate-300 mt-1">
                Manage team members, assign roles, and monitor user activity in real-time.
              </p>
            </div>

            <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white shadow-lg hover:shadow-xl transition-all text-sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Create User
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-gradient-to-br from-slate-900 via-slate-900/95 to-slate-950 border border-slate-800 shadow-2xl">
                <DialogHeader>
                  <DialogTitle className="text-lg md:text-xl font-bold text-slate-50">
                    Create New User
                  </DialogTitle>
                  <DialogDescription className="text-xs md:text-sm text-slate-300/90">
                    Add a new member to your organization. A temporary password will be generated.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="text-slate-200 text-xs md:text-sm">
                        First Name
                      </Label>
                      <Input
                        id="firstName"
                        value={createForm.firstName}
                        onChange={(e) =>
                          setCreateForm({ ...createForm, firstName: e.target.value })
                        }
                        placeholder="John"
                        className="bg-slate-900/60 border-slate-700 text-slate-50 placeholder:text-slate-500 focus:border-emerald-500/60 focus:ring-emerald-500/30"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName" className="text-slate-200 text-xs md:text-sm">
                        Last Name
                      </Label>
                      <Input
                        id="lastName"
                        value={createForm.lastName}
                        onChange={(e) =>
                          setCreateForm({ ...createForm, lastName: e.target.value })
                        }
                        placeholder="Doe"
                        className="bg-slate-900/60 border-slate-700 text-slate-50 placeholder:text-slate-500 focus:border-emerald-500/60 focus:ring-emerald-500/30"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-slate-200 text-xs md:text-sm">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={createForm.email}
                      onChange={(e) => setCreateForm({ ...createForm, email: e.target.value })}
                      placeholder="john.doe@company.com"
                      className="bg-slate-900/60 border-slate-700 text-slate-50 placeholder:text-slate-500 focus:border-emerald-500/60 focus:ring-emerald-500/30"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="role" className="text-slate-200 text-xs md:text-sm">
                      Role
                    </Label>
                    <Select
                      value={createForm.role}
                      onValueChange={(value: 'MEMBER' | 'ADMIN') =>
                        setCreateForm({ ...createForm, role: value })
                      }
                    >
                      <SelectTrigger className="bg-slate-900/60 border-slate-700 text-slate-50 focus:border-emerald-500/60 focus:ring-emerald-500/30">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-900 border-slate-800 text-slate-50">
                        <SelectItem value="MEMBER">Member</SelectItem>
                        <SelectItem value="ADMIN">Admin</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button
                    variant="outline"
                    onClick={() => setCreateDialogOpen(false)}
                    className="border-slate-700 text-slate-200 bg-red-500 hover:bg-red-600 hover:text-white"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleCreateUser}
                    className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white shadow-lg shadow-emerald-500/30"
                  >
                    Create User
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Users Table */}
        <Card className="border border-slate-700/70 shadow-xl overflow-hidden bg-[#1d1d26]">
          <div className="bg-slate-900/60 p-4 md:p-6 border-b border-slate-700/70">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg md:text-xl font-bold text-slate-50">Team Members</h2>
                <p className="text-xs md:text-sm text-slate-300 mt-1">
                  {users.length} {users.length === 1 ? 'member' : 'members'} total
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-green-500/30 text-green-300 border-green-500/50 px-2 py-1 text-xs font-semibold">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-1.5"></div>
                  {users.filter(u => onlineUsers.has(u.id)).length} Online
                </Badge>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-700/50">
              <thead className="bg-slate-900/40">
                <tr>
                  <th className="px-4 md:px-6 py-3 md:py-4 text-left text-xs font-bold text-slate-300 uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-4 md:px-6 py-3 md:py-4 text-left text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Role
                  </th>
                  <th className="px-4 md:px-6 py-3 md:py-4 text-left text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="relative px-4 md:px-6 py-3 md:py-4">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="bg-[#1d1d26] divide-y divide-slate-700/50">
                {loading ? (
                  <tr>
                    <td colSpan={4} className="p-8 md:p-16">
                      <div className="flex flex-col items-center justify-center space-y-4">
                        <div className="w-10 h-10 md:w-12 md:h-12 border-4 border-green-500/30 border-t-green-500 rounded-full animate-spin"></div>
                        <p className="text-slate-400 font-medium text-sm">Loading users...</p>
                      </div>
                    </td>
                  </tr>
                ) : users.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-8 md:p-16">
                      <div className="flex flex-col items-center justify-center space-y-3">
                        <div className="p-4 bg-slate-800/50 rounded-full border border-slate-700/50">
                          <Plus className="w-6 h-6 md:w-8 md:h-8 text-slate-400" />
                        </div>
                        <p className="text-slate-300 font-medium text-sm">No users found</p>
                        <p className="text-xs text-slate-400">Create your first team member</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  users.map((user) => (
                    <tr key={user.id} className="hover:bg-slate-800/50 transition-all duration-200 group border-b border-slate-700/50">
                      <td className="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3 md:gap-4">
                          <div className="relative">
                            <div className="flex-shrink-0 h-10 w-10 md:h-12 md:w-12 rounded-full bg-gradient-to-br from-green-500/30 to-green-600/30 flex items-center justify-center text-sm md:text-base font-bold text-green-300 border-2 border-green-500/50 shadow-md">
                              {user.firstName[0]}
                              {user.lastName[0]}
                            </div>
                            {onlineUsers.has(user.id) && (
                              <div className="absolute -bottom-1 -right-1 w-3 h-3 md:w-4 md:h-4 bg-green-500 rounded-full border-2 border-[#1d1d26] animate-pulse"></div>
                            )}
                          </div>
                          <div>
                            <div className="text-xs md:text-sm font-bold text-slate-50 group-hover:text-green-400 transition-colors">
                              {user.firstName} {user.lastName}
                            </div>
                            <div className="text-xs md:text-sm text-slate-400">{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap">
                        <Badge
                          variant={user.role === 'ADMIN' ? 'default' : 'secondary'}
                          className={
                            user.role === 'ADMIN'
                              ? 'bg-purple-500/30 text-purple-300 border-purple-500/50 hover:bg-purple-500/40 text-xs'
                              : 'bg-slate-700/50 text-slate-300 border-slate-600/50 hover:bg-slate-700/60 text-xs'
                          }
                        >
                          {user.role}
                        </Badge>
                      </td>
                      <td className="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2 flex-wrap">
                          <Badge
                            variant={user.isActive ? 'default' : 'destructive'}
                            className={
                              user.isActive
                                ? 'bg-green-500/30 text-green-300 border-green-500/50 hover:bg-green-500/40 text-xs'
                                : 'bg-red-500/30 text-red-300 border-red-500/50 hover:bg-red-500/40 text-xs'
                            }
                          >
                            {user.isActive ? '✓ Active' : '✗ Inactive'}
                          </Badge>
                          {onlineUsers.has(user.id) ? (
                            <Badge
                              variant="default"
                              className="bg-blue-500/30 text-blue-300 border-blue-500/50 hover:bg-blue-500/40 text-xs"
                            >
                              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full inline-block mr-1 animate-pulse"></span>
                              Online
                            </Badge>
                          ) : (
                            <Badge
                              variant="secondary"
                              className="bg-slate-700/50 text-slate-400 border-slate-600/50 hover:bg-slate-700/60 text-xs"
                            >
                              <span className="w-1.5 h-1.5 bg-slate-500 rounded-full inline-block mr-1"></span>
                              Offline
                            </Badge>
                          )}
                        </div>
                      </td>
                      <td className="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end gap-1.5 md:gap-2 opacity-0 group-hover:opacity-100 transition-all duration-200">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => openEditDialog(user)}
                            className="hover:bg-blue-500/20 hover:border-blue-500/50 hover:text-blue-300 transition-all border-slate-700/70 text-slate-300 bg-slate-800/50 text-xs h-7 md:h-8"
                          >
                            <Pencil className="w-3 h-3 md:w-4 md:h-4 mr-1" />
                            Edit
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => openDeleteDialog(user)}
                            className="hover:bg-red-500/20 hover:border-red-500/50 hover:text-red-300 transition-all border-slate-700/70 text-slate-300 bg-slate-800/50 text-xs h-7 md:h-8"
                          >
                            <Trash2 className="w-3 h-3 md:w-4 md:h-4 mr-1" />
                            Delete
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Edit Dialog */}
        <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
          <DialogContent className="bg-gradient-to-br from-slate-900 via-slate-900/95 to-slate-950 border-slate-800 shadow-2xl">
            <DialogHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-blue-500/20 rounded-lg border border-blue-500/30">
                  <Pencil className="w-5 h-5 text-blue-400" />
                </div>
                <DialogTitle className="text-2xl font-bold text-white">Edit User</DialogTitle>
              </div>
              <DialogDescription className="text-gray-400">
                Update user information and permissions.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-5 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-firstName" className="text-slate-200 font-medium">First Name</Label>
                  <Input
                    id="edit-firstName"
                    value={editForm.firstName}
                    onChange={(e) => setEditForm({ ...editForm, firstName: e.target.value })}
                    className="bg-slate-900/60 border-slate-700 text-slate-50 placeholder:text-slate-500 focus:border-blue-500/50 focus:ring-blue-500/20"
                    placeholder="First name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-lastName" className="text-slate-200 font-medium">Last Name</Label>
                  <Input
                    id="edit-lastName"
                    value={editForm.lastName}
                    onChange={(e) => setEditForm({ ...editForm, lastName: e.target.value })}
                    className="bg-slate-900/60 border-slate-700 text-slate-50 placeholder:text-slate-500 focus:border-blue-500/50 focus:ring-blue-500/20"
                    placeholder="Last name"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-role" className="text-slate-200 font-medium">Role</Label>
                <Select
                  value={editForm.role}
                  onValueChange={(value: 'MEMBER' | 'ADMIN') =>
                    setEditForm({ ...editForm, role: value })
                  }
                >
                  <SelectTrigger className="bg-slate-900/60 border-slate-700 text-slate-50 focus:border-blue-500/50 focus:ring-blue-500/20">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-900 border-slate-700">
                    <SelectItem value="MEMBER" className="text-slate-50 focus:bg-slate-800 focus:text-white">Member</SelectItem>
                    <SelectItem value="ADMIN" className="text-slate-50 focus:bg-slate-800 focus:text-white">Admin</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-status" className="text-slate-200 font-medium">Status</Label>
                <Select
                  value={editForm.isActive ? 'active' : 'inactive'}
                  onValueChange={(value: 'active' | 'inactive') =>
                    setEditForm({ ...editForm, isActive: value === 'active' })
                  }
                >
                  <SelectTrigger className="bg-slate-900/60 border-slate-700 text-slate-50 focus:border-blue-500/50 focus:ring-blue-500/20">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-900 border-slate-700">
                    <SelectItem value="active" className="text-slate-50 focus:bg-slate-800 focus:text-white">
                      Active
                    </SelectItem>
                    <SelectItem value="inactive" className="text-slate-50 focus:bg-slate-800 focus:text-white">
                      Inactive (Suspended)
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button 
                variant="outline" 
                onClick={() => setEditDialogOpen(false)}
                className="border-slate-700 text-slate-300 bg-red-500 hover:bg-red-600 hover:text-white"
              >
                Cancel
              </Button>
              <Button 
                onClick={handleEditUser}
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg shadow-blue-500/30"
              >
                <CheckCircle2 className="mr-2 h-4 w-4" />
                Save Changes
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
          <AlertDialogContent className="bg-gradient-to-br from-slate-900 via-slate-900/95 to-slate-950 border-slate-800 shadow-2xl">
            <AlertDialogHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-red-500/20 rounded-lg border border-red-500/30">
                  <AlertCircle className="w-5 h-5 text-red-400" />
                </div>
                <AlertDialogTitle className="text-2xl font-bold text-white">Are you sure?</AlertDialogTitle>
              </div>
              <AlertDialogDescription className="text-gray-400">
                This action cannot be undone. This will permanently delete the user account for{' '}
                <strong className="text-red-400 font-semibold">
                  {selectedUser?.firstName} {selectedUser?.lastName}
                </strong>
                .
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="border-slate-700 text-slate-300 bg-red-500 hover:bg-red-600 hover:text-white">
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction 
                onClick={handleDeleteUser} 
                className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white shadow-lg shadow-red-500/30"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete User
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
};

