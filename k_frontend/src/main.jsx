import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { AnimatePresence, MotionConfig, motion, useScroll } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Menu, X, Zap, Globe2, Layers3, Gauge, Sparkles, Code2, ShoppingBag, LayoutDashboard, Palette, Wrench, Building2, Coffee, Shirt, HeartPulse, BriefcaseBusiness, Package } from 'lucide-react'
import { projects, industries } from './data'
import { validateContact } from './validation'
import './styles.css'

const fade = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: .7, ease: [0.22, 1, 0.36, 1] } } }
const container = { hidden: {}, show: { transition: { staggerChildren: .08 } } }
const industryLabels={REAL_ESTATE:'Real Estate',CAFE:'Cafe / Restaurant',CLOTHING:'Clothing',HEALTHCARE:'Healthcare',CRM:'CRM',ECOMMERCE:'E-commerce',OTHER:'Other'}
const API_BASE = (import.meta.env.VITE_API_URL || '/api/v1').replace(/\/+$/, '')
const apiUrl = path => `${API_BASE}${path}`

function normalizeProject(project){
  const sample=projects.find(item=>item.slug===project.slug)
  return {
    ...sample,
    ...project,
    label:industryLabels[project.industry]||sample?.label||project.industry,
    year:String(project.year||sample?.year||''),
    clientName:project.clientName||sample?.clientName||'',
    techStack:Array.isArray(project.techStack)?project.techStack:(sample?.techStack||[]),
    gallery:Array.isArray(project.gallery)?project.gallery:[],
    accent:sample?.accent||'#f2660a',
    visual:sample?.visual||'market',
    isSample:project.isSample??sample?.isSample??false
  }
}

function SampleNotice({children='Selected portfolio, team, and performance content is illustrative sample material; replace it with verified studio information.'}){
  return <p className="sample-notice" role="note">{children}</p>
}

function Logo({ small=false }) {
  return <a className={`logo ${small ? 'logo-small' : ''}`} href="/" aria-label="The Angaar Labs home">
    <span className="logo-mark"><span></span><Zap size={small ? 13 : 16} fill="currentColor" /></span>
    <span>ANGAAR<span>LABS</span></span>
  </a>
}

function Link({ href, children, className='', onClick }) {
  const active=window.location.pathname===href
  return <a href={href} className={`${className}${active?' active':''}`} aria-current={active?'page':undefined} onClick={(e) => { if (href.startsWith('/')) { e.preventDefault(); window.history.pushState({}, '', href); window.dispatchEvent(new PopStateEvent('popstate')); onClick?.() } }}>{children}</a>
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [light,setLight]=useState(()=>localStorage.getItem('angaar_theme')==='light')
  useEffect(() => { const f=()=>setScrolled(window.scrollY>24); addEventListener('scroll',f); return()=>removeEventListener('scroll',f)}, [])
  useEffect(()=>{document.documentElement.dataset.theme=light?'light':'dark';localStorage.setItem('angaar_theme',light?'light':'dark')},[light])
  useEffect(()=>{
    if(!open)return
    const closeOnEscape=event=>{if(event.key==='Escape')setOpen(false)}
    addEventListener('keydown',closeOnEscape)
    return()=>removeEventListener('keydown',closeOnEscape)
  },[open])
  const links=[['/', 'Home'], ['/about','About'], ['/story','Story'], ['/work','Work'], ['/services','Services']]
  return <>
    <header className={scrolled?'nav scrolled':'nav'}><div className="nav-inner">
      <Logo /><nav className="desktop-nav" aria-label="Main navigation">{links.map(([href,label])=><Link key={href} href={href}>{label}</Link>)}</nav>
      <Link href="/contact" className="nav-cta">Start a project <ArrowUpRight size={16}/></Link>
      <button className="theme-button" onClick={()=>setLight(v=>!v)} aria-label={light?'Switch to dark theme':'Switch to light theme'}>{light?'☾':'☀'}</button>
      <button className="menu-button" onClick={()=>setOpen(true)} aria-label="Open menu" aria-expanded={open}><Menu /></button>
    </div></header>
    <AnimatePresence>{open && <motion.div className="menu-overlay" role="dialog" aria-modal="true" aria-label="Site menu" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
      <button onClick={()=>setOpen(false)} aria-label="Close menu"><X/></button><Logo />
      <nav aria-label="Mobile navigation">{links.concat([['/contact','Start a project']]).map(([href,label])=><motion.div initial={{y:30,opacity:0}} animate={{y:0,opacity:1}} key={href}><Link href={href} onClick={()=>setOpen(false)}>{label}<ArrowUpRight/></Link></motion.div>)}</nav>
    </motion.div>}</AnimatePresence>
  </>
}

function Footer() {
  return <footer><div className="footer-top">
    <div><Logo/><p>We build digital experiences<br/>that earn attention.</p></div>
    <div><h4>Explore</h4><Link href="/about">About</Link><Link href="/story">Our story</Link><Link href="/work">Selected work</Link><Link href="/services">Services</Link></div>
    <div><h4>Connect</h4><span className="pending-social">Public studio email · confirm before launch</span><span className="pending-social">Instagram · add account URL</span><span className="pending-social">LinkedIn · add account URL</span><span className="pending-social">X · add account URL</span></div>
    <div><h4>The signal, rarely sent.</h4><Newsletter /></div>
  </div><div className="footer-bottom"><span>© 2026 The Angaar Labs</span><span>Made with intent.</span><button onClick={()=>scrollTo({top:0,behavior:'smooth'})}>Back to top <ArrowUpRight size={14}/></button></div></footer>
}

