import React, { useState } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useAppSelector } from '@/redux/store/hooks';
import { OnlineUser } from '@/modules/auth/redux/types/Chat';
import { getAvatarGradient } from './MessageBubble';

const getUserInitials = (u: OnlineUser) => {
  const first = (u.firstName || u.email || u.userId)[0] || '?';
  const last = u.lastName?.[0] || '';
  return (first + last).toUpperCase();
};

const getUserDisplayName = (u: OnlineUser) => {
  const full = `${u.firstName || ''} ${u.lastName || ''}`.trim();
  return full || u.email || u.userId;
};

interface ChatSidebarProps {
  myUserId: string | null;
  user: { firstName?: string; lastName?: string; email?: string; _id?: string; id?: string } | null;
}

const ChatSidebar: React.FC<ChatSidebarProps> = ({ myUserId, user }) => {
  const [search, setSearch] = useState('');
  const onlineUsers = useAppSelector((state) => state.chat.onlineUsers);

  const myName = user
    ? `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.email || 'You'
    : 'You';
  const myInitials = myName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const onlineList = Object.values(onlineUsers).filter((u) => {
    if (!search.trim()) return true;
    const name = getUserDisplayName(u).toLowerCase();
    return name.includes(search.toLowerCase());
  });

  const totalOnline = Object.keys(onlineUsers).length;

  return (
    <div className="flex h-full w-[300px] flex-shrink-0 flex-col border-r border-[#1e1e32] bg-[#0e0e1a]">
      {/* App header */}
      <div className="flex items-center justify-between border-b border-[#1e1e32] px-4 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg shadow-indigo-900/50">
            <span className="text-xs font-bold tracking-wider text-white">RT</span>
          </div>
          <div>
            <div className="text-[13px] font-bold text-slate-50">Red Team Hub</div>
            <div className="text-[10px] text-slate-500">Workspace Chat</div>
          </div>
        </div>
        <button className="rounded-md p-1.5 text-slate-500 transition hover:bg-slate-800 hover:text-slate-200">
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
            <circle cx="12" cy="5" r="1.5" />
            <circle cx="12" cy="12" r="1.5" />
            <circle cx="12" cy="19" r="1.5" />
          </svg>
        </button>
      </div>

      {/* Search */}
      <div className="px-4 pt-3 pb-2">
        <div className="flex h-9 items-center gap-2 rounded-md border border-[#1e1e32] bg-[#161622] px-3">
          <svg className="h-3.5 w-3.5 flex-shrink-0 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-transparent text-[12px] text-slate-200 placeholder-slate-500 outline-none"
            placeholder="Search members..."
          />
        </div>
      </div>

      {/* Active channel card */}
      <div className="px-3 pb-3">
        <div className="flex items-center gap-3 rounded-md bg-indigo-600/15 px-3 py-2.5 ring-1 ring-indigo-500/25">
          <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg shadow-indigo-900/60 text-xl">
            ⚔️
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[13px] font-semibold text-slate-100">War‑Room</span>
              <span className="rounded-full bg-emerald-500/20 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-emerald-300">
                Live
              </span>
            </div>
            <div className="text-[11px] text-slate-400">
              {totalOnline} operator{totalOnline !== 1 ? 's' : ''} online
            </div>
          </div>
          <div className="flex flex-shrink-0 items-center gap-1">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
          </div>
        </div>
      </div>

      {/* Members section label */}
      <div className="flex items-center gap-2 px-4 pb-2 pt-1">
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
          Online Members
        </span>
        <span className="rounded-full bg-red-800 px-2 py-1 text-[9px] font-bold text-gray-100">
          {onlineList.length}
        </span>
      </div>

      {/* Member list */}
      <ScrollArea className="flex-1">
        <div className="space-y-0.5 px-2 pb-2">
          {onlineList.length === 0 && (
            <div className="rounded-md border border-dashed border-[#1e1e32] px-3 py-3 text-[11px] text-slate-600">
              {search ? 'No members match your search.' : 'No operators connected yet.'}
            </div>
          )}

          {onlineList.map((u) => {
            const isMe = u.userId === myUserId;
            const name = getUserDisplayName(u);
            const initials = getUserInitials(u);
            const gradient = getAvatarGradient(u.userId);

            return (
              <div
                key={u.userId}
                className={`flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 transition
                  ${isMe ? 'bg-indigo-600/10 ring-1 ring-indigo-500/20' : 'hover:bg-[#161622]'}`}
              >
                <div className="relative flex-shrink-0">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br ${gradient} text-[10px] font-bold text-white shadow-md`}
                  >
                    {initials}
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-md border-2 border-[#0e0e1a] bg-emerald-400" />
                </div>
                <div className="min-w-0 flex-1">
                  <div
                    className={`truncate text-[12px] font-medium ${
                      isMe ? 'text-indigo-300' : 'text-slate-200'
                    }`}
                  >
                    {name}
                    {isMe ? ' (you)' : ''}
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-emerald-400">
                    <span className="h-1 w-1 rounded-md bg-emerald-400" />
                    <span>Online</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </ScrollArea>

      {/* Current user footer */}
      <div className="flex items-center gap-3 border-t border-[#1e1e32] bg-[#0b0b15] px-4 py-3">
        <div className="relative flex-shrink-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-[11px] font-bold text-white shadow-md">
            {myInitials || 'Y'}
          </div>
          <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#0b0b15] bg-emerald-400" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="truncate text-[12px] font-semibold text-slate-100">{myName} (you)</div>
          <div className="flex items-center gap-1 text-[10px] text-emerald-400">
            <span className="h-1 w-1 rounded-full bg-emerald-400" />
            <span>Online</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatSidebar;
