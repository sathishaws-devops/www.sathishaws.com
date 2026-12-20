import { useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { BUSINESS, waLink } from './config'
import { OILS, SEEDS, STEPS, FEATURES, GALLERY } from './data'
import Navbar from './components/Navbar'
import ProductCard from './components/ProductCard'
import Reveal, { Heading } from './components/Reveal'
import { Bottle, Seeds, Mill } from './components/Art'
import PourScene from './components/PourScene'
import ExtractionScene from './components/ExtractionScene'
import Wave from './components/Wave'

const SEEDS_BG = Array.from({ length: 16 }, (_, i) => ({ l: (i * 61) % 100, t: (i * 37) % 90, c: ['#FFC21A', '#FF6B3D', '#FFF1B8', '#7ED6A5'][i % 4], d: 3 + (i % 5) }))
function Hero() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 600], [0, 120])
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden" style={{ background: 'linear-gradient(135deg,#0B5D4B 0%,#0E7C7B 55%,#1E9E4A 100%)' }}>
      <motion.div style={{ y }} className="absolute inset-0" aria-hidden>
        <motion.svg viewBox="0 0 200 200" className="absolute -right-32 -top-24 h-[34rem] w-[34rem] opacity-30" animate={{ rotate: 360 }} transition={{ duration: 70, ease: 'linear', repeat: Infinity }}>
          {Array.from({ length: 16 }, (_, i) => <ellipse key={i} cx="100" cy="34" rx="12" ry="32" fill="#FFC21A" transform={`rotate(${i * 22.5} 100 100)`} />)}
          <circle cx="100" cy="100" r="30" fill="#7B3F00" />
        </motion.svg>
        <div className="absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-coral/40 blur-3xl" />
        {SEEDS_BG.map((s, i) => (
          <motion.span key={i} className="absolute h-3 w-2 rounded-full" style={{ left: s.l + '%', top: s.t + '%', background: s.c }}
            animate={{ y: [0, -22, 0], rotate: [0, 120, 0] }} transition={{ duration: s.d, ease: 'easeInOut', repeat: Infinity }} />
        ))}
      </motion.div>
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pt-24 pb-28 lg:grid-cols-2">
        <div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}
            className="text-4xl font-bold leading-tight !text-cream sm:text-6xl">Pure Oils. Natural Goodness. <span className="text-sun">Traditional Quality.</span></motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.9 }} className="mt-5 max-w-lg text-lg text-cream/90">
            Experience the goodness of quality oils and carefully selected raw seeds from Latha Oil Mill.</motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="mt-8 flex flex-wrap gap-4">
            <a href="#products" className="rounded-full bg-coral px-7 py-3 font-bold text-white shadow-lg transition hover:scale-105 hover:bg-sun hover:text-bark">Explore Our Products</a>
            <a href="#contact" className="rounded-full border-2 border-cream/70 px-7 py-3 font-bold text-cream transition hover:bg-cream hover:text-olive">Contact Us</a>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4, duration: 1 }}><PourScene /></motion.div>
      </div>
      <Wave fill="#FFF1B8" back="#FFC21A" />
    </section>
  )
}

const About = () => (
  <section id="about" className="bg-butter">
    <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 md:grid-cols-2">
      <Reveal><div className="mx-auto h-80 max-w-md overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-coral to-sun p-10"><Mill /></div></Reveal>
      <Reveal delay={0.1}>
        <h2 className="text-3xl font-bold sm:text-4xl">Our Tradition, Your Healthy Choice</h2>
        <p className="mt-4 text-lg">Latha Oil Mill is a traditional oil extraction and selling business. We extract oil from raw seeds and sell both the oil and the seeds directly to you.</p>
        <ul className="mt-6 space-y-3">
          {[['Quality raw materials', '#12997F'], ['Traditional oil extraction', '#E67E22'], ['Carefully handled products', '#2F80ED'], ['Customer satisfaction', '#D81B7A']].map(([t, c]) =>
            <li key={t} className="flex items-center gap-3 font-medium"><span className="h-3 w-3 rounded-full" style={{ background: c }} />{t}</li>)}
        </ul>
      </Reveal>
    </div>
  </section>
)

