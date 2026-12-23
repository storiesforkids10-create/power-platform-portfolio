import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download, Mail, Github, Linkedin, ExternalLink, Workflow, Database, Code2, Layers3, Sparkles, ChevronDown, ChevronUp, ShieldCheck, BarChart3, GitBranch, Users, Settings, FileJson, Braces, Smartphone, Bot, Network, ClipboardCheck, Bug, Gauge, Server, GraduationCap, Lightbulb } from 'lucide-react'
import Navbar from './components/Navbar'
import Scene from './components/Scene'
import SectionHeading from './components/SectionHeading'
import { profile, skillGroups, projects, timeline, education, certifications } from './data/profile'


const TECH_LOGOS = [
  { match: ['power apps'], slug: 'powerapps', color: '742774' },
  { match: ['power automate'], slug: 'powerautomate', color: '0066FF' },
  { match: ['sharepoint'], slug: 'microsoftsharepoint', color: '038387' },
  { match: ['dataverse'], slug: 'dataverse', color: '088142' },
  { match: ['dynamics 365'], slug: 'microsoftdynamics365', color: '002050' },
  { match: ['power platform'], slug: 'powerapps', color: '742774' },
  { match: ['power bi'], slug: 'powerbi', color: 'E3A000' },
  { match: ['microsoft forms'], slug: 'microsoftforms', color: '008272' },
  { match: ['teams'], slug: 'microsoftteams', color: '6264A7' },
  { match: ['react'], slug: 'react', color: '149ECA' },
  { match: ['nestjs'], slug: 'nestjs', color: 'E0234E' },
  { match: ['postgresql', 'postgres'], slug: 'postgresql', color: '4169E1' },
  { match: ['mysql'], slug: 'mysql', color: '4479A1' },
  { match: ['firebase'], slug: 'firebase', color: 'FF9100' },
  { match: ['prisma'], slug: 'prisma', color: '2D3748' },
  { match: ['javascript'], slug: 'javascript', color: 'D6A800' },
  { match: ['html5', 'html'], slug: 'html5', color: 'E34F26' },
  { match: ['css3', 'css'], slug: 'css3', color: '1572B6' },
  { match: ['python'], slug: 'python', color: '3776AB' },
  { match: ['git'], slug: 'git', color: 'F05032' },
  { match: ['github'], slug: 'github', color: '181717' }
]

const POWER_PLATFORM_TOOLS = [
  { name: 'Power Apps', slug: 'powerapps', color: '742774', mark: 'PA' },
  { name: 'SharePoint', slug: 'microsoftsharepoint', color: '038387', mark: 'SP' },
  { name: 'Power Automate', slug: 'powerautomate', color: '0066FF', mark: 'PA' },
  { name: 'Dataverse', slug: 'dataverse', color: '088142', mark: 'DV' },
  { name: 'React', slug: 'react', color: '149ECA', mark: 'R' },
  { name: 'JavaScript', slug: 'javascript', color: 'D6A800', mark: 'JS' },
  { name: 'HTML5', slug: 'html5', color: 'E34F26', mark: 'H5' },
  { name: 'CSS', slug: 'css3', color: '1572B6', mark: 'CSS' }
]

function PowerPlatformToolIcon({ app, index }) {
  return (
    <div className="power-platform-tool-float" style={{ '--app-index': index, '--app-color': `#${app.color}` }} title={app.name}>
      <span className="power-platform-tool-tile">
        <img src={`https://cdn.simpleicons.org/${app.slug}/${app.color}`} alt="" loading="lazy"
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
        <>
          <img src={`https://cdn.simpleicons.org/${brand.slug}/${brand.color}`} alt="" loading="lazy"
            onError={event => { event.currentTarget.style.display = 'none'; event.currentTarget.nextElementSibling.style.display = 'grid' }} />
          <span className="tech-logo-fallback"><SkillIcon size={14} strokeWidth={2.2} /></span>
        </>
      ) : <span className="tech-generic-mark"><SkillIcon size={15} strokeWidth={2.2} /></span>}
    </span>
  )
}