function Newsletter() {
  const [status,setStatus]=useState('idle')
  async function subscribe(e){
    e.preventDefault()
    const form=e.currentTarget
    setStatus('loading')
    try{
      const response=await fetch(apiUrl('/newsletter'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:new FormData(form).get('email')})})
      if(!response.ok)throw new Error('Subscription failed')
      setStatus('sent')
    }catch{setStatus('error')}
  }
  return status==='sent'?<p className="success-inline" role="status" aria-live="polite"><Check size={16}/> You're on the list.</p>:<form onSubmit={subscribe}><input name="email" type="email" required placeholder="Email address" aria-label="Email address"/><button aria-label="Subscribe" aria-busy={status==='loading'} disabled={status==='loading'}><ArrowRight/></button>{status==='error'&&<span className="form-error" role="alert">Could not subscribe. Please try again.</span>}</form>
}

function SectionHeading({ eyebrow,title,copy,dark=false }) {
  return <motion.div className="section-heading" variants={fade}><div><span className="eyebrow"><i/> {eyebrow}</span><h2>{title}</h2></div>{copy&&<p>{copy}</p>}</motion.div>
}

function Reveal({children,className=''}) { return <motion.div className={className} variants={fade} initial="hidden" whileInView="show" viewport={{once:true,amount:.15}}>{children}</motion.div>}

function ProjectVisual({project}) {
  return <div className={`project-visual visual-${project.visual||'market'}`} style={{'--accent':project.accent||'#f2660a'}}>
    {project.coverImage?.url?<img className="project-cover-image" src={project.coverImage.url} alt={project.coverImage.alt||`${project.title} project preview`} loading="lazy" decoding="async"/>:<><div className="visual-grid"/><div className="mock-browser"><div className="browser-top"><i/><i/><i/></div><div className="browser-content"><span>{project.label}</span><strong>{project.title}</strong><div className="browser-pill"/></div></div></>}
  </div>
}

function Home({portfolio,projectStatus}) {
  const [count,setCount]=useState(0)
  useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches){setCount(48);return}let n=0;const t=setInterval(()=>{n+=1;setCount(n);if(n>=48)clearInterval(t)},20);return()=>clearInterval(t)},[])
  const featured=portfolio.filter(project=>project.featured).slice(0,4)
  const featuredProjects=featured.length?featured:portfolio.slice(0,4)
  return <main>
    <section className="hero">
      <div className="ember ember-1"/><div className="ember ember-2"/><div className="ember ember-3"/>
      <motion.div className="hero-content" initial="hidden" animate="show" variants={container}>
        <motion.div variants={fade} className="hero-kicker"><span/><b>Independent digital studio</b><span>India · Worldwide</span></motion.div>
        <motion.h1 variants={fade}>We build<br/><em>digital fire.</em></motion.h1>
        <motion.div variants={fade} className="hero-bottom"><p>Strategy, design and development for brands that refuse to blend in.</p><div><Link href="/work" className="button primary">Explore our work <ArrowUpRight/></Link><Link href="/contact" className="button ghost">Start a project</Link></div></motion.div>
      </motion.div>
      <button className="scroll-hint" onClick={()=>document.querySelector('.marquee')?.scrollIntoView({behavior:'smooth'})}><span>Scroll to ignite</span><ChevronDown/></button>
    </section>

    <div className="marquee"><div className="marquee-track">{[...industries,...industries].flatMap((x,i)=><span key={i}>{x[0]} <b>✦</b></span>)}</div></div>

    <section className="section services-preview"><SectionHeading eyebrow="What we make" title="Built for impact." copy="One studio. Every digital touchpoint. From the first sketch to the final deploy."/>
      <motion.div className="service-grid" variants={container} initial="hidden" whileInView="show" viewport={{once:true}}>
        {[['01','Web experiences','Sites that turn first impressions into lasting action.',Globe2],['02','Digital products','Fast, useful platforms built around real behaviour.',Layers3],['03','E-commerce','Stores engineered for discovery, desire and conversion.',ShoppingBag],['04','Growth systems','CRM, dashboards and tools that make teams sharper.',Gauge]].map(([num,title,copy,Icon])=><motion.article variants={fade} className="service-card" key={title}><div className="card-top"><span>{num}</span><Icon/></div><h3>{title}</h3><p>{copy}</p><Link href="/services" className="text-link">See capability <ArrowRight/></Link></motion.article>)}
      </motion.div>
    </section>

    <section className="section work-preview"><SectionHeading eyebrow="Selected work" title="Proof, not promises." copy="A few recent sparks."/>
      {projectStatus!=='ready'?<SampleNotice>Showing local sample projects because the project API is unavailable. Replace these examples with verified work before publishing.</SampleNotice>:portfolio.some(project=>project.isSample)&&<SampleNotice>Sample case studies and results are illustrative, not claims about completed client work.</SampleNotice>}
      <motion.div className="featured-grid" variants={container} initial="hidden" whileInView="show" viewport={{once:true,amount:.1}}>
        {featuredProjects.map((p,i)=><motion.article variants={fade} className={`featured-card featured-${i}`} key={p.slug}><Link href={`/work/${p.slug}`}><ProjectVisual project={p}/><div className="project-meta"><div><span>{p.label} · {p.year}{p.isSample?' · Sample':''}</span><h3>{p.title}</h3></div><span className="round-arrow"><ArrowUpRight/></span></div></Link></motion.article>)}
      </motion.div>
      <div className="center-link"><Link href="/work" className="button outline">View all projects <ArrowRight/></Link></div>
    </section>

    <section className="industries section"><SectionHeading eyebrow="Where we work" title="Different worlds.<br/>Same standard."/>
      <motion.div className="industry-grid" variants={container} initial="hidden" whileInView="show" viewport={{once:true}}>
        {[Building2,Coffee,Shirt,HeartPulse,BriefcaseBusiness,Package].map((Icon,i)=><motion.article variants={fade} key={industries[i][0]}><Icon/><div><h3>{industries[i][0]}</h3><p>{industries[i][1]}</p></div><ArrowUpRight/></motion.article>)}
      </motion.div>
    </section>

    <section className="stats"><div className="stat"><strong>{count}<sup>+</sup></strong><span>Projects shipped</span></div><div className="stat"><strong>06</strong><span>Industries served</span></div><div className="stat"><strong>03</strong><span>Years building</span></div><div className="stat"><strong>98<sup>%</sup></strong><span>Client satisfaction*</span></div><SampleNotice>Illustrative figures for the design preview. Replace with verified studio metrics.</SampleNotice></section>

    <section className="section process"><SectionHeading eyebrow="How we move" title="No theatre.<br/>Just momentum."/>
      <div className="process-line">{[['01','Discover','We ask, listen and find the sharpest problem.'],['02','Design','We shape the idea into a clear, distinct experience.'],['03','Build','We engineer every detail for speed and reliability.'],['04','Launch','We ship, learn and keep improving what matters.']].map(([n,title,copy])=><Reveal className="process-step" key={n}><span>{n}</span><h3>{title}</h3><p>{copy}</p></Reveal>)}</div>
    </section>

    <section className="testimonial"><Reveal><span className="eyebrow">Sample testimonial · illustrative only</span><span className="quote-mark">“</span><blockquote>Their team didn’t just deliver a website. They gave our brand a digital presence with real pull.</blockquote><div className="quote-author"><div>SC</div><p><strong>Sample client</strong><span>Illustrative quote — not a real testimonial</span></p></div></Reveal></section>
    <section className="cta-band"><div><span>Have a bold idea?</span><h2>Let’s set it <em>on fire.</em></h2></div><Link href="/contact" className="cta-circle">Start a project <ArrowUpRight/></Link></section>
  </main>
}

