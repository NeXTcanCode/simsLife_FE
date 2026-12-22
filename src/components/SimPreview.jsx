import React from 'react';
import {Link} from 'react-router-dom';
import {label} from './SimCard';

export default function SimPreview({sim}){
 return <Link className="panel sim-preview" to={'/sims/'+sim._id}>
  <div className="preview-heading"><span className="avatar">{sim.name[0]}</span><div><h3>{sim.name}</h3><small>Age {sim.age} · {sim.lifeStatus==='deceased'?'Deceased':sim.activeDomains.length+' areas of life'}</small></div><span className="preview-arrow" aria-hidden="true">↗</span></div>
  <p>{sim.currentSummary||sim.backstory}</p>
  <div className="preview-domains">{sim.activeDomains.map(d=><span key={d}>{label(d)}</span>)}</div>
  <div className="preview-footer">View profile & metrics <span aria-hidden="true">→</span></div>
 </Link>;
}
