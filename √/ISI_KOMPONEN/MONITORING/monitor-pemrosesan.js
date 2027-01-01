const KEY="sqrtos.word-monitor.v1";
export function readHistory(){try{return JSON.parse(localStorage.getItem(KEY)||"[]")}catch{return []}}
export function saveRun(run){
  const all=readHistory();all.unshift(run);localStorage.setItem(KEY,JSON.stringify(all.slice(0,40)));return all.slice(0,40);
}
export function createRunId(){return globalThis.crypto?.randomUUID?.()||String(Date.now())}
