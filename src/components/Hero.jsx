import { ArrowDown, ArrowUpRight, Shield, Wifi, Zap } from 'lucide-react'

export default function Hero() {
  return <section className="hero" id="home">
    <div className="hero-grid"></div>
    <div className="hero-copy">
      <div className="eyebrow"><span className="pulse"></span> SECURITY · TECHNOLOGY · INFRASTRUCTURE</div>
      <h1>Smarter spaces.<br/><em>Safer futures.</em></h1>
      <p className="hero-lede">Integrated security and technology solutions that help businesses protect what matters and operate with confidence.</p>
      <div className="hero-actions">
        <a className="button button-primary" href="#work">Explore our solutions <ArrowUpRight size={17}/></a>
        <a className="text-link" href="#about">Discover Crisbay <ArrowDown size={15}/></a>
      </div>
      <div className="hero-proof">
        <span><Shield size={17}/> Security-led</span><span><Wifi size={17}/> Connected systems</span><span><Zap size={17}/> Reliable support</span>
      </div>
    </div>
    <div className="hero-visual" aria-label="Modern secure building entrance">
      <div className="hero-photo"></div>
      <div className="floating-card"><span className="status-dot"></span><div><b>Integrated solutions</b><small>Designed around your operation</small></div></div>
      <div className="visual-caption"><span>01 / 03</span><span>Technology that works together</span></div>
    </div>
    <div className="hero-index">01 — 03</div>
  </section>
}