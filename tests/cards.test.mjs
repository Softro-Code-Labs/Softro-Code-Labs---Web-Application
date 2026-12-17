import {test} from 'node:test'
import assert from 'node:assert/strict'
import {contact,publicCard,sourceOf,validSlug} from '../src/lib/cards/profile.ts'

const company={name:'Example',url:'https://example.org',address:{street:'1, Street',town:'Town',country:'LK'}}
const input={name:'W L V De Zoysa',designation:'Lead, R&D; Software',phone:'+94700000000',email:'work@example.org',enabled:['phone','map']}
test('stable slug and allowlisted source links',()=>{
 assert.ok(validSlug('one-2'))
 for(const s of ['../admin','a/b','a?b','a%0a','a--b','a\n','A','card '])assert.ok(!validSlug(s))
 assert.deepEqual([null,'print','nfc','smart-qr','external'].map(sourceOf),['direct','print','nfc','smart-qr','unknown'])
})
test('public data and vCard enforce private fields and use CRLF',()=>{
 const card=publicCard({...input,internalId:42})
 assert.equal(card.email,'')
 assert.equal(card.internalId,undefined)
 const v=contact(card,company)
 assert.match(v,/N:De Zoysa;W L V;;;/)
 assert.ok(v.includes('TITLE:Lead\\, R&D\\; Software\r\n'))
 assert.ok(v.includes('ADR;TYPE=WORK:;;1\\, Street;Town;;;Sri Lanka'))
 assert.ok(!v.includes('EMAIL')&&!v.includes('URL:'))
 assert.ok(v.endsWith('END:VCARD\r\n'))
})
test('invalid links and control characters never become contact data',()=>{
 const card=publicCard({...input,enabled:['email','linkedin','meeting'],linkedin:'https://linkedin.com.example.org',meeting:'javascript:alert(1)',email:'a@b.co\r\nURL:https://evil.org'})
 assert.ok(!card.linkedin&&!card.meeting&&!card.email)
})
test('vCard folds UTF-8 at octet boundaries',()=>{
 const name='සිංහල'.repeat(12)
 const v=contact(publicCard({...input,name}),company)
 assert.ok(v.split('\r\n').every(line=>Buffer.byteLength(line)<=75))
 assert.ok(v.replace(/\r\n /g,'').includes('FN:'+name))
})

test('company details follow card permissions and override static defaults',()=>{
 const data={...input,companyName:'Pilot',office:'30, Main',website:'https://pilot.example.org'}
 const v=contact(publicCard({...data,enabled:['website','map']}),company)
 assert.ok(v.includes('ORG:Pilot') && v.includes('URL:https://pilot.example.org/') && v.includes('ADR;TYPE=WORK:;;30\\, Main;;;;'))
 assert.doesNotMatch(contact(publicCard({...data,enabled:[]}),company),/ADR;|URL:/)
 assert.equal(publicCard({...data,enabled:['website'],website:'javascript:alert(1)'}).website,undefined)
})
