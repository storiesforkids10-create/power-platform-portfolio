import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download, Mail, Github, Linkedin, ExternalLink, Workflow, Database, Code2, Layers3, Sparkles } from 'lucide-react'
import Navbar from './components/Navbar'
import Scene from './components/Scene'
import SectionHeading from './components/SectionHeading'
import { profile, skillGroups, projects, timeline, education, certifications } from './data/profile'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } }
}

function App() {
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
                <a className="button button-secondary" href={profile.resumePath} download><Download size={17} /> Download resume</a>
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
              <div className="orbit-label orbit-one"><span className="orbit-dot blue" /> POWER APPS</div>
              <div className="orbit-label orbit-two"><span className="orbit-dot purple" /> AUTOMATION</div>
              <div className="orbit-label orbit-three"><span className="orbit-dot cyan" /> DATAVERSE</div>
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
                const Icon = [Layers3, Database, Code2, Workflow][index]
                return (
                  <motion.article className="skill-card glass-card" key={group.number} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={fadeUp} whileHover={{ y: -7 }}>
                    <div className="skill-card-top"><span>{group.number}</span><Icon size={24} /></div>
                    <h3>{group.title}</h3>
                    <p>{group.subtitle}</p>
                    <div className="skill-tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
                  </motion.article>
                )
              })}
            </div>
          </div>
        </section>

        <section className="section" id="experience">
          <div className="container">
            <SectionHeading eyebrow="03 / EXPERIENCE" title={<>The journey so <span className="gradient-text">far.</span></>} text="A concise overview of professional experience and current technical focus." />
            <div className="timeline">
              {timeline.map((item, i) => (
                <motion.div className="timeline-item" key={item.company} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                  <div className="timeline-marker">{String(i + 1).padStart(2, '0')}</div>
                  <div className="timeline-period">{item.period}</div>
                  <div><h3>{item.title}</h3><p className="experience-company">{item.company}</p><p>{item.description}</p></div>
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
                  <div className={`project-art art-${i + 1}`}><div className="art-orb" /><span>{project.shortLabel}</span></div>
                  <span className="project-type">{project.type}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-outcome"><strong>Focus</strong><span>{project.outcome}</span></div>
                  <div className="project-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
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
