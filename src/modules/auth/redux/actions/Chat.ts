import apiClient from '../../services/apiClient';
import { AUTH_API_PATH } from '../../services/AuthApi';
import { ChatHistoryPayload, MarkReadPayload, UploadUrlPayload } from '../types/Chat';

export default class ChatAction {
  constructor() {}

  public async getHistory(params: ChatHistoryPayload) {
    const query = new URLSearchParams();
    query.set('limit', String(params.limit ?? 50));
    if (params.cursor) query.set('cursor', params.cursor);
    return apiClient.get(`${AUTH_API_PATH.CHAT.HISTORY}?${query.toString()}`);
  }

  public async deleteMessage(messageId: string) {
    const uri = AUTH_API_PATH.CHAT.DELETE_MESSAGE.replace(':id', messageId);
    return apiClient.delete(uri);
  }

  public async markRead(payload: MarkReadPayload) {
    return apiClient.post(AUTH_API_PATH.CHAT.MARK_READ, payload);
  }

  /**
   * POST JSON { fileName, messageId, mimeType, sizeBytes } to /chat/upload-url.
   * Server returns { uploadUrl, fileId, expiresAt? } — a presigned URL to PUT the binary.
   */
  public async getUploadUrl(payload: UploadUrlPayload) {
    return apiClient.post(AUTH_API_PATH.CHAT.UPLOAD_URL, payload);
  }

  public async getDownloadUrl(attachmentId: string) {
    const uri = AUTH_API_PATH.CHAT.DOWNLOAD_URL.replace(':id', attachmentId);
    return apiClient.get(uri);
  }
}
