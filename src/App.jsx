import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download, Mail, Github, Linkedin, ExternalLink, Workflow, Database, Code2, Layers3, Sparkles, ChevronDown, ChevronUp, ShieldCheck, BarChart3, GitBranch, Users, Settings, FileJson, Braces, Smartphone, Bot, Network, ClipboardCheck, Bug, Gauge, Server, GraduationCap, Lightbulb } from 'lucide-react'
import Navbar from './components/Navbar'
import Scene from './components/Scene'
import SectionHeading from './components/SectionHeading'
import { profile, skillGroups, projects, timeline, education, certifications } from './data/profile'


const TECH_LOGOS = [
  { match: ['power automate desktop'], file: 'power-automate', color: '0066FF' },
  { match: ['power apps'], file: 'power-apps', color: '742774' },
  { match: ['power automate'], file: 'power-automate', color: '0066FF' },
  { match: ['rpa'], file: 'rpa', color: 'F59E0B' },
  { match: ['rbac', 'security roles'], file: 'rbac', color: '22C55E' },
  { match: ['sharepoint'], file: 'sharepoint', color: '038387' },

  { match: ['power platform alm', 'alm'], file: 'power-platform-alm', color: '65A5FF' },
  { match: ['dataverse security', 'dataverse'], file: 'dataverse', color: '088142' },
  { match: ['dynamics 365', 'microsoft dynamics'], file: 'dynamics-365', color: '50A8FF' },
  { match: ['business process digitization', 'process digitization'], file: 'business-process-digitization', color: '65C9FF' },
  { match: ['power platform'], file: 'power-apps', color: '742774' },
  { match: ['power bi'], file: 'power-bi', color: 'E3A000' },
  { match: ['microsoft forms'], slug: 'microsoftforms', color: '008272' },
  { match: ['teams'], slug: 'microsoftteams', color: '6264A7' },
  { match: ['react'], file: 'react', color: '149ECA' },
  { match: ['nestjs'], file: 'nestjs', color: 'E0234E' },
  { match: ['postgresql', 'postgres'], file: 'postgresql', color: '4169E1' },
  { match: ['mysql'], slug: 'mysql', color: '4479A1' },
  { match: ['firebase'], file: 'firebase', color: 'FF9100' },
  { match: ['prisma'], file: 'prisma', color: '2D3748' },
  { match: ['javascript'], file: 'javascript', color: 'D6A800' },
  { match: ['html5', 'html'], file: 'html5', color: 'E34F26' },
  { match: ['css3', 'css'], file: 'css3', color: '1572B6' },
  { match: ['python'], slug: 'python', color: '3776AB' },
  { match: ['git'], slug: 'git', color: 'F05032' },
  { match: ['github'], slug: 'github', color: '181717' }
]

const POWER_PLATFORM_TOOLS = [
  { name: 'Power Apps', file: 'power-apps', color: '742774', mark: 'PA' },
  { name: 'SharePoint', file: 'sharepoint', color: '038387', mark: 'SP' },
  { name: 'Power Automate', file: 'power-automate', color: '0066FF', mark: 'PA' },
  { name: 'Dataverse', file: 'dataverse', color: '088142', mark: 'DV' },
  { name: 'React', file: 'react', color: '149ECA', mark: 'R' },
  { name: 'JavaScript', file: 'javascript', color: 'D6A800', mark: 'JS' },
  { name: 'HTML5', file: 'html5', color: 'E34F26', mark: 'H5' },
  { name: 'CSS', file: 'css3', color: '1572B6', mark: 'CSS' },
  { name: 'Prisma', file: 'prisma', color: '2D3748', mark: 'P' }
]

function PowerPlatformToolIcon({ app, index }) {
  return (
    <div className="power-platform-tool-float" style={{ '--app-index': index, '--app-color': `#${app.color}` }} title={app.name}>
      <span className="power-platform-tool-tile">
        <img src={app.file ? `/icons/technology/${app.file}.svg` : `https://cdn.simpleicons.org/${app.slug}/${app.color}`} alt="" loading="lazy"
          onError={event => { event.currentTarget.style.display = 'none'; event.currentTarget.nextElementSibling.style.display = 'grid' }} />
        <b className="power-platform-tool-fallback">{app.mark}</b>
      </span>
      <small>{app.name}</small>
    </div>
  )
}

