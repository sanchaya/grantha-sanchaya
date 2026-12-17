// Design fixtures only. All records, sellers, dates and prices are invented.
export const books = [
{id:'demo-01',title:'ಮಳೆಯ ನಂತರ',english:'After the Rain',author:'ಮಾದರಿ ಲೇಖಕ ೧',publisher:'ಮಾದರಿ ಪ್ರಕಾಶನ ಅ',category:'ಕಥೆಗಳು',status:'new',date:'2026-12-10',pages:156,price:220,color:'#536b60',seller:'demo-seller-1'},
{id:'demo-02',title:'ನದಿಯ ನೆನಪು',english:'River Memories',author:'ಮಾದರಿ ಲೇಖಕಿ ೨',publisher:'ಮಾದರಿ ಪ್ರಕಾಶನ ಆ',category:'ಕಾದಂಬರಿ',status:'new',date:'2026-12-05',pages:248,price:320,color:'#604778',seller:'demo-seller-2'},
{id:'demo-03',title:'ಅಂಗಳದ ಬೆಳಕು',english:'Courtyard Light',author:'ಮಾದರಿ ಲೇಖಕ ೩',publisher:'ಮಾದರಿ ಪ್ರಕಾಶನ ಅ',category:'ಕವನ',status:'new',date:'2026-11-28',pages:108,price:160,color:'#9b5942',seller:'demo-seller-1'},
{id:'demo-04',title:'ಹೆಜ್ಜೆಗಳ ಹಾದಿ',english:'Path of Footsteps',author:'ಮಾದರಿ ಲೇಖಕಿ ೪',publisher:'ಮಾದರಿ ಪ್ರಕಾಶನ ಇ',category:'ಪ್ರಬಂಧ',status:'new',date:'2026-11-20',pages:192,price:260,color:'#3d647d',seller:'demo-seller-2'},
{id:'demo-05',title:'ಹಸಿರು ಕಿಟಕಿ',english:'The Green Window',author:'ಮಾದರಿ ಲೇಖಕ ೫',publisher:'ಮಾದರಿ ಪ್ರಕಾಶನ ಆ',category:'ಕಥೆಗಳು',status:'upcoming',date:'2027-01-10',pages:144,price:null,color:'#547052',seller:null},
{id:'demo-06',title:'ಮಣ್ಣಿನ ಮಾತು',english:'Voices of Earth',author:'ಮಾದರಿ ಲೇಖಕಿ ೬',publisher:'ಮಾದರಿ ಪ್ರಕಾಶನ ಇ',category:'ಪ್ರಬಂಧ',status:'upcoming',date:'2027-02-01',pages:200,price:null,color:'#805647',seller:null},
{id:'demo-07',title:'ಹೊಸ ಆಕಾಶ',english:'A New Sky',author:'ಮಾದರಿ ಲೇಖಕ ೭',publisher:'ಮಾದರಿ ಪ್ರಕಾಶನ ಅ',category:'ಕವನ',status:'upcoming',date:'2027-02-20',pages:96,price:null,color:'#445a83',seller:null},
{id:'demo-08',title:'ಊರಿನ ಕಥೆ',english:'Village Story',author:'ಮಾದರಿ ಲೇಖಕಿ ೮',publisher:'ಮಾದರಿ ಪ್ರಕಾಶನ ಆ',category:'ಕಾದಂಬರಿ',status:'existing',date:'2022-05-01',pages:280,price:300,color:'#775675',seller:'demo-seller-1'}].map(b=>({...b,synthetic:true,isbn:null,language:'kn'}));
export const sellers=[{id:'demo-seller-1',name:'ಮಾದರಿ ಪುಸ್ತಕ ಮಳಿಗೆ ೧',location:'ಮಾದರಿ ಸ್ಥಳ ಅ',synthetic:true},{id:'demo-seller-2',name:'ಮಾದರಿ ಪುಸ್ತಕ ಮಳಿಗೆ ೨',location:'ಮಾದರಿ ಸ್ಥಳ ಆ',synthetic:true}];
export const normalize=value=>String(value??'').normalize('NFC').trim().toLocaleLowerCase();
export function filterBooks({query='',status='all',category='all'}={}){const words=normalize(query).split(/\s+/).filter(Boolean);return books.filter(b=>(status==='all'||b.status===status)&&(category==='all'||b.category===category)&&words.every(w=>normalize([b.title,b.english,b.author,b.publisher,b.isbn??''].join(' ')).includes(w))).sort((a,b)=>status==='upcoming'?a.date.localeCompare(b.date):b.date.localeCompare(a.date));}
export function bookById(id){return books.find(b=>b.id===id)}
export function sellerById(id){return sellers.find(s=>s.id===id)}
export const statuses={new:'ಹೊಸ ಬಿಡುಗಡೆ · New',upcoming:'ಮುಂಬರುವ · Upcoming',existing:'ಹಳೆಯ ಗ್ರಂಥ · Existing'};
