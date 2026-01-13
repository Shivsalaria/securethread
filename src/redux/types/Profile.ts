export interface ProfileCreatePayload {
    name: string;
    target: string;
    description?: string;
}

export interface SubProfileCreatePayload {
    name: string;
    target: string;
    description?: string;
    /**
     * Parent profile identifier returned by `/profile` GET API.
     */
    profile: string;
}


