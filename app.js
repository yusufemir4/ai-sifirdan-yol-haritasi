/* Lintu AI Yol Haritası (v3) — Sade, Modüler & Çift Kayıtlı Uygulama Mantığı
 * Harici kütüphane yoktur; ES module kullanılmaz, file:// ve GitHub Pages uyumludur.
 */
(function () {
  "use strict";

  const HAS_WINDOW = typeof window !== "undefined";
  const HAS_DOC = typeof document !== "undefined";
  const DATA = HAS_WINDOW ? window.ROADMAP_DATA : null;

  const STORAGE_KEY_V3 = "ai_roadmap_v3";
  const STORAGE_KEY_V2 = "ai_roadmap_state_v2";
  const STORAGE_KEY_THEME = "ai_roadmap_theme_v3";
  const STORAGE_KEY_TOUR = "ai_roadmap_tour_seen_v3";

  const IDB_NAME = "lintu_roadmap_db_v3";
  const IDB_STORE = "state";
  const IDB_KEY = "app_state";

  const ROLE_LABELS = {
    ortak: "Ortak Çekirdek",
    mimari: "Mimari & Mat.",
    veri: "Veri & Tokenizer",
    sistem: "GPU & Sistem",
    posttraining: "Post-Training & RL",
    eval: "Eval & Servis"
  };

  const TAB_TITLES = {
    baslangic: "0. Sıfırdan Başla, Yardım & 28 Temel Terim",
    seviyeler: "1. Seviyeler & Müfredat (6 Seviye · 24 Konu)",
    takvim: "2. 12 Aylık Yıllık & Aylık Takvim (48 Hafta)",
    tarih: "3. Olay Örgüsü (7 Perde) & Kronoloji",
    araclar: "4. Hesaplayıcılar, Ücretsiz GPU, AI & Ekip",
    kutuphane: "5. Doğrulanmış Kaynak Kütüphanesi & Denetim",
    matematik: "6. İleri Matematik Üssü (Lise → Araştırma)"
  };

  const TR_MONTHS = [
    "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
    "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"
  ];

  const DEFAULT_TOPIC_IDS = [
    "t-0-1", "t-0-2", "t-0-3", "t-0-4",
    "t-1-1", "t-1-2", "t-1-3", "t-1-4",
    "t-2-1", "t-2-2", "t-2-3", "t-2-4",
    "t-3-1", "t-3-2", "t-3-3", "t-3-4",
    "t-4-1", "t-4-2", "t-4-3", "t-4-4",
    "t-5-1", "t-5-2", "t-5-3", "t-5-4"
  ];

  const DEFAULT_WEEK_IDS = Array.from({ length: 12 }, (_, mIdx) => {
    const mStr = String(mIdx + 1).padStart(2, "0");
    return [1, 2, 3, 4].map((w) => `m${mStr}-w${w}`);
  }).flat();

  const DEFAULT_MATH_TOPIC_IDS = Array.from({ length: 9 }, (_, sIdx) =>
    [1, 2, 3, 4].map((t) => `mt-${sIdx}-${t}`)
  ).flat();

  const MATH_PACE_PRESETS = {
    prep: 10,
    ambitious: 16,
    beast: 24
  };

  const VRAM_PRESETS = {
    tinystories10m: { paramsM: 10, mode: "mixed", batch: 8, seq: 512, hidden: 256, layers: 6, gradCkpt: false, unsloth: false },
    "gpt2-124m": { paramsM: 124, mode: "mixed", batch: 4, seq: 512, hidden: 768, layers: 12, gradCkpt: true, unsloth: false },
    llama1b: { paramsM: 1000, mode: "mixed", batch: 2, seq: 1024, hidden: 2048, layers: 16, gradCkpt: true, unsloth: false },
    "qwen7b-qlora": { paramsM: 7000, mode: "qlora", batch: 2, seq: 1024, hidden: 3584, layers: 28, gradCkpt: true, unsloth: true }
  };

  let appState = loadInitialState();
  let currentTabId = "baslangic";
  let activeLevelId = "all";
  let activeMathStageId = "all";
  let mathDiagAnswers = [1, 0, 0, 0, 0, 0, 0, 0, 0];
  let calViewMode = "annual";
  let selectedCalMonth = 1;
  let personalViewYear = new Date().getFullYear();
  let personalViewMonth = new Date().getMonth();
  let selectedPersonalDate = toLocalDateKey(new Date());
  let histViewMode = "story";
  let libBookmarkOnly = false;
  let tourStepIndex = 0;

  /* ---------- Yardımcılar ---------- */
  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function $(id) {
    return HAS_DOC ? document.getElementById(id) : null;
  }

  function getTopicIds() {
    if (DATA && Array.isArray(DATA.LEVEL_GROUPS) && DATA.LEVEL_GROUPS.length) {
      return DATA.LEVEL_GROUPS.flatMap((lvl) => (lvl.topics || []).map((t) => t.id));
    }
    return DEFAULT_TOPIC_IDS;
  }

  function getWeekIds() {
    if (DATA && Array.isArray(DATA.ANNUAL_CALENDAR) && DATA.ANNUAL_CALENDAR.length) {
      return DATA.ANNUAL_CALENDAR.flatMap((m) => (m.weeks || []).map((w) => w.id));
    }
    return DEFAULT_WEEK_IDS;
  }

  function getMathTopicIds() {
    const mathData = DATA && DATA.MATH_ROADMAP;
    if (mathData && Array.isArray(mathData.stages) && mathData.stages.length) {
      return mathData.stages.flatMap((st) => (st.topics || []).map((t) => t.id));
    }
    return DEFAULT_MATH_TOPIC_IDS;
  }

  function getResourceMap() {
    const map = {};
    if (DATA && Array.isArray(DATA.ALL_RESOURCES)) {
      DATA.ALL_RESOURCES.forEach((r) => { map[r.id] = r; });
    }
    return map;
  }

  function createEmptyMember(role) {
    return {
      role: ROLE_LABELS[role] ? role : "ortak",
      topics: {},
      weeks: {},
      mathTopics: {},
      mathPapers: {},
      bookmarks: {},
      activityLog: {},
      loginDays: []
    };
  }

  function cleanBoolMap(obj) {
    const out = {};
    if (!obj || typeof obj !== "object") return out;
    Object.keys(obj).forEach((k) => {
      if (obj[k]) out[k] = true;
    });
    return out;
  }

  function cleanActivityLog(rawLog) {
    const out = {};
    if (!rawLog || typeof rawLog !== "object") return out;
    Object.entries(rawLog).forEach(([dateKey, entry]) => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dateKey) || !entry || typeof entry !== "object") return;
      const items = Array.isArray(entry.items)
        ? Array.from(new Set(entry.items.map((x) => String(x || "").trim()).filter(Boolean)))
        : [];
      const checkIns = Math.max(0, Math.floor(Number(entry.checkIns) || 0));
      const note = typeof entry.note === "string" ? entry.note.trim().slice(0, 240) : "";
      if (items.length > 0 || checkIns > 0 || note) {
        out[dateKey] = { items, checkIns, note };
      }
    });
    return out;
  }

  function normalizeState(raw) {
    const base = {
      activeMember: "Yusuf",
      startMonth: "2026-11",
      members: {
        Yusuf: createEmptyMember("ortak")
      }
    };
    if (!raw || typeof raw !== "object") return base;

    if (raw.startMonth === "relative" || /^\d{4}-\d{2}$/.test(String(raw.startMonth || ""))) {
      base.startMonth = String(raw.startMonth);
    }

    if (raw.members && typeof raw.members === "object") {
      const nextMembers = {};
      Object.entries(raw.members).forEach(([name, m]) => {
        const cleanName = String(name).trim() || "Üye";
        nextMembers[cleanName] = {
          role: m && ROLE_LABELS[m.role] ? m.role : "ortak",
          topics: cleanBoolMap(m && m.topics),
          weeks: cleanBoolMap(m && m.weeks),
          mathTopics: cleanBoolMap(m && m.mathTopics),
          mathPapers: cleanBoolMap(m && m.mathPapers),
          bookmarks: cleanBoolMap(m && m.bookmarks),
          activityLog: cleanActivityLog(m && m.activityLog),
          loginDays: Array.isArray(m && m.loginDays)
            ? Array.from(new Set(m.loginDays.map((x) => String(x || "")).filter((x) => /^\d{4}-\d{2}-\d{2}$/.test(x)))).sort()
            : []
        };
      });
      if (Object.keys(nextMembers).length > 0) {
        base.members = nextMembers;
      }
    }

    base.activeMember = raw.activeMember && base.members[raw.activeMember]
      ? raw.activeMember
      : Object.keys(base.members)[0];

    return base;
  }

  function loadInitialState() {
    if (typeof localStorage === "undefined") {
      return normalizeState(null);
    }
    try {
      const rawV3 = localStorage.getItem(STORAGE_KEY_V3);
      if (rawV3) {
        return normalizeState(JSON.parse(rawV3));
      }
      const rawV2 = localStorage.getItem(STORAGE_KEY_V2);
      if (rawV2) {
        const parsedV2 = JSON.parse(rawV2);
        const migrated = normalizeState(null);
        if (parsedV2 && parsedV2.profiles && typeof parsedV2.profiles === "object") {
          const members = {};
          Object.entries(parsedV2.profiles).forEach(([name, prof]) => {
            const cleanName = String(name).trim() || "Üye";
            members[cleanName] = createEmptyMember(prof && prof.role);
          });
          if (Object.keys(members).length > 0) {
            migrated.members = members;
            migrated.activeMember = parsedV2.activeProfile && members[parsedV2.activeProfile]
              ? parsedV2.activeProfile
              : Object.keys(members)[0];
          }
        }
        localStorage.setItem(STORAGE_KEY_V3, JSON.stringify(migrated));
        return migrated;
      }
    } catch (err) {
      console.warn("Durum okuma hatası:", err);
    }
    return normalizeState(null);
  }

  function getActiveMember() {
    if (!appState.members[appState.activeMember]) {
      appState.members[appState.activeMember] = createEmptyMember("ortak");
    }
    return appState.members[appState.activeMember];
  }

  function getState() {
    return appState;
  }

  /* ---------- Çift Sessiz Otomatik Kayıt (localStorage + IndexedDB) ---------- */
  function openIdb() {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === "undefined") {
        reject(new Error("indexedDB yok"));
        return;
      }
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  function writeIndexedDb(stateObj) {
    if (typeof indexedDB === "undefined") return;
    openIdb()
      .then((db) => new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).put(stateObj, IDB_KEY);
        tx.oncomplete = () => { db.close(); resolve(); };
        tx.onerror = () => { db.close(); reject(tx.error); };
      }))
      .catch(() => {});
  }

  function hydrateFromIndexedDbIfNeeded() {
    if (typeof indexedDB === "undefined" || typeof localStorage === "undefined") return;
    if (localStorage.getItem(STORAGE_KEY_V3)) return;
    openIdb()
      .then((db) => new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, "readonly");
        const req = tx.objectStore(IDB_STORE).get(IDB_KEY);
        req.onsuccess = () => { db.close(); resolve(req.result); };
        req.onerror = () => { db.close(); reject(req.error); };
      }))
      .then((stored) => {
        if (stored && typeof stored === "object") {
          appState = normalizeState(stored);
          try {
            localStorage.setItem(STORAGE_KEY_V3, JSON.stringify(appState));
          } catch (_) {}
          refreshAllProgressUI();
        }
      })
      .catch(() => {});
  }

  function saveState() {
    if (typeof localStorage !== "undefined") {
      try {
        localStorage.setItem(STORAGE_KEY_V3, JSON.stringify(appState));
      } catch (err) {
        console.warn("localStorage kaydı başarısız:", err);
      }
    }
    writeIndexedDb(appState);

    const hint = $("sidebarSaveHint");
    if (hint) {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      hint.textContent = `Bu tarayıcıya kaydedildi · ${hh}:${mm}`;
    }
  }

  /* ---------- Kısa Sync Kodu (LINTU3-...) ---------- */
  function packBitmaskHex(ids, map) {
    let hex = "";
    for (let i = 0; i < ids.length; i += 4) {
      let nibble = 0;
      for (let b = 0; b < 4; b++) {
        const id = ids[i + b];
        if (id && map && map[id]) {
          nibble |= (1 << b);
        }
      }
      hex += nibble.toString(16);
    }
    return hex;
  }

  function unpackBitmaskHex(hex, ids) {
    const out = {};
    const clean = String(hex || "").toLowerCase();
    for (let i = 0; i < ids.length; i += 4) {
      const nibble = parseInt(clean[i / 4] || "0", 16);
      if (Number.isNaN(nibble)) continue;
      for (let b = 0; b < 4; b++) {
        const id = ids[i + b];
        if (id && (nibble & (1 << b))) {
          out[id] = true;
        }
      }
    }
    return out;
  }

  function utf8ToBase64Url(str) {
    let b64 = "";
    if (typeof TextEncoder !== "undefined" && typeof btoa === "function") {
      const bytes = new TextEncoder().encode(str);
      let bin = "";
      bytes.forEach((b) => { bin += String.fromCharCode(b); });
      b64 = btoa(bin);
    } else if (typeof Buffer !== "undefined") {
      b64 = Buffer.from(str, "utf8").toString("base64");
    } else {
      b64 = btoa(unescape(encodeURIComponent(str)));
    }
    return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function base64UrlToUtf8(b64Url) {
    let b64 = String(b64Url || "").replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4 !== 0) b64 += "=";
    if (typeof TextDecoder !== "undefined" && typeof atob === "function") {
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new TextDecoder().decode(bytes);
    }
    if (typeof Buffer !== "undefined") {
      return Buffer.from(b64, "base64").toString("utf8");
    }
    return decodeURIComponent(escape(atob(b64)));
  }

  function encodeSyncCode(memberNameOverride) {
    const name = memberNameOverride && appState.members[memberNameOverride]
      ? memberNameOverride
      : appState.activeMember;
    const member = appState.members[name] || createEmptyMember("ortak");
    const compactDays = Object.entries(member.activityLog || {})
      .map(([dk, entry]) => [dk, getActivityCount(entry)])
      .filter(([, cnt]) => cnt > 0)
      .sort((a, b) => a[0].localeCompare(b[0]))
      .slice(-90)
      .map(([dk, cnt]) => `${dk.replace(/-/g, "").slice(2)}:${cnt}`);
    const compactLogins = (member.loginDays || [])
      .filter((dk) => /^\d{4}-\d{2}-\d{2}$/.test(dk))
      .sort()
      .slice(-90)
      .map((dk) => dk.replace(/-/g, "").slice(2));
    const payload = {
      v: 3,
      n: name,
      r: member.role,
      s: appState.startMonth,
      t: packBitmaskHex(getTopicIds(), member.topics),
      w: packBitmaskHex(getWeekIds(), member.weeks),
      b: Object.keys(member.bookmarks || {}).filter((k) => member.bookmarks[k])
    };
    const mathHex = packBitmaskHex(getMathTopicIds(), member.mathTopics);
    if (/[1-9a-f]/i.test(mathHex)) payload.m = mathHex;
    if (compactDays.length > 0) payload.a = compactDays;
    if (compactLogins.length > 0) payload.l = compactLogins;
    return "LINTU3-" + utf8ToBase64Url(JSON.stringify(payload));
  }

  function decodeSyncCode(code) {
    const trimmed = String(code || "").trim();
    if (!trimmed.startsWith("LINTU3-")) return null;
    try {
      const jsonStr = base64UrlToUtf8(trimmed.slice(7));
      const parsed = JSON.parse(jsonStr);
      if (!parsed || parsed.v !== 3 || typeof parsed.n !== "string") return null;
      const bookmarks = {};
      if (Array.isArray(parsed.b)) {
        parsed.b.forEach((id) => {
          if (id) bookmarks[String(id)] = true;
        });
      }
      const activityLog = {};
      if (Array.isArray(parsed.a)) {
        parsed.a.forEach((token) => {
          const m = /^(\d{2})(\d{2})(\d{2}):(\d+)$/.exec(String(token || ""));
          if (!m) return;
          const dk = `20${m[1]}-${m[2]}-${m[3]}`;
          const cnt = Math.max(0, Number(m[4]) || 0);
          if (cnt > 0) activityLog[dk] = { items: [], checkIns: cnt, note: "" };
        });
      }
      const loginDays = Array.isArray(parsed.l)
        ? parsed.l.map((tok) => {
          const m = /^(\d{2})(\d{2})(\d{2})$/.exec(String(tok || ""));
          return m ? `20${m[1]}-${m[2]}-${m[3]}` : null;
        }).filter(Boolean).sort()
        : [];
      return {
        memberName: parsed.n.trim() || "Üye",
        role: ROLE_LABELS[parsed.r] ? parsed.r : "ortak",
        startMonth: parsed.s === "relative" || /^\d{4}-\d{2}$/.test(String(parsed.s || ""))
          ? String(parsed.s)
          : "2026-11",
        topics: unpackBitmaskHex(parsed.t, getTopicIds()),
        weeks: unpackBitmaskHex(parsed.w, getWeekIds()),
        mathTopics: parsed.m ? unpackBitmaskHex(parsed.m, getMathTopicIds()) : {},
        bookmarks,
        activityLog,
        loginDays
      };
    } catch (_) {
      return null;
    }
  }

  function applyDecodedSync(decoded) {
    if (!decoded) return false;
    appState.members[decoded.memberName] = {
      role: decoded.role,
      topics: decoded.topics,
      weeks: decoded.weeks,
      mathTopics: cleanBoolMap(decoded.mathTopics),
      mathPapers: cleanBoolMap(decoded.mathPapers),
      bookmarks: decoded.bookmarks,
      activityLog: cleanActivityLog(decoded.activityLog),
      loginDays: Array.isArray(decoded.loginDays) ? decoded.loginDays : []
    };
    appState.activeMember = decoded.memberName;
    appState.startMonth = decoded.startMonth;
    saveState();
    return true;
  }

  function checkUrlSyncParam() {
    if (!HAS_WINDOW || !window.location || typeof URLSearchParams === "undefined") return;
    try {
      const params = new URLSearchParams(window.location.search);
      const syncCode = params.get("sync");
      if (!syncCode) return;
      const decoded = decodeSyncCode(syncCode);
      if (decoded && applyDecodedSync(decoded)) {
        showToast(`${decoded.memberName} ilerlemesi Sync bağlantısından yüklendi.`);
      }
      params.delete("sync");
      const qs = params.toString();
      const cleanUrl = window.location.pathname + (qs ? "?" + qs : "") + window.location.hash;
      if (window.history && typeof window.history.replaceState === "function") {
        window.history.replaceState(null, "", cleanUrl);
      }
    } catch (_) {}
  }

  /* ---------- Günlük Çalışma Kaydı & Seri Hesaplayıcı ---------- */
  const TR_DAYS_FULL = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];

  function toLocalDateKey(dateObj) {
    const d = dateObj instanceof Date ? dateObj : new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function parseDateKey(dateKey) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateKey || ""));
    if (!m) return new Date();
    return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  }

  function formatFullTurkishDate(dateKey) {
    const d = parseDateKey(dateKey);
    return `${d.getDate()} ${TR_MONTHS[d.getMonth()]} ${d.getFullYear()}, ${TR_DAYS_FULL[d.getDay()]}`;
  }

  function getActivityCount(entry) {
    if (!entry || typeof entry !== "object") return 0;
    const itemCount = Array.isArray(entry.items) ? entry.items.length : 0;
    const checkCount = Math.max(0, Math.floor(Number(entry.checkIns) || 0));
    return itemCount + checkCount;
  }

  function getActivityLevel(count) {
    if (count <= 0) return 0;
    if (count === 1) return 1;
    if (count === 2) return 2;
    if (count <= 4) return 3;
    return 4;
  }

  function ensureDayEntry(member, dateKey) {
    if (!member.activityLog || typeof member.activityLog !== "object") {
      member.activityLog = {};
    }
    if (!member.activityLog[dateKey]) {
      member.activityLog[dateKey] = { items: [], checkIns: 0, note: "" };
    }
    return member.activityLog[dateKey];
  }

  function pruneDayEntry(member, dateKey) {
    if (!member.activityLog || !member.activityLog[dateKey]) return;
    const e = member.activityLog[dateKey];
    if ((!e.items || e.items.length === 0) && (!e.checkIns || e.checkIns <= 0) && !e.note) {
      delete member.activityLog[dateKey];
    }
  }

  function logItemCompletion(member, itemId, completed, dateOverride) {
    if (!member || !itemId) return;
    if (!member.activityLog || typeof member.activityLog !== "object") {
      member.activityLog = {};
    }
    const targetKey = dateOverride || toLocalDateKey(new Date());
    if (completed) {
      const entry = ensureDayEntry(member, targetKey);
      if (!entry.items.includes(itemId)) {
        entry.items.push(itemId);
      }
    } else {
      Object.keys(member.activityLog).forEach((dk) => {
        const entry = member.activityLog[dk];
        if (entry && Array.isArray(entry.items) && entry.items.includes(itemId)) {
          entry.items = entry.items.filter((x) => x !== itemId);
          pruneDayEntry(member, dk);
        }
      });
    }
  }

  function addManualStudyCheckIn(member, dateKey) {
    if (!member) return;
    const dk = dateKey || toLocalDateKey(new Date());
    const entry = ensureDayEntry(member, dk);
    entry.checkIns = (Number(entry.checkIns) || 0) + 1;
  }

  function clearDayActivity(member, dateKey) {
    if (!member || !member.activityLog || !dateKey) return;
    const entry = member.activityLog[dateKey];
    if (!entry) return;
    entry.checkIns = 0;
    entry.note = "";
    pruneDayEntry(member, dateKey);
  }

  function setDayNote(member, dateKey, noteText) {
    if (!member || !dateKey) return;
    const clean = String(noteText || "").trim().slice(0, 240);
    if (!clean && (!member.activityLog || !member.activityLog[dateKey])) return;
    const entry = ensureDayEntry(member, dateKey);
    entry.note = clean;
    pruneDayEntry(member, dateKey);
  }

  function resolveActivityLabel(itemId) {
    if (DATA && Array.isArray(DATA.LEVEL_GROUPS)) {
      for (const lvl of DATA.LEVEL_GROUPS) {
        const t = (lvl.topics || []).find((x) => x.id === itemId);
        if (t) return `${lvl.badge} · ${t.title}`;
      }
    }
    if (DATA && Array.isArray(DATA.ANNUAL_CALENDAR)) {
      for (const mo of DATA.ANNUAL_CALENDAR) {
        const w = (mo.weeks || []).find((x) => x.id === itemId);
        if (w) return `Ay ${mo.month} · Hafta ${w.week}: ${w.title}`;
      }
    }
    if (DATA && DATA.MATH_ROADMAP && Array.isArray(DATA.MATH_ROADMAP.stages)) {
      for (const st of DATA.MATH_ROADMAP.stages) {
        const mt = (st.topics || []).find((x) => x.id === itemId);
        if (mt) {
          const code = st.stageNum !== undefined ? `M${st.stageNum}` : (st.badge || "M");
          return `Matematik · ${code} · ${mt.title}`;
        }
      }
    }
    if (DATA && DATA.MATH_ROADMAP && Array.isArray(DATA.MATH_ROADMAP.paperMathMap)) {
      const pm = DATA.MATH_ROADMAP.paperMathMap.find((x) => x.id === itemId);
      if (pm) return `Makale · ${pm.title}`;
    }
    return itemId;
  }

  function computeConsecutiveStreaks(sortedDateKeys, nowDate) {
    const activeKeys = Array.from(new Set(sortedDateKeys || [])).sort();
    const activeSet = new Set(activeKeys);

    const today = nowDate instanceof Date ? new Date(nowDate.getFullYear(), nowDate.getMonth(), nowDate.getDate()) : new Date();
    const cleanToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const todayPrefix = `${cleanToday.getFullYear()}-${String(cleanToday.getMonth() + 1).padStart(2, "0")}`;
    const thisMonthDays = activeKeys.filter((k) => k.startsWith(todayPrefix)).length;

    let currentStreak = 0;
    const cursor = new Date(cleanToday);
    if (!activeSet.has(toLocalDateKey(cursor))) {
      cursor.setDate(cursor.getDate() - 1);
    }
    while (activeSet.has(toLocalDateKey(cursor))) {
      currentStreak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }

    let longestStreak = 0;
    let run = 0;
    let prevDate = null;
    activeKeys.forEach((dk) => {
      const cur = parseDateKey(dk);
      if (prevDate) {
        const diffDays = Math.round((cur - prevDate) / 86400000);
        run = diffDays === 1 ? run + 1 : 1;
      } else {
        run = 1;
      }
      if (run > longestStreak) longestStreak = run;
      prevDate = cur;
    });

    return {
      totalDays: activeKeys.length,
      thisMonthDays,
      currentStreak,
      longestStreak
    };
  }

  function computeStreakStats(activityLog, nowDate) {
    const log = activityLog && typeof activityLog === "object" ? activityLog : {};
    const activeKeys = Object.keys(log)
      .filter((k) => /^\d{4}-\d{2}-\d{2}$/.test(k) && getActivityCount(log[k]) > 0);
    return computeConsecutiveStreaks(activeKeys, nowDate);
  }

  function recordDailyLogin(member, nowDate) {
    if (!member) return false;
    if (!Array.isArray(member.loginDays)) member.loginDays = [];
    const dk = toLocalDateKey(nowDate instanceof Date ? nowDate : new Date());
    if (member.loginDays.includes(dk)) return false;
    member.loginDays.push(dk);
    member.loginDays = Array.from(new Set(member.loginDays)).sort();
    return true;
  }

  function computeLoginStreak(loginDays, nowDate) {
    const valid = Array.isArray(loginDays)
      ? loginDays.filter((k) => /^\d{4}-\d{2}-\d{2}$/.test(k))
      : [];
    return computeConsecutiveStreaks(valid, nowDate);
  }

  function getMotivationMessage(loginStreak, studyStreak, pct) {
    if (loginStreak >= 30) {
      return `Efsanevi disiplin! ${loginStreak} gündür üst üste buradasın. Büyük modeller sabırlı mühendislerin elinden çıkar.`;
    }
    if (loginStreak >= 14) {
      return `Harika tempo! ${loginStreak} günlük giriş serisiyle artık bu yolculuğu kalıcı bir alışkanlığa çevirdin.`;
    }
    if (loginStreak >= 7) {
      return `Tam 1 haftalık (${loginStreak} gün) kesintisiz seri! Her gün 20 dakika bile bir yılda dev fark yaratır.`;
    }
    if (loginStreak >= 3) {
      return `Güzel gidiyorsun! ${loginStreak} gündür seriyi bozmadın. Bugün 1 konu veya 10 dakikalık okuma ile devam et.`;
    }
    if (studyStreak >= 1) {
      return `Bugün çalışmanı kaydettin, harika başlangıç! Yarın tekrar uğrayarak seriyi büyüt.`;
    }
    if (pct >= 25) {
      return `Yolun %${pct}'ini geride bıraktın! Bugün küçük bir adım atarak giriş ve çalışma serini tazele.`;
    }
    return `Hoş geldin! İlk gün en önemli gündür. Bugün sadece 1 kavram öğrenip "Bugün Çalıştım"a basman yeterli.`;
  }

  /* ---------- Takvim Ay Etiketi ---------- */
  function formatCalendarMonthLabel(monthIndex1Based, startMonth) {
    const idx = Math.max(1, Number(monthIndex1Based) || 1);
    const sm = startMonth !== undefined ? startMonth : appState.startMonth;
    if (!sm || sm === "relative" || !/^\d{4}-\d{2}$/.test(sm)) {
      return `Ay ${idx}`;
    }
    const [yStr, mStr] = sm.split("-");
    const baseYear = Number(yStr);
    const baseMonth = Number(mStr);
    if (!baseYear || baseMonth < 1 || baseMonth > 12) return `Ay ${idx}`;
    const totalMonths = baseYear * 12 + (baseMonth - 1) + (idx - 1);
    const targetYear = Math.floor(totalMonths / 12);
    const targetMonth = totalMonths % 12;
    return `${TR_MONTHS[targetMonth]} ${targetYear}`;
  }

  /* ---------- Toast & Pano Kopyalama ---------- */
  function showToast(message) {
    const container = $("toastContainer");
    if (!container) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 3200);
  }

  function copyText(text, successMsg) {
    if (!text) return;
    if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => showToast(successMsg || "Panoya kopyalandı."))
        .catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    if (!HAS_DOC) return;
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg || "Panoya kopyalandı.");
    } catch (_) {
      showToast("Kopyalama başarısız; metni elle seçebilirsiniz.");
    }
    ta.remove();
  }

  /* ---------- Tema ---------- */
  function applyTheme(theme) {
    const next = theme === "dark" ? "dark" : "light";
    if (HAS_DOC) {
      document.documentElement.setAttribute("data-theme", next);
    }
    if (typeof localStorage !== "undefined") {
      try { localStorage.setItem(STORAGE_KEY_THEME, next); } catch (_) {}
    }
    const btn = $("themeToggle");
    if (btn) {
      btn.textContent = next === "dark" ? "☀️ Aydınlık Tema" : "🌙 Koyu Tema";
    }
  }

  function initTheme() {
    let saved = "light";
    if (typeof localStorage !== "undefined") {
      try {
        saved = localStorage.getItem(STORAGE_KEY_THEME) || "light";
      } catch (_) {}
    }
    applyTheme(saved);
  }

  /* ---------- Sekme & Alt Sekme Navigasyonu ---------- */
  function switchTab(tabId) {
    if (!TAB_TITLES[tabId]) return;
    currentTabId = tabId;

    if (HAS_DOC) {
      document.querySelectorAll(".nav-btn[data-tab]").forEach((btn) => {
        const active = btn.getAttribute("data-tab") === tabId;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });
      document.querySelectorAll(".tab-panel").forEach((panel) => {
        panel.classList.toggle("active", panel.id === `tab-${tabId}`);
      });

      const titleEl = $("topbarTitle");
      if (titleEl) titleEl.textContent = TAB_TITLES[tabId];

      // Mobil menüyü kapat
      const sidebar = $("sidebar");
      const backdrop = $("sidebarBackdrop");
      if (sidebar) sidebar.classList.remove("open");
      if (backdrop) backdrop.classList.remove("open");
    }

    updateMascotTip(tabId);
  }

  function switchSubtab(group, subtabId) {
    if (!HAS_DOC) return;
    document.querySelectorAll(`[data-subtab-group="${group}"][data-subtab]`).forEach((btn) => {
      const isMatch = btn.getAttribute("data-subtab") === subtabId;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-selected", isMatch ? "true" : "false");
    });

    const container = document.querySelectorAll(`.sub-panel[data-subtab-group="${group}"], #tab-${group} .sub-panel`);
    container.forEach((panel) => {
      const isMatch = panel.id === subtabId;
      panel.classList.toggle("active", isMatch);
      if (isMatch) panel.removeAttribute("hidden");
      else panel.setAttribute("hidden", "");
    });
  }

  function updateMascotTip(tabId) {
    const tipEl = $("mascotTipText");
    if (!tipEl || !DATA || !DATA.MASCOT_TAB_TIPS) return;
    const mathFallback = "İleri Matematik Üssü'nde liseden araştırmaya 9 aşamalı yol haritası, kişisel haftalık planlayıcı ve TAÜ Almanca terimler sözlüğü seni bekliyor!";
    tipEl.textContent = DATA.MASCOT_TAB_TIPS[tabId]
      || (tabId === "matematik" ? mathFallback : DATA.MASCOT_TAB_TIPS.baslangic)
      || "";
  }

  /* ---------- İlerleme Özeti & Sayıcılar ---------- */
  function getProgressMetrics() {
    const member = getActiveMember();
    const topicIds = getTopicIds();
    const weekIds = getWeekIds();
    const mathIds = getMathTopicIds();
    const doneTopics = topicIds.filter((id) => Boolean(member.topics[id])).length;
    const doneWeeks = weekIds.filter((id) => Boolean(member.weeks[id])).length;
    const doneMath = mathIds.filter((id) => Boolean(member.mathTopics && member.mathTopics[id])).length;
    const totalItems = topicIds.length + weekIds.length;
    const doneTotal = doneTopics + doneWeeks;
    const pct = totalItems > 0 ? Math.round((doneTotal / totalItems) * 100) : 0;
    const mathPct = mathIds.length > 0 ? Math.round((doneMath / mathIds.length) * 100) : 0;
    return {
      doneTopics,
      totalTopics: topicIds.length,
      doneWeeks,
      totalWeeks: weekIds.length,
      doneMath,
      totalMath: mathIds.length,
      mathPct,
      pct
    };
  }

  function updateHeaderAndSidebarProgress() {
    const m = getProgressMetrics();
    const member = getActiveMember();

    const setTxt = (id, val) => {
      const el = $(id);
      if (el) el.textContent = val;
    };

    setTxt("navCountLevels", `${m.doneTopics}/${m.totalTopics}`);
    setTxt("navCountCalendar", `${m.doneWeeks}/${m.totalWeeks}`);
    setTxt("navCountTimeline", DATA && DATA.TIMELINE_ITEMS ? String(DATA.TIMELINE_ITEMS.length) : "82");
    setTxt("navCountLibrary", DATA && DATA.ALL_RESOURCES ? String(DATA.ALL_RESOURCES.length) : "143");
    setTxt("navCountMath", `${m.doneMath}/${m.totalMath}`);

    setTxt("sidebarMemberLabel", `${appState.activeMember} · ${ROLE_LABELS[member.role] || member.role}`);
    setTxt("sidebarProgressPct", `%${m.pct}`);
    const bar = $("sidebarProgressBar");
    if (bar) bar.style.width = `${m.pct}%`;

    setTxt("heroLevelProgress", `${m.doneTopics}/${m.totalTopics}`);
    setTxt("heroCalendarProgress", `${m.doneWeeks}/${m.totalWeeks}`);
    setTxt("heroResourceCount", DATA && DATA.ALL_RESOURCES ? String(DATA.ALL_RESOURCES.length) : "143");

    const loginStats = computeLoginStreak(member.loginDays);
    const studyStats = computeStreakStats(member.activityLog);
    setTxt("topbarStreakBadge", `🔥 ${loginStats.currentStreak} Gün Giriş`);

    renderMotivationBanner(member, loginStats, studyStats, m);
  }

  function renderMotivationBanner(member, loginStats, studyStats, metrics) {
    const card = $("motivationStreakCard");
    if (!card) return;
    const msg = getMotivationMessage(loginStats.currentStreak, studyStats.currentStreak, metrics.pct);
    const loginSet = new Set(Array.isArray(member.loginDays) ? member.loginDays : []);
    const log = member.activityLog || {};

    const strip = [];
    const now = new Date();
    for (let i = 13; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      const dk = toLocalDateKey(d);
      const studied = getActivityCount(log[dk]) > 0;
      const loggedIn = loginSet.has(dk);
      const cls = studied ? "studied" : (loggedIn ? "login-only" : "");
      const statusTxt = studied ? "Çalışma kayıtlı" : (loggedIn ? "Giriş yapıldı" : "Kayıt yok");
      strip.push(`<span class="streak-dot-day ${cls}" title="${escapeHtml(formatFullTurkishDate(dk))}: ${statusTxt}"></span>`);
    }

    card.innerHTML = `
      <div class="streak-banner-left">
        <img class="streak-mascot-icon" src="./assets/brand/mascot-head.png" alt="Lintu maskotu" />
        <div>
          <div class="streak-badges-row">
            <span class="badge badge-warn">🔥 Giriş Serisi: ${loginStats.currentStreak} gün</span>
            <span class="badge badge-ok">⚡ Çalışma Serisi: ${studyStats.currentStreak} gün</span>
            <span class="badge">🏆 Rekor: ${Math.max(loginStats.longestStreak, studyStats.longestStreak)} gün</span>
          </div>
          <p class="small" style="margin:0;"><strong>Lintu:</strong> ${escapeHtml(msg)}</p>
        </div>
      </div>
      <div class="streak-banner-right">
        <div class="streak-14-strip" aria-label="Son 14 gün giriş ve çalışma özeti">${strip.join("")}</div>
        <div class="inline-row">
          <button type="button" class="btn btn-primary btn-xs" data-quick-checkin>✓ Bugün Çalıştım (+1)</button>
          <button type="button" class="btn btn-xs" data-open-heatmap>Isı Haritasını Gör →</button>
        </div>
      </div>
    `;
  }

  /* ---------- 0. Başlangıç Sekmesi ---------- */
  function renderBeginnerSection() {
    if (!DATA || !DATA.BEGINNER_GUIDE) return;
    const bg = DATA.BEGINNER_GUIDE;

    const sevenGrid = $("sevenDayPlanGrid");
    if (sevenGrid) {
      sevenGrid.innerHTML = (bg.sevenDayPlan || []).map((d) => `
        <article class="card">
          <div class="card-head">
            <span class="badge badge-brand">${escapeHtml(d.day)}</span>
          </div>
          <h4 class="card-title">${escapeHtml(d.title)}</h4>
          <p class="small muted">${escapeHtml(d.goal)}</p>
          <ul class="clean-list small">
            ${(d.steps || []).map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
          </ul>
        </article>
      `).join("");
    }

    const helpGrid = $("helpChannelsGrid");
    if (helpGrid) {
      helpGrid.innerHTML = (bg.helpChannels || []).map((h) => `
        <article class="card">
          <div class="card-head">
            <span class="badge">${escapeHtml(h.tag)}</span>
          </div>
          <h4 class="card-title">${escapeHtml(h.name)}</h4>
          <p class="small">${escapeHtml(h.when)}</p>
          <div class="card-foot">
            <span></span>
            <a class="btn btn-primary btn-xs" href="${escapeHtml(h.url)}" target="_blank" rel="noopener noreferrer">Kanala Git ↗</a>
          </div>
        </article>
      `).join("");
    }

    const emailEl = $("advisorEmailText");
    if (emailEl) {
      emailEl.textContent = bg.advisorEmailTemplate || "";
    }

    const realityGrid = $("realityGrid");
    if (realityGrid && Array.isArray(DATA.REALITY_BENCHMARKS)) {
      realityGrid.innerHTML = DATA.REALITY_BENCHMARKS.map((r) => `
        <article class="card">
          <div class="card-head">
            <span class="badge ${r.verdictType === "warn" ? "badge-warn" : "badge-ok"}">${escapeHtml(r.verdict)}</span>
            <span class="small muted">${escapeHtml(r.metric)}</span>
          </div>
          <h4 class="card-title">${escapeHtml(r.title)}</h4>
          <p class="small">${escapeHtml(r.summary)}</p>
          <div class="where-used-box small"><strong>Çıkarım:</strong> ${escapeHtml(r.takeaway)}</div>
          <div class="card-foot">
            <span class="small muted">${escapeHtml(r.sourceLabel)}</span>
            <a class="btn btn-xs" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">Kaynak ↗</a>
          </div>
        </article>
      `).join("");
    }

    renderGlossary();
  }

  function renderGlossary() {
    if (!DATA || !DATA.BEGINNER_GUIDE) return;
    const grid = $("glossaryGrid");
    if (!grid) return;
    const q = ($("glossarySearch") ? $("glossarySearch").value : "").trim().toLowerCase();
    const list = (DATA.BEGINNER_GUIDE.glossary || []).filter((g) => {
      if (!q) return true;
      return `${g.term} ${g.plain} ${g.analogy} ${g.module}`.toLowerCase().includes(q);
    });
    const badge = $("glossaryCountBadge");
    if (badge) badge.textContent = `${list.length} terim`;

    grid.innerHTML = list.map((g) => `
      <article class="card">
        <div class="card-head">
          <h4 class="card-title">${escapeHtml(g.term)}</h4>
          <span class="badge">${escapeHtml(g.module)}</span>
        </div>
        <p class="small">${escapeHtml(g.plain)}</p>
        <div class="where-used-box small"><strong>Günlük Benzetme:</strong> ${escapeHtml(g.analogy)}</div>
      </article>
    `).join("");
  }

  /* ---------- 1. Seviyeler & Müfredat ---------- */
  function renderLevelsTab() {
    if (!DATA || !Array.isArray(DATA.LEVEL_GROUPS)) return;
    const member = getActiveMember();
    const resMap = getResourceMap();
    const modUse = DATA.MODULE_USE_CASES || {};
    const roleFilter = $("levelRoleFilter") ? $("levelRoleFilter").value : "all";

    const stepper = $("levelStepper");
    if (stepper) {
      const allBtn = `<button type="button" class="level-pill ${activeLevelId === "all" ? "active" : ""}" data-level-id="all">Tüm Seviyeler</button>`;
      const lvlBtns = DATA.LEVEL_GROUPS.map((lvl) => {
        const done = (lvl.topics || []).filter((t) => member.topics[t.id]).length;
        const total = (lvl.topics || []).length;
        return `
          <button type="button" class="level-pill ${activeLevelId === lvl.id ? "active" : ""}" data-level-id="${escapeHtml(lvl.id)}">
            <span>${escapeHtml(lvl.badge)}</span>
            <strong>${done}/${total}</strong>
          </button>
        `;
      }).join("");
      stepper.innerHTML = allBtn + lvlBtns;
    }

    const m = getProgressMetrics();
    const summaryBar = $("levelSummaryBar");
    if (summaryBar) {
      summaryBar.innerHTML = `
        <span><strong>${m.doneTopics} / ${m.totalTopics}</strong> konu tamamlandı</span>
        <span class="muted">·</span>
        <span>Rol filtresi: <strong>${escapeHtml(roleFilter === "all" ? "Tümü" : (ROLE_LABELS[roleFilter] || roleFilter))}</strong></span>
      `;
    }

    const container = $("levelsContainer");
    if (!container) return;

    const visibleLevels = DATA.LEVEL_GROUPS.filter((lvl) => activeLevelId === "all" || lvl.id === activeLevelId);
    container.innerHTML = visibleLevels.map((lvl) => {
      const topics = (lvl.topics || []).filter((t) => {
        if (roleFilter === "all") return true;
        return Array.isArray(t.roles) && (t.roles.includes(roleFilter) || t.roles.includes("ortak"));
      });
      const doneInLevel = (lvl.topics || []).filter((t) => member.topics[t.id]).length;
      const modCards = (lvl.moduleIds || []).map((mid) => {
        const uc = modUse[mid];
        return uc
          ? `<span class="badge" title="${escapeHtml(uc.whereUsed)}">${escapeHtml(mid.toUpperCase())}: ${escapeHtml((uc.realProducts || []).slice(0, 2).join(", "))}</span>`
          : `<span class="badge">${escapeHtml(mid.toUpperCase())}</span>`;
      }).join(" ");

      return `
        <section class="card level-section" data-level-block="${escapeHtml(lvl.id)}">
          <div class="card-head">
            <div>
              <span class="badge badge-brand">${escapeHtml(lvl.badge)} · ${escapeHtml(lvl.duration)}</span>
              <h3 style="margin:6px 0 4px;">${escapeHtml(lvl.title)}</h3>
              <p class="small muted">${escapeHtml(lvl.subtitle || "")}</p>
            </div>
            <span class="badge badge-ok">${doneInLevel}/${(lvl.topics || []).length} Tamam</span>
          </div>
          <div class="small" style="margin-bottom:10px;">
            <strong>Ön Koşul:</strong> ${escapeHtml(lvl.prerequisites)} ·
            <strong>Bitirme Çıktısı:</strong> ${escapeHtml(lvl.capstone)}
          </div>
          <div class="where-used-box small">
            <strong>Nerede İşe Yarar?</strong> ${escapeHtml(lvl.whereUsedOverall)}
            <div style="margin-top:6px; display:flex; flex-wrap:wrap; gap:6px;">${modCards}</div>
          </div>
          <div class="topics-grid" style="margin-top:12px;">
            ${topics.map((t) => {
              const isDone = Boolean(member.topics[t.id]);
              const links = (t.resourceIds || []).map((rid) => {
                const r = resMap[rid];
                if (!r) return "";
                return `<a class="btn btn-xs" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.title)} ↗</a>`;
              }).join("");
              return `
                <article class="topic-card ${isDone ? "done" : ""}">
                  <div class="card-head">
                    <h4 class="card-title">${escapeHtml(t.title)}</h4>
                    <button type="button" class="check-btn ${isDone ? "done" : ""}" data-topic-id="${escapeHtml(t.id)}" aria-pressed="${isDone}">
                      ${isDone ? "✓ Tamamlandı" : "○ İşaretle"}
                    </button>
                  </div>
                  <p class="small">${escapeHtml(t.summary)}</p>
                  <div style="display:flex; flex-wrap:wrap; gap:6px; margin:8px 0;">
                    ${(t.concepts || []).map((c) => `<span class="badge">${escapeHtml(c)}</span>`).join("")}
                  </div>
                  <p class="small"><strong>Pratik Görev:</strong> ${escapeHtml(t.practice)}</p>
                  <div class="where-used-box small"><strong>Nerede İşe Yarar?</strong> ${escapeHtml(t.whereUsed)}</div>
                  <div class="card-foot" style="margin-top:8px; flex-wrap:wrap; gap:6px;">
                    <div style="display:flex; flex-wrap:wrap; gap:4px;">
                      ${(t.roles || []).map((r) => `<span class="badge badge-role">${escapeHtml(ROLE_LABELS[r] || r)}</span>`).join("")}
                    </div>
                    <div style="display:flex; flex-wrap:wrap; gap:6px;">${links}</div>
                  </div>
                </article>
              `;
            }).join("")}
          </div>
        </section>
      `;
    }).join("");
  }

  /* ---------- 2. 12 Aylık Yıllık, Aylık & Kişisel İlerleyiş Takvimi ---------- */
  function renderCalendarTab() {
    if (!DATA || !Array.isArray(DATA.ANNUAL_CALENDAR)) return;
    const member = getActiveMember();
    const startSelect = $("calStartMonthSelect");
    if (startSelect && startSelect.value !== appState.startMonth) {
      startSelect.value = appState.startMonth;
    }

    const annualView = $("calAnnualView");
    const monthlyView = $("calMonthlyView");
    const personalView = $("calPersonalView");
    const annualBtn = $("calViewAnnualBtn");
    const monthlyBtn = $("calViewMonthlyBtn");
    const personalBtn = $("calViewPersonalBtn");

    if (annualView) {
      if (calViewMode === "annual") annualView.removeAttribute("hidden");
      else annualView.setAttribute("hidden", "");
    }
    if (monthlyView) {
      if (calViewMode === "monthly") monthlyView.removeAttribute("hidden");
      else monthlyView.setAttribute("hidden", "");
    }
    if (personalView) {
      if (calViewMode === "personal") personalView.removeAttribute("hidden");
      else personalView.setAttribute("hidden", "");
    }

    if (annualBtn) annualBtn.classList.toggle("active", calViewMode === "annual");
    if (monthlyBtn) monthlyBtn.classList.toggle("active", calViewMode === "monthly");
    if (personalBtn) personalBtn.classList.toggle("active", calViewMode === "personal");

    const mStats = getProgressMetrics();
    const summaryEl = $("calProgressSummary");
    if (summaryEl) {
      summaryEl.innerHTML = `<strong>${mStats.doneWeeks}/${mStats.totalWeeks}</strong> hafta tamamlandı · Başlangıç: <strong>${escapeHtml(formatCalendarMonthLabel(1, appState.startMonth))}</strong>`;
    }

    renderAnnualCalendarGrid(member);
    renderMonthlyCalendarDetail(member);
    renderPersonalCalendar(member);
  }

  function renderAnnualCalendarGrid(member) {
    const grid = $("annualCalendarGrid");
    if (!grid || !DATA) return;

    const quarters = {};
    DATA.ANNUAL_CALENDAR.forEach((m) => {
      if (!quarters[m.quarter]) {
        quarters[m.quarter] = { title: m.quarterTitle || m.quarter, months: [] };
      }
      quarters[m.quarter].months.push(m);
    });

    grid.innerHTML = Object.entries(quarters).map(([qKey, qData]) => `
      <div class="quarter-section">
        <h3 style="margin-bottom:10px;">${escapeHtml(qKey)} — ${escapeHtml(qData.title)}</h3>
        <div class="annual-grid">
          ${qData.months.map((m) => {
            const doneW = (m.weeks || []).filter((w) => member.weeks[w.id]).length;
            const totalW = (m.weeks || []).length;
            const calLabel = formatCalendarMonthLabel(m.month, appState.startMonth);
            return `
              <article class="card month-card ${doneW === totalW && totalW > 0 ? "done" : ""}" data-cal-month="${m.month}" tabindex="0" role="button">
                <div class="card-head">
                  <span class="badge badge-brand">${escapeHtml(calLabel)}</span>
                  <span class="badge ${doneW === totalW ? "badge-ok" : ""}">${doneW}/${totalW} hafta</span>
                </div>
                <h4 class="card-title">${escapeHtml(m.title)}</h4>
                <p class="small muted">${escapeHtml(m.levelLabel)} · ${escapeHtml(m.hoursPerWeek)} · ${escapeHtml(m.computeStage)}</p>
                <p class="small"><strong>Çıktı:</strong> ${escapeHtml(m.deliverable)}</p>
                <div class="where-used-box small"><strong>Nerede İşe Yarar?</strong> ${escapeHtml(m.whereUsed)}</div>
              </article>
            `;
          }).join("")}
        </div>
      </div>
    `).join("");
  }

  function renderMonthlyCalendarDetail(member) {
    const pillsEl = $("calMonthPills");
    const detailEl = $("calMonthDetail");
    if (!DATA || !detailEl) return;

    if (pillsEl) {
      pillsEl.innerHTML = DATA.ANNUAL_CALENDAR.map((m) => {
        const doneW = (m.weeks || []).filter((w) => member.weeks[w.id]).length;
        const label = formatCalendarMonthLabel(m.month, appState.startMonth);
        return `
          <button type="button" class="level-pill ${selectedCalMonth === m.month ? "active" : ""}" data-select-month="${m.month}">
            ${escapeHtml(label)} (${doneW}/${(m.weeks || []).length})
          </button>
        `;
      }).join("");
    }

    const monthObj = DATA.ANNUAL_CALENDAR.find((m) => m.month === selectedCalMonth) || DATA.ANNUAL_CALENDAR[0];
    if (!monthObj) return;

    const resMap = getResourceMap();
    const calLabel = formatCalendarMonthLabel(monthObj.month, appState.startMonth);
    const teamFocus = monthObj.teamFocus || {};

    detailEl.innerHTML = `
      <div class="card">
        <div class="card-head">
          <div>
            <span class="badge badge-brand">${escapeHtml(calLabel)} · ${escapeHtml(monthObj.quarter)} · ${escapeHtml(monthObj.levelLabel)}</span>
            <h3 style="margin:6px 0 4px;">${escapeHtml(monthObj.title)}</h3>
            <p class="small">${escapeHtml(monthObj.summary)}</p>
          </div>
          <span class="badge">${escapeHtml(monthObj.hoursPerWeek)} · ${escapeHtml(monthObj.computeStage)}</span>
        </div>
        <p class="small"><strong>Ay Sonu Teslimatı:</strong> ${escapeHtml(monthObj.deliverable)}</p>
        <div class="where-used-box small"><strong>Nerede İşe Yarar?</strong> ${escapeHtml(monthObj.whereUsed)}</div>

        <h4 style="margin:14px 0 8px;">5 Kişilik Ekip Odakları</h4>
        <div class="team-focus-grid">
          ${Object.entries(teamFocus).map(([roleKey, focusText]) => `
            <div class="card" style="padding:10px;">
              <span class="badge badge-role">${escapeHtml(ROLE_LABELS[roleKey] || roleKey)}</span>
              <p class="small" style="margin-top:6px;">${escapeHtml(focusText)}</p>
            </div>
          `).join("")}
        </div>

        <h4 style="margin:16px 0 8px;">Haftalık Plan (4 Hafta)</h4>
        <div class="week-grid">
          ${(monthObj.weeks || []).map((w) => {
            const isDone = Boolean(member.weeks[w.id]);
            const links = (w.resourceIds || []).map((rid) => {
              const r = resMap[rid];
              return r ? `<a class="btn btn-xs" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.title)} ↗</a>` : "";
            }).join("");
            return `
              <article class="week-card ${isDone ? "done" : ""}">
                <div class="card-head">
                  <span class="badge">Hafta ${w.week}</span>
                  <button type="button" class="check-btn ${isDone ? "done" : ""}" data-week-id="${escapeHtml(w.id)}" aria-pressed="${isDone}">
                    ${isDone ? "✓ Tamamlandı" : "○ İşaretle"}
                  </button>
                </div>
                <h5 style="margin:6px 0;">${escapeHtml(w.title)}</h5>
                <ul class="clean-list small">
                  ${(w.tasks || []).map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
                </ul>
                <div class="where-used-box small"><strong>Nerede İşe Yarar?</strong> ${escapeHtml(w.whereUsed)}</div>
                ${links ? `<div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:8px;">${links}</div>` : ""}
              </article>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  function renderPersonalCalendar(member) {
    const todayKey = toLocalDateKey(new Date());
    const stats = computeStreakStats(member.activityLog);

    const statsEl = $("personalCalStats");
    if (statsEl) {
      statsEl.innerHTML = `
        <div class="stat-pill"><span>Aktif Seri</span><strong>${stats.currentStreak} gün</strong></div>
        <div class="stat-pill"><span>En Uzun Seri</span><strong>${stats.longestStreak} gün</strong></div>
        <div class="stat-pill"><span>Toplam Aktif</span><strong>${stats.totalDays} gün</strong></div>
        <div class="stat-pill"><span>Bu Ay</span><strong>${stats.thisMonthDays} gün</strong></div>
      `;
    }

    renderPersonalMonthGrid(member, todayKey);
    renderPersonalDayDetail(member, todayKey);
    renderHeatmapGrid($("personalHeatmap"), member.activityLog || {}, 52, false, selectedPersonalDate);
  }

  function renderPersonalMonthGrid(member, todayKey) {
    const titleEl = $("personalMonthTitle");
    if (titleEl) {
      titleEl.textContent = `${TR_MONTHS[personalViewMonth]} ${personalViewYear}`;
    }
    const grid = $("personalMonthGrid");
    if (!grid) return;

    const firstDay = new Date(personalViewYear, personalViewMonth, 1);
    const offset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(personalViewYear, personalViewMonth + 1, 0).getDate();
    const totalCells = Math.ceil((offset + daysInMonth) / 7) * 7;
    const log = member.activityLog || {};

    const cells = [];
    for (let i = 0; i < totalCells; i++) {
      const cellDate = new Date(personalViewYear, personalViewMonth, 1 - offset + i);
      const dk = toLocalDateKey(cellDate);
      const inMonth = cellDate.getMonth() === personalViewMonth;
      const cnt = getActivityCount(log[dk]);
      const lvl = getActivityLevel(cnt);
      const classes = [
        "cal-day-cell",
        `lvl-${lvl}`,
        inMonth ? "" : "other-month",
        dk === todayKey ? "today" : "",
        dk === selectedPersonalDate ? "selected" : ""
      ].filter(Boolean).join(" ");

      cells.push(`
        <button type="button" class="${classes}" data-personal-day="${dk}" aria-label="${escapeHtml(formatFullTurkishDate(dk))}: ${cnt} etkinlik">
          <span class="cal-day-num">${cellDate.getDate()}</span>
          ${cnt > 0 ? `<span class="cal-day-count">${cnt}</span>` : ""}
        </button>
      `);
    }
    grid.innerHTML = cells.join("");
  }

  function renderPersonalDayDetail(member, todayKey) {
    const detailEl = $("personalDayDetail");
    if (!detailEl) return;
    const dk = selectedPersonalDate || todayKey;
    const entry = (member.activityLog && member.activityLog[dk]) || { items: [], checkIns: 0, note: "" };
    const cnt = getActivityCount(entry);
    const items = Array.isArray(entry.items) ? entry.items : [];

    detailEl.innerHTML = `
      <div class="card-head">
        <div>
          <span class="badge ${dk === todayKey ? "badge-brand" : ""}">${dk === todayKey ? "Bugün" : "Seçili Gün"}</span>
          <h4 class="card-title" style="margin:6px 0 2px;">${escapeHtml(formatFullTurkishDate(dk))}</h4>
          <p class="small muted">${cnt > 0 ? `Toplam ${cnt} çalışma etkinliği kayıtlı.` : "Bu gün için henüz çalışma kaydı yok."}</p>
        </div>
      </div>

      <div class="inline-row" style="margin:10px 0 12px;">
        <button type="button" class="btn btn-primary btn-xs" data-day-action="add" data-day-key="${escapeHtml(dk)}">+1 Çalışma Ekle</button>
        <button type="button" class="btn btn-xs" data-day-action="clear" data-day-key="${escapeHtml(dk)}">Manuel Kaydı Temizle</button>
      </div>

      <div style="margin-bottom:12px;">
        <div class="small"><strong>Tamamlanan Konu &amp; Haftalar:</strong></div>
        ${items.length > 0
          ? `<ul class="clean-list small" style="margin-top:4px;">${items.map((id) => `<li>${escapeHtml(resolveActivityLabel(id))}</li>`).join("")}</ul>`
          : `<p class="small muted" style="margin:4px 0 0;">Konu veya hafta işaretlediğinde otomatik buraya eklenir.</p>`}
        ${entry.checkIns > 0
          ? `<p class="small" style="margin:6px 0 0;"><strong>Manuel Çalışma Sayısı:</strong> ${entry.checkIns} oturum</p>`
          : ""}
      </div>

      <div>
        <div class="small"><strong>Günlük Kısa Not:</strong></div>
        <div class="inline-row mt-sm">
          <input data-day-note-input class="input full-width" type="text" maxlength="240" value="${escapeHtml(entry.note || "")}" placeholder="Bugün neye odaklandın? (isteğe bağlı)" aria-label="Günlük kısa not" />
          <button class="btn btn-xs" type="button" data-save-day-note="${escapeHtml(dk)}">Notu Kaydet</button>
        </div>
      </div>
    `;
  }

  function renderHeatmapGrid(containerEl, activityLog, weeksCount, miniMode, selectedDate) {
    if (!containerEl) return;
    const now = new Date();
    const cleanToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const todayWeekday = (cleanToday.getDay() + 6) % 7;
    const curMonday = new Date(cleanToday);
    curMonday.setDate(curMonday.getDate() - todayWeekday);

    const startDate = new Date(curMonday);
    startDate.setDate(startDate.getDate() - (weeksCount - 1) * 7);
    const totalDays = (weeksCount - 1) * 7 + todayWeekday + 1;

    const monthLabels = [];
    let lastLabelMonth = -1;
    for (let w = 0; w < weeksCount; w++) {
      const colDate = new Date(startDate);
      colDate.setDate(startDate.getDate() + w * 7);
      const m = colDate.getMonth();
      if (m !== lastLabelMonth && w % 4 === 0) {
        monthLabels.push(TR_MONTHS[m].slice(0, 3));
        lastLabelMonth = m;
      }
    }

    const cells = [];
    for (let i = 0; i < totalDays; i++) {
      const d = new Date(startDate);
      d.setDate(startDate.getDate() + i);
      const dk = toLocalDateKey(d);
      const cnt = getActivityCount(activityLog[dk]);
      const lvl = getActivityLevel(cnt);
      const isSelected = selectedDate && dk === selectedDate;
      cells.push(`<button type="button" class="heatmap-cell lvl-${lvl}${isSelected ? " selected" : ""}" data-personal-day="${dk}" title="${escapeHtml(formatFullTurkishDate(dk))}: ${cnt} etkinlik"></button>`);
    }

    const monthsBar = !miniMode
      ? `<div class="heatmap-months-row">${monthLabels.map((lbl) => `<span>${escapeHtml(lbl)}</span>`).join("")}</div>`
      : "";

    containerEl.innerHTML = `${monthsBar}<div class="heatmap-grid${miniMode ? " mini" : ""}">${cells.join("")}</div>`;
  }

  function renderModalMiniHeatmap(member) {
    const wrap = $("modalMiniHeatmap");
    if (!wrap) return;
    renderHeatmapGrid(wrap, (member && member.activityLog) || {}, 12, true, null);
  }

  /* ---------- 3. Tarih & Olay Örgüsü ---------- */
  function renderHistoryTab() {
    if (!DATA) return;
    const storySection = $("storyArcSection");
    const listSection = $("timelineListSection");
    const storyBtn = $("histModeStoryBtn");
    const listBtn = $("histModeListBtn");

    if (storySection && listSection) {
      if (histViewMode === "story") {
        storySection.removeAttribute("hidden");
        listSection.setAttribute("hidden", "");
      } else {
        storySection.setAttribute("hidden", "");
        listSection.removeAttribute("hidden");
      }
    }
    if (storyBtn) storyBtn.classList.toggle("active", histViewMode === "story");
    if (listBtn) listBtn.classList.toggle("active", histViewMode === "list");

    const arcsGrid = $("storyArcsGrid");
    if (arcsGrid && Array.isArray(DATA.STORY_ARCS)) {
      const arcUse = DATA.STORY_ARC_USE_CASES || {};
      arcsGrid.innerHTML = DATA.STORY_ARCS.map((arc) => `
        <article class="card">
          <div class="card-head">
            <span class="badge badge-brand">${escapeHtml(arc.act)}</span>
          </div>
          <h4 class="card-title">${escapeHtml(arc.title)}</h4>
          <p class="small"><strong>Sahne:</strong> ${escapeHtml(arc.scene)}</p>
          <p class="small"><strong>Çarpılan Duvar:</strong> ${escapeHtml(arc.wall)}</p>
          <p class="small"><strong>Kırılma Anı:</strong> ${escapeHtml(arc.breakthrough)}</p>
          <p class="small muted"><strong>Sonraki Köprü:</strong> ${escapeHtml(arc.bridge)}</p>
          ${arcUse[arc.id] ? `<div class="where-used-box small"><strong>Bugün Nerede İşe Yarar?</strong> ${escapeHtml(arcUse[arc.id])}</div>` : ""}
          <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:8px;">
            ${(arc.paperIds || []).map((pid) => `<button type="button" class="btn btn-xs" data-jump-paper="${escapeHtml(pid)}">${escapeHtml(pid)} →</button>`).join("")}
          </div>
        </article>
      `).join("");
    }

    const synGrid = $("historySynthesisGrid");
    if (synGrid && Array.isArray(DATA.HISTORY_SYNTHESIS)) {
      synGrid.innerHTML = DATA.HISTORY_SYNTHESIS.map((s) => `
        <article class="card">
          <span class="badge">${escapeHtml(s.credibilityType)}</span>
          <h4 class="card-title" style="margin-top:6px;">${escapeHtml(s.title)}</h4>
          <p class="small muted">${escapeHtml(s.author)} · ${escapeHtml(s.venue)}</p>
          <p class="small">${escapeHtml(s.note)}</p>
          <div class="card-foot">
            <span></span>
            <a class="btn btn-xs btn-primary" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">Aç ↗</a>
          </div>
        </article>
      `).join("");
    }

    renderTimelineList();
  }

  function renderTimelineList() {
    const listEl = $("timelineList");
    if (!listEl || !DATA || !Array.isArray(DATA.TIMELINE_ITEMS)) return;

    const q = ($("timelineSearch") ? $("timelineSearch").value : "").trim().toLowerCase();
    const era = $("timelineEraFilter") ? $("timelineEraFilter").value : "all";
    const role = $("timelineRoleFilter") ? $("timelineRoleFilter").value : "all";

    const filtered = DATA.TIMELINE_ITEMS.filter((item) => {
      if (era !== "all" && item.era !== era) return false;
      if (role !== "all" && !(item.roles || []).includes(role)) return false;
      if (q) {
        const hay = `${item.id} ${item.year} ${item.title} ${item.authors} ${item.whyItMatters} ${item.whatYouLearn}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const badge = $("timelineCountBadge");
    if (badge) badge.textContent = `${filtered.length} makale`;

    listEl.innerHTML = filtered.map((item) => `
      <article class="card" id="timeline-${escapeHtml(item.id)}">
        <div class="card-head">
          <div>
            <span class="badge badge-brand">${escapeHtml(item.year)}</span>
            <span class="badge">${escapeHtml(item.credibilityType)}</span>
          </div>
          <span class="small muted">${escapeHtml(item.venue)}</span>
        </div>
        <h4 class="card-title" style="margin-top:6px;">${escapeHtml(item.title)}</h4>
        <p class="small muted">${escapeHtml(item.authors)}</p>
        <p class="small"><strong>Neden Önemli?</strong> ${escapeHtml(item.whyItMatters)}</p>
        <p class="small"><strong>Ne Öğrenirsin?</strong> ${escapeHtml(item.whatYouLearn)}</p>
        <div class="card-foot">
          <div style="display:flex; flex-wrap:wrap; gap:4px;">
            ${(item.roles || []).map((r) => `<span class="badge badge-role">${escapeHtml(ROLE_LABELS[r] || r)}</span>`).join("")}
          </div>
          <a class="btn btn-xs btn-primary" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">Makale ↗</a>
        </div>
      </article>
    `).join("");
  }

  /* ---------- 4. Araçlar: VRAM & Chinchilla Hesaplayıcıları (v2 Formülleri Korundu) ---------- */
  function applyVramPreset(presetKey) {
    const preset = VRAM_PRESETS[presetKey];
    if (!preset || !HAS_DOC) return;
    const setVal = (id, val) => { const el = $(id); if (el) el.value = String(val); };
    const setChk = (id, val) => { const el = $(id); if (el) el.checked = Boolean(val); };
    setVal("vramParamsM", preset.paramsM);
    setVal("vramMode", preset.mode);
    setVal("vramBatch", preset.batch);
    setVal("vramSeq", preset.seq);
    setVal("vramHidden", preset.hidden);
    setVal("vramLayers", preset.layers);
    setChk("vramGradCkpt", preset.gradCkpt);
    setChk("vramUnsloth", preset.unsloth);
    updateVramCalc();
  }

  function updateVramCalc() {
    if (!HAS_DOC || !$("vramParamsM")) return;
    const paramsM = Number($("vramParamsM").value) || 124;
    const mode = $("vramMode").value;
    const batch = Math.max(1, Number($("vramBatch").value) || 1);
    const seq = Math.max(64, Number($("vramSeq").value) || 512);
    const hidden = Math.max(64, Number($("vramHidden").value) || 768);
    const layers = Math.max(1, Number($("vramLayers").value) || 12);
    const gradCkpt = $("vramGradCkpt").checked;
    const unsloth = $("vramUnsloth").checked;

    $("vramParamsLabel").textContent = `${paramsM >= 1000 ? (paramsM / 1000).toFixed(2) + " B" : paramsM + " M"}`;

    const N = paramsM * 1e6;
    const GIB = 1024 ** 3;
    let staticBytes = 0;
    let elemBytes = 2;
    let breakdown = "";

    if (mode === "mixed") {
      staticBytes = 16 * N;
      elemBytes = 2;
      breakdown = "Mixed Precision (BF16/FP16) + AdamW: 2N ağırlık + 2N gradyan + 12N FP32 (master + m + v) = 16N bayt.";
    } else if (mode === "fp32") {
      staticBytes = 16 * N;
      elemBytes = 4;
      breakdown = "Tam FP32 + AdamW: 4N ağırlık + 4N gradyan + 8N AdamW (m + v) = 16N bayt + daha büyük FP32 aktivasyonlar.";
    } else {
      staticBytes = 0.5 * N + 0.015 * N * 16;
      elemBytes = 2;
      breakdown = "4-bit QLoRA: ~0.5N (4-bit dondurulmuş taban) + %1.5 eğitilebilir LoRA adaptörü × 16 bayt (AdamW).";
    }

    let actBytes = 12 * batch * seq * hidden * layers * elemBytes;
    if (gradCkpt) actBytes *= 0.30;
    if (mode === "qlora" && unsloth) actBytes *= 0.45;
    const cudaOverheadGb = 0.8;

    const staticGb = staticBytes / GIB;
    const actGb = actBytes / GIB + cudaOverheadGb;
    const totalGb = staticGb + actGb;

    $("vramStaticGb").textContent = `${staticGb.toFixed(2)} GB`;
    $("vramActGb").textContent = `${actGb.toFixed(2)} GB`;
    $("vramTotalGb").textContent = `${totalGb.toFixed(2)} GB`;
    $("vramBreakdownText").textContent = breakdown;

    const gpus = [
      { name: "Colab Free T4 (15 GB)", cap: 15 },
      { name: "Kaggle P100 (16 GB)", cap: 16 },
      { name: "RTX 3090 / 4090 (24 GB)", cap: 24 },
      { name: "Kaggle 2×T4 (32 GB — DDP/Model Split)", cap: 32 },
      { name: "A100 / H100 (80 GB)", cap: 80 }
    ];

    $("vramGpuCompat").innerHTML = gpus.map((g) => {
      const fits = totalGb <= g.cap * 0.92;
      return `<span class="gpu-pill ${fits ? "ok" : "no"}">${fits ? "✓ Sığar" : "✕ Aşar"} • ${escapeHtml(g.name)}</span>`;
    }).join("");
  }

  function updateChinchillaCalc() {
    if (!HAS_DOC || !$("chParamsM")) return;
    const paramsM = Number($("chParamsM").value) || 124;
    const tokensB = Number($("chTokensB").value) || 2.5;
    const hwTflops = Number($("chHardware").value) || 65;
    const mfu = Number($("chMfu").value) || 35;

    $("chParamsLabel").textContent = `${paramsM >= 1000 ? (paramsM / 1000).toFixed(2) + " B" : paramsM + " M"}`;
    $("chTokensLabel").textContent = `${tokensB.toFixed(1)} B`;
    $("chMfuLabel").textContent = `%${mfu}`;

    const N = paramsM * 1e6;
    const D = tokensB * 1e9;
    const optTokensB = (20 * N) / 1e9;
    const totalFlops = 6 * N * D;
    const effFlopsPerSec = hwTflops * 1e12 * (mfu / 100);
    const hours = totalFlops / effFlopsPerSec / 3600;
    const ratio = D / N;

    $("chOptimalTokens").textContent = `${optTokensB.toFixed(2)} B Token`;
    $("chTotalFlops").textContent = `${totalFlops.toExponential(2)} FLOPs`;
    $("chEstHours").textContent = hours < 1 ? `${(hours * 60).toFixed(1)} dk` : `${hours.toFixed(1)} saat`;

    let ratioMsg = `Token / Parametre oranı: ${ratio.toFixed(1)}×. `;
    if (ratio < 15) {
      ratioMsg += "Chinchilla optimali (~20×) altında: Model veri açısından eksik eğitilmiş (undertrained) kalabilir.";
    } else if (ratio <= 25) {
      ratioMsg += "Chinchilla (~20×) hesaplama-optimal bölgesinde: Eğitim bütçesi en verimli dengede.";
    } else {
      ratioMsg += "Chinchilla ötesi aşırı-eğitim (overtraining) bölgesi: TinyLlama/SmolLM2 gibi küçük modeli uzun süre eğiterek çıkarım hızını koruma stratejisi.";
    }
    $("chRatioNote").textContent = ratioMsg;
  }

  function renderToolsTab() {
    if (!DATA) return;

    const computeGrid = $("computeGrid");
    if (computeGrid && DATA.FREE_COMPUTE) {
      computeGrid.innerHTML = (DATA.FREE_COMPUTE.resources || []).map((r) => `
        <article class="card">
          <span class="badge badge-brand">${escapeHtml(r.provider)}</span>
          <h4 class="card-title" style="margin-top:6px;">${escapeHtml(r.name)}</h4>
          <p class="small"><strong>Kota:</strong> ${escapeHtml(r.quota)}</p>
          <p class="small muted"><strong>Sınırlar:</strong> ${escapeHtml(r.limits)}</p>
          <p class="small"><strong>Ekip Kullanımı:</strong> ${escapeHtml(r.bestFor)}</p>
          <div class="card-foot">
            <span></span>
            <div style="display:flex; gap:6px;">
              ${r.secondaryUrl ? `<a class="btn btn-xs" href="${escapeHtml(r.secondaryUrl)}" target="_blank" rel="noopener noreferrer">Kılavuz ↗</a>` : ""}
              <a class="btn btn-xs btn-primary" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">Aç ↗</a>
            </div>
          </div>
        </article>
      `).join("");
    }

    const computeLadder = $("computeLadder");
    if (computeLadder && DATA.FREE_COMPUTE) {
      computeLadder.innerHTML = (DATA.FREE_COMPUTE.ladder || []).map((l) => `
        <article class="card">
          <h4 class="card-title">${escapeHtml(l.step)}</h4>
          <p class="small muted"><strong>Donanım:</strong> ${escapeHtml(l.hardware)}</p>
          <p class="small"><strong>Hedef:</strong> ${escapeHtml(l.goal)}</p>
          <p class="small muted">${escapeHtml(l.why)}</p>
        </article>
      `).join("");
    }

    if (DATA.AI_TUTOR_SCIENCE) {
      const ai = DATA.AI_TUTOR_SCIENCE;
      const introEl = $("aiTutorIntro");
      if (introEl) introEl.textContent = ai.intro || "";

      const studiesEl = $("aiStudiesGrid");
      if (studiesEl) {
        studiesEl.innerHTML = (ai.studies || []).map((s) => `
          <article class="card">
            <span class="badge">${escapeHtml(s.venue)}</span>
            <h4 class="card-title" style="margin-top:6px;">${escapeHtml(s.title)}</h4>
            <p class="small muted">${escapeHtml(s.authors)}</p>
            <p class="small">${escapeHtml(s.finding)}</p>
            <div class="card-foot"><span></span><a class="btn btn-xs" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">Araştırma ↗</a></div>
          </article>
        `).join("");
      }

      const rulesEl = $("aiRulesList");
      if (rulesEl) {
        rulesEl.innerHTML = (ai.rules || []).map((r) => `<li>${escapeHtml(r)}</li>`).join("");
      }

      const promptEl = $("socraticPromptText");
      if (promptEl) promptEl.textContent = ai.socraticPrompt || "";
    }

    const stuckEl = $("stuckPromptsGrid");
    if (stuckEl && DATA.BEGINNER_GUIDE) {
      stuckEl.innerHTML = (DATA.BEGINNER_GUIDE.stuckPrompts || []).map((p) => `
        <article class="card">
          <div class="card-head">
            <h4 class="card-title">${escapeHtml(p.title)}</h4>
            <button type="button" class="btn btn-xs" data-copy-prompt="${escapeHtml(p.prompt)}">Kopyala</button>
          </div>
          <p class="small muted">${escapeHtml(p.prompt)}</p>
        </article>
      `).join("");
    }

    if (DATA.TEAM_PLAN) {
      const rolesEl = $("teamRolesGrid");
      if (rolesEl) {
        rolesEl.innerHTML = (DATA.TEAM_PLAN.roles || []).map((r) => `
          <article class="card">
            <span class="badge badge-role">${escapeHtml(r.id)}</span>
            <h4 class="card-title" style="margin-top:6px;">${escapeHtml(r.name)}</h4>
            <p class="small">${escapeHtml(r.focus)}</p>
            <p class="small muted"><strong>İlk Ay Görevi:</strong> ${escapeHtml(r.firstMonthTask)}</p>
          </article>
        `).join("");
      }

      const phasesEl = $("teamPhasesGrid");
      if (phasesEl) {
        phasesEl.innerHTML = (DATA.TEAM_PLAN.phases || []).map((ph) => `
          <article class="card">
            <h4 class="card-title">${escapeHtml(ph.phase)}</h4>
            <p class="small"><strong>Hedef:</strong> ${escapeHtml(ph.objective)}</p>
            <ul class="clean-list small">
              ${(ph.milestones || []).map((ms) => `<li>${escapeHtml(ms)}</li>`).join("")}
            </ul>
          </article>
        `).join("");
      }
    }

    updateVramCalc();
    updateChinchillaCalc();
  }

  /* ---------- 5. Kütüphane & Denetim ---------- */
  function populateLibraryFilters() {
    if (!DATA || !Array.isArray(DATA.ALL_RESOURCES)) return;
    const catSelect = $("libCategoryFilter");
    if (catSelect && catSelect.options.length <= 1) {
      const cats = Array.from(new Set(DATA.ALL_RESOURCES.map((r) => r.category).filter(Boolean)));
      cats.forEach((c) => {
        const opt = document.createElement("option");
        opt.value = c;
        opt.textContent = c;
        catSelect.appendChild(opt);
      });
    }
    const lvlSelect = $("libLevelFilter");
    if (lvlSelect && lvlSelect.options.length <= 1) {
      const lvls = Array.from(new Set(DATA.ALL_RESOURCES.map((r) => r.level).filter(Boolean)));
      lvls.forEach((l) => {
        const opt = document.createElement("option");
        opt.value = l;
        opt.textContent = l;
        lvlSelect.appendChild(opt);
      });
    }
  }

  function renderLibraryTab() {
    populateLibraryFilters();
    renderLibraryGrid();
    renderAuditTable();
  }

  function renderLibraryGrid() {
    const grid = $("libraryGrid");
    if (!grid || !DATA || !Array.isArray(DATA.ALL_RESOURCES)) return;
    const member = getActiveMember();
    const catUse = DATA.CATEGORY_USE_CASES || {};

    const q = ($("libSearch") ? $("libSearch").value : "").trim().toLowerCase();
    const cat = $("libCategoryFilter") ? $("libCategoryFilter").value : "all";
    const lvl = $("libLevelFilter") ? $("libLevelFilter").value : "all";
    const role = $("libRoleFilter") ? $("libRoleFilter").value : "all";

    const filtered = DATA.ALL_RESOURCES.filter((r) => {
      if (cat !== "all" && r.category !== cat) return false;
      if (lvl !== "all" && r.level !== lvl) return false;
      if (role !== "all" && !(r.roles || []).includes(role)) return false;
      if (libBookmarkOnly && !member.bookmarks[r.id]) return false;
      if (q) {
        const hay = `${r.title} ${r.authors} ${r.category} ${r.summary}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const badge = $("libCountBadge");
    if (badge) badge.textContent = `${filtered.length} kaynak`;

    grid.innerHTML = filtered.map((r) => {
      const isFav = Boolean(member.bookmarks[r.id]);
      const useText = catUse[r.category];
      return `
        <article class="card">
          <div class="card-head">
            <div>
              <span class="badge">${escapeHtml(r.category)}</span>
              <span class="badge">${escapeHtml(r.level)}</span>
              ${r.year ? `<span class="small muted">${escapeHtml(r.year)}</span>` : ""}
            </div>
            <button type="button" class="btn btn-xs ${isFav ? "btn-primary" : ""}" data-bookmark-id="${escapeHtml(r.id)}" aria-pressed="${isFav}">
              ${isFav ? "★ Kayıtlı" : "☆ Kaydet"}
            </button>
          </div>
          <h4 class="card-title" style="margin-top:6px;">${escapeHtml(r.title)}</h4>
          <p class="small muted">${escapeHtml(r.authors)}</p>
          <p class="small">${escapeHtml(r.summary)}</p>
          ${useText ? `<div class="where-used-box small"><strong>Nerede İşe Yarar?</strong> ${escapeHtml(useText)}</div>` : ""}
          <div class="card-foot">
            <span class="small muted">${escapeHtml(r.access || "")}</span>
            <a class="btn btn-xs btn-primary" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">Aç ↗</a>
          </div>
        </article>
      `;
    }).join("");
  }

  function classifyAuditTier(item) {
    if (item.tier) return item.tier;
    const cat = String(item.category || "");
    if (/kurumsal|enstitü|üniversite|resmî|platform/i.test(cat)) return "institution";
    if (/akademik|kitap|bildiri/i.test(cat)) return "peer-reviewed";
    return "non-peer-reviewed";
  }

  function renderAuditTable() {
    const tbody = $("auditTableBody");
    if (!tbody || !DATA || !Array.isArray(DATA.CREDENTIAL_AUDIT)) return;

    const q = ($("auditSearch") ? $("auditSearch").value : "").trim().toLowerCase();
    const tier = $("auditTierFilter") ? $("auditTierFilter").value : "all";

    const filtered = DATA.CREDENTIAL_AUDIT.filter((a) => {
      if (tier !== "all" && classifyAuditTier(a) !== tier) return false;
      if (q) {
        const hay = `${a.resourceName} ${a.category} ${a.authorCredentials} ${a.caveat}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const badge = $("auditCountBadge");
    if (badge) badge.textContent = `${filtered.length} kayıt`;

    tbody.innerHTML = filtered.map((a) => `
      <tr>
        <td><a href="${escapeHtml(a.url)}" target="_blank" rel="noopener noreferrer"><strong>${escapeHtml(a.resourceName)}</strong> ↗</a></td>
        <td>${escapeHtml(a.category)}</td>
        <td>${escapeHtml(a.authorCredentials)}</td>
        <td>${escapeHtml(a.caveat)}</td>
      </tr>
    `).join("");
  }

  /* ---------- 6. İleri Matematik Üssü (v4 — Lise → Araştırma) ---------- */
  function formatShortTurkishDate(dateObj) {
    const d = dateObj instanceof Date ? dateObj : new Date();
    return `${d.getDate()} ${TR_MONTHS[d.getMonth()]} ${d.getFullYear()}`;
  }

  function parseMathStageIndex(rawVal, fallbackIdx, maxIdx) {
    const m = /(\d+)/.exec(String(rawVal === undefined || rawVal === null ? "" : rawVal));
    if (!m) return fallbackIdx;
    return Math.max(0, Math.min(maxIdx, Number(m[1])));
  }

  function syncSelectToStageIndex(selectEl, targetIdx) {
    if (!selectEl || !selectEl.options) return;
    for (let i = 0; i < selectEl.options.length; i++) {
      const opt = selectEl.options[i];
      const m = /(\d+)/.exec(String(opt.value));
      if (m && Number(m[1]) === targetIdx) {
        selectEl.value = opt.value;
        return;
      }
    }
    selectEl.value = String(targetIdx);
  }

  function populateMathPlannerSelects() {
    const mathData = DATA && DATA.MATH_ROADMAP;
    if (!mathData || !Array.isArray(mathData.stages) || !mathData.stages.length) return;
    const stages = mathData.stages;

    const startSel = $("mathStartStage");
    if (startSel && startSel.options.length === 0) {
      startSel.innerHTML = stages.map((st, idx) => {
        const num = st.stageNum !== undefined ? st.stageNum : idx;
        return `<option value="${num}">M${num} — ${escapeHtml(st.title)}</option>`;
      }).join("");
      startSel.value = "0";
    }

    const targetSel = $("mathTargetStage");
    if (targetSel && targetSel.options.length === 0) {
      targetSel.innerHTML = stages.map((st, idx) => {
        const num = st.stageNum !== undefined ? st.stageNum : idx;
        return `<option value="${num}">M${num} — ${escapeHtml(st.title)}</option>`;
      }).join("");
      const lastNum = stages[stages.length - 1].stageNum !== undefined
        ? stages[stages.length - 1].stageNum
        : stages.length - 1;
      targetSel.value = String(lastNum);
    }

    const dateEl = $("mathStartDate");
    if (dateEl && !dateEl.value) {
      const todayKey = toLocalDateKey(new Date());
      dateEl.value = dateEl.type === "month" ? todayKey.slice(0, 7) : todayKey;
    }
  }

  const MATH_DEP_TIERS = [
    { label: "Katman 1 · Temel Zemin", stageIds: ["ms-0"] },
    { label: "Katman 2 · İspat & Mantık", stageIds: ["ms-1"] },
    { label: "Katman 3 · Paralel Çalışılabilir", stageIds: ["ms-2", "ms-3"] },
    { label: "Katman 4 · Paralel Çalışılabilir", stageIds: ["ms-4", "ms-5"] },
    { label: "Katman 5 · Bilgi & Optimizasyon", stageIds: ["ms-6"] },
    { label: "Katman 6 · Analiz & Ölçü", stageIds: ["ms-7"] },
    { label: "Katman 7 · Araştırma Ufku", stageIds: ["ms-8"] }
  ];

  const MATH_DEP_PREREQS = {
    "ms-0": [],
    "ms-1": ["ms-0"],
    "ms-2": ["ms-0", "ms-1"],
    "ms-3": ["ms-1"],
    "ms-4": ["ms-2"],
    "ms-5": ["ms-2", "ms-3"],
    "ms-6": ["ms-2", "ms-3", "ms-4"],
    "ms-7": ["ms-1", "ms-2"],
    "ms-8": ["ms-4", "ms-5", "ms-6"]
  };

  const MATH_DIAG_QUESTIONS = [
    { stageCode: "M0", question: "Üstel/logaritmik dönüşümler (e^x, ln x), trigonometrik özdeşlikler ve fonksiyon bileşkesini hatasız yapabiliyor musun?" },
    { stageCode: "M1", question: "Önermeler mantığı (∀, ∃), tümevarım ve çelişkiyle ispat (proof by contradiction) yazabiliyor musun?" },
    { stageCode: "M2", question: "Çok değişkenli türev (gradyan, Jacobian, Hessian), zincir kuralı ve Taylor serileriyle rahatça çalışabiliyor musun?" },
    { stageCode: "M3", question: "Vektör uzayları, özdeğer/özvektör, SVD, ortogonal izdüşüm ve matris kalkülüsüne hakim misin?" },
    { stageCode: "M4", question: "Bayes teoremi, sürekli/ayrık dağılımlar, beklenti/kovaryans ve Markov zincirlerini uygulayabiliyor musun?" },
    { stageCode: "M5", question: "Adi diferansiyel denklemler (ODE), Laplace dönüşümü ve Fourier analizi / frekans uzayına hakim misin?" },
    { stageCode: "M6", question: "Entropi, KL-divergansı, konveks optimizasyon (KKT koşulları) ve sayısal gradyan yöntemlerini biliyor musun?" },
    { stageCode: "M7", question: "Metrik uzaylar, yakınsama/kompaktlık, ölçü teorisi ve Lebesgue integrali sezgisine sahip misin?" },
    { stageCode: "M8", question: "Difüzyon SDE'leri, bilgi geometrisi, istatistiksel öğrenme kuramı veya optimal taşıma (Wasserstein) makalelerini okuyabiliyor musun?" }
  ];

  function computeDiagnosticStartStage(answers) {
    if (!Array.isArray(answers) || answers.length === 0) return 0;
    for (let i = 0; i < answers.length; i++) {
      if (Number(answers[i]) < 2) return i;
    }
    return 8;
  }

  function renderMathNextFocus(memberArg) {
    const container = $("mathNextFocusCard");
    const mathData = DATA && DATA.MATH_ROADMAP;
    if (!container || !mathData || !Array.isArray(mathData.stages)) return;

    const member = memberArg || getActiveMember();
    const mathMap = (member && member.mathTopics) || {};

    let nextStage = null;
    let nextTopic = null;
    for (let i = 0; i < mathData.stages.length; i++) {
      const st = mathData.stages[i];
      const topics = st.topics || [];
      for (let j = 0; j < topics.length; j++) {
        if (!mathMap[topics[j].id]) {
          nextStage = st;
          nextTopic = topics[j];
          break;
        }
      }
      if (nextTopic) break;
    }

    if (!nextTopic || !nextStage) {
      container.innerHTML = `
        <div class="math-next-main">
          <div class="eyebrow">Tebrikler · 36/36 Tamamlandı</div>
          <h3 style="margin:4px 0;">İleri Matematik Üssü'ndeki tüm 36 konuyu tamamladın!</h3>
          <p class="small muted" style="margin:0;">Lise zemininden araştırma düzeyine kadar tüm aşamaları bitirdin. Artık özgün araştırma makaleleri ve kendi modellerin için sağlam bir matematiksel temel hazır.</p>
        </div>
      `;
      return;
    }

    const stageCode = nextStage.stageNum !== undefined ? `M${nextStage.stageNum}` : (nextStage.badge || "M0");
    container.innerHTML = `
      <div class="math-next-main">
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
          <span class="badge badge-brand">${escapeHtml(stageCode)}</span>
          <span class="small muted">Sıradaki Odak Konun · ${escapeHtml(nextStage.title)}</span>
        </div>
        <h3 style="margin:0 0 6px;">${escapeHtml(nextTopic.title)}</h3>
        ${nextTopic.practiceGoal ? `<p class="small" style="margin:0 0 6px;"><strong>Pratik Hedef:</strong> ${escapeHtml(nextTopic.practiceGoal)}</p>` : ""}
        ${nextTopic.masteryCheck ? `<div class="where-used-box small"><strong>Anlama Testi:</strong> ${escapeHtml(nextTopic.masteryCheck)}</div>` : ""}
      </div>
      <div class="math-next-actions">
        <button type="button" class="btn btn-primary btn-sm" data-math-topic-id="${escapeHtml(nextTopic.id)}">✓ Tamamlandı İşaretle</button>
        <button type="button" class="btn btn-sm" data-jump-math-stage="${escapeHtml(nextStage.id)}">Aşamaya Git →</button>
      </div>
    `;
  }

  function renderMathDepGraph(memberArg) {
    const container = $("mathDepGraph");
    const mathData = DATA && DATA.MATH_ROADMAP;
    if (!container || !mathData || !Array.isArray(mathData.stages)) return;

    const member = memberArg || getActiveMember();
    const mathMap = (member && member.mathTopics) || {};

    const stageById = {};
    const statsById = {};
    mathData.stages.forEach((st, idx) => {
      stageById[st.id] = st;
      const topics = st.topics || [];
      const done = topics.filter((t) => Boolean(mathMap[t.id])).length;
      statsById[st.id] = {
        done,
        total: topics.length,
        code: st.stageNum !== undefined ? `M${st.stageNum}` : `M${idx}`
      };
    });

    const htmlParts = [];
    MATH_DEP_TIERS.forEach((tier, tIdx) => {
      if (tIdx > 0) {
        htmlParts.push(`<div class="math-dep-arrow" aria-hidden="true">↓</div>`);
      }

      const nodesHtml = tier.stageIds.map((sid) => {
        const st = stageById[sid];
        if (!st) return "";
        const info = statsById[sid];
        const prereqs = MATH_DEP_PREREQS[sid] || [];

        let status = "locked";
        let statusLabel = "🔒 Ön Koşul Bekliyor";
        if (info.total > 0 && info.done >= info.total) {
          status = "done";
          statusLabel = "✓ Tamamlandı";
        } else {
          const prereqsMet = prereqs.every((pid) => {
            const pInfo = statsById[pid];
            if (!pInfo) return true;
            return pInfo.done >= 2 || (pInfo.total > 0 && pInfo.done >= pInfo.total);
          });
          if (prereqsMet) {
            status = "ready";
            statusLabel = "⚡ Şimdi Çalış";
          }
        }

        const prereqText = prereqs.length
          ? `Ön koşul: ${prereqs.map((pid) => (statsById[pid] ? statsById[pid].code : pid)).join(", ")}`
          : "Başlangıç noktası";

        return `
          <button type="button" class="math-dep-node ${status}" data-jump-math-stage="${escapeHtml(st.id)}">
            <div class="card-head" style="width:100%; margin-bottom:4px;">
              <span class="badge badge-brand">${escapeHtml(info.code)}</span>
              <span class="small mono"><strong>${info.done}/${info.total}</strong></span>
            </div>
            <div style="font-weight:600; text-align:left; margin-bottom:4px;">${escapeHtml(st.title)}</div>
            <div class="small muted" style="text-align:left; margin-bottom:6px;">${escapeHtml(prereqText)}</div>
            <div class="small" style="font-weight:600; text-align:left;">${statusLabel}</div>
          </button>
        `;
      }).join("");

      htmlParts.push(`
        <div class="math-dep-tier" data-tier-label="${escapeHtml(tier.label)}">
          ${nodesHtml}
        </div>
      `);
    });

    container.innerHTML = htmlParts.join("");
  }

  function renderMathDiagnostic() {
    const quizEl = $("mathDiagQuiz");
    const resultEl = $("mathDiagResult");
    const mathData = DATA && DATA.MATH_ROADMAP;
    if (!mathData || !Array.isArray(mathData.stages)) return;

    const opts = [
      { val: 0, label: "Bilmiyorum" },
      { val: 1, label: "Kısmen" },
      { val: 2, label: "Hakimim" }
    ];

    if (quizEl) {
      quizEl.innerHTML = MATH_DIAG_QUESTIONS.map((item, idx) => {
        const curVal = Number(mathDiagAnswers[idx]) || 0;
        const btnsHtml = opts.map((opt) => {
          const active = curVal === opt.val;
          return `
            <button type="button" class="diag-opt-btn ${active ? "active" : ""}" data-diag-stage="${idx}" data-diag-val="${opt.val}" aria-pressed="${active}">
              ${opt.label}
            </button>
          `;
        }).join("");
        return `
          <div class="math-diag-row">
            <div class="math-diag-q">
              <span class="badge badge-brand">${escapeHtml(item.stageCode)}</span>
              <span class="small">${escapeHtml(item.question)}</span>
            </div>
            <div class="math-diag-opts" role="group" aria-label="${escapeHtml(item.stageCode)} seviye seçimi">
              ${btnsHtml}
            </div>
          </div>
        `;
      }).join("");
    }

    if (resultEl) {
      const recIdx = computeDiagnosticStartStage(mathDiagAnswers);
      const stages = mathData.stages;
      const recStage = stages[recIdx] || stages[0];
      const recCode = recStage && recStage.stageNum !== undefined ? `M${recStage.stageNum}` : `M${recIdx}`;
      const recAnswer = Number(mathDiagAnswers[recIdx]) || 0;

      const remainingHours = stages.slice(recIdx).reduce((acc, st) => {
        return acc + Math.max(1, Number(st.estimatedHours) || (Number(st.durationWeeks) || 4) * 10);
      }, 0);

      let reasonText = "";
      if (mathDiagAnswers.every((v) => Number(v) >= 2)) {
        reasonText = "Tüm aşamalarda güçlü bir temele sahipsin; doğrudan M8 Araştırma Düzeyi AI Matematiği ile makale ve ileri teorilere odaklanabilirsin.";
      } else if (recAnswer === 1) {
        reasonText = `${recCode} konularına kısmen hakimsin; hızlı bir pekiştirme ve eksik kapatma ile sonraki aşamalarda duvara çarpmadan ilerlersin.`;
      } else {
        reasonText = `${recCode} aşaması henüz sıfırdan öğrenmen gereken ilk temel halka; sağlam bir zincir kurmak için buradan başlaman en verimli yol.`;
      }

      resultEl.innerHTML = `
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
          <span class="badge badge-brand">Önerilen Başlangıç: ${escapeHtml(recCode)}</span>
          <strong>${escapeHtml(recStage ? recStage.title : "")}</strong>
        </div>
        <p class="small" style="margin:0 0 6px;">${escapeHtml(reasonText)}</p>
        <p class="small muted" style="margin:0;">${escapeHtml(recCode)} → M8 arası tahmini toplam çalışma yükü: <strong>~${remainingHours} saat</strong></p>
      `;
    }
  }

  function isMathPaperUnlocked(paper, stages, mathMap) {
    if (!paper || !paper.minStage || paper.minStage === "ms-0") return true;
    const minIdx = stages.findIndex((st) => st.id === paper.minStage);
    if (minIdx <= 0) return true;

    const doneInStage = (st) => (st && Array.isArray(st.topics)
      ? st.topics.filter((t) => Boolean(mathMap[t.id])).length
      : 0);

    if (doneInStage(stages[minIdx]) >= 2) return true;
    return stages.slice(0, minIdx).every((st) => doneInStage(st) >= 2);
  }

  function renderMathPapersSection(memberArg) {
    const mathData = DATA && DATA.MATH_ROADMAP;
    const grid = $("mathPapersGrid");
    if (!mathData || !Array.isArray(mathData.paperMathMap)) return;

    const member = memberArg || getActiveMember();
    const mathMap = (member && member.mathTopics) || {};
    const papersMap = (member && member.mathPapers) || {};
    const stages = Array.isArray(mathData.stages) ? mathData.stages : [];
    const papers = mathData.paperMathMap;

    const stageCodeById = {};
    stages.forEach((st, idx) => {
      stageCodeById[st.id] = st.stageNum !== undefined ? `M${st.stageNum}` : `M${idx}`;
    });

    let doneCount = 0;
    let unlockedCount = 0;
    const enriched = papers.map((p) => {
      const isDone = Boolean(papersMap[p.id]);
      const unlocked = isMathPaperUnlocked(p, stages, mathMap);
      if (isDone) doneCount += 1;
      if (unlocked) unlockedCount += 1;
      return { paper: p, isDone, unlocked };
    });

    const summaryEl = $("mathPaperSummary");
    if (summaryEl) {
      const pct = papers.length > 0 ? Math.round((doneCount / papers.length) * 100) : 0;
      summaryEl.innerHTML = `
        <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap; width:100%;">
          <span><strong>${doneCount}/${papers.length}</strong> makale okundu &amp; türetildi (%${pct})</span>
          <div class="progress-track" style="flex:1; min-width:120px; max-width:240px;">
            <div class="progress-fill" style="width:${pct}%"></div>
          </div>
          <span class="badge badge-ok">🔓 ${unlockedCount}/${papers.length} makale kilidi açık</span>
        </div>
      `;
    }

    const q = ($("mathPaperSearch") ? $("mathPaperSearch").value : "").trim().toLowerCase();
    const stageFilter = ($("mathPaperStageFilter") ? $("mathPaperStageFilter").value : "all").trim();
    const diffFilter = ($("mathPaperDiffFilter") ? $("mathPaperDiffFilter").value : "all").trim();

    const filtered = enriched.filter(({ paper: p }) => {
      if (stageFilter !== "all") {
        const reqMatch = Array.isArray(p.requiredMath) && p.requiredMath.some((r) => r.stageId === stageFilter);
        if (p.minStage !== stageFilter && !reqMatch) return false;
      }
      if (diffFilter !== "all" && p.difficulty !== diffFilter) return false;
      if (q) {
        const reqHay = (p.requiredMath || []).map((r) => `${r.stageId} ${stageCodeById[r.stageId] || ""} ${r.topic}`).join(" ");
        const hay = `${p.title || ""} ${p.authors || ""} ${p.year || ""} ${p.category || ""} ${p.difficulty || ""} ${p.minStageBadge || ""} ${p.keyEquation || ""} ${p.equationPlain || ""} ${reqHay}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const countBadge = $("mathPaperCountBadge");
    if (countBadge) countBadge.textContent = `${filtered.length} makale`;

    if (!grid) return;
    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="card">
          <p class="small muted" style="margin:0;">Filtreyle eşleşen makale bulunamadı. Arama veya filtreyi temizleyebilirsin.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(({ paper: p, isDone, unlocked }) => {
      const reqHtml = (p.requiredMath || []).map((req) => {
        const code = stageCodeById[req.stageId] || String(req.stageId || "").toUpperCase();
        return `
          <button type="button" class="badge badge-brand" data-jump-math-stage="${escapeHtml(req.stageId)}" title="${escapeHtml(code)} aşamasına git">
            ${escapeHtml(code)} · ${escapeHtml(req.topic)}
          </button>
        `;
      }).join("");

      return `
        <article class="card paper-math-card ${isDone ? "done" : ""}">
          <div class="card-head">
            <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
              <span class="badge mono">#${escapeHtml(String(p.order || ""))} · ${escapeHtml(String(p.year || ""))}</span>
              ${p.difficulty ? `<span class="badge">${escapeHtml(p.difficulty)}</span>` : ""}
              ${p.category ? `<span class="badge badge-role">${escapeHtml(p.category)}</span>` : ""}
              <span class="paper-unlock-badge ${unlocked ? "unlocked" : "locked"}">
                ${unlocked ? "🔓 Okumaya Hazırsın" : `🔒 Önce ${escapeHtml(p.minStageBadge || p.minStage)}`}
              </span>
            </div>
            <button type="button" class="check-btn ${isDone ? "done" : ""}" data-math-paper-id="${escapeHtml(p.id)}" aria-pressed="${isDone}">
              ${isDone ? "✓ Okudum &amp; Türettim" : "○ Okudum &amp; Türettim"}
            </button>
          </div>

          <h4 class="card-title" style="margin:8px 0 2px;">${escapeHtml(p.title)}</h4>
          <p class="small muted" style="margin:0 0 8px;">${escapeHtml(p.authors || "")}</p>

          ${reqHtml ? `
            <div class="small" style="margin-bottom:8px;">
              <strong>Gerekli Matematik Konuları:</strong>
              <div class="paper-req-list">${reqHtml}</div>
            </div>
          ` : ""}

          ${p.keyEquation ? `
            <div class="paper-eq-box mono">${escapeHtml(p.keyEquation)}</div>
          ` : ""}
          ${p.equationPlain ? `<p class="small muted" style="margin:6px 0 8px;">${escapeHtml(p.equationPlain)}</p>` : ""}

          ${p.studyOrder ? `<div class="where-used-box small" style="margin-bottom:8px;"><strong>Okuma Sırası:</strong> ${escapeHtml(p.studyOrder)}</div>` : ""}
          ${p.paperExercise ? `<div class="where-used-box small" style="margin-bottom:10px;"><strong>Alıştırma:</strong> ${escapeHtml(p.paperExercise)}</div>` : ""}

          ${p.url ? `
            <div style="display:flex; justify-content:flex-end;">
              <a class="btn btn-primary btn-xs" href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">Orijinal Makale ↗</a>
            </div>
          ` : ""}
        </article>
      `;
    }).join("");
  }

  function renderMathTab() {
    if (!DATA || !DATA.MATH_ROADMAP) return;
    const member = getActiveMember();
    populateMathPlannerSelects();
    renderMathNextFocus(member);
    renderMathStages();
    renderMathPapersSection(member);
    renderMathDepGraph(member);
    renderMathDiagnostic();
    updateMathPlanner();
    renderMathFilterAndProtocol();
    renderMathTauSection();
  }

  function renderMathStages() {
    const mathData = DATA && DATA.MATH_ROADMAP;
    if (!mathData || !Array.isArray(mathData.stages)) return;
    const member = getActiveMember();
    const mathMap = member.mathTopics || {};
    const focusFilter = ($("mathFocusFilter") ? $("mathFocusFilter").value : "all").trim();

    const stepper = $("mathStageStepper");
    if (stepper) {
      const allBtn = `<button type="button" class="level-pill ${activeMathStageId === "all" ? "active" : ""}" data-math-stage-id="all">Tümü (M0–M8)</button>`;
      const stageBtns = mathData.stages.map((st, idx) => {
        const done = (st.topics || []).filter((t) => Boolean(mathMap[t.id])).length;
        const total = (st.topics || []).length;
        const code = st.stageNum !== undefined ? `M${st.stageNum}` : (st.badge || `M${idx}`);
        return `
          <button type="button" class="level-pill ${activeMathStageId === st.id ? "active" : ""}" data-math-stage-id="${escapeHtml(st.id)}">
            <span>${escapeHtml(code)}</span>
            <strong>${done}/${total}</strong>
          </button>
        `;
      }).join("");
      stepper.innerHTML = allBtn + stageBtns;
    }

    const m = getProgressMetrics();
    const summaryEl = $("mathProgressBarSummary");
    if (summaryEl) {
      summaryEl.innerHTML = `
        <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap; width:100%;">
          <span><strong>${m.doneMath}/${m.totalMath}</strong> konu · <strong>%${m.mathPct}</strong></span>
          <div class="progress-track" style="flex:1; min-width:140px; max-width:300px;">
            <div class="progress-fill" style="width:${m.mathPct}%"></div>
          </div>
          ${focusFilter !== "all" ? `<span class="small muted">Odak: <strong>${escapeHtml(focusFilter)}</strong></span>` : ""}
        </div>
      `;
    }

    const container = $("mathStagesContainer");
    if (!container) return;

    const visibleStages = mathData.stages.filter((st) => {
      if (activeMathStageId !== "all" && st.id !== activeMathStageId) return false;
      if (focusFilter !== "all") {
        const needle = focusFilter.toLowerCase();
        const tags = Array.isArray(st.focusTags) ? st.focusTags : [];
        const matched = tags.some((tag) => {
          const low = String(tag || "").toLowerCase();
          return low === needle || low.includes(needle);
        });
        if (!matched) return false;
      }
      return true;
    });

    if (visibleStages.length === 0) {
      container.innerHTML = `
        <div class="card">
          <p class="small muted" style="margin:0;">Seçili aşama ve odak filtresiyle eşleşen içerik bulunamadı. Filtreyi "Tümü" yapabilirsin.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = visibleStages.map((st, idx) => {
      const doneInStage = (st.topics || []).filter((t) => Boolean(mathMap[t.id])).length;
      const totalInStage = (st.topics || []).length;
      const code = st.stageNum !== undefined ? `M${st.stageNum}` : `M${idx}`;
      const tagsHtml = (st.focusTags || []).map((tag) => `<span class="badge badge-role">${escapeHtml(tag)}</span>`).join("");

      const resourcesHtml = (st.primaryResources || []).map((res) => `
        <article class="card math-resource-card">
          <div class="card-head">
            <div style="display:flex; flex-wrap:wrap; gap:4px;">
              ${res.format ? `<span class="badge badge-brand">${escapeHtml(res.format)}</span>` : ""}
              ${res.level ? `<span class="badge">${escapeHtml(res.level)}</span>` : ""}
              ${res.freeStatus ? `<span class="badge badge-ok">${escapeHtml(res.freeStatus)}</span>` : ""}
            </div>
            <a class="btn btn-primary btn-xs" href="${escapeHtml(res.url)}" target="_blank" rel="noopener noreferrer">Aç ↗</a>
          </div>
          <h5 style="margin:6px 0 2px;">${escapeHtml(res.title)}</h5>
          <p class="small muted" style="margin:0 0 6px;">${escapeHtml(res.author)}</p>
          ${res.whyBest ? `<p class="small" style="margin:0 0 6px;"><strong>Neden Altın Standart?</strong> ${escapeHtml(res.whyBest)}</p>` : ""}
          ${res.howToStudy ? `<div class="where-used-box small"><strong>Nasıl Çalış?</strong> ${escapeHtml(res.howToStudy)}</div>` : ""}
        </article>
      `).join("");

      const topicsHtml = (st.topics || []).map((t) => {
        const isDone = Boolean(mathMap[t.id]);
        return `
          <article class="topic-card ${isDone ? "done" : ""}">
            <div class="card-head">
              <h4 class="card-title">${escapeHtml(t.title)}</h4>
              <button type="button" class="check-btn ${isDone ? "done" : ""}" data-math-topic-id="${escapeHtml(t.id)}" aria-pressed="${isDone}">
                ${isDone ? "✓ Tamamlandı" : "○ İşaretle"}
              </button>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:6px; margin:8px 0;">
              ${(t.concepts || []).map((c) => `<span class="badge">${escapeHtml(c)}</span>`).join("")}
            </div>
            ${t.practiceGoal ? `<p class="small"><strong>Pratik Hedef:</strong> ${escapeHtml(t.practiceGoal)}</p>` : ""}
            ${t.masteryCheck ? `<div class="where-used-box small"><strong>Anlama Testi:</strong> ${escapeHtml(t.masteryCheck)}</div>` : ""}
          </article>
        `;
      }).join("");

      return `
        <section class="card level-section math-stage-card" data-math-stage-block="${escapeHtml(st.id)}">
          <div class="card-head">
            <div>
              <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
                <span class="badge badge-brand">${escapeHtml(st.badge || code)}</span>
                <span class="badge">${escapeHtml(String(st.durationWeeks || 0))} hafta · ~${escapeHtml(String(st.estimatedHours || 0))} saat</span>
                ${tagsHtml}
              </div>
              <h3 style="margin:8px 0 4px;">${escapeHtml(st.title)}</h3>
              <p class="small muted" style="margin:0;">${escapeHtml(st.subtitle || "")}</p>
            </div>
            <span class="badge ${doneInStage === totalInStage && totalInStage > 0 ? "badge-ok" : ""}">${doneInStage}/${totalInStage} Tamam</span>
          </div>

          <div class="small" style="margin:10px 0;">
            <strong>Ön Koşul:</strong> ${escapeHtml(st.prerequisites || "—")}
          </div>

          <div class="grid-3 math-bridge-grid" style="margin-bottom:10px;">
            ${st.tauBridge ? `<div class="where-used-box small"><strong>TAÜ &amp; Almanca Köprüsü:</strong> ${escapeHtml(st.tauBridge)}</div>` : ""}
            ${st.aiConnection ? `<div class="where-used-box small"><strong>Yapay Zeka Karşılığı:</strong> ${escapeHtml(st.aiConnection)}</div>` : ""}
            ${st.engineeringConnection ? `<div class="where-used-box small"><strong>Mühendislik Karşılığı:</strong> ${escapeHtml(st.engineeringConnection)}</div>` : ""}
          </div>

          ${st.skipWarning ? `
            <div class="callout callout-warm skip-warning-box small" style="margin-bottom:12px;">
              <strong>Neyi OKUMA / Tuzağa Düşme:</strong> ${escapeHtml(st.skipWarning)}
            </div>
          ` : ""}

          ${resourcesHtml ? `
            <h4 style="margin:12px 0 8px;">Altın Standart Doğrulanmış Kaynaklar</h4>
            <div class="grid-2 math-resources-grid">${resourcesHtml}</div>
          ` : ""}

          <h4 style="margin:14px 0 8px;">Aşama Konuları (${doneInStage}/${totalInStage})</h4>
          <div class="topics-grid">${topicsHtml}</div>

          ${st.milestoneProject ? `
            <div class="where-used-box math-milestone-box small" style="margin-top:12px;">
              <strong>Aşama Bitirme Projesi:</strong> ${escapeHtml(st.milestoneProject)}
            </div>
          ` : ""}
        </section>
      `;
    }).join("");
  }

  function updateMathPlanner() {
    const mathData = DATA && DATA.MATH_ROADMAP;
    if (!mathData || !Array.isArray(mathData.stages) || !mathData.stages.length) return null;
    const stages = mathData.stages;
    const maxIdx = stages.length - 1;
    const member = getActiveMember();
    const mathMap = member.mathTopics || {};

    const hoursEl = $("mathHoursPerWeek");
    const hoursLabelEl = $("mathHoursLabel");
    const startSel = $("mathStartStage");
    const targetSel = $("mathTargetStage");
    const startDateEl = $("mathStartDate");
    const summaryEl = $("mathPlannerSummary");
    const outputEl = $("mathPlannerOutput");

    const rawHours = hoursEl ? Number(hoursEl.value) : 12;
    const hoursPerWeek = Math.max(4, Math.min(35, Number.isFinite(rawHours) && rawHours > 0 ? rawHours : 12));
    if (hoursLabelEl) hoursLabelEl.textContent = `${hoursPerWeek} saat/hafta`;

    const startIdx = startSel ? parseMathStageIndex(startSel.value, 0, maxIdx) : 0;
    let targetIdx = targetSel ? parseMathStageIndex(targetSel.value, maxIdx, maxIdx) : maxIdx;
    if (startIdx > targetIdx) {
      targetIdx = startIdx;
      if (targetSel) syncSelectToStageIndex(targetSel, targetIdx);
    }

    let startDate = new Date();
    const rawDate = startDateEl ? String(startDateEl.value || "").trim() : "";
    if (/^\d{4}-\d{2}-\d{2}$/.test(rawDate)) {
      startDate = parseDateKey(rawDate);
    } else if (/^\d{4}-\d{2}$/.test(rawDate)) {
      const [yy, mm] = rawDate.split("-").map(Number);
      startDate = new Date(yy, mm - 1, 1);
    } else {
      startDate = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
    }

    const selectedStages = stages.slice(startIdx, targetIdx + 1);
    let totalHours = 0;
    let cumulativeWeeks = 0;
    const stageSchedule = selectedStages.map((st, idx) => {
      const estHours = Math.max(1, Number(st.estimatedHours) || (Number(st.durationWeeks) || 4) * 10);
      const weeksNeeded = estHours / hoursPerWeek;
      const stStartDate = new Date(startDate.getTime() + Math.round(cumulativeWeeks * 7) * 86400000);
      cumulativeWeeks += weeksNeeded;
      const stEndDate = new Date(startDate.getTime() + Math.round(cumulativeWeeks * 7) * 86400000);
      totalHours += estHours;
      const done = (st.topics || []).filter((t) => Boolean(mathMap[t.id])).length;
      const total = (st.topics || []).length;
      return {
        stage: st,
        code: st.stageNum !== undefined ? `M${st.stageNum}` : `M${startIdx + idx}`,
        estHours,
        weeksNeeded,
        startDateStr: formatShortTurkishDate(stStartDate),
        endDateStr: formatShortTurkishDate(stEndDate),
        done,
        total
      };
    });

    const totalWeeks = totalHours / hoursPerWeek;
    const totalMonths = totalWeeks / 4.345;
    const endDate = new Date(startDate.getTime() + Math.round(totalWeeks * 7) * 86400000);
    const endDateStr = formatShortTurkishDate(endDate);

    const theoryHours = Number((hoursPerWeek * 0.30).toFixed(1));
    const practiceHours = Number((hoursPerWeek * 0.55).toFixed(1));
    const reviewHours = Number((hoursPerWeek * 0.15).toFixed(1));

    if (summaryEl) {
      summaryEl.innerHTML = `
        <div class="stat-pill"><span>Toplam Yük (${selectedStages.length} Aşama)</span><strong>~${totalHours} saat</strong></div>
        <div class="stat-pill"><span>Tahmini Süre</span><strong>${Math.ceil(totalWeeks)} hafta (~${totalMonths.toFixed(1)} ay)</strong></div>
        <div class="stat-pill"><span>Tahmini Bitiş</span><strong>${escapeHtml(endDateStr)}</strong></div>
        <div class="stat-pill"><span>Haftalık 30/55/15</span><strong>${theoryHours}s Teori · ${practiceHours}s Problem · ${reviewHours}s Tekrar</strong></div>
      `;
    }

    if (outputEl) {
      outputEl.innerHTML = `
        <div class="card" style="margin-bottom:12px;">
          <div class="card-head">
            <h4 class="card-title" style="margin:0;">Haftalık Çalışma Dağılımı (${hoursPerWeek} saat/hafta)</h4>
            <span class="badge badge-brand">${escapeHtml(formatShortTurkishDate(startDate))} → ${escapeHtml(endDateStr)}</span>
          </div>
          <div class="grid-3" style="margin-top:10px;">
            <div class="where-used-box small"><strong>Teori (%30):</strong> ${theoryHours} saat/hafta — Kavram, tanım, sezgisel okuma ve not çıkarma.</div>
            <div class="where-used-box small"><strong>Aktif Problem (%55):</strong> ${practiceHours} saat/hafta — Çözümsüz soru deneme, kanıt ve Python/NumPy doğrulama.</div>
            <div class="where-used-box small"><strong>Tekrar (%15):</strong> ${reviewHours} saat/hafta — Aralıklı tekrar (spaced repetition) ve hata defteri gözden geçirme.</div>
          </div>
        </div>
        <div class="grid-2 math-planner-grid">
          ${stageSchedule.map((item) => `
            <article class="card ${item.done === item.total && item.total > 0 ? "done" : ""}">
              <div class="card-head">
                <span class="badge badge-brand">${escapeHtml(item.code)} · ${item.weeksNeeded.toFixed(1)} hafta</span>
                <span class="badge ${item.done === item.total && item.total > 0 ? "badge-ok" : ""}">${item.done}/${item.total} konu</span>
              </div>
              <h4 class="card-title" style="margin:6px 0 4px;">${escapeHtml(item.stage.title)}</h4>
              <p class="small muted" style="margin:0 0 6px;">${escapeHtml(item.startDateStr)} → ${escapeHtml(item.endDateStr)} · ~${item.estHours} saat</p>
              ${item.stage.milestoneProject ? `<div class="where-used-box small"><strong>Hedef Çıktı:</strong> ${escapeHtml(item.stage.milestoneProject)}</div>` : ""}
            </article>
          `).join("")}
        </div>
      `;
    }

    return {
      startIdx,
      targetIdx,
      hoursPerWeek,
      totalHours,
      totalWeeks,
      totalMonths,
      endDateStr,
      theoryHours,
      practiceHours,
      reviewHours,
      stageSchedule
    };
  }

  function renderMathFilterAndProtocol() {
    const mathData = DATA && DATA.MATH_ROADMAP;
    if (!mathData) return;

    const antiGrid = $("mathAntiGarbageGrid");
    if (antiGrid && Array.isArray(mathData.antiGarbageRules)) {
      antiGrid.innerHTML = mathData.antiGarbageRules.map((r) => `
        <article class="card">
          <div class="card-head">
            <span class="badge badge-warn">Anti-Çöp Kuralı</span>
          </div>
          <h4 class="card-title" style="margin-top:6px;">${escapeHtml(r.title)}</h4>
          <p class="small"><strong>Tuzak:</strong> ${escapeHtml(r.trap)}</p>
          <p class="small"><strong>Altın Kural:</strong> ${escapeHtml(r.rule)}</p>
          ${r.example ? `<div class="where-used-box small"><strong>Örnek:</strong> ${escapeHtml(r.example)}</div>` : ""}
        </article>
      `).join("");
    }

    const protoGrid = $("mathStudyProtocolGrid");
    if (protoGrid && Array.isArray(mathData.studyProtocol)) {
      protoGrid.innerHTML = mathData.studyProtocol.map((p) => `
        <article class="card">
          <div class="card-head">
            <span class="badge badge-brand">${escapeHtml(String(p.step))}</span>
            ${p.ratio ? `<span class="badge badge-ok">${escapeHtml(p.ratio)}</span>` : ""}
          </div>
          <h4 class="card-title" style="margin-top:6px;">${escapeHtml(p.title)}</h4>
          <p class="small">${escapeHtml(p.detail)}</p>
        </article>
      `).join("");
    }

    const coachEl = $("mathCoachPromptText");
    if (coachEl) {
      coachEl.textContent = mathData.socraticMathCoachPrompt || "";
    }
  }

  function renderMathTauSection() {
    const tau = DATA && DATA.MATH_ROADMAP && DATA.MATH_ROADMAP.tauContext;
    if (!tau) return;

    const introEl = $("mathTauIntro");
    if (introEl) introEl.textContent = tau.intro || "";

    const tipsGrid = $("mathTauTipsGrid");
    if (tipsGrid && Array.isArray(tau.tips)) {
      tipsGrid.innerHTML = tau.tips.map((tip, idx) => `
        <article class="card">
          <div class="card-head">
            <span class="badge badge-brand">TAÜ İpucu ${idx + 1}</span>
          </div>
          <p class="small" style="margin:6px 0 0;">${escapeHtml(tip)}</p>
        </article>
      `).join("");
    }

    renderMathDeGlossary();
  }

  function renderMathDeGlossary() {
    const tau = DATA && DATA.MATH_ROADMAP && DATA.MATH_ROADMAP.tauContext;
    const tbody = $("mathDeTermsBody");
    if (!tbody || !tau || !Array.isArray(tau.glossaryDe)) return;

    const q = ($("mathDeSearch") ? $("mathDeSearch").value : "").trim().toLowerCase();
    const filtered = tau.glossaryDe.filter((g) => {
      if (!q) return true;
      const hay = `${g.de || ""} ${g.tr || ""} ${g.en || ""} ${g.stage || ""} ${g.note || ""}`.toLowerCase();
      return hay.includes(q);
    });

    const badge = $("mathDeCountBadge");
    if (badge) badge.textContent = `${filtered.length} terim`;

    tbody.innerHTML = filtered.map((g) => `
      <tr>
        <td><strong>${escapeHtml(g.de)}</strong></td>
        <td>${escapeHtml(g.tr)}</td>
        <td>${escapeHtml(g.en)}</td>
        <td><span class="badge">${escapeHtml(g.stage)}</span></td>
        <td class="small muted">${escapeHtml(g.note)}</td>
      </tr>
    `).join("");
  }

  /* ---------- İlerleme & Yedek Modalı ---------- */
  function openProgressModal() {
    const modal = $("progressModal");
    if (!modal) return;
    renderProgressModal();
    modal.removeAttribute("hidden");
  }

  function closeProgressModal() {
    const modal = $("progressModal");
    if (modal) modal.setAttribute("hidden", "");
  }

  function renderProgressModal() {
    const member = getActiveMember();

    const memberSelect = $("modalMemberSelect");
    if (memberSelect) {
      memberSelect.innerHTML = Object.keys(appState.members).map((name) => `
        <option value="${escapeHtml(name)}" ${name === appState.activeMember ? "selected" : ""}>${escapeHtml(name)}</option>
      `).join("");
    }

    const roleSelect = $("modalRoleSelect");
    if (roleSelect) {
      roleSelect.value = member.role;
    }

    const m = getProgressMetrics();
    const favCount = Object.keys(member.bookmarks || {}).filter((k) => member.bookmarks[k]).length;

    const statsEl = $("modalOverallStats");
    if (statsEl) {
      statsEl.innerHTML = `
        <div class="stat-pill"><span>Genel İlerleme</span><strong>%${m.pct}</strong></div>
        <div class="stat-pill"><span>Konular</span><strong>${m.doneTopics}/${m.totalTopics}</strong></div>
        <div class="stat-pill"><span>Haftalar</span><strong>${m.doneWeeks}/${m.totalWeeks}</strong></div>
        <div class="stat-pill"><span>Matematik</span><strong>${m.doneMath}/${m.totalMath}</strong></div>
        <div class="stat-pill"><span>Yer İmleri</span><strong>${favCount}</strong></div>
      `;
    }

    const lvlBars = $("modalLevelBars");
    if (lvlBars && DATA && Array.isArray(DATA.LEVEL_GROUPS)) {
      lvlBars.innerHTML = DATA.LEVEL_GROUPS.map((lvl) => {
        const done = (lvl.topics || []).filter((t) => member.topics[t.id]).length;
        const total = (lvl.topics || []).length || 1;
        const pct = Math.round((done / total) * 100);
        return `
          <div class="progress-bar-row">
            <span>${escapeHtml(lvl.badge)}</span>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
            <strong>${done}/${total}</strong>
          </div>
        `;
      }).join("");
    }

    const qBars = $("modalQuarterBars");
    if (qBars && DATA && Array.isArray(DATA.ANNUAL_CALENDAR)) {
      const quarters = {};
      DATA.ANNUAL_CALENDAR.forEach((mo) => {
        if (!quarters[mo.quarter]) quarters[mo.quarter] = { done: 0, total: 0 };
        (mo.weeks || []).forEach((w) => {
          quarters[mo.quarter].total += 1;
          if (member.weeks[w.id]) quarters[mo.quarter].done += 1;
        });
      });
      qBars.innerHTML = Object.entries(quarters).map(([q, st]) => {
        const pct = st.total ? Math.round((st.done / st.total) * 100) : 0;
        return `
          <div class="progress-bar-row">
            <span>${escapeHtml(q)}</span>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
            <strong>${st.done}/${st.total}</strong>
          </div>
        `;
      }).join("");
    }

    const mathProgEl = $("modalMathProgress");
    if (mathProgEl) {
      if (mathProgEl.tagName === "SPAN" || mathProgEl.tagName === "STRONG") {
        mathProgEl.textContent = `${m.doneMath}/${m.totalMath} (%${m.mathPct})`;
      } else if (DATA && DATA.MATH_ROADMAP && Array.isArray(DATA.MATH_ROADMAP.stages)) {
        mathProgEl.innerHTML = `
          <h4 class="modal-subhead" style="margin:0 0 8px;">İleri Matematik İlerlemesi (M0–M8)</h4>
          <div class="bars-stack">
            <div class="progress-bar-row">
              <span><strong>Toplam</strong></span>
              <div class="progress-track"><div class="progress-fill" style="width:${m.mathPct}%"></div></div>
              <strong>${m.doneMath}/${m.totalMath} (%${m.mathPct})</strong>
            </div>
            ${DATA.MATH_ROADMAP.stages.map((st, idx) => {
              const done = (st.topics || []).filter((t) => member.mathTopics && member.mathTopics[t.id]).length;
              const total = (st.topics || []).length || 1;
              const pct = Math.round((done / total) * 100);
              const lbl = st.stageNum !== undefined ? `M${st.stageNum}` : (st.badge || `M${idx}`);
              return `
                <div class="progress-bar-row">
                  <span>${escapeHtml(lbl)}</span>
                  <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
                  <strong>${done}/${total}</strong>
                </div>
              `;
            }).join("")}
          </div>
        `;
      } else {
        mathProgEl.textContent = `${m.doneMath}/${m.totalMath} (%${m.mathPct})`;
      }
    }

    const syncOut = $("syncCodeOutput");
    if (syncOut) {
      const code = encodeSyncCode();
      if ("value" in syncOut) syncOut.value = code;
      else syncOut.textContent = code;
    }

    renderModalMiniHeatmap(member);
  }

  function downloadFile(filename, content, mime) {
    if (!HAS_DOC) return;
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportObsidianMarkdown() {
    const member = getActiveMember();
    const m = getProgressMetrics();
    const streaks = computeStreakStats(member.activityLog);
    const resMap = getResourceMap();
    const lines = [
      `# Lintu AI Yol Haritası — ${appState.activeMember}`,
      `- **Rol:** ${ROLE_LABELS[member.role] || member.role}`,
      `- **Başlangıç:** ${formatCalendarMonthLabel(1, appState.startMonth)}`,
      `- **Genel İlerleme:** %${m.pct} (${m.doneTopics}/${m.totalTopics} konu, ${m.doneWeeks}/${m.totalWeeks} hafta)`,
      `- **İleri Matematik:** ${m.doneMath}/${m.totalMath} konu (%${m.mathPct})`,
      `- **Çalışma Serisi:** Aktif ${streaks.currentStreak} gün · En uzun ${streaks.longestStreak} gün · Toplam ${streaks.totalDays} aktif gün`,
      "",
      "## Tamamlanan Konular"
    ];
    if (DATA && Array.isArray(DATA.LEVEL_GROUPS)) {
      DATA.LEVEL_GROUPS.forEach((lvl) => {
        (lvl.topics || []).forEach((t) => {
          lines.push(`- [${member.topics[t.id] ? "x" : " "}] ${lvl.badge}: ${t.title}`);
        });
      });
    }
    if (DATA && DATA.MATH_ROADMAP && Array.isArray(DATA.MATH_ROADMAP.stages)) {
      lines.push("", `## İleri Matematik İlerlemesi (${m.doneMath}/${m.totalMath} · %${m.mathPct})`);
      DATA.MATH_ROADMAP.stages.forEach((st, idx) => {
        const code = st.stageNum !== undefined ? `M${st.stageNum}` : (st.badge || `M${idx}`);
        (st.topics || []).forEach((t) => {
          lines.push(`- [${member.mathTopics && member.mathTopics[t.id] ? "x" : " "}] ${code} (${st.title}): ${t.title}`);
        });
      });
    }
    lines.push("", "## Kaydedilen Kaynaklar");
    Object.keys(member.bookmarks || {}).forEach((rid) => {
      if (member.bookmarks[rid] && resMap[rid]) {
        lines.push(`- [${resMap[rid].title}](${resMap[rid].url})`);
      }
    });
    downloadFile(`lintu-ai-${appState.activeMember.toLowerCase()}.md`, lines.join("\n"), "text/markdown;charset=utf-8");
    showToast("Obsidian .md özeti indirildi.");
  }

  /* ---------- Lintu Maskot Turu ---------- */
  function openTour(stepIdx) {
    const overlay = $("tourOverlay");
    if (!overlay || !DATA || !Array.isArray(DATA.MASCOT_TOUR_STEPS)) return;
    tourStepIndex = Math.max(0, Math.min(stepIdx || 0, DATA.MASCOT_TOUR_STEPS.length - 1));
    renderTourStep();
    overlay.removeAttribute("hidden");
  }

  function closeTour() {
    const overlay = $("tourOverlay");
    if (overlay) overlay.setAttribute("hidden", "");
    if (typeof localStorage !== "undefined") {
      try { localStorage.setItem(STORAGE_KEY_TOUR, "1"); } catch (_) {}
    }
  }

  function renderTourStep() {
    if (!DATA || !Array.isArray(DATA.MASCOT_TOUR_STEPS)) return;
    const steps = DATA.MASCOT_TOUR_STEPS;
    const step = steps[tourStepIndex];
    if (!step) return;

    const lbl = $("tourProgressLabel");
    if (lbl) lbl.textContent = `Adım ${tourStepIndex + 1} / ${steps.length}`;
    const title = $("tourTitle");
    if (title) title.textContent = step.title;
    const body = $("tourBody");
    if (body) {
      body.innerHTML = `
        <p class="small muted">${escapeHtml(step.eyebrow || "")}</p>
        <p>${escapeHtml(step.say || "")}</p>
        ${step.previewTitle ? `<h5 style="margin:10px 0 6px;">${escapeHtml(step.previewTitle)}</h5>` : ""}
        ${Array.isArray(step.previewItems) ? `<ul class="clean-list small">${step.previewItems.map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</ul>` : ""}
      `;
    }
    const dots = $("tourDots");
    if (dots) {
      dots.innerHTML = steps.map((_, idx) => `<span class="tour-dot ${idx === tourStepIndex ? "active" : ""}"></span>`).join("");
    }
    const prev = $("tourPrevBtn");
    const next = $("tourNextBtn");
    if (prev) prev.disabled = tourStepIndex === 0;
    if (next) next.textContent = tourStepIndex === steps.length - 1 ? "Başlayalım ✓" : "İleri →";
  }

  /* ---------- Toplu Yenileme & Olay Bağlama ---------- */
  function refreshAllProgressUI() {
    const member = getActiveMember();
    updateHeaderAndSidebarProgress();
    renderLevelsTab();
    renderCalendarTab();
    renderLibraryGrid();
    renderMathNextFocus(member);
    renderMathStages();
    renderMathPapersSection(member);
    renderMathDepGraph(member);
    updateMathPlanner();
    const modal = $("progressModal");
    if (modal && !modal.hasAttribute("hidden")) {
      renderProgressModal();
    }
  }

  function bindEvents() {
    if (!HAS_DOC) return;

    // Navigasyon & Alt Sekmeler
    document.addEventListener("click", (e) => {
      const target = e.target;
      if (!target || typeof target.closest !== "function") return;

      const navBtn = target.closest(".nav-btn[data-tab]");
      if (navBtn) {
        switchTab(navBtn.getAttribute("data-tab"));
        return;
      }

      const subBtn = target.closest("[data-subtab-group][data-subtab]");
      if (subBtn) {
        switchSubtab(subBtn.getAttribute("data-subtab-group"), subBtn.getAttribute("data-subtab"));
        return;
      }

      const lvlPill = target.closest("[data-level-id]");
      if (lvlPill) {
        activeLevelId = lvlPill.getAttribute("data-level-id") || "all";
        renderLevelsTab();
        return;
      }

      const mathStagePill = target.closest("[data-math-stage-id]");
      if (mathStagePill) {
        activeMathStageId = mathStagePill.getAttribute("data-math-stage-id") || "all";
        renderMathStages();
        return;
      }

      const jumpMathStageBtn = target.closest("[data-jump-math-stage]");
      if (jumpMathStageBtn) {
        const sid = jumpMathStageBtn.getAttribute("data-jump-math-stage") || "all";
        activeMathStageId = sid;
        switchSubtab("matematik", "sub-math-roadmap");
        renderMathStages();
        return;
      }

      const diagOptBtn = target.closest("[data-diag-stage][data-diag-val]");
      if (diagOptBtn) {
        const sIdx = Number(diagOptBtn.getAttribute("data-diag-stage"));
        const val = Number(diagOptBtn.getAttribute("data-diag-val"));
        if (Number.isInteger(sIdx) && sIdx >= 0 && sIdx < mathDiagAnswers.length && (val === 0 || val === 1 || val === 2)) {
          mathDiagAnswers[sIdx] = val;
          renderMathDiagnostic();
        }
        return;
      }

      const mathTopicBtn = target.closest("[data-math-topic-id]");
      if (mathTopicBtn) {
        const mtid = mathTopicBtn.getAttribute("data-math-topic-id");
        const member = getActiveMember();
        if (!member.mathTopics || typeof member.mathTopics !== "object") {
          member.mathTopics = {};
        }
        const isNowDone = !member.mathTopics[mtid];
        if (isNowDone) member.mathTopics[mtid] = true;
        else delete member.mathTopics[mtid];
        logItemCompletion(member, mtid, isNowDone);
        saveState();
        refreshAllProgressUI();
        return;
      }

      const mathPaperBtn = target.closest("[data-math-paper-id]");
      if (mathPaperBtn) {
        const pid = mathPaperBtn.getAttribute("data-math-paper-id");
        const member = getActiveMember();
        if (!member.mathPapers || typeof member.mathPapers !== "object") {
          member.mathPapers = {};
        }
        const isNowDone = !member.mathPapers[pid];
        if (isNowDone) member.mathPapers[pid] = true;
        else delete member.mathPapers[pid];
        logItemCompletion(member, pid, isNowDone);
        saveState();
        refreshAllProgressUI();
        return;
      }

      const topicBtn = target.closest("[data-topic-id]");
      if (topicBtn) {
        const tid = topicBtn.getAttribute("data-topic-id");
        const member = getActiveMember();
        const isNowDone = !member.topics[tid];
        if (isNowDone) member.topics[tid] = true;
        else delete member.topics[tid];
        logItemCompletion(member, tid, isNowDone);
        saveState();
        refreshAllProgressUI();
        return;
      }

      const weekBtn = target.closest("[data-week-id]");
      if (weekBtn) {
        const wid = weekBtn.getAttribute("data-week-id");
        const member = getActiveMember();
        const isNowDone = !member.weeks[wid];
        if (isNowDone) member.weeks[wid] = true;
        else delete member.weeks[wid];
        logItemCompletion(member, wid, isNowDone);
        saveState();
        refreshAllProgressUI();
        return;
      }

      const personalDayBtn = target.closest("[data-personal-day]");
      if (personalDayBtn) {
        const dk = personalDayBtn.getAttribute("data-personal-day");
        if (dk) {
          selectedPersonalDate = dk;
          const d = parseDateKey(dk);
          personalViewYear = d.getFullYear();
          personalViewMonth = d.getMonth();
          calViewMode = "personal";
          renderCalendarTab();
        }
        return;
      }

      const dayActionBtn = target.closest("[data-day-action]");
      if (dayActionBtn) {
        const action = dayActionBtn.getAttribute("data-day-action");
        const dk = dayActionBtn.getAttribute("data-day-key") || selectedPersonalDate;
        const member = getActiveMember();
        if (action === "add") {
          addManualStudyCheckIn(member, dk);
          showToast(`${formatFullTurkishDate(dk)} için +1 çalışma eklendi.`);
        } else if (action === "clear") {
          clearDayActivity(member, dk);
          showToast("Manuel çalışma kaydı temizlendi.");
        }
        saveState();
        refreshAllProgressUI();
        return;
      }

      const saveNoteBtn = target.closest("[data-save-day-note]");
      if (saveNoteBtn) {
        const dk = saveNoteBtn.getAttribute("data-save-day-note") || selectedPersonalDate;
        const input = HAS_DOC ? document.querySelector("[data-day-note-input]") : null;
        setDayNote(getActiveMember(), dk, input ? input.value : "");
        saveState();
        refreshAllProgressUI();
        showToast("Günlük not kaydedildi.");
        return;
      }

      const quickCheckin = target.closest("[data-quick-checkin]");
      if (quickCheckin) {
        const todayKey = toLocalDateKey(new Date());
        const now = new Date();
        selectedPersonalDate = todayKey;
        personalViewYear = now.getFullYear();
        personalViewMonth = now.getMonth();
        addManualStudyCheckIn(getActiveMember(), todayKey);
        saveState();
        refreshAllProgressUI();
        showToast("Harika! Bugünkü çalışman seriye eklendi.");
        return;
      }

      const openHeatmap = target.closest("[data-open-heatmap]");
      if (openHeatmap) {
        calViewMode = "personal";
        switchTab("takvim");
        renderCalendarTab();
        return;
      }

      const calMonthCard = target.closest("[data-cal-month]");
      if (calMonthCard) {
        selectedCalMonth = Number(calMonthCard.getAttribute("data-cal-month")) || 1;
        calViewMode = "monthly";
        renderCalendarTab();
        return;
      }

      const selectMonthBtn = target.closest("[data-select-month]");
      if (selectMonthBtn) {
        selectedCalMonth = Number(selectMonthBtn.getAttribute("data-select-month")) || 1;
        renderCalendarTab();
        return;
      }

      const jumpPaper = target.closest("[data-jump-paper]");
      if (jumpPaper) {
        const pid = jumpPaper.getAttribute("data-jump-paper");
        histViewMode = "list";
        renderHistoryTab();
        const el = $(`timeline-${pid}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }

      const bookmarkBtn = target.closest("[data-bookmark-id]");
      if (bookmarkBtn) {
        const rid = bookmarkBtn.getAttribute("data-bookmark-id");
        const member = getActiveMember();
        if (member.bookmarks[rid]) delete member.bookmarks[rid];
        else member.bookmarks[rid] = true;
        saveState();
        refreshAllProgressUI();
        return;
      }

      const copyPrompt = target.closest("[data-copy-prompt]");
      if (copyPrompt) {
        copyText(copyPrompt.getAttribute("data-copy-prompt"), "İstem panoya kopyalandı.");
      }
    });

    // Mobil menü
    const menuToggle = $("menuToggle");
    const sidebar = $("sidebar");
    const backdrop = $("sidebarBackdrop");
    if (menuToggle && sidebar) {
      menuToggle.addEventListener("click", () => {
        sidebar.classList.toggle("open");
        if (backdrop) backdrop.classList.toggle("open");
      });
    }
    if (backdrop && sidebar) {
      backdrop.addEventListener("click", () => {
        sidebar.classList.remove("open");
        backdrop.classList.remove("open");
      });
    }

    // Tema
    const themeToggle = $("themeToggle");
    if (themeToggle) {
      themeToggle.addEventListener("click", () => {
        const cur = document.documentElement.getAttribute("data-theme") || "light";
        applyTheme(cur === "dark" ? "light" : "dark");
      });
    }

    // Hero kısayolları
    if ($("heroGoLevelsBtn")) $("heroGoLevelsBtn").addEventListener("click", () => switchTab("seviyeler"));
    if ($("heroGoCalendarBtn")) $("heroGoCalendarBtn").addEventListener("click", () => switchTab("takvim"));
    if ($("heroGoMathBtn")) $("heroGoMathBtn").addEventListener("click", () => switchTab("matematik"));
    if ($("topbarStreakBadge")) {
      $("topbarStreakBadge").addEventListener("click", () => {
        calViewMode = "personal";
        switchTab("takvim");
        renderCalendarTab();
      });
    }
    if ($("heroStartTourBtn")) $("heroStartTourBtn").addEventListener("click", () => openTour(0));
    if ($("openTourBtn")) $("openTourBtn").addEventListener("click", () => openTour(0));
    if ($("mascotOpenTourBtn")) $("mascotOpenTourBtn").addEventListener("click", () => openTour(0));
    if ($("mascotDockBtn")) $("mascotDockBtn").addEventListener("click", () => openTour(0));

    // Başlangıç kopyalama & sözlük
    if ($("copyAdvisorEmailBtn")) {
      $("copyAdvisorEmailBtn").addEventListener("click", () => {
        const el = $("advisorEmailText");
        if (el) copyText(el.textContent, "Danışman e-posta taslağı kopyalandı.");
      });
    }
    if ($("glossarySearch")) $("glossarySearch").addEventListener("input", renderGlossary);

    // Seviye rol filtresi
    if ($("levelRoleFilter")) $("levelRoleFilter").addEventListener("change", renderLevelsTab);

    // Takvim kontrolleri
    if ($("calViewAnnualBtn")) {
      $("calViewAnnualBtn").addEventListener("click", () => { calViewMode = "annual"; renderCalendarTab(); });
    }
    if ($("calViewMonthlyBtn")) {
      $("calViewMonthlyBtn").addEventListener("click", () => { calViewMode = "monthly"; renderCalendarTab(); });
    }
    if ($("calViewPersonalBtn")) {
      $("calViewPersonalBtn").addEventListener("click", () => { calViewMode = "personal"; renderCalendarTab(); });
    }
    if ($("logTodayBtn")) {
      $("logTodayBtn").addEventListener("click", () => {
        const todayKey = toLocalDateKey(new Date());
        const now = new Date();
        selectedPersonalDate = todayKey;
        personalViewYear = now.getFullYear();
        personalViewMonth = now.getMonth();
        addManualStudyCheckIn(getActiveMember(), todayKey);
        saveState();
        refreshAllProgressUI();
        showToast("Bugünkü çalışman takvime işlendi!");
      });
    }
    if ($("personalPrevMonthBtn")) {
      $("personalPrevMonthBtn").addEventListener("click", () => {
        personalViewMonth -= 1;
        if (personalViewMonth < 0) {
          personalViewMonth = 11;
          personalViewYear -= 1;
        }
        renderPersonalCalendar(getActiveMember());
      });
    }
    if ($("personalNextMonthBtn")) {
      $("personalNextMonthBtn").addEventListener("click", () => {
        personalViewMonth += 1;
        if (personalViewMonth > 11) {
          personalViewMonth = 0;
          personalViewYear += 1;
        }
        renderPersonalCalendar(getActiveMember());
      });
    }
    if ($("personalTodayBtn")) {
      $("personalTodayBtn").addEventListener("click", () => {
        const now = new Date();
        personalViewYear = now.getFullYear();
        personalViewMonth = now.getMonth();
        selectedPersonalDate = toLocalDateKey(now);
        renderPersonalCalendar(getActiveMember());
      });
    }
    if ($("calStartMonthSelect")) {
      $("calStartMonthSelect").addEventListener("change", (e) => {
        appState.startMonth = e.target.value;
        saveState();
        renderCalendarTab();
      });
    }
    if ($("calPrevMonthBtn")) {
      $("calPrevMonthBtn").addEventListener("click", () => {
        selectedCalMonth = selectedCalMonth <= 1 ? 12 : selectedCalMonth - 1;
        renderCalendarTab();
      });
    }
    if ($("calNextMonthBtn")) {
      $("calNextMonthBtn").addEventListener("click", () => {
        selectedCalMonth = selectedCalMonth >= 12 ? 1 : selectedCalMonth + 1;
        renderCalendarTab();
      });
    }

    // Tarih filtreleri
    if ($("histModeStoryBtn")) {
      $("histModeStoryBtn").addEventListener("click", () => { histViewMode = "story"; renderHistoryTab(); });
    }
    if ($("histModeListBtn")) {
      $("histModeListBtn").addEventListener("click", () => { histViewMode = "list"; renderHistoryTab(); });
    }
    ["timelineSearch", "timelineEraFilter", "timelineRoleFilter"].forEach((id) => {
      const el = $(id);
      if (el) {
        el.addEventListener("input", renderTimelineList);
        el.addEventListener("change", renderTimelineList);
      }
    });

    // Hesaplayıcılar & Sokratik İstem
    if ($("vramPreset")) {
      $("vramPreset").addEventListener("change", (e) => {
        if (e.target.value !== "custom") applyVramPreset(e.target.value);
      });
    }
    ["vramParamsM", "vramMode", "vramBatch", "vramSeq", "vramHidden", "vramLayers", "vramGradCkpt", "vramUnsloth"].forEach((id) => {
      const el = $(id);
      if (el) {
        const onEdit = () => {
          if ($("vramPreset")) $("vramPreset").value = "custom";
          updateVramCalc();
        };
        el.addEventListener("input", onEdit);
        el.addEventListener("change", onEdit);
      }
    });
    ["chParamsM", "chTokensB", "chHardware", "chMfu"].forEach((id) => {
      const el = $(id);
      if (el) {
        el.addEventListener("input", updateChinchillaCalc);
        el.addEventListener("change", updateChinchillaCalc);
      }
    });
    if ($("copyPromptBtn")) {
      $("copyPromptBtn").addEventListener("click", () => {
        const el = $("socraticPromptText");
        if (el) copyText(el.textContent, "Sokratik istem kopyalandı.");
      });
    }

    // Kütüphane & Denetim
    ["libSearch", "libCategoryFilter", "libLevelFilter", "libRoleFilter"].forEach((id) => {
      const el = $(id);
      if (el) {
        el.addEventListener("input", renderLibraryGrid);
        el.addEventListener("change", renderLibraryGrid);
      }
    });
    if ($("libBookmarkOnlyBtn")) {
      $("libBookmarkOnlyBtn").addEventListener("click", () => {
        libBookmarkOnly = !libBookmarkOnly;
        $("libBookmarkOnlyBtn").classList.toggle("active", libBookmarkOnly);
        renderLibraryGrid();
      });
    }
    ["auditSearch", "auditTierFilter"].forEach((id) => {
      const el = $(id);
      if (el) {
        el.addEventListener("input", renderAuditTable);
        el.addEventListener("change", renderAuditTable);
      }
    });

    // 6. İleri Matematik Üssü (v4)
    if ($("mathFocusFilter")) {
      $("mathFocusFilter").addEventListener("change", renderMathStages);
    }
    if ($("mathPacePreset")) {
      $("mathPacePreset").addEventListener("change", (e) => {
        const hrs = MATH_PACE_PRESETS[e.target.value];
        if (hrs && $("mathHoursPerWeek")) {
          $("mathHoursPerWeek").value = String(hrs);
        }
        updateMathPlanner();
      });
    }
    if ($("mathHoursPerWeek")) {
      const onMathHoursEdit = () => {
        const presetEl = $("mathPacePreset");
        if (presetEl) {
          const val = Number($("mathHoursPerWeek").value);
          const matchedKey = Object.keys(MATH_PACE_PRESETS).find((k) => MATH_PACE_PRESETS[k] === val);
          if (matchedKey) {
            presetEl.value = matchedKey;
          } else if (Array.from(presetEl.options || []).some((o) => o.value === "custom")) {
            presetEl.value = "custom";
          }
        }
        updateMathPlanner();
      };
      $("mathHoursPerWeek").addEventListener("input", onMathHoursEdit);
      $("mathHoursPerWeek").addEventListener("change", onMathHoursEdit);
    }
    ["mathStartStage", "mathTargetStage", "mathStartDate"].forEach((id) => {
      const el = $(id);
      if (el) {
        el.addEventListener("input", updateMathPlanner);
        el.addEventListener("change", updateMathPlanner);
      }
    });
    if ($("copyMathCoachBtn")) {
      $("copyMathCoachBtn").addEventListener("click", () => {
        const el = $("mathCoachPromptText");
        if (el) copyText(el.textContent, "Sokratik Matematik Koçu istemi kopyalandı.");
      });
    }
    if ($("mathDeSearch")) {
      $("mathDeSearch").addEventListener("input", renderMathDeGlossary);
    }
    ["mathPaperSearch", "mathPaperStageFilter", "mathPaperDiffFilter"].forEach((id) => {
      const el = $(id);
      if (el) {
        const onPaperFilter = () => renderMathPapersSection(getActiveMember());
        el.addEventListener("input", onPaperFilter);
        el.addEventListener("change", onPaperFilter);
      }
    });
    if ($("applyDiagToPlannerBtn")) {
      $("applyDiagToPlannerBtn").addEventListener("click", () => {
        const recIdx = computeDiagnosticStartStage(mathDiagAnswers);
        const startSel = $("mathStartStage");
        const targetSel = $("mathTargetStage");
        if (startSel) syncSelectToStageIndex(startSel, recIdx);
        if (targetSel) {
          const curTarget = parseMathStageIndex(targetSel.value, 8, 8);
          if (curTarget < recIdx) {
            syncSelectToStageIndex(targetSel, 8);
          }
        }
        updateMathPlanner();
        switchSubtab("matematik", "sub-math-planner");
        showToast(`M${recIdx} başlangıç aşaması planlayıcıya uygulandı!`);
      });
    }

    // İlerleme & Yedek Modalı
    if ($("openProgressBtn")) $("openProgressBtn").addEventListener("click", openProgressModal);
    if ($("sidebarOpenProgressBtn")) $("sidebarOpenProgressBtn").addEventListener("click", openProgressModal);
    if ($("modalOpenPersonalCalBtn")) {
      $("modalOpenPersonalCalBtn").addEventListener("click", () => {
        closeProgressModal();
        calViewMode = "personal";
        switchTab("takvim");
        renderCalendarTab();
      });
    }
    if ($("closeProgressModalBtn")) $("closeProgressModalBtn").addEventListener("click", closeProgressModal);
    if ($("progressModal")) {
      $("progressModal").addEventListener("click", (e) => {
        if (e.target === $("progressModal")) closeProgressModal();
      });
    }
    if ($("modalMemberSelect")) {
      $("modalMemberSelect").addEventListener("change", (e) => {
        if (appState.members[e.target.value]) {
          appState.activeMember = e.target.value;
          saveState();
          refreshAllProgressUI();
        }
      });
    }
    if ($("modalAddMemberBtn")) {
      $("modalAddMemberBtn").addEventListener("click", () => {
        const name = window.prompt("Yeni ekip üyesinin adı:");
        const clean = name ? name.trim() : "";
        if (!clean) return;
        if (!appState.members[clean]) {
          appState.members[clean] = createEmptyMember("ortak");
        }
        appState.activeMember = clean;
        saveState();
        refreshAllProgressUI();
        showToast(`${clean} profili eklendi.`);
      });
    }
    if ($("modalRoleSelect")) {
      $("modalRoleSelect").addEventListener("change", (e) => {
        const member = getActiveMember();
        member.role = ROLE_LABELS[e.target.value] ? e.target.value : "ortak";
        saveState();
        refreshAllProgressUI();
      });
    }
    if ($("copySyncCodeBtn")) {
      $("copySyncCodeBtn").addEventListener("click", () => {
        const code = encodeSyncCode();
        copyText(code, "Sync kodu kopyalandı.");
        if ($("syncFeedback")) $("syncFeedback").textContent = "Sync kodu panoya kopyalandı.";
      });
    }
    if ($("copySyncLinkBtn")) {
      $("copySyncLinkBtn").addEventListener("click", () => {
        const code = encodeSyncCode();
        const base = HAS_WINDOW && window.location ? `${window.location.origin}${window.location.pathname}` : "";
        copyText(`${base}?sync=${encodeURIComponent(code)}`, "Sync bağlantısı kopyalandı.");
        if ($("syncFeedback")) $("syncFeedback").textContent = "Sync bağlantısı panoya kopyalandı.";
      });
    }
    if ($("applySyncCodeBtn")) {
      $("applySyncCodeBtn").addEventListener("click", () => {
        const input = $("syncCodeInput");
        const feedback = $("syncFeedback");
        const decoded = decodeSyncCode(input ? input.value : "");
        if (!decoded) {
          if (feedback) feedback.textContent = "Geçersiz Sync kodu. Kod LINTU3- ile başlamalıdır.";
          return;
        }
        applyDecodedSync(decoded);
        if (input) input.value = "";
        if (feedback) feedback.textContent = `${decoded.memberName} ilerlemesi uygulandı.`;
        refreshAllProgressUI();
        showToast(`${decoded.memberName} ilerlemesi yüklendi.`);
      });
    }
    if ($("exportObsidianBtn")) $("exportObsidianBtn").addEventListener("click", exportObsidianMarkdown);
    if ($("exportJsonBtn")) {
      $("exportJsonBtn").addEventListener("click", () => {
        downloadFile("lintu-yol-haritasi-yedek.json", JSON.stringify(appState, null, 2), "application/json");
        showToast("JSON yedeği indirildi.");
      });
    }
    if ($("importJsonInput")) {
      $("importJsonInput").addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result || "{}"));
            appState = normalizeState(parsed.state || parsed);
            saveState();
            refreshAllProgressUI();
            showToast("JSON yedeği içe aktarıldı.");
          } catch (_) {
            showToast("JSON dosyası okunamadı.");
          }
        };
        reader.readAsText(file);
        e.target.value = "";
      });
    }
    if ($("resetProgressBtn")) {
      $("resetProgressBtn").addEventListener("click", () => {
        if (!window.confirm(`${appState.activeMember} için tüm ilerleme sıfırlansın mı?`)) return;
        const member = getActiveMember();
        member.topics = {};
        member.weeks = {};
        member.mathTopics = {};
        member.mathPapers = {};
        member.bookmarks = {};
        member.activityLog = {};
        member.loginDays = [];
        saveState();
        refreshAllProgressUI();
        showToast("İlerleme sıfırlandı.");
      });
    }

    // Tur kontrolleri
    if ($("tourSkipBtn")) $("tourSkipBtn").addEventListener("click", closeTour);
    if ($("tourPrevBtn")) {
      $("tourPrevBtn").addEventListener("click", () => {
        if (tourStepIndex > 0) { tourStepIndex -= 1; renderTourStep(); }
      });
    }
    if ($("tourNextBtn")) {
      $("tourNextBtn").addEventListener("click", () => {
        const total = DATA && DATA.MASCOT_TOUR_STEPS ? DATA.MASCOT_TOUR_STEPS.length : 0;
        if (tourStepIndex < total - 1) {
          tourStepIndex += 1;
          renderTourStep();
        } else {
          closeTour();
        }
      });
    }
  }

  /* ---------- Başlatma & Test Kancası ---------- */
  function boot() {
    initTheme();
    checkUrlSyncParam();
    hydrateFromIndexedDbIfNeeded();

    if (!DATA) {
      console.error("ROADMAP_DATA yüklenemedi.");
      return;
    }

    renderBeginnerSection();
    renderLevelsTab();
    renderCalendarTab();
    renderHistoryTab();
    renderToolsTab();
    renderLibraryTab();
    renderMathTab();
    const isNewLoginDay = recordDailyLogin(getActiveMember());
    if (isNewLoginDay) saveState();
    updateHeaderAndSidebarProgress();
    switchTab("baslangic");
    bindEvents();

    if (isNewLoginDay) {
      const ls = computeLoginStreak(getActiveMember().loginDays);
      showToast(ls.currentStreak > 1
        ? `🔥 Giriş serin ${ls.currentStreak}. gününde! Harika gidiyorsun.`
        : "✨ Hoş geldin! Giriş serin bugün başladı.");
    }

    if (typeof localStorage !== "undefined") {
      try {
        if (!localStorage.getItem(STORAGE_KEY_TOUR)) {
          openTour(0);
        }
      } catch (_) {}
    }
  }

  if (HAS_WINDOW) {
    window.__LINTU_V3__ = {
      encodeSyncCode,
      decodeSyncCode,
      getState,
      updateVramCalc,
      updateChinchillaCalc,
      updateMathPlanner,
      computeDiagnosticStartStage,
      getMathTopicIds,
      computeStreakStats,
      computeLoginStreak,
      recordDailyLogin,
      toLocalDateKey,
      logItemCompletion,
      addManualStudyCheckIn
    };
  }

  if (HAS_DOC) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", boot);
    } else {
      boot();
    }
  }
})();
