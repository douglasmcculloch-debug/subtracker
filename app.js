/* ==========================================================
   SubTracker — Family Subscription Manager (Supabase Cloud)
   Protected by Supabase Auth & Postgres Row-Level Security
   ========================================================== */

(() => {
  const SUPABASE_URL = "https://cvopvvxnvmxglxhoesyu.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_TBQ9n1PtCRDtX2vtnHt1AQ_y_4U3JkK";
  const THEME_KEY = "subTracker.theme.v1";

  const sb = window.supabase
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
    : null;

  const ICONS = {
    all: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"></rect><rect x="14" y="3" width="7" height="7" rx="1.5"></rect><rect x="14" y="14" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect></svg>`,
    tv: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="15" rx="2" ry="2"></rect><polyline points="17 2 12 7 7 2"></polyline></svg>`,
    monitor: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>`,
    wifi: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"></path><path d="M1.42 9a16 16 0 0 1 21.16 0"></path><path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path><line x1="12" y1="20" x2="12.01" y2="20"></line></svg>`,
    news: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"></path><path d="M18 14h-8"></path><path d="M15 18h-5"></path><path d="M10 6h8v4h-8V6Z"></path></svg>`,
    book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>`,
    music: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>`,
    cloud: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path></svg>`,
    fitness: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>`,
    gaming: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="4"></rect><line x1="6" y1="12" x2="10" y2="12"></line><line x1="8" y1="10" x2="8" y2="14"></line><circle cx="15" cy="11" r="1"></circle><circle cx="17" cy="13" r="1"></circle></svg>`,
    calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>`,
    eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`,
    eyeOff: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`
  };

  const CATEGORIES = [
    { name: "Streaming", icon: ICONS.tv,      bg: "#eff6ff", fg: "#2563eb" },
    { name: "Cable TV",  icon: ICONS.monitor, bg: "#eef2ff", fg: "#4338ca" },
    { name: "Internet",  icon: ICONS.wifi,    bg: "#ecfeff", fg: "#0e7490" },
    { name: "News",      icon: ICONS.news,    bg: "#f1f5f9", fg: "#334155" },
    { name: "Magazine",  icon: ICONS.book,    bg: "#fdf2f8", fg: "#be185d" },
    { name: "Music",     icon: ICONS.music,   bg: "#f0fdfa", fg: "#0f766e" },
    { name: "Cloud",     icon: ICONS.cloud,   bg: "#f0f9ff", fg: "#0369a1" },
    { name: "Software",  icon: ICONS.monitor, bg: "#ecfdf5", fg: "#047857" },
    { name: "Fitness",   icon: ICONS.fitness, bg: "#f0fdf4", fg: "#15803d" },
    { name: "Gaming",    icon: ICONS.gaming,  bg: "#fff7ed", fg: "#c2410c" },
    { name: "Other",     icon: ICONS.monitor, bg: "#f1f5f9", fg: "#475569" }
  ];

  const CAT_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.name, c]));

  let currentUser = null;
  let authMode = "signin"; // "signin" | "signup"

  let store = {
    subscriptions: [],
    candidates: []
  };

  let ui = {
    category: "all",
    cycleFilter: "all",
    groupByCycle: false,
    statusFilter: "all",
    search: "",
    sort: "renewal",
    renewalsOpen: false,
    costSummaryOpen: false,
    reviewOpen: false,
    revealedPasswords: new Set()
  };

  const CYCLE_META = [
    { id: "monthly",   label: "Monthly",   heading: "Monthly Accounts",   unit: "/mo" },
    { id: "annual",    label: "Yearly",    heading: "Yearly Accounts",    unit: "/yr" },
    { id: "quarterly", label: "Quarterly", heading: "Quarterly Accounts", unit: "/qtr" },
    { id: "weekly",    label: "Weekly",    heading: "Weekly Accounts",    unit: "/wk" }
  ];

  /* ---------------- Helpers ---------------- */
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalizeCategory(cat) {
    if (!cat) return "Other";
    const map = {
      "Software/SaaS": "Software",
      "Cloud storage": "Cloud",
      "News/Magazines": "News"
    };
    const mapped = map[cat] || cat;
    return CAT_MAP[mapped] ? mapped : "Other";
  }

  function normalizeCycle(cyc) {
    const v = String(cyc || "monthly").toLowerCase();
    return ["monthly", "annual", "quarterly", "weekly"].includes(v) ? v : "monthly";
  }

  function normalizeStatus(st) {
    const v = String(st || "active").toLowerCase();
    return ["active", "trial", "paused", "canceled"].includes(v) ? v : "active";
  }

  function cleanDateOrNull(val) {
    const s = String(val || "").trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : null;
  }

  function monthlyEquiv(cost, cycle) {
    const c = Number(cost) || 0;
    switch (cycle) {
      case "annual":    return c / 12;
      case "quarterly": return c / 3;
      case "weekly":    return (c * 52) / 12;
      default:          return c;
    }
  }

  function annualEquiv(cost, cycle) {
    const c = Number(cost) || 0;
    switch (cycle) {
      case "annual":    return c;
      case "quarterly": return c * 4;
      case "weekly":    return c * 52;
      default:          return c * 12;
    }
  }

  function fmtMoney(num) {
    return "$" + (Number(num) || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function cycleShort(cycle) {
    return { monthly: "mo", annual: "yr", quarterly: "qtr", weekly: "wk" }[cycle] || "mo";
  }

  function daysUntil(dateStr) {
    if (!dateStr) return null;
    const parts = String(dateStr).split("-");
    if (parts.length !== 3) return null;
    const target = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((target - today) / (1000 * 60 * 60 * 24));
  }

  function formatDatePretty(dateStr) {
    if (!dateStr) return "";
    const parts = String(dateStr).split("-");
    if (parts.length !== 3) return dateStr;
    const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }

  function formatPaymentLabel(sub) {
    const method = (sub.paymentMethod || "").trim();
    const last4 = (sub.paymentLast4 || "").trim();
    if (method && last4) return `${method} ••${last4}`;
    if (method) return method;
    if (last4) return `Card ••${last4}`;
    return "";
  }

  function primaryDueDate(sub) {
    return sub.freeTrialEnd || sub.nextBillDue || sub.nextRenewal || "";
  }

  function buildGoogleCalReminderUrl(sub) {
    const targetDate = primaryDueDate(sub);
    if (!targetDate) return "https://calendar.google.com";
    const parts = targetDate.split("-");
    const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    d.setDate(d.getDate() - 2);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    const next = new Date(d);
    next.setDate(next.getDate() + 1);
    const ny = next.getFullYear();
    const nm = String(next.getMonth() + 1).padStart(2, "0");
    const nday = String(next.getDate()).padStart(2, "0");

    const action = sub.freeTrialEnd ? "Cancel Free Trial" : "Review / Cancel Renewal";
    const title = `${action}: ${sub.name} (${fmtMoney(sub.cost)}/${cycleShort(sub.billingCycle)})`;
    const details = [
      sub.service ? `Provider: ${sub.service}` : "",
      `Billed: ${fmtMoney(sub.cost)} (${sub.billingCycle})`,
      sub.freeTrialEnd ? `Trial ends: ${sub.freeTrialEnd}` : `Next date: ${targetDate}`,
      formatPaymentLabel(sub) ? `Payment: ${formatPaymentLabel(sub)}` : "",
      sub.cancelUrl ? `Cancel / Manage: ${sub.cancelUrl}` : "",
      sub.notes ? `Notes: ${sub.notes}` : ""
    ].filter(Boolean).join("\n");

    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${y}${m}${day}/${ny}${nm}${nday}&details=${encodeURIComponent(details)}`;
  }

  function copyText(text, label) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(`Copied ${label}!`),
        () => fallbackCopy(text, label)
      );
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(`Copied ${label}!`);
    } catch {
      showToast("Couldn't copy to clipboard");
    }
    ta.remove();
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2800);
  }

  /* ---------------- DB Row Mapping ---------------- */
  function dbToSub(row) {
    return {
      id: row.id,
      sourceCandidateId: row.source_candidate_id || "",
      name: row.name,
      service: row.service || "",
      category: normalizeCategory(row.category),
      cost: Number(row.cost) || 0,
      billingCycle: normalizeCycle(row.billing_cycle),
      nextBillDue: row.next_bill_due || "",
      nextRenewal: row.next_renewal || "",
      autoRenews: row.auto_renews !== false,
      freeTrialEnd: row.free_trial_end || "",
      paymentMethod: row.payment_method || "",
      paymentLast4: row.payment_last4 || "",
      username: row.username || "",
      accountNumber: row.account_number || "",
      password: row.password || "",
      profilePin: row.profile_pin || "",
      loginUrl: row.login_url || "",
      cancelUrl: row.cancel_url || "",
      usedLast30d: row.used_last_30d !== false,
      status: normalizeStatus(row.status),
      notes: row.notes || ""
    };
  }

  function subToDb(sub) {
    return {
      user_id: currentUser.id,
      source_candidate_id: sub.sourceCandidateId || null,
      name: String(sub.name || "").trim(),
      service: String(sub.service || "").trim(),
      category: normalizeCategory(sub.category),
      cost: Math.max(0, Number(sub.cost) || 0),
      billing_cycle: normalizeCycle(sub.billingCycle),
      next_bill_due: cleanDateOrNull(sub.nextBillDue),
      next_renewal: cleanDateOrNull(sub.nextRenewal),
      auto_renews: sub.autoRenews !== false,
      free_trial_end: cleanDateOrNull(sub.freeTrialEnd),
      payment_method: String(sub.paymentMethod || "").trim(),
      payment_last4: String(sub.paymentLast4 || "").replace(/[^0-9]/g, "").slice(0, 4),
      username: String(sub.username || "").trim(),
      account_number: String(sub.accountNumber || "").trim(),
      password: String(sub.password || ""),
      profile_pin: String(sub.profilePin || "").trim(),
      login_url: String(sub.loginUrl || "").trim(),
      cancel_url: String(sub.cancelUrl || "").trim(),
      used_last_30d: sub.usedLast30d !== false,
      status: normalizeStatus(sub.status),
      notes: String(sub.notes || "").trim()
    };
  }

  function dbToCandidate(row) {
    return {
      ...dbToSub(row),
      candidateKey: row.candidate_key,
      source: row.source || "Email Scan",
      sourceSubject: row.source_subject || "",
      sourceUrl: row.source_url || "",
      confidence: row.confidence || "medium"
    };
  }

  /* ---------------- Supabase Auth & Cloud Data ---------------- */
  function setSyncPill(text, live = false) {
    const pill = document.getElementById("syncStatusPill");
    if (!pill) return;
    pill.textContent = text;
    pill.classList.toggle("live", live);
  }

  function showAuthMessage(msg, isOk = false) {
    const el = document.getElementById("authMsg");
    if (!el) return;
    if (!msg) {
      el.classList.add("hidden");
      return;
    }
    el.textContent = msg;
    el.classList.toggle("ok", isOk);
    el.classList.remove("hidden");
  }

  function setAuthView(signedIn) {
    document.getElementById("authOverlay").classList.toggle("hidden", signedIn);
    document.getElementById("signOutBtn").classList.toggle("hidden", !signedIn);
    const cpBtn = document.getElementById("changePasswordBtn");
    if (cpBtn) cpBtn.classList.toggle("hidden", !signedIn);
    if (signedIn && currentUser) {
      setSyncPill(`● Cloud Sync (${currentUser.email})`, true);
    } else {
      setSyncPill("Sign in required", false);
    }
  }

  async function loadCloudData() {
    if (!sb || !currentUser) return;
    setSyncPill("Syncing…", true);
    const [subsRes, candsRes] = await Promise.all([
      sb.from("subscriptions").select("*").order("created_at", { ascending: true }),
      sb.from("subscription_candidates").select("*").eq("state", "pending").order("created_at", { ascending: true })
    ]);

    if (subsRes.error) {
      showToast(`Sync error: ${subsRes.error.message}`);
      setSyncPill("Sync error", false);
      return;
    }

    store.subscriptions = (subsRes.data || []).map(dbToSub);
    store.candidates = (candsRes.data || []).map(dbToCandidate);
    setSyncPill(`● Cloud Sync`, true);
    renderAll();
  }

  async function initSupabaseAuth() {
    if (!sb) {
      setSyncPill("Offline (Supabase SDK unavailable)", false);
      return;
    }

    const { data, error } = await sb.auth.getSession();
    if (!error && data?.session?.user) {
      currentUser = data.session.user;
      setAuthView(true);
      await loadCloudData();
    } else {
      currentUser = null;
      setAuthView(false);
    }

    sb.auth.onAuthStateChange(async (event, session) => {
      if (event === "PASSWORD_RECOVERY") {
        currentUser = session?.user || null;
        document.getElementById("authOverlay").classList.remove("hidden");
        document.getElementById("authForm").classList.add("hidden");
        document.querySelector(".auth-tabs").classList.add("hidden");
        document.getElementById("recoveryForm").classList.remove("hidden");
        return;
      }
      const prevId = currentUser?.id || null;
      currentUser = session?.user || null;
      if (currentUser) {
        document.getElementById("authForm").classList.remove("hidden");
        document.querySelector(".auth-tabs").classList.remove("hidden");
        document.getElementById("recoveryForm").classList.add("hidden");
        setAuthView(true);
        if (currentUser.id !== prevId) {
          await loadCloudData();
        }
      } else {
        store.subscriptions = [];
        store.candidates = [];
        setAuthView(false);
        renderAll();
      }
    });

    // Refresh when switching back to tab on phone/laptop
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible" && currentUser) {
        loadCloudData();
      }
    });
  }

  /* ---------------- Renderers ---------------- */
  function getDueSoonItems() {
    const active = store.subscriptions.filter((s) => s.status === "active" || s.status === "trial");
    const fromSubs = active
      .map((s) => {
        const dt = primaryDueDate(s);
        const days = daysUntil(dt);
        return { item: s, days, date: dt, isTrial: Boolean(s.freeTrialEnd), isCandidate: false };
      })
      .filter((x) => x.days !== null && x.days >= -1 && x.days <= 30);

    const fromCands = store.candidates
      .map((c) => {
        const dt = primaryDueDate(c);
        const days = daysUntil(dt);
        return { item: c, days, date: dt, isTrial: Boolean(c.freeTrialEnd), isCandidate: true };
      })
      .filter((x) => x.days !== null && x.days >= -1 && x.days <= 14);

    return [...fromSubs, ...fromCands].sort((a, b) => a.days - b.days);
  }

  function renderRenewalsBanner() {
    const banner = document.getElementById("renewalsBanner");
    const subEl = document.getElementById("renewalsBannerSub");
    const listEl = document.getElementById("renewalsBannerList");
    const chevron = document.getElementById("renewalsChevron");
    const due = getDueSoonItems();

    if (!due.length) {
      banner.classList.add("hidden");
      return;
    }

    banner.classList.remove("hidden");
    const urgentCount = due.filter((x) => x.days <= 7).length;
    subEl.textContent =
      `${due.length} subscription${due.length === 1 ? "" : "s"} renewing within 30 days` +
      (urgentCount ? ` · ${urgentCount} urgent` : "");

    chevron.classList.toggle("rotated", ui.renewalsOpen);
    listEl.classList.toggle("hidden", !ui.renewalsOpen);
    listEl.innerHTML = "";

    due.forEach((d) => {
      const when = d.days <= 0 ? "Today!" : d.days === 1 ? "Tomorrow!" : `in ${d.days} days`;
      const row = document.createElement("div");
      row.className = "due-row";
      row.innerHTML = `
        <div class="due-row-left">
          <strong>${escapeHtml(d.item.name)}</strong>
          <span class="mini-pill ${d.days <= 3 ? "urgent" : "soon"}">${d.isTrial ? "Trial ends" : "Renews"} ${formatDatePretty(d.date)} (${when})</span>
          ${d.isCandidate ? `<span class="mini-pill">In Review Queue</span>` : ""}
        </div>
        <div class="due-row-actions">
          <strong>${fmtMoney(d.item.cost)}/${cycleShort(d.item.billingCycle)}</strong>
          ${d.item.cancelUrl ? `<a class="link-chip" href="${escapeHtml(d.item.cancelUrl)}" target="_blank" rel="noopener">Cancel ↗</a>` : ""}
          <a class="link-chip" href="${escapeHtml(buildGoogleCalReminderUrl(d.item))}" target="_blank" rel="noopener">📅 Remind</a>
        </div>
      `;
      listEl.appendChild(row);
    });
  }

  function renderCostSummary() {
    const panel = document.getElementById("costSummaryPanel");
    const chevron = document.getElementById("costSummaryChevron");
    panel.classList.toggle("hidden", !ui.costSummaryOpen);
    chevron.classList.toggle("rotated", ui.costSummaryOpen);

    const subs = store.subscriptions;
    const active = subs.filter((s) => s.status === "active");
    const moTotal = active.reduce((sum, s) => sum + monthlyEquiv(s.cost, s.billingCycle), 0);
    const yrTotal = active.reduce((sum, s) => sum + annualEquiv(s.cost, s.billingCycle), 0);
    const unused = active.filter((s) => !s.usedLast30d);
    const unusedMo = unused.reduce((sum, s) => sum + monthlyEquiv(s.cost, s.billingCycle), 0);
    const due = getDueSoonItems().filter((x) => !x.isCandidate);

    document.getElementById("kpiMonthly").textContent = fmtMoney(moTotal);
    document.getElementById("kpiActiveCount").textContent = `${active.length} active service${active.length === 1 ? "" : "s"}`;
    document.getElementById("kpiAnnual").textContent = fmtMoney(yrTotal);
    document.getElementById("kpiDueSoon").textContent = String(due.length);
    document.getElementById("kpiDueSub").textContent = due.length
      ? `Next: ${due[0].item.name} (${formatDatePretty(due[0].date)})`
      : "No renewals in next 30 days";
    document.getElementById("kpiUnused").textContent = `${fmtMoney(unusedMo)}/mo`;
    document.getElementById("kpiUnusedSub").textContent = unused.length
      ? `${unused.length} unused · ${fmtMoney(unusedMo * 12)}/yr potential savings`
      : "All active services used recently";

    const byCat = {};
    active.forEach((s) => {
      byCat[s.category] = (byCat[s.category] || 0) + monthlyEquiv(s.cost, s.billingCycle);
    });
    const breakdown = document.getElementById("summaryCategoryBreakdown");
    breakdown.innerHTML = "";
    Object.entries(byCat)
      .sort((a, b) => b[1] - a[1])
      .forEach(([cat, val]) => {
        const meta = CAT_MAP[cat] || CAT_MAP.Other;
        const span = document.createElement("span");
        span.className = "cat-tag";
        span.style.background = meta.bg;
        span.style.color = meta.fg;
        span.textContent = `${cat}: ${fmtMoney(val)}/mo`;
        breakdown.appendChild(span);
      });
  }

  function renderReviewQueue() {
    const panel = document.getElementById("reviewPanel");
    const list = document.getElementById("candidateList");
    const badge = document.getElementById("reviewCountBadge");
    const chevron = document.getElementById("reviewChevron");

    if (!store.candidates.length) {
      panel.classList.add("hidden");
      return;
    }

    panel.classList.remove("hidden");
    badge.textContent = String(store.candidates.length);
    chevron.classList.toggle("rotated", ui.reviewOpen);
    list.classList.toggle("hidden", !ui.reviewOpen);
    list.innerHTML = "";

    store.candidates.forEach((cand) => {
      const days = daysUntil(cand.nextRenewal);
      const catMeta = CAT_MAP[cand.category] || CAT_MAP.Other;
      const payLabel = formatPaymentLabel(cand);

      const card = document.createElement("article");
      card.className = "cand-card";
      card.innerHTML = `
        <div class="cand-top">
          <div>
            <div class="cand-name">${escapeHtml(cand.name)}</div>
            <div class="cand-service">${escapeHtml(cand.service)} · ${escapeHtml(cand.source || "Email Scan")}</div>
          </div>
          <div class="cand-cost">${fmtMoney(cand.cost)}<span class="price-unit">/${cycleShort(cand.billingCycle)}</span></div>
        </div>
        <div class="cand-meta">
          <span class="cat-tag" style="background:${catMeta.bg};color:${catMeta.fg}">${escapeHtml(cand.category)}</span>
          ${cand.nextRenewal ? `<span class="mini-pill ${days !== null && days <= 3 ? "urgent" : days !== null && days <= 14 ? "soon" : ""}">Renews ${formatDatePretty(cand.nextRenewal)}</span>` : ""}
          ${payLabel ? `<span class="mini-pill">${escapeHtml(payLabel)}</span>` : ""}
          ${cand.sourceUrl ? `<a class="mini-pill" href="${escapeHtml(cand.sourceUrl)}" target="_blank" rel="noopener">Email ↗</a>` : ""}
        </div>
        ${cand.notes ? `<p class="cand-notes">${escapeHtml(cand.notes)}</p>` : ""}
        <div class="cand-actions">
          <button type="button" class="link-chip confirm" data-action="confirm">✓ Confirm &amp; Add</button>
          <button type="button" class="link-chip" data-action="edit">✎ Edit &amp; Add</button>
          <button type="button" class="link-chip" data-action="dismiss">× Dismiss</button>
        </div>
      `;

      card.querySelector('[data-action="confirm"]').addEventListener("click", () => confirmCandidate(cand));
      card.querySelector('[data-action="edit"]').addEventListener("click", () => openModalForCandidate(cand));
      card.querySelector('[data-action="dismiss"]').addEventListener("click", () => dismissCandidate(cand.id));
      list.appendChild(card);
    });
  }

  function renderCategories() {
    const bar = document.getElementById("categoryBar");
    bar.innerHTML = "";

    const allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = "cat-filter-btn" + (ui.category === "all" ? " active" : "");
    allBtn.innerHTML = `${ICONS.all}<span>All</span>`;
    allBtn.addEventListener("click", () => {
      ui.category = "all";
      renderAll();
    });
    bar.appendChild(allBtn);

    CATEGORIES.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cat-filter-btn" + (ui.category === cat.name ? " active" : "");
      btn.innerHTML = `${cat.icon}<span>${escapeHtml(cat.name)}</span>`;
      btn.addEventListener("click", () => {
        ui.category = ui.category === cat.name ? "all" : cat.name;
        renderAll();
      });
      bar.appendChild(btn);
    });
  }

  function getBaseFilteredSubscriptions() {
    const q = ui.search.trim().toLowerCase();
    return store.subscriptions.filter((s) => {
      if (ui.category !== "all" && s.category !== ui.category) return false;
      if (ui.statusFilter === "unused") {
        if (s.usedLast30d || s.status === "canceled") return false;
      } else if (ui.statusFilter !== "all") {
        if (s.status !== ui.statusFilter) return false;
      }
      if (q) {
        const hay = `${s.name} ${s.service} ${s.category} ${s.billingCycle} ${s.paymentMethod} ${s.paymentLast4} ${s.username} ${s.accountNumber} ${s.profilePin} ${s.notes}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderBillingCycleBar() {
    const bar = document.getElementById("billingCycleBar");
    if (!bar) return;
    const base = getBaseFilteredSubscriptions();

    const pillsWrap = document.createElement("div");
    pillsWrap.className = "cycle-pills-group";

    const labelEl = document.createElement("span");
    labelEl.className = "cycle-bar-label";
    labelEl.textContent = "Bill Pay";
    pillsWrap.appendChild(labelEl);

    const allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = "cycle-pill" + (ui.cycleFilter === "all" ? " active" : "");
    allBtn.innerHTML = `All Cycles <span class="cycle-meta-num">${base.length}</span>`;
    allBtn.addEventListener("click", () => {
      ui.cycleFilter = "all";
      renderBillingCycleBar();
      renderSubscriptions();
    });
    pillsWrap.appendChild(allBtn);

    CYCLE_META.forEach((cyc) => {
      const matching = base.filter((s) => s.billingCycle === cyc.id);
      if (matching.length === 0 && cyc.id !== "monthly" && cyc.id !== "annual" && ui.cycleFilter !== cyc.id) {
        return;
      }
      const billedSum = matching
        .filter((s) => s.status !== "canceled")
        .reduce((sum, s) => sum + (Number(s.cost) || 0), 0);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cycle-pill" + (ui.cycleFilter === cyc.id ? " active" : "");
      btn.innerHTML = `${cyc.label} <span class="cycle-meta-num">${matching.length}${billedSum > 0 ? ` · ${fmtMoney(billedSum)}${cyc.unit}` : ""}</span>`;
      btn.addEventListener("click", () => {
        ui.cycleFilter = ui.cycleFilter === cyc.id ? "all" : cyc.id;
        renderBillingCycleBar();
        renderSubscriptions();
      });
      pillsWrap.appendChild(btn);
    });

    const groupBtn = document.createElement("button");
    groupBtn.type = "button";
    groupBtn.className = "cycle-pill cycle-group-toggle" + (ui.groupByCycle ? " active" : "");
    groupBtn.textContent = ui.groupByCycle ? "Grouped by Cycle ✓" : "Group by Cycle";
    groupBtn.title = "Split subscriptions into separate Yearly, Monthly, Quarterly & Weekly sections";
    groupBtn.addEventListener("click", () => {
      ui.groupByCycle = !ui.groupByCycle;
      if (ui.groupByCycle) ui.cycleFilter = "all";
      renderBillingCycleBar();
      renderSubscriptions();
    });

    bar.innerHTML = "";
    bar.appendChild(pillsWrap);
    bar.appendChild(groupBtn);
  }

  function buildServiceCard(sub) {
    const catMeta = CAT_MAP[sub.category] || CAT_MAP.Other;
    const payLabel = formatPaymentLabel(sub);
    const dBill  = daysUntil(sub.nextBillDue);
    const dRenew = daysUntil(sub.nextRenewal);
    const dTrial = daysUntil(sub.freeTrialEnd);
    const pwRevealed = ui.revealedPasswords.has(sub.id);

    const detailRows = [];
    if (sub.freeTrialEnd) {
      const cls = dTrial !== null && dTrial <= 5 ? "urgent" : "soon";
      detailRows.push(`
        <div class="detail-row">
          <span class="detail-label">${ICONS.calendar}<span>Trial Ends</span></span>
          <span class="detail-val ${cls}">${formatDatePretty(sub.freeTrialEnd)}</span>
        </div>
      `);
    }
    if (sub.nextBillDue) {
      const cls = dBill !== null && dBill <= 3 ? "urgent" : dBill !== null && dBill <= 14 ? "soon" : "";
      detailRows.push(`
        <div class="detail-row">
          <span class="detail-label">${ICONS.calendar}<span>Next Bill</span></span>
          <span class="detail-val ${cls}">${formatDatePretty(sub.nextBillDue)}</span>
        </div>
      `);
    }
    if (sub.nextRenewal) {
      const cls = dRenew !== null && dRenew <= 3 ? "urgent" : dRenew !== null && dRenew <= 14 ? "soon" : "";
      const autoTag = sub.autoRenews === false ? " · Manual" : "";
      detailRows.push(`
        <div class="detail-row">
          <span class="detail-label">${ICONS.calendar}<span>Renews</span></span>
          <span class="detail-val ${cls}">${formatDatePretty(sub.nextRenewal)}${autoTag}</span>
        </div>
      `);
    }
    if (sub.username) {
      detailRows.push(`
        <div class="detail-row">
          <span class="detail-label">Username</span>
          <span class="detail-val">
            <span>${escapeHtml(sub.username)}</span>
            <button type="button" class="copy-mini-btn" data-action="copyUser" title="Copy username">${ICONS.copy}</button>
          </span>
        </div>
      `);
    }
    if (sub.accountNumber) {
      detailRows.push(`
        <div class="detail-row">
          <span class="detail-label">Account #</span>
          <span class="detail-val">
            <span>${escapeHtml(sub.accountNumber)}</span>
            <button type="button" class="copy-mini-btn" data-action="copyAcct" title="Copy account number">${ICONS.copy}</button>
          </span>
        </div>
      `);
    }
    if (sub.password) {
      detailRows.push(`
        <div class="detail-row">
          <span class="detail-label">Password</span>
          <span class="detail-val">
            <span class="${pwRevealed ? "pw-plain" : "pw-dots"}">${pwRevealed ? escapeHtml(sub.password) : "••••••••"}</span>
            <button type="button" class="eye-btn" data-action="togglePw" aria-label="${pwRevealed ? "Hide" : "Show"} password">
              ${pwRevealed ? ICONS.eyeOff : ICONS.eye}
            </button>
            <button type="button" class="copy-mini-btn" data-action="copyPw" title="Copy password">${ICONS.copy}</button>
          </span>
        </div>
      `);
    } else {
      detailRows.push(`
        <div class="detail-row">
          <span class="detail-label">Password</span>
          <span class="detail-val">
            <button type="button" class="add-login-btn" data-action="addPw">+ Add password</button>
          </span>
        </div>
      `);
    }
    if (sub.profilePin) {
      detailRows.push(`
        <div class="detail-row">
          <span class="detail-label">Profile / PIN</span>
          <span class="detail-val">${escapeHtml(sub.profilePin)}</span>
        </div>
      `);
    }

    const cycleLabel = (CYCLE_META.find((c) => c.id === sub.billingCycle) || CYCLE_META[0]).label;

    const card = document.createElement("article");
    card.className = "service-card" + (sub.status === "canceled" ? " is-canceled" : "");
    card.innerHTML = `
      <div class="card-head">
        <div class="card-identity">
          <div class="cat-icon-tile" style="background:${catMeta.bg};color:${catMeta.fg}">${catMeta.icon}</div>
          <div>
            <h3 class="card-name">${escapeHtml(sub.name)}</h3>
            <div class="card-badges">
              <span class="cat-tag" style="background:${catMeta.bg};color:${catMeta.fg}">${escapeHtml(sub.category)}</span>
              <span class="cycle-inline-tag">${escapeHtml(cycleLabel)}</span>
              ${sub.status && sub.status !== "active" ? `<span class="status-tag status-${escapeHtml(sub.status)}">${escapeHtml(sub.status)}</span>` : ""}
            </div>
          </div>
        </div>
        <div class="card-head-tools">
          <button type="button" class="tiny-icon-btn" data-action="edit" title="Edit service">✎</button>
          <button type="button" class="tiny-icon-btn danger" data-action="delete" title="Delete service">×</button>
        </div>
      </div>

      <div class="card-price-row">
        <div class="price-block">
          <span class="price-main">${fmtMoney(sub.cost)}</span>
          <span class="price-unit">/${cycleShort(sub.billingCycle)}</span>
        </div>
        ${payLabel ? `<span class="payment-pill">${escapeHtml(payLabel)}</span>` : ""}
      </div>

      ${detailRows.length ? `<div class="card-details">${detailRows.join("")}</div>` : ""}
      ${sub.notes ? `<p class="card-notes">${escapeHtml(sub.notes)}</p>` : ""}

      <div class="card-footer-row">
        <button type="button" class="used-pill ${sub.usedLast30d ? "" : "unused"}" data-action="toggleUsed" title="Click to toggle 30-day usage">
          ${sub.usedLast30d ? "✓ Used (30d)" : "⚠ Unused (30d)"}
        </button>
        <div class="card-links">
          ${(sub.username || sub.password) ? `<button type="button" class="link-chip" data-action="copyLogin" title="Copy login to text/share with family">Copy Login</button>` : ""}
          ${sub.loginUrl ? `<a class="link-chip" href="${escapeHtml(sub.loginUrl)}" target="_blank" rel="noopener">Sign In ↗</a>` : ""}
          ${sub.cancelUrl ? `<a class="link-chip" href="${escapeHtml(sub.cancelUrl)}" target="_blank" rel="noopener">Cancel ↗</a>` : ""}
          ${primaryDueDate(sub) ? `<a class="link-chip" href="${escapeHtml(buildGoogleCalReminderUrl(sub))}" target="_blank" rel="noopener">📅 Remind</a>` : ""}
        </div>
      </div>
    `;

    const pwBtn = card.querySelector('[data-action="togglePw"]');
    if (pwBtn) {
      pwBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (ui.revealedPasswords.has(sub.id)) ui.revealedPasswords.delete(sub.id);
        else ui.revealedPasswords.add(sub.id);
        renderSubscriptions();
      });
    }

    const copyUserBtn = card.querySelector('[data-action="copyUser"]');
    if (copyUserBtn) copyUserBtn.addEventListener("click", (e) => { e.stopPropagation(); copyText(sub.username, "username"); });

    const copyAcctBtn = card.querySelector('[data-action="copyAcct"]');
    if (copyAcctBtn) copyAcctBtn.addEventListener("click", (e) => { e.stopPropagation(); copyText(sub.accountNumber, "account #"); });

    const copyPwBtn = card.querySelector('[data-action="copyPw"]');
    if (copyPwBtn) copyPwBtn.addEventListener("click", (e) => { e.stopPropagation(); copyText(sub.password, "password"); });

    const addPwBtn = card.querySelector('[data-action="addPw"]');
    if (addPwBtn) {
      addPwBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openModalForEdit(sub);
        setTimeout(() => document.getElementById("fieldPassword").focus(), 30);
      });
    }

    const copyLoginBtn = card.querySelector('[data-action="copyLogin"]');
    if (copyLoginBtn) {
      copyLoginBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const lines = [
          sub.name,
          sub.username ? `Username: ${sub.username}` : "",
          sub.password ? `Password: ${sub.password}` : "",
          sub.profilePin ? `Profile / PIN: ${sub.profilePin}` : "",
          sub.loginUrl ? `Login: ${sub.loginUrl}` : ""
        ].filter(Boolean).join("\n");
        copyText(lines, `${sub.name} login`);
      });
    }

    card.querySelector('[data-action="toggleUsed"]').addEventListener("click", async (e) => {
      e.stopPropagation();
      const nextUsed = !sub.usedLast30d;
      const { error } = await sb.from("subscriptions").update({ used_last_30d: nextUsed }).eq("id", sub.id);
      if (error) {
        showToast(`Error: ${error.message}`);
        return;
      }
      sub.usedLast30d = nextUsed;
      renderAll();
      showToast(nextUsed ? `Marked "${sub.name}" as used` : `Flagged "${sub.name}" as unused (30d)`);
    });

    card.querySelector('[data-action="edit"]').addEventListener("click", (e) => {
      e.stopPropagation();
      openModalForEdit(sub);
    });

    card.querySelector('[data-action="delete"]').addEventListener("click", async (e) => {
      e.stopPropagation();
      if (!confirm(`Delete "${sub.name}"?`)) return;
      const { error } = await sb.from("subscriptions").delete().eq("id", sub.id);
      if (error) {
        showToast(`Delete failed: ${error.message}`);
        return;
      }
      store.subscriptions = store.subscriptions.filter((x) => x.id !== sub.id);
      renderAll();
      showToast(`Removed "${sub.name}"`);
    });

    card.addEventListener("click", (e) => {
      if (e.target.closest("button, a")) return;
      openModalForEdit(sub);
    });

    return card;
  }

  function renderSubscriptions() {
    const grid = document.getElementById("subscriptionList");
    const empty = document.getElementById("emptyState");
    grid.innerHTML = "";

    let items = getBaseFilteredSubscriptions().filter((s) => {
      if (ui.cycleFilter !== "all" && s.billingCycle !== ui.cycleFilter) return false;
      return true;
    });

    items.sort((a, b) => {
      if (ui.sort === "monthlyDesc") return monthlyEquiv(b.cost, b.billingCycle) - monthlyEquiv(a.cost, a.billingCycle);
      if (ui.sort === "monthlyAsc")  return monthlyEquiv(a.cost, a.billingCycle) - monthlyEquiv(b.cost, b.billingCycle);
      if (ui.sort === "name")        return (a.name || "").localeCompare(b.name || "");
      const da = primaryDueDate(a) || "9999-12-31";
      const db = primaryDueDate(b) || "9999-12-31";
      return da.localeCompare(db) || (a.name || "").localeCompare(b.name || "");
    });

    empty.classList.toggle("hidden", items.length > 0);
    if (!items.length && !store.subscriptions.length && currentUser) {
      empty.innerHTML = `
        <h3>Ready to load your subscriptions</h3>
        <p>Click <strong>+ Add Service ▾ → Import CSV or JSON…</strong> and pick your local <code>subscriptions.json</code> to upload all 22 subscriptions straight to your private cloud account, or click <strong>+ Add Service</strong>.</p>
      `;
    }

    const showGrouped = ui.groupByCycle && ui.cycleFilter === "all" && items.length > 0;
    grid.classList.toggle("is-grouped", showGrouped);

    if (showGrouped) {
      CYCLE_META.forEach((cyc) => {
        const groupItems = items.filter((s) => s.billingCycle === cyc.id);
        if (!groupItems.length) return;

        const billedTotal = groupItems
          .filter((s) => s.status !== "canceled")
          .reduce((sum, s) => sum + (Number(s.cost) || 0), 0);
        const moEq = groupItems
          .filter((s) => s.status !== "canceled")
          .reduce((sum, s) => sum + monthlyEquiv(s.cost, s.billingCycle), 0);

        const section = document.createElement("div");
        section.className = "cycle-group-section";

        const header = document.createElement("div");
        header.className = "cycle-group-header";
        header.innerHTML = `
          <div>
            <h2 class="cycle-group-title">${cyc.heading}</h2>
            <span class="cycle-group-count">${groupItems.length} account${groupItems.length === 1 ? "" : "s"}</span>
          </div>
          <div class="cycle-group-totals">
            <strong>${fmtMoney(billedTotal)}${cyc.unit}</strong>
            ${cyc.id !== "monthly" ? `<span>(${fmtMoney(moEq)}/mo avg)</span>` : `<span>(${fmtMoney(billedTotal * 12)}/yr)</span>`}
          </div>
        `;
        section.appendChild(header);

        const subGrid = document.createElement("div");
        subGrid.className = "cycle-group-grid";
        groupItems.forEach((sub) => subGrid.appendChild(buildServiceCard(sub)));
        section.appendChild(subGrid);

        grid.appendChild(section);
      });
      return;
    }

    items.forEach((sub) => grid.appendChild(buildServiceCard(sub)));
  }

  function renderAll() {
    renderRenewalsBanner();
    renderReviewQueue();
    renderCostSummary();
    renderCategories();
    renderBillingCycleBar();
    renderSubscriptions();
  }

  /* ---------------- Candidate Actions ---------------- */
  async function confirmCandidate(cand) {
    const row = subToDb({ ...cand, sourceCandidateId: cand.candidateKey || cand.id });
    const { data, error } = await sb.from("subscriptions").insert(row).select().single();
    if (error) {
      showToast(`Couldn't confirm: ${error.message}`);
      return;
    }
    await sb.from("subscription_candidates").update({ state: "confirmed" }).eq("id", cand.id);
    store.subscriptions.push(dbToSub(data));
    store.candidates = store.candidates.filter((c) => c.id !== cand.id);
    renderAll();
    showToast(`Added "${cand.name}"!`);
  }

  async function dismissCandidate(candId) {
    const { error } = await sb.from("subscription_candidates").update({ state: "dismissed" }).eq("id", candId);
    if (error) {
      showToast(`Couldn't dismiss: ${error.message}`);
      return;
    }
    store.candidates = store.candidates.filter((c) => c.id !== candId);
    renderAll();
    showToast("Dismissed candidate");
  }

  /* ---------------- Modal ---------------- */
  function updateCostPreview() {
    const cost = Number(document.getElementById("fieldCost").value) || 0;
    const cycle = document.getElementById("fieldCycle").value;
    document.getElementById("costPreview").innerHTML =
      `Monthly equivalent: <strong>${fmtMoney(monthlyEquiv(cost, cycle))}/mo</strong> · Annual equivalent: <strong>${fmtMoney(annualEquiv(cost, cycle))}/yr</strong>`;
  }

  function openModal(title, data = {}, candId = "") {
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("fieldId").value = data.id || "";
    document.getElementById("fieldCandidateId").value = candId || "";
    document.getElementById("fieldName").value = data.name || "";
    document.getElementById("fieldService").value = data.service || "";
    document.getElementById("fieldCategory").value = normalizeCategory(data.category || "Streaming");
    document.getElementById("fieldCost").value = data.cost != null ? data.cost : "";
    document.getElementById("fieldCycle").value = data.billingCycle || "monthly";
    document.getElementById("fieldNextBillDue").value = data.nextBillDue || "";
    document.getElementById("fieldNextRenewal").value = data.nextRenewal || "";
    document.getElementById("fieldAutoRenews").checked = data.autoRenews !== false;
    document.getElementById("fieldTrialEnd").value = data.freeTrialEnd || "";
    const pmSel = document.getElementById("fieldPaymentMethod");
    const pmVal = data.paymentMethod || "";
    if (pmVal && !Array.from(pmSel.options).some((o) => o.value === pmVal)) {
      const opt = document.createElement("option");
      opt.value = pmVal;
      opt.textContent = pmVal;
      pmSel.appendChild(opt);
    }
    pmSel.value = pmVal;
    document.getElementById("fieldLast4").value = data.paymentLast4 || "";
    document.getElementById("fieldUsername").value = data.username || "";
    document.getElementById("fieldAccountNumber").value = data.accountNumber || "";
    const pwInput = document.getElementById("fieldPassword");
    pwInput.type = "password";
    pwInput.value = data.password || "";
    document.getElementById("fieldProfilePin").value = data.profilePin || "";
    document.getElementById("fieldLoginUrl").value = data.loginUrl || "";
    document.getElementById("fieldStatus").value = data.status || "active";
    document.getElementById("fieldCancelUrl").value = data.cancelUrl || "";
    document.getElementById("fieldUsed30d").checked = data.usedLast30d !== false;
    document.getElementById("fieldNotes").value = data.notes || "";
    updateCostPreview();
    document.getElementById("subModalBackdrop").classList.remove("hidden");
    document.getElementById("fieldName").focus();
  }

  function openModalForEdit(sub) {
    openModal("Edit Subscription", sub, "");
  }

  function openModalForCandidate(cand) {
    openModal("Review & Confirm Subscription", { ...cand, id: "" }, cand.id);
  }

  function closeModal() {
    document.getElementById("subModalBackdrop").classList.add("hidden");
  }

  /* ---------------- CSV / JSON Import & CSV Export ---------------- */
  function csvCell(val) {
    const s = String(val ?? "");
    return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  }

  function exportCsv() {
    const headers = [
      "id", "name", "service", "category", "cost", "billing_cycle",
      "monthly_cost", "annual_cost", "next_bill_due", "next_renewal",
      "auto_renews", "free_trial_end", "payment_method", "payment_last4",
      "username", "account_number", "profile_pin", "login_url", "cancel_url",
      "used_last_30d", "status", "notes"
    ];
    const lines = [headers.join(",")];
    store.subscriptions.forEach((s) => {
      lines.push([
        s.id,
        s.name,
        s.service || "",
        s.category,
        (Number(s.cost) || 0).toFixed(2),
        s.billingCycle,
        monthlyEquiv(s.cost, s.billingCycle).toFixed(2),
        annualEquiv(s.cost, s.billingCycle).toFixed(2),
        s.nextBillDue || "",
        s.nextRenewal || "",
        s.autoRenews === false ? "No" : "Yes",
        s.freeTrialEnd || "",
        s.paymentMethod || "",
        s.paymentLast4 || "",
        s.username || "",
        s.accountNumber || "",
        s.profilePin || "",
        s.loginUrl || "",
        s.cancelUrl || "",
        s.usedLast30d ? "Yes" : "No",
        s.status,
        s.notes || ""
      ].map(csvCell).join(","));
    });

    const blob = new Blob([lines.join("\r\n") + "\r\n"], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `subtracker-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Exported ${store.subscriptions.length} service(s) to CSV (passwords excluded)`);
  }

  function parseCsvText(text) {
    const rows = [];
    let row = [];
    let cell = "";
    let inQuotes = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (inQuotes) {
        if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; }
        else if (ch === '"') inQuotes = false;
        else cell += ch;
      } else {
        if (ch === '"') inQuotes = true;
        else if (ch === ",") { row.push(cell); cell = ""; }
        else if (ch === "\n") { row.push(cell.replace(/\r$/, "")); rows.push(row); row = []; cell = ""; }
        else cell += ch;
      }
    }
    if (cell.length || row.length) {
      row.push(cell.replace(/\r$/, ""));
      rows.push(row);
    }
    return rows.filter((r) => r.some((c) => c.trim() !== ""));
  }

  function importFile(file) {
    if (!currentUser) {
      showToast("Please sign in first.");
      return;
    }
    const reader = new FileReader();
    reader.onload = async () => {
      const text = String(reader.result || "");
      let itemsToInsert = [];

      if (file.name.toLowerCase().endsWith(".json") || text.trim().startsWith("{") || text.trim().startsWith("[")) {
        try {
          const parsed = JSON.parse(text);
          const list = Array.isArray(parsed)
            ? parsed
            : [...(Array.isArray(parsed.subscriptions) ? parsed.subscriptions : []), ...(Array.isArray(parsed.candidates) ? parsed.candidates : [])];
          itemsToInsert = list.filter((x) => x && x.name).map(subToDb);
        } catch {
          showToast("Invalid JSON file.");
          return;
        }
      } else {
        const rows = parseCsvText(text);
        if (rows.length < 2) {
          showToast("CSV appears empty.");
          return;
        }
        const header = rows[0].map((h) => h.trim().toLowerCase());
        const get = (r, ...keys) => {
          for (const k of keys) {
            const j = header.indexOf(k);
            if (j >= 0 && j < r.length && r[j].trim()) return r[j].trim();
          }
          return "";
        };
        for (let i = 1; i < rows.length; i++) {
          const r = rows[i];
          const name = get(r, "name", "service_name", "title");
          if (!name) continue;
          const usedRaw = get(r, "used_last_30d").toLowerCase();
          const autoRaw = get(r, "auto_renews", "auto_renew").toLowerCase();
          itemsToInsert.push(subToDb({
            name,
            service: get(r, "service", "vendor", "provider") || name,
            category: normalizeCategory(get(r, "category", "type_of_service")),
            cost: Number(get(r, "cost", "price", "amount").replace(/[^0-9.]/g, "")) || 0,
            billingCycle: get(r, "billing_cycle", "cycle", "period") || "monthly",
            nextBillDue: get(r, "next_bill_due", "bill_due"),
            nextRenewal: get(r, "next_renewal", "contract_renewal_date", "renewal_date", "renews"),
            autoRenews: !(autoRaw === "no" || autoRaw === "false" || autoRaw === "0"),
            freeTrialEnd: get(r, "free_trial_end", "trial_end"),
            paymentMethod: get(r, "payment_method", "payment"),
            paymentLast4: get(r, "payment_last4", "last4"),
            username: get(r, "username", "email", "login"),
            accountNumber: get(r, "account_number", "account"),
            password: "",
            profilePin: get(r, "profile_pin"),
            loginUrl: get(r, "login_url"),
            cancelUrl: get(r, "cancel_url", "url"),
            usedLast30d: !(usedRaw === "no" || usedRaw === "false" || usedRaw === "0"),
            status: get(r, "status") || "active",
            notes: get(r, "notes")
          }));
        }
      }

      if (!itemsToInsert.length) {
        showToast("No subscriptions found in file.");
        return;
      }

      const { data, error } = await sb.from("subscriptions").insert(itemsToInsert).select();
      if (error) {
        showToast(`Import failed: ${error.message}`);
        return;
      }
      store.subscriptions.push(...(data || []).map(dbToSub));
      renderAll();
      showToast(`Imported ${data.length} service(s) to Supabase!`);
    };
    reader.readAsText(file);
  }

  /* ---------------- Theme & Bindings ---------------- */
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || "light";
    document.documentElement.setAttribute("data-theme", saved);
  }

  function bindEvents() {
    // Auth Tabs & Form
    const tabIn = document.getElementById("authTabSignIn");
    const tabUp = document.getElementById("authTabSignUp");
    const authBtn = document.getElementById("authSubmitBtn");

    tabIn.addEventListener("click", () => {
      authMode = "signin";
      tabIn.classList.add("active");
      tabUp.classList.remove("active");
      authBtn.textContent = "Sign In";
      showAuthMessage("");
    });

    tabUp.addEventListener("click", () => {
      authMode = "signup";
      tabUp.classList.add("active");
      tabIn.classList.remove("active");
      authBtn.textContent = "Create Account";
      showAuthMessage("");
    });

    document.getElementById("authPwToggle").addEventListener("click", () => {
      const el = document.getElementById("authPassword");
      el.type = el.type === "password" ? "text" : "password";
    });

    document.getElementById("recoveryPwToggle").addEventListener("click", () => {
      const el = document.getElementById("recoveryPassword");
      el.type = el.type === "password" ? "text" : "password";
    });

    document.getElementById("authForgotBtn").addEventListener("click", async () => {
      if (!sb) return;
      const email = document.getElementById("authEmail").value.trim();
      if (!email) {
        showAuthMessage("Enter your email above first, then click Forgot password.");
        return;
      }
      const redirectTo = window.location.origin + window.location.pathname;
      const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo });
      if (error) showAuthMessage(error.message);
      else showAuthMessage(`Password reset email sent to ${email}! Check your inbox.`, true);
    });

    document.getElementById("recoveryForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!sb) return;
      const newPassword = document.getElementById("recoveryPassword").value;
      const msgEl = document.getElementById("recoveryMsg");
      const { error } = await sb.auth.updateUser({ password: newPassword });
      if (error) {
        msgEl.textContent = error.message;
        msgEl.classList.remove("ok", "hidden");
      } else {
        msgEl.textContent = "Password updated! Loading your subscriptions…";
        msgEl.classList.add("ok");
        msgEl.classList.remove("hidden");
        setTimeout(() => {
          document.getElementById("recoveryForm").classList.add("hidden");
          document.getElementById("authForm").classList.remove("hidden");
          document.querySelector(".auth-tabs").classList.remove("hidden");
          setAuthView(true);
          loadCloudData();
        }, 700);
      }
    });

    document.getElementById("authForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!sb) return;
      const email = document.getElementById("authEmail").value.trim();
      const password = document.getElementById("authPassword").value;
      showAuthMessage("");
      authBtn.disabled = true;

      try {
        if (authMode === "signin") {
          const { error } = await sb.auth.signInWithPassword({ email, password });
          if (error) showAuthMessage(error.message);
        } else {
          const redirectTo = window.location.origin + window.location.pathname;
          const { data, error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: redirectTo } });
          if (error) {
            showAuthMessage(error.message);
          } else if (data?.session) {
            showAuthMessage("Account created — signing in!", true);
          } else {
            showAuthMessage("Account created! Check your email for the confirmation link, then sign in.", true);
          }
        }
      } finally {
        authBtn.disabled = false;
      }
    });

    document.getElementById("changePasswordBtn").addEventListener("click", () => {
      moreMenu.classList.add("hidden");
      document.getElementById("recoveryPassword").value = "";
      document.getElementById("recoveryPassword").type = "password";
      document.getElementById("recoveryMsg").classList.add("hidden");
      document.getElementById("authForm").classList.add("hidden");
      document.querySelector(".auth-tabs").classList.add("hidden");
      document.getElementById("recoveryForm").classList.remove("hidden");
      document.getElementById("authOverlay").classList.remove("hidden");
      document.getElementById("recoveryPassword").focus();
    });

    document.getElementById("recoveryCancelBtn").addEventListener("click", () => {
      document.getElementById("recoveryForm").classList.add("hidden");
      document.getElementById("authForm").classList.remove("hidden");
      document.querySelector(".auth-tabs").classList.remove("hidden");
      if (currentUser) setAuthView(true);
    });

    document.getElementById("signOutBtn").addEventListener("click", async () => {
      moreMenu.classList.add("hidden");
      if (sb) await sb.auth.signOut();
      showToast("Signed out");
    });

    const moreMenu = document.getElementById("moreMenu");
    const moreBtn = document.getElementById("moreMenuBtn");

    moreBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = moreMenu.classList.toggle("hidden") === false;
      moreBtn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", () => moreMenu.classList.add("hidden"));

    document.getElementById("themeToggleBtn").addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(THEME_KEY, next);
      moreMenu.classList.add("hidden");
    });

    document.getElementById("toggleUnusedFilterBtn").addEventListener("click", () => {
      ui.statusFilter = ui.statusFilter === "unused" ? "all" : "unused";
      document.getElementById("statusSelect").value = ui.statusFilter;
      moreMenu.classList.add("hidden");
      renderSubscriptions();
    });

    document.getElementById("renewalsBannerToggle").addEventListener("click", () => {
      ui.renewalsOpen = !ui.renewalsOpen;
      renderRenewalsBanner();
    });

    document.getElementById("costSummaryToggle").addEventListener("click", () => {
      ui.costSummaryOpen = !ui.costSummaryOpen;
      renderCostSummary();
    });

    const toggleReview = () => {
      ui.reviewOpen = !ui.reviewOpen;
      renderReviewQueue();
    };
    document.getElementById("toggleReviewBtn").addEventListener("click", toggleReview);
    document.getElementById("reviewChevronBtn").addEventListener("click", toggleReview);

    document.getElementById("confirmAllBtn").addEventListener("click", async () => {
      if (!store.candidates.length) return;
      const rows = store.candidates.map((c) => subToDb({ ...c, sourceCandidateId: c.candidateKey || c.id }));
      const ids = store.candidates.map((c) => c.id);
      const { data, error } = await sb.from("subscriptions").insert(rows).select();
      if (error) {
        showToast(`Confirm failed: ${error.message}`);
        return;
      }
      await sb.from("subscription_candidates").update({ state: "confirmed" }).in("id", ids);
      store.subscriptions.push(...(data || []).map(dbToSub));
      store.candidates = [];
      renderAll();
      showToast(`Confirmed all ${data.length} services!`);
    });

    document.getElementById("openAddModalBtn").addEventListener("click", () => openModal("Add Subscription"));
    document.getElementById("modalPwToggle").addEventListener("click", () => {
      const pw = document.getElementById("fieldPassword");
      pw.type = pw.type === "password" ? "text" : "password";
    });
    document.getElementById("closeModalBtn").addEventListener("click", closeModal);
    document.getElementById("cancelModalBtn").addEventListener("click", closeModal);
    document.getElementById("subModalBackdrop").addEventListener("click", (e) => {
      if (e.target.id === "subModalBackdrop") closeModal();
    });

    document.getElementById("fieldCost").addEventListener("input", updateCostPreview);
    document.getElementById("fieldCycle").addEventListener("change", updateCostPreview);

    document.getElementById("subForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!currentUser) return;
      const id = document.getElementById("fieldId").value;
      const candId = document.getElementById("fieldCandidateId").value;
      const nameVal = document.getElementById("fieldName").value.trim();

      const row = subToDb({
        name: nameVal,
        service: document.getElementById("fieldService").value.trim() || nameVal,
        category: document.getElementById("fieldCategory").value,
        cost: Number(document.getElementById("fieldCost").value) || 0,
        billingCycle: document.getElementById("fieldCycle").value,
        nextBillDue: document.getElementById("fieldNextBillDue").value,
        nextRenewal: document.getElementById("fieldNextRenewal").value,
        autoRenews: document.getElementById("fieldAutoRenews").checked,
        freeTrialEnd: document.getElementById("fieldTrialEnd").value,
        paymentMethod: document.getElementById("fieldPaymentMethod").value.trim(),
        paymentLast4: document.getElementById("fieldLast4").value,
        username: document.getElementById("fieldUsername").value.trim(),
        accountNumber: document.getElementById("fieldAccountNumber").value.trim(),
        password: document.getElementById("fieldPassword").value,
        profilePin: document.getElementById("fieldProfilePin").value.trim(),
        loginUrl: document.getElementById("fieldLoginUrl").value.trim(),
        status: document.getElementById("fieldStatus").value,
        cancelUrl: document.getElementById("fieldCancelUrl").value.trim(),
        usedLast30d: document.getElementById("fieldUsed30d").checked,
        notes: document.getElementById("fieldNotes").value.trim()
      });

      if (id) {
        const { data, error } = await sb.from("subscriptions").update(row).eq("id", id).select().single();
        if (error) {
          showToast(`Update failed: ${error.message}`);
          return;
        }
        const idx = store.subscriptions.findIndex((s) => s.id === id);
        if (idx >= 0) store.subscriptions[idx] = dbToSub(data);
        closeModal();
        renderAll();
        showToast(`Updated "${nameVal}"`);
      } else {
        const { data, error } = await sb.from("subscriptions").insert(row).select().single();
        if (error) {
          showToast(`Save failed: ${error.message}`);
          return;
        }
        if (candId) {
          await sb.from("subscription_candidates").update({ state: "confirmed" }).eq("id", candId);
          store.candidates = store.candidates.filter((c) => c.id !== candId);
        }
        store.subscriptions.push(dbToSub(data));
        closeModal();
        renderAll();
        showToast(`Added "${nameVal}"`);
      }
    });

    document.getElementById("searchInput").addEventListener("input", (e) => {
      ui.search = e.target.value;
      renderBillingCycleBar();
      renderSubscriptions();
    });

    document.getElementById("statusSelect").addEventListener("change", (e) => {
      ui.statusFilter = e.target.value;
      renderBillingCycleBar();
      renderSubscriptions();
    });

    document.getElementById("sortSelect").addEventListener("change", (e) => {
      ui.sort = e.target.value;
      renderSubscriptions();
    });

    document.getElementById("exportCsvBtn").addEventListener("click", () => {
      moreMenu.classList.add("hidden");
      exportCsv();
    });

    document.getElementById("importCsvInput").addEventListener("change", (e) => {
      moreMenu.classList.add("hidden");
      const file = e.target.files && e.target.files[0];
      if (file) importFile(file);
      e.target.value = "";
    });
  }

  initTheme();
  bindEvents();
  initSupabaseAuth();
})();

