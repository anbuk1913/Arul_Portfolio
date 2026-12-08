import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, PlayCircle, Image as ImageIcon, Star, ArrowRight } from 'lucide-react'
import { projects, categories } from '../data/portfolio'
import { Section, Reveal, Icon } from './ui'

function Cover({ project }) {
  const video = project.media.find((m) => m.type === 'video')
  if (project.cover) return <img src={project.cover} alt={project.title} loading="lazy" />
  // Use first video frame as the cover when there is no photo
  if (video) return <video src={`${video.src}#t=1`} muted playsInline preload="metadata" />
  return (
    <div className="cover-fallback">
      <Icon name={project.icon} size={56} strokeWidth={1.3} />
    </div>
  )
}

function ProjectCard({ project, onOpen, index }) {
  const videos = project.media.filter((m) => m.type === 'video').length
  const images = project.media.filter((m) => m.type === 'image').length
  return (
    <Reveal delay={0.05 * (index % 3)} className={`glass card project ${project.featured ? 'featured' : ''}`}>
      <button className="project-btn" onClick={() => onOpen(project)} aria-label={`Open ${project.title}`}>
        <div className="cover">
          <Cover project={project} />
          <div className="cover-badges">
            {project.featured && <span className="badge"><Star size={13} /> Featured</span>}
            {videos > 0 && <span className="badge"><PlayCircle size={13} /> {videos}</span>}
            {images > 0 && <span className="badge"><ImageIcon size={13} /> {images}</span>}
          </div>
        </div>
        <div className="project-body">
          <h3>{project.title}</h3>
          <p className="muted">{project.summary}</p>
          <div className="tags">
            {project.tech.slice(0, 5).map((t) => <span key={t} className="tag">{t}</span>)}
          </div>
          <span className="more">View details <ArrowRight size={15} /></span>
        </div>
      </button>
    </Reveal>
  )
}

function ProjectModal({ project, onClose }) {
  const [i, setI] = useState(0)
  const media = project.media
  const cur = media[i]

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') setI((v) => (v + 1) % Math.max(media.length, 1))
      if (e.key === 'ArrowLeft') setI((v) => (v - 1 + media.length) % Math.max(media.length, 1))
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [media.length, onClose])

  return (
    <motion.div className="modal-backdrop" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div
        className="modal glass"
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.97 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close"><X size={20} /></button>

        {media.length > 0 ? (
          <div className="gallery">
            <div className="stage">
              {cur.type === 'video' ? (
                <video key={cur.src} src={cur.src} controls playsInline preload="metadata" />
              ) : (
                <img key={cur.src} src={cur.src} alt={cur.caption} />
              )}
              {media.length > 1 && (
                <>
                  <button className="nav-arrow left" onClick={() => setI((i - 1 + media.length) % media.length)} aria-label="Previous"><ChevronLeft /></button>
                  <button className="nav-arrow right" onClick={() => setI((i + 1) % media.length)} aria-label="Next"><ChevronRight /></button>
                </>
              )}
            </div>
            {media.length > 1 && (
              <div className="thumbs">
                {media.map((m, idx) => (
                  <button key={m.src} className={`thumb ${idx === i ? 'active' : ''}`} onClick={() => setI(idx)}>
                    {m.type === 'video' ? <PlayCircle size={16} /> : <ImageIcon size={16} />} {m.caption}
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="stage empty">
            <Icon name={project.icon} size={72} strokeWidth={1.2} />
            <span className="muted">Demo media coming soon</span>
          </div>
        )}

        <div className="modal-body">
          <div className="tags">
            {project.category.map((c) => <span key={c} className="tag accent-tag">{c}</span>)}
          </div>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <h4>Key features</h4>
          <ul className="bullets">
            {project.features.map((f) => <li key={f}>{f}</li>)}
          </ul>
          <h4>Tech stack</h4>
          <div className="tags">
            {project.tech.map((t) => <span key={t} className="tag">{t}</span>)}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [open, setOpen] = useState(null)
  const list = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.category.includes(filter))),
    [filter],
  )

  return (
    <Section id="projects" eyebrow="Featured work" title="Projects">
      <Reveal className="filters glass">
        {categories.map((c) => (
          <button key={c} className={filter === c ? 'active' : ''} onClick={() => setFilter(c)}>
            {c}
          </button>
        ))}
      </Reveal>
      <motion.div layout className="projects-grid">
        {list.map((p, idx) => (
          <ProjectCard key={p.id} project={p} index={idx} onOpen={setOpen} />
        ))}
      </motion.div>
      <AnimatePresence>
        {open && <ProjectModal key={open.id} project={open} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </Section>
  )
}