function About() {
  return <main className="inner-page"><PageHero eyebrow="About the studio" title={<>Small team.<br/><em>Serious fire.</em></>} copy="We are strategists, designers and developers making the web a little less ordinary."/>
    <section className="section about-story"><Reveal><span className="eyebrow"><i/> Who we are</span><h2>We believe the best digital work feels inevitable—not decorated.</h2></Reveal><div className="about-grid"><Reveal><p>The Angaar Labs is an independent web studio for ambitious businesses. We combine clarity in thinking with craft in execution, so every interaction has a purpose.</p></Reveal><Reveal><div className="values"><div><span>01</span><h3>Own the outcome</h3><p>We care about impact, not just deliverables.</p></div><div><span>02</span><h3>Keep it clear</h3><p>Direct communication. No unnecessary complexity.</p></div><div><span>03</span><h3>Make it distinct</h3><p>Original thinking should be visible in every pixel.</p></div></div></Reveal></div></section>
    <section className="team section"><SectionHeading eyebrow="The crew" title="A focused unit."/><SampleNotice>Team names and portraits are placeholders. Replace them with actual team members before publishing.</SampleNotice><div className="team-grid">{[['01','Team member 1','Creative Director'],['02','Team member 2','Design Lead'],['03','Team member 3','Engineering Lead'],['04','Team member 4','Strategy & Growth']].map(([initials,name,role])=><Reveal className="team-card" key={name}><div className="portrait"><span>{initials}</span></div><h3>{name}</h3><p>{role}</p></Reveal>)}</div></section>
  </main>
}

function PageHero({ eyebrow, title, copy }) {
  return <section className="page-hero"><motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.7}}><span className="eyebrow"><i/> {eyebrow}</span><h1>{title}</h1><p>{copy}</p></motion.div></section>
}

function Story() {
  const milestones=[
    ['2023','The spark','A tiny team starts building digital experiences after midnight.'],
    ['2024','The first fire','We ship our first ten products across food, fashion and real estate.'],
    ['2025','The studio grows','A full in-house unit brings strategy, design and engineering together.'],
    ['Next','The horizon','More ambitious brands. More useful products. A bigger footprint.']
  ]
  return <main className="inner-page"><PageHero eyebrow="Our story" title={<>Built from<br/><em>one small spark.</em></>} copy="The journey behind the studio—and the future we are building toward."/>
    <section className="story-timeline section"><SampleNotice>Timeline dates and milestones are sample content. Replace with the studio’s verified history.</SampleNotice>{milestones.map(([year,title,copy],i)=><Reveal className="timeline-row" key={year}><span>{year}</span><div><b>{i===0?'Origin':i===3?'Vision':'Chapter 0'+(i+1)}</b><h2>{title}</h2></div><p>{copy}</p></Reveal>)}</section>
  </main>
}

