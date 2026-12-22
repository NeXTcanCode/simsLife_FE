import {createSlice,createAsyncThunk} from '@reduxjs/toolkit';
import api from '../api/axiosClient';
import {errorMessage,statusReducers} from './request';
const auth=path=>createAsyncThunk('auth/'+path,async(body,{rejectWithValue})=>{try{return (await api.post('/auth/'+path,body)).data;}catch(e){return rejectWithValue(errorMessage(e));}});
export const login=auth('login'),register=auth('register');
const slice=createSlice({name:'auth',initialState:{token:localStorage.getItem('simlife_token'),user:JSON.parse(localStorage.getItem('simlife_user')||'null'),status:'idle',error:null},reducers:{logout(s){s.token=null;s.user=null;localStorage.removeItem('simlife_token');localStorage.removeItem('simlife_user');}},extraReducers:b=>{statusReducers(b,[login,register]);for(const t of [login,register]) b.addCase(t.fulfilled,(s,a)=>{s.token=a.payload.token;s.user=a.payload.user;localStorage.setItem('simlife_token',s.token);localStorage.setItem('simlife_user',JSON.stringify(s.user));});b.addMatcher(a=>a.type.startsWith('auth/')&&a.type.endsWith('/fulfilled'),s=>{s.status='ready';});}});
export const {logout}=slice.actions;export default slice.reducer;
