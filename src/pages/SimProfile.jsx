import WorldNav from '../components/WorldNav';
import React,{useEffect,useState} from 'react';
import {Link,useParams} from 'react-router-dom';
import {useDispatch,useSelector} from 'react-redux';
import {fetchSims} from '../store/simSlice';
import SimCard from '../components/SimCard';

export default function SimProfile(){
 const {id}=useParams();
 const dispatch=useDispatch();
 const {sims,error}=useSelector(s=>s.sims);
 const [loading,setLoading]=useState(true);
 const sim=sims.find(s=>s._id===id);
 useEffect(()=>{
  let active=true;
  setLoading(true);
  dispatch(fetchSims()).finally(()=>{if(active)setLoading(false);});
  window.scrollTo(0,0);
  return ()=>{active=false;};
 },[dispatch,id]);
 return <>
  <WorldNav/>
  <main className="workspace profile-workspace">
   <div className="profile-page-heading"><div className="eyebrow">A LIFE IN PROGRESS</div><h1>{sim?sim.name+'’s world':'Character profile'}</h1><p>Every detail tells a part of their story.</p></div>
   {loading&&!sim?<p role="status">Loading character…</p>:error&&!sim?<div role="alert" className="panel error">{error}<button className="btn btn-outline-secondary d-block mt-3" onClick={()=>dispatch(fetchSims())}>Try again</button></div>:!sim?<div className="panel"><h2>Character unavailable</h2><p>This Sim may have been removed.</p><Link to="/sims">Return to your Sims</Link></div>:
   <div className="profile-layout"><aside className="profile-navigation"><div className="eyebrow">YOUR PEOPLE</div>{sims.map(s=><Link key={s._id} to={'/sims/'+s._id} aria-current={s._id===id?'page':undefined} className={s._id===id?'active':''}><span className="avatar">{s.name[0]}</span><span>{s.name}<small>Age {s.age}</small></span><span className="ms-auto">↗</span></Link>)}<Link className="profile-journal-link" to="/events">Open story journal →</Link></aside><div className="profile-content"><SimCard key={sim._id} sim={sim} sims={sims} expanded/></div></div>}
  </main>
 </>;
}
