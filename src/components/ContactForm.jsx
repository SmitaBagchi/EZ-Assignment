import React, {useState} from 'react'
const API_URL = 'https://vernanbackend.ezlab.in/api/contact-us/'

export default function ContactForm(){
  const [form, setForm] = useState({name:'', email:'', phone:'', message:''})
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({loading:false, success:null, message:''})

  function validate(){
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.phone.trim()) e.phone = 'Phone is required'
    if (!form.message.trim()) e.message = 'Message is required'
    return e
  }

  async function handleSubmit(ev){
    ev.preventDefault()
    setStatus({loading:false, success:null, message:''})
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) return

    setStatus(s => ({...s, loading:true}))
    try{
      const resp = await fetch(API_URL, {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(form)
      })
      if (!resp.ok){
        const txt = await resp.text()
        throw new Error(txt || 'Server error')
      }
      await resp.json()
      setStatus({loading:false, success:true, message:'Form Submitted'})
      setForm({name:'', email:'', phone:'', message:''})
    }catch(err){
      console.error(err)
      setStatus({loading:false, success:false, message:'Submission failed. Please try again.'})
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label className="floating">
          <input type="text" placeholder=" " value={form.name} onChange={e=>setForm(f=>({...f, name: e.target.value}))} className={errors.name?'error':''} />
          <span>Name</span>
        </label>
        {errors.name && <div className="field-error">{errors.name}</div>}
      </div>

      <div className="field">
        <label className="floating">
          <input type="email" placeholder=" " value={form.email} onChange={e=>setForm(f=>({...f, email: e.target.value}))} className={errors.email?'error':''} />
          <span>Email</span>
        </label>
        {errors.email && <div className="field-error">{errors.email}</div>}
      </div>

      <div className="field">
        <label className="floating">
          <input type="tel" placeholder=" " value={form.phone} onChange={e=>setForm(f=>({...f, phone: e.target.value}))} className={errors.phone?'error':''} />
          <span>Phone</span>
        </label>
        {errors.phone && <div className="field-error">{errors.phone}</div>}
      </div>

      <div className="field">
        <label className="floating">
          <textarea rows="5" placeholder=" " value={form.message} onChange={e=>setForm(f=>({...f, message: e.target.value}))} className={errors.message?'error':''} />
          <span>Message</span>
        </label>
        {errors.message && <div className="field-error">{errors.message}</div>}
      </div>

      <div className="form-actions">
        <button className="btn primary" type="submit" disabled={status.loading}>{status.loading ? 'Sending...' : 'Submit'}</button>
        <button type="button" className="btn ghost" onClick={()=>{ setForm({name:'', email:'', phone:'', message:''}); setErrors({}); setStatus({loading:false, success:null, message:''}) }}>Reset</button>
      </div>

      {status.message && <div className={`status ${status.success ? 'success' : 'error'}`}>{status.message}</div>}
    </form>
  )
}
