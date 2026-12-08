import { useState } from "react";
import { ArrowRight, ShieldCheck, Wallet } from "lucide-react";

import { apiRequest } from "./api.js";
import { validateFullName } from "./auth-utils.js";
import { translations } from "./i18n.js";

function AuthPage({ onAuthenticated, language }) {
  const [mode, setMode] = useState("signup");
  const [fullName, setFullName] = useState("");
  const [nameError, setNameError] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [monthlyIncome, setMonthlyIncome] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isSignup = mode === "signup";
  const t = translations[language] || translations.en;

  async function submit(event) {
    event.preventDefault();
    setError("");
    setNameError("");
    if (isSignup && !validateFullName(fullName)) {
      setNameError(t.fullNameError);
      return;
    }
    setIsSubmitting(true);

    const body = { email, password };
    if (isSignup) {
      body.name = fullName.trim();
      body.monthlyIncomePaise = Math.round(Number(monthlyIncome) * 100);
    }

    try {
      const session = await apiRequest(`/api/auth/${mode}`, { method: "POST", body });
      onAuthenticated(session);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  function switchMode() {
    setMode(isSignup ? "login" : "signup");
    setError("");
    setNameError("");
  }

  return (
    <main className="auth-screen">
      <section className="auth-story">
        <a className="brand auth-brand" href="#home" aria-label="Paisa Path home">
          <span className="brand-mark"><Wallet size={19} aria-hidden="true" /></span>
          <span>Paisa<span className="brand-light">Path</span></span>
        </a>
        <div className="auth-story-copy">
          <p className="eyebrow">A CALMER WAY TO PLAN</p>
          <h1>Small steps.<br /><em>More control.</em></h1>
          <p>Make a simple plan for your household income, spending, and savings goals.</p>
          <div className="auth-promise"><ShieldCheck size={18} aria-hidden="true" /><span>Your financial data is private to your account.</span></div>
        </div>
        <p className="auth-story-foot">Built for everyday household decisions.</p>
      </section>

      <section className="auth-form-side" aria-labelledby="auth-title">
        <div className="auth-mobile-brand"><span className="brand-mark"><Wallet size={18} aria-hidden="true" /></span>Paisa<span>Path</span></div>
        <div className="auth-card">
          <p className="section-kicker">{isSignup ? "START HERE" : "YOUR HOUSEHOLD PLAN"}</p>
          <h2 id="auth-title">{isSignup ? "Create your account" : "Welcome back"}</h2>
          <p className="auth-intro">{isSignup ? "A few details to get your budget started." : "Sign in to see your saved budget and expenses."}</p>

          <form onSubmit={submit}>
            {isSignup && (
              <label className="auth-field">{t.fullName}
                <input
                  autoComplete="name"
                  aria-describedby={nameError ? "signup-name-error" : undefined}
                  aria-invalid={Boolean(nameError)}
                  maxLength="100"
                  onChange={(event) => { setFullName(event.target.value); setNameError(""); }}
                  onInvalid={(event) => { event.preventDefault(); setNameError(t.fullNameError); }}
                  placeholder={t.fullNamePlaceholder}
                  required
                  type="text"
                  value={fullName}
                />
                {nameError && <small className="auth-field-error" id="signup-name-error" role="alert">{nameError}</small>}
              </label>
            )}
            <label className="auth-field">Email address
              <input autoComplete="email" autoFocus onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" required type="email" value={email} />
            </label>
            {isSignup && (
              <label className="auth-field">Monthly household income
                <span className="auth-money-input"><span aria-hidden="true">₹</span><input min="0" onChange={(event) => setMonthlyIncome(event.target.value)} placeholder="e.g. 30000" required step="0.01" type="number" value={monthlyIncome} /></span>
              </label>
            )}
            <label className="auth-field">Password
              <input autoComplete={isSignup ? "new-password" : "current-password"} minLength={isSignup ? 10 : 1} onChange={(event) => setPassword(event.target.value)} placeholder={isSignup ? "At least 10 characters" : "Your password"} required type="password" value={password} />
            </label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="primary-button auth-submit" disabled={isSubmitting} type="submit">
              {isSubmitting ? "Please wait..." : isSignup ? "Create account" : "Sign in"}
              {!isSubmitting && <ArrowRight size={17} aria-hidden="true" />}
            </button>
          </form>

          <p className="auth-switch">{isSignup ? "Already have an account?" : "New to PaisaPath?"}
            <button onClick={switchMode} type="button">{isSignup ? "Sign in" : "Create account"}</button>
          </p>
          <p className="auth-disclaimer">For learning and planning, not financial advice.</p>
        </div>
      </section>
    </main>
  );
}

export default AuthPage;