(function () {
  'use strict';

  const PALETTES = [
    { id: 'mist', name: 'Nordic Mist', swatch: '#9ec2cd' },
    { id: 'sage', name: 'Sage Stone', swatch: '#9eb59c' },
    { id: 'sand', name: 'Warm Sand', swatch: '#cdbba6' },
    { id: 'slate', name: 'Coastal Slate', swatch: '#97afc7' },
    { id: 'mono', name: 'Monochrome', swatch: '#6b7280' },
    { id: 'clay', name: 'Soft Clay', swatch: '#c9a390' }
  ];

  const PALETTE_KEY = 'hypereyz_suite_palette';
  const validIds = new Set(PALETTES.map((p) => p.id));

  function getSavedPalette() {
    try {
      const p = localStorage.getItem(PALETTE_KEY);
      return validIds.has(p) ? p : 'mist';
    } catch (e) {
      return 'mist';
    }
  }

  function applyPalette(id) {
    const p = validIds.has(id) ? id : 'mist';
    document.documentElement.dataset.palette = p;
    document.body.dataset.palette = p;
    try { localStorage.setItem(PALETTE_KEY, p); } catch (e) {}
    document.querySelectorAll('.ed-palette-swatch').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.palette === p);
    });
  }

  function syncThemeLabel(btn) {
    const isDark =
      document.documentElement.getAttribute('data-theme') === 'dark' ||
      document.body.classList.contains('theme-dark');
    document.body.classList.toggle('theme-dark', isDark);
    if (btn) btn.textContent = isDark ? 'Light' : 'Dark';
  }

  function mountBar() {
    if (document.getElementById('edUtilityStrip')) return;

    const bar = document.createElement('div');
    bar.id = 'edUtilityStrip';
    bar.className = 'ed-utility-strip';
    bar.innerHTML = `
      <div class="ed-utility-inner">
        <span class="ed-utility-label">SubTracker · Family Subscription Manager</span>
        <div class="ed-utility-controls">
          <div class="ed-palette-swatches" aria-label="Color theme">
            ${PALETTES.map(
              (p) =>
                `<button type="button" class="ed-palette-swatch" data-palette="${p.id}" style="--sw:${p.swatch}" title="${p.name}"></button>`
            ).join('')}
          </div>
          <span class="ed-utility-sep"></span>
          <button type="button" class="ed-utility-btn" id="edThemeToggleBtn">Dark</button>
        </div>
      </div>
    `;
    document.body.insertBefore(bar, document.body.firstChild);

    bar.querySelectorAll('.ed-palette-swatch').forEach((btn) => {
      btn.addEventListener('click', () => applyPalette(btn.dataset.palette));
    });

    const toggleBtn = document.getElementById('edThemeToggleBtn');
    toggleBtn.addEventListener('click', () => {
      const nativeBtn = document.getElementById('themeToggleBtn');
      if (nativeBtn) {
        nativeBtn.click();
      } else {
        const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
      }
      setTimeout(() => syncThemeLabel(toggleBtn), 30);
    });

    const obs = new MutationObserver(() => syncThemeLabel(toggleBtn));
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    applyPalette(getSavedPalette());
    syncThemeLabel(toggleBtn);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountBar);
  } else {
    mountBar();
  }
})();

