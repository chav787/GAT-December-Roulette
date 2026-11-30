(function (global) {
  const DEMO_KEYS = {
    GIFTS: "gat_dec_demo_gifts_v1",
    LINKS: "gat_dec_demo_links_v1",
    RESULTS: "gat_dec_demo_results_v1",
    CONFIG: "gat_dec_demo_config_v1"
  };

  function getStoredApiUrlOverride() {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromParam = (params.get("api") || "").trim();
      if (fromParam) return fromParam;
      return (localStorage.getItem("gat_apps_script_url") || "").trim();
    } catch (e) {
      return "";
    }
  }

  function getApiUrl() {
    const fromConfig = (global.APP_CONFIG && global.APP_CONFIG.APPS_SCRIPT_URL || "").trim();
    if (fromConfig) return fromConfig;
    return getStoredApiUrlOverride();
  }

  function isLiveMode() {
    return Boolean(getApiUrl());
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatKoreanPhone(value) {
    const digits = String(value || "").replace(/\D/g, "").slice(0, 11);
    if (digits.length <= 3) return digits;
    if (digits.length <= 7) return digits.slice(0, 3) + "-" + digits.slice(3);
    if (digits.length === 10 && digits.startsWith("02")) {
      return digits.slice(0, 2) + "-" + digits.slice(2, 6) + "-" + digits.slice(6);
    }
    if (digits.length === 10) {
      return digits.slice(0, 3) + "-" + digits.slice(3, 6) + "-" + digits.slice(6);
    }
    return digits.slice(0, 3) + "-" + digits.slice(3, 7) + "-" + digits.slice(7);
  }

  function isValidKoreanPhone(value) {
    const digits = String(value || "").replace(/\D/g, "");
    return digits.length >= 9 && digits.length <= 11 && digits.startsWith("0");
  }

  function generateToken(prefix) {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "";
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return (prefix || "GAT-DEC-") + code;
  }

  function showToast(msg, duration) {
    const box = document.getElementById("toastBox");
    if (!box) return;
    box.textContent = msg;
    box.classList.remove("hidden");
    clearTimeout(global._gatToastTimer);
    global._gatToastTimer = setTimeout(function () {
      box.classList.add("hidden");
    }, duration || 2800);
  }

  function copyToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(function () {
          if (successMsg) showToast(successMsg);
        })
        .catch(function () {
          fallbackCopy(text, successMsg);
        });
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    if (successMsg) showToast(successMsg);
  }

  function initSnowfall(flakes, count) {
    const container = document.getElementById("snowContainer");
    if (!container) return;
    container.innerHTML = "";
    const chars = flakes || ["❄", "❅", "❆", "•"];
    const total = count || 22;
    for (let i = 0; i < total; i++) {
      const el = document.createElement("div");
      el.className = "snowflake";
      el.textContent = chars[i % chars.length];
      el.style.left = Math.random() * 100 + "%";
      el.style.fontSize = 10 + Math.random() * 12 + "px";
      el.style.animationDuration = 7 + Math.random() * 8 + "s";
      el.style.animationDelay = Math.random() * 6 + "s";
      container.appendChild(el);
    }
  }

  /**
   * Draw roulette wheel on <canvas> supporting dynamic number of slots.
   */
  function drawRouletteWheel(canvas, rawSlots) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const radius = cx - 6;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const slots = (rawSlots || []).filter(function (s) {
      return s && s.active !== false;
    });

    if (slots.length === 0) {
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, 2 * Math.PI);
      ctx.fillStyle = "#1e293b";
      ctx.fill();
      ctx.fillStyle = "#fde047";
      ctx.font = '700 22px "Noto Sans Thai", "Noto Sans KR", sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("No Gifts Set", cx, cy);
      return;
    }

    const sliceAngle = (2 * Math.PI) / slots.length;
    const labelFontSize = slots.length > 12 ? 13 : slots.length > 9 ? 15 : 18;
    const emojiFontSize = slots.length > 12 ? 22 : 28;

    slots.forEach(function (slot, i) {
      const startAngle = -Math.PI / 2 + i * sliceAngle;
      const endAngle = startAngle + sliceAngle;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, startAngle, endAngle);
      ctx.closePath();
      ctx.fillStyle = slot.color || (i % 2 === 0 ? "#dc2626" : "#15803d");
      ctx.fill();

      ctx.lineWidth = 3;
      ctx.strokeStyle = "#fbbf24";
      ctx.stroke();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(startAngle + sliceAngle / 2);

      // Emoji near outer rim
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "bold " + emojiFontSize + 'px "Noto Sans Thai", sans-serif';
      ctx.fillText(slot.emoji || "🎁", radius - 34, 0);

      // Label text between rim and center badge
      ctx.fillStyle = slot.textColor || "#ffffff";
      const label = String(slot.wheelLabel || slot.captureText || "Gift").trim();
      const parts = label.split(/\s+/);
      if (parts.length === 2 && label.length > 8) {
        ctx.font = "900 " + Math.max(12, labelFontSize - 1) + 'px "Noto Sans KR", "Noto Sans Thai", sans-serif';
        ctx.fillText(parts[0], radius - 108, -10);
        ctx.fillText(parts[1], radius - 108, 11);
      } else {
        ctx.font = "900 " + labelFontSize + 'px "Noto Sans KR", "Noto Sans Thai", sans-serif';
        ctx.fillText(label.slice(0, 14), radius - 110, 0);
      }

      ctx.restore();
    });
  }

  // ==========================================
  // LOCAL DEMO BACKEND (When APPS_SCRIPT_URL is empty)
  // ==========================================
  function readJsonStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return fallback;
  }

  function writeJsonStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  }

  function ensureDemoSeeded() {
    let gifts = readJsonStorage(DEMO_KEYS.GIFTS, null);
    if (!Array.isArray(gifts) || gifts.length === 0) {
      gifts = JSON.parse(JSON.stringify(global.APP_CONFIG.DEFAULT_GIFTS));
      writeJsonStorage(DEMO_KEYS.GIFTS, gifts);
    }

    let links = readJsonStorage(DEMO_KEYS.LINKS, null);
    if (!Array.isArray(links)) {
      links = [
        {
          token: "GAT-DEC-DEMO01",
          memo: "Demo Customer #1",
          status: "UNUSED",
          createdAt: new Date().toISOString(),
          usedAt: "",
          customerName: "",
          wonPrize: ""
        },
        {
          token: "GAT-DEC-DEMO02",
          memo: "Demo Customer #2",
          status: "UNUSED",
          createdAt: new Date().toISOString(),
          usedAt: "",
          customerName: "",
          wonPrize: ""
        }
      ];
      writeJsonStorage(DEMO_KEYS.LINKS, links);
    }

    let results = readJsonStorage(DEMO_KEYS.RESULTS, null);
    if (!Array.isArray(results)) {
      results = [];
      writeJsonStorage(DEMO_KEYS.RESULTS, results);
    }

    let cfg = readJsonStorage(DEMO_KEYS.CONFIG, null);
    if (!cfg) {
      cfg = {
        adminPin: "1234",
        messengerUrl: global.APP_CONFIG.MESSENGER_URL,
        eventActive: true,
        thTitle: global.APP_CONFIG.EVENT_INFO.thSubTitle,
        koTitle: global.APP_CONFIG.EVENT_INFO.koSubTitle
      };
      writeJsonStorage(DEMO_KEYS.CONFIG, cfg);
    }

    return { gifts: gifts, links: links, results: results, config: cfg };
  }

  function demoHandleRequest(action, params) {
    const db = ensureDemoSeeded();

    if (action === "initCustomer") {
      const token = String(params.token || "").trim().toUpperCase();
      const activeGifts = db.gifts.filter(function (g) {
        return g.active !== false;
      });

      if (!token) {
        return {
          ok: true,
          demoMode: true,
          tokenStatus: "NO_TOKEN",
          gifts: activeGifts,
          config: {
            messengerUrl: db.config.messengerUrl,
            eventActive: db.config.eventActive,
            thTitle: db.config.thTitle,
            koTitle: db.config.koTitle
          }
        };
      }

      const linkRow = db.links.find(function (l) {
        return l.token === token;
      });

      if (!linkRow) {
        return {
          ok: true,
          demoMode: true,
          tokenStatus: "INVALID",
          gifts: activeGifts,
          config: {
            messengerUrl: db.config.messengerUrl,
            eventActive: db.config.eventActive,
            thTitle: db.config.thTitle,
            koTitle: db.config.koTitle
          }
        };
      }

      return {
        ok: true,
        demoMode: true,
        tokenStatus: linkRow.status,
        linkInfo: {
          token: linkRow.token,
          status: linkRow.status,
          usedAt: linkRow.usedAt,
          wonPrize: linkRow.wonPrize,
          customerName: linkRow.customerName
        },
        gifts: activeGifts,
        config: {
          messengerUrl: db.config.messengerUrl,
          eventActive: db.config.eventActive,
          thTitle: db.config.thTitle,
          koTitle: db.config.koTitle
        }
      };
    }

    if (action === "spin") {
      const token = String(params.token || "").trim().toUpperCase();
      const linkRow = db.links.find(function (l) {
        return l.token === token;
      });

      if (!linkRow) {
        return { ok: false, errorCode: "INVALID_TOKEN", message: "Invalid link token." };
      }
      if (linkRow.status === "USED") {
        return {
          ok: false,
          errorCode: "ALREADY_USED",
          message: "This link has already been used.",
          wonPrize: linkRow.wonPrize
        };
      }
      if (linkRow.status === "BLOCKED") {
        return { ok: false, errorCode: "BLOCKED", message: "This link is blocked." };
      }

      const customerName = String(params.customerName || "").trim();
      const phone = String(params.phone || "").trim();
      const postcode = String(params.postcode || "").trim();
      const address = String(params.address || "").trim();
      const detailAddress = String(params.detailAddress || "").trim();
      const lang = String(params.lang || "th");

      if (!customerName || !phone || !address) {
        return { ok: false, errorCode: "MISSING_FIELDS", message: "Missing customer info." };
      }

      const activePool = db.gifts.filter(function (g) {
        return g.active !== false && Number(g.remainingQty) > 0;
      });
      const fallbackPool = db.gifts.filter(function (g) {
        return g.active !== false;
      });
      const pool = activePool.length > 0 ? activePool : fallbackPool;

      if (pool.length === 0) {
        return { ok: false, errorCode: "NO_GIFTS", message: "No active gifts configured." };
      }

      const totalWeight = pool.reduce(function (acc, item) {
        return acc + Math.max(0.1, Number(item.weight) || 1);
      }, 0);
      let rand = Math.random() * totalWeight;
      let selected = pool[0];
      for (let i = 0; i < pool.length; i++) {
        const w = Math.max(0.1, Number(pool[i].weight) || 1);
        if (rand < w) {
          selected = pool[i];
          break;
        }
        rand -= w;
      }

      // Decrement remaining qty
      const giftIdx = db.gifts.findIndex(function (g) {
        return g.id === selected.id;
      });
      if (giftIdx >= 0 && Number(db.gifts[giftIdx].remainingQty) > 0) {
        db.gifts[giftIdx].remainingQty = Number(db.gifts[giftIdx].remainingQty) - 1;
      }

      const nowIso = new Date().toISOString();
      linkRow.status = "USED";
      linkRow.usedAt = nowIso;
      linkRow.customerName = customerName;
      linkRow.wonPrize = selected.captureText;

      const fullAddress =
        "[" + (postcode || "-") + "] " + address + (detailAddress ? " " + detailAddress : "");

      const resultRow = {
        id: "res-" + Date.now(),
        timestamp: nowIso,
        token: token,
        customerName: customerName,
        phone: phone,
        postcode: postcode,
        address: address,
        detailAddress: detailAddress,
        fullAddress: fullAddress,
        prizeTag: selected.captureText,
        thName: selected.thName,
        koName: selected.koName,
        prizeType: selected.type,
        lang: lang,
        shippingStatus: "Pending"
      };
      db.results.unshift(resultRow);

      writeJsonStorage(DEMO_KEYS.GIFTS, db.gifts);
      writeJsonStorage(DEMO_KEYS.LINKS, db.links);
      writeJsonStorage(DEMO_KEYS.RESULTS, db.results);

      return {
        ok: true,
        demoMode: true,
        prize: selected,
        result: resultRow
      };
    }

    // Admin actions check PIN
    const pin = String(params.pin || "");
    if (pin !== String(db.config.adminPin || "1234")) {
      return { ok: false, errorCode: "INVALID_PIN", message: "Incorrect Admin PIN." };
    }

    if (action === "adminDashboard") {
      return {
        ok: true,
        demoMode: true,
        gifts: db.gifts,
        links: db.links,
        results: db.results,
        config: {
          messengerUrl: db.config.messengerUrl,
          eventActive: db.config.eventActive,
          thTitle: db.config.thTitle,
          koTitle: db.config.koTitle
        }
      };
    }

    if (action === "saveGifts") {
      const nextGifts = Array.isArray(params.gifts) ? params.gifts : [];
      writeJsonStorage(DEMO_KEYS.GIFTS, nextGifts);
      return { ok: true, demoMode: true, gifts: nextGifts };
    }

    if (action === "createLinks") {
      const count = Math.min(200, Math.max(1, Number(params.count) || 1));
      const memo = String(params.memo || "").trim();
      const created = [];
      const existingSet = new Set(
        db.links.map(function (l) {
          return l.token;
        })
      );

      for (let i = 0; i < count; i++) {
        let token = generateToken("GAT-DEC-");
        while (existingSet.has(token)) {
          token = generateToken("GAT-DEC-");
        }
        existingSet.add(token);
        const row = {
          token: token,
          memo: count === 1 ? memo : memo ? memo + " #" + (i + 1) : "Dec Customer",
          status: "UNUSED",
          createdAt: new Date().toISOString(),
          usedAt: "",
          customerName: "",
          wonPrize: ""
        };
        db.links.unshift(row);
        created.push(row);
      }
      writeJsonStorage(DEMO_KEYS.LINKS, db.links);
      return { ok: true, demoMode: true, created: created, links: db.links };
    }

    if (action === "updateLinkStatus") {
      const token = String(params.token || "").trim().toUpperCase();
      const nextStatus = String(params.status || "");
      const row = db.links.find(function (l) {
        return l.token === token;
      });
      if (!row) return { ok: false, message: "Token not found" };
      if (row.status === "USED" && nextStatus !== "BLOCKED") {
        return { ok: false, message: "Used links cannot be reopened." };
      }
      row.status = nextStatus;
      writeJsonStorage(DEMO_KEYS.LINKS, db.links);
      return { ok: true, demoMode: true, link: row };
    }

    if (action === "updateShippingStatus") {
      const id = String(params.id || "");
      const shippingStatus = String(params.shippingStatus || "Pending");
      const row = db.results.find(function (r) {
        return r.id === id;
      });
      if (row) {
        row.shippingStatus = shippingStatus;
        writeJsonStorage(DEMO_KEYS.RESULTS, db.results);
      }
      return { ok: true, demoMode: true };
    }

    if (action === "saveConfig") {
      if (params.newPin) db.config.adminPin = String(params.newPin);
      if (params.messengerUrl !== undefined) db.config.messengerUrl = String(params.messengerUrl);
      if (params.thTitle !== undefined) db.config.thTitle = String(params.thTitle);
      if (params.koTitle !== undefined) db.config.koTitle = String(params.koTitle);
      if (params.eventActive !== undefined) db.config.eventActive = Boolean(params.eventActive);
      writeJsonStorage(DEMO_KEYS.CONFIG, db.config);
      return { ok: true, demoMode: true };
    }

    return { ok: false, message: "Unknown action: " + action };
  }

  async function apiGet(action, params) {
    const apiUrl = getApiUrl();
    if (!apiUrl) {
      return demoHandleRequest(action, params || {});
    }
    const url = new URL(apiUrl);
    url.searchParams.set("action", action);
    Object.keys(params || {}).forEach(function (key) {
      if (params[key] !== undefined && params[key] !== null) {
        url.searchParams.set(key, String(params[key]));
      }
    });
    const res = await fetch(url.toString(), {
      method: "GET",
      redirect: "follow"
    });
    if (!res.ok) throw new Error("Network error: " + res.status);
    return res.json();
  }

  async function apiPost(action, payload) {
    const apiUrl = getApiUrl();
    if (!apiUrl) {
      return demoHandleRequest(action, payload || {});
    }
    const body = Object.assign({ action: action }, payload || {});
    const res = await fetch(apiUrl, {
      method: "POST",
      redirect: "follow",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify(body)
    });
    if (!res.ok) throw new Error("Network error: " + res.status);
    return res.json();
  }

  global.GAT = {
    getApiUrl: getApiUrl,
    isLiveMode: isLiveMode,
    escapeHtml: escapeHtml,
    formatKoreanPhone: formatKoreanPhone,
    isValidKoreanPhone: isValidKoreanPhone,
    generateToken: generateToken,
    showToast: showToast,
    copyToClipboard: copyToClipboard,
    initSnowfall: initSnowfall,
    drawRouletteWheel: drawRouletteWheel,
    apiGet: apiGet,
    apiPost: apiPost
  };
})(window);
