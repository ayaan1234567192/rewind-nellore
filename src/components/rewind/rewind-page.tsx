import { useEffect, useState, type PropsWithChildren, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  Film,
  MapPin,
  Menu,
  Rewind,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { getCountdownParts, type CountdownParts } from "@/lib/countdown";
import { nonTechEvents, reasonsToAttend, techEvents, type EventItem } from "./event-data";
import {
  contactConfig,
  getGoogleFormUrl,
  REGISTRATION_FEE_PER_EVENT,
  socialLinks,
} from "./site-config";

const eventStart = new Date("2026-12-29T00:00:00+05:30").getTime();

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Tech events", href: "#tech-events" },
  { label: "Non-tech events", href: "#non-tech-events" },
  { label: "Pricing", href: "#pricing" },
  { label: "Register", href: "#register" },
  { label: "Contact", href: "#contact" },
];

const zeroCountdown: CountdownParts = {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
};

const moneyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function Reveal({
  children,
  className,
  delay = 0,
}: PropsWithChildren<{ className?: string; delay?: number }>) {
  const reducedMotion = useReducedMotion();
  const animationProps = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      className={className}
      {...animationProps}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: reducedMotion ? 0 : 0.72,
        delay: reducedMotion ? 0 : delay,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.div>
  );
}

function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 42 42" aria-hidden="true">
      <circle cx="21" cy="21" r="18.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M24.7 12.5a10 10 0 1 0 6.4 11.2M24.6 7.8v6.8h6.9M18.5 16.4l-5.8 4.7 5.8 4.7"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.3"
      />
      <circle cx="21" cy="21" r="1.35" fill="currentColor" />
    </svg>
  );
}

function BrandLockup() {
  return (
    <span className="brand-lockup">
      <BrandMark />
      <span className="brand-wordmark">
        <strong>REWIND</strong>
        <span>2K26</span>
      </span>
    </span>
  );
}

function RegistrationAction({
  className,
  children,
  onUnavailable,
  onClick,
}: {
  className: string;
  children: ReactNode;
  onUnavailable: (message: string) => void;
  onClick?: () => void;
}) {
  const formUrl = getGoogleFormUrl();
  if (formUrl) {
    return (
      <a
        className={className}
        href={formUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  const message =
    "Google Forms registration is unavailable. Check the URL in src/components/rewind/site-config.ts.";

  return (
    <button
      className={className}
      type="button"
      aria-haspopup="dialog"
      onClick={() => {
        onClick?.();
        onUnavailable(message);
      }}
    >
      {children}
    </button>
  );
}

function SiteHeader({
  onRegistrationUnavailable,
}: {
  onRegistrationUnavailable: (message: string) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a href="#home" className="brand-link" aria-label="REWIND 2K26 home">
          <BrandLockup />
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) =>
            item.href === "#register" ? (
              <RegistrationAction
                className="nav-link nav-link--register"
                onUnavailable={onRegistrationUnavailable}
                key={item.label}
              >
                {item.label}
              </RegistrationAction>
            ) : (
              <a className="nav-link" href={item.href} key={item.label}>
                {item.label}
              </a>
            ),
          )}
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>
      </div>
      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            {navigation.map((item, index) =>
              item.href === "#register" ? (
                <RegistrationAction
                  className="mobile-nav__link mobile-nav__link--register"
                  onUnavailable={onRegistrationUnavailable}
                  onClick={() => setMenuOpen(false)}
                  key={item.label}
                >
                  <span>{item.label}</span>
                  <span className="mobile-nav__number">0{index + 1}</span>
                </RegistrationAction>
              ) : (
                <a
                  href={item.href}
                  key={item.label}
                  onClick={() => setMenuOpen(false)}
                  className="mobile-nav__link"
                >
                  <span>{item.label}</span>
                  <span className="mobile-nav__number">0{index + 1}</span>
                </a>
              ),
            )}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero({
  onRegistrationUnavailable,
}: {
  onRegistrationUnavailable: (message: string) => void;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="hero-background" aria-hidden="true" />
      <motion.div
        className="hero-content page-container"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reducedMotion ? 0 : 0.9,
          ease: "easeOut",
          delay: reducedMotion ? 0 : 0.12,
        }}
      >
        <div className="hero-overline">
          <span className="hero-overline__rule" />
          <span>NARAYANA ENGINEERING COLLEGE · NELLORE</span>
        </div>
        <h1 className="hero-title" id="hero-title">
          <span>REWIND</span>
          <em>2K26</em>
        </h1>
        <p className="hero-tagline">Play it. Relive it. Rewind it!</p>
        <p className="hero-description">
          Two days. One campus. A thousand moments waiting to happen.
        </p>
        <div className="hero-date-row">
          <span className="hero-date-icon">
            <CalendarDays size={16} aria-hidden="true" />
          </span>
          <span>29 &amp; 30 December 2026</span>
          <span className="hero-date-divider" aria-hidden="true" />
          <span className="hero-date-place">Nellore, India</span>
        </div>
        <div className="hero-actions">
          <a className="button button--primary" href="#events">
            Explore events <ArrowDownRight size={17} aria-hidden="true" />
          </a>
          <RegistrationAction
            className="button button--outline"
            onUnavailable={onRegistrationUnavailable}
          >
            Register now <ArrowUpRight size={16} aria-hidden="true" />
          </RegistrationAction>
        </div>
      </motion.div>
      <a className="hero-scroll" href="#about" aria-label="Scroll to about REWIND 2K26">
        <span>Scroll to discover</span>
        <span className="hero-scroll__line">
          <ArrowDown size={14} aria-hidden="true" />
        </span>
      </a>
      <div className="hero-counter" aria-hidden="true">
        <span>01</span> / 06
      </div>
    </section>
  );
}

