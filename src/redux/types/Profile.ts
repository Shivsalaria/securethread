export interface ProfileCreatePayload {
    name: string;
    target: string;
    description?: string;
}

export interface SubProfileCreatePayload extends ProfileCreatePayload {
    parentName: string;
}