const Grid = ({ id, title, sub, items, bg }) => (
  <section id={id} className="py-24" style={{ background: bg }}>
    <div className="mx-auto max-w-6xl px-5">
      <Heading title={title} sub={sub} />
      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">{items.map((p, i) => <ProductCard key={p.name} p={p} i={i} />)}</div>
    </div>
  </section>
)

const STEP_C = ['#E67E22', '#12997F', '#D81B7A', '#2F80ED']
const STEP_I = ['🌱', '🧹', '⚙️', '🫙']
function Process() {
  const [a, setA] = useState(0)
  useEffect(() => { const t = setInterval(() => setA(x => (x + 1) % 4), 2600); return () => clearInterval(t) }, [])
  return (
    <section id="process" className="py-24" style={{ background: 'linear-gradient(180deg,#E3EEFF,#F3E8FF)' }}>
      <div className="mx-auto max-w-6xl px-5">
        <Heading title="From Seed to Oil" sub="Watch how seeds become fresh oil at Latha Oil Mill." />
        <Reveal><div className="rounded-[2.5rem] bg-white/70 p-4 shadow-soft sm:p-8"><ExtractionScene /></div></Reveal>
        <ol className="relative mt-14 grid gap-6 md:grid-cols-4">
          {STEPS.map(([t, d], i) => (
            <li key={t}>
              <motion.div animate={{ scale: a === i ? 1.05 : 1, y: a === i ? -6 : 0 }} transition={{ type: 'spring', stiffness: 200 }}
                className="h-full rounded-3xl p-6 text-center text-white" style={{ background: STEP_C[i], opacity: a === i ? 1 : 0.78, boxShadow: a === i ? `0 18px 34px -12px ${STEP_C[i]}` : 'none' }}>
                <motion.div animate={a === i ? { rotate: [0, -10, 10, 0] } : {}} transition={{ duration: 0.8 }} className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-white text-2xl" aria-hidden>{STEP_I[i]}</motion.div>
                <h3 className="mt-3 text-lg font-bold !text-white">Step {i + 1}: {t}</h3><p className="mt-1 text-sm text-white/90">{d}</p>
              </motion.div>
            </li>))}
        </ol>
      </div>
    </section>
  )
}

const FC = ['#FFC21A', '#FF8A65', '#7ED6A5', '#8EC5FF', '#FF9ECF']
const Why = () => (
  <section className="py-24" style={{ background: 'linear-gradient(135deg,#0B3D4F,#0E7C7B)' }}>
    <div className="mx-auto max-w-6xl px-5">
      <Reveal className="mb-12 text-center"><h2 className="text-3xl font-bold !text-cream sm:text-4xl">Why Choose Latha Oil Mill?</h2></Reveal>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map(([t, d], i) => (
          <Reveal key={t} delay={i * 0.07}><div className="h-full rounded-3xl p-7 transition hover:-translate-y-2 hover:rotate-1" style={{ background: FC[i] }}>
            <h3 className="text-xl font-bold !text-bark">{t}</h3><p className="mt-2 text-bark/85">{d}</p></div></Reveal>))}
      </div>
    </div>
  </section>
)

const GC = ['#FF8A65', '#FFC21A', '#7ED6A5', '#8EC5FF', '#FF9ECF']
const Gallery = () => (
  <section className="mx-auto max-w-6xl px-5 py-24" aria-label="Gallery">
    <Heading title="Gallery" sub="Placeholder illustrations. Replace with photos from your mill." />
    <div className="grid grid-cols-2 gap-4 md:grid-cols-6">
      {GALLERY.map((g, i) => (
        <Reveal key={g} delay={i * 0.06} className={i === 0 ? 'col-span-2 md:col-span-3' : i === 1 ? 'md:col-span-3' : 'md:col-span-2'}>
          <figure className="group relative h-56 overflow-hidden rounded-3xl p-6" style={{ background: GC[i] }}>
            <div className="mx-auto h-full w-28 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-3">
              {i === 0 || i === 4 ? <Mill /> : i === 1 ? <Seeds /> : <Bottle tone={i === 2 ? '#E3B04B' : '#C9892F'} />}</div>
            <figcaption className="absolute inset-x-0 bottom-0 bg-bark/80 px-4 py-2 text-sm text-cream">{g}</figcaption>
          </figure>
        </Reveal>))}
    </div>
  </section>
)