const SKILL_ICON_RULES = [
  [/security|rbac|access control|dlp/i, ShieldCheck],
  [/data model|database|sql|dataverse/i, Database],
  [/report|power bi|dashboard|financial/i, BarChart3],
  [/ci.?cd|version control|git|alm/i, GitBranch],
  [/stakeholder|collaboration|team/i, Users],
  [/governance|architecture/i, Settings],
  [/json|rest api|api/i, FileJson],
  [/javascript|react|html|css|responsive ui/i, Braces],
  [/mobile|web application/i, Smartphone],
  [/ai builder|copilot|rpa|automation|workflow/i, Bot],
  [/integration|transformation/i, Network],
  [/agile|scrum|delivery|deployment/i, ClipboardCheck],
  [/debug|logging|monitoring/i, Bug],
  [/performance|optimization/i, Gauge],
  [/firebase|backend/i, Server],
  [/training|learning|certification/i, GraduationCap],
  [/data|process|improvement/i, Lightbulb],
  [/power apps|power automate|sharepoint|dynamics|microsoft forms|teams|power platform/i, Layers3]
]

function TechnologyLogo({ name }) {
  const normalized = name.toLowerCase()
  const brand = TECH_LOGOS.find(item => item.match.some(key => normalized.includes(key)))
  const SkillIcon = SKILL_ICON_RULES.find(([pattern]) => pattern.test(name))?.[1] || Code2
  return (
    <span className={`tech-logo ${brand ? 'has-brand-logo' : 'has-skill-symbol'}`} style={{ '--tech-color': `#${brand?.color || '60a5fa'}` }} title={`${name} icon`} aria-hidden="true">
      {brand ? (
        brand.file ? <img src={`/icons/technology/${brand.file}.svg`} alt="" loading="lazy" /> : brand.icon ? <span className="tech-logo-custom" style={{ color: `#${brand.color}` }}><brand.icon size={17} strokeWidth={2.4} /></span> : (
          <>
            <img src={`/icons/technology/${brand.file || brand.slug}.svg`} alt="" loading="lazy"
              onError={event => { event.currentTarget.style.display = 'none'; event.currentTarget.nextElementSibling.style.display = 'grid' }} />
            <span className="tech-logo-fallback"><SkillIcon size={14} strokeWidth={2.2} /></span>
          </>
        )
      ) : <span className="tech-generic-mark"><SkillIcon size={15} strokeWidth={2.2} /></span>}
    </span>
  )
}

