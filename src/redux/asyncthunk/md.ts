import { createAsyncThunk } from '@reduxjs/toolkit';
import MdAction from '../actions/Md';
import { toast } from '@/components/ui/use-toast';
import { MdCreatePayload, MdQueryPayload, MdUpdatePayload } from '../types/Md';

const mdAction = new MdAction();

export const createMd = createAsyncThunk(
    'md/createMd',
    async (mdData: MdCreatePayload, { rejectWithValue, fulfillWithValue, dispatch }) => {
        try {
            const response = await mdAction.create(mdData);
            toast({ title: 'Success', description: 'Content saved successfully' });
            await dispatch(getMd({
                profileId: mdData.profile,
                subprofileId: mdData.subprofile,
                pathName: mdData.path_name,
            }));
            return fulfillWithValue(response.data);
        } catch (error: any) {
            toast({ title: 'Error', description: 'Failed to save content', variant: 'destructive' });
            return rejectWithValue(error.response?.data || '');
        }
    }
);

export const getMd = createAsyncThunk(
    'md/getMd',
    async (query: MdQueryPayload, { rejectWithValue, fulfillWithValue }) => {
        try {
            const response = await mdAction.get(query);
            return fulfillWithValue(response.data);
        } catch (error: any) {
            return rejectWithValue(error.response?.data || '');
        }
    }
);

export const updateMd = createAsyncThunk(
    'md/updateMd',
    async (mdData: MdUpdatePayload, { rejectWithValue, fulfillWithValue, dispatch }) => {
        try {
            const response = await mdAction.update(mdData);
            toast({ title: 'Success', description: 'Content updated successfully' });
            await dispatch(getMd({
                profileId: mdData.profile,
                subprofileId: mdData.subprofile,
                pathName: mdData.path_name,
            }));
            return fulfillWithValue(response.data);
        } catch (error: any) {
            toast({ title: 'Error', description: 'Failed to update content', variant: 'destructive' });
            return rejectWithValue(error.response?.data || '');
        }
    }
);

