import React,{useEffect,useRef,useState} from 'react';
import {useDispatch} from 'react-redux';
import {createSim,updateSim} from '../store/simSlice';
import {label,domains} from './SimCard';

const icons={career:'↗',finance:'◈',health:'♡',family:'⌂',relationships:'∞',society:'◎',faith:'✧',growth:'✳'};
const endpoints={riskTolerance:['Cautious','Adventurous'],optimism:['Skeptical','Hopeful'],resilience:['Sensitive','Steadfast'],ambition:['Content','Driven'],loyalty:['Independent','Devoted'],insecurity:['Self-assured','Self-doubting']};

export default function SimCreateForm({close}){
 const dispatch=useDispatch();
 const [form,set]=useState({name:'',age:'',backstory:''});
 const [review,setReview]=useState(null),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 const dialog=useRef(null);
 useEffect(()=>{
  const previous=document.activeElement;
  const overflow=document.body.style.overflow;
  document.body.style.overflow='hidden';
  dialog.current?.focus();
  return ()=>{document.body.style.overflow=overflow;previous?.focus();};
 },[]);
 function keys(e){
  if(e.key==='Escape'&&!busy)close();
  if(e.key==='Tab'){
   const items=dialog.current.querySelectorAll('button:not(:disabled),input:not(:disabled),textarea:not(:disabled)');
   const first=items[0],last=items[items.length-1];
   if(e.shiftKey&&(document.activeElement===first||document.activeElement===dialog.current)){e.preventDefault();last?.focus();}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}
  }
 }
 async function submit(e){
  e.preventDefault();
  if(review&&!review.activeDomains.length){setError('Choose at least one area of life.');return;}
  setBusy(true);setError('');
  try{
   if(review){
    await dispatch(updateSim({id:review._id,traits:review.traits,activeDomains:review.activeDomains,baseline:review.baseline})).unwrap();close();
   }else{
    const sim=await dispatch(createSim({backstory:form.backstory,...(form.name.trim()?{name:form.name}:{}),...(form.age!==''?{age:+form.age}:{})})).unwrap();
    setReview(sim);dialog.current?.scrollTo({top:0});
   }
  }catch(e){setError(String(e));}finally{setBusy(false);}
 }
 return <div className="overlay character-overlay">
  <section className="panel dialog character-dialog" role="dialog" aria-modal="true" aria-labelledby="character-title" tabIndex={-1} ref={dialog} onKeyDown={keys}>
   <header className="character-header">
    <div className="character-step"><span>01 <span>Imagine</span></span><i/><span className={review?'current-step':''}>02 <span>Refine</span></span></div>
    <button className="close-btn character-close" aria-label="Close character editor" onClick={close} disabled={busy}>×</button>
    <div className="eyebrow">{review?'A PERSONALITY TAKES SHAPE':'EVERY LIFE HAS A BEGINNING'}</div>
    <h2 id="character-title">{review?'Meet your next story.':'Someone worth imagining.'}</h2>
    <p>{review?'A few finishing touches to make this life their own.':'Start with a few words. We’ll help bring the rest to life.'}</p>
   </header>
   <form onSubmit={submit}>
    <fieldset disabled={busy} className="character-body">
     {review?<>
      <div className="review-identity"><div className="review-avatar">{review.name?.charAt(0)}</div><div><span className="eyebrow">YOUR CHARACTER</span><h3>{review.name}</h3><p>{review.age} years old <span>·</span> A new chapter awaits</p></div><span className="identity-spark" aria-hidden="true">✧</span></div>
      <section className="review-section">
       <div className="review-section-heading"><div><h3>Their world</h3><p>Choose the parts of life that shape their story.</p></div><span>{review.activeDomains.length} active</span></div>
       <div className="domain-tiles">{Object.keys(domains).map(d=><label className={'domain-tile '+(review.activeDomains.includes(d)?'selected':'')} key={d}><input type="checkbox" checked={review.activeDomains.includes(d)} onChange={e=>{setError('');setReview({...review,activeDomains:e.target.checked?[...review.activeDomains,d]:review.activeDomains.filter(x=>x!==d)});}}/><span className="domain-icon" aria-hidden="true">{icons[d]}</span><span>{label(d)}</span><span className="domain-check" aria-hidden="true">{review.activeDomains.includes(d)?'✓':'+'}</span></label>)}</div>
      </section>
      <section className="review-section">
       <div className="review-section-heading"><div><h3>What makes them, them</h3><p>There’s no perfect personality. Just their own.</p></div><span>1 — 10</span></div>
       <div className="review-traits">{Object.entries(review.traits||{}).filter(([k])=>k!=='_id').map(([k,v])=><label className="trait-control review-trait" key={k}><span className="trait-label"><span>{label(k)}</span><span className="trait-score">{v}<small> / 10</small></span></span><input className="personality-range" type="range" min="1" max="10" value={v} style={{'--range-fill':((v-1)/9*100)+'%'}} onChange={e=>setReview({...review,traits:{...review.traits,[k]:+e.target.value}})}/><span className="trait-endpoints"><span>{endpoints[k]?.[0]||'Low'}</span><span>{endpoints[k]?.[1]||'High'}</span></span></label>)}</div>
      </section>
     </>:<>
      <label className="form-label w-100">Tell us about your character<textarea className="form-control character-backstory" rows="6" placeholder="Maya is a 28-year-old teacher who dreams of opening a bakery. She is close to her sister and worries about letting people down…" required maxLength="12000" value={form.backstory} onChange={e=>set({...form,backstory:e.target.value})}/></label>
      <div className="character-optional"><label className="form-label">Name <small>optional</small><input className="form-control" placeholder="Let the story decide" maxLength="100" value={form.name} onChange={e=>set({...form,name:e.target.value})}/></label><label className="form-label">Age <small>optional</small><input className="form-control" placeholder="Any chapter of life" type="number" min="0" max="120" value={form.age} onChange={e=>set({...form,age:e.target.value})}/></label></div>
     </>}
     {error&&<p className="error mt-3 mb-0" role="alert">{error}</p>}
    </fieldset>
    <footer className="character-footer"><p><span aria-hidden="true">✦</span> {review?'You can edit their personality anytime.':'A little imagination goes a long way.'}</p><button className="btn btn-primary" disabled={busy}>{busy?'Bringing it together…':review?'Save character':'Bring them to life'} <span aria-hidden="true">↗</span></button></footer>
   </form>
  </section>
 </div>;
}
