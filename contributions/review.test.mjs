import test from 'node:test';
import assert from 'node:assert/strict';
import {isbnKey,duplicateCandidates,review,normalize} from './review.mjs';
test('ISBN conversion and checksum',()=>{assert.equal(isbnKey('0-306-40615-2'),'9780306406157');assert.equal(isbnKey('9780306406158'),null)});
test('Unicode and duplicate candidates',()=>{assert.equal(normalize('  ABC  '),'abc');assert.deepEqual(duplicateCandidates({title:'ಕನ್ನಡ',author:'A'},[{id:'1',title:'ಕನ್ನಡ',author:'a'}]),[{id:'1',reason:'title-author'}])});
test('moderation rejects stale revisions and self approval',()=>{const s={status:'pending',contributorId:'a',baseRevision:1};assert.throws(()=>review(s,{id:'a',role:'moderator'},'approved','ok',1));assert.throws(()=>review(s,{id:'b',role:'moderator'},'approved','ok',2));assert.equal(review(s,{id:'b',role:'moderator'},'approved','ok',1).status,'approved')});