function Services() {
  const services=[
    ['Web Design','Interfaces that make a brand feel immediate.',['Strategy','UX / UI','Design systems'],Palette],
    ['Web Development','Fast, resilient builds made for the real world.',['Frontend','Backend','CMS'],Code2],
    ['E-commerce','Shopping journeys that move with purpose.',['Store strategy','Checkout','Integrations'],ShoppingBag],
    ['CRM & Dashboards','Complex work made clear and usable.',['Data UX','Internal tools','Automation'],LayoutDashboard],
    ['Branding','A visual language with an unmistakable pulse.',['Identity','Art direction','Launch kits'],Sparkles],
    ['Maintenance','Keep the experience sharp after launch.',['Monitoring','Iteration','Support'],Wrench]
  ]
  return <main className="inner-page"><PageHero eyebrow="Capabilities" title={<>From idea to<br/><em>live experience.</em></>} copy="Strategy, design and technology in one continuous process."/>
    <section className="service-detail section">{services.map(([title,copy,items,Icon],i)=><Reveal className="service-detail-row" key={title}><span>{String(i+1).padStart(2,'0')}</span><Icon/><div><h2>{title}</h2><p>{copy}</p></div><ul>{items.map(x=><li key={x}><Check/> {x}</li>)}</ul></Reveal>)}</section>
  </main>
}

function Work({portfolio,projectStatus}) {
  const [filter,setFilter]=useState('ALL')
  const filters=['ALL','REAL_ESTATE','CAFE','CLOTHING','HEALTHCARE','CRM','ECOMMERCE','OTHER']
  const shown=filter==='ALL'?portfolio:portfolio.filter(p=>p.industry===filter)
  return <main className="inner-page"><PageHero eyebrow="Our work" title={<>Selected<br/><em>sparks.</em></>} copy="Digital work across industries, always with a clear point of view."/>
    <section className="work-page section">{projectStatus!=='ready'?<SampleNotice>Showing local sample projects because the project API is unavailable. Replace these examples with verified work before publishing.</SampleNotice>:portfolio.some(project=>project.isSample)&&<SampleNotice>Sample case studies and results are illustrative, not claims about completed client work.</SampleNotice>}<div className="filters" role="group" aria-label="Filter projects by industry">{filters.map(f=><button type="button" aria-pressed={filter===f} className={filter===f?'active':''} onClick={()=>setFilter(f)} key={f}>{industryLabels[f]||'All'} </button>)}</div>
      <motion.div className="work-grid" layout>{shown.map(p=><motion.article layout key={p.slug} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}><Link href={`/work/${p.slug}`}><ProjectVisual project={p}/><div className="project-meta"><div><span>{p.label} · {p.year}{p.isSample?' · Sample':''}</span><h3>{p.title}</h3></div><span className="round-arrow"><ArrowUpRight/></span></div></Link></motion.article>)}</motion.div>
      {!shown.length&&<p className="empty-state">No projects in this industry yet.</p>}
    </section>
  </main>
}

function CaseStudy({slug,portfolio}) {
  const project=portfolio.find(p=>p.slug===slug)
  if(!project)return <NotFound/>
  const index=portfolio.findIndex(p=>p.slug===project.slug)
  const next=portfolio[(index+1)%portfolio.length]
  return <main className="case-page"><header className="case-hero" style={{'--accent':project.accent}}><div><span className="eyebrow"><i/> {project.label} · {project.year}{project.isSample?' · Sample case study':''}</span><h1>{project.title}</h1><p>{project.summary}</p></div><ProjectVisual project={project}/></header>
    {project.isSample&&<SampleNotice>Illustrative sample project. Client details, outcomes, and metrics must be replaced with verified information.</SampleNotice>}
    <section className="case-details"><div><span>Client</span><strong>{project.clientName||'Studio project'}</strong></div><div><span>Industry</span><strong>{project.label}</strong></div><div><span>Year</span><strong>{project.year}</strong></div><div><span>Technology</span><strong>{project.techStack.join(' · ')||'Not specified'}</strong></div></section>
    <section className="case-content section"><Reveal><span>01 / The problem</span><h2>{project.problem||'Project challenge details to be added.'}</h2></Reveal><Reveal><span>02 / The solution</span><h2>{project.solution||'Solution details to be added.'}</h2></Reveal>{project.gallery?.length?<div className="case-gallery">{project.gallery.map((image,index)=><img key={`${image.url}-${index}`} src={image.url} alt={image.alt||`${project.title} project image ${index+1}`} loading="lazy" decoding="async"/>)}</div>:<div className="case-visual" style={{'--accent':project.accent}}><div className="case-frame"><span>{project.title}</span><strong>Built for<br/>momentum.</strong></div></div>}<Reveal className="case-result"><span>03 / The result{project.isSample?' · illustrative sample':''}</span><h2>{project.result||'Add a verified project outcome.'}</h2></Reveal></section>
    {next&&portfolio.length>1&&<Link href={`/work/${next.slug}`} className="next-project"><span>Next project</span><h2>{next.title}<ArrowUpRight/></h2></Link>}
  </main>
}

