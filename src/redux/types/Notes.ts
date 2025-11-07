export interface NoteCreatePayload {
  title: string;
  description: string;
  profileId: string;
}

export interface NoteUpdatePayload {
  id: string;
  title: string;
  description: string;
  profileId: string;
}

export interface SubProfileNoteCreatePayload {
  title: string;
  description: string;
  subprofileId: string;
}
