import React from 'react';
import { ChatMessage } from '@/modules/auth/redux/types/Chat';

export type { ChatMessage };

const AVATAR_GRADIENTS = [
  'from-violet-500 to-indigo-600',
  'from-blue-500 to-cyan-500',
  'from-emerald-500 to-teal-500',
  'from-rose-500 to-pink-500',
  'from-amber-500 to-orange-500',
  'from-sky-500 to-blue-600',
  'from-fuchsia-500 to-purple-600',
];

export const getAvatarGradient = (str: string) =>
  AVATAR_GRADIENTS[str.charCodeAt(0) % AVATAR_GRADIENTS.length];

export const getInitials = (msg: ChatMessage) => {
  const first = (msg.senderFirstName || msg.senderEmail || msg.senderId)[0] || '?';
  const last = msg.senderLastName?.[0] || '';
  return (first + last).toUpperCase();
};

export const getSenderName = (msg: ChatMessage, isMine: boolean) => {
  if (isMine) return 'You';
  const full = `${msg.senderFirstName || ''} ${msg.senderLastName || ''}`.trim();
  return full || msg.senderEmail || msg.senderId;
};

const formatBytes = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1048576).toFixed(1)} MB`;
};

interface MessageBubbleProps {
  msg: ChatMessage;
  isMine: boolean;
  showHeader: boolean;
  onDelete: (id: string) => void;
  onDownload: (attachmentId: string, fileName: string) => void;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ msg, isMine, showHeader, onDelete, onDownload }) => {
  const time = new Date(msg.createdAt).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
  const name = getSenderName(msg, isMine);
  const initials = getInitials(msg);
  const gradient = getAvatarGradient(msg.senderId);

  return (
    <div className={`group flex items-end gap-2 ${isMine ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar (only for others) */}
      {!isMine && (
        <div className="mb-0.5 w-8 flex-shrink-0">
          {showHeader ? (
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br ${gradient} text-[10px] font-bold text-white shadow-md`}
            >
              {initials}
            </div>
          ) : (
            <div className="h-8 w-8" />
          )}
        </div>
      )}

      {/* Content */}
      <div className={`flex min-w-0 max-w-[68%] flex-col ${isMine ? 'items-end' : 'items-start'}`}>
        {/* Sender name */}
        {showHeader && !isMine && (
          <span className="mb-1 ml-0.5 text-[11px] font-semibold text-indigo-300">{name}</span>
        )}

        <div
          className={`relative ${
            isMine ? 'rounded-2xl rounded-br-sm' : 'rounded-2xl rounded-bl-sm'
          } px-3.5 py-2.5 text-[13px] leading-relaxed shadow-md ${
            msg.isDeleted
              ? 'border border-dashed border-slate-700/60 bg-[#13131e] text-slate-500 italic'
              : isMine
              ? 'bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-indigo-500/20'
              : 'border border-[#252540] bg-[#1a1a2e] text-slate-100'
          }`}
        >
          {msg.isDeleted ? (
            <span className="text-[12px]">This message was deleted</span>
          ) : (
            <>
              {msg.content && (
                <div className="whitespace-pre-wrap break-words">{msg.content}</div>
              )}

              {msg.attachments && msg.attachments.length > 0 && (
                <div className="mt-2 space-y-1.5">
                  {msg.attachments.map((a, i) => {
                    // Temp messages or missing IDs cannot be downloaded yet
                    const canDownload = !msg.tempId && !!a.id;
                    return (
                      <div
                        key={a.id ?? i}
                        onClick={() => canDownload && onDownload(a.id, a.originalName || 'download')}
                        className={`flex items-center gap-2 rounded-xl px-2.5 py-1.5 text-xs transition ${
                          canDownload
                            ? `cursor-pointer ${isMine ? 'bg-white/10 hover:bg-white/20' : 'border border-[#2a2a45] bg-[#0f0f1a] hover:bg-[#1a1a2e]'}`
                            : `cursor-default opacity-60 ${isMine ? 'bg-white/10' : 'border border-[#2a2a45] bg-[#0f0f1a]'}`
                        }`}
                      >
                        <span className="text-base">{canDownload ? '📎' : '⏳'}</span>
                        <div className="min-w-0 flex-1">
                          <div className="truncate font-medium">{a.originalName || 'file'}</div>
                          <div className={`text-[10px] ${isMine ? 'text-indigo-200' : 'text-slate-500'}`}>
                            {canDownload ? formatBytes(a.sizeBytes) : 'Uploading…'}
                          </div>
                        </div>
                        {canDownload && (
                          <svg className={`h-3.5 w-3.5 flex-shrink-0 ${isMine ? 'text-indigo-200' : 'text-slate-400'}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
                          </svg>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {/* Delete button — appears on hover for mine */}
          {isMine && !msg.isDeleted && (
            <button
              type="button"
              onClick={() => onDelete(msg.id)}
              className="absolute -left-6 top-1/2 hidden -translate-y-1/2 rounded-full p-1 text-slate-500 transition hover:text-red-400 group-hover:block"
            >
              <svg
                className="h-3 w-3"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        {/* Time + check */}
        <div
          className={`mt-0.5 flex items-center gap-1 px-0.5 text-[10px] text-slate-500 ${
            isMine ? 'flex-row-reverse' : ''
          }`}
        >
          <span>{time}</span>
          {isMine && !msg.isDeleted && (
            <svg
              className="h-3 w-3 text-indigo-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
