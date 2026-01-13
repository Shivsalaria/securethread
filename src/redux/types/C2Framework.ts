export interface C2Channel {
  name: string;
  icon: string;
}

export interface C2Framework {
  _id: string;
  name: string;
  description: string;
  beaconName: string;
  icon: string;
  channels: C2Channel[];
  isCustom: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface C2Node {
  _id: string;
  ip: string;
  os: 'Windows' | 'Linux' | 'macOS';
  channel: string;
  ttp: string;
  subttp?: string;
  frameworkId: string;
  framework: C2Framework;
  parent?: string;
  isOrigin: boolean;
  originIp: string;
  depth: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface C2Origin {
  _id: string;
  ip: string;
  originIp: string;
  os: string;
  frameworkId: string;
}

export interface C2Statistics {
  totalNodes: number;
  origins: number;
  maxDepth: number;
  avgDepth: number;
  byOS: Record<string, number>;
  byFramework: Record<string, number>;
}

export interface CreateNodePayload {
  ip: string;
  os: 'Windows' | 'Linux' | 'macOS';
  channel: string;
  ttp: string;
  subttp?: string;
  frameworkId: string;
  parent?: string;
  isOrigin: boolean;
  profileId: string;
  subprofileId?: string;
}

export interface CreateFrameworkPayload {
  name: string;
  description: string;
  beaconName: string;
  icon: string;
  channels: C2Channel[];
  isCustom: boolean;
  profileId: string;
  subprofileId?: string;
}

export interface InitializeFrameworksPayload {
  profileId: string;
  subprofileId?: string;
}

export interface C2ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

