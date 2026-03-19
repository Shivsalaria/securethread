import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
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
import authSocketService from '@/modules/auth/services/socketService';
import { useAppSelector, useAppDispatch } from '@/redux/store/hooks';
import { fetchChatHistory, deleteChatMessage, getAttachmentUploadUrl, getAttachmentDownloadUrl } from '@/modules/auth/redux/asyncthunk/chat';
import {
  addTempMessage,
  clearMessages,
  clearUnread,
} from '@/modules/auth/redux/chatSlice';
import { ChatMessage } from '@/modules/auth/redux/types/Chat';
import MessageBubble from './MessageBubble';
import ChatSidebar from './ChatSidebar';
import EmojiPicker from './EmojiPicker';

// Telegram-style chat background: subtle tiled pattern of small geometric shapes
const DOT_PATTERN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cdefs%3E%3Cpattern id='p' width='60' height='60' patternUnits='userSpaceOnUse'%3E%3Crect width='60' height='60' fill='%230d0d18'/%3E%3C!-- diamond center --%3E%3Cpath d='M30 22 l4 8 -4 8 -4 -8z' fill='none' stroke='%236366f1' stroke-width='0.6' opacity='0.13'/%3E%3C!-- top-left corner diamond --%3E%3Cpath d='M0 0 l3 6 -3 6 -3 -6z' fill='none' stroke='%236366f1' stroke-width='0.6' opacity='0.10'/%3E%3C!-- cross / plus at top-center --%3E%3Cline x1='30' y1='2' x2='30' y2='10' stroke='%238b5cf6' stroke-width='0.7' opacity='0.10'/%3E%3Cline x1='26' y1='6' x2='34' y2='6' stroke='%238b5cf6' stroke-width='0.7' opacity='0.10'/%3E%3C!-- dots --%3E%3Ccircle cx='15' cy='15' r='1' fill='%236366f1' opacity='0.12'/%3E%3Ccircle cx='45' cy='15' r='1' fill='%236366f1' opacity='0.12'/%3E%3Ccircle cx='15' cy='45' r='1' fill='%236366f1' opacity='0.12'/%3E%3Ccircle cx='45' cy='45' r='1' fill='%236366f1' opacity='0.12'/%3E%3C!-- corner small cross --%3E%3Cline x1='45' y1='3' x2='45' y2='9' stroke='%238b5cf6' stroke-width='0.6' opacity='0.09'/%3E%3Cline x1='42' y1='6' x2='48' y2='6' stroke='%238b5cf6' stroke-width='0.6' opacity='0.09'/%3E%3C!-- tiny ring --%3E%3Ccircle cx='12' cy='38' r='3' fill='none' stroke='%236366f1' stroke-width='0.5' opacity='0.09'/%3E%3Ccircle cx='48' cy='38' r='3' fill='none' stroke='%236366f1' stroke-width='0.5' opacity='0.09'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='60' height='60' fill='url(%23p)'/%3E%3C/svg%3E")`;

const formatDateLabel = (dateStr: string) => {
  const date = new Date(dateStr);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  if (date.toDateString() === today.toDateString()) return 'Today';
  if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
  return date.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });
};

const groupByDate = (msgs: ChatMessage[]) => {
  const groups: { label: string; messages: ChatMessage[] }[] = [];
  msgs.forEach((msg) => {
    const label = formatDateLabel(msg.createdAt);
    const last = groups[groups.length - 1];
    if (last && last.label === label) last.messages.push(msg);
    else groups.push({ label, messages: [msg] });
  });
  return groups;
};

const ChatPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { user, token: reduxToken } = useAppSelector((state) => state.auth);
  const { messages, nextCursor, historyLoading, onlineUsers } = useAppSelector((state) => state.chat);

  const [initialLoaded, setInitialLoaded] = useState(false);
  const [messageInput, setMessageInput] = useState('');
  const [sending, setSending] = useState(false);
  const [typingUsers, setTypingUsers] = useState<Record<string, string>>({});
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const authToken = useMemo(
    () => localStorage.getItem('rtf_token') || reduxToken || null,
    [reduxToken]
  );
  const myUserId = user?._id || user?.id || null;

  const scrollToBottom = (smooth = false) =>
    messagesEndRef.current?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'end' });

  const markRead = (messageId: string) =>
    authSocketService.getSocket()?.emit('chat:read', { lastReadMessageId: messageId });

  const emitTyping = (isTyping: boolean) => {
    const socket = authSocketService.getSocket();
    if (socket && authSocketService.isSocketConnected()) {
      socket.emit('chat:typing', { isTyping });
    }
  };

  // Load history
  const loadHistory = async (cursor?: string | null, initial = false) => {
    const result = await dispatch(fetchChatHistory({ cursor, limit: 50 }));
    if (fetchChatHistory.fulfilled.match(result) && initial) {
      setTimeout(() => scrollToBottom(false), 0);
      setInitialLoaded(true);
      const msgs = (result.payload as any).messages as ChatMessage[];
      if (msgs?.length > 0 && msgs[0]?.id) markRead(msgs[0].id);
    }
  };

  // ── File upload flow ──────────────────────────────────────────────────────
  const handleAttachClick = () => fileInputRef.current?.click();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setPendingFile(file);
    // Reset so re-selecting the same file triggers onChange
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const uploadAndSend = async (file: File) => {
    if (!authToken) return;
    if (!authSocketService.isSocketConnected()) return;

    setUploading(true);
    try {
      const messageId = crypto.randomUUID();
      const mimeType = file.type || 'application/octet-stream';

      // Step 1 — POST JSON to /chat/upload-url → get presigned uploadUrl + fileId
      const urlResult = await dispatch(
        getAttachmentUploadUrl({ fileName: file.name, messageId, mimeType, sizeBytes: file.size })
      );
      if (!getAttachmentUploadUrl.fulfilled.match(urlResult)) {
        console.error('Failed to get upload URL:', urlResult.payload);
        return;
      }

      const raw = urlResult.payload as Record<string, any>;
      // Server returns r2Key as the file identifier — also handle fileId / id / attachmentId shapes
      const fileId: string = raw.fileId ?? raw.id ?? raw.attachmentId ?? raw.r2Key ?? '';
      const uploadUrl: string = raw.uploadUrl ?? raw.url ?? '';

      if (!uploadUrl) {
        console.error('Upload URL response missing uploadUrl:', raw);
        return;
      }

      // Step 2 — PUT binary directly to presigned URL
      const putRes = await fetch(uploadUrl, {
        method: 'PUT',
        headers: { 'Content-Type': mimeType },
        body: file,
      });
      if (!putRes.ok) {
        console.error('File PUT failed:', putRes.status, putRes.statusText);
        return;
      }

      // Step 3 — re-fetch socket (it may have reconnected during the upload) then emit
      const socket = authSocketService.getSocket();
      if (!socket || !authSocketService.isSocketConnected()) {
        console.error('Socket disconnected after upload, cannot send message');
        return;
      }

      const content = messageInput.trim();
      const tempMsg: ChatMessage = {
        id: messageId,
        tempId: messageId,
        senderId: myUserId || 'me',
        senderFirstName: user?.firstName,
        senderLastName: user?.lastName,
        senderEmail: user?.email,
        content: content || null,
        type: content ? 'TEXT_WITH_FILE' : 'FILE',
        isDeleted: false,
        createdAt: new Date().toISOString(),
        attachments: [{ id: fileId, originalName: file.name, mimeType, sizeBytes: file.size }],
      };

      dispatch(addTempMessage(tempMsg));
      socket.emit('chat:send', {
        messageId,
        content: content || undefined,
        type: tempMsg.type,
        ...(fileId ? { attachmentIds: [fileId] } : {}),
      });

      setMessageInput('');
      setPendingFile(null);
      setTimeout(() => scrollToBottom(false), 0);
    } catch (err) {
      console.error('File upload failed:', err);
    } finally {
      setUploading(false);
    }
  };

  // ── Send text message ─────────────────────────────────────────────────────
  const handleSend = async () => {
    if (!authToken) return;
    if (pendingFile) { await uploadAndSend(pendingFile); return; }
    if (!messageInput.trim()) return;

    const socket = authSocketService.getSocket();
    if (!socket || !authSocketService.isSocketConnected()) return;

    const content = messageInput.trim();
    const tempId = `tmp-${Date.now()}`;
    const tempMsg: ChatMessage = {
      id: tempId,
      tempId,
      senderId: myUserId || 'me',
      senderFirstName: user?.firstName,
      senderLastName: user?.lastName,
      senderEmail: user?.email,
      content,
      type: 'TEXT',
      isDeleted: false,
      createdAt: new Date().toISOString(),
    };

    setSending(true);
    dispatch(addTempMessage(tempMsg));
    setMessageInput('');
    setTimeout(() => scrollToBottom(false), 0);
    try {
      socket.emit('chat:send', { content, type: 'TEXT', tempId });
    } catch (err) {
      console.error('Failed to send message', err);
    } finally {
      setSending(false);
      inputRef.current?.focus();
    }
  };

  const handleDelete = (messageId: string) => {
    setDeleteTargetId(messageId);
  };

  const confirmDelete = () => {
    if (deleteTargetId) dispatch(deleteChatMessage({ messageId: deleteTargetId }));
    setDeleteTargetId(null);
  };

  const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

  const handleDownload = async (attachmentId: string, fileName: string) => {
    if (!attachmentId || !UUID_RE.test(attachmentId)) {
      console.warn('Download skipped — invalid attachmentId:', attachmentId);
      return;
    }
    const result = await dispatch(getAttachmentDownloadUrl(attachmentId));
    if (!getAttachmentDownloadUrl.fulfilled.match(result)) return;

    const { downloadUrl } = result.payload as { downloadUrl: string };

    try {
      // Fetch as blob so browser triggers a real "Save As" download
      // regardless of file type (image, pdf, etc.) and CORS origin
      const response = await fetch(downloadUrl);
      if (!response.ok) throw new Error('fetch failed');
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);

      const anchor = document.createElement('a');
      anchor.href = blobUrl;
      anchor.download = fileName;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);

      // Release memory after short delay to allow download to start
      setTimeout(() => URL.revokeObjectURL(blobUrl), 10_000);
    } catch {
      // Fallback: open in new tab if blob fetch fails (e.g. CORS blocked)
      window.open(downloadUrl, '_blank');
    }
  };

  const typingLabel = useMemo(() => {
    const names = Object.values(typingUsers);
    if (names.length === 0) return '';
    if (names.length === 1) return `${names[0]} is typing…`;
    return `${names.slice(0, 2).join(', ')} are typing…`;
  }, [typingUsers]);

  // Clear unread badge on open/close
  useEffect(() => {
    dispatch(clearUnread());
    return () => { dispatch(clearUnread()); };
  }, [dispatch]);

  // Load initial history
  useEffect(() => {
    if (!authToken || initialLoaded) return;
    loadHistory(null, true);
  }, [authToken, initialLoaded]);

  // Typing status listener (chat-local — presence handled globally in App.tsx)
  useEffect(() => {
    if (!authToken) return;
    const socket = authSocketService.getSocket();
    if (!socket) return;

    const onTypingStatus = ({
      userId,
      firstName,
      isTyping,
    }: { userId: string; firstName?: string; isTyping: boolean }) => {
      if (!userId || userId === myUserId) return;
      setTypingUsers((prev) => {
        const n = { ...prev };
        if (isTyping) n[userId] = firstName || userId;
        else delete n[userId];
        return n;
      });
    };

    socket.on('chat:typing-status', onTypingStatus);
    return () => {
      socket.off('chat:typing-status', onTypingStatus);
      emitTyping(false);
    };
  }, [authToken, myUserId]);

  // Auto-scroll on new messages
  useEffect(() => {
    if (messages.length > 0) setTimeout(() => scrollToBottom(false), 0);
  }, [messages.length]);

  // Clear messages on unmount
  useEffect(() => {
    return () => { dispatch(clearMessages()); };
  }, [dispatch]);

  const dateGroups = groupByDate(messages);
  const onlineCount = Object.keys(onlineUsers).length;
  const isBusy = sending || uploading;

  return (
    <div className="flex h-[92vh] max-h-[92vh] overflow-hidden border border-[#1e1e32] bg-[#0e0e1a] shadow-[0_20px_60px_rgba(0,0,0,0.9)]">

      {/* ── Delete confirmation dialog ── */}
      <AlertDialog open={!!deleteTargetId} onOpenChange={(open) => !open && setDeleteTargetId(null)}>
        <AlertDialogContent className="border border-[#252540] bg-[#0e0e1a] text-slate-100 shadow-[0_20px_60px_rgba(0,0,0,0.8)]">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2 text-slate-50">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-red-500/15 text-red-400">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <polyline points="3 6 5 6 21 6" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 11v6M14 11v6" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 6V4h6v2" />
                </svg>
              </span>
              Delete Message
            </AlertDialogTitle>
            <AlertDialogDescription className="text-slate-400">
              This message will be permanently deleted and cannot be recovered.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2">
            <AlertDialogCancel className="border-[#252540] bg-[#161622] text-slate-300 hover:bg-[#1e1e32] hover:text-slate-100">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-red-600 text-white hover:bg-red-500 focus:ring-red-600"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        onChange={handleFileChange}
      />

      {/* ── Left sidebar ── */}
      <ChatSidebar myUserId={myUserId} user={user} />

      {/* ── Right chat panel ── */}
      <div className="flex min-w-0 flex-1 flex-col bg-[#0d0d18]" style={{ backgroundImage: DOT_PATTERN, backgroundSize: '60px 60px' }}>

        {/* Header */}
        <div className="flex flex-shrink-0 items-center justify-between border-b border-[#1e1e32] bg-[#0d0d18]/90 px-5 py-3.5 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-xl shadow-lg shadow-indigo-900/50">
              ⚔️
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-[14px] font-bold text-slate-50">Red Team War‑Room</h1>
                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-300 ring-1 ring-emerald-500/30">
                  Live
                </span>
              </div>
              <p className="text-[11px] text-slate-200">
                {onlineCount} member{onlineCount !== 1 ? 's' : ''} online
                &nbsp;·&nbsp;Workspace scoped
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            {[
              { title: 'Members', icon: <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /> },
              { title: 'Search', icon: <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /> },
              { title: 'More', icon: <><circle cx="12" cy="5" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="19" r="1" fill="currentColor"/></> },
            ].map(({ title, icon }) => (
              <button
                key={title}
                title={title}
                className="rounded-xl p-2 text-slate-400 transition hover:bg-[#1a1a2e] hover:text-slate-100"
              >
                <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                  {icon}
                </svg>
              </button>
            ))}
          </div>
        </div>

        {/* Messages feed */}
        <ScrollArea className="flex-1">
          <div className="flex flex-col gap-0 px-5 pb-4 pt-4">

            {/* ── Initial loading skeleton ── */}
            {historyLoading && !initialLoaded && (
              <div className="flex flex-col gap-5 py-4">
                {/* Header shimmer */}
                <div className="flex items-center justify-center gap-2 py-2">
                  <div className="h-px w-16 bg-[#1e1e32]" />
                  <div className="h-4 w-20 animate-pulse rounded-full bg-[#1e1e32]" />
                  <div className="h-px w-16 bg-[#1e1e32]" />
                </div>

                {/* Skeleton rows — alternating left/right like real messages */}
                {[
                  { mine: false, lines: [72, 52] },
                  { mine: false, lines: [88] },
                  { mine: true,  lines: [60] },
                  { mine: true,  lines: [96, 44] },
                  { mine: false, lines: [80] },
                  { mine: false, lines: [64, 80, 36] },
                  { mine: true,  lines: [52] },
                  { mine: false, lines: [76] },
                  { mine: true,  lines: [88, 60] },
                  { mine: true,  lines: [44] },
                ].map((row, i) => (
                  <div key={i} className={`flex items-end gap-2.5 ${row.mine ? 'flex-row-reverse' : 'flex-row'}`}>
                    {/* Avatar skeleton */}
                    {!row.mine && (
                      <div className="mb-0.5 h-8 w-8 flex-shrink-0 animate-pulse rounded-full bg-[#1e1e32]" />
                    )}
                    <div className={`flex max-w-[60%] flex-col gap-1 ${row.mine ? 'items-end' : 'items-start'}`}>
                      {/* Sender name skeleton */}
                      {!row.mine && i % 3 === 0 && (
                        <div className="mb-1 h-2.5 w-20 animate-pulse rounded-full bg-indigo-900/40" />
                      )}
                      {/* Bubble skeleton */}
                      <div className={`flex flex-col gap-1 rounded-2xl px-3.5 py-2.5 ${
                        row.mine
                          ? 'rounded-br-sm bg-indigo-900/30'
                          : 'rounded-bl-sm border border-[#1e1e32] bg-[#161622]'
                      }`}>
                        {row.lines.map((w, j) => (
                          <div
                            key={j}
                            className="h-3 animate-pulse rounded-full bg-white/5"
                            style={{ width: `${w * 1.6}px` }}
                          />
                        ))}
                      </div>
                      {/* Time skeleton */}
                      <div className="h-2 w-8 animate-pulse rounded-full bg-[#1a1a2e]" />
                    </div>
                  </div>
                ))}

                {/* Bottom pulse indicator */}
                <div className="mt-2 flex items-center justify-center gap-2">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-500/60 [animation-delay:0ms]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-500/60 [animation-delay:150ms]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-500/60 [animation-delay:300ms]" />
                </div>
              </div>
            )}

            {nextCursor && initialLoaded && (
              <div className="mb-4 flex justify-center">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={historyLoading}
                  onClick={() => loadHistory(nextCursor, false)}
                  className="rounded-full border-[#252540] bg-[#13131e] px-5 text-[11px] font-medium text-slate-300 shadow-md hover:bg-[#1e1e32] hover:text-slate-100"
                >
                  {historyLoading ? 'Loading…' : '↑ Load earlier messages'}
                </Button>
              </div>
            )}

            {messages.length === 0 && !historyLoading && (
              <div className="mx-auto mt-16 max-w-sm rounded-2xl border border-dashed border-[#252540] bg-[#13131e]/70 px-6 py-8 text-center shadow-inner">
                <div className="mb-3 text-4xl">💬</div>
                <p className="text-sm font-semibold text-slate-200">Start the engagement thread</p>
                <p className="mt-1.5 text-[12px] leading-relaxed text-slate-500">
                  Use this channel for live coordination, hypotheses, findings, and tool output as you move through Attack Infra / Attack Ai.
                </p>
              </div>
            )}

            {dateGroups.map((group) => (
              <div key={group.label}>
                <div className="my-4 flex items-center gap-3">
                  <div className="h-px flex-1 bg-[#1e1e32]" />
                  <span className="rounded-full border border-[#252540] bg-[#13131e] px-3 py-1 text-[10px] font-semibold tracking-wide text-slate-500">
                    {group.label}
                  </span>
                  <div className="h-px flex-1 bg-[#1e1e32]" />
                </div>

                <div className="flex flex-col gap-1">
                  {group.messages.map((msg, idx) => {
                    const isMine = msg.senderId === myUserId || msg.senderId === 'me';
                    const prevMsg = group.messages[idx - 1];
                    const showHeader =
                      !prevMsg ||
                      prevMsg.senderId !== msg.senderId ||
                      new Date(msg.createdAt).getTime() - new Date(prevMsg.createdAt).getTime() > 5 * 60 * 1000;

                    return (
                      <div key={msg.id} className={showHeader && idx > 0 ? 'mt-3' : 'mt-0.5'}>
                        <MessageBubble
                          msg={msg}
                          isMine={isMine}
                          showHeader={showHeader}
                          onDelete={handleDelete}
                          onDownload={(id, name) => handleDownload(id, name)}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}

            <div ref={messagesEndRef} className="h-1" />
          </div>
        </ScrollArea>

        {/* Typing indicator */}
        {typingLabel.length > 0 && (
          <div className="flex-shrink-0 border-t border-[#1a1a2e] px-5 py-1.5 text-[11px] text-slate-500">
            {typingLabel}
          </div>
        )}

        {/* Pending file pill */}
        {pendingFile && (
          <div className="flex-shrink-0 border-t border-[#1e1e32] bg-[#0d0d18]/95 px-4 pt-2">
            <div className="flex items-center gap-2 rounded-xl border border-indigo-500/30 bg-indigo-600/10 px-3 py-1.5">
              <span className="text-sm">📎</span>
              <span className="flex-1 truncate text-[12px] text-slate-200">{pendingFile.name}</span>
              <button
                type="button"
                onClick={() => setPendingFile(null)}
                className="text-slate-400 transition hover:text-red-400"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {/* Input bar */}
        <div className="flex-shrink-0 border-t border-[#1e1e32] bg-[#0d0d18]/95 px-4 py-[5px] backdrop-blur-sm">
          <div className="relative flex items-center gap-2.5 rounded-md border border-[#252540] bg-[#13131e] px-3 py-1.5 shadow-inner transition-all focus-within:border-indigo-500/50 focus-within:shadow-[0_0_0_3px_rgba(99,102,241,0.1)]">
            {/* Attach */}
            <button
              type="button"
              onClick={handleAttachClick}
              disabled={isBusy}
              className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md transition hover:bg-[#1a1a2e] ${
                pendingFile ? 'text-indigo-400' : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Attach file"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
              </svg>
            </button>

            <input
              ref={inputRef}
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              onFocus={() => emitTyping(true)}
              onBlur={() => emitTyping(false)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
              }}
              placeholder={pendingFile ? `Add a caption for "${pendingFile.name}"…` : 'Type a message…'}
              disabled={!authToken || isBusy}
              className="flex-1 bg-transparent py-1.5 text-[13px] text-slate-100 outline-none placeholder:text-slate-600"
            />

            {/* Emoji picker toggle */}
            <div className="relative flex-shrink-0">
              <button
                type="button"
                onClick={() => setShowEmojiPicker((v) => !v)}
                className={`flex h-8 w-8 items-center justify-center rounded-md transition hover:bg-[#1a1a2e] ${
                  showEmojiPicker ? 'text-indigo-400' : 'text-slate-400 hover:text-slate-200'
                }`}
                title="Emoji"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <circle cx="12" cy="12" r="10" />
                  <path strokeLinecap="round" d="M8 14s1.5 2 4 2 4-2 4-2" />
                  <line x1="9" y1="9" x2="9.01" y2="9" strokeLinecap="round" />
                  <line x1="15" y1="9" x2="15.01" y2="9" strokeLinecap="round" />
                </svg>
              </button>

              {showEmojiPicker && (
                <EmojiPicker
                  onSelect={(emoji) => {
                    setMessageInput((prev) => prev + emoji);
                    inputRef.current?.focus();
                  }}
                  onClose={() => setShowEmojiPicker(false)}
                />
              )}
            </div>

            {/* Send */}
            <Button
              size="icon"
              onClick={handleSend}
              disabled={!authToken || isBusy || (!messageInput.trim() && !pendingFile)}
              className="h-9 w-9 flex-shrink-0 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/30 transition hover:from-indigo-400 hover:to-violet-500 disabled:opacity-40"
            >
              {uploading ? (
                <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" d="M12 2a10 10 0 0 1 10 10" />
                </svg>
              ) : (
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;

