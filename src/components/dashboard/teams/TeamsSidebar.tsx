// import React from 'react';
// import { useSelector } from 'react-redux';
// import type { RootState } from '@/redux/store/store';
// import { 
//   LayoutDashboard, 
//   Users, 
//   FileText, 
//   User, 
//   Key
// } from 'lucide-react';

export type TabType = 'dashboard' | 'users' | 'audit-logs' | 'profile' | 'license';

// interface TeamsSidebarProps {
//   activeTab: TabType;
//   onTabChange: (tab: TabType) => void;
// }

// export const TeamsSidebar: React.FC<TeamsSidebarProps> = ({ activeTab, onTabChange }) => {
//   const { user } = useSelector((state: RootState) => state.auth);
  
//   const isAdmin = user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN';

//   const NavItem = ({ 
//     icon: Icon, 
//     label, 
//     tab, 
//     adminOnly = false 
//   }: { 
//     icon: any; 
//     label: string; 
//     tab: TabType; 
//     adminOnly?: boolean;
//   }) => {
//     if (adminOnly && !isAdmin) return null;
    
//     const active = activeTab === tab;
    
//     return (
//       <button
//         onClick={() => onTabChange(tab)}
//         className={`
//           w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-colors
//           ${active 
//             ? 'bg-primary-50 text-primary-700 font-semibold' 
//             : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
//           }
//         `}
//       >
//         <Icon className="w-5 h-5" />
//         {label}
//       </button>
//     );
//   };

//   return (
//     <div className="w-72 bg-white border-r border-gray-200 flex flex-col h-full shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-10">
//       {/* Header */}
//       <div className="p-6 border-b border-gray-100 flex items-center gap-3">
//         <div className="w-8 h-8 rounded bg-primary-600 flex items-center justify-center text-white font-bold">
//           R
//         </div>
//         <div>
//           <h2 className="text-xl font-bold text-gray-800 tracking-tight leading-none">
//             RTF Console
//           </h2>
//           <span className="text-[10px] uppercase font-bold text-primary-600 tracking-wider">
//             v1.0.0
//           </span>
//         </div>
//       </div>

//       {/* Navigation */}
//       <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
//         {/* MAIN Section */}
//         <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-4 mt-2">
//           Main
//         </div>
//         <NavItem icon={LayoutDashboard} label="Dashboard" tab="dashboard" />

//         {/* ADMIN Section */}
//         {isAdmin && (
//           <>
//             <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-4 mt-6">
//               Admin
//             </div>
//             <NavItem icon={Users} label="Users" tab="users" adminOnly />
//             <NavItem icon={FileText} label="Audit Logs" tab="audit-logs" adminOnly />
//           </>
//         )}

//         {/* ACCOUNT Section */}
//         <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-4 mt-6">
//           Account
//         </div>
//         <NavItem icon={User} label="Profile & 2FA" tab="profile" />
//         <NavItem icon={Key} label="License" tab="license" />
//       </nav>

//       {/* User Profile Section */}
//       <div className="p-4 border-t border-gray-100 bg-gray-50/50">
//         <div 
//           className="flex items-center gap-3 mb-3 cursor-pointer hover:bg-gray-100 p-2 rounded transition-colors"
//           onClick={() => onTabChange('profile')}
//         >
//           <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold border border-blue-200">
//             {user?.firstName?.[0] || 'U'}
//           </div>
//           <div className="overflow-hidden flex-1">
//             <div className="flex items-center gap-2">
//               <p className="text-sm font-bold text-gray-800 truncate">
//                 {user?.firstName} {user?.lastName}
//               </p>
//               <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold uppercase ${
//                 isAdmin 
//                   ? 'bg-purple-100 text-purple-700' 
//                   : 'bg-gray-200 text-gray-600'
//               }`}>
//                 {user?.role}
//               </span>
//             </div>
//             <p className="text-xs text-gray-500 truncate">{user?.email}</p>
//           </div>
//         </div>
        
//       </div>
//     </div>
//   );
// };

