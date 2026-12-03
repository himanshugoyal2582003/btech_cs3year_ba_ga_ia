export function validateContact(values){
  const errors={}
  if(String(values.name||'').trim().length<2)errors.name='Enter at least 2 characters.'
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(values.email||'').trim()))errors.email='Enter a valid email address.'
  if(!String(values.budget||'').trim())errors.budget='Select a budget range.'
  if(!String(values.service||'').trim())errors.service='Select a service.'
  if(String(values.message||'').trim().length<20)errors.message='Tell us a little more (20 characters minimum).'
  return errors
}
