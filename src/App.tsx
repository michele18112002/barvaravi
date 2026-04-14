import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Menu, Phone, Instagram, MapPin, CarFront } from 'lucide-react';

type MenuItem = {
  name: string;
  description?: string;
};

type MenuPage = {
  title: string;
  items: MenuItem[];
};

type SectionId = 'home' | 'selezione' | 'chi-siamo' | 'spiaggia' | 'prenotazioni' | 'contatti';

const pages: MenuPage[] = [
  {
    title: 'Antipasti',
    items: [
      { name: 'Carpaccio del Giorno', description: 'Carpaccio di pesce del giorno.' },
      { name: 'Tartare del Giorno', description: 'Tartare di pesce del giorno.' },
      { name: 'Crocchetta Ligure', description: 'Crocchetta di brandacujun con maionese al prezzemolo e salsa ai pinoli.' },
      { name: 'Bruschetta Classica', description: 'Con pomodoro fresco, olio extravergine e basilico.' },
      { name: 'Bruschetta Golosa', description: 'Con crudo, gamberi, Prescinsêua, maionese al basilico e noci tostate.' },
    ],
  },
  {
    title: 'Primi',
    items: [
      { name: 'Pasta al Pesto' },
      { name: 'Pasta al Pomodoro' },
      { name: 'Pasta del Giorno' },
    ],
  },
  {
    title: 'Insalate',
    items: [
      { name: 'Albicocca Ligure', description: 'Albicocche scottate, Prescinsêua, noci tostate e riduzione di aceto balsamico.' },
      { name: 'Cundigiun VARAVI', description: 'La nostra interpretazione del cundigiun, fresca e mediterranea.' },
      { name: 'Mediterranea Marinata', description: 'Pollo marinato, cetrioli, cipolla rossa pickled, ricotta salata, tzatziki VARAVI e crostini di focaccia.' },
      { name: "Spinacino d'Estate", description: 'Spinacino con crudo croccante, pesca, primo sale e pinoli tostati.' },
      { name: 'Rosso di Riviera', description: 'Carpaccio di pomodori con fragole, Prescinsêua e chimichurri di peperoni.' },
    ],
  },
  {
    title: 'Panini',
    items: [
      { name: 'Focaccia VARAVI', description: 'Focaccia farcita.' },
      { name: 'Toast Classico', description: 'Toast classico.' },
      { name: 'Riviera Vegetale', description: 'Trombetta grigliata, pomodori secchi e insalata di borragine e spinacino.' },
      { name: 'Polpo Verde', description: 'Carpaccio di polpo, maionese al prezzemolo, spinacino e pomodori confit.' },
      { name: 'Bresaola e Fichi', description: 'Bresaola, maionese limone e pepe, grana, rucola e fichi.' },
      { name: 'Roast Beef Riviera', description: 'Roast beef, trombette pickled, maionese limone e pepe, basilico fresco, pere e Parmigiano.' },
    ],
  },
];

const sections: { id: SectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'selezione', label: 'Selezione' },
  { id: 'chi-siamo', label: 'Chi siamo' },
  { id: 'spiaggia', label: 'Spiaggia' },
  { id: 'prenotazioni', label: 'Prenotazioni' },
  { id: 'contatti', label: 'Contatti' },
];

const imageBox = (label: string) => (
  <div className="image-box">
    <span>{label}</span>
  </div>
);

function SunAccent({ small = false }: { small?: boolean }) {
  return (
    <div className="sun-accent" style={{ gap: small ? 8 : 10 }}>
      <span className="sun-line" style={{ width: small ? 20 : 34 }} />
      <span className="sun-core-wrap">
        <span className="sun-core" style={{ width: small ? 10 : 14, height: small ? 10 : 14 }} />
        <span className="sun-dot" />
      </span>
      <span className="sun-line" style={{ width: small ? 20 : 34 }} />
    </div>
  );
}


