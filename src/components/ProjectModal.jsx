import { X, MapPin, CalendarDays } from 'lucide-react'
export default function ProjectModal({ project, onClose }) {
  if (!project) return null
  return <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
    <section className="detail-modal" role="dialog" aria-modal="true" aria-labelledby="detail-title">
      <button className="icon-button detail-close" onClick={onClose} aria-label="Close"><X/></button>
      <img src={project.image} alt={project.title}/>
      <div className="detail-content"><span className="eyebrow">{project.category}</span><h2 id="detail-title">{project.title}</h2><p>{project.description}</p><div className="detail-facts"><span><MapPin size={15}/>{project.location || 'Kenya'}</span><span><CalendarDays size={15}/>{project.year}</span></div></div>
    </section>
  </div>
}