function Contact() {
  const [status,setStatus]=useState('idle')
  const [errors,setErrors]=useState({})
  const [formError,setFormError]=useState('')
  async function submit(e){
    e.preventDefault(); setStatus('loading'); setErrors({}); setFormError('')
    const formElement=e.currentTarget
    const body=Object.fromEntries(new FormData(formElement))
    const clientErrors=validateContact(body)
    if(Object.keys(clientErrors).length){
      setErrors(clientErrors)
      setFormError('Please correct the highlighted fields.')
      setStatus('error')
      formElement.elements[Object.keys(clientErrors)[0]]?.focus()
      return
    }
    try{
      const r=await fetch(apiUrl('/contact'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
      const data=await r.json()
      if(!r.ok){
        setStatus('error')
        setErrors(Object.fromEntries((data.error?.details||[]).map(d=>[d.path,d.message])))
        setFormError(data.error?.code==='TOO_MANY_REQUESTS'?'Too many enquiries. Please wait a few minutes and try again.':(data.error?.message||'Something went wrong. Please try again.'))
        return
      }
      setStatus('success');formElement.reset()
    }catch{setStatus('error');setFormError('Could not reach the studio. Please try again.')}
  }
  return <main className="inner-page contact-page"><PageHero eyebrow="Start a project" title={<>Tell us what<br/><em>needs to burn bright.</em></>} copy="Share the basics. We’ll reply within one working day."/>
    <section className="contact-layout section"><aside><h3>Public contact</h3><p className="pending-social">Verified studio email to be added before launch.</p><div><h3>Location</h3><p className="pending-social">Studio location to be confirmed.</p></div><div className="social-row"><span className="pending-social">Instagram · add account URL</span><span className="pending-social">LinkedIn · add account URL</span><span className="pending-social">X · add account URL</span></div></aside>
      <form className="contact-form" onSubmit={submit} noValidate>
        <div className="form-grid"><label htmlFor="contact-name">What should we call you?<input id="contact-name" name="name" required placeholder="Your name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name?'contact-name-error':undefined}/>{errors.name&&<span id="contact-name-error" role="alert">{errors.name}</span>}</label><label htmlFor="contact-email">Work email<input id="contact-email" name="email" type="email" required placeholder="you@company.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email?'contact-email-error':undefined}/>{errors.email&&<span id="contact-email-error" role="alert">{errors.email}</span>}</label></div>
        <div className="form-grid"><label htmlFor="contact-company">Company<input id="contact-company" name="company" placeholder="Company / brand"/></label><label htmlFor="contact-budget">Budget range<select id="contact-budget" name="budget" required aria-invalid={Boolean(errors.budget)} aria-describedby={errors.budget?'contact-budget-error':undefined}><option value="">Select range</option><option>Under ₹50K</option><option>₹50K – ₹1L</option><option>₹1L – ₹3L</option><option>₹3L+</option></select>{errors.budget&&<span id="contact-budget-error" role="alert">{errors.budget}</span>}</label></div>
        <label htmlFor="contact-service">What do you need?<select id="contact-service" name="service" required aria-invalid={Boolean(errors.service)} aria-describedby={errors.service?'contact-service-error':undefined}><option value="">Select a service</option><option>Web design</option><option>Web development</option><option>E-commerce</option><option>CRM / Dashboard</option><option>Branding</option><option>Maintenance</option></select>{errors.service&&<span id="contact-service-error" role="alert">{errors.service}</span>}</label>
        <label htmlFor="contact-message">Tell us about the project<textarea id="contact-message" name="message" required rows="5" placeholder="The idea, the challenge, the timing..." aria-invalid={Boolean(errors.message)} aria-describedby={errors.message?'contact-message-error':undefined}/>{errors.message&&<span id="contact-message-error" role="alert">{errors.message}</span>}</label>
        {status==='success'&&<div className="form-success" role="status" aria-live="polite"><Check/> Your brief is with us. We’ll be in touch shortly.</div>}
        {status==='error'&&formError&&<div className="form-error" role="alert">{formError}</div>}
        <button className="button primary submit-button" disabled={status==='loading'} aria-busy={status==='loading'}>{status==='loading'?'Sending...':'Send enquiry'} <ArrowUpRight/></button>
      </form>
    </section>
  </main>
}

function Admin() {
  const [token,setToken]=useState(localStorage.getItem('angaar_token'))
  const [enquiries,setEnquiries]=useState([])
  const [projects,setProjects]=useState([])
  const [tab,setTab]=useState('enquiries')
  const [projectMessage,setProjectMessage]=useState('')
  const [error,setError]=useState('')
  const [adminLoading,setAdminLoading]=useState(false)
  const [editingProject,setEditingProject]=useState(null)
  const [enquiryFilters,setEnquiryFilters]=useState({status:'',from:'',to:''})
  async function login(e){
    e.preventDefault()
    const form=new FormData(e.currentTarget)
    setError('')
    try{
      const response=await fetch(apiUrl('/auth/login'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:form.get('email'),password:form.get('password')})})
      const result=await response.json()
      if(!response.ok)throw new Error(result.error?.message||'Login failed')
      localStorage.setItem('angaar_token',result.data.accessToken)
      setToken(result.data.accessToken)
    }catch(err){setError(err.message||'Login failed')}
  }
  useEffect(()=>{
    if(!token)return
    let active=true
    async function loadDashboard(){
      setAdminLoading(true)
      setError('')
      try{
        const headers={Authorization:`Bearer ${token}`}
        const params=new URLSearchParams({page:'1',limit:'50'})
        if(enquiryFilters.status)params.set('status',enquiryFilters.status)
        const [enquiryResponse,projectResponse]=await Promise.all([
          fetch(apiUrl(`/enquiries?${params}`),{headers}),
          fetch(apiUrl('/projects?includeUnpublished=true&limit=50'),{headers})
        ])
        const [enquiryResult,projectResult]=await Promise.all([enquiryResponse.json(),projectResponse.json()])
        if(!enquiryResponse.ok||!projectResponse.ok)throw new Error(enquiryResult.error?.message||projectResult.error?.message||'Could not load the dashboard')
        if(active){
          const from=enquiryFilters.from?new Date(`${enquiryFilters.from}T00:00:00.000Z`).getTime():null
          const to=enquiryFilters.to?new Date(`${enquiryFilters.to}T23:59:59.999Z`).getTime():null
          setEnquiries((enquiryResult.data?.items||[]).filter(enquiry=>{
            const createdAt=new Date(enquiry.createdAt).getTime()
            return (from===null||createdAt>=from)&&(to===null||createdAt<=to)
          }))
          setProjects((projectResult.data?.items||[]).map(normalizeProject))
        }
      }catch(err){if(active)setError(err.message||'Could not load the dashboard')}
      finally{if(active)setAdminLoading(false)}
    }
    loadDashboard()
    return()=>{active=false}
  },[token,enquiryFilters])
  if(!token)return <main className="admin-login"><form onSubmit={login}><Logo/><h1>Studio login</h1>{error&&<p className="form-error" role="alert">{error}</p>}<label>Email<input name="email" type="email" autoComplete="username" required/></label><label>Password<input name="password" type="password" autoComplete="current-password" required/></label><button className="button primary">Enter dashboard</button></form></main>
  async function saveProject(e){
    e.preventDefault()
    const form=e.currentTarget
    const f=new FormData(form)
    const title=String(f.get('title')||'').trim()
    const imageUrl=String(f.get('coverImageUrl')||'').trim()
    const gallery=String(f.get('galleryUrls')||'').split(/\r?\n/).map(url=>url.trim()).filter(Boolean).map((url,index)=>({url,alt:`${title} gallery image ${index+1}`}))
    const year=String(f.get('year')||'').trim()
    const body={
      title,
      slug:String(f.get('slug')||'').trim(),
      industry:f.get('industry'),
      summary:String(f.get('summary')||'').trim(),
      clientName:String(f.get('clientName')||'').trim(),
      year:year?Number(year):undefined,
      problem:String(f.get('problem')||'').trim(),
      solution:String(f.get('solution')||'').trim(),
      result:String(f.get('result')||'').trim(),
      techStack:String(f.get('techStack')||'').split(',').map(value=>value.trim()).filter(Boolean),
      liveUrl:String(f.get('liveUrl')||'').trim(),
      coverImage:imageUrl?{url:imageUrl}:undefined,
      gallery:gallery.map(image=>({url:image.url})),
      featured:f.get('featured')==='on',
      isPublished:f.get('isPublished')==='on'
    }
    setError('')
    setProjectMessage('')
    setAdminLoading(true)
    try{
      const editingId=editingProject?.id||editingProject?._id||editingProject?.slug
      const response=await fetch(apiUrl(editingProject?`/projects/${encodeURIComponent(editingId)}`:'/projects'),{
        method:editingProject?'PATCH':'POST',
        headers:{'Content-Type':'application/json',Authorization:`Bearer ${token}`},
        body:JSON.stringify(body)
      })
      const result=await response.json()
      if(!response.ok)throw new Error(result.error?.message||'Could not save project')
      const saved=normalizeProject(result.data)
      setProjects(previous=>editingProject?previous.map(project=>(project.id||project._id||project.slug)===editingId?saved:project):[saved,...previous])
      setProjectMessage(result.message||'Project saved')
      window.dispatchEvent(new Event('angaar:projects-updated'))
      setEditingProject(null)
      form.reset()
    }catch(err){setError(err.message||'Could not save project')}
    finally{setAdminLoading(false)}
  }
  async function deleteProject(project){
    if(!confirm(`Delete ${project.title}?`))return
    setError('')
    try{
      const response=await fetch(apiUrl(`/projects/${encodeURIComponent(project.id||project._id||project.slug)}`),{method:'DELETE',headers:{Authorization:`Bearer ${token}`}})
      const result=await response.json()
      if(!response.ok)throw new Error(result.error?.message||'Could not delete project')
      setProjects(previous=>previous.filter(item=>item.slug!==project.slug))
      setProjectMessage('Project deleted')
      window.dispatchEvent(new Event('angaar:projects-updated'))
    }catch(err){setError(err.message||'Could not delete project')}
  }
  async function toggleProject(project){
    setError('')
    try{
      const response=await fetch(apiUrl(`/projects/${encodeURIComponent(project.id||project._id||project.slug)}`),{method:'PATCH',headers:{'Content-Type':'application/json',Authorization:`Bearer ${token}`},body:JSON.stringify({isPublished:!project.isPublished})})
      const result=await response.json()
      if(!response.ok)throw new Error(result.error?.message||'Could not update publication status')
      const saved=normalizeProject(result.data)
      setProjects(previous=>previous.map(item=>item.slug===project.slug?saved:item))
      setProjectMessage(project.isPublished?'Project unpublished':'Project published')
      window.dispatchEvent(new Event('angaar:projects-updated'))
    }catch(err){setError(err.message||'Could not update project')}
  }
  async function updateEnquiry(enquiry,status){
    setError('')
    try{
      const response=await fetch(apiUrl(`/enquiries/${encodeURIComponent(enquiry.id||enquiry._id)}`),{method:'PATCH',headers:{'Content-Type':'application/json',Authorization:`Bearer ${token}`},body:JSON.stringify({status})})
      const result=await response.json()
      if(!response.ok)throw new Error(result.error?.message||'Could not update enquiry')
      setEnquiries(previous=>previous.map(item=>(item.id||item._id)===(enquiry.id||enquiry._id)?result.data:item).filter(item=>!enquiryFilters.status||item.status===enquiryFilters.status))
    }catch(err){setError(err.message||'Could not update enquiry')}
  }
  function startEditing(project){
    setEditingProject(project)
    setProjectMessage('')
    setTab('projects')
  }
  return <main className="admin"><aside><Logo/><nav><button className={tab==='enquiries'?'active':''} onClick={()=>setTab('enquiries')}>Enquiries</button><button className={tab==='projects'?'active':''} onClick={()=>setTab('projects')}>Projects</button><a href="/work">View site</a><button onClick={()=>{localStorage.removeItem('angaar_token');setToken(null)}}>Log out</button></nav></aside>
  <section><span className="eyebrow"><i/> Admin</span>
    {error&&<p className="form-error" role="alert">{error}</p>}
    {adminLoading&&<p role="status" aria-live="polite">Loading studio data…</p>}
    {tab==='enquiries'?<><h1>Enquiries</h1><div className="enquiry-filters"><label>Status<select aria-label="Filter enquiries by status" value={enquiryFilters.status} onChange={event=>setEnquiryFilters(previous=>({...previous,status:event.target.value}))}><option value="">All statuses</option>{['NEW','READ','REPLIED','ARCHIVED'].map(status=><option key={status}>{status}</option>)}</select></label><label>From<input type="date" aria-label="Filter enquiries from date" value={enquiryFilters.from} onChange={event=>setEnquiryFilters(previous=>({...previous,from:event.target.value}))}/></label><label>To<input type="date" aria-label="Filter enquiries through date" value={enquiryFilters.to} onChange={event=>setEnquiryFilters(previous=>({...previous,to:event.target.value}))}/></label></div><div className="admin-table">{enquiries.length?enquiries.map(enquiry=><article key={enquiry.id||enquiry._id}><div><strong>{enquiry.name}</strong><span>{enquiry.email}</span></div><p>{enquiry.service}</p><span>{new Date(enquiry.createdAt).toLocaleDateString()}</span><label>Status<select aria-label={`Update status for ${enquiry.name}`} value={enquiry.status} onChange={event=>updateEnquiry(enquiry,event.target.value)}>{['NEW','READ','REPLIED','ARCHIVED'].map(status=><option key={status}>{status}</option>)}</select></label></article>):!adminLoading&&<div className="empty-state">No enquiries match these filters.</div>}</div></>:
    <><h1>Projects</h1>{projectMessage&&<p className="form-success" role="status" aria-live="polite">{projectMessage}</p>}<form className="project-form" key={editingProject?.id||editingProject?._id||editingProject?.slug||'new'} onSubmit={saveProject}>
      <h2>{editingProject?'Edit case study':'Add a case study'}</h2>
      <label>Project title<input name="title" defaultValue={editingProject?.title||''} minLength="2" maxLength="120" required/></label>
      <label>URL slug<input name="slug" defaultValue={editingProject?.slug||''} pattern="[a-z0-9]+(?:-[a-z0-9]+)*" title="Use lowercase letters, numbers, and hyphens" required/></label>
      <label>Industry<select name="industry" defaultValue={editingProject?.industry||'REAL_ESTATE'} required>{Object.entries(industryLabels).map(([value,label])=><option key={value} value={value}>{label}</option>)}</select></label>
      <label>Client name (optional)<input name="clientName" defaultValue={editingProject?.clientName||''} maxLength="120"/></label>
      <label>Year<input name="year" type="number" min="2015" max="2035" defaultValue={editingProject?.year||new Date().getFullYear()}/></label>
      <label>Summary<textarea name="summary" defaultValue={editingProject?.summary||''} minLength="10" maxLength="400" required/></label>
      <label>Problem<textarea name="problem" defaultValue={editingProject?.problem||''} minLength="10" required/></label>
      <label>Solution<textarea name="solution" defaultValue={editingProject?.solution||''} minLength="10" required/></label>
      <label>Result<textarea name="result" defaultValue={editingProject?.result||''} minLength="5" required/></label>
      <label>Technology stack (comma separated)<input name="techStack" defaultValue={editingProject?.techStack?.join(', ')||''}/></label>
      <label>Live project URL<input name="liveUrl" type="url" defaultValue={editingProject?.liveUrl||''} placeholder="https://example.com"/></label>
      <label>Cover image URL<input name="coverImageUrl" type="url" defaultValue={editingProject?.coverImage?.url||''} placeholder="https://..." required={!editingProject}/></label>
      <label>Gallery image URLs (one URL per line)<textarea name="galleryUrls" defaultValue={editingProject?.gallery?.map(image=>image.url).join('\n')||''}/></label>
      <label className="check-field"><input name="featured" type="checkbox" defaultChecked={Boolean(editingProject?.featured)}/> Feature on home page</label>
      <label className="check-field"><input name="isPublished" type="checkbox" defaultChecked={Boolean(editingProject?.isPublished)}/> Publish project</label>
      <div className="project-form-actions"><button className="button primary" disabled={adminLoading}>{adminLoading?'Saving…':editingProject?'Save changes':'Create project'}</button>{editingProject&&<button type="button" className="button outline" onClick={()=>setEditingProject(null)}>Cancel editing</button>}</div>
    </form><div className="project-admin-list">{projects.map(project=><article key={project.id||project._id||project.slug}><div><strong>{project.title}</strong><span>{industryLabels[project.industry]||project.industry} · {project.isPublished?'Published':'Draft'}{project.isSample?' · Sample data':''}</span></div><div className="project-actions"><button onClick={()=>startEditing(project)}>Edit</button><button onClick={()=>toggleProject(project)}>{project.isPublished?'Unpublish':'Publish'}</button><button onClick={()=>deleteProject(project)}>Delete</button></div></article>)}</div></>}
  </section></main>
}

