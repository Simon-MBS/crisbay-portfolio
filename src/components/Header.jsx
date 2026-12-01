import { ShieldCheck, Menu, X, ArrowUpRight } from 'lucide-react'
import { useState } from 'react'

export default function Header() {
  const [open, setOpen] = useState(false)
  return <header className="site-header">
    <a className="brand" href="#home" aria-label="Crisbay home">
      <span className="brand-mark"><ShieldCheck size={22} strokeWidth={2.5}/></span>
      <span>CRISBAY<span className="brand-dot">.</span><small>LIMITED</small></span>
    </a>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
    <nav className={open ? 'nav-links nav-open' : 'nav-links'}>
      <a href="#work" onClick={() => setOpen(false)}>Solutions</a>
      <a href="#about" onClick={() => setOpen(false)}>About us</a>
      <a href="#contact" className="nav-cta" onClick={() => setOpen(false)}>Talk to our team <ArrowUpRight size={16}/></a>
    </nav>
  </header>
}