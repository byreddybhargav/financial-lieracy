import { useEffect, useState } from "react";
import { Doughnut, Line } from "react-chartjs-2";
import {
  ArcElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip
} from "chart.js";
import {
  Activity,
  ArrowDownLeft,
  ArrowUpRight,
  BookOpen,
  CarFront,
  CircleHelp,
  CreditCard,
  Gauge,
  Home,
  Landmark,
  LayoutDashboard,
  LogOut,
  Plus,
  Pencil,
  ReceiptText,
  ShieldCheck,
  ShoppingBasket,
  Sparkles,
  Target,
  Wallet,
  X,
  Zap
} from "lucide-react";

import "./dashboard.css";
import AuthPage from "./AuthPage.jsx";
import { apiRequest, currentDate, currentMonth, toUiTransaction } from "./api.js";
import SchemesPage from "./SchemesPage.jsx";
import { getSavedLanguage, t_field, translations } from "./i18n.js";
import { getDisplayName, getNameInitials } from "./auth-utils.js";
import { formatCurrency, getNiceAxisMax } from "./money.js";

ChartJS.register(ArcElement, CategoryScale, Filler, LinearScale, LineElement, PointElement, Tooltip);

const categories = [
  { name: "Housing", color: "#26795c", icon: Home },
  { name: "Groceries", color: "#e4a43d", icon: ShoppingBasket },
  { name: "Transport", color: "#6687a0", icon: CarFront },
  { name: "Bills", color: "#d76f58", icon: Zap },
  { name: "Health", color: "#9276a7", icon: ShieldCheck },
  { name: "Other", color: "#8e9b91", icon: CreditCard }
];

const navigation = [
  { label: "Overview", href: "#overview", view: "overview", icon: LayoutDashboard },
  { label: "Spending", href: "#spending", view: "spending", icon: ReceiptText },
  { label: "Savings goal", href: "#savings", view: "savings", icon: Target },
  { label: "Govt Schemes", href: "#schemes", view: "schemes", icon: Landmark },
  { label: "50 / 30 / 20", href: "#rule", view: "rule", icon: Gauge }
];

