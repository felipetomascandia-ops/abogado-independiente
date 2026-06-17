import { useMemo, useState } from 'react'
import './App.css'

const contactInfo = {
  phoneDisplay: '+56 9 1234 5678',
  phoneHref: 'tel:+56912345678',
  whatsappNumber: '56912345678',
  location: 'Santiago, Chile',
  instagramHref: 'https://instagram.com/',
  facebookHref: 'https://facebook.com/',
  credentials: [
    'Universidad / Postgrado: [Completar]',
    'Colegio profesional / Registro: [Completar]',
    'Anios de experiencia: [Completar]',
  ],
}

const visuals = {
  logo: '/img/logo.png',
  portrait: '/img/imagen-abogado.png',
  meeting: '/img/abogado-cliente.png',
  office: '/img/oficina.png',
}

const serviceGroups = [
  {
    title: 'Derecho Penal',
    description:
      'Acompanamiento juridico oportuno para investigaciones, audiencias y defensa tecnica en cada etapa del proceso penal.',
    services: [
      {
        title: 'Defensa penal',
        description: 'Analisis del caso, estrategia de defensa y representacion ante tribunales.',
        icon: 'shield',
      },
      {
        title: 'Detenciones y control de detencion',
        description: 'Respuesta rapida frente a detenciones, formalizaciones y medidas cautelares.',
        icon: 'gavel',
      },
      {
        title: 'Querellas y defensa en juicio',
        description: 'Patrocinio en acciones penales, preparacion probatoria y litigacion oral.',
        icon: 'briefcase',
      },
    ],
  },
  {
    title: 'Derecho de Familia',
    description:
      'Orientacion clara y representacion responsable en conflictos familiares que requieren una solucion juridica seria.',
    services: [
      {
        title: 'Divorcios',
        description: 'Tramitacion de divorcio de comun acuerdo, unilateral o por cese de convivencia.',
        icon: 'document',
      },
      {
        title: 'Pension de alimentos',
        description: 'Demandas, rebajas, aumentos y cumplimiento de obligaciones alimentarias.',
        icon: 'scale',
      },
      {
        title: 'Cuidado personal de hijos',
        description: 'Asesoria y representacion en cuidado personal, relacion directa y regular.',
        icon: 'family',
      },
      {
        title: 'Violencia intrafamiliar',
        description: 'Medidas de proteccion, denuncias y defensa judicial con trato confidencial.',
        icon: 'alert',
      },
    ],
  },
]

const trustPillars = [
  'Atencion personalizada y confidencial',
  'Experiencia en litigacion y asesoria juridica',
  'Representacion seria y responsable',
]

const workSteps = [
  {
    step: '01',
    title: 'Consulta inicial',
    description: 'Escucho los antecedentes del caso, resuelvo dudas iniciales y defino el enfoque de trabajo.',
  },
  {
    step: '02',
    title: 'Evaluacion del caso',
    description: 'Reviso documentos, contexto procesal y alternativas legales para determinar los siguientes pasos.',
  },
  {
    step: '03',
    title: 'Estrategia legal',
    description: 'Propongo una estrategia clara, con comunicacion directa y seguimiento responsable.',
  },
]

function Icon({ name }) {
  const paths = {
    shield: (
      <path d="M12 3 5 6v5c0 4.8 2.8 9.2 7 10 4.2-.8 7-5.2 7-10V6l-7-3Z" />
    ),
    gavel: (
      <path d="m14.2 5.2 4.6 4.6-2 2-1.3-1.3-3.9 3.9 1.3 1.3-2 2-4.6-4.6 2-2 1.3 1.3 3.9-3.9-1.3-1.3 2-2ZM4 20h12" />
    ),
    briefcase: (
      <path d="M9 6V4h6v2m-11 3h16v9H4V9Zm0 0h16V7H4v2Z" />
    ),
    document: (
      <path d="M8 3h6l4 4v14H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm5 1v4h4" />
    ),
    scale: (
      <path d="M12 4v16m-5-9 5-2 5 2M5 11l-2 4h4l-2-4Zm14 0-2 4h4l-2-4ZM8 20h8" />
    ),
    family: (
      <path d="M8 11a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm8 1a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM4 20v-1c0-2.8 2.2-5 5-5h.5c2.8 0 5 2.2 5 5v1M14 20v-1.2c0-1.7 1.3-3 3-3h.3c1.5 0 2.7 1.1 2.7 2.6V20" />
    ),
    alert: (
      <path d="M12 4 3.5 19h17L12 4Zm0 5v4m0 3h.01" />
    ),
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="service-icon">
      {paths[name]}
    </svg>
  )
}