function SectionHeading({ eyebrow, title, description, centered = false, light = false }: { eyebrow: string; title: string; description?: string; centered?: boolean; light?: boolean }) {
  return (
    <div style={{ textAlign: centered ? 'center' : 'left' }}>
      <div style={{ display: centered ? 'flex' : 'block', justifyContent: centered ? 'center' : 'flex-start' }}>
        <SunAccent small />
      </div>
      <p className={`eyebrow ${light ? 'light' : ''}`}>{eyebrow}</p>
      <h2 className={`section-heading ${light ? 'light' : ''}`}>{title}</h2>
      {description ? <p className={`section-description ${light ? 'light' : ''}`}>{description}</p> : null}
    </div>
  );
}

function WovenCorner({ className = '', light = false }: { className?: string; light?: boolean }) {
  return (
    <svg className={`woven-corner ${className}`} viewBox="0 0 170 170" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g>
        <path d="M18 140 C 60 70, 105 70, 150 25" stroke={light ? '#ffffff' : '#C9B094'} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M48 110 C 68 90, 88 90, 108 70" stroke={light ? '#ffffff' : '#C9B094'} strokeWidth="1.4" strokeLinecap="round" />
        <path d="M58 100 C 78 80, 98 80, 118 60" stroke={light ? '#ffffff' : '#C9B094'} strokeWidth="1.4" strokeLinecap="round" />
        <path d="M68 90 C 88 70, 108 70, 128 50" stroke={light ? '#ffffff' : '#C9B094'} strokeWidth="1.4" strokeLinecap="round" />
        <path d="M52 104 L64 92" stroke={light ? '#F3EAE0' : '#D3BEA6'} strokeWidth="1.2" strokeLinecap="round" />
        <path d="M72 86 L84 74" stroke={light ? '#F3EAE0' : '#D3BEA6'} strokeWidth="1.2" strokeLinecap="round" />
        <path d="M92 68 L104 56" stroke={light ? '#F3EAE0' : '#D3BEA6'} strokeWidth="1.2" strokeLinecap="round" />
        <path d="M112 50 L124 38" stroke={light ? '#F3EAE0' : '#D3BEA6'} strokeWidth="1.2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function ParkingNotice({ dark = false, highlighted = false }: { dark?: boolean; highlighted?: boolean }) {
  return (
    <div className={`parking-notice ${dark ? 'dark' : ''} ${highlighted ? 'highlighted' : ''}`}>
      <div className="parking-title-row">
        <CarFront size={18} />
        <h3>Parcheggi vicini disponibili</h3>
      </div>
      <p>
        Sono disponibili <strong>due parcheggi a pagamento adiacenti al locale</strong>, rispettivamente a circa <strong>350 metri</strong> e <strong>400 metri</strong>.
      </p>
    </div>
  );
}

function ContactStrip({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`contact-strip ${dark ? 'dark' : ''}`}>
      <span><MapPin size={15} /> Borgio Verezzi, Liguria</span>
      <span><Phone size={15} /> 320 037 9586</span>
      <span><Instagram size={15} /> @Bar_Varavi</span>
    </div>
  );
}

