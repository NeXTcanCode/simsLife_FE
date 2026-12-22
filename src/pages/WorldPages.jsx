import React,{useEffect,useState} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {useSearchParams} from 'react-router-dom';
import WorldNav from '../components/WorldNav';
import SimPreview from '../components/SimPreview';
import SimCreateForm from '../components/SimCreateForm';
import EventFeed from '../components/EventFeed';
import {fetchSims} from '../store/simSlice';
import {fetchHistory} from '../store/eventSlice';
export default function WorldPages({kind}){
 const dispatch=useDispatch(),{sims,status,error}=useSelector(s=>s.sims);
 const events=useSelector(s=>s.events);
 const [params,setParams]=useSearchParams();
 const page=Math.max(1,Number.parseInt(params.get('page'))||1);
 const [create,setCreate]=useState(false),[query,setQuery]=useState('');
 useEffect(()=>{dispatch(fetchSims());},[dispatch]);
 useEffect(()=>{if(kind==='events')dispatch(fetchHistory({page,limit:9}));window.scrollTo(0,0);},[dispatch,kind,page]);
 const filtered=sims.filter(s=>s.name.toLowerCase().includes(query.toLowerCase()));
 const total=Math.max(1,Math.ceil(filtered.length/9)),current=kind==='sims'?Math.min(page,total):page;
 const change=n=>setParams({page:String(n)});
 return <><WorldNav/><main className="workspace collection-page"><div className="collection-heading"><div><div className="eyebrow">{kind==='sims'?'THE PEOPLE IN YOUR WORLD':'ONE CHAPTER AT A TIME'}</div><h1>{kind==='sims'?'Your Sims':'Story journal'}</h1><p>{kind==='sims'?'Every life has a story worth exploring.':'Make a little history. Revisit the moments that matter.'}</p></div>{kind==='sims'&&<button className="btn btn-primary" onClick={()=>setCreate(true)}>+ Create Sim</button>}</div>
 {kind==='sims'?<><label className="roster-search">Find a character<input className="form-control" type="search" placeholder="Search by name…" value={query} onChange={e=>{setQuery(e.target.value);change(1);}}/></label>{status==='loading'&&<p role="status">Loading characters…</p>}{error&&<p role="alert" className="error">{error}</p>}<div className="roster-grid">{filtered.slice((current-1)*9,current*9).map(sim=><SimPreview key={sim._id} sim={sim}/>)}</div>{!filtered.length&&status!=='loading'&&<div className="panel empty-state"><h2>{query?'No matching characters':'Your world starts here.'}</h2><p>{query?'Try another name.':'Create your first Sim to begin.'}</p></div>}</>:<div className="journal-page"><EventFeed/></div>}
 <nav className="collection-pagination" aria-label={kind==='sims'?'Character pages':'Journal pages'}><button className="btn btn-outline-secondary" disabled={current===1||(kind==='events'&&events.status==='loading')} onClick={()=>change(current-1)}>← Previous</button><span>Page {current}{kind==='sims'?' of '+total:''}</span><button className="btn btn-outline-secondary" disabled={kind==='sims'?current>=total:events.status==='loading'||events.historyPage!==page||!events.hasNext} onClick={()=>change(current+1)}>Next →</button></nav>
 </main>{create&&<SimCreateForm close={()=>setCreate(false)}/>}</>;
}
