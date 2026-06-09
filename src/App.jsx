import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BarChart3,
  Building2,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  Factory,
  Globe,
  HardHat,
  HeartHandshake,
  Mail,
  MapPin,
  Pentagon,
  Phone,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Wrench,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

const images = {
  hero: "/images/hero-engineer.jpg",
  teamPlans: "/images/team-plans.jpg",
  siteTeam: "/images/site-team.jpg",
  fieldEngineer: "/images/field-engineer.jpg",
};

const tagLabels = [
  "TRA/QRA",
  "HAZOP/LOPA",
  "Integrity Management",
  "API 653",
  "Maintenance Optimisation",
  "Civil 4CE",
];

const milestones = [
  "Fuel Transfer Component – Natref Refinery",
  "Impala Platinum Smelter Expansion",
  "Fire Fighting design: BP Pretoria, Mozambique depots",
  "Integrity Management BP Zambia, Botswana, Namibia, Malawi, SA",
  "HAZOP & LOPA for all BP SA / Mozambique terminals",
  "Tank Turnaround studies & secondary containment systems",
  "Decommissioning of Masana facilities & SABU procedure",
  "Multi-storey housing, infrastructure & roads projects",
];

const services = [
  {
    Icon: BarChart3,
    accent: "teal",
    title: "Safety & Risk Management",
    body: "Identify, quantify and manage operational, man‑made & natural risks.",
    items: [
      "Risk Assessments (TRA, QRA, audit protocols)",
      "Emergency Response Plans",
      "Root Cause Analysis & Incident Investigation",
      "HAZOP & LOPA for terminals/depots",
    ],
  },
  {
    Icon: Settings,
    accent: "navy",
    title: "Maintenance Management",
    body: "Optimise rolling stock, depots & asset reliability. Reduce costs, increase uptime.",
    items: [
      "Maintenance regime assessment & optimization",
      "Independent feasibility studies",
      "Overhaul task intervals & condition assessment",
      "Maintenance plan certification",
    ],
  },
  {
    Icon: ShieldAlert,
    accent: "emerald",
    title: "Integrity Management",
    body: "Full asset life‑cycle quality, inspection & compliance.",
    items: [
      "Engineering verification & in-service inspections",
      "Third-party inspection & vendor audits",
      "Lifting equipment / height structures certification",
      "Fire fighting design & capability verification",
    ],
  },
];

const techCards = [
  {
    Icon: Pentagon,
    title: "Civil Engineering · CIDB 4CE",
    items: [
      "Bulk water supply, distribution & storage",
      "Mining civils, power stations & industrial structures",
      "Dams, pipelines, rail contracts & ports",
      "Precast concrete & incremental launching",
    ],
  },
  {
    Icon: Building2,
    title: "Building & Construction",
    items: [
      "Education, healthcare & public buildings",
      "Large commercial/residential complexes",
      "Housing: large‑scale mining & industrial sector contracts",
      "Corporate & private housing developments",
    ],
  },
  {
    Icon: Factory,
    title: "Mechanical Engineering",
    items: [
      "Piping & tank installations, pumping systems",
      "Lifts, escalators & material handling",
      "Maintenance & overhaul of equipment",
      "Turnkey mechanical solutions",
    ],
  },
];

const galleryImages = [
  {
    src: images.hero,
    alt: "Black civil engineer in hard hat at a construction site",
    caption: "On-site engineering oversight",
  },
  {
    src: images.teamPlans,
    alt: "Black architect in safety gear reviewing work at a building site",
    caption: "Technical site inspection",
  },
  {
    src: images.siteTeam,
    alt: "Black construction professional in workwear on an industrial site",
    caption: "Safety-first field operations",
  },
  {
    src: images.fieldEngineer,
    alt: "Black construction worker on a ladder at a building project",
    caption: "Infrastructure delivery on the ground",
  },
];