function SocialIcon({ name }) {
  const paths = {
    instagram: (
      <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
      </>
    ),
    facebook: (
      <path d="M13.2 20v-6.3h2.2l.4-2.7h-2.6V9.2c0-.8.3-1.5 1.6-1.5H16V5.4c-.2 0-.9-.1-1.8-.1-2.3 0-3.8 1.4-3.8 3.9V11H8v2.7h2.4V20h2.8Z" />
    ),
    whatsapp: (
      <path d="M20 11.7c0 4.4-3.6 8-8.1 8-1.4 0-2.7-.4-3.9-1l-4 1 1.1-3.8a8 8 0 1 1 14.9-4.2Zm-5.1 2.1c-.2-.1-1.3-.7-1.5-.8-.2-.1-.4-.1-.5.1-.2.2-.6.8-.8.9-.1.1-.3.2-.5 0a6.6 6.6 0 0 1-2-1.2 7 7 0 0 1-1.3-1.6c-.1-.2 0-.3.1-.4l.3-.4.2-.3c.1-.1.1-.3 0-.4l-.7-1.8c-.1-.3-.3-.3-.5-.3h-.4c-.1 0-.4 0-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.4c.1.1 1.6 2.4 3.8 3.4.5.2 1 .4 1.4.5.6.2 1.1.2 1.5.1.5-.1 1.3-.5 1.5-1 .2-.5.2-1 .1-1Z" />
    ),
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="social-icon">
      {paths[name]}
    </svg>
  )
}