function PreviewMetric({ label, value, tone = '' }) {
  return <div className="unique-metric"><small>{label}</small><strong className={tone}>{value}</strong></div>
}
function PreviewRows({ headers, rows }) {
  return <div className="unique-data-table"><div className="unique-table-head">{headers.map(h => <b key={h}>{h}</b>)}</div>{rows.map((row,i) => <div className="unique-table-row" key={i}>{row.map((cell,j) => <span className={j === row.length - 1 ? 'unique-state' : ''} key={j}>{cell}</span>)}</div>)}</div>
}
function PreviewBars({ items }) {
  return <div className="unique-bars">{items.map(([label,value,width]) => <div className="unique-bar-row" key={label}><span>{label}</span><div><i style={{width:width || value}} /></div><b>{value}</b></div>)}</div>
}
function ProjectPreview({ project }) {
  const id = project.id
  const titles = {'01':'FINOVA · Finance workspace','02':'Global Spend · Procurement hub','03':'Portfolio · Performance centre','04':'Robotics · Inventory control','05':'Lab Access · Request centre','06':'Workplace Safety · Risk register','07':'Gas Transmission · Operations','08':'Workforce · Fatigue monitor','09':'Sales reporting · Automation run','10':'Engineering · Drawing requests','11':'Fleet · Vehicle tracker','12':'NexVayu · Education Cloud','13':'IT Dose · Branch finance','14':'People · HR employee centre'}
  return <div className={'project-preview unique-preview unique-' + id} aria-label={'Illustrative ' + titles[id] + ' interface for ' + project.title}>
    <div className="preview-windowbar"><span className="preview-dots"><i/><i/><i/></span><span>{titles[id]}</span><span className="preview-user">NK</span></div>
    <div className="unique-app-body"><aside className="unique-nav"><b>{project.shortLabel.slice(0,2)}</b><i/><i/><i/><i/><i/></aside><div className="unique-screen">
      {id === '01' && <>
        <div className="unique-screen-heading"><div><small>FINANCE / OVERVIEW</small><h4>Good morning, Finance Team</h4></div><button>＋ New PO</button></div>
        <div className="unique-metrics"><PreviewMetric label="Open purchase orders" value="24"/><PreviewMetric label="Invoices this month" value="186"/><PreviewMetric label="Budget utilisation" value="68%" tone="good"/></div>
        <div className="unique-split"><div className="unique-panel"><b>Budget by function</b><PreviewBars items={[['Operations','78%','78%'],['Technology','64%','64%'],['Facilities','42%','42%']]}/></div><div className="unique-panel"><b>Pending approvals</b><PreviewRows headers={['REF','OWNER','STATUS']} rows={ [['PO-2048','A. Kumar','Review'],['INV-1192','S. Rao','Approved']]}/></div></div>
      </>}
      {id === '02' && <>
        <div className="unique-screen-heading"><div><small>PROCUREMENT / GLOBAL REQUESTS</small><h4>Spend approval pipeline</h4></div><button>＋ Create request</button></div>
        <div className="unique-metrics"><PreviewMetric label="Awaiting approval" value="12"/><PreviewMetric label="Countries" value="06"/><PreviewMetric label="Monthly spend" value="$84K"/></div>
        <div className="unique-flow"><span className="done">Request</span><i/><span className="done">Manager</span><i/><span className="active">Regional</span><i/><span>Finance</span></div>
        <PreviewRows headers={['REQUEST','COUNTRY','VALUE','STAGE']} rows={ [['SP-3021','United States','$12.4K','Regional'],['SP-3018','Germany','$8.2K','Manager']]}/>
      </>}
      {id === '03' && <>
        <div className="unique-screen-heading"><div><small>PORTFOLIO / KPI OVERVIEW</small><h4>Project performance</h4></div><span className="unique-filter">FY 2026 ▾</span></div>
        <div className="unique-metrics"><PreviewMetric label="Active initiatives" value="18"/><PreviewMetric label="On track" value="14" tone="good"/><PreviewMetric label="At risk" value="04" tone="warn"/></div>
        <div className="unique-panel unique-wide"><b>Milestone completion</b><PreviewBars items={[['Digital core','82%','82%'],['Cloud enablement','61%','61%'],['Data platform','44%','44%']]}/></div>
        <div className="unique-project-pills"><span>● Digital Core</span><span>● Cloud Enablement</span><span>● Data Platform</span></div>
      </>}
      {id === '04' && <>
        <div className="unique-screen-heading"><div><small>SUPPLY CHAIN / WAREHOUSE</small><h4>Robotics inventory</h4></div><button>＋ Requisition</button></div>
        <div className="unique-metrics"><PreviewMetric label="Items tracked" value="1,248"/><PreviewMetric label="Low stock" value="09" tone="warn"/><PreviewMetric label="Open requests" value="32"/></div>
        <div className="unique-stock-grid"><div><b>Sensor kits</b><strong>428</strong><span>Hyderabad · Healthy</span></div><div><b>Control units</b><strong>16</strong><span className="warn">Bengaluru · Reorder</span></div><div><b>Robot arms</b><strong>84</strong><span>Pune · Healthy</span></div></div>
        <PreviewRows headers={['ITEM','SUPPLIER','REQUEST']} rows={ [['Servo motor','MotionWorks','Pending'],['Vision sensor','TechParts','Approved']]}/>
      </>}
      {id === '05' && <>
        <div className="unique-screen-heading"><div><small>COMPLIANCE / LAB ACCESS</small><h4>Access request review</h4></div><span className="unique-filter">Request #LA-1048</span></div>
        <div className="unique-form-preview"><div><small>REQUESTOR</small><b>Priya Das · Research</b></div><div><small>LABORATORY</small><b>Materials Testing Lab</b></div><div><small>ACCESS PERIOD</small><b>12–18 Jan 2027</b></div><div><small>SAFETY TRAINING</small><b className="good">✓ Completed</b></div></div>
        <div className="unique-approval-track"><span className="done">Submitted</span><span className="done">Manager approved</span><span className="active">Lab manager review</span></div>
      </>}
      {id === '06' && <>
        <div className="unique-screen-heading"><div><small>HEALTH & SAFETY / RISK REGISTER</small><h4>Workplace risk overview</h4></div><button>＋ Log a risk</button></div>
        <div className="unique-metrics"><PreviewMetric label="Open risks" value="17"/><PreviewMetric label="High priority" value="03" tone="warn"/><PreviewMetric label="Actions closed" value="82%" tone="good"/></div>
        <div className="unique-risk-layout"><div className="unique-risk-matrix"><b>RISK MATRIX</b><div>{Array.from({length:25},(_,i)=><i key={i} className={i>17?'high':i>10?'medium':'low'}/>)}</div><small>Likelihood × Severity</small></div><div className="unique-risk-list"><b>Priority actions</b><span><i className="risk-high"/> Manual handling</span><span><i className="risk-med"/> Wet floor controls</span><span><i className="risk-low"/> Equipment checks</span></div></div>
      </>}
      {id === '07' && <>
        <div className="unique-screen-heading"><div><small>TRANSMISSION / CONTROL ROOM</small><h4>Network operations</h4></div><span className="unique-live">● LIVE STATUS</span></div>
        <div className="unique-metrics"><PreviewMetric label="Stations online" value="18/19" tone="good"/><PreviewMetric label="Open work orders" value="07"/><PreviewMetric label="Alerts" value="02" tone="warn"/></div>
        <div className="unique-pipeline"><div><i/> <b>North terminal</b><small>Pressure normal</small></div><span/><div><i/> <b>Central station</b><small>Flow stable</small></div><span/><div><i className="alert"/> <b>South station</b><small>Inspection due</small></div></div>
        <PreviewRows headers={['WORK ORDER','TEAM','STATUS']} rows={ [['WT-2081','Field Ops','Assigned'],['WT-2078','Maintenance','Closed']]}/>
      </>}
      {id === '08' && <>
        <div className="unique-screen-heading"><div><small>WORKFORCE SAFETY / FATIGUE</small><h4>Shift & rest compliance</h4></div><span className="unique-filter">Today ▾</span></div>
        <div className="unique-metrics"><PreviewMetric label="Employees monitored" value="240"/><PreviewMetric label="Review required" value="06" tone="warn"/><PreviewMetric label="Rest compliant" value="97%" tone="good"/></div>
        <div className="unique-shift-board"><div className="shift-labels"><span>Employee 014</span><span>Employee 028</span><span>Employee 041</span></div><div className="shift-tracks"><i/><i className="shift-warning"/><i/></div></div>
        <div className="unique-legend"><span>■ Work period</span><span>■ Rest period</span><span>■ Review needed</span></div>
      </>}
      {id === '09' && <>
        <div className="unique-screen-heading"><div><small>POWER AUTOMATE DESKTOP / RUN HISTORY</small><h4>Daily sales report automation</h4></div><span className="unique-live">● COMPLETED</span></div>
        <div className="unique-run-summary"><strong>08:19</strong><div><b>Daily run completed</b><small>US Mega Channel Sales Dashboard · Sample execution</small></div></div>
        <div className="unique-run-steps"><span className="done">01&nbsp; Open dashboard <b>✓</b></span><span className="done">02&nbsp; Download report <b>✓</b></span><span className="done">03&nbsp; Prepare file <b>✓</b></span><span className="done">04&nbsp; Email stakeholders <b>✓</b></span></div>
      </>}
      {id === '10' && <>
        <div className="unique-screen-heading"><div><small>ENGINEERING / DRAWING REQUESTS</small><h4>Request workbench</h4></div><button>＋ New request</button></div>
        <div className="unique-drawing-layout"><div className="unique-drawing-sheet"><span>DWG</span><div className="drawing-line one"/><div className="drawing-line two"/><div className="drawing-line three"/><small>ASSEMBLY · REV 04</small></div><div className="unique-drawing-details"><small>ACTIVE REQUEST</small><b>DWG-4102</b><span>Mechanical assembly</span><span className="unique-state">Design review</span><small>REQUESTOR</small><b>Engineering Team</b></div></div>
        <PreviewRows headers={['REQUEST','TYPE','STAGE']} rows={ [['DWG-4102','Assembly','Review'],['DWG-4098','Electrical','Design']]}/>
      </>}
      {id === '11' && <>
        <div className="unique-screen-heading"><div><small>FLEET / VEHICLE MANAGEMENT</small><h4>Vehicle activity</h4></div><span className="unique-filter">All vehicles ▾</span></div>
        <div className="unique-metrics"><PreviewMetric label="Vehicles tracked" value="86"/><PreviewMetric label="Updates today" value="23"/><PreviewMetric label="Action alerts" value="02" tone="warn"/></div>
        <div className="unique-vehicle-grid"><div><b>TS 09 AB 1234</b><strong>Assigned</strong><small>Driver updated · 09:42</small></div><div><b>TS 10 CD 4567</b><strong>In service</strong><small>Maintenance · 08:16</small></div></div>
        <div className="unique-event-line"><i/> SharePoint item modified <span>Flow triggered · Notification sent</span></div>
      </>}
      {id === '12' && <>
        <div className="unique-screen-heading"><div><small>NEXVAYU EDUCATION CLOUD / ADMIN</small><h4>Campus overview</h4></div><button>＋ Add campus</button></div>
        <div className="unique-metrics"><PreviewMetric label="Students" value="2,480"/><PreviewMetric label="Employees" value="186"/><PreviewMetric label="Campuses" value="03"/></div>
        <div className="unique-campus-grid"><div><b>NPR Main</b><strong>1,120</strong><small>Students · Active</small></div><div><b>NPR North</b><strong>780</strong><small>Students · Active</small></div><div><b>NPR South</b><strong>580</strong><small>Students · Active</small></div></div>
        <div className="unique-module-row"><span>Admissions</span><span>Employees</span><span>Finance</span><span>Timetable</span></div>
      </>}
      {id === '13' && <>
        <div className="unique-screen-heading"><div><small>IT DOSE / FINANCE MANAGEMENT</small><h4>Branch collection summary</h4></div><span className="unique-filter">This month ▾</span></div>
        <div className="unique-metrics"><PreviewMetric label="Total collections" value="₹18.4L"/><PreviewMetric label="Outstanding" value="₹2.1L" tone="warn"/><PreviewMetric label="Transactions" value="1,284"/></div>
        <div className="unique-branch-grid"><div><b>Hyderabad</b><strong>₹7.8L</strong><small>Collection 82%</small><i style={{width:'82%'}}/></div><div><b>Secunderabad</b><strong>₹5.2L</strong><small>Collection 74%</small><i style={{width:'74%'}}/></div><div><b>Warangal</b><strong>₹3.6L</strong><small>Collection 68%</small><i style={{width:'68%'}}/></div></div>
        <PreviewRows headers={['PAYMENT','MODE','STATUS']} rows={ [['TXN-9081','UPI','Received'],['TXN-9078','Bank','Pending']]}/>
      </>}
      {id === '14' && <>
        <div className="unique-screen-heading"><div><small>HUMAN RESOURCES / PEOPLE OPERATIONS</small><h4>Employee centre</h4></div><button>＋ Add employee</button></div>
        <div className="unique-metrics"><PreviewMetric label="Employees" value="186"/><PreviewMetric label="Onboarding" value="08"/><PreviewMetric label="Leave requests" value="12"/></div>
        <div className="unique-hr-layout"><div className="unique-employee-list"><span><b>AR</b><strong>Ananya Rao</strong><small>Finance · Active</small></span><span><b>SK</b><strong>Sai Kumar</strong><small>Operations · Onboarding</small></span><span><b>PD</b><strong>Priya Das</strong><small>IT · Leave review</small></span></div><div className="unique-hr-side"><b>Onboarding progress</b><PreviewBars items={[['Documents','100%','100%'],['IT setup','75%','75%'],['Orientation','50%','50%']]}/><div className="unique-leave-chip">12 leave requests awaiting review</div></div></div>
      </>}
    </div></div>
    <div className="preview-caption"><span>PROJECT-SPECIFIC UI CONCEPT</span><span>Illustrative sample data · Not a live system</span></div>
  </div>
}
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } }
}

