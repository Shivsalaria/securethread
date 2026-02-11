import axios from 'axios';
import { MD_API_PATH } from '../services/AllApi';
import { getApiBaseUrl } from "../services/ApiPath";
import { MdCreatePayload, MdQueryPayload, MdUpdatePayload } from '../types/Md';

export default class MdAction {

    private mdCreateApiuri: string;
    private mdGetApiuri: string;
    private mdUpdateApiuri: string;

    constructor() {
        this.mdCreateApiuri = MD_API_PATH.MD.CREATE;
        this.mdGetApiuri = MD_API_PATH.MD.GET;
        this.mdUpdateApiuri = MD_API_PATH.MD.UPDATE;
    }

    private interpolateEndpoint(template: string, params: Record<string, string | undefined>) {
        return template.replace(/\{(\w+)\}/g, (_, key) => {
            const value = params[key];
            return value !== undefined && value !== null ? String(value) : "";
        });
    }

    public async create(mdData: MdCreatePayload) {
        try {
            const response = await axios.post(`${getApiBaseUrl()}${this.mdCreateApiuri}`, mdData);
            return response;
        } catch (error) {
            const err = error as Error;
            throw err;
        }
    }

    public async get(params: MdQueryPayload) {
        try {
            const endpoint = this.interpolateEndpoint(this.mdGetApiuri, {
                profileId: params.profileId,
                subprofileId: params.subprofileId ?? 'undefined',
                pathName: encodeURIComponent(params.pathName),
            });
            const response = await axios.get(`${getApiBaseUrl()}${endpoint}`);
            return response;
        } catch (error) {
            const err = error as Error;
            throw err;
        }
    }

    public async update(mdData: MdUpdatePayload) {
        try {
            const endpoint = this.interpolateEndpoint(this.mdUpdateApiuri, { id: mdData.id });
            const response = await axios.put(`${getApiBaseUrl()}${endpoint}`, mdData);
            return response;
        } catch (error) {
            const err = error as Error;
            throw err;
        }
    }
}