function App() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
  })

  const whatsappHref = useMemo(() => {
    const baseMessage = [
      'Hola, necesito asesoria legal.',
      formData.name ? `Nombre: ${formData.name}` : null,
      formData.phone ? `Telefono: ${formData.phone}` : null,
      formData.message ? `Consulta: ${formData.message}` : null,
    ]
      .filter(Boolean)
      .join('\n')

    return `https://wa.me/${contactInfo.whatsappNumber}?text=${encodeURIComponent(baseMessage)}`
  }, [formData.message, formData.name, formData.phone])

  const handleChange = ({ target }) => {
    const { name, value } = target

    setFormData((current) => ({
      ...current,
      [name]: value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    window.open(whatsappHref, '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      <div className="page-shell">
      <a className="floating-whatsapp" href={whatsappHref} target="_blank" rel="noreferrer">
        WhatsApp
      </a>

      <header className="topbar">
        <div className="brand-block">
          <a className="brand-logo-link" href="#inicio" aria-label="Inicio">
            <img className="brand-logo" src={visuals.logo} alt="Avila Alfaro Abogado" />
          </a>
          <div className="brand-text">
            <a className="brand" href="#inicio">
              Avila Alfaro Abogado
            </a>
            <p className="eyebrow">Abogado penalista Santiago y abogado de familia</p>
          </div>
        </div>
        <div className="topbar-actions">
          <div className="contact-info">
            <a className="phone-item" href={contactInfo.phoneHref}>
              <span className="phone-label">Llámanos</span>
              <span className="phone-number">{contactInfo.phoneDisplay}</span>
            </a>
          </div>
          <div className="social-links social-links-header">
            <a
              className="social-link"
              href={contactInfo.instagramHref}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <SocialIcon name="instagram" />
            </a>
            <a
              className="social-link"
              href={contactInfo.facebookHref}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <SocialIcon name="facebook" />
            </a>
          </div>
          <a className="button button-primary" href={whatsappHref} target="_blank" rel="noreferrer">
            Contactar por WhatsApp
          </a>
        </div>
      </header>

      <main>
        <section className="hero-section" id="inicio">
          <div className="hero-copy">
            <span className="section-label">Defensa legal en Santiago, Chile</span>
            <h1>Abogado Penalista y de Familia</h1>
            <p className="hero-subtitle">
              Defensa legal profesional y asesoria juridica personalizada
            </p>
            <p className="hero-text">
              Atencion directa para personas que necesitan una respuesta juridica seria, clara y
              confidencial en materias de derecho penal y derecho de familia.
            </p>
            <div className="hero-actions">
              <a
                className="button button-primary"
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
              >
                Contactar por WhatsApp
              </a>
              <a className="button button-secondary" href="#contacto">
                Agendar consulta
              </a>
            </div>
            <ul className="hero-highlights">
              <li>Respuesta profesional y trato confidencial</li>
              <li>Orientacion juridica clara desde el primer contacto</li>
              <li>Enfoque en causas penales y de familia</li>
            </ul>

            <div className="hero-media-grid">
              <article className="hero-media-card hero-media-main">
                <img
                  src={visuals.meeting}
                  alt="Reunion profesional entre abogado y cliente"
                />
                <div className="hero-media-overlay">
                  <strong>Atencion cercana y profesional</strong>
                  <span>Consultas presenciales y remotas con trato reservado.</span>
                </div>
              </article>
              <article className="hero-media-card hero-media-portrait">
                <img src={visuals.portrait} alt="Fotografia profesional del abogado" />
                <div className="hero-portrait-badge">
                  <span>Atencion directa</span>
                  <strong>Representacion penal y de familia</strong>
                </div>
              </article>
            </div>
          </div>

          <aside className="hero-card">
            <div className="hero-card-portrait-frame">
              <img
                className="hero-card-portrait"
                src={visuals.portrait}
                alt="Retrato profesional del abogado"
              />
            </div>
            <p className="card-label">Contacto directo</p>
            <h2>Atencion personalizada para casos urgentes y consultas programadas</h2>
            <div className="contact-list">
              <div>
                <span>Telefono</span>
                <a href={contactInfo.phoneHref}>{contactInfo.phoneDisplay}</a>
              </div>
              <div>
                <span>Ubicacion</span>
                <strong>{contactInfo.location}</strong>
              </div>
              <div>
                <span>Modalidad</span>
                <strong>Presencial y remota</strong>
              </div>
            </div>
            <a className="button button-primary button-block" href="#contacto">
              Solicitar evaluacion inicial
            </a>
            <div className="contact-social-block">
              <p>Siga tambien en redes sociales</p>
              <div className="social-links">
                <a
                  className="social-chip"
                  href={contactInfo.instagramHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  <SocialIcon name="instagram" />
                  Instagram
                </a>
                <a
                  className="social-chip"
                  href={contactInfo.facebookHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  <SocialIcon name="facebook" />
                  Facebook
                </a>
              </div>
            </div>
          </aside>
        </section>
        

        <section className="section reviews-section" id="reseñas">
          <div className="section-heading reviews-heading">
            <div className="reviews-title">
              <span className="section-label">Reseñas</span>
              <h2>Lo que dicen nuestros clientes</h2>
            </div>
            <a 
              className="google-reviews-btn" 
              href="https://www.google.com/maps/place/Abogado+Penalista+y+de+Familia+-+Juan+Pablo+Ávila+Alfaro./@-33.4729666,-70.6568534,17z/data=!3m1!4b1!4m6!3m5!1s0x9662c50c0566d087:0xebeb53ebb4ef8785!8m2!3d-33.4729666!4d-70.6568534!16s%2Fg%2F11mz1_nyh9?authuser=1&entry=ttu&g_ep=EgoyMDI2MDYxMy4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noreferrer"
            >
              Ver todas en Google Maps
            </a>
          </div>
          
          <div className="reviews-grid">
            <article className="review-card">
              <div className="review-stars">⭐⭐⭐⭐⭐</div>
              <p className="review-text">
                "Excelente profesional, muy dedicado y transparente en todo el proceso. Me ayudó en mi caso penal con muy buenos resultados."
              </p>
              <div className="review-author">
                <div className="author-avatar">MC</div>
                <div>
                  <strong>María C.</strong>
                  <span className="review-date">Derecho Penal</span>
                </div>
              </div>
            </article>
            
            <article className="review-card">
              <div className="review-stars">⭐⭐⭐⭐⭐</div>
              <p className="review-text">
                "Gran abogado de familia. Se preocupó por mi situación y me orientó claramente en todo momento. Muy recomendado."
              </p>
              <div className="review-author">
                <div className="author-avatar">JR</div>
                <div>
                  <strong>Juan R.</strong>
                  <span className="review-date">Derecho de Familia</span>
                </div>
              </div>
            </article>
            
            <article className="review-card">
              <div className="review-stars">⭐⭐⭐⭐⭐</div>
              <p className="review-text">
                "Atención personalizada y respuesta rápida. Siempre estuvo disponible para resolver mis dudas. 100% recomendable."
              </p>
              <div className="review-author">
                <div className="author-avatar">AP</div>
                <div>
                  <strong>Ana P.</strong>
                  <span className="review-date">Consulta General</span>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="section" id="servicios">
          <div className="section-heading">
            <span className="section-label">Servicios</span>
            <h2>Asesoria y representacion en Derecho Penal y Derecho de Familia</h2>
            <p>
              Servicios juridicos orientados a personas que buscan apoyo confiable para resolver su
              situacion con seriedad y seguimiento profesional.
            </p>
          </div>

          <div className="service-groups">
            {serviceGroups.map((group) => (
              <article className="service-group" key={group.title}>
                <div className="service-group-heading">
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                </div>

                <div className="service-grid">
                  {group.services.map((service) => (
                    <article className="service-card" key={service.title}>
                      <div className="service-icon-wrapper">
                        <Icon name={service.icon} />
                      </div>
                      <h4>{service.title}</h4>
                      <p>{service.description}</p>
                    </article>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-trust" id="confianza">
          <div className="section-heading narrow">
            <span className="section-label">Confianza</span>
            <h2>Atencion juridica reservada, responsable y enfocada en cada caso</h2>
          </div>

          <div className="trust-grid">
            <div className="trust-pillars">
              {trustPillars.map((pillar) => (
                <article className="trust-card" key={pillar}>
                  <h3>{pillar}</h3>
                  <p>
                    Trabajo con comunicacion directa, analisis cuidadoso de antecedentes y
                    acompanamiento profesional en cada etapa.
                  </p>
                </article>
              ))}
            </div>

            <aside className="credentials-card">
              <span className="section-label">Credenciales</span>
              <h3>Informacion profesional editable</h3>
              <ul>
                {contactInfo.credentials.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </aside>
          </div>

          <div className="visual-trust-grid">
            <article className="visual-trust-card">
              <img
                src={visuals.office}
                alt="Oficina profesional para reuniones y atencion juridica"
              />
              <div className="visual-trust-copy">
                <h3>Un entorno serio para atender cada consulta</h3>
                <p>
                  Imagen profesional, reuniones ordenadas y acompanamiento juridico con enfoque en
                  confianza y claridad.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="section" id="proceso">
          <div className="section-heading">
            <span className="section-label">Como trabajo</span>
            <h2>Un proceso claro para evaluar y abordar su caso</h2>
          </div>

          <div className="steps-grid">
            {workSteps.map((step) => (
              <article className="step-card" key={step.step}>
                <span className="step-number">{step.step}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="agendar">
          <div className="section-heading">
            <span className="section-label">Agendar</span>
            <h2>Reserve su cita para una consulta personalizada</h2>
            <p>
              Elija una fecha y hora conveniente para su consulta presencial o virtual.
            </p>
          </div>

          <div className="agenda-section">
            <article className="agenda-card">
              <h3>Calendario de consultas</h3>
              <p className="agenda-note">
                Proximamente podras reservar tu cita directamente desde aqui. Por ahora, contactanos
                para agendar.
              </p>
              
              <div className="agenda-options">
                <div className="agenda-option">
                  <div className="agenda-icon">📅</div>
                  <div>
                    <h4>Consulta presencial</h4>
                    <p>En oficina, Santiago</p>
                  </div>
                </div>
                <div className="agenda-option">
                  <div className="agenda-icon">💻</div>
                  <div>
                    <h4>Consulta virtual</h4>
                    <p>Via Zoom o Google Meet</p>
                  </div>
                </div>
              </div>

              <a className="button button-primary button-block" href={whatsappHref} target="_blank" rel="noreferrer">
                Agendar por WhatsApp
              </a>
            </article>
          </div>
        </section>

        <section className="section contact-section" id="contacto">
          <div className="section-heading">
            <span className="section-label">Contacto</span>
            <h2>Solicite una consulta y reciba orientacion inicial</h2>
            <p>
              Si busca un abogado penalista en Santiago o un abogado de familia para su caso, puede
              contactarme por WhatsApp, telefono o mediante el formulario.
            </p>
          </div>

          <div className="contact-grid">
            <article className="contact-card">
              <h3>Canales de contacto</h3>
              <div className="contact-method">
                <span>WhatsApp</span>
                <a href={whatsappHref} target="_blank" rel="noreferrer">
                  Iniciar conversacion
                </a>
              </div>
              <div className="contact-method">
                <span>Telefono</span>
                <a href={contactInfo.phoneHref}>{contactInfo.phoneDisplay}</a>
              </div>
              <div className="contact-method">
                <span>Ubicacion</span>
                <a href="https://maps.app.goo.gl/uZQFUDnDGsBtuNNh6" target="_blank" rel="noreferrer">
                  <strong>📍 Ver en Google Maps</strong>
                </a>
              </div>
              <div className="contact-method">
                <span>Redes sociales</span>
                <div className="social-links">
                  <a
                    className="social-chip social-chip-soft"
                    href={contactInfo.instagramHref}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <SocialIcon name="instagram" />
                    Instagram
                  </a>
                  <a
                    className="social-chip social-chip-soft"
                    href={contactInfo.facebookHref}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <SocialIcon name="facebook" />
                    Facebook
                  </a>
                </div>
              </div>
              <p className="contact-note">
                Para mejorar la evaluacion inicial, indique brevemente el tipo de consulta y la
                urgencia del caso.
              </p>
            </article>

            <div className="contact-right">
              <form className="contact-form" onSubmit={handleSubmit}>
                <label>
                  Nombre
                  <input
                    type="text"
                    name="name"
                    placeholder="Ingrese su nombre"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  Telefono
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+56 9..."
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  Mensaje
                  <textarea
                    name="message"
                    rows="5"
                    placeholder="Describa brevemente su consulta"
                    value={formData.message}
                    onChange={handleChange}
                  />
                </label>

                <button className="button button-primary button-block" type="submit">
                  Enviar por WhatsApp
                </button>
              </form>

              <div className="maps-card">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3330.603567337585!2d-70.65940472362155!3d-33.47296657676013!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9662c50c0566d087%3A0xebeb53ebb4ef8785!2sAbogado%20Penalista%20y%20de%20Familia%20-%20Juan%20Pablo%20%C3%81vila%20Alfaro.!5e0!3m2!1ses!2scl!4v1750178900000!5m2!1ses!2scl"
                  width="100%"
                  height="300"
                  style={{border:0, borderRadius:'20px'}}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación oficina"
                ></iframe>
              </div>
            </div>
          </div>
        </section>
      </main>
      </div>

      <footer className="site-footer">
        <div className="footer-container">
          <div className="footer-main">
            <div className="footer-brand">
              <p className="eyebrow">Contacto profesional</p>
              <strong className="footer-name">Avila Alfaro Abogado</strong>
              <p className="footer-specialty">Abogado Penalista y de Familia</p>
              <p className="footer-location">{contactInfo.location}</p>
            </div>

            <div className="footer-contact">
              <div className="footer-contact-item">
                <span className="footer-contact-label">Telefono</span>
                <a href={contactInfo.phoneHref} className="footer-contact-link">
                  {contactInfo.phoneDisplay}
                </a>
              </div>
              <div className="footer-contact-item">
                <span className="footer-contact-label">Ubicacion</span>
                <a
                  href="https://maps.app.goo.gl/uZQFUDnDGsBtuNNh6"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-contact-link"
                >
                  Ver ubicacion en Google Maps
                </a>
              </div>
            </div>
          </div>

          <div className="footer-actions">
            <div className="footer-cta-group">
              <a className="button button-secondary" href={contactInfo.phoneHref}>
                Llamar ahora
              </a>
              <a
                className="button button-primary"
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
              >
                <SocialIcon name="whatsapp" />
                WhatsApp
              </a>
            </div>

            <div className="social-links footer-social-links">
              <a
                className="social-link"
                href={contactInfo.instagramHref}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <SocialIcon name="instagram" />
              </a>
              <a
                className="social-link"
                href={contactInfo.facebookHref}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
              >
                <SocialIcon name="facebook" />
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© 2025 Avila Alfaro Abogado. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
