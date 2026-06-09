import { motion, useReducedMotion } from "framer-motion";
import {
  Award,
  BadgeCheck,
  BarChart3,
  Building2,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  Factory,
  Globe,
  HardHat,
  HeartHandshake,
  LineChart,
  Mail,
  MapPin,
  Pentagon,
  Phone,
  Quote,
  Route,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Trophy,
  UserRound,
} from "lucide-react";

const easeOut = [0.22, 1, 0.36, 1];

const tagLabels = [
  "TRA/QRA",
  "HAZOP/LOPA",
  "Integrity Mgt",
  "API 653",
  "Maintenance Opt.",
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

export default function App() {
  const reduced = useReducedMotion();
  const dur = (n = 0.5) => (reduced ? 0 : n);
  const stagger = reduced ? 0 : 0.09;
  const delay = reduced ? 0 : 0.06;

  const fadeUp = {
    hidden: { opacity: 0, y: reduced ? 0 : 22 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: dur(0.55), delay: delay * i, ease: easeOut },
    }),
  };

  const fadeIn = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: dur(0.45), ease: easeOut },
    },
  };

  const slideRight = {
    hidden: { opacity: 0, x: reduced ? 0 : 36 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: dur(0.65),
        ease: easeOut,
        delay: reduced ? 0 : 0.12,
      },
    },
  };

  const popIn = {
    hidden: { opacity: 0, scale: reduced ? 1 : 0.94 },
    visible: (i = 0) => ({
      opacity: 1,
      scale: 1,
      transition: { duration: dur(0.4), delay: stagger * i, ease: easeOut },
    }),
  };

  const headerVariants = {
    hidden: { opacity: 0, y: reduced ? 0 : -16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: dur(0.5), ease: easeOut },
    },
  };

  const navContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger * 0.6,
        delayChildren: reduced ? 0 : 0.15,
      },
    },
  };

  const navItem = {
    hidden: { opacity: 0, y: reduced ? 0 : 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: dur(0.35), ease: easeOut },
    },
  };

  const heroStagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: reduced ? 0 : 0.08,
      },
    },
  };

  const cardHover = reduced
    ? {}
    : {
        y: -6,
        boxShadow: "0 20px 35px -12px rgba(0, 0, 0, 0.08)",
        transition: { duration: 0.22 },
      };

  const viewportOnce = { once: true, margin: "-40px 0px -80px 0px" };

  const contactRows = [
    { key: "phones", Icon: Phone },
    { key: "email", Icon: Mail, content: "info@siastep.co.za" },
    {
      key: "addr",
      Icon: MapPin,
      content: "162 Kruger Avenue Nestpark Bapsfontein 1510",
    },
    { key: "web", Icon: Globe, content: "www.siastep.co.za" },
  ];

  return (
    <>
      <motion.header
        className="site-header"
        variants={headerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="container header-flex">
          <motion.div
            className="logo-block"
            initial={{ opacity: 0, x: reduced ? 0 : -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: dur(0.45), ease: easeOut }}
          >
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
              Integrity · Risk · Project management
            </div>
          </motion.div>
          <motion.ul
            className="nav-links"
            variants={navContainer}
            initial="hidden"
            animate="visible"
          >
            {[
              ["#home", "Home"],
              ["#core", "Capabilities"],
              ["#leadership", "Leadership"],
              ["#contact", "Contact"],
            ].map(([href, label]) => (
              <motion.li key={href} variants={navItem}>
                <motion.a
                  href={href}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {label}
                </motion.a>
              </motion.li>
            ))}
            <motion.li variants={navItem}>
              <span className="level-badge">
                <LineChart size={15} strokeWidth={2} aria-hidden />
                B-BBEE Level 1 · 100% Black-owned
              </span>
            </motion.li>
          </motion.ul>
        </div>
      </motion.header>

      <main>
        <div className="container" id="home">
          <motion.div
            className="hero-grid"
            initial={{ opacity: 0, y: reduced ? 0 : 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: dur(0.65), ease: easeOut }}
          >
            <motion.div
              variants={heroStagger}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <motion.div className="hero-eyebrow" variants={fadeUp} custom={0}>
                <ShieldCheck size={16} strokeWidth={2} aria-hidden />
                CIDB 4CE · 6ME · 6GB
              </motion.div>
              <motion.h1 className="hero-title" variants={fadeUp} custom={1}>
                Engineering <span>integrity</span> in high‑risk environments.
              </motion.h1>
              <motion.div className="hero-desc" variants={fadeUp} custom={2}>
                Since 2013, Siastep delivers operational excellence across
                Housing, Petrochemical, Power & Mining — combining engineering
                rigor with independent risk oversight.
              </motion.div>
              <motion.div className="stat-row" variants={fadeUp} custom={3}>
                <span className="stat-pill">
                  <CheckCircle2 size={16} strokeWidth={2} aria-hidden />
                  100% Black-owned
                </span>
                <span className="stat-pill">
                  <HardHat size={16} strokeWidth={2} aria-hidden />
                  Level 1 BBBEE
                </span>
                <span className="stat-pill">
                  <Globe size={16} strokeWidth={2} aria-hidden />
                  Southern Africa
                </span>
              </motion.div>
              <motion.div variants={fadeUp} custom={4}>
                <motion.a
                  href="#core"
                  className="btn-raw"
                  style={{ marginTop: "1.8rem" }}
                  whileHover={reduced ? {} : { scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Settings size={18} strokeWidth={2} aria-hidden />
                  Explore services →
                </motion.a>
              </motion.div>
            </motion.div>

            <motion.div
              className="hero-right"
              variants={slideRight}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <motion.h3
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: dur(0.5), delay: reduced ? 0 : 0.1 }}
              >
                “Optimise risk, enhance safety, minimise environmental impact”
              </motion.h3>
              <div className="tag-cloud">
                {tagLabels.map((t, i) => (
                  <motion.span
                    key={t}
                    initial={{ opacity: 0, scale: reduced ? 1 : 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: dur(0.35),
                      delay: stagger * 0.4 * i,
                    }}
                    whileHover={
                      reduced
                        ? {}
                        : {
                            scale: 1.05,
                            backgroundColor: "rgba(255,255,255,0.18)",
                          }
                    }
                  >
                    {t}
                  </motion.span>
                ))}
              </div>
              <hr
                style={{
                  background: "rgba(255,255,255,0.2)",
                  margin: "1.2rem 0",
                }}
              />
              <motion.p
                style={{
                  fontSize: "0.85rem",
                  display: "flex",
                  gap: "0.5rem",
                  alignItems: "flex-start",
                }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: dur(0.5), delay: reduced ? 0 : 0.25 }}
              >
                <Quote
                  size={16}
                  strokeWidth={2}
                  style={{ flexShrink: 0, opacity: 0.9 }}
                  aria-hidden
                />
                <span>
                  We use engineering‑based, field‑proven methods to deliver
                  holistic risk systems — from design to decommissioning.
                </span>
              </motion.p>
            </motion.div>
          </motion.div>
        </div>

        <div className="container">
          <motion.div
            style={{
              background: "white",
              borderRadius: "2rem",
              padding: "2rem",
              margin: "1rem 0",
              borderLeft: "8px solid var(--logo-teal)",
              boxShadow: "var(--shadow-hard)",
            }}
            initial={{ opacity: 0, y: reduced ? 0 : 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: dur(0.6), ease: easeOut }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "2rem",
                justifyContent: "space-between",
              }}
            >
              <motion.div
                style={{ flex: 1.2 }}
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
              >
                <span className="section-label">Vision 2030</span>
                <h3
                  style={{
                    fontSize: "1.9rem",
                    fontWeight: 700,
                    margin: "0.3rem 0",
                  }}
                >
                  The respected independent integrity & risk firm in Southern
                  Africa.
                </h3>
              </motion.div>
              <motion.div
                style={{ flex: 2 }}
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
              >
                <span className="section-label">Mission DNA</span>
                <p style={{ fontSize: "1.05rem" }}>
                  Assist clients to effectively manage RISK, improve SAFETY,
                  enhance QUALITY and optimize INTEGRITY while minimizing
                  adverse environmental impact.
                </p>
                <p
                  style={{
                    marginTop: "0.8rem",
                    display: "flex",
                    gap: "0.45rem",
                    alignItems: "center",
                    flexWrap: "wrap",
                  }}
                >
                  <strong
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.35rem",
                    }}
                  >
                    <HeartHandshake size={18} strokeWidth={2} aria-hidden />
                    Core value:
                  </strong>{" "}
                  Upholding human dignity & respect in every engagement.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <section id="core" className="container">
          <motion.div
            initial={{ opacity: 0, x: reduced ? 0 : -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportOnce}
            transition={{ duration: dur(0.45) }}
          >
            <div className="section-label">Structured expertise</div>
            <div className="section-headline">
              Technical authority across risk · maintenance · integrity
            </div>
          </motion.div>
          <div className="services-grid">
            {services.map((card, i) => (
              <motion.div
                key={card.title}
                className="service-card"
                initial={{ opacity: 0, y: reduced ? 0 : 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{
                  duration: dur(0.5),
                  delay: stagger * i,
                  ease: easeOut,
                }}
                whileHover={cardHover}
              >
                <div className="card-icon">
                  <card.Icon strokeWidth={1.75} aria-hidden />
                </div>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
                <ul className="feature-list">
                  {card.items.map((line) => (
                    <li key={line}>
                      <span className="check">✓</span> {line}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <div style={{ marginTop: "3rem" }}>
            <motion.div
              className="section-headline"
              style={{ fontSize: "1.9rem" }}
              initial={{ opacity: 0, y: reduced ? 0 : 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: dur(0.5), ease: easeOut }}
            >
              Infrastructure & heavy civils
            </motion.div>
            <div className="double-grid">
              {techCards.map((card, i) => (
                <motion.div
                  key={card.title}
                  className="tech-card"
                  initial={{ opacity: 0, y: reduced ? 0 : 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportOnce}
                  transition={{
                    duration: dur(0.48),
                    delay: stagger * i * 0.75,
                    ease: easeOut,
                  }}
                  whileHover={cardHover}
                >
                  <div className="tech-card-icon">
                    <card.Icon strokeWidth={1.75} aria-hidden />
                  </div>
                  <h3 style={{ margin: "0.8rem 0" }}>{card.title}</h3>
                  <ul className="feature-list">
                    {card.items.map((line) => (
                      <li key={line}>
                        <span className="check">✓</span> {line}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
              <motion.div
                className="tech-card"
                initial={{ opacity: 0, y: reduced ? 0 : 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{
                  duration: dur(0.48),
                  delay: stagger * 2.25,
                  ease: easeOut,
                }}
                whileHover={cardHover}
              >
                <div className="tech-card-icon">
                  <ClipboardList strokeWidth={1.75} aria-hidden />
                </div>
                <h3 style={{ margin: "0.8rem 0" }}>
                  Project Quality Management
                </h3>
                <p>
                  Owner&apos;s representation (2nd party) or independent 3rd
                  party monitoring. Covering APRAISE to COMMISSIONING, plus
                  ongoing in-service reliability programs.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="leadership" className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={viewportOnce}
            transition={{ duration: dur(0.45) }}
          >
            <div className="section-label">Executive leadership</div>
            <div className="section-headline">
              30+ years refining petrochemical & major projects
            </div>
          </motion.div>
          <motion.div
            className="leader-wrap"
            initial={{ opacity: 0, y: reduced ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: dur(0.55), ease: easeOut }}
          >
            <div className="leader-bio">
              <div
                style={{ display: "flex", alignItems: "center", gap: "1rem" }}
              >
                <motion.div
                  className="leader-avatar-icon"
                  initial={{ rotate: reduced ? 0 : -8, opacity: 0 }}
                  whileInView={{ rotate: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: dur(0.5),
                    type: "spring",
                    stiffness: 120,
                  }}
                >
                  <UserRound strokeWidth={1.75} aria-hidden />
                </motion.div>
                <div>
                  <h2 style={{ fontSize: "1.8rem" }}>Jabulani Ndlovu</h2>
                  <p>Managing Member</p>
                </div>
              </div>
              <p style={{ marginTop: "1rem" }}>
                Former Technical Authority at BP Southern Africa, SHELL SA,
                Kellogg Brown & Root, and CSIR project leader. Developed
                engineering standards & trained engineers on Process Safety,
                Integrity Management, inherently safer designs across Southern
                Africa.
              </p>
              <div
                style={{
                  marginTop: "1rem",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.5rem",
                }}
              >
                {["API 653 · 579 · 650", "ASME VIII", "SANS 10089"].map(
                  (pill, i) => (
                    <motion.span
                      key={pill}
                      className="stat-pill"
                      initial={{ opacity: 0, scale: reduced ? 1 : 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: stagger * i * 0.5,
                        duration: dur(0.35),
                      }}
                    >
                      {pill}
                    </motion.span>
                  ),
                )}
              </div>
              <p
                style={{
                  marginTop: "1rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.45rem",
                  flexWrap: "wrap",
                }}
              >
                <BadgeCheck size={18} strokeWidth={2} aria-hidden />
                Committee member: SANS 10131, LP Gas association
              </p>
            </div>
            <div className="leader-stats">
              <h3 style={{ fontWeight: 700 }}>Key industry milestones</h3>
              <ul className="achievement-list">
                {milestones.map((line, i) => (
                  <motion.li
                    key={line}
                    initial={{ opacity: 0, x: reduced ? 0 : 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: dur(0.35),
                      delay: stagger * 0.35 * i,
                    }}
                  >
                    <CheckCircle2 strokeWidth={2} aria-hidden />
                    {line}
                  </motion.li>
                ))}
              </ul>
              <motion.div
                style={{
                  marginTop: "1rem",
                  background: "rgba(255,255,255,0.1)",
                  borderRadius: "1rem",
                  padding: "1rem",
                  display: "flex",
                  gap: "0.5rem",
                  alignItems: "flex-start",
                }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: dur(0.45), delay: reduced ? 0 : 0.2 }}
              >
                <Trophy
                  size={18}
                  strokeWidth={2}
                  style={{ flexShrink: 0 }}
                  aria-hidden
                />
                <span>
                  “Developed procedure to decommission plant in Southern Africa
                  BU — operational excellence”
                </span>
              </motion.div>
            </div>
          </motion.div>
          <motion.div
            style={{
              background: "white",
              borderRadius: "1.5rem",
              padding: "1.5rem",
              marginTop: "1.5rem",
              border: "1px solid var(--border-raw)",
            }}
            initial={{ opacity: 0, y: reduced ? 0 : 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: dur(0.5) }}
          >
            <p
              style={{
                display: "flex",
                gap: "0.5rem",
                alignItems: "flex-start",
              }}
            >
              <Route
                size={20}
                strokeWidth={2}
                style={{ flexShrink: 0, color: "var(--ignite-orange)" }}
                aria-hidden
              />
              <span>
                <strong>Infrastructure delivery:</strong> Bulk housing,
                multi‑storey flats, offices, roads, tank farm projects, pipeline
                integrity management systems & underground installation manuals
                for retail sites.
              </span>
            </p>
          </motion.div>
        </section>

        <div className="container" id="contact">
          <motion.div
            className="contact-bar"
            initial={{ opacity: 0, y: reduced ? 0 : 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: dur(0.55), ease: easeOut }}
          >
            {contactRows.map(({ key, Icon, content }, i) => (
              <motion.div
                key={key}
                className="contact-item"
                initial={{ opacity: 0, y: reduced ? 0 : 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: dur(0.4), delay: stagger * 0.5 * i }}
              >
                <Icon strokeWidth={2} aria-hidden />
                <span>{key === "phones" ? <>+27 73 818 4432</> : content}</span>
              </motion.div>
            ))}
          </motion.div>
          <motion.div
            style={{ textAlign: "right", marginBottom: "1rem" }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: dur(0.4), delay: reduced ? 0 : 0.15 }}
          >
            <motion.a
              href="mailto:info@siastep.co.za"
              className="btn-raw"
              whileHover={reduced ? {} : { scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <CalendarCheck size={18} strokeWidth={2} aria-hidden />
              Request integrity consultation
            </motion.a>
          </motion.div>
        </div>
      </main>

      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "0px" }}
        transition={{ duration: dur(0.55) }}
      >
        <div className="container">
          <motion.div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              gap: "2rem",
            }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: stagger * 0.7 } },
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={popIn} custom={0}>
              <div className="footer-brand">
                <a
                  href="#home"
                  className="footer-logo-link"
                  aria-label="Siastep — home"
                >
                  <img
                    className="footer-logo"
                    src="/images/logo.png"
                    width="220"
                    height="56"
                    alt=""
                  />
                </a>
                <div>
                  <h3 style={{ color: "white", fontWeight: 700 }}>
                    Siastep (PTY) Ltd
                  </h3>
                  <p className="meta-text">
                    Integrity, Risk, Environmental & Project Management —
                    Southern Africa&apos;s trusted independent firm.
                  </p>
                </div>
              </div>
              <p className="meta-text" style={{ marginTop: "0.5rem" }}>
                CIDB: 4CE · 6ME · 6GB | B-BBEE Level 1 (100% black-owned)
              </p>
            </motion.div>
            <motion.div variants={popIn} custom={1}>
              <p>
                <span className="footer-inline-icon">
                  <CheckCircle2 aria-hidden />
                </span>
                SHELL, BP, Kellogg Brown Root experience
              </p>
              <p>
                <span className="footer-inline-icon">
                  <Award aria-hidden />
                </span>
                API 653, ASME VIII, SANS certified
              </p>
            </motion.div>
          </motion.div>
          <div
            className="copyright"
            style={{
              borderTop: "1px solid #2C4858",
              marginTop: "2rem",
              paddingTop: "1.5rem",
              textAlign: "center",
            }}
          >
            © 2025 Siastep (PTY) Ltd — Engineered integrity, advanced risk
            management. All rights reserved.
          </div>
        </div>
      </motion.footer>
    </>
  );
}
