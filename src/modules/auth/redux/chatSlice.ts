import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ChatMessage, OnlineUser } from './types/Chat';
import { fetchChatHistory, deleteChatMessage } from './asyncthunk/chat';

export interface ChatState {
  messages: ChatMessage[];
  nextCursor: string | null;
  hasMore: boolean;
  historyLoading: boolean;
  historyError: string | null;
  deleteLoading: boolean;
  deleteError: string | null;
  // Global presence — populated from App.tsx socket listeners
  onlineUsers: Record<string, OnlineUser>;
  // Unread count — incremented globally, cleared when user visits chat route
  unreadCount: number;
}

const initialState: ChatState = {
  messages: [],
  nextCursor: null,
  hasMore: false,
  historyLoading: false,
  historyError: null,
  deleteLoading: false,
  deleteError: null,
  onlineUsers: {},
  unreadCount: 0,
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    // ── Presence ─────────────────────────────────────────────────────────────
    setOnlineUsers: (state, action: PayloadAction<OnlineUser[]>) => {
      const map: Record<string, OnlineUser> = {};
      action.payload.forEach((u) => { if (u.userId) map[u.userId] = u; });
      state.onlineUsers = map;
    },
    setUserOnline: (state, action: PayloadAction<OnlineUser>) => {
      if (action.payload.userId) {
        state.onlineUsers[action.payload.userId] = action.payload;
      }
    },
    setUserOffline: (state, action: PayloadAction<OnlineUser>) => {
      if (action.payload.userId) {
        delete state.onlineUsers[action.payload.userId];
      }
    },

    // ── Unread count ─────────────────────────────────────────────────────────
    incrementUnread: (state) => {
      state.unreadCount += 1;
    },
    clearUnread: (state) => {
      state.unreadCount = 0;
    },

    // ── Messages ─────────────────────────────────────────────────────────────
    addMessage: (state, action: PayloadAction<ChatMessage>) => {
      const msg = action.payload;
      if (msg.tempId) {
        const idx = state.messages.findIndex((m) => m.id === msg.tempId);
        if (idx !== -1) {
          state.messages[idx] = msg;
          return;
        }
      }
      const exists = state.messages.some((m) => m.id === msg.id);
      if (!exists) state.messages.push(msg);
    },
    addTempMessage: (state, action: PayloadAction<ChatMessage>) => {
      state.messages.push(action.payload);
    },
    removeTempMessage: (state, action: PayloadAction<string>) => {
      state.messages = state.messages.filter((m) => m.id !== action.payload);
    },
    markMessageDeleted: (state, action: PayloadAction<string>) => {
      const msg = state.messages.find((m) => m.id === action.payload);
      if (msg) {
        msg.isDeleted = true;
        msg.content = '';
        msg.attachments = [];
      }
    },
    clearMessages: (state) => {
      state.messages = [];
      state.nextCursor = null;
      state.hasMore = false;
    },
    clearErrors: (state) => {
      state.historyError = null;
      state.deleteError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchChatHistory.pending, (state) => {
        state.historyLoading = true;
        state.historyError = null;
      })
      .addCase(fetchChatHistory.fulfilled, (state, action) => {
        state.historyLoading = false;
        const { messages, hasMore, nextCursor, initial } = action.payload as any;
        const ordered: ChatMessage[] = [...messages].reverse();
        if (initial) {
          state.messages = ordered;
        } else {
          const existingIds = new Set(state.messages.map((m) => m.id));
          state.messages = [
            ...ordered.filter((m) => !existingIds.has(m.id)),
            ...state.messages,
          ];
        }
        state.hasMore = hasMore;
        state.nextCursor = hasMore ? nextCursor : null;
      })
      .addCase(fetchChatHistory.rejected, (state, action) => {
        state.historyLoading = false;
        state.historyError = action.payload as string;
      });

    builder
      .addCase(deleteChatMessage.pending, (state) => {
        state.deleteLoading = true;
        state.deleteError = null;
      })
      .addCase(deleteChatMessage.fulfilled, (state, action: PayloadAction<string>) => {
        state.deleteLoading = false;
        const msg = state.messages.find((m) => m.id === action.payload);
        if (msg) {
          msg.isDeleted = true;
          msg.content = '';
          msg.attachments = [];
        }
      })
      .addCase(deleteChatMessage.rejected, (state, action) => {
        state.deleteLoading = false;
        state.deleteError = action.payload as string;
      });
  },
});

export const {
  setOnlineUsers,
  setUserOnline,
  setUserOffline,
  incrementUnread,
  clearUnread,
  addMessage,
  addTempMessage,
  removeTempMessage,
  markMessageDeleted,
  clearMessages,
  clearErrors,
} = chatSlice.actions;

export default chatSlice.reducer;
