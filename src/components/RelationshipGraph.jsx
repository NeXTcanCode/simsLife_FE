import React from 'react';
export default function RelationshipGraph({sim,sims}){
 return <div>{sim.relationships?.length?sim.relationships.map(r=><div key={String(r.sim)}>{sims.find(s=>s._id===r.sim)?.name||'Sim'} · {r.type} · {r.closeness}/10</div>):<small>No relationships yet.</small>}</div>;
}
