"use client";

import { FormEvent, useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [joined, setJoined] = useState(false);
  const [policyOpen, setPolicyOpen] = useState(false);
  const [howStep, setHowStep] = useState(0);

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
      description: "You’ll have a variety of restaurants to choose from inside or near your chosen station.",
    },
    {
      image: "/images/grabd-takeaway-bag.svg",
      imageAlt: "Illustration of a Grab’d takeaway bag",
      title: "Collect at your coach door and enjoy!",
      description: "Your order will be brought right to your coach door. Collect it and enjoy your journey.",
    },
  ];

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setJoined(true);
  }

  return (
    <main className="page-shell">
      <section className="hero" aria-labelledby="hero-title">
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
                disabled={joined}
              />
              <button type="submit" disabled={joined}>
                {joined ? "You’re on the list" : <>Join waiting list <span aria-hidden="true">→</span></>}
              </button>
              {joined && <p className="form-feedback" role="status">Thanks for your interest. We’ll be in touch!</p>}
            </form>

            <button className="policy-link" type="button" aria-expanded={policyOpen} onClick={() => setPolicyOpen((open) => !open)}>Read our data policy</button>
          </div>
          <div className="artwork" aria-hidden="true">
            <img src="/images/grabd-two-people-eating.svg" alt="" />
          </div>
        </div>
        {policyOpen && <div className="policy-note" id="data-policy" role="status">
          <span>We’ll only use your email to share Grab’d updates.</span>
          <button type="button" onClick={() => setPolicyOpen(false)} aria-label="Close data policy">×</button>
        </div>}
      </section>

      <section className="how-it-works" aria-labelledby="how-title">
        <div className="how-inner">
          <h2 id="how-title">How it works</h2>
          <div
            className="progress-track"
            role="progressbar"
            aria-label="How it works progress"
            aria-valuemin={1}
            aria-valuemax={steps.length}
            aria-valuenow={howStep + 1}
          >
            <span style={{ width: `${((howStep + 1) / steps.length) * 100}%` }} />
          </div>

          <div className="step-card" aria-live="polite">
            <div className="step-art">
              <img src={steps[howStep].image} alt={steps[howStep].imageAlt} />
            </div>
            <div className="step-copy">
              <h3>{steps[howStep].title}</h3>
              <p>{steps[howStep].description}</p>
            </div>
          </div>

          <div className="step-controls">
            {howStep > 0 && (
              <button className="step-button back-button" type="button" onClick={() => setHowStep((step) => step - 1)}>
                Back
              </button>
            )}
            {howStep < steps.length - 1 && (
              <button className="step-button next-button" type="button" onClick={() => setHowStep((step) => step + 1)}>
                Next
              </button>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