function MenuBook({ currentPage, direction, onPrev, onNext }: { currentPage: number; direction: number; onPrev: () => void; onNext: () => void }) {
  const page = pages[currentPage];
  const variants = {
    enter: (dir: number) => ({ opacity: 0, rotateY: dir > 0 ? -14 : 14, x: dir > 0 ? 18 : -18, scale: 0.985 }),
    center: { opacity: 1, rotateY: 0, x: 0, scale: 1 },
    exit: (dir: number) => ({ opacity: 0, rotateY: dir > 0 ? 14 : -14, x: dir > 0 ? -18 : 18, scale: 0.985 }),
  };

  return (
    <div className="book-wrap">
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={currentPage}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="book-card"
        >
          <WovenCorner className="book-corner-left" />
          <WovenCorner className="book-corner-right" />
          <SunAccent />
          <p className="book-label">VARAVI</p>
          <div className="book-divider"><span /><i /><span /></div>
          <h3 className="book-title">{page.title}</h3>
          <div className="book-items">
            {page.items.map((item) => (
              <div key={item.name} className="book-item">
                <p className="book-item-name">{item.name}</p>
                {item.description ? <p className="book-item-desc">{item.description}</p> : null}
              </div>
            ))}
          </div>
          <div className="book-bottom-divider"><span /><span /><span /></div>
          <div className="book-nav">
            <button onClick={onPrev} aria-label="Pagina precedente"><ChevronLeft size={16} /></button>
            <div className="dots">
              {pages.map((_, i) => <span key={i} className={i === currentPage ? 'active' : ''} />)}
            </div>
            <button onClick={onNext} aria-label="Pagina successiva"><ChevronRight size={16} /></button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function SectionButton({ active, children, onClick, emphasized = false }: { active: boolean; children: React.ReactNode; onClick: () => void; emphasized?: boolean }) {
  return (
    <button className={`nav-btn ${active ? 'active' : ''} ${emphasized ? 'emphasized' : ''}`} onClick={onClick}>
      {children}
    </button>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = React.useState<SectionId>('home');
  const [menuPage, setMenuPage] = React.useState(0);
  const [direction, setDirection] = React.useState(1);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const nextPage = () => {
    setDirection(1);
    setMenuPage((prev) => (prev + 1) % pages.length);
  };

  const prevPage = () => {
    setDirection(-1);
    setMenuPage((prev) => (prev - 1 + pages.length) % pages.length);
  };

  const goTo = (id: SectionId) => {
    setActiveSection(id);
    setMobileOpen(false);
  };

  return (
    <div className="site-shell">
      <style>{styles}</style>
      <header className="topbar">
        <div className="container topbar-inner">
          <button className="brand" onClick={() => goTo('home')}>VARAVI</button>
          <nav className="desktop-nav">
            {sections.map((section) => (
              <SectionButton
                key={section.id}
                active={activeSection === section.id}
                emphasized={section.id === 'selezione'}
                onClick={() => goTo(section.id)}
              >
                {section.label}
              </SectionButton>
            ))}
          </nav>
          <button className="mobile-toggle" onClick={() => setMobileOpen((v) => !v)} aria-label="Apri menu">
            <Menu size={22} />
          </button>
        </div>
        {mobileOpen && (
          <div className="mobile-panel">
            {sections.map((section) => (
              <button
                key={section.id}
                className={`mobile-link ${section.id === 'selezione' ? 'emphasized' : ''}`}
                onClick={() => goTo(section.id)}
              >
                {section.label}
              </button>
            ))}
          </div>
        )}
      </header>

      <main className="main-area">
        <WovenCorner className="global-left" />
        <WovenCorner className="global-right" />

        <AnimatePresence mode="wait">
          {activeSection === 'home' && (
            <motion.section key="home" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.4 }} className="section container home-grid">
              <div>
                <SunAccent small />
                <p className="eyebrow">Borgio Verezzi • Liguria</p>
                <h1 className="hero-title">Eleganza semplice,<br />anima giovane.</h1>
                <p className="hero-text">VARAVI è il tuo chiosco sul mare dove cucina, relax e atmosfera si incontrano. Un posto caldo, curato e fresco, pensato per farti vivere il mare con stile.</p>
                <div className="hero-actions">
                  <button className="primary-btn" onClick={() => goTo('selezione')}>Scopri la selezione</button>
                  <button className="secondary-btn" onClick={() => goTo('chi-siamo')}>Scopri VARAVI</button>
                </div>
              </div>
              {imageBox('Inserisci qui la foto hero del locale')}
              <div className="concept-card full-row">
                <SunAccent small />
                <p className="eyebrow">Il nostro progetto</p>
                <h3>VARAVI: tradizione e visione</h3>
                <p>VARAVI nasce dall’unione di due generazioni e da un’idea semplice ma forte: valorizzare il territorio ligure attraverso prodotti, fornitori e sapori autentici.</p>
                <p>La nostra cucina e le nostre bevande seguono la stagionalità, la freschezza e il più possibile la filiera locale, il km 0 e la qualità delle materie prime, con un tocco moderno.</p>
              </div>
              <div className="full-row narrow"><ParkingNotice /></div>
              <div className="full-row"><ContactStrip /></div>
            </motion.section>
          )}

          {activeSection === 'selezione' && (
            <motion.section key="selezione" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.4 }} className="section section-soft">
              <div className="container centered-block">
                <SectionHeading eyebrow="Selezione VARAVI" title="La selezione VARAVI" description="Una selezione elegante, ispirata alla carta stampata, da sfogliare con calma con semplicità." centered />
                <MenuBook currentPage={menuPage} direction={direction} onPrev={prevPage} onNext={nextPage} />
                <ContactStrip />
              </div>
            </motion.section>
          )}

          {activeSection === 'chi-siamo' && (
            <motion.section key="chi-siamo" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.4 }} className="section container stack-gap">
              <div className="grid-two">
                {imageBox('Inserisci qui una foto dettagli del locale')}
                <SectionHeading eyebrow="Il nostro progetto" title="VARAVI: tradizione e visione" description="VARAVI nasce dall’unione di due generazioni e da un’idea semplice ma forte: valorizzare il territorio ligure attraverso prodotti, fornitori e sapori autentici." />
              </div>
              <div className="grid-two">
                <div>
                  <p className="eyebrow">Michele</p>
                  <h3 className="sub-title">Dalla Liguria all’Europa, ritorno a casa</h3>
                  <p className="copy">Ho 23 anni, sono nato in Liguria e ho frequentato l’alberghiero. A 18 anni sono partito da casa per lavorare in giro per l’Europa, costruendo il mio percorso passo dopo passo.</p>
                  <p className="copy">Ho lavorato anche in ristoranti stellati, attraversato 4 paesi e scalato le gerarchie fino a diventare Junior Sous Chef in un ristorante a Parigi.</p>
                </div>
                {imageBox('Inserisci qui una foto Michele / dettaglio mare')}
              </div>
              <div className="grid-two">
                {imageBox('Inserisci qui una foto Roberta / ingresso')}
                <div>
                  <p className="eyebrow">Roberta</p>
                  <h3 className="sub-title">Esperienza, accoglienza, casa</h3>
                  <p className="copy">Roberta rappresenta il cuore dell’accoglienza e dell’esperienza. Per anni ha lavorato come sarta e continua ancora oggi a creare capi a casa, mantenendo viva una grande passione artigianale.</p>
                  <p className="copy">È anche possibile richiedere capi su misura, un dettaglio unico che aggiunge ancora più personalità e autenticità al mondo VARAVI.</p>
                </div>
              </div>
              <div className="narrow"><ParkingNotice /></div>
              <ContactStrip />
            </motion.section>
          )}

          {activeSection === 'spiaggia' && (
            <motion.section key="spiaggia" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.4 }} className="section container stack-gap">
              <div className="grid-two">
                {imageBox('Inserisci qui una foto terrazza / spiaggia')}
                <div>
                  <SectionHeading eyebrow="Noleggio lettini e ombrelloni" title="Comfort extra, senza obblighi" description="Da VARAVI puoi noleggiare lettini e ombrelloni per vivere il mare con più comfort. Il noleggio è facoltativo, semplice e pensato per adattarsi alla tua giornata." />
                  <div className="price-box">
                    <div><span>Lettino (giornata)</span><strong>€15</strong></div>
                    <div><span>Lettino (mezza giornata)</span><strong>€5</strong></div>
                    <div><span>Ombrellone + lettino (giornata)</span><strong>€25</strong></div>
                    <div><span>Ombrellone + lettino (mezza giornata)</span><strong>€10</strong></div>
                    <div><span>Solo ombrellone (giornata)</span><strong>€10</strong></div>
                    <div><span>Solo ombrellone (mezza giornata)</span><strong>€5</strong></div>
                  </div>
                </div>
              </div>
              <div className="narrow"><ParkingNotice /></div>
              <ContactStrip />
            </motion.section>
          )}

          {activeSection === 'prenotazioni' && (
            <motion.section key="prenotazioni" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.4 }} className="section section-soft">
              <div className="container stack-gap">
                <div className="narrow">
                  <ParkingNotice highlighted />
                </div>
                <div className="grid-two align-center">
                  <div>
                    <SectionHeading eyebrow="Prenotazioni" title="Prenota il tuo momento da VARAVI" description="Una sezione dedicata solo alle prenotazioni, separata dalla home. Qui i clienti possono chiedere un tavolo, informazioni o disponibilità per ombrelloni e lettini." />
                  </div>
                  {imageBox('Inserisci qui una foto tavoli / atmosfera')}
                </div>
                <div className="booking-grid">
                  <div className="booking-card">
                    <div className="booking-note">Le prenotazioni del <strong>tavolo sono disponibili solo per la cena</strong>.</div>
                    <h3>Prenota un tavolo</h3>
                    <p>Richieste dedicate esclusivamente alla cena.</p>
                    <div className="form-stack">
                      <input placeholder="Nome" />
                      <input placeholder="Telefono" />
                      <div className="form-grid">
                        <select defaultValue=""><option value="" disabled>Numero persone</option><option>1 persona</option><option>2 persone</option><option>3 persone</option><option>4 persone</option><option>5 persone</option><option>6 persone</option><option>7+ persone</option></select>
                        <select defaultValue=""><option value="" disabled>Orario cena</option><option>19:30</option><option>20:00</option><option>20:30</option><option>21:00</option><option>21:30</option></select>
                      </div>
                      <textarea rows={4} placeholder="Messaggio per la prenotazione cena" />
                      <a className="primary-btn full" href="https://wa.me/393200379586">Prenota la cena su WhatsApp</a>
                    </div>
                  </div>
                  <div className="booking-card">
                    <h3>Prenota la spiaggia</h3>
                    <p>Richiedi ombrelloni, lettini o la combinazione ombrellone + lettino.</p>
                    <div className="form-stack">
                      <input placeholder="Nome" />
                      <input placeholder="Telefono" />
                      <div className="form-grid">
                        <select defaultValue=""><option value="" disabled>Servizio spiaggia</option><option>Ombrellone</option><option>Lettino</option><option>Ombrellone + lettino</option></select>
                        <select defaultValue=""><option value="" disabled>Fascia oraria</option><option>Mezza giornata</option><option>Giornata intera</option></select>
                      </div>
                      <div className="form-grid">
                        <select defaultValue=""><option value="" disabled>Numero ombrelloni</option><option>1</option><option>2</option><option>3</option><option>4</option><option>5+</option></select>
                        <select defaultValue=""><option value="" disabled>Numero lettini</option><option>1</option><option>2</option><option>3</option><option>4</option><option>5+</option></select>
                      </div>
                      <textarea rows={4} placeholder="Messaggio per la prenotazione spiaggia" />
                      <a className="primary-btn full" href="https://wa.me/393200379586">Prenota la spiaggia su WhatsApp</a>
                    </div>
                  </div>
                </div>
                <ContactStrip />
              </div>
            </motion.section>
          )}

          {activeSection === 'contatti' && (
            <motion.section key="contatti" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.4 }} className="section section-dark">
              <div className="container stack-gap">
                <div className="grid-two align-center">
                  <div>
                    <SectionHeading eyebrow="Contatti" title="Ti aspettiamo da VARAVI" description="Un luogo vista mare pensato per stare bene, mangiare con gusto e vivere la spiaggia in libertà." light />
                  </div>
                  {imageBox('Inserisci qui una foto artistica del locale')}
                </div>
                <div className="contact-copy">
                  <p><MapPin size={16} /> Borgio Verezzi, Liguria</p>
                  <p><Phone size={16} /> 320 037 9586</p>
                  <p><Instagram size={16} /> @Bar_Varavi</p>
                  <p>✉️ info@barvaravi.it</p>
                </div>
                <div className="tailor-box">
                  <p className="eyebrow light">Capi su misura</p>
                  <h3>Richiedi un capo di abbigliamento</h3>
                  <p>Grazie all’esperienza artigianale di Roberta, è possibile richiedere anche capi di abbigliamento fatti su misura.</p>
                  <a className="light-btn" href="https://wa.me/393200379586">Richiedi un capo su misura</a>
                </div>
                <div className="narrow"><ParkingNotice dark /></div>
                <ContactStrip dark />
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      <footer className="footer">© VARAVI • Chiosco sul mare</footer>
    </div>
  );
}