function App() {
  const [language, setLanguage] = useState(getSavedLanguage);
  const [token, setToken] = useState(() => typeof window === "undefined" ? null : window.sessionStorage.getItem("paisaPathToken"));
  const [user, setUser] = useState(null);
  const [activeView, setActiveView] = useState(() => {
    if (typeof window === "undefined") return "overview";
    if (window.location.hash === "#schemes") return "schemes";
    if (window.location.hash === "#spending") return "spending";
    if (window.location.hash === "#savings") return "savings";
    if (window.location.hash === "#rule") return "rule";
    return "overview";
  });
  const [recommendedSchemes, setRecommendedSchemes] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [goals, setGoals] = useState([]);
  const [savingsTrend, setSavingsTrend] = useState([]);
  const [monthlyIncomePaise, setMonthlyIncomePaise] = useState(0);
  const [budgetLimits, setBudgetLimits] = useState({});
  const [isLoadingDashboard, setIsLoadingDashboard] = useState(false);
  const [dashboardError, setDashboardError] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSavingExpense, setIsSavingExpense] = useState(false);
  const [formError, setFormError] = useState("");
  const [goalModal, setGoalModal] = useState(null);
  const [goalName, setGoalName] = useState("");
  const [goalTarget, setGoalTarget] = useState("");
  const [goalDate, setGoalDate] = useState("");
  const [goalAmount, setGoalAmount] = useState("");
  const [goalError, setGoalError] = useState("");
  const [isSavingGoal, setIsSavingGoal] = useState(false);
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Groceries");
  const [note, setNote] = useState("");
  const [isNamePromptOpen, setIsNamePromptOpen] = useState(false);
  const [nameDraft, setNameDraft] = useState("");
  const [nameError, setNameError] = useState("");
  const [isSavingName, setIsSavingName] = useState(false);

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem("paisaPathLanguage", language);
  }, [language]);

  useEffect(() => {
    const isAnyModalOpen = isFormOpen || Boolean(goalModal) || isNamePromptOpen;
    if (!isAnyModalOpen) return undefined;

    const closeAllModals = () => {
      setIsFormOpen(false);
      setGoalModal(null);
      setIsNamePromptOpen(false);
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeAllModals();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("hashchange", closeAllModals);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("hashchange", closeAllModals);
    };
  }, [goalModal, isFormOpen, isNamePromptOpen]);

  useEffect(() => {
    if (!user || user.name?.trim()) return;
    setNameDraft("");
    setNameError("");
    setIsNamePromptOpen(true);
  }, [user?.id, user?.name]);

  useEffect(() => {
    const syncHashView = () => {
      const hash = window.location.hash;
      if (hash === "#schemes") setActiveView("schemes");
      else if (hash === "#spending") setActiveView("spending");
      else if (hash === "#savings") setActiveView("savings");
      else if (hash === "#rule") setActiveView("rule");
      else setActiveView("overview");
    };

    window.addEventListener("hashchange", syncHashView);
    return () => window.removeEventListener("hashchange", syncHashView);
  }, []);

  useEffect(() => {
    if (!token) return undefined;

    let cancelled = false;
    async function loadRecommendedSchemes() {
      try {
        const data = await apiRequest("/api/schemes/recommended", { token });
        if (!cancelled) setRecommendedSchemes(data.schemes || []);
      } catch (error) {
        if (!cancelled) setRecommendedSchemes([]);
      }
    }

    loadRecommendedSchemes();
    return () => { cancelled = true; };
  }, [token]);

  useEffect(() => {
    if (!token) return undefined;

    let cancelled = false;
    async function loadDashboard() {
      try {
        const data = await apiRequest(`/api/dashboard?month=${currentMonth()}`, { token });
        if (cancelled) return;

        setUser(data.user);
        setMonthlyIncomePaise(data.user.monthlyIncomePaise);
        setBudgetLimits(Object.fromEntries(data.budgets.map((budget) => [budget.category, budget.limitPaise])));
        setTransactions(data.transactions
          .filter((transaction) => transaction.type === "expense")
          .map(toUiTransaction));
        setGoals(data.goals);
        setSavingsTrend(data.savingsTrend);
        setDashboardError("");
      } catch (error) {
        if (cancelled) return;
        setDashboardError(error.message);
        if (error.status === 401) {
          window.sessionStorage.removeItem("paisaPathToken");
          setToken(null);
          setUser(null);
        }
      } finally {
        if (!cancelled) setIsLoadingDashboard(false);
      }
    }

    loadDashboard();
    return () => { cancelled = true; };
  }, [token]);

  const monthlyIncome = monthlyIncomePaise / 100;
  const totalSpent = transactions.reduce((total, transaction) => total + transaction.amount, 0);
  const moneyLeft = monthlyIncome - totalSpent;
  const topRecommendedSchemes = recommendedSchemes.slice(0, 3);
  const monthLabel = new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric", timeZone: "UTC" })
    .format(new Date(`${currentMonth()}-01T00:00:00Z`));
  // Recalculate these totals whenever an expense is added so the chart and bars stay in sync.
  const totalsByCategory = categories.map((item) => ({
    ...item,
    budget: (budgetLimits[item.name] || 0) / 100,
    spent: transactions
      .filter((transaction) => transaction.category === item.name)
      .reduce((total, transaction) => total + transaction.amount, 0)
  }));
  const expenseChartData = {
    labels: totalsByCategory.map((item) => item.name),
    datasets: [{
      data: totalsByCategory.map((item) => item.spent),
      backgroundColor: totalsByCategory.map((item) => item.color),
      borderWidth: 0,
      hoverOffset: 4
    }]
  };
  const savingsChartData = {
    labels: savingsTrend.map((point) => new Intl.DateTimeFormat("en-IN", { month: "short", timeZone: "UTC" })
      .format(new Date(`${point.month}-01T00:00:00Z`))),
    datasets: [{
      data: savingsTrend.map((point) => point.savedPaise / 100),
      borderColor: "#26795c",
      backgroundColor: "rgba(38, 121, 92, 0.12)",
      fill: true,
      tension: 0.35,
      pointRadius: 3,
      pointBackgroundColor: "#26795c"
    }]
  };
  const maxSavings = Math.max(0, ...savingsChartData.datasets[0].data);
  const hasSavingsData = maxSavings > 0;
  const savingsAxisMax = hasSavingsData ? getNiceAxisMax(maxSavings) : 1_000;
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { tooltip: { callbacks: { label: (context) => formatCurrency(context.raw) } } }
  };
  const lineOptions = {
    ...chartOptions,
    plugins: {
      ...chartOptions.plugins,
      tooltip: {
        callbacks: {
          title: () => "",
          label: (context) => `${context.label}: ${formatCurrency(context.raw)}`
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        min: 0,
        max: savingsAxisMax,
        border: { display: false },
        grid: { color: "#edf0ec" },
        ticks: {
          stepSize: hasSavingsData ? undefined : 250,
          count: hasSavingsData ? 5 : undefined,
          precision: 0,
          callback: (value) => formatCurrency(Math.round(Number(value)), { compact: true })
        }
      },
      x: {
        border: { display: false },
        grid: { display: false },
        ticks: { autoSkip: true, maxRotation: 0, minRotation: 0, maxTicksLimit: 6 }
      }
    }
  };

  function openView(view) {
    const nextHash = view === "schemes" ? "#schemes" : view === "spending" ? "#spending" : view === "savings" ? "#savings" : view === "rule" ? "#rule" : "#overview";
    setActiveView(view);
    window.location.hash = nextHash;
  }

  function signOut() {
    window.sessionStorage.removeItem("paisaPathToken");
    setToken(null);
    setUser(null);
    setTransactions([]);
    setMonthlyIncomePaise(0);
    setBudgetLimits({});
    setDashboardError("");
    setGoals([]);
    setSavingsTrend([]);
    setGoalModal(null);
    setIsNamePromptOpen(false);
    setActiveView("overview");
    window.location.hash = "#overview";
  }

  async function addExpense(event) {
    event.preventDefault();
    const parsedAmount = Number(amount);
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) return;

    setIsSavingExpense(true);
    setFormError("");
    try {
      const data = await apiRequest("/api/transactions", {
        token,
        method: "POST",
        body: {
          type: "expense",
          category,
          amountPaise: Math.round(parsedAmount * 100),
          note: note.trim(),
          transactionDate: currentDate()
        }
      });
      setTransactions((current) => [toUiTransaction(data.transaction), ...current]);
      setAmount("");
      setNote("");
      setIsFormOpen(false);
    } catch (error) {
      setFormError(error.message);
    } finally {
      setIsSavingExpense(false);
    }
  }

  async function saveGoal(event) {
    event.preventDefault();
    setIsSavingGoal(true);
    setGoalError("");

    try {
      const data = await apiRequest("/api/goals", {
        token,
        method: "POST",
        body: {
          name: goalName.trim(),
          targetPaise: Math.round(Number(goalTarget) * 100),
          targetDate: goalDate || null
        }
      });
      setGoals(data.goals);
      setGoalName("");
      setGoalTarget("");
      setGoalDate("");
      setGoalModal(null);
    } catch (error) {
      setGoalError(error.message);
    } finally {
      setIsSavingGoal(false);
    }
  }

  async function addGoalContribution(event) {
    event.preventDefault();
    if (goalModal?.type !== "contribute") return;

    setIsSavingGoal(true);
    setGoalError("");
    try {
      const data = await apiRequest(`/api/goals/${goalModal.goal.id}/contributions`, {
        token,
        method: "POST",
        body: { amountPaise: Math.round(Number(goalAmount) * 100) }
      });
      setGoals((current) => current.map((goal) => goal.id === data.goal.id ? data.goal : goal));
      setGoalAmount("");
      setGoalModal(null);
    } catch (error) {
      setGoalError(error.message);
    } finally {
      setIsSavingGoal(false);
    }
  }

  function handleAuthenticated(session) {
    setUser(session.user);
    window.sessionStorage.setItem("paisaPathToken", session.token);
    setToken(session.token);
    setIsLoadingDashboard(true);
  }

  async function saveProfileName(event) {
    event.preventDefault();
    setNameError("");
    setIsSavingName(true);
    try {
      const data = await apiRequest("/api/auth/me", {
        token,
        method: "PUT",
        body: { name: nameDraft.trim() }
      });
      setUser(data.user);
      setIsNamePromptOpen(false);
    } catch (requestError) {
      setNameError(requestError.message);
    } finally {
      setIsSavingName(false);
    }
  }

  if (!token) return <AuthPage onAuthenticated={handleAuthenticated} language={language} />;
  if (activeView === "schemes") {
    return <SchemesPage token={token} user={user} onBack={() => openView("overview")} language={language} onLanguageChange={setLanguage} />;
  }
  if (isLoadingDashboard) return <main className="loading-screen" role="status">Loading your household summary...</main>;

  const displayName = getDisplayName(user);
  const initials = getNameInitials(displayName);

  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Main navigation">
        <a className="brand" href="#overview" aria-label="Paisa Path home">
          <span className="brand-mark"><Wallet size={19} aria-hidden="true" /></span>
          <span>Paisa<span className="brand-light">Path</span></span>
        </a>
        <p className="sidebar-label">YOUR MONEY</p>
        <nav className="side-nav">
          {navigation.map(({ label, href, view, icon: Icon }, index) => (
            <a className={`nav-link ${activeView === view ? "is-active" : ""}`} href={href} key={label} onClick={(event) => { event.preventDefault(); openView(view); }}>
              <Icon size={18} aria-hidden="true" /><span>{label}</span>
              {view === "overview" && activeView === "overview" && <span className="nav-dot" aria-hidden="true" />}
            </a>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-note"><CircleHelp size={17} aria-hidden="true" /><p>Small steps make a stronger tomorrow.</p></div>
          <div className="profile-chip">
            <span className="avatar" aria-hidden="true">{initials}</span>
            <span className="profile-chip-info"><strong title={displayName}>{displayName}</strong><small>Household planner</small></span>
            <button
              className="sidebar-edit-button"
              onClick={() => { setNameDraft(user?.name || ""); setNameError(""); setIsNamePromptOpen(true); }}
              type="button"
              aria-label={translations[language].editName}
              title={translations[language].editName}
            ><Pencil size={14} aria-hidden="true" /></button>
          </div>
        </div>
      </aside>

      <main className="main-content" id="overview">
        <header className="topbar">
          <div className="breadcrumb"><span>My finances</span><span aria-hidden="true">/</span><strong>Overview</strong></div>
          <div className="topbar-right">
            <span className="demo-chip"><span aria-hidden="true" /> Private account</span>
            <span className="top-avatar" aria-label={displayName} title={displayName}>{initials}</span>
            <button className="signout-button" onClick={signOut} type="button" title="Sign out" aria-label="Sign out"><LogOut size={16} aria-hidden="true" /></button>
          </div>
        </header>

        <div className="page-wrap">
          <section className="welcome-row">
            <div>
              <p className="eyebrow">HOUSEHOLD OVERVIEW <span className="eyebrow-line" /></p>
              <h1>Your money, <em>in view.</em></h1>
              <p className="welcome-copy">A clear look at what came in, what went out, and what you can plan next.</p>
            </div>
            <button className="primary-button" onClick={() => setIsFormOpen(true)} type="button"><Plus size={18} aria-hidden="true" /> Add expense</button>
          </section>

          {dashboardError && <p className="api-error" role="alert">{dashboardError}</p>}

          {topRecommendedSchemes.length > 0 && (
            <section className="schemes-overview" aria-label="Recommended government schemes">
              <div className="scheme-summary-card large">
                <div className="summary-title-group">
                  <Landmark size={18} aria-hidden="true" />
                  <div>
                    <p className="section-kicker">{translations[language].overviewSchemes}</p>
                    <h2>{translations[language].recommendedSchemes}</h2>
                  </div>
                </div>
                <button className="text-button" onClick={() => openView("schemes")} type="button">{translations[language].viewAll}</button>
              </div>

              <div className="recommended-list" style={{ marginTop: "12px" }}>
                {topRecommendedSchemes.map((scheme) => (
                  <button key={scheme.id} className="mini-scheme-link" onClick={() => openView("schemes")} type="button">
                    <span>{t_field(scheme.name, language, scheme.id, "name")}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </button>
                ))}
              </div>
            </section>
          )}

          <section className="summary-grid" aria-label={`${monthLabel} summary`}>
            <article className="summary-card income-card">
              <span className="summary-icon"><ArrowDownLeft size={18} aria-hidden="true" /></span>
              <p>Monthly income</p><strong>{formatCurrency(monthlyIncome)}</strong>
              <small><span className="status-dot green-dot" /> Planned income</small>
            </article>
            <article className="summary-card spending-card">
              <span className="summary-icon"><ArrowUpRight size={18} aria-hidden="true" /></span>
              <p>Spent this month</p><strong>{formatCurrency(totalSpent)}</strong>
              <small>Across {categories.length} categories</small>
            </article>
            <article className="summary-card left-card">
              <span className="summary-icon"><Wallet size={18} aria-hidden="true" /></span>
              <p>Left after spending</p><strong>{formatCurrency(moneyLeft)}</strong>
              <small>Plan the rest with care</small>
            </article>
            <article className="health-card">
              <div className="health-heading"><span>Example check-in</span><Activity size={17} aria-hidden="true" /></div>
              <div className="health-score"><strong>76</strong><span>/ 100</span><span className="health-label">Good start</span></div>
              <div className="health-track" role="img" aria-label="Financial health score: 76 out of 100"><span /></div>
              <small>Illustrative score only.</small>
            </article>
          </section>

          <section className="dashboard-grid" id="spending">
            <article className="panel expense-panel">
              <div className="panel-heading"><div><p className="section-kicker">{monthLabel.toUpperCase()}</p><h2>Where it went</h2></div>
                <button className="icon-button" type="button" aria-label="Expense chart information" title="Sample expenses for this month"><CircleHelp size={18} aria-hidden="true" /></button>
              </div>
              <div className="expense-content">
                <div className="donut-wrap" role="img" aria-label={`Expense breakdown, total ${formatCurrency(totalSpent)}`}>
                  <Doughnut data={expenseChartData} options={{ ...chartOptions, cutout: "76%", plugins: { ...chartOptions.plugins, legend: { display: false } } }} />
                  <div className="donut-center"><strong>{formatCurrency(totalSpent)}</strong><span>total spent</span></div>
                </div>
                <ul className="legend-list" aria-label="Spending by category">
                  {totalsByCategory.filter((item) => item.spent > 0).map((item) => (
                    <li key={item.name}><span className="legend-name"><i style={{ backgroundColor: item.color }} />{item.name}</span><strong>{formatCurrency(item.spent)}</strong></li>
                  ))}
                </ul>
              </div>
              <div className="panel-footnote"><span className="footnote-mark" /> Expenses are saved to this account.</div>
            </article>

            <article className="panel budget-panel">
              <div className="panel-heading"><div><p className="section-kicker">PLAN VS ACTUAL</p><h2>Category budgets</h2></div><span className="month-tag">This month</span></div>
              <div className="budget-list">
                {totalsByCategory.map((item) => {
                  const percentage = Math.min(100, Math.round((item.spent / item.budget) * 100));
                  const Icon = item.icon;
                  return (
                    <div className="budget-row" key={item.name}>
                      <div className="budget-row-top"><span className="budget-name"><span className="category-icon" style={{ color: item.color }}><Icon size={15} aria-hidden="true" /></span>{item.name}</span>
                        <span className="budget-amount">{formatCurrency(item.spent)} <small>/ {formatCurrency(item.budget)}</small></span>
                      </div>
                      <div className="budget-track" role="progressbar" aria-label={`${item.name} budget used`} aria-valuenow={percentage} aria-valuemin="0" aria-valuemax="100"><span style={{ width: `${percentage}%`, backgroundColor: item.color }} /></div>
                    </div>
                  );
                })}
              </div>
              <div className="budget-total"><span>Monthly category limits</span><strong>{formatCurrency(totalsByCategory.reduce((sum, item) => sum + item.budget, 0))}</strong></div>
            </article>
          </section>

          <section className="lower-grid">
            <article className="panel savings-panel" id="savings">
              <div className="panel-heading">
                <div><p className="section-kicker">YOUR NEXT MILESTONE</p><h2>Savings goals</h2></div>
                <button className="text-button" onClick={() => { setGoalError(""); setGoalModal({ type: "create" }); }} type="button"><Plus size={16} aria-hidden="true" /> Add goal</button>
              </div>
              {goals.length === 0 ? (
                <div className="goal-empty">
                  <span className="goal-icon"><Target size={19} aria-hidden="true" /></span>
                  <p>No savings goals yet.</p>
                  <small>Start with an emergency fund, education, or another priority.</small>
                  <button className="text-button" onClick={() => { setGoalError(""); setGoalModal({ type: "create" }); }} type="button"><Plus size={15} aria-hidden="true" /> Create your first goal</button>
                </div>
              ) : (
                <div className="goal-list">
                  {goals.map((goal) => {
                    const progress = Math.min(100, Math.round((goal.savedPaise / goal.targetPaise) * 100));
                    const remainingPaise = Math.max(0, goal.targetPaise - goal.savedPaise);
                    const monthsLeft = goal.targetDate
                      ? Math.max(1, Math.ceil((new Date(`${goal.targetDate}T00:00:00Z`) - new Date()) / (30 * 24 * 60 * 60 * 1000)))
                      : 6;
                    const monthlySuggestion = remainingPaise === 0 ? 0 : Math.ceil(remainingPaise / monthsLeft) / 100;

                    return (
                      <div className="goal-entry" key={goal.id}>
                        <div className="goal-entry-heading"><strong>{goal.name}</strong><span>{progress}%</span></div>
                        <div className="goal-amounts"><strong>{formatCurrency(goal.savedPaise / 100)}</strong><span>of {formatCurrency(goal.targetPaise / 100)}</span></div>
                        <div className="goal-track" role="progressbar" aria-label={`${goal.name} savings progress`} aria-valuenow={progress} aria-valuemin="0" aria-valuemax="100"><span style={{ width: `${progress}%` }} /></div>
                        <div className="goal-entry-foot"><span>{goal.targetDate ? `Target ${new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(new Date(`${goal.targetDate}T00:00:00Z`))}` : "No target date"}</span>
                          <button className="text-button" onClick={() => { setGoalAmount(""); setGoalError(""); setGoalModal({ type: "contribute", goal }); }} type="button">Add savings</button>
                        </div>
                        {remainingPaise > 0 && <p className="goal-hint"><Sparkles size={14} aria-hidden="true" /><span>About <strong>{formatCurrency(monthlySuggestion)}</strong> a month to reach this goal{goal.targetDate ? " by your target date" : " in 6 months"}.</span></p>}
                      </div>
                    );
                  })}
                </div>
              )}
              <div className="savings-chart-head"><span>Total saved to goals</span><span>Last 6 months</span></div>
              <div className="line-chart" role="img" aria-label="Cumulative savings contributions over the last six months"><Line data={savingsChartData} options={lineOptions} /></div>
            </article>

            <article className="panel rule-panel" id="rule">
              <div className="panel-heading"><div><p className="section-kicker">A SIMPLE STARTING POINT</p><h2>50 / 30 / 20 guide</h2></div><span className="rule-icon"><BookOpen size={18} aria-hidden="true" /></span></div>
              <p className="rule-copy">A flexible guide for planning monthly income. Adjust it to fit your household.</p>
              <div className="rule-bar" role="img" aria-label="Suggested split: 50 percent needs, 30 percent wants, 20 percent savings"><span className="rule-needs" /><span className="rule-wants" /><span className="rule-savings" /></div>
              <div className="rule-legend">
                <div><i className="rule-needs-dot" /><span><strong>50%</strong><small>Needs</small></span><b>{formatCurrency(monthlyIncome * 0.5)}</b></div>
                <div><i className="rule-wants-dot" /><span><strong>30%</strong><small>Wants</small></span><b>{formatCurrency(monthlyIncome * 0.3)}</b></div>
                <div><i className="rule-savings-dot" /><span><strong>20%</strong><small>Savings</small></span><b>{formatCurrency(monthlyIncome * 0.2)}</b></div>
              </div>
              <p className="rule-disclaimer">A suggestion, not a strict rule. Essentials may cost more in some households.</p>
            </article>
          </section>

          <section className="panel activity-panel" id="activity">
            <div className="panel-heading"><div><p className="section-kicker">RECENT ACTIVITY</p><h2>Your latest expenses</h2></div>
              <button className="text-button" onClick={() => setIsFormOpen(true)} type="button"><Plus size={16} aria-hidden="true" /> Add expense</button>
            </div>
            <ul className="transaction-list">
              {transactions.slice(0, 5).map((transaction) => {
                const item = categories.find((entry) => entry.name === transaction.category) || categories[categories.length - 1];
                const Icon = item.icon;
                return (
                  <li className="transaction-row" key={transaction.id}>
                    <span className="transaction-icon" style={{ color: item.color, backgroundColor: `${item.color}16` }}><Icon size={17} aria-hidden="true" /></span>
                    <span className="transaction-label"><strong>{transaction.title}</strong><small>{transaction.category} <span>·</span> {transaction.date}</small></span>
                    <strong className="transaction-amount">−{formatCurrency(transaction.amount)}</strong>
                  </li>
                );
              })}
            </ul>
          </section>

          <footer className="page-footer">
            <span><ShieldCheck size={15} aria-hidden="true" /> Your privacy matters. Never share bank passwords or UPI PINs.</span>
            <span>For learning and planning, not financial advice.</span>
          </footer>
        </div>
      </main>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        {navigation.map(({ label, href, view, icon: Icon }, index) => (
          <a className={activeView === view ? "is-active" : ""} href={href} key={label} onClick={(event) => { event.preventDefault(); openView(view); }}><Icon size={19} aria-hidden="true" /><span>{label}</span></a>
        ))}
      </nav>

      {isFormOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setIsFormOpen(false)}>
          <section className="expense-dialog" role="dialog" aria-modal="true" aria-labelledby="expense-title">
            <div className="dialog-heading"><div><p className="section-kicker">{monthLabel.toUpperCase()}</p><h2 id="expense-title">Add an expense</h2></div>
              <button className="icon-button" type="button" aria-label="Close form" onClick={() => setIsFormOpen(false)}><X size={19} aria-hidden="true" /></button>
            </div>
            <div className="modal-body">
              <form onSubmit={addExpense}>
                <label className="form-field">Amount in rupees
                  <span className="amount-input"><span aria-hidden="true">₹</span><input autoFocus min="0.01" onChange={(event) => setAmount(event.target.value)} placeholder="0" required step="0.01" type="number" value={amount} /></span>
                </label>
                <label className="form-field">Category
                  <select onChange={(event) => setCategory(event.target.value)} value={category}>{categories.map((item) => <option key={item.name}>{item.name}</option>)}</select>
                </label>
                <label className="form-field">What was it for? <span className="optional-label">Optional</span>
                  <input maxLength="48" onChange={(event) => setNote(event.target.value)} placeholder="e.g. Weekly groceries" value={note} />
                </label>
                <p className="form-note">This expense will be saved to your account.</p>
                {formError && <p className="form-error" role="alert">{formError}</p>}
                <button className="primary-button dialog-submit" disabled={isSavingExpense} type="submit"><Plus size={17} aria-hidden="true" /> {isSavingExpense ? "Saving..." : "Save expense"}</button>
              </form>
            </div>
          </section>
        </div>
      )}
      {goalModal?.type === "create" && (
        <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setGoalModal(null)}>
          <section className="expense-dialog" role="dialog" aria-modal="true" aria-labelledby="goal-title">
            <div className="dialog-heading"><div><p className="section-kicker">A PLAN YOU CAN GROW</p><h2 id="goal-title">Create a savings goal</h2></div>
              <button className="icon-button" type="button" aria-label="Close form" onClick={() => setGoalModal(null)}><X size={19} aria-hidden="true" /></button>
            </div>
            <div className="modal-body">
              <form onSubmit={saveGoal}>
                <label className="form-field">Goal name
                  <input autoFocus maxLength="60" onChange={(event) => setGoalName(event.target.value)} placeholder="e.g. Emergency fund" required value={goalName} />
                </label>
                <label className="form-field">Target amount in rupees
                  <span className="amount-input"><span aria-hidden="true">₹</span><input min="0.01" onChange={(event) => setGoalTarget(event.target.value)} placeholder="0" required step="0.01" type="number" value={goalTarget} /></span>
                </label>
                <label className="form-field">Target date <span className="optional-label">Optional</span>
                  <input onChange={(event) => setGoalDate(event.target.value)} type="date" value={goalDate} />
                </label>
                {goalError && <p className="form-error" role="alert">{goalError}</p>}
                <button className="primary-button dialog-submit" disabled={isSavingGoal} type="submit"><Plus size={17} aria-hidden="true" /> {isSavingGoal ? "Saving..." : "Create goal"}</button>
              </form>
            </div>
          </section>
        </div>
      )}
      {goalModal?.type === "contribute" && (
        <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setGoalModal(null)}>
          <section className="expense-dialog" role="dialog" aria-modal="true" aria-labelledby="contribution-title">
            <div className="dialog-heading"><div><p className="section-kicker">{goalModal.goal.name.toUpperCase()}</p><h2 id="contribution-title">Add to this goal</h2></div>
              <button className="icon-button" type="button" aria-label="Close form" onClick={() => setGoalModal(null)}><X size={19} aria-hidden="true" /></button>
            </div>
            <div className="modal-body">
              <form onSubmit={addGoalContribution}>
                <label className="form-field">Amount in rupees
                  <span className="amount-input"><span aria-hidden="true">₹</span><input autoFocus min="0.01" onChange={(event) => setGoalAmount(event.target.value)} placeholder="0" required step="0.01" type="number" value={goalAmount} /></span>
                </label>
                {goalError && <p className="form-error" role="alert">{goalError}</p>}
                <button className="primary-button dialog-submit" disabled={isSavingGoal} type="submit"><Plus size={17} aria-hidden="true" /> {isSavingGoal ? "Saving..." : "Add savings"}</button>
              </form>
            </div>
          </section>
        </div>
      )}
      {isNamePromptOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && !user?.name && setIsNamePromptOpen(false)}>
          <section className="expense-dialog" role="dialog" aria-modal="true" aria-labelledby="profile-name-title">
            <div className="dialog-heading">
              <div><p className="section-kicker">PaisaPath</p><h2 id="profile-name-title">{translations[language].askName}</h2></div>
              {user?.name && <button className="icon-button" type="button" aria-label={translations[language].cancel} onClick={() => setIsNamePromptOpen(false)}><X size={19} aria-hidden="true" /></button>}
            </div>
            <div className="modal-body">
              <form onSubmit={saveProfileName}>
                <label className="form-field">{translations[language].fullName}
                  <input
                    autoFocus
                    autoComplete="name"
                    maxLength="100"
                    onChange={(event) => { setNameDraft(event.target.value); setNameError(""); }}
                    placeholder={translations[language].fullNamePlaceholder}
                    required
                    value={nameDraft}
                  />
                </label>
                {nameError && <p className="form-error" role="alert">{nameError}</p>}
                <button className="primary-button dialog-submit" disabled={isSavingName} type="submit">{isSavingName ? "..." : translations[language].saveName}</button>
                {!user?.name && <button className="text-button" onClick={() => setIsNamePromptOpen(false)} type="button">{translations[language].notNow}</button>}
              </form>
            </div>
          </section>
        </div>
      )}
      <p className="sr-only" aria-live="polite">Spent this month: {formatCurrency(totalSpent)}. Remaining: {formatCurrency(moneyLeft)}.</p>
    </div>
  );
}

export default App;