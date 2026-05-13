import { useState, useEffect, useRef } from 'react'
import './App.css'

const poems = [
  {
    title: 'Kërmijve',
    body: `Nuk e kisha
ditur
sa kërmij
Paska pasur
kjo tokë...

Që mundohen si e si
të bëjnë
më shumë
shokë

Tek ecin vetëm përfitimet
shikojnë
palla s'ju ha
për jargët
që lëshojnë....`,
    date: '21.5.2024',
  },
  {
    title: 'Gati për udhëtim',
    body: `Sonte kam mysafire
një mike
po bëjmë gati një
karrige

I kemi vënë katër
rrotë
do shëtisim nëpër
botë...

do t' shkojmë n'
Shkup e Shkodër
të gjejmë për shoqe
edhe një motër

s' do të rrimë
n' Zvicër
as Gjermani
por do kthehemi
në shtëpi

sepse
s'ka askund më mirë
se të jetosh
n'Kosovën e lirë...`,
    date: '05.01.2024',
  },
  {
    title: 'Përkujtim',
    subtitle: 'Në pesëvjetorin e vdekjes të babait, Neshat Luma (7.VII.2014)',
    body: `Mbi varrin tënd ka mbirë bari
edhe gjethet e lisave përrreth kanë gjelbëruar
neve mbi tokë na dogj malli
që kur shkove në jetën e amshuar.....

nën dhe eshtrat tua pushojnë
shoqëri u bëjnë dy gurë
ditët, muajt, vitet kalojnë
po dhimbjen s'e shuajnë kurrë.....`,
    date: '7.7.2019',
  },
  {
    title: 'Miqve',
    body: `Në mes tuaj kam qëndruar
Bashkë kemi ngrënë dhe pirë
Çuditërisht më keni harruar,
As, s'më pyetni: A jam mirë?!

Ndoshta s'ju punon celulari,
Ndoshta kartela ju ka skaduar
Shokët e mi
humbën për së gjalli
Të gjithë gadi më kanë harruar…

Mirë e pati babai im i ndjerë:
"Miku dallohet në kohë të vështirë
dhe jo kurrsesi atëherë,
kur ke me ngrënë dhe me pirë"?!`,
    date: '17.05.2023',
  },
]

function PoemsViewer() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState('next') // 'next' | 'prev'
  const [animating, setAnimating] = useState(false)
  const [visible, setVisible] = useState(true)
  const timeoutRef = useRef(null)

  const navigate = (dir) => {
    if (animating) return
    setAnimating(true)
    setDirection(dir)
    setVisible(false)
    timeoutRef.current = setTimeout(() => {
      setIndex((i) => {
        if (dir === 'next') return (i + 1) % poems.length
        return (i - 1 + poems.length) % poems.length
      })
      setVisible(true)
      setAnimating(false)
    }, 380)
  }

  useEffect(() => () => clearTimeout(timeoutRef.current), [])

  const poem = poems[index]

  return (
    <div className="poem-viewer">
      <button
        className="poem-nav poem-nav-prev"
        onClick={() => navigate('prev')}
        aria-label="Poezia e mëparshme"
      >
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      <div
        className={`poem-stage ${
          !visible
            ? direction === 'next' ? 'exit-left' : 'exit-right'
            : direction === 'next' ? 'enter-right' : 'enter-left'
        }`}
      >
        <p className="poem-viewer-ornament">&ldquo;</p>
        <h3 className="poem-viewer-title">{poem.title}</h3>
        {poem.subtitle && (
          <p className="poem-viewer-subtitle">{poem.subtitle}</p>
        )}
        <p className="poem-viewer-body">{poem.body}</p>
        <p className="poem-viewer-meta">— I. L. &nbsp;·&nbsp; {poem.date}</p>
      </div>

      <button
        className="poem-nav poem-nav-next"
        onClick={() => navigate('next')}
        aria-label="Poezia tjetër"
      >
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      <div className="poem-dots">
        {poems.map((_, i) => (
          <button
            key={i}
            className={`poem-dot${i === index ? ' active' : ''}`}
            onClick={() => {
              if (i === index || animating) return
              navigate(i > index ? 'next' : 'prev')
              setTimeout(() => setIndex(i), 0)
            }}
            aria-label={`Poezia ${i + 1}`}
          />
        ))}
      </div>

      <p className="poem-counter">{index + 1} / {poems.length}</p>
    </div>
  )
}

