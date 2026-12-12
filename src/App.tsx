import { FormEvent, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Camera, Check, Menu, MoveRight, Scissors, Sparkles, X } from 'lucide-react'

const images = {
  hero: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1800&q=88',
  about: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=1000&q=85',
  contact: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1400&q=88',
  collection1: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=900&q=85',
  collection2: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=900&q=85',
  collection3: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=85',
  collection4: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=85',
  collection5: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85',
  collection6: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=85',
  stylist1: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=750&q=85',
  stylist2: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=750&q=85',
  stylist3: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=750&q=85',
}

type Category = 'All' | 'Cut' | 'Colour' | 'Texture'
const collection = [
  { title: 'Soft geometry', category: 'Cut', image: images.collection1, size: 'large' },
  { title: 'Light study', category: 'Colour', image: images.collection2, size: 'tall' },
  { title: 'The undone wave', category: 'Texture', image: images.collection3, size: 'standard' },
  { title: 'Modern classic', category: 'Cut', image: images.collection4, size: 'standard' },
  { title: 'Golden hour', category: 'Colour', image: images.collection5, size: 'standard' },
  { title: "The barber's edit", category: 'Texture', image: images.collection6, size: 'standard' },
]
const services = [
  { number: '01', title: 'Haircut & Styling', copy: 'Signature cuts, editorial finishing and a ritual tailored to your texture.', image: images.collection1 },
  { number: '02', title: 'Hair Colour', copy: 'Dimensional colour, refined glossing and a considered approach to change.', image: images.collection2 },
  { number: '03', title: 'Balayage', copy: 'Hand-painted light that grows out beautifully and feels entirely your own.', image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85' },
  { number: '04', title: 'Hair Treatments', copy: 'Restorative rituals designed to return movement, shine and strength.', image: images.about },
  { number: '05', title: 'Bridal Styling', copy: 'A calm, considered beauty plan for the moments that matter most.', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=85' },
  { number: '06', title: "Men's Grooming", copy: 'Precise cuts and effortless finishes, created for modern routines.', image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=85' },
]
const stylists = [
  { name: 'Maya Laurent', role: 'Creative Director', specialty: 'Cut · Texture', image: images.stylist1, bio: 'Known for instinctive shape and a quietly rebellious point of view.' },
  { name: 'Elena Cole', role: 'Colourist', specialty: 'Colour · Balayage', image: images.stylist2, bio: 'A light-handed colourist who builds dimension with restraint.' },
  { name: 'Noor Bennett', role: 'Senior Stylist', specialty: 'Styling · Bridal', image: images.stylist3, bio: 'Makes polished, lived-in beauty feel completely effortless.' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [filter, setFilter] = useState<Category>('All')
  const [submitted, setSubmitted] = useState(false)
  const filtered = filter === 'All' ? collection : collection.filter((item) => item.category === filter)
  const closeMenu = () => setMenuOpen(false)
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setSubmitted(true) }

  return <div className="site-shell">
    <header className="nav-wrap">
      <nav className="nav container" aria-label="Main navigation">
        <a href="#top" className="wordmark" onClick={closeMenu} aria-label="Atelier home">TONI<span>&</span>GUY<small>ATELIER CONCEPT</small></a>
        <div className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
          {['Services', 'Collections', 'Our Team', 'About', 'Contact'].map((item) => <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} onClick={closeMenu}>{item}</a>)}
          <a href="#appointment" className="nav-book" onClick={closeMenu}>Book appointment <ArrowUpRight size={15} /></a>
        </div>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </nav>
    </header>

    <main id="top">
      <section className="hero">
        <img src={images.hero} alt="Editorial portrait with a sculpted hairstyle" />
        <div className="hero-shade" />
        <div className="hero-content container">
          <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25 }} className="eyebrow light">INDEPENDENT SALON CONCEPT · EST. 2024</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .4, duration: .8 }}>Your style.<br /><em>Your statement.</em></motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .75 }} className="hero-subtitle">Discover the art of professional hair design.</motion.p>
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .9 }} className="hero-actions"><a className="button button-light" href="#services">Explore services <MoveRight size={16} /></a><a className="text-link light" href="#appointment">Book an appointment <ArrowUpRight size={16} /></a></motion.div>
        </div>
        <div className="hero-meta"><span>Scroll to explore</span><span className="line" /><span>01 / 05</span></div>
      </section>

      <section className="statement container section-pad" id="about">
        <div className="statement-heading"><p className="eyebrow">01 — The atelier</p><h2>Beauty is<br /><em>an art.</em></h2></div>
        <div className="statement-copy"><p className="lead">A salon for people who see hair as a form of self-expression.</p><p>At ATELIER, every appointment is a collaboration. We pair instinctive technique with an editorial eye to create hair that feels personal, considered and entirely yours.</p><a className="text-link" href="#contact">Discover our approach <ArrowUpRight size={16} /></a></div>
        <div className="about-image"><img src={images.about} alt="Stylist working on a client's hair" loading="lazy" /><span>THE CRAFT OF<br />BEING YOURSELF</span></div>
      </section>

      <section className="services section-pad" id="services"><div className="container"><div className="section-intro"><div><p className="eyebrow light">02 — Our services</p><h2>Designed for<br /><em>your everyday.</em></h2></div><p>Intentional hair design, from the first consultation to the final detail.</p></div><div className="service-grid">{services.map((service, index) => <motion.article initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .7, delay: index * .08, ease: [0.22, 1, 0.36, 1] }} className="service-card" key={service.title}><img className="service-image" src={service.image} alt="" loading="lazy" /><div className="service-overlay" /><div className="service-content"><span className="service-number">{service.number}</span><Scissors size={22} strokeWidth={1.2} /><h3>{service.title}</h3><p>{service.copy}</p><a href="#appointment" aria-label={`Book ${service.title}`}>Explore <ArrowUpRight size={14} /></a></div></motion.article>)}</div></div></section>

      <section className="collection section-pad" id="collections"><div className="container"><div className="section-intro collection-intro"><div><p className="eyebrow">03 — The collection</p><h2>Made to be<br /><em>seen.</em></h2></div><div className="filter-row" role="group" aria-label="Filter collection">{(['All', 'Cut', 'Colour', 'Texture'] as Category[]).map((item) => <button className={filter === item ? 'active' : ''} key={item} onClick={() => setFilter(item)}>{item}</button>)}</div></div><div className="gallery-grid">{filtered.map((item) => <motion.figure layout key={item.title} className={`gallery-item ${item.size}`}><img src={item.image} alt={item.title} loading="lazy" /><figcaption><span>{item.title}</span><small>{item.category}</small></figcaption></motion.figure>)}</div><div className="collection-foot"><p>Selected work from the ATELIER creative studio.</p><a href="#appointment" className="text-link">Start a conversation <ArrowUpRight size={16} /></a></div></div></section>

      <section className="experts section-pad" id="our-team"><div className="container"><div className="section-intro"><div><p className="eyebrow">04 — The people</p><h2>Meet the<br /><em>experts.</em></h2></div><p>Thoughtful hands. Individual perspectives. A shared belief in the power of a great cut.</p></div><div className="stylist-grid">{stylists.map((stylist) => <article className="stylist-card" key={stylist.name}><div className="stylist-photo"><img src={stylist.image} alt={`${stylist.name}, ${stylist.role}`} loading="lazy" /><span>DEMO PROFILE</span></div><div className="stylist-info"><div><h3>{stylist.name}</h3><p>{stylist.role}</p></div><span className="specialty">{stylist.specialty}</span></div><p className="stylist-bio">{stylist.bio}</p></article>)}</div></div></section>

      <section className="appointment section-pad" id="appointment"><div className="container appointment-layout"><div className="appointment-intro"><p className="eyebrow light">05 — Your next chapter</p><h2>Let's make<br /><em>an impression.</em></h2><p>Tell us a little about what you have in mind. A member of our team will be in touch to continue the conversation.</p><div className="demo-note"><Sparkles size={16} /><span><strong>Demo enquiry form</strong><br />No booking is confirmed. Connect a real salon system before launch.</span></div></div><form className="booking-form" onSubmit={handleSubmit}><div className="form-row"><label>I'm interested in<select required defaultValue=""><option value="" disabled>Select a service</option>{services.map((service) => <option key={service.title}>{service.title}</option>)}</select></label><label>Preferred date<input type="date" required /></label></div><div className="form-row"><label>Your name<input type="text" placeholder="Your full name" required /></label><label>Phone number<input type="tel" placeholder="Your number" required /></label></div><label>Preferred time<select required defaultValue=""><option value="" disabled>Select a time</option><option>Morning</option><option>Afternoon</option><option>Evening</option></select></label><button className="button button-gold" type="submit">{submitted ? <>Enquiry prepared <Check size={16} /></> : <>Send enquiry <MoveRight size={16} /></>}</button>{submitted && <p className="form-success" role="status">Thank you. This demo has captured your enquiry locally; no message was sent.</p>}</form></div></section>

      <section className="contact section-pad" id="contact"><div className="container contact-layout"><div><p className="eyebrow">06 — Find us</p><h2>Come as you are.<br /><em>Leave as yourself.</em></h2></div><div className="contact-details"><div className="contact-block"><span className="eyebrow">Studio address</span><p>Replace with your salon address<br />City, Country</p><a href="#contact" className="text-link">Get directions <ArrowUpRight size={15} /></a></div><div className="contact-block"><span className="eyebrow">Connect</span><p><a href="mailto:hello@example.com">hello@example.com</a><br /><a href="tel:+0000000000">+00 0000 000 000</a></p><a href="#contact" className="text-link">WhatsApp enquiry <ArrowUpRight size={15} /></a></div></div><div className="map-placeholder"><img src={images.contact} alt="Editorial salon interior preview" loading="lazy" /><div className="map-overlay" /><div className="map-copy"><span>LOCATION PREVIEW</span><p>Replace with a verified address or Google Maps embed before launch.</p></div></div></div></section>
    </main>

    <footer className="footer"><div className="container footer-top"><div><a href="#top" className="wordmark footer-mark">TONI<span>&</span>GUY<small>ATELIER CONCEPT</small></a><p className="footer-note">An independent, unofficial presentation concept.<br />Not affiliated with or authorized by TONI&GUY.</p></div><div className="footer-nav"><div><span className="eyebrow light">Explore</span><a href="#services">Services</a><a href="#collections">Collections</a><a href="#our-team">Our team</a></div><div><span className="eyebrow light">Elsewhere</span><a href="#contact">Instagram <Camera size={14} /></a><a href="mailto:hello@example.com">Email <ArrowUpRight size={14} /></a><a href="#contact">WhatsApp <ArrowUpRight size={14} /></a></div></div></div><div className="container footer-bottom"><span>© 2024 ATELIER CONCEPT</span><span>Demo content · Replace before launch</span><div><a href="#top">Privacy</a><a href="#top">Terms</a></div></div></footer>
  </div>
}

export default App
