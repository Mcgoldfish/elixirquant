import {validateStrategy} from './rules.js';
export function ruleFingerprint(definition){const d=validateStrategy(definition);const group=g=>JSON.stringify({match:g.rules.length===1?'all':g.match,rules:g.rules.map(r=>JSON.stringify(r)).sort()});return group(d.entry)+'|'+group(d.exit);}
export function resolveRunStrategy(run,entries){
 const config=run.config||{},ref=config.strategyRef;
 const matches=entry=>config.strategy==='custom'?entry.definition&&ruleFingerprint(entry.definition)===ruleFingerprint(config.custom):entry.kind==='builtin'&&entry.id===config.strategy;
 if(ref){const entry=entries.find(e=>e.id===ref);return entry&&matches(entry)?entry:null;}
 if(config.strategy!=='custom')return entries.find(matches)||null;
 const candidates=entries.filter(matches),named=candidates.filter(e=>e.name===config.custom.name);
 return named.length===1?named[0]:candidates.length===1?candidates[0]:null;
}
