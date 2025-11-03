import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { API_BASE_URL , MD_API_PATH} from '../services/apiPath';
import { toast } from "@/components/ui/use-toast";



interface payload {
    path_name: string,
    content: string,
    activeProfile?: string,
    profileName?: string
};


export const createMd = createAsyncThunk(
    'md/createMd',

    async (mdData: payload, { rejectWithValue, dispatch }) => {
        try {   
            const response = await axios.post(`${API_BASE_URL}${MD_API_PATH.MD.CREATE}`, mdData);
            toast({
                title: "Success",
                description: "Content saved successfully",
            });
            dispatch(getMd(mdData.path_name));
            return response.data;
        } catch (error: any) {
            toast({
                title: "Error",
                description: "Failed to save content",
                variant: "destructive"
            });
            return rejectWithValue(error.response.data);
        }
    }
);


export const getMd = createAsyncThunk(
    'md/getMd',
    async (payload: string, { rejectWithValue }) => {
        try {   
            const response = await axios.get(`${API_BASE_URL}${MD_API_PATH.MD.GET}/${payload}`);
            // console.log(response)
            return response.data;
        } catch (error: any) {
            return rejectWithValue(error.response.data);
        }
    }
);

export const updateMd = createAsyncThunk(
    'md/updateMd',
    async (mdData: payload, { rejectWithValue, dispatch }) => {
        try {   
            const response = await axios.put(`${API_BASE_URL}${MD_API_PATH.MD.UPDATE}`, mdData);
            toast({
                title: "Success",
                description: "Content updated successfully",
            });
            dispatch(getMd(mdData.path_name));
            return response.data;
        } catch (error: any) {
            toast({
                title: "Error",
                description: "Failed to update content",
                variant: "destructive"
            });
            return rejectWithValue(error.response.data);
        }
    }
);


