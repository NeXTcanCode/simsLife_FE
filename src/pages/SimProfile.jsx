import WorldNav from '../components/WorldNav';
import React,{useEffect,useState} from 'react';
import {Link,useParams} from 'react-router-dom';
import {useDispatch,useSelector} from 'react-redux';
import {submitPersonal} from '../store/eventSlice';
import {fetchSims,mergeSims} from '../store/simSlice';
import api from '../api/axiosClient';
import SimTimeline from '../components/SimTimeline';
import SimCard from '../components/SimCard';

export default function SimProfile(){
 const {id}=useParams();
 const dispatch=useDispatch();
 const {sims,error}=useSelector(s=>s.sims);
 const [loading,setLoading]=useState(true);
 const [update,setUpdate]=useState(''),[saving,setSaving]=useState(false),[updateError,setUpdateError]=useState('');
 const [timelineRevision,setTimelineRevision]=useState(0);
 const [retry,setRetry]=useState(0);
 const [verifiedId,setVerifiedId]=useState(null),[profileError,setProfileError]=useState('');
 const sim=verifiedId===id?sims.find(s=>s._id===id):null;
 useEffect(()=>{
  const controller=new AbortController();
  setLoading(true);setVerifiedId(null);setProfileError('');
  async function load(){
   await dispatch(fetchSims());
   if(controller.signal.aborted)return;
   try{
    const {data}=await api.get('/sims/'+id,{params:{populate:'false'},signal:controller.signal});
    if(controller.signal.aborted)return;
    if(data._id!==id) throw Error('Character identity mismatch');
    dispatch(mergeSims([data]));setVerifiedId(id);
   }catch(error){if(!controller.signal.aborted)setProfileError(error.response?.data?.error||error.message||'Could not load character.');}
   finally{if(!controller.signal.aborted)setLoading(false);}
  }
  load();setUpdate('');setUpdateError('');window.scrollTo(0,0);
  return ()=>controller.abort();
 },[dispatch,id,retry]);
 return <>
  <WorldNav/>
  <main className="workspace profile-workspace">
   <div className="profile-page-heading"><div className="eyebrow">A LIFE IN PROGRESS</div><h1>{sim?sim.name+'’s world':'Character profile'}</h1><p>Every detail tells a part of their story.</p></div>
   {loading&&!sim?<p role="status">Loading character…</p>:(profileError||error)&&!sim?<div role="alert" className="panel error">{profileError||error}<button className="btn btn-outline-secondary d-block mt-3" onClick={()=>setRetry(v=>v+1)}>Try again</button></div>:!sim?<div className="panel"><h2>Character unavailable</h2><p>This Sim may have been removed.</p><Link to="/sims">Return to your Sims</Link></div>:
   <div className="profile-layout"><aside className="profile-navigation"><div className="eyebrow">YOUR PEOPLE</div>{sims.map(s=><Link key={s._id} to={'/sims/'+s._id} aria-current={s._id===id?'page':undefined} className={s._id===id?'active':''}><span className="avatar">{s.name[0]}</span><span>{s.name}<small>Age {s.age}</small></span><span className="ms-auto">↗</span></Link>)}<Link className="profile-journal-link" to="/events">Open story journal →</Link></aside><div className="profile-content">
    <section className="panel personal-update">
     <div className="eyebrow">PERSONAL LIFE · {sim.lifeStatus==='deceased'?'DECEASED':'ALIVE'}</div>
     {sim.lifeStatus==='deceased'?<><h2>Life remembered</h2><p>This character’s life has ended. Their profile and past story remain available.</p></>:<>
      <h2>What’s changing for {sim.name}?</h2>
      <p>Describe a personal moment in your own words. Their relationships may feel the effects too.</p>
      <form onSubmit={async e=>{e.preventDefault();setSaving(true);setUpdateError('');try{await dispatch(submitPersonal({simId:sim._id,eventText:update})).unwrap();setUpdate('');setTimelineRevision(v=>v+1);}catch(error){setUpdateError(String(error));}finally{setSaving(false);}}}>
       <label className="visually-hidden" htmlFor="personal-update">Personal update</label>
       <textarea id="personal-update" className="form-control" rows="3" required maxLength="4000" value={update} onChange={e=>setUpdate(e.target.value)} placeholder="For example, they got a promotion, started dating someone, or moved to a new city…"/>
       {updateError&&<p role="alert" className="error">{updateError}</p>}
       <button className="btn btn-primary mt-3" disabled={saving||!update.trim()}>{saving?'Processing…':'Apply personal update ↗'}</button>
      </form>
     </>}
    </section>
    <SimCard key={sim._id} sim={sim} sims={sims} expanded/><SimTimeline key={sim._id} simId={sim._id} name={sim.name} revision={timelineRevision}/></div></div>}
  </main>
 </>;
}
