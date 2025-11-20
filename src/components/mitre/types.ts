export type StatusType = 'success' | 'error' | 'loading' | 'warning' | 'info';

export interface StatusState {
  message: string;
  type: StatusType;
}

export interface MitreProfile {
  name: string;
  [key: string]: unknown;
}

