import { useEffect, useMemo, useState } from 'react'
import { Search, Plus, ArrowUpRight, SlidersHorizontal, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import ProjectCard from './components/ProjectCard.jsx'
import ProjectForm from './components/ProjectForm.jsx'
import ProjectModal from './components/ProjectModal.jsx'
import { starterProjects } from './data/projects.js'

const STORAGE_KEY = 'crisbay-portfolio-projects-v1'
const categories = ['All solutions', 'Access control', 'Surveillance', 'Networking', 'HVAC', 'Electrical', 'Time & attendance', 'Other']

export default function App() {
  const [projects, setProjects] = useState(() => {
    try { const saved = localStorage.getItem(STORAGE_KEY); return saved ? JSON.parse(saved) : starterProjects }
    catch { return starterProjects }
  })
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All solutions')
  const [showForm, setShowForm] = useState(false)
  const [selected, setSelected] = useState(null)

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(projects)) }, [projects])

  const filteredProjects = useMemo(() => projects.filter(project => {
    const matchesCategory = category === 'All solutions' || project.category === category
    const haystack = `${project.title} ${project.category} ${project.location} ${project.description}`.toLowerCase()
    return matchesCategory && haystack.includes(query.toLowerCase().trim())
  }), [projects, category, query])

  function addProject(project) { setProjects(current => [project, ...current]) }

  return <>
    <Header/>
    <main>
      <Hero/>
      <section className="intro-strip" id="about">
        <div className="section-kicker">01 / WHO WE ARE</div>
        <p>Crisbay Limited brings together <strong>security, technology and infrastructure</strong> to create safer, smarter and more efficient environments for businesses and institutions.</p>
        <a href="https://www.crisbay.com/" target="_blank" rel="noreferrer">Visit our website <ArrowUpRight size={16}/></a>
      </section>
      <section className="work-section" id="work">
        <div className="section-topline"><span className="eyebrow">SELECTED WORK & CAPABILITIES</span><span className="muted-count">{projects.length.toString().padStart(2, '0')} ENTRIES</span></div>
        <div className="work-heading"><div><h2>Solutions that make<br/><em>an impact.</em></h2><p>Explore the systems and services that help organisations work securely and seamlessly.</p></div><button className="button button-outline" onClick={() => setShowForm(true)}><Plus size={17}/> Add project</button></div>
        <div className="filter-bar">
          <div className="search-box"><Search size={18}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search projects, services or locations..." aria-label="Search projects"/></div>
          <div className="category-select"><SlidersHorizontal size={16}/><select value={category} onChange={e => setCategory(e.target.value)} aria-label="Filter by category">{categories.map(c => <option key={c}>{c}</option>)}</select></div>
        </div>
        <div className="category-pills">{categories.map(c => <button key={c} className={category === c ? 'pill active' : 'pill'} onClick={() => setCategory(c)}>{c}</button>)}</div>
        {filteredProjects.length ? <div className="project-grid">{filteredProjects.map(project => <ProjectCard key={project.id} project={project} onSelect={setSelected}/>)}</div> :
          <div className="empty-state"><Search size={28}/><h3>No matching projects</h3><p>Try another search term or category.</p><button className="text-link" onClick={() => { setQuery(''); setCategory('All solutions') }}>Clear filters</button></div>}
        <p className="portfolio-note">Portfolio entries are stored in this browser. Starter cards illustrate Crisbay's published service areas; replace them with approved project case studies before launch.</p>
      </section>
      <section className="cta-band" id="contact"><div><span className="eyebrow">HAVE A PROJECT IN MIND?</span><h2>Let's build a smarter<br/><em>way forward.</em></h2></div><a className="button button-light" href="mailto:sales@crisbaylimited.com">Start a conversation <ArrowUpRight size={17}/></a></section>
    </main>
    <footer className="footer"><div className="footer-brand"><span className="brand-mark"><ShieldCheck size={21}/></span><b>CRISBAY<span className="brand-dot">.</span></b><small>LIMITED</small></div><p>Innovative security and technology solutions for modern businesses.</p><div className="footer-contact"><a href="mailto:sales@crisbaylimited.com"><Mail size={15}/> sales@crisbaylimited.com</a><a href="tel:+254717310298"><Phone size={15}/> +254 717 310298</a><span><MapPin size={15}/> Phileo Arcade, Ruiru, Kenya</span></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Crisbay Limited. All rights reserved.</span><a href="https://www.crisbay.com/" target="_blank" rel="noreferrer">crisbay.com <ArrowUpRight size={13}/></a></div></footer>
    {showForm && <ProjectForm onAdd={addProject} onClose={() => setShowForm(false)}/>}
    <ProjectModal project={selected} onClose={() => setSelected(null)}/>
  </>
}