export interface Note {
  id: string;
  _id: string;
  title: string;
  description: string;
  image?: string;
  createdAt: string;
  updatedAt: string;
}

export type CurrentView = 'profile' | 'subprofile';

