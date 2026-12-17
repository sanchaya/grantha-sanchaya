import test from 'node:test';
import assert from 'node:assert/strict';
import {books,sellers,filterBooks,bookById,sellerById} from '../portal/catalog.mjs';
test('all fixtures are synthetic; unique ids and no real ISBNs',()=>{assert.equal(new Set(books.map(b=>b.id)).size,books.length);assert.ok(books.every(b=>b.synthetic&&b.id.startsWith('demo-')&&b.isbn===null));assert.ok(sellers.every(s=>s.synthetic));});
test('Kannada and English searches',()=>{assert.equal(filterBooks({query:'ಮಳೆಯ'})[0].id,'demo-01');assert.equal(filterBooks({query:'AFTER THE RAIN'}).length,1);assert.equal(filterBooks({query:'NO SUCH BOOK'}).length,0);});
test('filters combine status and category',()=>{assert.deepEqual(filterBooks({status:'upcoming',category:'ಕಥೆಗಳು'}).map(b=>b.id),['demo-05']);assert.equal(filterBooks({status:'new'}).length,4);});
test('upcoming dates are sorted and have no seller or price',()=>{const upcoming=filterBooks({status:'upcoming'});assert.deepEqual(upcoming.map(b=>b.date),upcoming.map(b=>b.date).sort());assert.ok(upcoming.every(b=>b.price===null&&b.seller===null));});
test('edition links and seller references resolve safely',()=>{for(const b of books){assert.equal(bookById(b.id),b);if(b.seller)assert.ok(sellerById(b.seller));}assert.equal(bookById('missing'),undefined);});
