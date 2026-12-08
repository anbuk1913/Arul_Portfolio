import { motion } from 'framer-motion'
import { ArrowRight, Github, Linkedin, Mail, MapPin, Cpu, Wifi, Radar } from 'lucide-react'
import { profile, stats } from '../data/portfolio'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="pill glass">
            <span className="dot" /> Open to Embedded & IoT opportunities
          </span>
          <h1>
            Hi, I&apos;m <span className="grad">{profile.name}</span>
          </h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-tag">{profile.tagline}</p>
          <div className="focus-row">
            {profile.focus.map((f) => (
              <span key={f} className="chip">{f}</span>
            ))}
          </div>
          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              View Projects <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn btn-glass">Contact Me</a>
          </div>
          <div className="hero-social">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={20} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={20} /></a>
            <span className="loc"><MapPin size={16} /> {profile.location}</span>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="chip-card glass">
            <div className="chip-pins top" />
            <div className="chip-pins bottom" />
            <div className="chip-core">
              <Cpu size={54} strokeWidth={1.4} />
              <span>ESP32</span>
            </div>
          </div>
          <div className="float-card glass f1"><Wifi size={18} /> Wi-Fi · MQTT · HTTP</div>
          <div className="float-card glass f2"><Radar size={18} /> Sensors & RFID</div>
          <div className="stats glass">
            {stats.map((s) => (
              <div key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
