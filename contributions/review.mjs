// Pure review helpers; callers must authenticate actors and persist atomically.
export const normalize = value => String(value ?? '').normalize('NFC').trim().toLowerCase().replace(/\s+/gu,' ');
export function isbnKey(value) {
 const s=String(value??'').replace(/[\s-]/g,'').toUpperCase();
 if (/^\d{9}[\dX]$/.test(s) && [...s].reduce((a,c,i)=>a+(c==='X'?10:Number(c))*(10-i),0)%11===0) {
 const p='978'+s.slice(0,9); return p+((10-[...p].reduce((a,c,i)=>a+Number(c)*(i%2?3:1),0)%10)%10);
 }
 if (/^97[89]\d{10}$/.test(s) && [...s].reduce((a,c,i)=>a+Number(c)*(i%2?3:1),0)%10===0) return s;
 return null;
}
export function duplicateCandidates(book, records) {
 const isbn=isbnKey(book.isbn);
 return records.filter(r=>r.id!==book.id || !book.id).flatMap(r=>{
 const exact=isbn && isbn===isbnKey(r.isbn);
 const title=normalize(book.title), author=normalize(book.author);
 const similar=title && author && title===normalize(r.title) && author===normalize(r.author);
 return exact||similar?[{id:r.id,reason:exact?'isbn':'title-author'}]:[];
 });
}
export function review(submission, actor, decision, reason, currentRevision) {
 if(actor.role!=='moderator'||!actor.id||actor.id===submission.contributorId) throw Error('Independent moderator required');
 if(submission.status!=='pending') throw Error('Not pending');
 if(!['approved','rejected','needs-correction'].includes(decision)||!String(reason??'').trim()) throw Error('Decision and reason required');
 if(decision==='approved' && submission.baseRevision!==currentRevision) throw Error('Stale revision');
 return {...submission,status:decision,review:{actorId:actor.id,reason,decision}};
}