const styles = `
  :root {
    --bg: #fbf7f2;
    --paper: #fcf8f3;
    --soft: #f4ece2;
    --soft-2: #f8f2ea;
    --dark: #3b2e26;
    --text: #6b5647;
    --muted: #9b7b62;
    --line: #e8dccd;
    --accent: #7b5a43;
    --accent-2: #b88e67;
  }

  .site-shell { background: var(--bg); color: var(--dark); min-height: 100vh; }
  .container { width: min(1120px, calc(100% - 32px)); margin: 0 auto; }
  .narrow { max-width: 760px; }
  .stack-gap { display: grid; gap: 40px; }
  .topbar { position: sticky; top: 0; z-index: 30; background: rgba(251,247,242,.92); backdrop-filter: blur(14px); border-bottom: 1px solid rgba(232,220,205,.8); }
  .topbar-inner { display: flex; align-items: center; justify-content: space-between; padding: 16px 0; gap: 20px; }
  .brand { font-family: 'Bodoni Moda', serif; font-size: 2rem; letter-spacing: .18em; color: #5a4031; background: transparent; border: 0; cursor: pointer; }
  .desktop-nav { display: flex; gap: 12px; align-items: center; }
  .nav-btn { border: 1px solid var(--line); background: white; color: var(--text); padding: 10px 16px; border-radius: 999px; cursor: pointer; transition: .2s ease; }
  .nav-btn:hover { background: #f6eee5; }
  .nav-btn.active, .nav-btn.emphasized { background: var(--accent); color: white; border-color: var(--accent); }
  .mobile-toggle { display: none; background: transparent; border: 0; color: var(--dark); cursor: pointer; }
  .mobile-panel { display: none; width: min(1120px, calc(100% - 32px)); margin: 0 auto 16px; gap: 10px; }
  .mobile-link { display: block; width: 100%; border: 1px solid var(--line); background: white; color: var(--text); padding: 14px; border-radius: 16px; text-align: left; }
  .mobile-link.emphasized { background: var(--accent); color: white; border-color: var(--accent); }
  .main-area { position: relative; overflow: hidden; }
  .section { padding: 80px 0; }
  .section-soft { background: var(--soft-2); }
  .section-dark { background: var(--dark); color: white; }
  .home-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: start; }
  .full-row { grid-column: 1 / -1; }
  .hero-title { font-family: 'Playfair Display', serif; font-size: clamp(2.7rem, 7vw, 4.5rem); line-height: 1.05; margin: 14px 0 0; }
  .section-heading { font-family: 'Playfair Display', serif; font-size: clamp(2rem, 4vw, 2.8rem); margin: 12px 0 0; line-height: 1.15; }
  .section-heading.light { color: white; }
  .section-description { margin: 14px 0 0; color: var(--text); line-height: 1.8; max-width: 680px; }
  .section-description.light { color: #e7d9cc; }
  .hero-text, .copy { color: var(--text); line-height: 1.9; font-size: 1.06rem; }
  .eyebrow { margin: 14px 0 0; color: var(--muted); text-transform: uppercase; letter-spacing: .3em; font-size: .84rem; }
  .eyebrow.light { color: #d9c3b3; }
  .hero-actions { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 28px; }
  .primary-btn, .secondary-btn, .light-btn { display: inline-flex; align-items: center; justify-content: center; border-radius: 14px; padding: 14px 24px; cursor: pointer; transition: .2s ease; text-decoration: none; }
  .primary-btn { background: var(--accent); color: white; border: 0; }
  .primary-btn:hover, .secondary-btn:hover, .light-btn:hover { transform: translateY(-1px); }
  .secondary-btn { background: transparent; color: var(--text); border: 1px solid #d8c2a8; }
  .light-btn { background: #f3eae0; color: var(--dark); }
  .primary-btn.full { width: 100%; }
  .image-box { min-height: 420px; border-radius: 32px; background: #e8dccd; color: #8b6a53; display: flex; align-items: center; justify-content: center; text-align: center; padding: 24px; box-shadow: 0 24px 48px rgba(59, 46, 38, 0.12); }
  .concept-card, .price-box, .booking-card, .tailor-box { background: var(--paper); border: 1px solid var(--line); border-radius: 26px; padding: 24px; box-shadow: 0 14px 34px rgba(59,46,38,.06); }
  .concept-card h3, .sub-title, .tailor-box h3 { font-family: 'Playfair Display', serif; font-size: 2rem; margin: 12px 0 0; }
  .grid-two { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: start; }
  .align-center { align-items: center; }
  .centered-block { display: grid; gap: 36px; }
  .sun-accent { display: inline-flex; align-items: center; justify-content: center; }
  .sun-line { height: 1px; background: #d8c2a8; display: inline-block; }
  .sun-core-wrap { position: relative; display: inline-flex; align-items: center; justify-content: center; }
  .sun-core { border-radius: 999px; border: 1px solid #cfae88; display: inline-block; }
  .sun-dot { position: absolute; width: 4px; height: 4px; border-radius: 999px; background: #cfae88; }
  .woven-corner { position: absolute; width: 160px; height: 160px; opacity: .22; pointer-events: none; }
  .global-left { left: -30px; top: 120px; }
  .global-right { right: -30px; top: 620px; transform: scaleX(-1) rotate(8deg); }
  .book-wrap { display: flex; justify-content: center; perspective: 1800px; }
  .book-card { position: relative; width: min(360px, 100%); background: #f5efe7; border-radius: 26px; padding: 44px 36px 30px; box-shadow: 0 8px 22px rgba(0,0,0,.06); overflow: hidden; }
  .book-card::before { content: ''; position: absolute; inset: 0; opacity: .06; background-image: radial-gradient(circle at 20% 30%, rgba(0,0,0,.16) 0, transparent 18%), radial-gradient(circle at 80% 70%, rgba(0,0,0,.1) 0, transparent 18%); }
  .book-corner-left { left: -28px; bottom: -26px; }
  .book-corner-right { right: -26px; top: -26px; transform: scaleX(-1) rotate(180deg); opacity: .18; }
  .book-label { text-align: center; color: #a5856d; margin: 18px 0 0; font-family: 'Playfair Display', serif; font-size: 10px; letter-spacing: .5em; }
  .book-divider, .book-bottom-divider { display: flex; align-items: center; justify-content: center; gap: 8px; margin-top: 18px; }
  .book-divider span, .book-bottom-divider span { height: 1px; background: #d8c2a8; display: block; }
  .book-divider span { width: 24px; }
  .book-divider i { width: 4px; height: 4px; border-radius: 999px; background: #d8c2a8; display: block; }
  .book-bottom-divider span:nth-child(1), .book-bottom-divider span:nth-child(3) { width: 18px; }
  .book-bottom-divider span:nth-child(2) { width: 44px; }
  .book-title { text-align: center; font-family: 'Playfair Display', serif; letter-spacing: .25em; text-transform: uppercase; font-size: 1.1rem; margin-top: 18px; }
  .book-items { margin-top: 30px; display: grid; gap: 28px; }
  .book-item-name { font-family: 'Playfair Display', serif; font-size: 1.04rem; text-align: center; margin: 0; }
  .book-item-desc { text-align: center; max-width: 240px; margin: 8px auto 0; color: #8b6a53; font-size: .78rem; line-height: 1.6; }
  .book-nav { display: flex; align-items: center; justify-content: space-between; margin-top: 24px; color: var(--accent); }
  .book-nav button { border: 0; background: transparent; color: inherit; cursor: pointer; }
  .dots { display: flex; gap: 8px; }
  .dots span { width: 7px; height: 7px; border-radius: 999px; background: #d8c2a8; }
  .dots span.active { background: var(--accent); }
  .price-box { margin-top: 24px; display: grid; gap: 8px; }
  .price-box div { display: flex; justify-content: space-between; gap: 14px; padding: 10px 0; border-bottom: 1px dashed #e6d7c7; }
  .price-box div:last-child { border-bottom: 0; }
  .booking-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
  .booking-card h3 { margin: 0; font-family: 'Playfair Display', serif; font-size: 1.8rem; }
  .booking-card > p { margin: 8px 0 0; color: #8b6a53; line-height: 1.6; }
  .booking-note { margin-bottom: 18px; border: 1px solid var(--line); background: var(--paper); color: var(--accent); border-radius: 16px; padding: 14px 16px; line-height: 1.6; }
  .form-stack { display: grid; gap: 14px; margin-top: 20px; }
  .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  input, select, textarea { width: 100%; border-radius: 14px; border: 1px solid #e7d8c8; background: #fffcf9; padding: 14px 16px; outline: none; color: var(--text); }
  input::placeholder, textarea::placeholder { color: #a08a7b; }
  .parking-notice { border: 1px solid var(--line); background: var(--paper); padding: 18px 20px; border-radius: 22px; }
  .parking-notice.dark { border-color: rgba(255,255,255,.15); background: rgba(255,255,255,.1); color: #f4ece4; }
  .parking-notice.highlighted { border: 2px solid var(--accent-2); background: linear-gradient(180deg, #fcf6ee 0%, #f9efe3 100%); box-shadow: 0 14px 34px rgba(91,62,43,.18); }
  .parking-title-row { display: flex; align-items: center; gap: 10px; color: var(--accent); }
  .parking-notice.dark .parking-title-row { color: white; }
  .parking-title-row h3 { margin: 0; font-family: 'Playfair Display', serif; font-size: 1.2rem; color: inherit; }
  .parking-notice p { margin: 8px 0 0; line-height: 1.7; color: inherit; }
  .contact-strip { display: flex; flex-wrap: wrap; gap: 16px 24px; align-items: center; justify-content: space-between; border: 1px solid var(--line); background: var(--paper); color: var(--text); padding: 18px 20px; border-radius: 22px; }
  .contact-strip.dark { border-color: rgba(255,255,255,.15); background: rgba(255,255,255,.1); color: #f4ece4; }
  .contact-strip span, .contact-copy p { display: inline-flex; align-items: center; gap: 8px; }
  .contact-copy { display: grid; gap: 8px; color: #f4ece4; }
  .tailor-box { background: rgba(255,255,255,.1); border-color: rgba(255,255,255,.1); color: #f4ece4; }
  .tailor-box h3 { margin: 8px 0 0; font-size: 1.7rem; }
  .footer { border-top: 1px solid var(--line); background: var(--bg); color: #8a6b55; text-align: center; padding: 24px 16px; font-size: .92rem; }

  @media (max-width: 900px) {
    .desktop-nav { display: none; }
    .mobile-toggle, .mobile-panel { display: block; }
    .home-grid, .grid-two, .booking-grid { grid-template-columns: 1fr; }
    .contact-strip { flex-direction: column; align-items: flex-start; }
  }
`;
