import assert from 'node:assert/strict'
import { test } from 'node:test'
import { validateContact } from './validation.js'

test('contact validation reports required and malformed values',()=>{
  assert.deepEqual(validateContact({}),{
    name:'Enter at least 2 characters.',
    email:'Enter a valid email address.',
    budget:'Select a budget range.',
    service:'Select a service.',
    message:'Tell us a little more (20 characters minimum).'
  })
})

test('contact validation accepts trimmed valid values and enforces message length',()=>{
  const values={name:' A ',email:' person@example.com ',budget:'50K–1L',service:'Web design',message:'1234567890123456789'}
  assert.equal(validateContact(values).name,'Enter at least 2 characters.')
  assert.equal(validateContact({...values,name:'Alex'}).message,'Tell us a little more (20 characters minimum).')
  assert.deepEqual(validateContact({...values,name:'Alex',message:'12345678901234567890'}),{})
})
