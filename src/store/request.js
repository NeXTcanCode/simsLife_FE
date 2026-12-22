export const errorMessage=e=>e.response?.data?.error||e.message||'Request failed';
export const statusReducers=(builder,thunks)=>{for(const thunk of thunks) builder.addCase(thunk.pending,s=>{s.status='loading';s.error=null;}).addCase(thunk.rejected,(s,a)=>{s.status='error';s.error=a.payload||a.error.message;});};