function FadeIn({ children, className, delay = 0, y = 20 }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: reduced ? 0 : 0.55, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const reduced = useReducedMotion();

  return (
    <>
      <header className="site-header">
        <div className="container header-flex">
          <div className="logo-block">
            <a href="#home" className="logo-link" aria-label="Siastep — home">
              <img
                className="header-logo"
                src="/images/logo.png"
                width="280"
                height="72"
                alt="Siastep (PTY) Ltd"
              />
            </a>
            <div className="logo-tag">
              Integrity · Risk · Project Management
            </div>
          </div>
          <ul className="nav-links">
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#core">Capabilities</a>
            </li>
            <li>
              <a href="#leadership">Leadership</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="container hero-grid">
            <FadeIn className="hero-copy">
              <p className="hero-credentials">
                <ShieldCheck size={15} strokeWidth={2} aria-hidden />
                CIDB 4CE · 6ME · 6GB
              </p>
              <h1 className="hero-title">
                Engineering{" "}
                <span className="hero-accent">integrity</span> in high‑risk
                environments.
              </h1>
              <p className="hero-desc">
                Since 2013, Siastep delivers operational excellence across
                Housing, Petrochemical, Power & Mining — combining engineering
                rigor with independent risk oversight.
              </p>
              <div className="hero-meta">
                <span className="meta-chip">
                  <CheckCircle2 size={14} aria-hidden />
                  100% Black-owned
                </span>
                <span className="meta-chip">
                  <HardHat size={14} aria-hidden />
                  Level 1 B-BBEE
                </span>
                <span className="meta-chip">
                  <Globe size={14} aria-hidden />
                  Southern Africa
                </span>
              </div>
              <div className="hero-actions">
                <a href="#core" className="btn-primary">
                  View capabilities
                  <ArrowRight size={16} aria-hidden />
                </a>
                <a href="#contact" className="btn-secondary">
                  Contact us
                </a>
              </div>
            </FadeIn>

            <motion.div
              className="hero-media"
              initial={{ opacity: 0, scale: reduced ? 1 : 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: reduced ? 0 : 0.7, ease }}
            >
              <img
                src={images.hero}
                alt="Black civil engineer in hard hat at a construction site"
                width={640}
                height={480}
              />
              <div className="hero-media-caption">
                Field-proven engineering across Southern Africa
              </div>
            </motion.div>
          </div>
        </section>

        <section className="vision-block">
          <div className="container vision-grid">
            <FadeIn>
              <span className="section-label">Vision 2030</span>
              <h3>
                The respected independent integrity & risk firm in Southern
                Africa.
              </h3>
            </FadeIn>
            <FadeIn delay={0.08}>
              <span className="section-label">Mission</span>
              <p>
                Assist clients to effectively manage risk, improve safety,
                enhance quality and optimize integrity while minimizing adverse
                environmental impact.
              </p>
              <p className="vision-value">
                <HeartHandshake size={17} aria-hidden />
                <span>
                  <strong>Core value:</strong> Upholding human dignity & respect
                  in every engagement.
                </span>
              </p>
            </FadeIn>
            <FadeIn className="vision-media" delay={0.12}>
              <img
                src={images.teamPlans}
                alt="Black architect in safety gear at a building site"
                width={480}
                height={320}
              />
            </FadeIn>
          </div>
        </section>

        <section className="gallery-strip">
          <div className="container">
            <FadeIn>
              <span className="section-label">In the field</span>
              <h2 className="gallery-title">Engineering in practice</h2>
            </FadeIn>
            <div className="gallery-grid">
              {galleryImages.map((img, i) => (
                <FadeIn key={img.src} delay={i * 0.08} y={16}>
                  <figure className="gallery-card">
                    <img src={img.src} alt={img.alt} loading="lazy" />
                    <figcaption>{img.caption}</figcaption>
                  </figure>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        <section id="core" className="container">
          <FadeIn>
            <span className="section-label">Structured expertise</span>
            <h2 className="section-headline">
              Technical authority across risk, maintenance & integrity
            </h2>
          </FadeIn>

          <FadeIn delay={0.06}>
            <div className="capability-tags">
              {tagLabels.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </FadeIn>

          <div className="services-grid">
            {services.map((card, i) => (
              <FadeIn key={card.title} delay={i * 0.08}>
                <motion.article
                  className={`service-card accent-${card.accent}`}
                  whileHover={
                    reduced ? {} : { y: -4, transition: { duration: 0.2 } }
                  }
                >
                  <div className="card-icon">
                    <card.Icon strokeWidth={1.75} aria-hidden />
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                  <ul className="feature-list">
                    {card.items.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </motion.article>
              </FadeIn>
            ))}
          </div>

          <FadeIn>
            <h3 className="subsection-title">
              <Wrench size={20} aria-hidden />
              Infrastructure & heavy civils
            </h3>
          </FadeIn>
          <div className="double-grid">
            {techCards.map((card, i) => (
              <FadeIn key={card.title} delay={i * 0.06}>
                <article className="tech-card">
                  <div className="tech-card-icon">
                    <card.Icon strokeWidth={1.75} aria-hidden />
                  </div>
                  <h3>{card.title}</h3>
                  <ul className="feature-list">
                    {card.items.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </article>
              </FadeIn>
            ))}
            <FadeIn delay={0.18}>
              <article className="tech-card">
                <div className="tech-card-icon">
                  <ClipboardList strokeWidth={1.75} aria-hidden />
                </div>
                <h3>Project Quality Management</h3>
                <p>
                  Owner&apos;s representation (2nd party) or independent 3rd
                  party monitoring. Covering APRAISE to COMMISSIONING, plus
                  ongoing in-service reliability programs.
                </p>
              </article>
            </FadeIn>
          </div>
        </section>

        <section id="leadership" className="container">
          <FadeIn>
            <span className="section-label">Executive leadership</span>
            <h2 className="section-headline">
              30+ years refining petrochemical & major projects
            </h2>
          </FadeIn>

          <FadeIn>
            <div className="leader-wrap">
              <div className="leader-bio">
                <h3 className="leader-name">Jabulani Ndlovu</h3>
                <p className="leader-role">Managing Member</p>
                <p>
                  Former Technical Authority at BP Southern Africa, SHELL SA,
                  Kellogg Brown & Root, and CSIR project leader. Developed
                  engineering standards & trained engineers on Process Safety,
                  Integrity Management, and inherently safer designs across
                  Southern Africa.
                </p>
                <p className="leader-certs">
                  <Award size={15} aria-hidden />
                  <span>API 653 · 579 · 650</span>
                  <span>ASME VIII</span>
                  <span>SANS 10089</span>
                </p>
                <p className="leader-affiliation">
                  Committee member: SANS 10131, LP Gas association
                </p>
              </div>
              <div className="leader-stats">
                <div
                  className="leader-stats-bg"
                  style={{ backgroundImage: `url(${images.fieldEngineer})` }}
                  aria-hidden
                />
                <div className="leader-stats-content">
                  <h3>Key industry milestones</h3>
                  <ul className="achievement-list">
                    {milestones.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  <p className="leader-highlight">
                    Developed procedure to decommission plant in Southern Africa
                    BU — operational excellence.
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.08}>
            <p className="infrastructure-note">
              <strong>Infrastructure delivery:</strong> Bulk housing,
              multi‑storey flats, offices, roads, tank farm projects, pipeline
              integrity management systems & underground installation manuals
              for retail sites.
            </p>
          </FadeIn>
        </section>

        <section className="contact-section" id="contact">
          <div className="container">
            <FadeIn>
              <span className="section-label">Get in touch</span>
              <div className="contact-panel">
                <dl className="contact-details">
                  <div className="contact-item">
                    <dt>
                      <Phone size={15} aria-hidden />
                      Phone
                    </dt>
                    <dd>
                      <a href="tel:+27738184432">+27 73 818 4432</a>
                    </dd>
                  </div>
                  <div className="contact-item">
                    <dt>
                      <Mail size={15} aria-hidden />
                      Email
                    </dt>
                    <dd>
                      <a href="mailto:info@siastep.co.za">info@siastep.co.za</a>
                    </dd>
                  </div>
                  <div className="contact-item">
                    <dt>
                      <MapPin size={15} aria-hidden />
                      Address
                    </dt>
                    <dd>162 Kruger Avenue, Nestpark, Bapsfontein 1510</dd>
                  </div>
                  <div className="contact-item">
                    <dt>
                      <Globe size={15} aria-hidden />
                      Web
                    </dt>
                    <dd>
                      <a href="https://www.siastep.co.za">www.siastep.co.za</a>
                    </dd>
                  </div>
                </dl>
                <a href="mailto:info@siastep.co.za" className="btn-primary">
                  <CalendarCheck size={17} aria-hidden />
                  Request consultation
                </a>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <h3>Siastep (PTY) Ltd</h3>
              <p className="meta-text">
                Integrity, Risk, Environmental & Project Management —
                Southern Africa&apos;s trusted independent firm.
              </p>
              <p className="footer-credentials">
                CIDB: 4CE · 6ME · 6GB · B-BBEE Level 1 · 100% black-owned
              </p>
            </div>
            <div className="footer-experience">
              <p>SHELL, BP, Kellogg Brown & Root experience</p>
              <p>API 653, ASME VIII, SANS certified</p>
            </div>
          </div>
          <p className="copyright">
            © 2026 Siastep (PTY) Ltd — Engineered integrity, advanced risk
            management. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