function NotFound() {
  return <main className="not-found"><span>404</span><h1>This page<br/><em>didn’t catch fire.</em></h1><Link href="/" className="button primary">Back home <ArrowRight/></Link></main>
}

function App() {
  const [path,setPath]=useState(window.location.pathname)
  const [portfolio,setPortfolio]=useState(projects.map(normalizeProject))
  const [projectStatus,setProjectStatus]=useState('loading')
  const {scrollYProgress}=useScroll()
  useEffect(()=>{const onNavigate=()=>{setPath(window.location.pathname);scrollTo({top:0})};addEventListener('popstate',onNavigate);return()=>removeEventListener('popstate',onNavigate)},[])
  useEffect(()=>{
    let active=true
    async function loadPortfolio(){
      try{
        const response=await fetch(apiUrl('/projects?limit=50'))
        const result=await response.json()
        if(!response.ok)throw new Error(result.error?.message||'Could not load projects')
        if(active){
          const items=result.data?.items||[]
          setPortfolio(items.length?items.map(normalizeProject):projects.map(normalizeProject))
          setProjectStatus(items.length?'ready':'empty')
        }
      }catch{if(active)setProjectStatus('error')}
    }
    const refreshPortfolio=()=>loadPortfolio()
    addEventListener('angaar:projects-updated',refreshPortfolio)
    loadPortfolio()
    return()=>{active=false;removeEventListener('angaar:projects-updated',refreshPortfolio)}
  },[])
  useEffect(()=>{
    document.title=pathTitle(path,portfolio)
    const descriptions={
      '/':'The Angaar Labs creates strategy-led websites, digital products, and e-commerce experiences.',
      '/about':'Meet The Angaar Labs, an independent digital studio for ambitious businesses.',
      '/story':'Explore the story, milestones, and vision of The Angaar Labs.',
      '/work':'Explore selected digital projects and case studies from The Angaar Labs.',
      '/services':'Explore web design, development, e-commerce, CRM, branding, and maintenance services.',
      '/contact':'Tell The Angaar Labs about your next digital project.',
      '/admin':'The Angaar Labs studio administration.'
    }
    const caseProject=path.startsWith('/work/')?portfolio.find(project=>`/work/${project.slug}`===path):null
    const description=caseProject?.summary||descriptions[path]||'The Angaar Labs builds high-performance websites and digital products.'
    updateMeta('name','description',description)
    updateMeta('property','og:title',document.title)
    updateMeta('property','og:description',description)
  },[path,portfolio])
  let page
  if(path==='/'||path==='')page=<Home portfolio={portfolio} projectStatus={projectStatus}/>
  else if(path==='/about')page=<About/>
  else if(path.startsWith('/work/'))page=<CaseStudy slug={path.split('/').pop()} portfolio={portfolio}/>
  else if(path==='/work')page=<Work portfolio={portfolio} projectStatus={projectStatus}/>
  else if(path==='/story')page=<Story/>
  else if(path==='/services')page=<Services/>
  else if(path==='/contact')page=<Contact/>
  else if(path==='/admin')page=<Admin/>
  else page=<NotFound/>
  return <MotionConfig reducedMotion="user"><motion.div className="scroll-progress" style={{scaleX:scrollYProgress}}/><Navbar/><AnimatePresence mode="wait"><motion.div key={path} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.25}}>{page}</motion.div></AnimatePresence><Footer/></MotionConfig>
}

function updateMeta(attribute,value,content){
  let node=document.querySelector(`meta[${attribute}="${value}"]`)
  if(!node){
    node=document.createElement('meta')
    node.setAttribute(attribute,value)
    document.head.appendChild(node)
  }
  node.content=content
}

function pathTitle(path,portfolio){
  const names={'/':'The Angaar Labs','/about':'About — The Angaar Labs','/story':'Our Story — The Angaar Labs','/work':'Work — The Angaar Labs','/services':'Services — The Angaar Labs','/contact':'Start a Project — The Angaar Labs','/admin':'Admin — The Angaar Labs'}
  if(path.startsWith('/work/') ){
    const project=portfolio.find(p=>`/work/${p.slug}`===path)
    return project?`${project.title} — The Angaar Labs`:'Project — The Angaar Labs'
  }
  return names[path]||'404 — The Angaar Labs'
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>)
