import axios from 'axios';
import { API_BASE_URL, MD_API_PATH } from '../services/apiPath';
import { MdPayload } from '../types/Md';

export default class MdAction {

    private mdCreateApiuri: string;
    private mdGetApiuri: string;
    private mdUpdateApiuri: string;

    constructor() {
        this.mdCreateApiuri = MD_API_PATH.MD.CREATE;
        this.mdGetApiuri = MD_API_PATH.MD.GET;
        this.mdUpdateApiuri = MD_API_PATH.MD.UPDATE;
    }

    public async create(mdData: MdPayload) {
        const response = await axios.post(`${API_BASE_URL}${this.mdCreateApiuri}`, mdData);
        return response;
    }

    public async get(pathName: string) {
        const response = await axios.get(`${API_BASE_URL}${this.mdGetApiuri}/${pathName}`);
        return response;
    }

    public async update(mdData: MdPayload) {
        const response = await axios.put(`${API_BASE_URL}${this.mdUpdateApiuri}`, mdData);
        return response;
    }
}