function App() {
  const [journeyExpanded, setJourneyExpanded] = useState(false)

  return (
    <>
      <Navbar />
      <main>
        <section className="hero section" id="home">
          <div className="container hero-grid">
            <motion.div className="hero-copy" initial="hidden" animate="visible" variants={fadeUp}>
              <div className="availability"><span className="pulse" /> OPEN TO OPPORTUNITIES</div>
              <p className="hero-kicker">HELLO, I'M</p>
              <h1>{profile.name}<span className="gradient-text">.</span></h1>
              <h2>{profile.role}<span className="cursor">_</span></h2>
              <p className="hero-description">{profile.headline} I specialize in Microsoft Power Platform, business process automation and connected business applications.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
                <a className="button button-secondary" href={profile.resumePath} download="Nandakishore-Badugu-Resume.docx"><Download size={17} /> Download resume</a>
              </div>
              <div className="hero-socials">
                <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
                <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18} /></a>
                <span className="social-location">{profile.location}</span>
              </div>
            </motion.div>
            <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.86 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }}>
              <div className="visual-glow" />
              <Scene />
              <div className="hero-profile-photo">
                <img src="/My%20Profile%20Pic.png" alt={`${profile.name} — profile photo`} />
              </div>
              <div className="power-platform-icon-cloud" aria-label="Microsoft Power Platform tools">
                {POWER_PLATFORM_TOOLS.map((app, index) => <PowerPlatformToolIcon key={app.name} app={app} index={index} />)}
              </div>
              <div className="visual-caption"><Sparkles size={14} /> BUILD · AUTOMATE · IMPROVE</div>
            </motion.div>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
        </section>

        <section className="section" id="about">
          <div className="container about-grid">
            <div><SectionHeading eyebrow="01 / ABOUT ME" title={<>Technology with a <span className="gradient-text">purpose.</span></>} /></div>
            <motion.div className="about-content" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp}>
              <p className="lead">{profile.summary}</p>
              <div className="stats">
                <div className="stat"><strong>{profile.experience}</strong><span>Years overall experience</span></div>
                <div className="stat"><strong>{profile.powerPlatformExperience}</strong><span>Years Power Platform experience</span></div>
                <div className="stat"><strong>{profile.itExperience}</strong><span>Years IT development & automation</span></div>
                <div className="stat"><strong>04+</strong><span>Core technology areas</span></div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="section section-muted" id="skills">
          <div className="container">
            <SectionHeading eyebrow="02 / TECHNICAL EXPERTISE" title={<>Skills that turn ideas into <span className="gradient-text">solutions.</span></>} text="A practical mix of low-code development, workflow automation, data platforms and web technologies." />
            <div className="skills-grid">
              {skillGroups.map((group, index) => {
                const Icon = [Layers3, Code2, Database, ShieldCheck, Settings, GitBranch][index % 6]
                return (
                  <motion.article className="skill-card glass-card" key={group.number} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={fadeUp} whileHover={{ y: -7 }}>
                    <div className="skill-card-top"><span>{group.number}</span><Icon size={24} /></div>
                    <h3>{group.title}</h3>
                    <p>{group.subtitle}</p>
                    <div className="skill-tags">{group.skills.map(skill => <span className="skill-tag" key={skill}><TechnologyLogo name={skill} />{skill}</span>)}</div>
                  </motion.article>
                )
              })}
            </div>
          </div>
        </section>

        <section className="section" id="experience">
          <div className="container">
            <SectionHeading eyebrow="03 / EXPERIENCE" title={<>The journey so <span className="gradient-text">far.</span></>} text="A concise overview of professional experience and current technical focus." />
            <div className="journey-controls">
              <p className="journey-count">PROFESSIONAL EXPERIENCE · {timeline.length} ROLES</p>
              <button
                className="experience-expand"
                type="button"
                aria-label={journeyExpanded ? 'Show the latest three roles' : 'Show all professional experience'}
                title={journeyExpanded ? 'Show latest three roles' : 'Show all experience'}
                aria-expanded={journeyExpanded}
                aria-controls="career-timeline"
                onClick={() => setJourneyExpanded(value => !value)}
              >
                {journeyExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>
            </div>
            <div className="timeline" id="career-timeline">
              {timeline.slice(0, journeyExpanded ? timeline.length : 3).map((item, index) => (
                <motion.div className="timeline-item" key={item.company} initial="hidden" animate="visible" variants={fadeUp}>
                  <div className="timeline-marker">{String(index + 1).padStart(2, '0')}</div>
                  <div className="timeline-period">{item.period}</div>
                  <div>
                    <h3>{item.title}</h3>
                    <p className="experience-company">{item.company}</p>
                    <p>{item.description}</p>

                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-muted" id="projects">
          <div className="container">
            <SectionHeading eyebrow="04 / SELECTED WORK" title={<>Projects built around <span className="gradient-text">real needs.</span></>} text="Examples of business applications, automation workflows and product development. Project descriptions are intentionally high-level to protect confidential information." />
            <div className="company-project-groups">
              {['Haleon', 'Kyndryl', 'Medtronic', 'Wipro', 'Freelance', 'Megsan', 'Personal Project'].map(company => {
                const companyProjects = projects.filter(project => project.company === company)
                if (!companyProjects.length) return null
                return (
                  <section className="company-project-group" key={company} aria-label={`${company} projects`}>
                    <div className="company-project-group-heading">
                      <div><span>PROJECTS DELIVERED AT</span><h3>{company}</h3></div>
                      <span className="company-project-count">{String(companyProjects.length).padStart(2, "0")} PROJECT{companyProjects.length === 1 ? "" : "S"}</span>
                    </div>
                    <div className="projects-grid">
                      {companyProjects.map(project => {
                        return (
                          <motion.article className="project-card" key={project.id} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={fadeUp} whileHover={{ y: -6 }}>
                            <div className="project-top"><span>PROJECT / {project.id}</span><ExternalLink size={17} /></div>
                            <ProjectPreview project={project} />
                            <span className="project-type">{project.type}</span>
                            <h3>{project.title}</h3>
                            <p>{project.description}</p>
                            <div className="project-outcome"><strong>Focus</strong><span>{project.outcome}</span></div>
                            <div className="project-tags">{project.stack.map(tag => <span className="project-tech-tag" key={tag}><TechnologyLogo name={tag} />{tag}</span>)}</div>
                          </motion.article>
                        )
                      })}
                    </div>
                  </section>
                )
              })}
            </div>
          </div>
        </section>

        <section className="section" id="education">
          <div className="container">
            <SectionHeading eyebrow="05 / EDUCATION & CERTIFICATIONS" title={<>Learning that supports <span className="gradient-text">delivery.</span></>} />
            <div className="skills-grid">
              <motion.article className="skill-card glass-card" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <div className="skill-card-top"><span>EDUCATION</span><Layers3 size={24} /></div>
                {education.map(item => (
                  <div className="credential-item" key={item.institution}>
                    <h3>{item.qualification}</h3>
                    <p>{item.institution} · {item.period}</p>
                  </div>
                ))}
              </motion.article>
              <motion.article className="skill-card glass-card" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <div className="skill-card-top"><span>CERTIFICATIONS</span><Sparkles size={24} /></div>
                {certifications.map(item => (
                  <div className="credential-item" key={item.name}>
                    <h3>{item.name}</h3>
                    <p>{item.code}</p>
                    {item.url && <a className="credential-link" href={item.url} target="_blank" rel="noreferrer">Verify certificate <ExternalLink size={13} /></a>}
                  </div>
                ))}
              </motion.article>
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="container contact-inner">
            <span className="eyebrow">06 / GET IN TOUCH</span>
            <h2>Have a role or project<br />in mind<span className="gradient-text">?</span></h2>
            <p>I'm open to discussing Power Platform Developer and automation opportunities.</p>
            <a className="button button-primary" href={`mailto:${profile.email}?subject=Opportunity%20for%20Power%20Platform%20Developer`}>Contact me <ArrowUpRight size={17} /></a>
            <div className="contact-links">
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
              <a href={profile.website} target="_blank" rel="noreferrer"><ExternalLink size={17} /> Website</a>
              <a href={`mailto:${profile.email}`}><Mail size={17} /> Email</a>
              <a href={`tel:${profile.phone}`}>Phone</a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer"><div className="container footer-inner"><a className="brand" href="#home"><span className="brand-mark">P</span><span>PORTFOLIO<span className="brand-dot">.</span></span></a><span>© {new Date().getFullYear()} {profile.name}. Built with React.</span><a href="#home">Back to top ↑</a></div></footer>
    </>
  )
}

export default App
