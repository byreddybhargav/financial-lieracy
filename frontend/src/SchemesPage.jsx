import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Bookmark,
  BookmarkCheck,
  BriefcaseBusiness,
  Building2,
  Filter,
  HeartPulse,
  Landmark,
  Search,
  ShieldCheck,
  Sparkles,
  UserRound,
  X
} from "lucide-react";

import { apiRequest } from "./api.js";
import { t_field, translations } from "./i18n.js";

const categoryOptions = ["All", "Savings", "Insurance", "Pension", "Loan", "Health"];
const genderOptions = ["All", "Female", "Male", "Other"];
const occupationOptions = ["All", "Salaried", "Self-employed", "Student", "Farmer", "Business owner", "Retired", "Street vendor"];

function normalize(value) {
  return String(value || "").toLowerCase().trim();
}

function getSchemeStatus(scheme, filters, userIncome) {
  const minimumAge = Number.isFinite(scheme.eligibility?.minAge) ? scheme.eligibility.minAge : null;
  const maximumAge = Number.isFinite(scheme.eligibility?.maxAge) ? scheme.eligibility.maxAge : null;
  const maxIncomeValue = scheme.eligibility?.maxIncome;
  const incomeNumber = Number(filters.monthlyIncome || userIncome || 0);
  const ageNumber = Number(filters.age || 30);
  const targetGender = filters.gender && filters.gender !== "All" ? normalize(filters.gender) : null;
  const targetOccupation = filters.occupation && filters.occupation !== "All" ? normalize(filters.occupation) : null;

  if (minimumAge !== null && ageNumber < minimumAge) return "Not eligible";
  if (maximumAge !== null && ageNumber > maximumAge) return "Not eligible";

  if (maxIncomeValue && maxIncomeValue !== "check the official site for the latest value") {
    const cleaned = Number(String(maxIncomeValue).replace(/[^\d.]/g, ""));
    if (Number.isFinite(cleaned) && incomeNumber > cleaned) return "Not eligible";
  }

  if (targetGender) {
    const allowedGender = normalize(scheme.eligibility?.gender || "All");
    if (allowedGender !== "all" && !allowedGender.includes(targetGender)) return "Not eligible";
  }

  if (targetOccupation) {
    const occupationList = (scheme.eligibility?.occupation || []).map((item) => normalize(item));
    if (!occupationList.includes("all") && !occupationList.some((item) => item.includes(targetOccupation))) {
      return "Not eligible";
    }
  }

  if (!filters.age && !filters.monthlyIncome && !targetGender && !targetOccupation) {
    return "May be eligible";
  }

  return "Eligible";
}