const PREVIEW_DATA = [
  {name:'Finance workspace',crumb:'FINANCE / OVERVIEW',metrics:[['Pending POs','24'],['Invoices','186'],['Budget used','68%']],columns:['REFERENCE','SUPPLIER','STATUS'],rows:[['PO-2048','Northwind Ltd','In review'],['INV-1192','Contoso Group','Approved'],['PO-2047','Fabrikam','Pending']]},
  {name:'Spend approvals',crumb:'PROCUREMENT / APPROVALS',metrics:[['Awaiting review','12'],['Regions','06'],['This month','$84K']],columns:['REQUEST','COUNTRY','APPROVAL'],rows:[['SP-3021','United States','Regional'],['SP-3018','Germany','Manager'],['SP-3012','India','Approved']]},
  {name:'Portfolio dashboard',crumb:'PORTFOLIO / PERFORMANCE',metrics:[['Active projects','18'],['On track','14'],['At risk','04']],columns:['INITIATIVE','OWNER','HEALTH'],rows:[['Digital Core','A. Kumar','On track'],['Cloud Enablement','S. Rao','At risk'],['Data Platform','M. Lee','On track']]},
  {name:'Inventory control',crumb:'SUPPLY / INVENTORY',metrics:[['Items tracked','1,248'],['Low stock','09'],['Open requests','32']],columns:['ITEM','LOCATION','STOCK'],rows:[['Sensor kit','Hyderabad','In stock'],['Control unit','Bengaluru','Low'],['Robot arm','Pune','In stock']]},
  {name:'Lab access centre',crumb:'ACCESS / REQUESTS',metrics:[['Open requests','08'],['Approved today','16'],['Review SLA','4h']],columns:['REQUESTOR','LAB','STATUS'],rows:[['R. Sharma','Materials','Manager review'],['P. Das','Testing','Approved'],['K. Rao','Research','Submitted']]},
  {name:'Workplace risk register',crumb:'SAFETY / RISK REGISTER',metrics:[['Open risks','17'],['High priority','03'],['Actions closed','82%']],columns:['HAZARD','RISK LEVEL','ACTION'],rows:[['Manual handling','Medium','Assigned'],['Wet floor','High','In progress'],['Equipment','Low','Closed']]},
  {name:'Operations command centre',crumb:'OPERATIONS / LIVE VIEW',metrics:[['Daily reports','42'],['Pending actions','07'],['Teams notified','19']],columns:['WORKSTREAM','OWNER','UPDATE'],rows:[['Pipeline checks','Operations','Complete'],['Site inspection','Field team','Active'],['Document review','Manager','Pending']]},
  {name:'Workforce wellbeing',crumb:'PEOPLE / FATIGUE MONITOR',metrics:[['Employees','240'],['Need review','06'],['Compliant','97%']],columns:['EMPLOYEE','REST WINDOW','STATUS'],rows:[['Employee 014','12h','Compliant'],['Employee 028','8h','Review'],['Employee 041','11h','Compliant']]},
  {name:'Automated report delivery',crumb:'RPA / RUN HISTORY',metrics:[['Runs today','01'],['Success rate','99%'],['Recipients','28']],columns:['PROCESS','LAST RUN','RESULT'],rows:[['Download dashboard','08:15','Success'],['Prepare workbook','08:17','Success'],['Email distribution','08:19','Sent']]},
  {name:'Engineering request desk',crumb:'ENGINEERING / DRAWINGS',metrics:[['New requests','14'],['In design','09'],['Completed','36']],columns:['DRAWING ID','REQUEST TYPE','STAGE'],rows:[['DWG-4102','Assembly','Review'],['DWG-4098','Electrical','Design'],['DWG-4092','Layout','Complete']]},
  {name:'Vehicle tracker',crumb:'FLEET / VEHICLE UPDATES',metrics:[['Vehicles','86'],['Updates today','23'],['Alerts','02']],columns:['VEHICLE','LATEST CHANGE','FLOW'],rows:[['TS 09 AB 1234','Status changed','Triggered'],['TS 10 CD 4567','Driver updated','Completed'],['TS 08 EF 8910','Location changed','Queued']]},
  {name:'Education cloud admin',crumb:'CAMPUS / OVERVIEW',metrics:[['Students','2,480'],['Employees','186'],['Campuses','03']],columns:['CAMPUS','STUDENTS','STATUS'],rows:[['NPR Main','1,120','Active'],['NPR North','780','Active'],['NPR South','580','Active']]}
]
function ProjectPreview({ project, index }) {
  const data = PREVIEW_DATA[index] || PREVIEW_DATA[0]
  return <div className={`project-preview preview-${index+1}`} aria-label={`Illustrative sample interface for ${project.title}`}>
    <div className="preview-windowbar"><span className="preview-dots"><i/><i/><i/></span><span>{data.name}</span><span className="preview-user">NK</span></div>
    <div className="preview-body">
      <aside className="preview-sidebar"><b>{project.shortLabel.slice(0,2)}</b><span className="active"/><span/><span/><span/></aside>
      <div className="preview-main">
        <div className="preview-crumb">{data.crumb}</div>
        <div className="preview-heading"><strong>{data.name}</strong><span>＋ New</span></div>
        <div className="preview-metrics">{data.metrics.map(([label,value])=><div key={label}><small>{label}</small><b>{value}</b></div>)}</div>
        <div className="preview-table"><div className="preview-table-head">{data.columns.map(col=><b key={col}>{col}</b>)}</div>{data.rows.map(row=><div className="preview-table-row" key={row[0]}>{row.map((cell,j)=><span className={j===row.length-1?'preview-status':''} key={cell}>{cell}</span>)}</div>)}</div>
      </div>
    </div>
    <div className="preview-caption"><span>ILLUSTRATIVE UI CONCEPT</span><span>Sample data · Not a live application</span></div>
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
                    {projects.some(project => project.company === 'Haleon') && item.company.startsWith('Haleon') && (
                      <div className="company-projects">
                        <div className="company-projects-heading">
                          <span>SELECTED PROJECTS DELIVERED AT HALEON</span>
                          <span>{projects.filter(project => project.company === 'Haleon').length} PROJECTS</span>
                        </div>
                        {projects.filter(project => project.company === 'Haleon').map(project => (
                          <article className="company-project" key={project.id}>
                            <div className="company-project-title">
                              <h4>{project.title}</h4>
                              <span>{project.type}</span>
                            </div>
                            <p>{project.description}</p>
                            {project.responsibilities?.length > 0 && (
                              <ul>
                                {project.responsibilities.map((responsibility, responsibilityIndex) => (
                                  <li key={responsibilityIndex}>{responsibility}</li>
                                ))}
                              </ul>
                            )}
                            <div className="company-project-stack">
                              {project.stack.map(tag => <span key={tag}><TechnologyLogo name={tag} />{tag}</span>)}
                            </div>
                          </article>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-muted" id="projects">
          <div className="container">
            <SectionHeading eyebrow="04 / SELECTED WORK" title={<>Projects built around <span className="gradient-text">real needs.</span></>} text="Examples of business applications, automation workflows and product development. Project descriptions are intentionally high-level to protect confidential information." />
            <div className="projects-grid">
              {projects.map((project, i) => (
                <motion.article className="project-card" key={project.id} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={fadeUp} whileHover={{ y: -6 }}>
                  <div className="project-top"><span>PROJECT / {project.id}</span><ExternalLink size={17} /></div>
                  <ProjectPreview project={project} index={i} />
                  <span className="project-type">{project.type}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-outcome"><strong>Focus</strong><span>{project.outcome}</span></div>
                  <div className="project-tags">{project.stack.map(tag => <span className="project-tech-tag" key={tag}><TechnologyLogo name={tag} />{tag}</span>)}</div>
                </motion.article>
              ))}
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
