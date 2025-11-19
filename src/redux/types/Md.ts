export interface MdDocument {
    _id?: string;
    id?: string;
    path_name: string;
    content: string;
    profile?: string;
    subprofile?: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface MdBasePayload {
    path_name: string;
    content: string;
    profile: string;
    subprofile?: string;
}

export type MdCreatePayload = MdBasePayload;

export interface MdUpdatePayload extends MdBasePayload {
    id: string;
}

export interface MdQueryPayload {
    profileId: string;
    subprofileId?: string;
    pathName: string;
}
