import {useState} from 'react';
import {chapters,type Person} from './data';
import {choose,type State} from './engine';
const won=(n:number)=>'₩'+n.toLocaleString('en-US');

/** Projection uses the same pure reducer as confirmation; no save is written. */
export function ChoiceWorkbench({person,state,onCommit}:{person:Person;state:State;onCommit:(index:number)=>void}){
 const [selected,setSelected]=useState<number|null>(null);
 const scene=person.scenes[state.month];
 const next=selected===null?null:choose(state,selected);
 const rows=next?[
  ['Personal cash',won(state.cash),won(next.cash)],
  ['Uncovered costs',won(state.debt),won(next.debt)],
  ['Monthly expenses',won(state.expense),won(next.expense)],
  ['Commute each way',state.commute+' min',next.commute+' min'],
  ['Extra hours per week',(state.hours>0?'+':'')+state.hours+' h',(next.hours>0?'+':'')+next.hours+' h'],
  ...(person.business===undefined?[
   ['Monthly income',won(state.income),won(next.income)]
  ]:[
   ['Shop cash',won(state.business),won(next.business)],
   ['Shop shortfall',won(state.businessDebt),won(next.businessDebt)],
   ['Shop deposit',won(state.shopDeposit),won(next.shopDeposit)],
   ['Monthly shop sales',won(state.revenue),won(next.revenue)],
   ['Monthly shop costs',won(state.cost),won(next.cost)]
  ])
 ].filter(([label,before,after])=>label==='Personal cash'||label==='Shop cash'||before!==after):[];
 return <section className="workbench" aria-label="Explore your choices">
  <fieldset><legend>WHAT WILL YOU DO?</legend><p className="small">Pick one option, then confirm below.</p>
  <div className="choice-options">{scene.choices.map((choice,i)=>{
   const locked=!!choice.requires&&!state.flags.includes(choice.requires);
   return <label key={i} className={'choice-option'+(selected===i?' selected':'')+(locked?' locked':'')}>
    <input type="radio" name={'choice-'+person.id+'-'+state.month} checked={selected===i} disabled={locked} onChange={()=>setSelected(i)}/>
    <span className="choice-letter">{String.fromCharCode(65+i)}</span><span><b>{choice.label}</b><small>{choice.detail}</small>{locked&&<small>Unavailable: this route needed earlier preparation.</small>}</span>
   </label>
  })}</div></fieldset>
  <div aria-live="polite" aria-atomic="true" className="preview-announcement">{selected===null?'':'Selected: '+scene.choices[selected].label}</div>
  {next&&selected!==null&&<section className="choice-preview" aria-label="Choice preview">
   
   <details className="optional-preview"><summary>See the budget changes</summary><div className="preview-table-wrap"><table className="preview-table"><thead><tr><th>Budget & time</th><th>Now</th><th>After</th></tr></thead><tbody>{rows.map(([label,before,after])=><tr key={label}><th>{label}</th><td>{before}</td><td className={before!==after?'changed':''}>{after}</td></tr>)}</tbody></table></div><p className="small">Cash includes this month’s income and bills. Monthly changes start next month.</p></details>
   {next.debt>state.debt&&<p className="shortfall-note">This option leaves a personal shortfall of {won(next.debt-state.debt)} this month, carried forward in the model.</p>}
   <button className="primary" onClick={()=>onCommit(selected)}>Confirm choice</button>
  </section>}
 </section>
}

export function DecisionTrail({person,state}:{person:Person;state:State}){
 if(!state.history.length)return null;
 return <details className="decision-trail"><summary>Past choices · {state.history.length} {state.history.length===1?'decision':'decisions'}</summary>
  <p className="small"></p>
  {state.history.map(h=><details key={h.month}><summary>Month {h.month} · {chapters[h.month-1]}</summary><h3>{person.scenes[h.month-1].choices[h.choice].label}</h3><p>{h.result}</p><p className="small">Closing personal cash: {won(h.cash)}</p></details>)}
 </details>
}

export function SharedExpense({journeys}:{journeys:{person:Person;state:State;label:string}[]}){
 const [expense,setExpense]=useState(500000);
 return <section className="shared-expense" aria-label="Try a shared expense"><p className="eyebrow">TRY AN UNEXPECTED EXPENSE</p><h2>What if they had the same extra bill?</h2><p>Try the same bill against each closing cash reserve. Shop money and deposits stay separate.</p><label htmlFor="shared-bill">Unexpected expense <strong>{won(expense)}</strong></label><input id="shared-bill" type="range" min="0" max="2000000" step="50000" value={expense} onChange={e=>setExpense(Number(e.target.value))} aria-valuetext={won(expense)}/><div className="slider-scale"><span>₩0</span><span>₩2,000,000</span></div><div className="expense-results" aria-live="polite">{journeys.map(({person,state,label})=>{const remaining=Math.max(0,state.cash-expense),shortfall=Math.max(0,expense-state.cash);return <article key={person.id} style={{'--accent':person.color} as React.CSSProperties}><h3>{person.name}</h3><p className="small">{label}</p><div className="reserve-meter" role="img" aria-label={won(remaining)+' remaining from '+won(state.cash)}><span style={{width:(state.cash?remaining/state.cash*100:0)+'%'}}/></div><strong>{won(remaining)}</strong><p>personal cash remaining</p><p className="small">{shortfall?won(shortfall)+' of this bill is uncovered.':expense===0?'No expense deducted.':state.cash?Math.round(expense/state.cash*100)+'% of the cash reserve used.':'No cash reserve available.'}</p>{state.debt>0&&<p className="small">Existing carried shortfall: {won(state.debt)}</p>}</article>})}</div><p className="small">An example only. Your saved balances do not change.</p></section>
}