const Contact = () => (
  <section id="contact" className="py-24" style={{ background: 'linear-gradient(135deg,#FFE8D1,#FFD6E0)' }}>
    <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2">
      <Reveal>
        <h2 className="text-3xl font-bold sm:text-4xl">Contact Us</h2>
        <dl className="mt-6 space-y-4">
          <div><dt className="font-bold text-berry">Business</dt><dd>{BUSINESS.name}</dd></div>
          <div><dt className="font-bold text-berry">Address</dt><dd>{BUSINESS.address}</dd></div>
          <div><dt className="font-bold text-berry">Phone</dt><dd>{BUSINESS.phoneDisplay}</dd></div>
          <div><dt className="font-bold text-berry">Business hours</dt><dd>{BUSINESS.hours}</dd></div>
        </dl>
        <a href={waLink('a product', 'quantity to be confirmed')} target="_blank" rel="noreferrer" className="mt-7 inline-block rounded-full bg-[#25D366] px-7 py-3 font-bold text-white transition hover:scale-105">Chat on WhatsApp</a>
      </Reveal>
      <Reveal delay={0.1}>
        {BUSINESS.mapEmbedUrl
          ? <iframe title="Latha Oil Mill location" src={BUSINESS.mapEmbedUrl} loading="lazy" className="h-80 w-full rounded-3xl border-0" />
          : <div className="grid h-80 place-items-center rounded-3xl border-2 border-dashed border-berry/40 bg-white/50 p-6 text-center">Google Maps placeholder. Add your embed link in src/config.js.</div>}
      </Reveal>
    </div>
  </section>
)

const Footer = () => (
  <footer className="bg-[#0B3D4F] py-14 text-cream/85">
    <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:grid-cols-2 lg:grid-cols-4">
      <div><p className="font-display text-xl font-bold text-cream">{BUSINESS.name}</p><p className="mt-2 text-sm">Traditional oil extraction. Fresh oils and raw seeds, sold directly.</p></div>
      <div><p className="font-bold text-cream">Quick links</p><ul className="mt-2 space-y-1 text-sm">{[['About Us', '#about'], ['Our Products', '#products'], ['Raw Seeds', '#seeds'], ['Contact', '#contact']].map(([l, h]) => <li key={h}><a className="hover:text-gold" href={h}>{l}</a></li>)}</ul></div>
      <div><p className="font-bold text-cream">Products</p><ul className="mt-2 space-y-1 text-sm"><li>Cooking oils</li><li>Raw oil seeds</li></ul></div>
      <div><p className="font-bold text-cream">Contact</p><p className="mt-2 text-sm">{BUSINESS.phoneDisplay}</p>
        <p className="mt-3 flex gap-4 text-sm">{Object.entries(BUSINESS.social).map(([k, v]) => <a key={k} href={v} className="capitalize hover:text-gold">{k}</a>)}</p></div>
    </div>
    <p className="mt-10 text-center text-xs">© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
  </footer>
)

const FloatingWA = () => (
  <a href={waLink('a product', 'quantity to be confirmed')} target="_blank" rel="noreferrer" aria-label="Order on WhatsApp"
    className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] shadow-soft transition hover:scale-110">
    <svg width="28" height="28" viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm5.2 14c-.2.6-1.3 1.2-1.800 1.2-.5.1-1 .2-3.3-.7-2.800-1.2-4.600-4-4.700-4.200-.1-.2-1.100-1.500-1.100-2.800s.7-2 1-2.300c.2-.3.500-.3.700-.3h.5c.2 0 .4 0 .6.500l.8 2c.1.2.1.400 0 .5l-.4.600-.3.400c-.1.100-.3.3-.1.600.2.300.8 1.3 1.700 2.100 1.100 1 2.100 1.3 2.400 1.400.3.100.4.100.6-.1l.8-1c.2-.3.400-.2.700-.1l1.900.9c.3.100.5.200.5.400.1.100.1.700-.1 1.3z" /></svg>
  </a>
)

export default function App() {
  return (<>
    <Navbar />
    <main>
      <Hero /><About />
      <Grid id="products" title="Our Oil Products" sub="Choose a size, then order on WhatsApp." items={OILS} bg="#FFE8D1" />
      <Grid id="seeds" title="Raw Seeds" sub="Raw seeds sold by weight." items={SEEDS} bg="#D8F3E3" />
      <Process /><Why /><Gallery /><Contact />
    </main>
    <Footer /><FloatingWA />
  </>)
}
