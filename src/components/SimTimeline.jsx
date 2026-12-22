import React,{useEffect,useState} from 'react';
import api from '../api/axiosClient';
import {label,negativeMeters} from './SimCard';

export default function SimTimeline({simId,name,revision}){
 const [page,setPage]=useState(1),[data,setData]=useState(null),[loading,setLoading]=useState(true),[error,setError]=useState(''),[retry,setRetry]=useState(0);
 useEffect(()=>{
  const controller=new AbortController();
  setLoading(true);setError('');
  api.get('/events/timeline/'+simId,{params:{page},signal:controller.signal})
   .then(r=>setData(r.data)).catch(e=>{if(!controller.signal.aborted)setError(e.response?.data?.error||'Could not load the timeline.');})
   .finally(()=>{if(!controller.signal.aborted)setLoading(false);});
  return ()=>controller.abort();
 },[simId,page,retry,revision]);
 return <section className="panel sim-timeline">
  <div className="eyebrow">LIFE HISTORY</div>
  <h2>{name}’s timeline</h2>
  <p className="timeline-intro">From their starting point through the experiences that shaped them.</p>
  {!loading&&!error&&page===1&&data?.origin&&<div className="timeline-origin"><div className="eyebrow">STARTING POINT · AGE {data.origin.age}</div><h3>{name}’s beginnings</h3><p>{data.origin.backstory}</p></div>}
  {loading?<p role="status">Loading timeline…</p>:error?<div role="alert"><p className="error">{error}</p><button className="btn btn-outline-secondary" onClick={()=>setRetry(retry+1)}>Try again</button></div>:!data?.entries.length?<p className="muted">No later moments recorded yet.</p>:<div className="timeline-list">
   {data.entries.map(entry=><article className="timeline-entry" key={entry._id}>
    <div className="eyebrow">Turn {entry.turnNumber} · {entry.scope==='personal'?'Personal':'Global'}</div>
    <h3>{entry.eventText}</h3>
    {entry.deceased&&<span className="event-choice-badge">Life ended</span>}
    {entry.reaction?.personalityChange&&<div className="timeline-personality"><strong>Personality development</strong><p>{entry.reaction.personalityChange.reason}</p><div className="timeline-deltas">{Object.entries(entry.reaction.personalityChange.after||{}).filter(([k,v])=>v!==entry.reaction.personalityChange.before?.[k]).map(([k,v])=><span className="metric-positive" key={k}>{label(k)} <b>{entry.reaction.personalityChange.before?.[k]} → {v}</b></span>)}</div></div>}
    {entry.reaction&&<><p>{entry.reaction.narrative}</p><div className="timeline-deltas">{Object.entries(entry.reaction.meterDeltas||{}).map(([k,v])=>{
     const delta=Number(v),good=negativeMeters.has(k)?delta<0:delta>0;
     return <span className={good?'metric-positive':'metric-negative'} key={k}>{label(k)} <b>{entry.reaction.before?.[k]??'–'} → {entry.reaction.after?.[k]??v}</b></span>;
    })}</div></>}
   </article>)}
  </div>}
  {!loading&&!error&&data&&<nav className="collection-pagination" aria-label="Timeline pages"><button className="btn btn-outline-secondary" disabled={page===1} onClick={()=>setPage(page-1)}>← Previous</button><span>Page {page}</span><button className="btn btn-outline-secondary" disabled={!data.hasNext} onClick={()=>setPage(page+1)}>Next →</button></nav>}
 </section>;
}
