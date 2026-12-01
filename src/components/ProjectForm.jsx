import { useState } from 'react'
import { Plus, X } from 'lucide-react'

const empty = { title: '', category: 'Access control', location: '', year: String(new Date().getFullYear()), description: '', image: '', featured: false }

export default function ProjectForm({ onAdd, onClose }) {
  const [form, setForm] = useState(empty)
  const [error, setError] = useState('')
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  function submit(e) {
    e.preventDefault()
    if (!form.title.trim() || !form.description.trim()) { setError('Please add a project title and description.'); return }
    onAdd({ ...form, id: crypto.randomUUID(), image: form.image.trim() || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80' })
    setForm(empty); setError(''); onClose()
  }

  return <div className="modal-backdrop" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
    <section className="form-modal" role="dialog" aria-modal="true" aria-labelledby="form-title">
      <div className="modal-heading"><div><span className="eyebrow">PORTFOLIO MANAGEMENT</span><h2 id="form-title">Add a project</h2></div><button className="icon-button" onClick={onClose} aria-label="Close"><X/></button></div>
      <p className="form-intro">Add a verified Crisbay project or solution to the showcase.</p>
      <form onSubmit={submit} className="project-form">
        <label>Project title *<input name="title" value={form.title} onChange={update} placeholder="e.g. Office access control upgrade" required/></label>
        <div className="form-row">
          <label>Category<select name="category" value={form.category} onChange={update}>{['Access control','Surveillance','Networking','HVAC','Electrical','Time & attendance','Other'].map(x => <option key={x}>{x}</option>)}</select></label>
          <label>Year<input name="year" value={form.year} onChange={update} inputMode="numeric"/></label>
        </div>
        <label>Location<input name="location" value={form.location} onChange={update} placeholder="e.g. Nairobi, Kenya"/></label>
        <label>Description *<textarea name="description" value={form.description} onChange={update} rows="3" placeholder="Describe the work delivered and its impact..." required/></label>
        <label>Image URL<input name="image" value={form.image} onChange={update} placeholder="https://... (optional)"/></label>
        <label className="check-label"><input type="checkbox" name="featured" checked={form.featured} onChange={update}/> Mark as featured</label>
        {error && <p className="form-error">{error}</p>}
        <button className="button button-primary form-submit" type="submit"><Plus size={17}/> Add to portfolio</button>
      </form>
    </section>
  </div>
}