export interface NoteBasePayload {
  title: string;
  description: string;
  profileId: string;
  path_name: string;
  subprofileId?: string;
  file?: File | Blob | null;
}

export interface NoteCreatePayload extends NoteBasePayload {}

export interface NoteUpdatePayload extends NoteBasePayload {
  id: string;
}

export interface NotesQueryPayload {
  profileId: string;
  path_name: string;
  subprofileId?: string;
  page?: number;
  limit?: number;
}

export interface DeleteNotePayload {
  id: string;
  profileId: string;
  path_name: string;
  subprofileId?: string;
}