export default function SchemesPage({ token, user, onBack, language, onLanguageChange }) {
  const [schemes, setSchemes] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const [savedSchemeIds, setSavedSchemeIds] = useState(new Set());
  const [activeTab, setActiveTab] = useState("all");
  const [hasLoaded, setHasLoaded] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [error, setError] = useState("");
  const [useProfileFilters, setUseProfileFilters] = useState(true);

  useEffect(() => {
    if (!selectedScheme) return undefined;

    const closeScheme = () => setSelectedScheme(null);
    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeScheme();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("hashchange", closeScheme);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("hashchange", closeScheme);
    };
  }, [selectedScheme]);
  const [filters, setFilters] = useState({
    search: "",
    category: "All",
    age: "",
    monthlyIncome: "",
    gender: "All",
    occupation: "All"
  });

  const t = translations[language] || translations.en;

  function getLocalizedOption(group, key, fieldName, schemeId = "shared") {
    const localized = Object.fromEntries(
      ["en", "hi", "kn"].map((lang) => [lang, translations[lang][group]?.[key]])
    );
    return t_field(localized, language, schemeId, fieldName);
  }

  function getOccupationLabels(scheme) {
    const localized = scheme.eligibility?.occupationText || { en: scheme.eligibility?.occupation || [] };
    const value = t_field(localized, language, scheme.id, "eligibility.occupationText");
    return Array.isArray(value) ? value : [value];
  }

  function getListField(value, scheme, fieldName) {
    const translated = t_field(value, language, scheme.id, fieldName);
    return Array.isArray(translated) ? translated : [translated];
  }

  function getGenderLabel(scheme) {
    const genderText = scheme.eligibility?.genderText || {
      en: translations.en.genders[scheme.eligibility?.gender] || scheme.eligibility?.gender
    };
    return t_field(genderText, language, scheme.id, "eligibility.genderText");
  }

  function getIncomeLabel(scheme) {
    const incomeNote = scheme.eligibility?.incomeNote || { en: translations.en.incomeNotListed };
    return t_field(incomeNote, language, scheme.id, "eligibility.incomeNote");
  }

  useEffect(() => {
    const baseIncome = user?.monthlyIncomePaise ? Math.round(user.monthlyIncomePaise / 100) : "";
    setFilters((current) => ({
      ...current,
      monthlyIncome: useProfileFilters && baseIncome ? String(baseIncome) : current.monthlyIncome
    }));
  }, [user, useProfileFilters]);

  async function refreshSchemes() {
    if (!token) return;

    const params = new URLSearchParams();
    if (filters.search) params.set("search", filters.search);
    if (filters.category !== "All") params.set("category", filters.category);
    if (filters.age) params.set("age", String(filters.age));
    if (filters.monthlyIncome) params.set("monthlyIncome", String(filters.monthlyIncome));
    if (filters.gender !== "All") params.set("gender", filters.gender);
    if (filters.occupation !== "All") params.set("occupation", filters.occupation);

    try {
      const data = await apiRequest(`/api/schemes${params.toString() ? `?${params.toString()}` : ""}`, { token });
      setSchemes(data.schemes || []);
      setSavedSchemeIds(new Set(data.savedSchemeIds || []));
      setError("");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setHasLoaded(true);
    }
  }

  async function refreshRecommended() {
    if (!token) return;

    try {
      const data = await apiRequest("/api/schemes/recommended", { token });
      setRecommended(data.schemes || []);
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  useEffect(() => {
    refreshSchemes();
    refreshRecommended();
  }, [token, filters, useProfileFilters]);

  async function toggleSavedScheme(schemeId) {
    setIsSaving(true);
    try {
      const isSaved = savedSchemeIds.has(schemeId);
      const method = isSaved ? "DELETE" : "POST";
      await apiRequest(`/api/schemes/${schemeId}/save`, { token, method });
      setSavedSchemeIds((current) => {
        const next = new Set(current);
        if (isSaved) next.delete(schemeId);
        else next.add(schemeId);
        return next;
      });
      if (selectedScheme?.id === schemeId) {
        setSelectedScheme((current) => ({ ...current, saved: !isSaved }));
      }
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSaving(false);
    }
  }

  async function openScheme(schemeId) {
    try {
      const data = await apiRequest(`/api/schemes/${schemeId}`, { token });
      setSelectedScheme({ ...data.scheme, saved: data.saved });
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  function clearFilters() {
    setUseProfileFilters(false);
    setFilters({
      search: "",
      category: "All",
      age: "",
      monthlyIncome: "",
      gender: "All",
      occupation: "All"
    });
  }

  const visibleSchemes = activeTab === "saved"
    ? schemes.filter((scheme) => savedSchemeIds.has(scheme.id))
    : schemes;

  const showEmpty = hasLoaded && visibleSchemes.length === 0;

  return (
    <div className="schemes-page">
      <header className="schemes-header">
        <div>
          <p className="section-kicker">{t.recommended}</p>
          <h1>{t.title}</h1>
        </div>
        <div className="schemes-header-actions">
          <div className="language-toggle" aria-label="Language selector">
            <button className={language === "en" ? "lang-button active" : "lang-button"} onClick={() => onLanguageChange("en")} type="button">EN</button>
            <button className={language === "hi" ? "lang-button active" : "lang-button"} onClick={() => onLanguageChange("hi")} type="button">हिं</button>
            <button className={language === "kn" ? "lang-button active" : "lang-button"} onClick={() => onLanguageChange("kn")} type="button">ಕನ</button>
          </div>
          <button className="text-button" onClick={onBack} type="button">← Back</button>
        </div>
      </header>

      <section className="schemes-overview">
        <div className="scheme-summary-card large">
          <div>
            <p className="section-kicker">{t.title}</p>
            <h2>{t.subtitle}</h2>
          </div>
          <button
            className="primary-button"
            onClick={() => setUseProfileFilters((current) => !current)}
            type="button"
          >
            <Sparkles size={16} /> {t.schemesForMe}
          </button>
        </div>
      </section>

      <section className="scheme-filter-panel">
        <div className="filter-row">
          <label className="filter-search">
            <Search size={15} />
            <input
              value={filters.search}
              onChange={(event) => setFilters((current) => ({ ...current, search: event.target.value }))}
              placeholder={t.searchPlaceholder}
              type="search"
            />
          </label>

          <button className="secondary-button" onClick={clearFilters} type="button">
            <Filter size={15} /> {t.clearFilters}
          </button>
        </div>

        <div className="filter-grid">
          <label className="form-field">
            <span>{t.category}</span>
            <select
              value={filters.category}
              onChange={(event) => setFilters((current) => ({ ...current, category: event.target.value }))}
            >
              {categoryOptions.map((category) => (
                <option key={category} value={category}>{getLocalizedOption("categories", category, `category.${category}`)}</option>
              ))}
            </select>
          </label>

          <label className="form-field">
            <span>{t.age}</span>
            <input
              min="0"
              max="120"
              onChange={(event) => setFilters((current) => ({ ...current, age: event.target.value }))}
              placeholder="28"
              type="number"
              value={filters.age}
            />
          </label>

          <label className="form-field">
            <span>{t.monthlyIncome}</span>
            <input
              min="0"
              onChange={(event) => setFilters((current) => ({ ...current, monthlyIncome: event.target.value }))}
              placeholder="25000"
              type="number"
              value={filters.monthlyIncome}
            />
          </label>

          <label className="form-field">
            <span>{t.gender}</span>
            <select
              value={filters.gender}
              onChange={(event) => setFilters((current) => ({ ...current, gender: event.target.value }))}
            >
              {genderOptions.map((gender) => (
                <option key={gender} value={gender}>{getLocalizedOption("genders", gender, `gender.${gender}`)}</option>
              ))}
            </select>
          </label>

          <label className="form-field">
            <span>{t.occupation}</span>
            <select
              value={filters.occupation}
              onChange={(event) => setFilters((current) => ({ ...current, occupation: event.target.value }))}
            >
              {occupationOptions.map((occupation) => (
                <option key={occupation} value={occupation}>{getLocalizedOption("occupations", occupation, `occupation.${occupation}`)}</option>
              ))}
            </select>
          </label>
        </div>
      </section>

      <section className="recommended-row">
        <div className="scheme-summary-card">
          <div className="summary-title-group">
            <Building2 size={18} />
            <div>
              <p className="section-kicker">{t.recommended}</p>
              <h3>{t.recommendedMatches}</h3>
            </div>
          </div>
          <div className="recommended-list">
            {recommended.map((scheme) => (
              <button key={scheme.id} className="mini-scheme-link" onClick={() => openScheme(scheme.id)} type="button">
                <span>{t_field(scheme.name, language, scheme.id, "name")}</span>
                <ArrowUpRight size={14} />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="scheme-list-panel">
        <div className="panel-tabs">
          <button
            className={activeTab === "all" ? "tab-button active" : "tab-button"}
            onClick={() => setActiveTab("all")}
            type="button"
          >
            {t.allSchemes}
          </button>
          <button
            className={activeTab === "saved" ? "tab-button active" : "tab-button"}
            onClick={() => setActiveTab("saved")}
            type="button"
          >
            {t.savedSchemes}
          </button>
        </div>

        {error && <p className="api-error">{error}</p>}

        {!hasLoaded ? (
          <div className="empty-state">
            <ShieldCheck size={18} />
            <p>{t.loading}</p>
          </div>
        ) : showEmpty ? (
          <div className="empty-state">
            <Search size={18} />
            <p>{t.emptyTitle}</p>
            <small>{t.emptyText}</small>
          </div>
        ) : (
          <div className="scheme-card-grid">
            {visibleSchemes.map((scheme) => {
              const status = getSchemeStatus(scheme, filters, user?.monthlyIncomePaise ? user.monthlyIncomePaise / 100 : 0);
              const isSaved = savedSchemeIds.has(scheme.id);

              return (
                <article className="scheme-card" key={scheme.id}>
                  <div className="scheme-card-top">
                    <span className="scheme-category">{getLocalizedOption("categories", scheme.category, "category", scheme.id)}</span>
                    <button
                      aria-label={isSaved ? "Remove saved scheme" : "Save scheme"}
                      className={isSaved ? "bookmark-button saved" : "bookmark-button"}
                      disabled={isSaving}
                      onClick={() => toggleSavedScheme(scheme.id)}
                      type="button"
                    >
                      {isSaved ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
                    </button>
                  </div>

                  <div className="scheme-card-body">
                    <h3>{t_field(scheme.name, language, scheme.id, "name")}</h3>
                    <p>{t_field(scheme.shortDescription, language, scheme.id, "shortDescription")}</p>
                  </div>

                  <div className="scheme-meta-row">
                    <span className={`status-tag ${status.toLowerCase().replace(/\s+/g, "-")}`}>
                      {getLocalizedOption("statuses", status, "eligibility.status", scheme.id)}
                    </span>
                    <button className="text-button" onClick={() => openScheme(scheme.id)} type="button">
                      {t.details}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <footer className="scheme-footer-note">
        <ShieldCheck size={14} />
        <span>{t.footerNote}</span>
      </footer>

      {selectedScheme && (
        <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setSelectedScheme(null)}>
          <section className="expense-dialog scheme-detail-modal" role="dialog" aria-modal="true" aria-labelledby="scheme-detail-title">
            <div className="dialog-heading sticky-dialog-header">
              <div>
                <p className="section-kicker">{getLocalizedOption("categories", selectedScheme.category, "category", selectedScheme.id)}</p>
                <h2 id="scheme-detail-title">{t_field(selectedScheme.name, language, selectedScheme.id, "name")}</h2>
              </div>
              <button className="icon-button" onClick={() => setSelectedScheme(null)} type="button" aria-label="Close scheme details">
                <X size={18} />
              </button>
            </div>

            <div className="modal-body scheme-detail-scroll">
              <div className="scheme-detail-content">
                <div className="detail-summary-row">
                  <span className="scheme-category">{getLocalizedOption("categories", selectedScheme.category, "category", selectedScheme.id)}</span>
                  <button
                    className={selectedScheme.saved ? "bookmark-button saved" : "bookmark-button"}
                    disabled={isSaving}
                    onClick={() => toggleSavedScheme(selectedScheme.id)}
                    type="button"
                  >
                    {selectedScheme.saved ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
                    {selectedScheme.saved ? t.saved : t.save}
                  </button>
                </div>

                <p className="scheme-detail-copy">{t_field(selectedScheme.shortDescription, language, selectedScheme.id, "shortDescription")}</p>

                <div className="detail-section">
                  <h3>{t.benefits}</h3>
                  <ul>
                    {getListField(selectedScheme.benefits, selectedScheme, "benefits").map((benefit) => (
                      <li key={benefit}>{benefit}</li>
                    ))}
                  </ul>
                </div>

                <div className="detail-section">
                  <h3>{t.eligibility}</h3>
                  <ul>
                    <li><strong>{t.ageLabel}</strong> {selectedScheme.eligibility.minAge ?? t.any} – {selectedScheme.eligibility.maxAge ?? t.noUpperLimit}</li>
                    <li><strong>{t.incomeLabel}</strong> {getIncomeLabel(selectedScheme)}</li>
                    <li><strong>{t.genderLabel}</strong> {getGenderLabel(selectedScheme)}</li>
                    <li><strong>{t.occupationLabel}</strong> {getOccupationLabels(selectedScheme).join(", ")}</li>
                  </ul>
                </div>

                <div className="detail-section">
                  <h3>{t.documents}</h3>
                  <ul>
                    {getListField(selectedScheme.documentsRequired, selectedScheme, "documentsRequired").map((document) => (
                      <li key={document}>{document}</li>
                    ))}
                  </ul>
                </div>

                <div className="detail-section">
                  <h3>{t.howToApply}</h3>
                  <ol>
                    {getListField(selectedScheme.howToApply, selectedScheme, "howToApply").map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>

                <div className="detail-actions sticky-detail-footer">
                  <a className="primary-button external-button" href={selectedScheme.officialLink} rel="noopener noreferrer" target="_blank">
                    {t.officialWebsite}
                  </a>
                  <div className="detail-link-meta">
                    <small>{t.linkLastChecked} {selectedScheme.lastVerified || "Not recorded"}</small>
                    <small>{t.linkFallbackNote}</small>
                    <a className="secondary-link" href="https://www.india.gov.in/" rel="noopener noreferrer" target="_blank">{t.searchIndia}</a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

    </div>
  );
}
