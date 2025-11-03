import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { API_BASE_URL, NOTES_API_PATH } from '../services/apiPath';

export const createNote = createAsyncThunk(
  'notes/createNote',
  async (noteData: { title: string; description: string; profileId: string }, { rejectWithValue, dispatch }) => {
    try {
      const response = await axios.post(`${API_BASE_URL}${NOTES_API_PATH.NOTES.CREATE}`, noteData);
      
      if (noteData.profileId) {
        await dispatch(getAllProfileNotes(noteData.profileId));
      }
      
      return response.data;
    } catch (error: any) {
      console.error('Error creating note:', error);
      return rejectWithValue(error.response.data);
    }
  }
);

export const updateNote = createAsyncThunk(
  'notes/updateNote',
  async (noteData: { id: string; title: string; description: string; profileId: string }, { rejectWithValue, dispatch }) => {
    try {
      const response = await axios.put(`${API_BASE_URL}${NOTES_API_PATH.NOTES.UPDATE}/${noteData.id}`, noteData);
      dispatch(getAllProfileNotes(noteData.profileId));
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const deleteNote = createAsyncThunk(
  'notes/deleteNote',
  async ({ id, profileId }: { id: string; profileId: string }, { rejectWithValue, dispatch }) => {
    try {
      await axios.delete(`${API_BASE_URL}${NOTES_API_PATH.NOTES.DELETE}/${id}`);
      dispatch(getAllProfileNotes(profileId));
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const getAllProfileNotes = createAsyncThunk(
  'notes/getAllProfileNotes',
  async (profileId: string, { rejectWithValue }) => {
    try {    
      const response = await axios.get(`${API_BASE_URL}${NOTES_API_PATH.NOTES.ALL}/${profileId}`);
      return response.data.data;
    } catch (error: any) {
      console.error('Error fetching notes:', error);
      return rejectWithValue(error.response.data);
    }
  }
);

export const getAllSubProfileNotes = createAsyncThunk(
  'notes/getAllSubProfileNotes',
  async (subprofileId: string, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE_URL}${NOTES_API_PATH.NOTES.GET_SUB_PROFILE_NOTES}/${subprofileId}`); 
      return response.data.data;
    } catch (error: any) {
      console.error('Error fetching notes:', error);
      return rejectWithValue(error.response.data);
    }
  }
);


export const createSubProfileNote = createAsyncThunk(
  'notes/createSubProfileNote',
  async (noteData: { title: string; description: string; subprofileId: string }, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_BASE_URL}${NOTES_API_PATH.NOTES.CREATE_SUB_PROFILE_NOTES}`, noteData);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response.data);
    }
  }
);


