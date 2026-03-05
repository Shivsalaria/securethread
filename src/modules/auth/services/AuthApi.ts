export const AUTH_API_PATH = {
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REGISTER: '/auth/register',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    CHANGE_PASSWORD: '/auth/change-password',
    VERIFY_EMAIL: '/auth/verify-email',
  },
  TWO_FACTOR: {
    SETUP: '/auth/2fa/setup',
    VERIFY: '/auth/2fa/verify',
    DISABLE: '/auth/2fa/disable',
    REGENERATE_BACKUP: '/auth/2fa/regenerate-backup-codes',
  },
  USER: {
    GET_PROFILE: '/users/me',
    UPDATE_PROFILE: '/users/me',
    GET_USERS: '/users',
    GET_USER_BY_ID: '/users/{id}',
    UPDATE_USER: '/users/{id}',
    DELETE_USER: '/users/:id/permanent',
  },
  ADMIN: {
    STATS: '/admin/stats',
    AUDIT_LOGS: '/admin/audit-logs',
  },
  ORGANIZATION: {
    GET_MY_ORG: '/organizations/me',
  },
  LICENSE: {
    GET_MY_LICENSE: '/licenses/me',
  },
  CHAT: {
    HISTORY: '/chat/history',
    DELETE_MESSAGE: '/chat/messages/:id',
    MARK_READ: '/chat/read',
    UPLOAD_URL: '/chat/upload-url',
    DOWNLOAD_URL: '/chat/download-url/:id',
  },
};