function App() {
  return (
    <>
      {/* ── Hero ── */}
      <header className="hero">
        <p className="hero-ornament">✦ &nbsp; ✦ &nbsp; ✦</p>
        <h1 className="hero-name">Irfan Luma</h1>
        <p className="hero-years">1961 &nbsp;—&nbsp; 2024</p>
        <p className="hero-tagline">Mësues. Poet. Baba.</p>
        <hr className="hero-divider" />
        <div className="scroll-hint">
          <svg viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
          vazhdo
        </div>
      </header>

      {/* ── Biografia ── */}
      <main>
        <section className="section">
          <span className="section-label">Historia e tij</span>
          <h2 className="section-title">Një jetë e dhënë për të tjerët</h2>
          <hr className="section-rule" />

          <p className="bio-text">
            Irfan Luma lindi në vitin <strong>1961</strong> në Kosovë — në një kohë kur çdo fjalë e thënë me guxim kishte peshën e saj. Që i vogël, ai e kishte të qartë se fjalët — qofshin të folura apo të shkruara — janë ndër gjërat më të fuqishme në jetë.
          </p>
          <p className="bio-text">
            Ai zgjodhi rrugën e mësuesisë dhe e ndoqi atë me gjithë zemrën e tij. Për dekada të tëra, qëndroi para klasave, duke u mësuar të rinjve jo vetëm lëndën e teksteve shkollore, por edhe mënyrën e të menduarit, dashurinë ndaj gjuhës, dhe rëndësinë e ndershmërisë.
          </p>
          <p className="bio-text">
            Jashtë shkollës, jeta e tij ishte e mbushur me poezi. Shkruante me qetësi dhe thellësi — rreth miqësisë dhe tradhtisë, rreth kohës dhe kujtesës, rreth Kosovës dhe shtëpisë. Vargjet e tij janë një dëshmi e pastër e shpirtit të tij.
          </p>
          <p className="bio-text">
            Irfan Luma ndërroi jetë më <strong>24 shtator 2024</strong>, duke lënë pas një trashëgimi të vogël në faqe, por të madhe në zemra.
          </p>
        </section>

        {/* ── Timeline ── */}
        <section style={{ background: '#f5f0e8', padding: '0' }}>
          <div className="section">
            <span className="section-label">Kronologjia</span>
            <h2 className="section-title">Momentet kryesore</h2>
            <hr className="section-rule" />

            <div className="timeline">
              <div className="timeline-item">
                <p className="timeline-year">1961</p>
                <p className="timeline-text">Lind Irfan Luma — një jetë e re fillon në Kosovë.</p>
              </div>
              <div className="timeline-item">
                <p className="timeline-year">Vitet '80</p>
                <p className="timeline-text">Fillon karrierën si mësues, duke ia kushtuar jetën edukimit të brezave të rinj.</p>
              </div>
              <div className="timeline-item">
                <p className="timeline-year">Vitet '90 – 2000</p>
                <p className="timeline-text">Vazhdon punën e tij edukative gjatë viteve të vështira, duke qëndruar pranë komunitetit të tij.</p>
              </div>
              <div className="timeline-item">
                <p className="timeline-year">2019 – 2024</p>
                <p className="timeline-text">Shkruan disa nga poezitë e tij më të thella — mbi miqësinë, humbjen, kohën dhe atdheun.</p>
              </div>
              <div className="timeline-item">
                <p className="timeline-year">24 Shtator 2024</p>
                <p className="timeline-text">Ndërron jetë, duke lënë pas vargje, kujtesa dhe dashurinë e atyre që e njohën.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Quote ── */}
        <section className="quote-section">
          <blockquote className="blockquote">
            <p className="blockquote-text">
              "Miku dallohet në kohë të vështirë dhe jo kurrsesi atëherë, kur ke me ngrënë dhe me pirë."
            </p>
            <p className="blockquote-attr">— Irfan Luma</p>
          </blockquote>
        </section>

        {/* ── Poezitë ── */}
        <section className="poems-bg">
          <div className="poems-wrap">
            <span className="section-label">Krijimtaria</span>
            <h2 className="section-title">Poezitë e tij</h2>
            <hr className="section-rule" />
            <PoemsViewer />
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="footer">
        <p className="footer-name">Irfan Luma</p>
        <p className="footer-dates">1961 &nbsp;·&nbsp; 2024</p>
        <p className="footer-heart">Me dashuri të përjetshme</p>
      </footer>
    </>
  )
}

export default App
