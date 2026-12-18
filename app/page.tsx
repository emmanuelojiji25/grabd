"use client";

import { FormEvent, useEffect, useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [joined, setJoined] = useState(false);
  const [policyOpen, setPolicyOpen] = useState(false);
  const [voucherOpen, setVoucherOpen] = useState(false);
  const [voucherStep, setVoucherStep] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const steps = [
    {
      image: "/images/grabd-train.svg",
      imageAlt: "Illustration of a train",
      title: "Find your train journey",
      description: "Choose your train and we’ll show you eligible stations on your route.",
    },
    {
      image: "/images/grabd-meal.svg",
      imageAlt: "Illustration of a takeaway meal and drink",
      title: "Choose a restaurant and order your meal",
      description: "Choose from a variety of restaurants inside or near your chosen station.",
    },
    {
      image: "/images/grabd-takeaway-bag.svg",
      imageAlt: "Illustration of a Grab’d takeaway bag",
      title: "Collect at your coach door and enjoy!",
      description: "Your order is delivered to your coach door, ready for you to collect and enjoy.",
    },
  ];
  const voucherQuestions = [
    {
      question: "How often do you travel on trains?",
      options: ["Daily", "A few times a week", "A few times a month", "A few times a year"],
    },
    {
      question: "What would you most like to order on your journey?",
      options: ["A hot meal", "A snack", "A drink", "Something sweet"],
    },
    {
      question: "How likely are you to order food to your train?",
      options: ["Very likely", "Quite likely", "Not sure yet", "Unlikely"],
    },
  ];
  const faqItems = [
    "What is Grab’d?",
    "How does Grab’d work?",
    "What can I order?",
    "Where is Grab’d available?",
    "How do I collect my order?",
    "Can I change or cancel my order?",
    "Who can I contact for help?",
  ];

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setJoined(true);
  }

  useEffect(() => {
    if (!voucherOpen && !menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (voucherOpen) {
          setVoucherOpen(false);
          setVoucherStep(0);
        }
        setMenuOpen(false);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [voucherOpen, menuOpen]);

  function closeVoucher() {
    setVoucherOpen(false);
    setVoucherStep(0);
  }

  return (
    <main className="page-shell">
      <section className={`hero${joined ? " is-joined" : ""}`} id="home" aria-labelledby="hero-title">
        <header className="site-header">
          <a className="brand" href="#top" aria-label="Grab’d home">
            <img src="/images/grabd-logo.svg" alt="Grab’d" />
          </a>
          <button
            className={`menu-toggle${menuOpen ? " is-open" : ""}`}
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </header>

        <div className="hero-content" id="top">
          <div className="copy-block">
            {joined ? (
              <div className="success-content" role="status" aria-live="polite">
                <h1 id="hero-title">Seat<br />reserved!</h1>
                <p className="success-message">We’ll email you as soon as Grab’d is ready.</p>
                <button className="voucher-button" type="button" onClick={() => { setVoucherStep(0); setVoucherOpen(true); }}>I’d like to win a voucher <span aria-hidden="true">→</span></button>
              </div>
            ) : (
              <>
                <p className="eyebrow">Good food. Right on track.</p>
                <h1 id="hero-title">Hungry on<br className="desktop-break" /> your train journey?</h1>
                <p className="intro">Order a takeaway directly to your coach door!</p>

                <form className="signup-form" id="join" onSubmit={handleSubmit}>
                  <label className="visually-hidden" htmlFor="email">Email address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter email address"
                    autoComplete="email"
                    required
                  />
                  <button type="submit">Join waiting list <span aria-hidden="true">→</span></button>
                </form>

                <button className="policy-link" type="button" aria-expanded={policyOpen} onClick={() => setPolicyOpen((open) => !open)}>Read our data policy</button>
              </>
            )}
          </div>
          <div className="artwork" aria-hidden="true">
            <img src="/images/grabd-two-people-eating.svg" alt="" />
          </div>
        </div>
        {policyOpen && !joined && <div className="policy-note" id="data-policy" role="status">
          <span>We’ll only use your email to share Grab’d updates.</span>
          <button type="button" onClick={() => setPolicyOpen(false)} aria-label="Close data policy">×</button>
        </div>}
      </section>

      <section className="how-it-works" id="how-it-works" aria-labelledby="how-title">
        <div className="how-inner">
          <h2 id="how-title">How It Works</h2>
          <div className="steps-list">
            {steps.map((step) => (
              <article className="step-card" key={step.title}>
                <div className="step-art">
                  <img src={step.image} alt={step.imageAlt} />
                </div>
                <div className="step-copy">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="faq-section" aria-labelledby="faq-title">
        <div className="faq-inner">
          <h2 id="faq-title">Frequently asked questions</h2>
          <p className="faq-intro">Here are some things you may want to know about us</p>
          <div className="faq-list">
            {faqItems.map((question, index) => (
              <article className="faq-item" key={question}>
                <h3>
                  <button className="faq-question" type="button" aria-expanded={openFaq === index} aria-controls={`faq-answer-${index}`} onClick={() => setOpenFaq((open) => open === index ? -1 : index)}>
                    <span>{question}</span>
                    <span className="faq-chevron" aria-hidden="true" />
                  </button>
                </h3>
                {openFaq === index && <p className="faq-answer" id={`faq-answer-${index}`}>Dummy answer dummy answer dummy answer dummy answer dummy answer dummy answer.</p>}
              </article>
            ))}
          </div>
        </div>
      </section>
      <footer className="contact-footer" aria-labelledby="contact-title">
        <div className="footer-inner">
          <h2 id="contact-title">Contact Us</h2>
          <div className="footer-divider" />
          <section className="footer-group" aria-labelledby="enquiries-title">
            <h3 id="enquiries-title">Enquiries</h3>
            <a href="mailto:info@grabd.com">info@grabd.com</a>
          </section>
          <section className="footer-group social-group" aria-labelledby="social-title">
            <h3 id="social-title">Follow us</h3>
            <div className="social-placeholders" aria-label="Social links coming soon">
              <span aria-hidden="true" />
              <span aria-hidden="true" />
              <span aria-hidden="true" />
            </div>
          </section>
        </div>
      </footer>
      {voucherOpen && (
        <div className="voucher-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeVoucher(); }}>
          <section className="voucher-panel" role="dialog" aria-modal="true" aria-labelledby="voucher-title">
            <button className="voucher-close" type="button" onClick={closeVoucher} aria-label="Close voucher questions">×</button>
            {voucherStep === 0 && (
              <>
                <div className="voucher-intro">
                  <h2 id="voucher-title">Hey, just a few questions!</h2>
                  <p id="voucher-description">We want to create the best app experience for you, please answer a few questions for a chance to win a voucher.</p>
                </div>
                <button className="voucher-start" type="button" onClick={() => setVoucherStep(1)}>Let’s go</button>
              </>
            )}
            {voucherStep >= 1 && voucherStep <= voucherQuestions.length && (
              <div className="voucher-survey" aria-live="polite">
                <p className="survey-count">{voucherStep} / {voucherQuestions.length}</p>
                <div className="survey-progress" role="progressbar" aria-label="Questionnaire progress" aria-valuemin={1} aria-valuemax={voucherQuestions.length} aria-valuenow={voucherStep}>
                  <span style={{ width: `${(voucherStep / voucherQuestions.length) * 100}%` }} />
                </div>
                <h2 id="voucher-title">{voucherQuestions[voucherStep - 1].question}</h2>
                <div className="survey-options">
                  {voucherQuestions[voucherStep - 1].options.map((option) => (
                    <button key={option} type="button" onClick={() => setVoucherStep((step) => step + 1)}>{option}</button>
                  ))}
                </div>
              </div>
            )}
            {voucherStep === voucherQuestions.length + 1 && (
              <div className="voucher-thanks" aria-live="polite">
                <img src="/images/grabd-high-five.svg" alt="Two people giving a high five" />
                <h2 id="voucher-title">Thank you!</h2>
                <p id="voucher-description">We can’t wait to have you on board.</p>
              </div>
            )}
          </section>
        </div>
      )}
      {menuOpen && (
        <div className="menu-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setMenuOpen(false); }}>
          <section className="menu-panel" role="dialog" aria-modal="true" aria-label="Main menu">
            <button className="menu-close" type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu">×</button>
            <nav aria-label="Main navigation">
              <a href="#home" onClick={(event) => { event.preventDefault(); setMenuOpen(false); window.setTimeout(() => document.getElementById("home")?.scrollIntoView({ behavior: "smooth" }), 0); }}>Home</a>
              <a href="#how-it-works" onClick={(event) => { event.preventDefault(); setMenuOpen(false); window.setTimeout(() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" }), 0); }}>How It Works</a>
            </nav>
          </section>
        </div>
      )}
    </main>
  );
}
