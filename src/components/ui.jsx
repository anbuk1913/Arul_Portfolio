import { motion } from 'framer-motion'
import {
  Bus, CircuitBoard, Cloud, Code2, Cpu, Hand, Microchip, MonitorSmartphone,
  Palette, Radar, ScanFace, ShoppingCart, Sparkles, Wifi, Wrench,
} from 'lucide-react'

// Icons referenced by name in data/portfolio.js — add new ones here.
const Icons = {
  Bus, CircuitBoard, Cloud, Code2, Cpu, Hand, Microchip, MonitorSmartphone,
  Palette, Radar, ScanFace, ShoppingCart, Sparkles, Wifi, Wrench,
}

export function Icon({ name, size = 22, ...rest }) {
  const Cmp = Icons[name] ?? Sparkles
  return <Cmp size={size} {...rest} />
}

// Fade-up on scroll
export function Reveal({ children, delay = 0, className, as = 'div' }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  )
}

export function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
        </Reveal>
        {children}
      </div>
    </section>
  )
}
