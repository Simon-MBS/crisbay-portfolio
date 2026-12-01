import { ArrowUpRight, MapPin } from 'lucide-react'

export default function ProjectCard({ project, onSelect }) {
  return <article className="project-card">
    <button className="project-image-button" onClick={() => onSelect(project)} aria-label={`View ${project.title} details`}>
      <img src={project.image} alt={project.title} loading="lazy" onError={e => { e.currentTarget.src = 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80' }}/>
      <span className="image-arrow"><ArrowUpRight size={20}/></span>
      {project.featured && <span className="featured-tag">FEATURED</span>}
    </button>
    <div className="project-meta"><span>{project.category}</span><span>{project.year}</span></div>
    <button className="project-title" onClick={() => onSelect(project)}>{project.title}<ArrowUpRight size={18}/></button>
    <p>{project.description}</p>
    <div className="project-location"><MapPin size={14}/>{project.location}</div>
  </article>
}