export type OnlineUser = {
  userId: string;
  firstName?: string;
  lastName?: string;
  email?: string;
};

export type ChatAttachment = {
  id: string;
  originalName: string;
  mimeType: string;
  sizeBytes: number;
};

export type ChatMessage = {
  id: string;
  senderId: string;
  senderFirstName?: string | null;
  senderLastName?: string | null;
  senderEmail?: string | null;
  content?: string | null;
  type: 'TEXT' | 'FILE' | 'TEXT_WITH_FILE';
  isDeleted?: boolean;
  createdAt: string;
  attachments?: ChatAttachment[];
  tempId?: string;
};

export type ChatHistoryPayload = {
  cursor?: string | null;
  limit?: number;
};

export type ChatHistoryResponse = {
  messages: ChatMessage[];
  hasMore: boolean;
  nextCursor: string | null;
};

export type DeleteMessagePayload = {
  messageId: string;
};

export type MarkReadPayload = {
  lastReadMessageId: string;
};

export type UploadUrlPayload = {
  fileName: string;
  messageId: string;
  mimeType: string;
  sizeBytes: number;
};

export type UploadUrlResponse = {
  uploadUrl: string;
  fileId: string;
  expiresAt?: string;
};

export type DownloadUrlResponse = {
  downloadUrl: string;
  expiresAt?: string;
};