function FilmRibbon() {
  return (
    <div className="film-ribbon" aria-label="Play it, relive it, rewind it">
      <div className="film-ribbon__holes" aria-hidden="true" />
      <div className="film-ribbon__track">
        <span>PLAY IT</span>
        <Rewind size={16} aria-hidden="true" />
        <span>RELIVE IT</span>
        <Film size={16} aria-hidden="true" />
        <span>REWIND IT</span>
        <Rewind size={16} aria-hidden="true" />
        <span>PLAY IT</span>
        <Film size={16} aria-hidden="true" />
        <span>RELIVE IT</span>
        <Rewind size={16} aria-hidden="true" />
        <span>REWIND IT</span>
      </div>
      <div className="film-ribbon__holes" aria-hidden="true" />
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className={`section-heading${light ? " section-heading--light" : ""}`}>
      <span className="eyebrow">
        <span className="eyebrow__dot" />
        {eyebrow}
      </span>
      <h2 className="section-title">{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function AboutSection({ onCategoryNavigate }: { onCategoryNavigate: (href: string) => void }) {
  return (
    <section className="about-section section-pad" id="about">
      <div className="page-container about-layout">
        <Reveal className="about-copy">
          <SectionHeading
            eyebrow="The story so far"
            title="NOT JUST AN EVENT. IT’S A MEMORY IN THE MAKING."
          />
          <p className="about-lede">
            REWIND 2K26 is a two-day college fest celebrating technology, creativity and
            entertainment at Narayana Engineering College, Nellore.
          </p>
          <p className="about-copy__secondary">
            A campus transformed into a reel of bright ideas, bold performances and moments you’ll
            want to play back. Come for the spark. Leave with the story.
          </p>
          <a
            className="text-link"
            href="#tech-events"
            onClick={(event) => {
              event.preventDefault();
              onCategoryNavigate("#tech-events");
            }}
          >
            Find your event <ArrowRight size={16} aria-hidden="true" />
          </a>
        </Reveal>
        <Reveal className="about-poster" delay={0.12}>
          <div className="about-poster__frame">
            <div className="about-poster__topline">
              <span>NEC · NELLORE</span>
              <span>EST. 2026</span>
            </div>
            <div className="about-poster__art" aria-hidden="true">
              <div className="about-poster__photo about-poster__photo--tech">
                <img src="/events/ctf.jpg" alt="" width="900" height="600" loading="lazy" />
              </div>
              <div className="about-poster__photo about-poster__photo--sport">
                <img
                  src="/events/sports-tfi-quiz.jpg"
                  alt=""
                  width="900"
                  height="600"
                  loading="lazy"
                />
              </div>
              <div className="about-poster__photo about-poster__photo--spot">
                <img src="/events/spot-events.jpg" alt="" width="900" height="600" loading="lazy" />
              </div>
            </div>
            <div className="about-poster__word">
              PLAY IT
              <br />
              <em>AGAIN.</em>
            </div>
            <div className="about-poster__footer">
              <span>29 — 30 DECEMBER</span>
              <span className="about-poster__stamp">
                2<br />
                DAYS
              </span>
            </div>
          </div>
          <div className="about-poster__caption">
            <span>FIG. 01</span> A memory in the making
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function EventCard({
  item,
  onOpen,
  delay,
  onRegistrationUnavailable,
}: {
  item: EventItem;
  onOpen: (item: EventItem) => void;
  delay: number;
  onRegistrationUnavailable: (message: string) => void;
}) {
  return (
    <Reveal className="event-card-reveal" delay={delay}>
      <article className={`event-card ${item.skin}`}>
        <figure className="event-card__media">
          <img
            className="event-card__photo"
            src={item.image}
            alt={item.imageAlt}
            width={900}
            height={600}
            loading="lazy"
            decoding="async"
          />
          <span className="event-card__media-overlay" aria-hidden="true" />
          <figcaption className="event-card__topline">
            <span className="event-card__number">
              {item.number}
              <span> / 04</span>
            </span>
            <span className="event-card__family">{item.family}</span>
          </figcaption>
        </figure>
        <div className="event-card__body">
          <h4>{item.title}</h4>
          {item.subtitle && <p className="event-card__subtitle">{item.subtitle}</p>}
          <p className="event-card__description">{item.description}</p>
          <div className="event-card__price">
            <span>FEE / EVENT</span>
            <strong>{moneyFormatter.format(REGISTRATION_FEE_PER_EVENT)}</strong>
          </div>
        </div>
        <div className="event-card__actions">
          <button
            className="event-card__action"
            type="button"
            aria-haspopup="dialog"
            aria-label={`Explore details for ${item.title}`}
            onClick={() => onOpen(item)}
          >
            <span>Explore details</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </button>
          <RegistrationAction
            className="event-card__select"
            onUnavailable={onRegistrationUnavailable}
          >
            Register now <ArrowUpRight size={14} aria-hidden="true" />
          </RegistrationAction>
        </div>
      </article>
    </Reveal>
  );
}

function EventsSection({
  onOpen,
  onRegistrationUnavailable,
  filter,
  onFilterChange,
}: {
  onOpen: (item: EventItem) => void;
  onRegistrationUnavailable: (message: string) => void;
  filter: "all" | "tech" | "non-tech";
  onFilterChange: (filter: "all" | "tech" | "non-tech") => void;
}) {
  return (
    <section className="events-section section-pad" id="events">
      <div className="page-container">
        <Reveal>
          <SectionHeading
            eyebrow="Choose your scene"
            title="MAKE YOUR MOMENT."
            description="Find the challenge, the rhythm or the rush that feels like you."
          />
        </Reveal>
        <div className="event-filters" role="group" aria-label="Filter events">
          {(
            [
              ["all", "All events"],
              ["tech", "Tech"],
              ["non-tech", "Non-Tech"],
            ] as const
          ).map(([value, label]) => (
            <button
              className={filter === value ? "event-filter event-filter--active" : "event-filter"}
              type="button"
              aria-pressed={filter === value}
              key={value}
              onClick={() => onFilterChange(value)}
            >
              {label}
            </button>
          ))}
        </div>
        {(filter === "all" || filter === "tech") && (
          <div className="event-family" id="tech-events">
            <Reveal className="event-family__heading">
              <span className="event-family__index">01</span>
              <div>
                <span className="eyebrow">
                  <span className="eyebrow__dot" />
                  Think in pixels
                </span>
                <h3>TECH EVENTS</h3>
              </div>
              <span className="event-family__count">REQUIRED · CHOOSE 1</span>
            </Reveal>
            <div className="event-grid">
              {techEvents.map((item, index) => (
                <EventCard
                  key={item.id}
                  item={item}
                  onOpen={onOpen}
                  delay={index * 0.06}
                  onRegistrationUnavailable={onRegistrationUnavailable}
                />
              ))}
            </div>
          </div>
        )}
        {(filter === "all" || filter === "non-tech") && (
          <div className="event-family event-family--nontech" id="non-tech-events">
            <Reveal className="event-family__heading">
              <span className="event-family__index">02</span>
              <div>
                <span className="eyebrow">
                  <span className="eyebrow__dot" />
                  Feel the frame
                </span>
                <h3>NON-TECH EVENTS</h3>
              </div>
              <span className="event-family__count">OPTIONAL · MAX 1</span>
            </Reveal>
            <div className="event-grid">
              {nonTechEvents.map((item, index) => (
                <EventCard
                  key={item.id}
                  item={item}
                  onOpen={onOpen}
                  delay={index * 0.06}
                  onRegistrationUnavailable={onRegistrationUnavailable}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function CountdownSection() {
  const [countdown, setCountdown] = useState<CountdownParts>(zeroCountdown);
  const values = [
    { key: "days", label: "Days", value: countdown.days.toString().padStart(3, "0") },
    { key: "hours", label: "Hours", value: countdown.hours.toString().padStart(2, "0") },
    { key: "minutes", label: "Minutes", value: countdown.minutes.toString().padStart(2, "0") },
    { key: "seconds", label: "Seconds", value: countdown.seconds.toString().padStart(2, "0") },
  ];

  useEffect(() => {
    const updateCountdown = () => setCountdown(getCountdownParts(Date.now(), eventStart));
    updateCountdown();
    const intervalId = window.setInterval(updateCountdown, 1_000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section className="countdown-section" aria-labelledby="countdown-title">
      <div className="countdown-film" aria-hidden="true">
        <Film size={22} />
      </div>
      <div className="page-container countdown-layout">
        <Reveal className="countdown-copy">
          <span className="eyebrow eyebrow--cream">
            <span className="eyebrow__dot" />
            The countdown is on
          </span>
          <h2 id="countdown-title">
            THE NEXT FRAME
            <br />
            <em>STARTS IN.</em>
          </h2>
          <p>29 December 2026 · Nellore</p>
        </Reveal>
        <Reveal className="countdown-clock" delay={0.1}>
          {values.map((item) => (
            <div className="countdown-unit" key={item.key}>
              <span className="countdown-unit__value" aria-hidden="true">
                {item.value}
              </span>
              <span className="countdown-unit__label">{item.label}</span>
            </div>
          ))}
          <span className="sr-only" role="timer" aria-live="off">
            {countdown.days} days, {countdown.hours} hours, {countdown.minutes} minutes,{" "}
            {countdown.seconds} seconds until 29 December 2026.
          </span>
        </Reveal>
      </div>
      <div className="countdown-sprocket" aria-hidden="true" />
    </section>
  );
}

function WhyAttendSection() {
  return (
    <section className="why-section section-pad" id="why-attend">
      <div className="page-container">
        <Reveal>
          <SectionHeading
            eyebrow="Four reasons. One rewind."
            title="WHY BE THERE?"
            description="A little bit of everything that makes a fest feel like your own."
          />
        </Reveal>
        <div className="reason-grid">
          {reasonsToAttend.map(({ number, title, description, Icon }, index) => (
            <Reveal className="reason-reveal" key={number} delay={index * 0.07}>
              <article className="reason-card">
                <div className="reason-card__top">
                  <span>{number}</span>
                  <Icon size={23} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="reason-card__line" aria-hidden="true" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ScheduleDay({
  number,
  day,
  date,
  alignment,
}: {
  number: string;
  day: string;
  date: string;
  alignment: "left" | "right";
}) {
  return (
    <Reveal className={`schedule-day schedule-day--${alignment}`}>
      <article className="schedule-card">
        <div className="schedule-card__meta">
          <span>DAY {number}</span>
          <span>{date}</span>
        </div>
        <h3>{day}</h3>
        <div className="schedule-card__rule" />
        <div className="schedule-card__placeholder">
          <span className="schedule-card__dot" />
          <div>
            <strong>THE DAY’S LINEUP</strong>
            <span>Schedule details to be announced</span>
          </div>
          <Clock3 size={17} aria-hidden="true" />
        </div>
        <span className="schedule-card__ticket" aria-hidden="true">
          REWIND
          <br />
          2K26
        </span>
      </article>
    </Reveal>
  );
}

function ExperienceSection() {
  return (
    <section className="experience-section section-pad" id="schedule">
      <div className="page-container">
        <Reveal>
          <SectionHeading
            eyebrow="Two days, one big story"
            title="THE REWIND, IN TWO PARTS."
            description="Keep these dates close. The full schedule will be shared by the organizers."
            light
          />
        </Reveal>
        <div className="schedule-timeline" aria-label="Two-day event timeline">
          <div className="schedule-timeline__spine" aria-hidden="true">
            <span>29</span>
            <span>30</span>
          </div>
          <ScheduleDay number="01" day="Day 1" date="29 DECEMBER 2026" alignment="left" />
          <ScheduleDay number="02" day="Day 2" date="30 DECEMBER 2026" alignment="right" />
        </div>
      </div>
    </section>
  );
}

function RegisterSection({
  onRegistrationUnavailable,
}: {
  onRegistrationUnavailable: (message: string) => void;
}) {
  return (
    <section className="register-section" id="register">
      <div className="page-container register-layout">
        <Reveal className="register-copy">
          <span className="eyebrow eyebrow--cream">
            <span className="eyebrow__dot" />
            Registration
          </span>
          <h2>
            YOUR NEXT
            <br />
            <em>FAVOURITE</em>
            <br />
            MEMORY STARTS HERE.
          </h2>
          <p>
            Find the events that feel like you. Registration is individual, with a fee of ₹100 per
            event.
          </p>
        </Reveal>
        <Reveal className="register-side" delay={0.1}>
          <div className="register-stamp">
            <span>REWIND</span>
            <Rewind size={38} aria-hidden="true" />
            <span>2K26</span>
          </div>
          <RegistrationAction
            className="button button--cream"
            onUnavailable={onRegistrationUnavailable}
          >
            Open registration form <ArrowRight size={17} aria-hidden="true" />
          </RegistrationAction>
          <span className="register-note">29 &amp; 30 December 2026 · Nellore</span>
        </Reveal>
      </div>
      <div className="page-container registration-panel" id="pricing">
        <div className="registration-panel__heading">
          <span className="eyebrow">
            <span className="eyebrow__dot" />
            Simple &amp; individual
          </span>
          <h3>ALL THE DETAILS, IN ONE PLACE.</h3>
          <p>
            The official Google Form handles registration and provides any payment instructions.
            This website does not collect payment details.
          </p>
        </div>
        <div className="registration-workflow">
          <section className="registration-selection" aria-labelledby="selection-title">
            <div className="registration-selection__heading">
              <span className="eyebrow">Good to know</span>
              <h4 id="selection-title">BEFORE YOU REGISTER</h4>
            </div>
            <div className="registration-selection__item">
              <span>Participation</span>
              <strong>Individual registration</strong>
            </div>
            <div className="registration-selection__item">
              <span>Registration fee</span>
              <strong>{moneyFormatter.format(REGISTRATION_FEE_PER_EVENT)} per event</strong>
            </div>
            <p className="registration-selection__note">
              Select an event to see its description, participation information and available rules.
            </p>
          </section>
          <section className="registration-form-card" aria-labelledby="registration-form-title">
            <div className="registration-form-card__heading">
              <span className="eyebrow">Official registration</span>
              <h4 id="registration-form-title">CONTINUE WITH GOOGLE FORMS</h4>
            </div>
            <p className="registration-form-card__copy">
              The registration link opens in a new tab. Follow the event and payment instructions
              provided by the organizers in the form.
            </p>
            <RegistrationAction
              className="button button--primary registration-form-card__action"
              onUnavailable={onRegistrationUnavailable}
            >
              Open Google Form <ArrowUpRight size={16} aria-hidden="true" />
            </RegistrationAction>
          </section>
        </div>
      </div>
      <div className="register-section__edge" aria-hidden="true" />
    </section>
  );
}

function VenueSection() {
  return (
    <section className="venue-section section-pad" id="venue">
      <div className="page-container venue-layout">
        <Reveal className="venue-copy">
          <SectionHeading
            eyebrow="The place to be"
            title="MEET US AT THE MOVIES—WELL, THE CAMPUS."
            description="Two days of REWIND 2K26, right here in Nellore."
          />
          <div className="venue-address">
            <span className="venue-address__pin">
              <MapPin size={19} aria-hidden="true" />
            </span>
            <div>
              <strong>Narayana Engineering College</strong>
              <span>Nellore, Andhra Pradesh, India</span>
            </div>
          </div>
          <a
            className="button button--dark"
            href="https://www.google.com/maps/search/?api=1&query=Narayana+Engineering+College+Nellore"
            target="_blank"
            rel="noreferrer"
          >
            Get directions <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </Reveal>
        <Reveal className="venue-map" delay={0.1}>
          <div className="venue-map__label">
            <span>LOCATION / 01</span>
            <span>NELLORE, AP</span>
          </div>
          <div
            className="venue-map__canvas"
            aria-label="Stylized map placeholder for Narayana Engineering College, Nellore"
          >
            <div className="map-grid" aria-hidden="true" />
            <span className="map-road map-road--one" aria-hidden="true" />
            <span className="map-road map-road--two" aria-hidden="true" />
            <span className="map-road map-road--three" aria-hidden="true" />
            <span className="map-water" aria-hidden="true" />
            <span className="map-block map-block--one" aria-hidden="true" />
            <span className="map-block map-block--two" aria-hidden="true" />
            <span className="map-block map-block--three" aria-hidden="true" />
            <span className="map-label map-label--one">NELLORE</span>
            <span className="map-label map-label--two">NEC</span>
            <div className="map-marker" aria-hidden="true">
              <MapPin size={19} />
            </div>
            <span className="map-coordinates">
              14° 26′ N<br />
              79° 59′ E
            </span>
          </div>
          <div className="venue-map__bottom">
            <span>VENUE MAP PLACEHOLDER</span>
            <span>
              REWIND 2K26 <ArrowRight size={13} aria-hidden="true" />
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer({
  onCategoryNavigate,
  onRegistrationUnavailable,
}: {
  onCategoryNavigate: (href: string) => void;
  onRegistrationUnavailable: (message: string) => void;
}) {
  return (
    <footer className="site-footer" id="contact">
      <div className="page-container">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="brand-link" aria-label="REWIND 2K26 home">
              <BrandLockup />
            </a>
            <p>Play it. Relive it. Rewind it!</p>
            <span>NARAYANA ENGINEERING COLLEGE · NELLORE</span>
          </div>
          <div className="footer-nav-wrap">
            <span className="footer-label">EXPLORE</span>
            <nav className="footer-nav" aria-label="Footer navigation">
              <a href="#about">About the fest</a>
              <a
                href="#tech-events"
                onClick={(event) => {
                  event.preventDefault();
                  onCategoryNavigate("#tech-events");
                }}
              >
                Tech events
              </a>
              <a
                href="#non-tech-events"
                onClick={(event) => {
                  event.preventDefault();
                  onCategoryNavigate("#non-tech-events");
                }}
              >
                Non-tech events
              </a>
              <a href="#schedule">Two-day experience</a>
              <a href="#pricing">Registration &amp; fees</a>
            </nav>
          </div>
          <div className="footer-social">
            <span className="footer-label">FOLLOW THE REWIND</span>
            <div className="social-placeholders" aria-label="REWIND 2K26 social media">
              {socialLinks.map((link) =>
                link.url ? (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={link.label}
                  >
                    {link.abbreviation}
                  </a>
                ) : (
                  <span
                    key={link.label}
                    aria-label={`${link.label} link to be configured`}
                    title={`${link.label} link to be configured`}
                  >
                    {link.abbreviation}
                  </span>
                ),
              )}
            </div>
            <span className="footer-social__note">
              {contactConfig.email ? (
                <a href={`mailto:${contactConfig.email}`}>{contactConfig.email}</a>
              ) : (
                "Email to be announced"
              )}
              {contactConfig.phone && (
                <>
                  {" "}
                  · <a href={`tel:${contactConfig.phone}`}>{contactConfig.phone}</a>
                </>
              )}
            </span>
            <RegistrationAction
              className="footer-register-link"
              onUnavailable={onRegistrationUnavailable}
            >
              Open registration form <ArrowUpRight size={14} aria-hidden="true" />
            </RegistrationAction>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 REWIND 2K26 · Narayana Engineering College, Nellore</span>
          <span className="footer-asset-credit" id="credits">
            Hero car:{" "}
            <a
              href="https://vinish.dev/free-3d-models/muscle-cars"
              target="_blank"
              rel="noreferrer"
            >
              &quot;Muscle Hardtop&quot; by vinish.dev
            </a>{" "}
            (recolored and animated) ·{" "}
            <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">
              CC BY 4.0
            </a>
          </span>
          <a href="#home">
            Back to the beginning <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let hideTimeout: number | undefined;
    const updateVisibility = () => {
      window.clearTimeout(hideTimeout);
      if (window.scrollY > 500) {
        setVisible(true);
      } else {
        hideTimeout = window.setTimeout(() => setVisible(false), 250);
      }
    };
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => {
      window.clearTimeout(hideTimeout);
      window.removeEventListener("scroll", updateVisibility);
    };
  }, []);

  return (
    <button
      className="back-to-top"
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      hidden={!visible}
    >
      <ArrowDown size={17} aria-hidden="true" />
    </button>
  );
}

export function RewindPage() {
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [registrationNotice, setRegistrationNotice] = useState<string | null>(null);
  const [eventFilter, setEventFilter] = useState<"all" | "tech" | "non-tech">("all");

  const navigateToEventCategory = (href: string) => {
    setEventFilter(href === "#tech-events" ? "tech" : "non-tech");
    window.setTimeout(() => {
      window.location.hash = href;
    }, 0);
  };

  return (
    <main>
      <SiteHeader onRegistrationUnavailable={setRegistrationNotice} />
      <Hero onRegistrationUnavailable={setRegistrationNotice} />
      <FilmRibbon />
      <AboutSection onCategoryNavigate={navigateToEventCategory} />
      <EventsSection
        onOpen={setSelectedEvent}
        onRegistrationUnavailable={setRegistrationNotice}
        filter={eventFilter}
        onFilterChange={setEventFilter}
      />
      <CountdownSection />
      <WhyAttendSection />
      <ExperienceSection />
      <RegisterSection onRegistrationUnavailable={setRegistrationNotice} />
      <VenueSection />
      <Footer
        onCategoryNavigate={navigateToEventCategory}
        onRegistrationUnavailable={setRegistrationNotice}
      />
      <BackToTop />
      <Dialog
        open={selectedEvent !== null}
        onOpenChange={(open) => !open && setSelectedEvent(null)}
      >
        <DialogContent className="event-dialog">
          {selectedEvent && (
            <>
              <DialogHeader>
                <span className="eyebrow">
                  <span className="eyebrow__dot" />
                  {selectedEvent.family}
                </span>
                <DialogTitle className="event-dialog__title">{selectedEvent.title}</DialogTitle>
                <DialogDescription className="event-dialog__description">
                  {selectedEvent.description}
                </DialogDescription>
              </DialogHeader>
              <div className="event-dialog__details">
                <div>
                  <h3>Rules &amp; regulations</h3>
                  <ul>
                    {selectedEvent.rules.map((rule) => (
                      <li key={rule}>{rule}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>Participation</h3>
                  <p>{selectedEvent.participation}</p>
                </div>
                <div>
                  <h3>Coordinator</h3>
                  <p>{selectedEvent.coordinator}</p>
                </div>
              </div>
              <div className="event-dialog__note">
                <CalendarDays size={18} aria-hidden="true" />
                <span>
                  ₹{REGISTRATION_FEE_PER_EVENT} per event · 29 &amp; 30 December 2026 · Narayana
                  Engineering College, Nellore
                </span>
              </div>
              <div className="event-dialog__actions">
                <RegistrationAction
                  className="button button--primary event-dialog__register"
                  onUnavailable={setRegistrationNotice}
                  onClick={() => setSelectedEvent(null)}
                >
                  Register for this event <ArrowUpRight size={16} aria-hidden="true" />
                </RegistrationAction>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
      <Dialog
        open={registrationNotice !== null}
        onOpenChange={(open) => !open && setRegistrationNotice(null)}
      >
        <DialogContent className="registration-notice-dialog">
          <DialogHeader>
            <span className="eyebrow">
              <span className="eyebrow__dot" />
              Registration update
            </span>
            <DialogTitle>BEFORE YOU CONTINUE</DialogTitle>
            <DialogDescription>{registrationNotice}</DialogDescription>
          </DialogHeader>
          <button
            className="button button--primary"
            type="button"
            onClick={() => setRegistrationNotice(null)}
          >
            Got it <ArrowRight size={16} aria-hidden="true" />
          </button>
        </DialogContent>
      </Dialog>
    </main>
  );
}
