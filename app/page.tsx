"use client";

import { FormEvent, useEffect, useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [joined, setJoined] = useState(false);
  const [policyOpen, setPolicyOpen] = useState(false);
  const [voucherOpen, setVoucherOpen] = useState(false);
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

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setJoined(true);
  }

  useEffect(() => {
    if (!voucherOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setVoucherOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [voucherOpen]);

  return (
    <main className="page-shell">
      <section className={`hero${joined ? " is-joined" : ""}`} aria-labelledby="hero-title">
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
          {menuOpen && (
            <nav className="menu-panel" aria-label="Main navigation">
              <a href="#join" onClick={() => setMenuOpen(false)}>Join the waiting list</a>
              <a href="#data-policy" onClick={() => { setMenuOpen(false); setPolicyOpen(true); }}>Data policy</a>
            </nav>
          )}
        </header>

        <div className="hero-content" id="top">
          <div className="copy-block">
            {joined ? (
              <div className="success-content" role="status" aria-live="polite">
                <h1 id="hero-title">Seat<br />reserved!</h1>
                <p className="success-message">We’ll email you as soon as Grab’d is ready.</p>
                <button className="voucher-button" type="button" onClick={() => setVoucherOpen(true)}>I’d like to win a voucher <span aria-hidden="true">→</span></button>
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

      <section className="how-it-works" aria-labelledby="how-title">
        <div className="how-inner">
          <h2 id="how-title">HOW IT WORKS</h2>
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
      {voucherOpen && (
        <div className="voucher-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setVoucherOpen(false); }}>
          <section className="voucher-panel" role="dialog" aria-modal="true" aria-labelledby="voucher-title" aria-describedby="voucher-description">
            <button className="voucher-close" type="button" onClick={() => setVoucherOpen(false)} aria-label="Close voucher questions">×</button>
            <div className="voucher-intro">
              <h2 id="voucher-title">Hey, just a few questions!</h2>
              <p id="voucher-description">We want to create the best app experience for you, please answer a few questions for a chance to win a voucher.</p>
            </div>
            <button className="voucher-start" type="button">Let’s go</button>
          </section>
        </div>
      )}
    </main>
  );
}
