import {people,type Person,type Choice} from './data';
export type Entry={month:number;account:string;label:string;amount:number};
export type State={version:1;id:string;month:number;cash:number;debt:number;deposit:number;shopDeposit:number;commute:number;hours:number;income:number;expense:number;business:number;businessDebt:number;revenue:number;cost:number;draw:number;flags:string[];history:{month:number;choice:number;cash:number;result:string}[];ledger:Entry[]};
export function start(p:Person):State{return {version:1,id:p.id,month:0,cash:p.cash,debt:0,deposit:p.deposit,shopDeposit:p.business===undefined?0:20000000,commute:p.commute,hours:0,income:p.income,expense:p.expense,business:p.business??0,businessDebt:0,revenue:p.revenue??0,cost:p.cost??0,draw:p.draw??0,flags:[],history:[],ledger:[]};}
export function choose(state:State,index:number):State {
 const p=people.find(p=>p.id===state.id)!;if(state.month>=6) return state;
 const scene=p.scenes[state.month], choice=scene.choices[index];if(!choice||choice.requires&&!state.flags.includes(choice.requires))return state;
 const s=structuredClone(state),m=s.month+1;
 const post=(account:string,label:string,amount:number)=>{s.ledger.push({month:m,account,label,amount});if(account==='Household')s.cash+=amount;else if(account==='Shop')s.business+=amount;};
 if(p.business!==undefined){post('Shop','Trading revenue',s.revenue);post('Shop','Operating costs',-s.cost);const draw=Math.min(s.draw,Math.max(0,s.business));post('Shop','Owner draw',-draw);post('Household','Owner draw',draw);}else post('Household','Monthly resources',s.income);
 post('Household','Recurring expenses',-s.expense);
 const e=choice.effect;
 if(e.cash)post('Household',choice.label,e.cash);if(e.business)post('Shop',choice.label,e.business);
 if(e.deposit){s.shopDeposit+=e.deposit;s.ledger.push({month:m,account:'Restricted deposit',label:'Shop deposit change',amount:e.deposit});}
 s.income+=e.income??0;s.expense+=e.expense??0;s.revenue+=e.revenue??0;s.cost+=e.cost??0;s.commute+=e.commute??0;s.hours+=e.hours??0;
 if(e.flag&&!s.flags.includes(e.flag))s.flags.push(e.flag);
 if(s.cash<0){s.debt-=s.cash;s.cash=0;}if(s.business<0){s.businessDebt-=s.business;s.business=0;}
 s.history.push({month:m,choice:index,cash:s.cash,result:choice.result});s.month=m;return s;
}
export function reference(p:Person){let s=start(p);for(let i=0;i<6;i++)s=choose(s,1);return s;}
export function valid(s:unknown,id:string):s is State {try {const v=s as State;if(v.version!==1||v.id!==id||!Number.isInteger(v.month)||v.month<0||v.month>6||!Array.isArray(v.history)||v.history.length!==v.month)return false;let expected=start(people.find(p=>p.id===id)!);for(const h of v.history){if(!Number.isInteger(h.choice))return false;const next=choose(expected,h.choice);if(next===expected)return false;expected=next;}return JSON.stringify(expected)===JSON.stringify(v);}catch{return false;}}
export const costText=(c:Choice)=>c.detail;
