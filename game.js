(() => {
  'use strict';

  const { PACKS, PRODUCT_MAP, UPGRADE_DEFS, getGridDimensions } = window.PastelCatalog;
  const audio = new window.CozyAudioEngine();

  /* ==========================================================================
     0. METEOROLOGICAL SEASONAL PASTEL HIGHLIGHT PALETTE
     ========================================================================== */
  const SEASON_PALETTES = {
    spring: {
      name: 'spring',
      main: '#E8A6B8',
      dark: '#C97A91',
      light: '#F7E3E9',
      rgba: '232, 166, 184'
    },
    summer: {
      name: 'summer',
      main: '#E5CA7A',
      dark: '#B59642',
      light: '#F7F0D6',
      rgba: '229, 202, 122'
    },
    autumn: {
      name: 'autumn',
      main: '#E5A478',
      dark: '#C27646',
      light: '#F7E5D7',
      rgba: '229, 164, 120'
    },
    winter: {
      name: 'winter',
      main: '#9BBAD4',
      dark: '#6487A6',
      light: '#E2EDF5',
      rgba: '155, 186, 212'
    }
  };

  function getSeasonalHighlight(date = new Date()) {
    const month = date.getMonth() + 1; // 1..12
    if (month >= 3 && month <= 5) return SEASON_PALETTES.spring;
    if (month >= 6 && month <= 8) return SEASON_PALETTES.summer;
    if (month >= 9 && month <= 11) return SEASON_PALETTES.autumn;
    return SEASON_PALETTES.winter;
  }

  function applySeasonalTheme(date = new Date()) {
    const pal = getSeasonalHighlight(date);
    const root = document.documentElement;
    if (root && root.style) {
      root.style.setProperty('--sage', pal.main);
      root.style.setProperty('--sage-dark', pal.dark);
      root.style.setProperty('--sage-light', pal.light);
    }
    return pal;
  }

  let activeSeasonPalette = applySeasonalTheme();

  /* ==========================================================================
     1. GAME STATE & CHUNKED COOKIE PERSISTENCE
     ========================================================================== */
  const COOKIE_PREFIX = 'pastel_mart_v2_';
  

  function createDefaultState() {
    return { 
      money: 120.00, 
      totalEarned: 0,
      unlockedPacks: ['bakery'],
      warehouse: {
        bread: 18,
        croissant: 12
      },
      customPrices: {},
      soldCounts: {},
      upgrades: {
        floorSize: 0,
        checkoutSpeed: 0,
        appeal: 0,
        autoRestock: 0,
        shelfCapacity: 0,
        basketSize: 0,
        wholesaleDiscount: 0,
        autoOrder: 0,
        tipJar: 0
      },
      shelves: [
        { id: 1, gx: 2, gy: 1, productId: 'bread', stock: 10 },
        { id: 2, gx: 4, gy: 1, productId: 'croissant', stock: 8 },
        { id: 3, gx: 2, gy: 3, productId: 'bread', stock: 6 }
      ],
      nextShelfId: 4
    };
  }

  let state = createDefaultState();
  let hasSavedSession = false;

  function getProductPrice(productOrId) {
    const prod = typeof productOrId === 'string' ? PRODUCT_MAP[productOrId] : productOrId;
    if (!prod) return 0;
    const custom = state.customPrices && state.customPrices[prod.id];
    if (Number.isFinite(custom) && custom > 0) return +custom.toFixed(2);
    return Number(prod.price) || 0;
  }

  function setProductPrice(productId, rawPrice) {
    const prod = PRODUCT_MAP[productId];
    if (!prod) return;
    if (!state.customPrices) state.customPrices = {};
    const val = parseFloat(rawPrice);
    if (!Number.isFinite(val) || val <= 0) {
      delete state.customPrices[productId];
      return;
    }
    const clamped = +Math.max(0.5, Math.min(9999, val)).toFixed(2);
    if (Math.abs(clamped - prod.price) < 0.005) {
      delete state.customPrices[productId];
    } else {
      state.customPrices[productId] = clamped;
    }
  }

  function getOverpriceChance(prod) {
    if (!prod) return 0;
    const shelfPrice = getProductPrice(prod);
    const wholesale = Math.max(0.1, Number(prod.cost) || 1);
    const defaultPrice = Math.max(wholesale, Number(prod.price) || wholesale * 2.5);
    if (shelfPrice <= defaultPrice) return 0;

    // Difference between wholesale & shelf price relative to default retail markup
    const defaultSpread = Math.max(0.5, defaultPrice - wholesale);
    const currentSpread = shelfPrice - wholesale;
    const excessRatio = (currentSpread - defaultSpread) / defaultSpread;
    return Math.min(1.00, Math.max(0, 1 - Math.exp(-excessRatio * 0.95)));
  }

  function getCookieMap() {
    if (!document.cookie) return {};
    return document.cookie.split(';').reduce((acc, part) => {
      const idx = part.indexOf('=');
      if (idx > -1) {
        acc[part.slice(0, idx).trim()] = part.slice(idx + 1).trim();
      }
      return acc;
    }, {});
  }

  function clearGameCookies() {
    const existingCount = parseInt(getCookieMap()[`${COOKIE_PREFIX}count`] || '0', 10);
    const maxClear = Math.max(14, Number.isFinite(existingCount) ? existingCount : 0);
    for (let i = 0; i < maxClear; i++) {
      document.cookie = `${COOKIE_PREFIX}${i}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax`;
    }
    document.cookie = `${COOKIE_PREFIX}count=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax`;
    hasSavedSession = false;
  }

  function saveGameToCookies(silent = false) {
    try {
      const payload = JSON.stringify(state);
      const encoded = encodeURIComponent(payload);
      const chunkSize = 3500;
      const chunks = Math.ceil(encoded.length / chunkSize);
      const expires = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toUTCString();

      clearGameCookies();

      document.cookie = `${COOKIE_PREFIX}count=${chunks}; expires=${expires}; path=/; SameSite=Lax`;
      for (let i = 0; i < chunks; i++) {
        const slice = encoded.slice(i * chunkSize, (i + 1) * chunkSize);
        document.cookie = `${COOKIE_PREFIX}${i}=${slice}; expires=${expires}; path=/; SameSite=Lax`;
      }

      // Verify the browser actually stored the cookie chunks
      const check = getCookieMap();
      const verified = parseInt(check[`${COOKIE_PREFIX}count`] || '0', 10) === chunks
        && check[`${COOKIE_PREFIX}${chunks - 1}`] !== undefined;

      hasSavedSession = verified;
      if (!verified) {
        console.warn('Cookie write could not be verified (cookies may be disabled or full).');
        if (!silent) showToast('Could not save cookies (check browser settings)');
        return false;
      }

      if (!silent) showToast('Store saved to cookies');
      return true;
    } catch (err) {
      console.warn('Cookie save error:', err);
      return false;
    }
  }

  function loadGameFromCookies() {
    try {
      const cookies = getCookieMap();
      const count = parseInt(cookies[`${COOKIE_PREFIX}count`] || '0', 10);
      if (!count || count <= 0) return false;

      let joined = '';
      for (let i = 0; i < count; i++) {
        if (cookies[`${COOKIE_PREFIX}${i}`] === undefined) return false;
        joined += cookies[`${COOKIE_PREFIX}${i}`];
      }

      const parsed = JSON.parse(decodeURIComponent(joined));
      if (!parsed || !Array.isArray(parsed.shelves)) return false;

      const base = createDefaultState();

      // Sanitize numeric maps so corrupted values never produce NaN
      const cleanNumberMap = (rawMap, allowFloat = false) => {
        const out = {};
        if (!rawMap || typeof rawMap !== 'object') return out;
        for (const [k, v] of Object.entries(rawMap)) {
          const num = Number(v);
          if (Number.isFinite(num) && num >= 0) {
            out[k] = allowFloat ? +num.toFixed(2) : Math.floor(num);
          }
        }
        return out;
      };

      const upgrades = { ...base.upgrades };
      if (parsed.upgrades && typeof parsed.upgrades === 'object') {
        for (const key of Object.keys(base.upgrades)) {
          const lvl = Number(parsed.upgrades[key]);
          if (Number.isFinite(lvl) && lvl >= 0) upgrades[key] = Math.floor(lvl);
        }
      }

      const { cols, rows } = getGridDimensions(upgrades.floorSize);
      const validShelves = parsed.shelves
        .filter(s => s && typeof s.productId === 'string' && Number.isFinite(s.gx) && Number.isFinite(s.gy))
        .map((s, idx) => ({
          id: Number.isFinite(s.id) ? Math.floor(s.id) : idx + 1,
          gx: Math.max(0, Math.min(cols - 1, Math.floor(s.gx))),
          gy: Math.max(0, Math.min(rows - 1, Math.floor(s.gy))),
          productId: PRODUCT_MAP[s.productId] ? s.productId : 'bread',
          stock: Number.isFinite(s.stock) && s.stock >= 0 ? Math.floor(s.stock) : 0
        }));

      const maxShelfId = validShelves.reduce((m, s) => Math.max(m, s.id), 0);
      const unlockedPacks = Array.isArray(parsed.unlockedPacks)
        ? [...new Set(parsed.unlockedPacks.filter(id => typeof id === 'string' && id.length > 0))]
        : [];

      state = {
        ...base,
        money: Number.isFinite(parsed.money) && parsed.money >= 0 ? +parsed.money.toFixed(2) : base.money,
        totalEarned: Number.isFinite(parsed.totalEarned) && parsed.totalEarned >= 0 ? +parsed.totalEarned.toFixed(2) : base.totalEarned,
        unlockedPacks: unlockedPacks.length > 0 ? unlockedPacks : base.unlockedPacks,
        upgrades,
        warehouse: { ...base.warehouse, ...cleanNumberMap(parsed.warehouse, false) },
        customPrices: cleanNumberMap(parsed.customPrices, true),
        soldCounts: cleanNumberMap(parsed.soldCounts, false),
        shelves: validShelves.length > 0 ? validShelves : base.shelves,
        nextShelfId: Math.max(maxShelfId + 1, Number.isFinite(parsed.nextShelfId) ? Math.floor(parsed.nextShelfId) : 1)
      };

      return true;
    } catch (err) {
      console.warn('Cookie load error:', err);
      return false;
    }
  }

  function getStoreTierName() {
    const tiers = [
      'Neighborhood Corner Shop',
      'Cozy Boutique Grocer',
      'Artisanal Market Hall',
      'Pastel City Emporium',
      'Grand Botanical Supermarché'
    ];
    const tierIdx = Math.min(
      tiers.length - 1,
      Math.floor((state.unlockedPacks.length - 1) / 2.2) + Math.floor(state.upgrades.floorSize / 2)
    );
    return tiers[tierIdx];
  }

  /* ==========================================================================
     2. HOMESCREEN <-> GAME PROGRESSION
     ========================================================================== */
  const homescreenEl = document.getElementById('homescreen');
  const appEl = document.getElementById('app');
  let isGameActive = false;

  const HOLIDAY_WINDOWS = [
    // { id: 'valentines', startMonth: 2, startDay: 1, endMonth: 2, endDay: 15 },
    { id: 'halloween', startMonth: 10, startDay: 1, endMonth: 10, endDay: 31 }, 
    { id: 'christmas', startMonth: 12, startDay: 1, endMonth: 12, endDay: 31 }
  ];

  function getActiveSeason(date = new Date()) {
    const month = date.getMonth() + 1; // 1 = Jan ... 10 = Oct, 12 = Dec
    const day = date.getDate();
    const md = month * 100 + day; // e.g. Oct 15 -> 1015, Dec 25 -> 1225

    for (const h of HOLIDAY_WINDOWS) {
      const start = h.startMonth * 100 + h.startDay;
      const end = h.endMonth * 100 + h.endDay;
      if (start <= end) {
        if (md >= start && md <= end) return h.id;
      } else {
        // Handles holidays that wrap across New Year (e.g., Dec 15 – Jan 5)
        if (md >= start || md <= end) return h.id;
      }
    }
    return null;
  }

  function initHomescreen() {
    // Populate kawaii showcase strip with 5 signature treats
    const showcaseIds = ['bread', 'strawberry', 'milk', 'shortcake', 'lavender'];
    const showcaseEl = document.getElementById('home-art-showcase');
    showcaseEl.innerHTML = '';
    showcaseIds.forEach(id => {
      const item = PRODUCT_MAP[id];
      if (!item) return;
      const tile = document.createElement('div');
      tile.className = 'home-showcase-tile';
      tile.title = item.name;
      tile.innerHTML = window.PastelArt.getSvg(item);
      showcaseEl.appendChild(tile);
    });

    refreshHomescreenButtons();
  }

  function refreshHomescreenButtons() {
    const bannerEl = document.getElementById('home-save-banner');
    const statsEl = document.getElementById('home-save-stats');
    const continueBtn = document.getElementById('btn-home-continue');
    const startBtn = document.getElementById('btn-home-start');
    const newBtn = document.getElementById('btn-home-new');

    if (hasSavedSession) {
      bannerEl.style.display = 'flex';
      statsEl.textContent = `$${state.money.toFixed(2)} · ${state.unlockedPacks.length} Pack${state.unlockedPacks.length === 1 ? '' : 's'} · ${getStoreTierName()}`;
      continueBtn.style.display = 'inline-flex';
      newBtn.style.display = 'inline-flex';
      startBtn.style.display = 'none';
    } else {
      bannerEl.style.display = 'none';
      continueBtn.style.display = 'none';
      newBtn.style.display = 'none';
      startBtn.style.display = 'inline-flex';
    }
  }

  function enterGame(isFreshStart = false) {
    audio.init();
    if (isFreshStart) {
      clearGameCookies();
      state = createDefaultState();
      customers = [];
      particles = [];
      closeInspector();
      saveGameToCookies(true);
    }

    isGameActive = true;
    homescreenEl.classList.remove('visible');
    appEl.classList.remove('app-hidden');
    audio.setScene(currentTab);
    audio.sfxUnlock();

    resizeCanvas();
    refreshInspector();
    updateHUD();
    checkNewlyAffordablePacks();
    if (currentTab === 'stock') renderPacksTab();
    if (currentTab === 'upgrades') renderUpgradesTab();

    if (customers.length === 0) {
      setTimeout(() => {
        if (isGameActive && customers.length === 0) spawnCustomer();
      }, 450);
    }

    if (!isFreshStart && hasSavedSession) {
      showToast('Welcome back! Shop loaded from cookies');
    } else {
      showToast('Pastel Mart is open for business!');
    }
  }

  function returnToHomescreen() {
    saveGameToCookies(true);
    isGameActive = false;
    closeInspector();
    closeItemDetails();
    refreshHomescreenButtons();
    audio.setScene('home');
    appEl.classList.add('app-hidden');
    homescreenEl.classList.add('visible');
  }

  document.getElementById('btn-home-continue').addEventListener('click', () => enterGame(false));
  document.getElementById('btn-home-start').addEventListener('click', () => enterGame(true));
  document.getElementById('btn-home-new').addEventListener('click', () => {
    openConfirmModal(
      'Start a Brand New Shop?',
      'Your current cookie save will be replaced with a fresh corner shop and $120.00.',
      'Start New Shop',
      () => enterGame(true)
    );
  });

  document.getElementById('btn-back-home').addEventListener('click', returnToHomescreen);
  document.getElementById('btn-home-menu').addEventListener('click', returnToHomescreen);

  /* ==========================================================================
     3. SIMULATION ENTITIES (CUSTOMERS & FLOATING PARTICLES)
     ========================================================================== */
  const PASTEL_OUTFITS = [
    { body: '#D9A79C', hair: '#5C4B43', skin: '#F5D6C6' },
    { body: '#8FA3B5', hair: '#3F3A38', skin: '#EAC0A8' },
    { body: '#A3B899', hair: '#7D5A44', skin: '#F7DEC9' },
    { body: '#B4A7C7', hair: '#4A3B32', skin: '#D49E82' },
    { body: '#D8B47C', hair: '#694C3B', skin: '#F3D2BE' },
    { body: '#b080a1', hair: '#2F2B2A', skin: '#B57C5D' }
  ];

  let customers = [];
  let particles = [];
  let nextCustomerId = 1;
  let spawnTimer = 1.5;
  let passerTimer = 0.8;
  let autoRestockTimer = 0;
  let autoOrderTimer = 0;

  function getShelfCapacity() {
    return 12 + state.upgrades.shelfCapacity * 4;
  }

  function getAppealLevel() {
    return (state.upgrades.appeal || 0) + (state.upgrades.flowerBoxes || 0);
  }

  function getMaxShoppers() {
    return 3 + getAppealLevel() * 4;
  }

  function getCrateCost(item) {
    const discount = Math.min(0.35, (state.upgrades.wholesaleDiscount || 0) * 0.06);
    return +(item.cost * 12 * (1 - discount)).toFixed(2);
  }

  function getCheckoutPosition(cols, rows) {
    return { gx: cols - 1, gy: rows - 1 };
  }

  function getEntrancePosition(rows) {
    return { gx: 0, gy: rows - 1 };
  }

  function getOffscreenBoundsX(cols) {
    const rect = canvas.getBoundingClientRect();
    const W = rect.width || 900;
    const ts = Math.max(24, viewMetrics.tileSize || 64);
    const ox = viewMetrics.offsetX || (W - cols * ts) / 2;
    const leftEdgeX = -ox / ts - 1.2;
    const rightEdgeX = (W - ox) / ts + 1.2;
    return {
      left: Math.min(-2.8, leftEdgeX),
      right: Math.max(cols + 1.8, rightEdgeX)
    };
  }

  function getStreetBoundsY(rows) {
    const rect = canvas.getBoundingClientRect();
    const H = rect.height || 700;
    const ts = Math.max(24, viewMetrics.tileSize || 64);
    const oy = viewMetrics.offsetY || 100;

    // Exterior wall ends at (oy + rows * ts + 14); offset by ~0.18 tiles so the character's head sits below the wall
    const minY = rows + (16 / ts) - 0.18;
    // Keep the character's shadow (~0.65 tiles below c.y) inside the bottom edge of the canvas
    const maxY = Math.max(minY + 0.25, (H - 10 - oy) / ts - 0.65);

    return { minY, maxY };
  }

  function spawnCustomer() {
    const { cols, rows } = getGridDimensions(state.upgrades.floorSize);
    const entrance = getEntrancePosition(rows);
    const outfit = PASTEL_OUTFITS[Math.floor(Math.random() * PASTEL_OUTFITS.length)];

    // Include both stocked and unstocked shelves so shoppers still come inside
    const weighted = state.shelves
      .map(s => {
        const prod = PRODUCT_MAP[s.productId];
        const overChance = getOverpriceChance(prod);
        const shelfPrice = getProductPrice(prod);
        const defaultPrice = prod ? Number(prod.price) : shelfPrice;
        const bargainBonus = shelfPrice < defaultPrice ? 1.35 : 1.0;
        const stockMult = s.stock > 0 ? 1.0 : 0.45;
        const weight = Math.max(0.2, (1 - overChance * 0.55) * bargainBonus * stockMult);
        return { shelf: s, key: Math.random() / weight };
      })
      .sort((a, b) => a.key - b.key)
      .map(entry => entry.shelf);

    const maxItemsPerVisit = 3 + (state.upgrades.basketSize || 0);
    const desiredCount = Math.min(weighted.length, 1 + Math.floor(Math.random() * maxItemsPerVisit));
    const targets = weighted.slice(0, desiredCount).map(s => s.id);

    const boundsX = getOffscreenBoundsX(cols);
    const fromLeft = Math.random() < 0.65;
    const startX = fromLeft ? boundsX.left : boundsX.right;

    // Keep customers on the visible sidewalk strip in front of the entrance
    const { minY, maxY } = getStreetBoundsY(rows);
    const startY = +(minY + Math.random() * (maxY - minY)).toFixed(2);

    customers.push({
      id: nextCustomerId++,
      x: startX,
      y: startY,
      streetY: startY,
      targetX: entrance.gx,
      targetY: entrance.gy,
      state: targets.length > 0 ? 'entering' : 'leaving',
      exitDir: Math.random() < 0.5 ? -1 : 1,
      targetShelfIds: targets,
      currentShelfId: null,
      basket: [],
      actionTimer: 0,
      angryTimer: 0,
      walkPhase: Math.random() * Math.PI * 2,
      outfit
    });
    updateHUD();
  }

  function spawnPasserBy() {
    const { cols, rows } = getGridDimensions(state.upgrades.floorSize);
    const entrance = getEntrancePosition(rows);
    const outfit = PASTEL_OUTFITS[Math.floor(Math.random() * PASTEL_OUTFITS.length)];
    const boundsX = getOffscreenBoundsX(cols);

    const fromLeft = Math.random() < 0.5;
    const startX = fromLeft ? boundsX.left : boundsX.right;
    const exitDir = fromLeft ? 1 : -1;

    // Randomize Y along the sidewalk/street band in front of the shop
    const { minY, maxY } = getStreetBoundsY(rows);
    const streetY = +(minY + Math.random() * (maxY - minY)).toFixed(2);

    customers.push({
      id: nextCustomerId++,
      x: startX,
      y: streetY,
      streetY,
      targetX: exitDir > 0 ? boundsX.right : boundsX.left,
      targetY: streetY,
      state: 'passing',
      exitDir,
      speedMult: 0.75 + Math.random() * 0.45, // Varied walking pace
      targetShelfIds: [],
      currentShelfId: null,
      basket: [],
      actionTimer: 0,
      angryTimer: 0,
      walkPhase: Math.random() * Math.PI * 2,
      outfit
    });
  }

  function addFloatingText(gx, gy, text, color = activeSeasonPalette.dark, productItem = null) {
    particles.push({
      x: gx,
      y: gy - 0.25,
      vy: -0.95,
      life: 1.15,
      maxLife: 1.15,
      text,
      color,
      productItem
    });
  }

  function updateSimulation(dt) {
    if (!isGameActive) return;

    const { cols, rows } = getGridDimensions(state.upgrades.floorSize);
    const entrance = getEntrancePosition(rows);
    const checkout = getCheckoutPosition(cols, rows);
    const boundsX = getOffscreenBoundsX(cols);

    // 1. Auto-Restock Clerk upgrade logic
    if (state.upgrades.autoRestock > 0) {
      const interval = Math.max(1.5, 9.0 - state.upgrades.autoRestock * 1.6);
      autoRestockTimer += dt;
      if (autoRestockTimer >= interval) {
        autoRestockTimer = 0;
        const cap = getShelfCapacity();
        let candidate = null;
        for (const s of state.shelves) {
          if (s.stock < cap && (state.warehouse[s.productId] || 0) > 0) {
            if (!candidate || s.stock < candidate.stock) candidate = s;
          }
        }
        if (candidate) {
          const moved = restockSingleShelf(candidate, true);
          if (moved > 0) {
            addFloatingText(candidate.gx, candidate.gy, `+${moved} Stock`, '#697F94');
          }
        }
      }
    }

    // 1b. Smart Pantry Auto-Order upgrade logic
    if ((state.upgrades.autoOrder || 0) > 0) {
      autoOrderTimer += dt;
      if (autoOrderTimer >= 3.5) {
        autoOrderTimer = 0;
        const threshold = state.upgrades.autoOrder * 6;
        for (const item of getUnlockedProducts()) {
          const onFloor = state.shelves
            .filter(s => s.productId === item.id)
            .reduce((sum, s) => sum + s.stock, 0);
          const totalStock = (state.warehouse[item.id] || 0) + onFloor;
          const crateCost = getCrateCost(item);
          if (totalStock < threshold && state.money >= crateCost) {
            state.money = +(state.money - crateCost).toFixed(2);
            state.warehouse[item.id] = (state.warehouse[item.id] || 0) + 12;
            updateHUD();
            if (totalStock < threshold && state.money >= crateCost) {
              state.money = +(state.money - crateCost).toFixed(2);
              state.warehouse[item.id] = (state.warehouse[item.id] || 0) + 12;
              updateHUD();
              if (currentTab === 'stock') renderPacksTab();
              saveGameToCookies(true);
              break;
            } 
            if (currentTab === 'stock') renderPacksTab();
            break;
          }
        }
      }
    }

    // 2. Customer Spawning
    const activeShoppers = customers.filter(c => c.state !== 'passing').length;
    spawnTimer -= dt;
    if (spawnTimer <= 0 && activeShoppers < getMaxShoppers()) {
      spawnCustomer();
      const baseInterval = Math.max(0.8, 4.8 - getAppealLevel() * 0.6);
      spawnTimer = baseInterval + Math.random() * 1.2;
    }

    const passerCount = customers.length - activeShoppers;
    passerTimer -= dt;
    if (passerTimer <= 0 && passerCount < 6) {
      spawnPasserBy();
      passerTimer = 1.4 + Math.random() * 2.4;
    }

    // 3. Customer Movement & State Machine
    const moveSpeed = 2.35;
    const scanDuration = Math.max(0.45, 1.85 / (1 + state.upgrades.checkoutSpeed * 0.35));
    const queuingCustomers = customers.filter(c => c.state === 'queuing' || c.state === 'paying');

    for (let i = customers.length - 1; i >= 0; i--) {
      const c = customers[i];
      c.walkPhase += dt * 9;
      if (c.angryTimer > 0) c.angryTimer = Math.max(0, c.angryTimer - dt);

      if (c.state === 'entering') {
        const doorOutsideY = c.streetY ?? (entrance.gy + 0.4);
        if (Math.abs(c.x - entrance.gx) > 0.04) {
          moveToward(c, entrance.gx, doorOutsideY, moveSpeed * 0.9 * dt);
        } else {
          const entered = moveToward(c, entrance.gx, entrance.gy, moveSpeed * dt);
          if (entered) {
            c.state = c.targetShelfIds.length > 0 ? 'browsing' : 'leaving';
          }
        }
      } else if (c.state === 'browsing') {
        if (c.targetShelfIds.length === 0) {
          c.state = c.basket.length > 0 ? 'queuing' : 'leaving';
          continue;
        }
        const shelfId = c.targetShelfIds[0];
        const shelf = state.shelves.find(s => s.id === shelfId);
        if (!shelf) {
          c.targetShelfIds.shift();
          continue;
        }

        const standX = shelf.gx;
        const standY = Math.min(rows - 1, shelf.gy + 0.58);
        const reached = moveToward(c, standX, standY, moveSpeed * dt);

        if (reached) {
          c.actionTimer += dt;
          if (c.actionTimer >= 0.65) {
            c.actionTimer = 0;
            if (shelf.stock <= 0) {
              // Shelf is empty — show the kawaii anger cross-vein!
              c.angryTimer = 1.9;
              audio.sfxPickup();
            } else {
              const prod = PRODUCT_MAP[shelf.productId];
              const rejectChance = getOverpriceChance(prod);
              if (rejectChance > 0 && Math.random() < rejectChance) {
                // Shopper thinks shelf price is too steep!
                c.angryTimer = 1.9;
                audio.sfxPickup();
              } else {
                shelf.stock -= 1;
                c.basket.push({ productId: shelf.productId, price: getProductPrice(prod) });
                if (prod) {
                  addFloatingText(shelf.gx, shelf.gy, '', '#3E3A37', prod);
                  audio.sfxPickup();
                }
                if (selectedShelfId === shelf.id) refreshInspector();
              }
            }
            
            c.targetShelfIds.shift();
          }}
      } else if (c.state === 'queuing' || c.state === 'paying') {
        const qIndex = queuingCustomers.indexOf(c);
        const slotX = Math.max(1, checkout.gx - 0.7 - qIndex * 0.68);
        const slotY = checkout.gy;
        const reached = moveToward(c, slotX, slotY, moveSpeed * dt);

        if (reached && qIndex === 0) {
          c.state = 'paying';
          c.actionTimer += dt;
          if (c.actionTimer >= scanDuration) {
            let total = 0;
            for (const entry of c.basket) {
              const pid = typeof entry === 'string' ? entry : entry.productId;
              const prod = PRODUCT_MAP[pid];
              if (prod) {
                const paidPrice = typeof entry === 'object' && Number.isFinite(entry.price)
                  ? entry.price
                  : getProductPrice(prod);
                total += paidPrice;
                state.soldCounts[pid] = (state.soldCounts[pid] || 0) + 1;
              }
            }
            const tipMult = 1 + (state.upgrades.tipJar || 0) * 0.08;
            total = +(total * tipMult).toFixed(2);
            state.money = +(state.money + total).toFixed(2);
            state.totalEarned = +(state.totalEarned + total).toFixed(2);
            c.basket = [];
            c.state = 'leaving';
            c.actionTimer = 0;

            addFloatingText(checkout.gx, checkout.gy, `+$${total.toFixed(2)}`, activeSeasonPalette.dark);
            audio.sfxCash();
            pulseMoneyPill();
            updateHUD();
            checkNewlyAffordablePacks();
          }
        }
      } else if (c.state === 'leaving') {
        const doorOutsideY = c.streetY ?? (entrance.gy + 0.45);
        // If spawned outside with nothing to buy, walk straight off-screen
        if (c.y >= entrance.gy + 0.25 && Math.abs(c.x - entrance.gx) > 0.1) {
          c.reachedDoor = true;
        }

        if (!c.reachedDoor) {
          if (moveToward(c, entrance.gx, entrance.gy, moveSpeed * dt)) {
            c.reachedDoor = true;
          }
        } else if (Math.abs(c.x - entrance.gx) <= 0.08 && Math.abs(c.y - doorOutsideY) > 0.04) {
          moveToward(c, entrance.gx, doorOutsideY, moveSpeed * dt);
        } else {
          const exitX = (c.exitDir || 1) > 0 ? boundsX.right : boundsX.left;
          const reached = moveToward(c, exitX, doorOutsideY, moveSpeed * 0.95 * dt);
          if (reached) {
            customers.splice(i, 1);
            updateHUD();
          }
        }
      } else if (c.state === 'passing') {
        const exitX = (c.exitDir || 1) > 0 ? boundsX.right : boundsX.left;
        const speed = moveSpeed * (c.speedMult || 0.9) * dt;
        const reached = moveToward(c, exitX, c.streetY, speed);
        if (reached) {
          customers.splice(i, 1);
        }
      }
    }

    // 4. Floating Particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) particles.splice(i, 1);
    }
  }

  function moveToward(entity, tx, ty, maxStep) {
    const dx = tx - entity.x;
    const dy = ty - entity.y;
    const dist = Math.hypot(dx, dy);
    if (dist <= maxStep || dist < 0.02) {
      entity.x = tx;
      entity.y = ty;
      return true;
    }
    entity.x += (dx / dist) * maxStep;
    entity.y += (dy / dist) * maxStep;
    return false;
  }

  /* ==========================================================================
     4. INTERACTIVE CANVAS RENDERER (HiDPI + BESPOKE KAWAII PRODUCT ART)
     ========================================================================== */
  const canvas = document.getElementById('store-canvas');
  const ctx = canvas.getContext('2d');

  let viewMetrics = {
    tileSize: 64,
    offsetX: 0,
    offsetY: 0,
    cols: 7,
    rows: 5
  };

  let activeTool = 'inspect';
  let selectedShelfId = null;
  let draggingShelf = null;
  let hoverTile = null;
  const collapsedCatalogPacks = new Set();
  const collapsedInspectorPacks = new Set();

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    computeLayout(rect.width, rect.height);
  }

  function computeLayout(width, height) {
    const { cols, rows } = getGridDimensions(state.upgrades.floorSize);
    // Tight framing around the current store + front sidewalk
    const padX = 24;
    const padTop = 68;
    const padBottom = 24;
    const availW = Math.max(200, width - padX * 2);
    const availH = Math.max(180, height - padTop - padBottom);

    // Reserve ~1.6 tiles horizontally and ~2.1 tiles vertically for walls, awning, and front sidewalk
    const tileSize = Math.floor(Math.min(availW / (cols + 1.6), availH / (rows + 2.1)));
    const floorW = tileSize * cols;
    const floorH = tileSize * rows;
    const offsetX = Math.floor((width - floorW) / 2);
    // Shift slightly upward so the front sidewalk has room for walking shoppers
    const offsetY = Math.floor(padTop + (availH - floorH) / 2 - tileSize * 0.2);

    viewMetrics = { tileSize, offsetX, offsetY, cols, rows };
  }

  function renderCanvas() {
    const rect = canvas.getBoundingClientRect();
    const W = rect.width;
    const H = rect.height;
    if (W <= 0 || H <= 0) return;
    computeLayout(W, H);

    const { tileSize: ts, offsetX: ox, offsetY: oy, cols, rows } = viewMetrics;
    const floorW = cols * ts;
    const floorH = rows * ts;
    const pal = activeSeasonPalette;

    // 1. Zoomed-In Store Block & Immediate Street Surroundings
    const blockInnerW = floorW + 28;
    const blockInnerH = floorH + 36;
    const sidewalkPad = Math.max(36, Math.floor(ts * 0.72));
    const blockW = blockInnerW + sidewalkPad * 2;
    const blockH = blockInnerH + sidewalkPad * 2 + Math.floor(ts * 0.35);
    const blockX = Math.floor((W - blockW) / 2);
    const blockY = Math.floor(oy - 22 - sidewalkPad);

    ctx.fillStyle = '#DCD7CE';
    ctx.fillRect(0, 0, W, H);

    const roadOffset = Math.max(22, ts * 0.42);
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 253, 249, 0.55)';
    ctx.lineWidth = 2;
    ctx.setLineDash([12, 14]);
    ctx.strokeRect(
      blockX - roadOffset,
      blockY - roadOffset,
      blockW + roadOffset * 2,
      blockH + roadOffset * 2
    );
    ctx.restore();

    ctx.fillStyle = 'rgba(255, 253, 249, 0.72)';
    for (let s = 0; s < 4; s++) {
      drawRoundedRect(blockX + 14 + s * 13, blockY + blockH + 6, 7, roadOffset * 1.35, 3);
      ctx.fill();
      drawRoundedRect(blockX + blockW - 60 + s * 13, blockY + blockH + 6, 7, roadOffset * 1.35, 3);
      ctx.fill();
    }

    // City Block Cobblestone Sidewalk Island
    ctx.save();
    ctx.shadowColor = 'rgba(62, 58, 55, 0.12)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    ctx.fillStyle = '#EFECE6';
    drawRoundedRect(blockX, blockY, blockW, blockH, 28);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = '#D5CFC4';
    ctx.lineWidth = 2;
    drawRoundedRect(blockX + 2, blockY + 2, blockW - 4, blockH - 4, 26);
    ctx.stroke();

    ctx.save();
    drawRoundedRect(blockX + 3, blockY + 3, blockW - 6, blockH - 6, 25);
    ctx.clip();
    ctx.strokeStyle = 'rgba(62, 58, 55, 0.05)';
    ctx.lineWidth = 1;
    const slab = Math.max(20, Math.floor(ts * 0.42));
    for (let sx = blockX; sx < blockX + blockW; sx += slab) {
      ctx.beginPath();
      ctx.moveTo(sx, blockY);
      ctx.lineTo(sx, blockY + blockH);
      ctx.stroke();
    }
    for (let sy = blockY; sy < blockY + blockH; sy += slab) {
      ctx.beginPath();
      ctx.moveTo(blockX, sy);
      ctx.lineTo(blockX + blockW, sy);
      ctx.stroke();
    }
    ctx.restore();

    // 2. Store Exterior Wall Frame & Shadow
    ctx.save();
    ctx.shadowColor = 'rgba(62, 58, 55, 0.12)';
    ctx.shadowBlur = 20;
    ctx.shadowOffsetY = 8;
    ctx.fillStyle = '#E5DDD0';
    drawRoundedRect(ox - 14, oy - 22, floorW + 28, floorH + 36, 22);
    ctx.fill();
    ctx.restore();

    const stripeCount = cols * 2;
    const stripeW = (floorW + 20) / stripeCount;
    for (let i = 0; i < stripeCount; i++) {
      ctx.fillStyle = i % 2 === 0 ? pal.main : '#F8F5F0';
      ctx.fillRect(ox - 10 + i * stripeW, oy - 20, stripeW + 0.5, 12);
    }

    const doorX = ox + ts * 0.16;
    const doorW = ts * 0.68;
    const walkwayBottom = blockY + blockH - Math.max(10, sidewalkPad * 0.25);
    ctx.fillStyle = '#E2DDD3';
    ctx.fillRect(doorX - 3, oy + floorH, doorW + 6, Math.max(16, walkwayBottom - (oy + floorH)));
    ctx.fillStyle = pal.light;
    ctx.fillRect(doorX, oy + floorH, doorW, Math.max(15, walkwayBottom - (oy + floorH) - 4));

    // 3. Checkered Cream & Warm Sand Floor Tiles
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const tx = ox + c * ts;
        const ty = oy + r * ts;
        ctx.fillStyle = (r + c) % 2 === 0 ? '#FAF7F2' : '#F3EDE3';
        ctx.fillRect(tx, ty, ts, ts);

        ctx.strokeStyle = 'rgba(62, 58, 55, 0.04)';
        ctx.lineWidth = 1;
        ctx.strokeRect(tx + 0.5, ty + 0.5, ts - 1, ts - 1);
      }
    }

    if (hoverTile && (activeTool === 'move' || activeTool === 'place')) {
      const { gx, gy } = hoverTile;
      if (gx >= 0 && gx < cols && gy >= 0 && gy < rows) {
        const valid = isTileFree(gx, gy, draggingShelf ? draggingShelf.id : null);
        ctx.fillStyle = valid ? `rgba(${pal.rgba}, 0.35)` : 'rgba(217, 167, 156, 0.38)';
        drawRoundedRect(ox + gx * ts + 4, oy + gy * ts + 4, ts - 8, ts - 8, 10);
        ctx.fill();
      }
    }

    // 4. Entrance Mat
    const ent = getEntrancePosition(rows);
    const entX = ox + ent.gx * ts;
    const entY = oy + ent.gy * ts;
    ctx.fillStyle = pal.light;
    drawRoundedRect(entX + 8, entY + ts - 22, ts - 16, 18, 6);
    ctx.fill();
    ctx.fillStyle = pal.dark;
    ctx.font = `700 ${Math.max(9, Math.floor(ts * 0.15))}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('WELCOME', entX + ts / 2, entY + ts - 13);

    // 5. Checkout Counter
    const chk = getCheckoutPosition(cols, rows);
    const chkX = ox + chk.gx * ts;
    const chkY = oy + chk.gy * ts;

    ctx.fillStyle = 'rgba(62, 58, 55, 0.08)';
    drawRoundedRect(chkX + 6, chkY + 10, ts - 12, ts - 14, 12);
    ctx.fill();

    ctx.fillStyle = '#84654e';
    drawRoundedRect(chkX + 6, chkY + 6, ts - 12, ts - 16, 12);
    ctx.fill();

    ctx.fillStyle = '#FFFDF9';
    drawRoundedRect(chkX + 10, chkY + 10, ts - 20, ts - 26, 8);
    ctx.fill();

    ctx.fillStyle = '#3E3A37';
    drawRoundedRect(chkX + ts * 0.32, chkY + ts * 0.22, ts * 0.36, ts * 0.24, 4);
    ctx.fill();
    ctx.fillStyle = pal.main;
    ctx.fillRect(chkX + ts * 0.36, chkY + ts * 0.26, ts * 0.28, ts * 0.14);

    ctx.fillStyle = '#84654e';
    ctx.font = `700 ${Math.max(9, Math.floor(ts * 0.15))}px sans-serif`;
    ctx.textAlign = 'center';

    // 6. Display Shelves with Original Kawaii Product Art
    const cap = getShelfCapacity();
    for (const shelf of state.shelves) {
      const sx = ox + shelf.gx * ts;
      const sy = oy + shelf.gy * ts;
      const prod = PRODUCT_MAP[shelf.productId] || PACKS[0].items[0];
      const isSelected = shelf.id === selectedShelfId;
      const isDragged = draggingShelf && draggingShelf.id === shelf.id;

      ctx.save();
      if (isDragged) ctx.globalAlpha = 0.72;

      ctx.fillStyle = 'rgba(62, 58, 55, 0.09)';
      drawRoundedRect(sx + 6, sy + 9, ts - 12, ts - 12, 13);
      ctx.fill();

      ctx.fillStyle = isSelected ? pal.light : '#EDE6DA';
      drawRoundedRect(sx + 5, sy + 5, ts - 10, ts - 12, 13);
      ctx.fill();

      if (isSelected) {
        ctx.strokeStyle = pal.dark;
        ctx.lineWidth = 2.5;
        drawRoundedRect(sx + 5, sy + 5, ts - 10, ts - 12, 13);
        ctx.stroke();
      }

      ctx.fillStyle = '#FFFDF9';
      drawRoundedRect(sx + 10, sy + 10, ts - 20, ts - 28, 9);
      ctx.fill();

      // Render bespoke Kawaii SVG Image onto the display shelf
      const artImg = window.PastelArt.getCanvasImage(prod);
      const artSize = Math.floor(ts * 0.52);
      if (artImg) {
        ctx.drawImage(
          artImg,
          sx + (ts - artSize) / 2,
          sy + ts * 0.12,
          artSize,
          artSize
        );
      } else {
        ctx.font = `${Math.floor(ts * 0.34)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(prod.icon, sx + ts / 2, sy + ts * 0.40);
      }

      // Stock Progress Pill
      const barW = ts - 24;
      const barX = sx + 12;
      const barY = sy + ts - 15;
      ctx.fillStyle = '#E5DFD5';
      drawRoundedRect(barX, barY, barW, 5, 3);
      ctx.fill();

      const ratio = Math.max(0, Math.min(1, shelf.stock / cap));
      if (ratio > 0) {
        ctx.fillStyle = ratio < 0.25 ? '#C9826B' : pal.dark;
        drawRoundedRect(barX, barY, Math.max(5, barW * ratio), 5, 3);
        ctx.fill();
      } else {
        ctx.fillStyle = '#C9826B';
        ctx.beginPath();
        ctx.arc(sx + ts - 12, sy + 12, 5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    // 7. Animated Pastel Shoppers
    const sortedCustomers = [...customers].sort((a, b) => a.y - b.y);
    for (const c of sortedCustomers) {
      const cx = ox + (c.x + 0.5) * ts;
      const cy = oy + (c.y + 0.45) * ts;
      const bob = Math.abs(Math.sin(c.walkPhase)) * 3.5;
      const radius = Math.max(10, ts * 0.20);

      ctx.fillStyle = 'rgba(62, 58, 55, 0.14)';
      ctx.beginPath();
      ctx.ellipse(cx, cy + radius * 0.95, radius * 0.85, radius * 0.35, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = c.outfit.body;
      drawRoundedRect(cx - radius * 0.78, cy - radius * 0.25 - bob, radius * 1.56, radius * 1.15, radius * 0.55);
      ctx.fill();

      ctx.fillStyle = c.outfit.skin;
      ctx.beginPath();
      ctx.arc(cx, cy - radius * 0.62 - bob, radius * 0.64, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = c.outfit.hair;
      ctx.beginPath();
      ctx.arc(cx, cy - radius * 0.74 - bob, radius * 0.64, Math.PI, Math.PI * 2);
      ctx.fill();

      // Kawaii Anger Cross-Vein (💢) near head when price is too high
      if (c.angryTimer > 0) {
        const pulse = 1 + 0.14 * Math.sin(c.angryTimer * 18);
        const ax = cx + radius * 0.78;
        const ay = cy - radius * 1.18 - bob;
        const s = Math.max(3.6, radius * 0.34) * pulse;
        ctx.save();
        ctx.translate(ax, ay);
        ctx.strokeStyle = '#FFFDF9';
        ctx.lineWidth = 3.2;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(-s, -s * 0.32); ctx.lineTo(-s * 0.32, -s * 0.32); ctx.lineTo(-s * 0.32, -s);
        ctx.moveTo(s, -s * 0.32); ctx.lineTo(s * 0.32, -s * 0.32); ctx.lineTo(s * 0.32, -s);
        ctx.moveTo(-s, s * 0.32); ctx.lineTo(-s * 0.32, s * 0.32); ctx.lineTo(-s * 0.32, s);
        ctx.moveTo(s, s * 0.32); ctx.lineTo(s * 0.32, s * 0.32); ctx.lineTo(s * 0.32, s);
        ctx.stroke();

        ctx.strokeStyle = '#D96B66';
        ctx.lineWidth = 1.9;
        ctx.stroke();
        ctx.restore();
      }

      if (c.basket.length > 0) {
        const bx = cx + radius * 0.85;
        const by = cy + radius * 0.15 - bob;
        ctx.fillStyle = '#FFFDF9';
        ctx.beginPath();
        ctx.arc(bx, by, radius * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D8B47C';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.fillStyle = '#3E3A37';
        ctx.font = `700 ${Math.max(8, Math.floor(radius * 0.55))}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(c.basket.length), bx, by + 0.5);
      }
    }

    // 8. Floating Particles (+$$ and Kawaii Item Pickups)
    for (const p of particles) {
      const px = ox + (p.x + 0.5) * ts;
      const py = oy + (p.y + 0.4) * ts;
      const alpha = Math.max(0, Math.min(1, p.life / (p.maxLife * 0.45)));
      ctx.save();
      ctx.globalAlpha = alpha;
      if (p.productItem) {
        const popImg = window.PastelArt.getCanvasImage(p.productItem);
        const popSize = Math.max(22, Math.floor(ts * 0.44));
        if (popImg) {
          ctx.drawImage(popImg, px - popSize / 2, py - popSize / 2, popSize, popSize);
        } else {
          ctx.font = `700 ${Math.max(13, Math.floor(ts * 0.25))}px sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillText(p.productItem.icon, px, py);
        }
      } else {
        ctx.font = `700 ${Math.max(12, Math.floor(ts * 0.23))}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillStyle = p.color;
        ctx.fillText(p.text, px, py);
      }
      ctx.restore();
    }
  }

  function drawRoundedRect(x, y, w, h, r) {
    if (w <= 0 || h <= 0) {
      ctx.beginPath();
      return;
    }
    const radius = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  /* ==========================================================================
     5. FLOOR INTERACTION (CLICK, DRAG, PLACE, INSPECT)
     ========================================================================== */
  function isTileFree(gx, gy, ignoreShelfId = null) {
    const { cols, rows } = getGridDimensions(state.upgrades.floorSize);
    if (gx < 0 || gy < 0 || gx >= cols || gy >= rows) return false;
    const ent = getEntrancePosition(rows);
    const chk = getCheckoutPosition(cols, rows);
    if ((gx === ent.gx && gy === ent.gy) || (gx === chk.gx && gy === chk.gy)) return false;
    return !state.shelves.some(s => s.id !== ignoreShelfId && s.gx === gx && s.gy === gy);
  }

  function screenToTile(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const gx = Math.floor((x - viewMetrics.offsetX) / viewMetrics.tileSize);
    const gy = Math.floor((y - viewMetrics.offsetY) / viewMetrics.tileSize);
    return { gx, gy };
  }

  function handlePointerDown(clientX, clientY) {
    if (!isGameActive) return;
    audio.init();
    const { gx, gy } = screenToTile(clientX, clientY);
    const clickedShelf = state.shelves.find(s => s.gx === gx && s.gy === gy);

    if (activeTool === 'place') {
      if (isTileFree(gx, gy)) {
        if (state.money < 45) {
          showToast('Need $45.00 for a new shelf');
          return;
        }
        state.money = +(state.money - 45).toFixed(2);
        const defaultProd = getUnlockedProducts()[0]?.id || 'bread';
        const newShelf = {
          id: state.nextShelfId++,
          gx,
          gy,
          productId: defaultProd,
          stock: 0
        };
        restockSingleShelf(newShelf, true);
        state.shelves.push(newShelf);
        selectedShelfId = newShelf.id;
        audio.sfxPop();
        updateHUD();
        refreshInspector();
        saveGameToCookies(true);
        showToast('Placed new display shelf');
      } else {
        showToast('Choose an empty floor tile');
      }
      return;
    }

    if (activeTool === 'move') {
      if (clickedShelf) {
        draggingShelf = clickedShelf;
        selectedShelfId = clickedShelf.id;
        audio.sfxPickup();
        refreshInspector();
      }
      return;
    }

    if (clickedShelf) {
      selectedShelfId = clickedShelf.id;
      audio.sfxPop();
      refreshInspector();
    } else {
      closeInspector();
    }
  }

  function handlePointerMove(clientX, clientY) {
    const tile = screenToTile(clientX, clientY);
    hoverTile = tile;
    if (draggingShelf && isTileFree(tile.gx, tile.gy, draggingShelf.id)) {
      draggingShelf.gx = tile.gx;
      draggingShelf.gy = tile.gy;
    }
  }

  function handlePointerUp() {
    if (draggingShelf) {
      draggingShelf = null;
      audio.sfxPop();
      saveGameToCookies(true);
    }
  }

  canvas.addEventListener('mousedown', (e) => handlePointerDown(e.clientX, e.clientY));
  window.addEventListener('mousemove', (e) => handlePointerMove(e.clientX, e.clientY));
  window.addEventListener('mouseup', handlePointerUp);

  canvas.addEventListener('touchstart', (e) => {
    if (e.touches.length > 0) {
      const t = e.touches[0];
      handlePointerDown(t.clientX, t.clientY);
    }
  }, { passive: true });

  canvas.addEventListener('touchmove', (e) => {
    if (e.touches.length > 0) {
      const t = e.touches[0];
      handlePointerMove(t.clientX, t.clientY);
    }
  }, { passive: true });

  canvas.addEventListener('touchend', handlePointerUp);

  /* ==========================================================================
     6. ITEM DETAILS VIEW (STATS, KAWAII ART & FLAVOR TEXT)
     ========================================================================== */
  const itemModalBackdrop = document.getElementById('item-modal-backdrop');
  let activeDetailItemId = null;

  function openItemDetails(itemId) {
    const item = PRODUCT_MAP[itemId];
    if (!item) return;
    if (!state.unlockedPacks.includes(item.packId)) {
      showToast(`Unlock ${item.packName} to reveal its items!`);
      return;
    }
    audio.init();
    audio.sfxPop();
    activeDetailItemId = itemId;

    const isUnlocked = state.unlockedPacks.includes(item.packId);
    const badgeEl = document.getElementById('detail-pack-badge');
    badgeEl.textContent = item.packName;
    badgeEl.style.background = item.packBg;
    badgeEl.style.color = item.packColor;

    document.getElementById('detail-art-stage').innerHTML = window.PastelArt.getSvg(item);
    document.getElementById('detail-item-name').textContent = item.name;
    document.getElementById('detail-item-origin').textContent = item.origin || 'Small-Batch Artisanal Goods';
    document.getElementById('detail-item-flavor').textContent = `"${item.flavor}"`;

    const currentPrice = getProductPrice(item);
    const profit = currentPrice - item.cost;
    const marginPct = currentPrice > 0 ? Math.round((profit / currentPrice) * 100) : 0;
    const backroomQty = state.warehouse[item.id] || 0;
    const onShelvesQty = state.shelves
      .filter(s => s.productId === item.id)
      .reduce((sum, s) => sum + s.stock, 0);
    const soldQty = state.soldCounts[item.id] || 0;

    const fixtureNames = {
      rack: 'Bakery / Pantry Rack',
      produce: 'Orchard Crate Bin',
      fridge: 'Chilled Glass Case',
      deli: 'Gourmet Deli Counter'
    };

    document.getElementById('detail-stat-cost').textContent = `$${item.cost.toFixed(2)}`;
    const detailPriceEl = document.getElementById('detail-stat-price');
    detailPriceEl.innerHTML = `
      <span style="display:inline-flex; align-items:center; gap:4px;">
        <button type="button" id="detail-price-dec" style="border:1px solid #D5CFC4; background:#F8F5F0; border-radius:6px; padding:1px 6px; font-weight:700; cursor:pointer;">-</button>
        <span>$${currentPrice.toFixed(2)}</span>
        <button type="button" id="detail-price-inc" style="border:1px solid #D5CFC4; background:#F8F5F0; border-radius:6px; padding:1px 6px; font-weight:700; cursor:pointer;">+</button>
      </span>
    `;
    detailPriceEl.querySelector('#detail-price-dec').addEventListener('click', () => {
      setProductPrice(item.id, Math.max(0.5, currentPrice - 0.5));
      saveGameToCookies(true);
      openItemDetails(item.id);
      if (selectedShelfId) refreshInspector();
      if (currentTab === 'stock') renderPacksTab();
    });
    detailPriceEl.querySelector('#detail-price-inc').addEventListener('click', () => {
      setProductPrice(item.id, currentPrice + 0.5);
      saveGameToCookies(true);
      openItemDetails(item.id);
      if (selectedShelfId) refreshInspector();
      if (currentTab === 'stock') renderPacksTab();
    });
    document.getElementById('detail-stat-profit').textContent = `${profit >= 0 ? '+' : ''}$${profit.toFixed(2)} (${marginPct}%)`;
    document.getElementById('detail-stat-stock').textContent = `${onShelvesQty + backroomQty} (${onShelvesQty} floor)`;
    document.getElementById('detail-stat-fixture').textContent = fixtureNames[item.shelfType] || 'Display Shelf';
    document.getElementById('detail-stat-sold').textContent = `${soldQty} sold`;

    const orderBtn = document.getElementById('detail-order-btn');
    const crateCost = getCrateCost(item);
    if (!isUnlocked) {
      orderBtn.textContent = `Locked (${item.packName})`;
      orderBtn.disabled = true;
    } else {
      orderBtn.textContent = `Order Crate +12 ($${crateCost.toFixed(0)})`;
      orderBtn.disabled = state.money < crateCost;
    }

    itemModalBackdrop.classList.add('open');
  }

  function closeItemDetails() {
    activeDetailItemId = null;
    itemModalBackdrop.classList.remove('open');
  }

  document.getElementById('detail-close-btn').addEventListener('click', closeItemDetails);
  document.getElementById('detail-done-btn').addEventListener('click', closeItemDetails);
  itemModalBackdrop.addEventListener('click', (e) => {
    if (e.target === itemModalBackdrop) closeItemDetails();
  });

  document.getElementById('detail-order-btn').addEventListener('click', () => {
    if (!activeDetailItemId) return;
    const item = PRODUCT_MAP[activeDetailItemId];
    if (!item || !state.unlockedPacks.includes(item.packId)) return;
    const crateCost = getCrateCost(item);
    if (state.money < crateCost) return;

    audio.init();
    state.money = +(state.money - crateCost).toFixed(2);
    state.warehouse[item.id] = (state.warehouse[item.id] || 0) + 12;
    audio.sfxPop();
    updateHUD();
    openItemDetails(item.id);
    if (selectedShelfId) refreshInspector();
    if (currentTab === 'stock') renderPacksTab();
    saveGameToCookies(true);
    showToast(`Ordered 12 × ${item.name}`);
  });

  /* ==========================================================================
     7. SHELF RESTOCKING & INSPECTOR UI
     ========================================================================== */
  function getPackId(pack, fallbackIdx = 0) {
    return pack.id ?? pack.packId ?? (pack.name ? pack.name.toLowerCase().replace(/[^a-z0-9]+/g, '_') : `pack_${fallbackIdx}`);
  }

  function getUnlockedProducts() {
    const list = [];
    PACKS.forEach((pack, idx) => {
      const pid = getPackId(pack, idx);
      if (state.unlockedPacks.includes(pid) && Array.isArray(pack.items)) {
        list.push(...pack.items);
      }
    });
    return list;
  }

  function restockSingleShelf(shelf, silent = false) {
    const cap = getShelfCapacity();
    const needed = cap - shelf.stock;
    if (needed <= 0) return 0;

    const available = state.warehouse[shelf.productId] || 0;
    if (available <= 0) {
      if (!silent) showToast('Backroom out of stock! Order crates in Grocery Packs.');
      return 0;
    }

    const transfer = Math.min(needed, available);
    shelf.stock += transfer;
    state.warehouse[shelf.productId] -= transfer;
    return transfer;
  }

  function restockAllShelves() {
    audio.init();
    let totalMoved = 0;
    for (const shelf of state.shelves) {
      totalMoved += restockSingleShelf(shelf, true);
    }
    if (totalMoved > 0) {
      audio.sfxPop();
      showToast(`Restocked ${totalMoved} items from backroom`);
      refreshInspector();
      saveGameToCookies(true);
    } else {
      showToast('Shelves full or backroom empty');
    }
  }

  const inspectorEl = document.getElementById('shelf-inspector');
  const inspectorTitleEl = document.getElementById('inspector-shelf-title');
  const inspectorStockEl = document.getElementById('inspector-stock-text');
  const inspectorWarehouseEl = document.getElementById('inspector-warehouse-text');
  const inspectorProductsEl = document.getElementById('inspector-products');

  function ensurePriceEditorUI() {
    let box = document.getElementById('inspector-price-editor');
    if (box) return box;
    box = document.createElement('div');
    box.id = 'inspector-price-editor';
    box.style.cssText = 'margin:8px 0 10px; padding:8px 10px; background:#F8F5F0; border:1px solid #E5DDD0; border-radius:12px; display:flex; flex-direction:column; gap:6px;';
    box.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; gap:6px;">
        <span style="font-size:12px; font-weight:700; color:#4E4640;">Shelf Price</span>
        <div style="display:inline-flex; align-items:center; gap:4px;">
          <button type="button" id="price-step-down" style="border:1px solid #D5CFC4; background:#FFFDF9; color:#4E4640; border-radius:7px; padding:2px 8px; font-weight:700; cursor:pointer;">-</button>
          <span style="font-size:12px; font-weight:700; color:#4E4640;">$</span>
          <input type="number" id="inspector-price-input" step="0.25" min="0.50" style="width:62px; padding:3px 5px; border:1px solid #D5CFC4; border-radius:7px; background:#FFFDF9; color:#3E3A37; font-size:12px; font-weight:700; text-align:right;">
          <button type="button" id="price-step-up" style="border:1px solid #D5CFC4; background:#FFFDF9; color:#4E4640; border-radius:7px; padding:2px 8px; font-weight:700; cursor:pointer;">+</button>
          <button type="button" id="price-reset-btn" title="Reset to default retail price" style="border:1px solid #D5CFC4; background:#EFECE6; color:#6E6761; border-radius:7px; padding:2px 6px; font-size:11px; font-weight:700; cursor:pointer;">Reset</button>
        </div>
      </div>
      <div id="inspector-price-feedback" style="font-size:11px; color:#6E6761; display:flex; justify-content:space-between;"></div>
    `;
    inspectorProductsEl.parentNode.insertBefore(box, inspectorProductsEl);

    const applyNewPrice = (val) => {
      const shelf = state.shelves.find(s => s.id === selectedShelfId);
      if (!shelf || !shelf.productId) return;
      setProductPrice(shelf.productId, val);
      audio.sfxPop();
      saveGameToCookies(true);
      refreshInspector();
      if (currentTab === 'stock') renderPacksTab();
    };

    box.querySelector('#price-step-down').addEventListener('click', () => {
      const shelf = state.shelves.find(s => s.id === selectedShelfId);
      if (!shelf) return;
      const cur = getProductPrice(shelf.productId);
      applyNewPrice(Math.max(0.5, cur - 0.5));
    });

    box.querySelector('#price-step-up').addEventListener('click', () => {
      const shelf = state.shelves.find(s => s.id === selectedShelfId);
      if (!shelf) return;
      const cur = getProductPrice(shelf.productId);
      applyNewPrice(cur + 0.5);
    });

    box.querySelector('#price-reset-btn').addEventListener('click', () => {
      const shelf = state.shelves.find(s => s.id === selectedShelfId);
      const prod = shelf && PRODUCT_MAP[shelf.productId];
      if (!prod) return;
      applyNewPrice(prod.price);
    });

    box.querySelector('#inspector-price-input').addEventListener('change', (e) => {
      applyNewPrice(e.target.value);
    });

    return box;
  }

  function refreshInspector() {
    inspectorEl.classList.add('visible');

    const shelf = state.shelves.find(s => s.id === selectedShelfId);
    const actionsEl = inspectorEl.querySelector('.inspector-actions');

    if (!shelf) {
      inspectorTitleEl.textContent = 'No Shelf Selected';
      inspectorStockEl.textContent = 'Click any shelf on the floor';
      inspectorWarehouseEl.textContent = '';
      const priceBox = ensurePriceEditorUI();
      priceBox.style.display = 'none';
      inspectorProductsEl.innerHTML = '';
      if (actionsEl) actionsEl.style.display = 'none';
      return;
    }

    if (actionsEl) actionsEl.style.display = 'flex';

    const cap = getShelfCapacity();
    const currentProd = PRODUCT_MAP[shelf.productId];
    const backroomCount = state.warehouse[shelf.productId] || 0;

    inspectorTitleEl.textContent = `Shelf #${shelf.id} · ${currentProd ? currentProd.name : 'Empty'}`;
    inspectorStockEl.textContent = `On Shelf: ${shelf.stock} / ${cap}`;
    inspectorWarehouseEl.textContent = `Backroom: ${backroomCount}`;

    const priceBox = ensurePriceEditorUI();
    if (currentProd) {
      priceBox.style.display = 'flex';
      const curPrice = getProductPrice(currentProd);
      const inputEl = priceBox.querySelector('#inspector-price-input');
      if (document.activeElement !== inputEl) {
        inputEl.value = curPrice.toFixed(2);
      }
      const balkPct = Math.round(getOverpriceChance(currentProd) * 100);
      const moodLabel = balkPct === 0
        ? (curPrice < currentProd.price ? 'Bargain Deal · High Demand' : 'Fair Price · Happy Shoppers')
        : `Pricey · ${balkPct}% Chance to Balk`;
      const moodColor = balkPct === 0 ? activeSeasonPalette.dark : (balkPct >= 45 ? '#C96B66' : '#B88450');
      priceBox.querySelector('#inspector-price-feedback').innerHTML = `
        <span>Cost: $${Number(currentProd.cost).toFixed(2)} (Rec: $${Number(currentProd.price).toFixed(2)})</span>
        <span style="font-weight:700; color:${moodColor};">${moodLabel}</span>
      `;
    } else {
      priceBox.style.display = 'none';
    }

    inspectorProductsEl.innerHTML = '';
    const unlockedPacks = PACKS.filter((p, idx) => state.unlockedPacks.includes(getPackId(p, idx)));

    unlockedPacks.forEach((pack, idx) => {
      const pid = getPackId(pack, idx);
      const packItems = Array.isArray(pack.items) ? pack.items : [];
      const isCollapsed = collapsedInspectorPacks.has(pid);
      const group = document.createElement('div');
      group.className = `inspector-pack-group${isCollapsed ? ' collapsed' : ''}`;

      const headerBtn = document.createElement('button');
      headerBtn.type = 'button';
      headerBtn.className = 'inspector-pack-header';
      headerBtn.innerHTML = `
        <span style="display:inline-flex; align-items:center; gap:6px;">
          <span style="width:8px; height:8px; border-radius:50%; background:${pack.color || activeSeasonPalette.main};"></span>
          <span>${pack.name || 'Pack'}</span>
        </span>
        <span class="chevron-icon">▼</span>
      `;
      headerBtn.addEventListener('click', () => {
        if (collapsedInspectorPacks.has(pid)) {
          collapsedInspectorPacks.delete(pid);
        } else {
          collapsedInspectorPacks.add(pid);
        }
        refreshInspector();
      });

      const itemsWrap = document.createElement('div');
      itemsWrap.className = 'inspector-pack-items';

      for (const item of packItems) {
        const row = document.createElement('div');
        row.className = `picker-item ${item.id === shelf.productId ? 'active' : ''}`;
        const wh = state.warehouse[item.id] || 0;
        const price = getProductPrice(item);
        row.innerHTML = `
          <div class="picker-art-thumb">${window.PastelArt.getSvg(item)}</div>
          <div class="picker-item-info">
            <span class="picker-item-name">${item.name}</span>
            <span class="picker-item-meta">$${price.toFixed(1)} · ${wh}</span>
          </div>
          <button type="button" class="picker-info-btn" data-info-id="${item.id}" title="View Stats & Flavor Text">i</button>
        `;

        row.addEventListener('click', (e) => {
          if (e.target.closest('.picker-info-btn')) {
            e.stopPropagation();
            openItemDetails(item.id);
            return;
          }
          if (shelf.productId !== item.id) {
            if (shelf.stock > 0 && shelf.productId) {
              state.warehouse[shelf.productId] = (state.warehouse[shelf.productId] || 0) + shelf.stock;
              shelf.stock = 0;
            }
            shelf.productId = item.id;
            restockSingleShelf(shelf, true);
            audio.sfxPop();
            refreshInspector();
            saveGameToCookies(true);
          }
        });
        itemsWrap.appendChild(row);
      }

      group.appendChild(headerBtn);
      group.appendChild(itemsWrap);
      inspectorProductsEl.appendChild(group);
    });
  }

  function closeInspector() {
    selectedShelfId = null;
    refreshInspector();
  }

  document.getElementById('inspector-details-btn').addEventListener('click', () => {
    const shelf = state.shelves.find(s => s.id === selectedShelfId);
    if (shelf && shelf.productId) {
      openItemDetails(shelf.productId);
    }
  });

  document.getElementById('inspector-close').addEventListener('click', closeInspector);

  document.getElementById('inspector-restock-btn').addEventListener('click', () => {
    audio.init();
    const shelf = state.shelves.find(s => s.id === selectedShelfId);
    if (!shelf) return;
    const moved = restockSingleShelf(shelf, false);
    if (moved > 0) {
      audio.sfxPop();
      refreshInspector();
      saveGameToCookies(true);
    }
  });

  document.getElementById('inspector-remove-btn').addEventListener('click', () => {
    audio.init();
    const idx = state.shelves.findIndex(s => s.id === selectedShelfId);
    if (idx === -1) return;
    if (state.shelves.length <= 1) {
      showToast('Keep at least one display shelf in your shop');
      return;
    }
    const [removed] = state.shelves.splice(idx, 1);
    if (removed.stock > 0 && removed.productId) {
      state.warehouse[removed.productId] = (state.warehouse[removed.productId] || 0) + removed.stock;
    }
    state.money = +(state.money + 20).toFixed(2);
    closeInspector();
    updateHUD();
    audio.sfxPop();
    saveGameToCookies(true);
    showToast('Shelf removed (+$20.00 refund)');
  });

  /* ==========================================================================
     8. TAB PANELS: GROCERY PACKS & STORE UPGRADES
     ========================================================================== */
  function getPackUnlockCost(pack) {
    const raw = pack.unlockCost ?? pack.cost ?? pack.price ?? pack.unlockPrice ?? 20;
    if (typeof raw === 'number' && !Number.isNaN(raw)) return raw;
    const parsed = parseFloat(String(raw).replace(/[^0-9.]/g, ''));
    return Number.isFinite(parsed) ? parsed : 20;
  }

  function renderPacksTab() {
    const grid = document.getElementById('packs-grid');
    grid.innerHTML = '';

    const activeSeason = getActiveSeason();

    const visiblePacks = PACKS
      .map((pack, idx) => ({ pack, pid: getPackId(pack, idx) }))
      .filter(({ pack, pid }) => {
        if (!pack.seasonal) return true;
        return state.unlockedPacks.includes(pid) || pack.seasonal === activeSeason;
      });

    for (const { pack, pid } of visiblePacks) {
      const unlocked = state.unlockedPacks.includes(pid);
      const isCollapsed = unlocked && collapsedCatalogPacks.has(pid);
      const unlockCost = getPackUnlockCost(pack);
      const packItems = Array.isArray(pack.items) ? pack.items : [];
      const card = document.createElement('div');
      card.className = `pack-card${isCollapsed ? ' collapsed' : ''}${!unlocked ? ' pack-locked' : ''}`;

      const topHtml = `
        <div>
          <div class="pack-header">
            <span class="pack-badge" style="background:${pack.bg || '#EFECE6'}; color:${pack.color || '#3E3A37'};">
              ${unlocked ? `Unlocked · ${packItems.length} Items` : `Unlock: $${unlockCost}`}
            </span>
            <div style="display:flex; align-items:center; gap:6px;">
              ${unlocked ? `
                <span style="font-size:11px; color:var(--sage-dark); font-weight:700;">Active</span>
                <button type="button" class="pack-toggle-btn" data-toggle-pack="${pid}">
                  <span>${isCollapsed ? 'Show' : 'Hide'}</span>
                  <span class="chevron-icon">▼</span>
                </button>
              ` : `
                <span style="font-size:11px; color:var(--ink-soft); font-weight:700;">${pack.seasonal ? 'Limited Seasonal Pack' : 'Mystery Pack'}</span>
              `}
            </div>
          </div>
          <div class="pack-title">${pack.name || 'Specialty Pack'}</div>
          <div class="pack-desc">${pack.desc || ''}</div>
        </div>
      `;

      card.innerHTML = topHtml;

      if (unlocked) {
        const listEl = document.createElement('div');
        listEl.className = 'pack-items-list';

        for (const item of packItems) {
          const crateCost = getCrateCost(item);
          const inStock = state.warehouse[item.id] || 0;
          const price = getProductPrice(item);
          const row = document.createElement('div');
          row.className = 'stock-row';
          row.innerHTML = `
            <div class="stock-left" data-detail="${item.id}" title="Click for kawaii art, stats & flavor text">
              <div class="stock-art-box">${window.PastelArt.getSvg(item)}</div>
              <div>
                <div class="stock-name">
                  <span>${item.name}</span>
                  <span class="stock-detail-hint">ⓘ</span>
                </div>
                <div class="stock-sub">Sell $${price.toFixed(2)} · Backroom: <strong>${inStock}</strong></div>
              </div>
            </div>
            <button type="button" class="btn btn-soft btn-sm" style="flex-shrink:0; white-space:nowrap;" data-order="${item.id}" ${state.money < crateCost ? 'disabled' : ''}>
              +12 ($${crateCost.toFixed(0)})
            </button>
          `;
          listEl.appendChild(row);
        }

        card.appendChild(listEl);
      } else {
        const mysteryBox = document.createElement('div');
        mysteryBox.className = 'mystery-pack-box';
        mysteryBox.innerHTML = `
          <div class="mystery-pack-icon">?</div>
          <div class="mystery-pack-title">${packItems.length} Hidden Specialty Goods</div>
          <div class="mystery-pack-sub">Unlock this pack to reveal its catalog items and receive +6 starter stock of each.</div>
        `;
        card.appendChild(mysteryBox);

        const unlockBtn = document.createElement('button');
        unlockBtn.type = 'button';
        unlockBtn.className = 'btn btn-primary';
        unlockBtn.textContent = `Unlock ${pack.name || 'Pack'} ($${unlockCost})`;
        unlockBtn.disabled = state.money < unlockCost;
        unlockBtn.addEventListener('click', () => {
          audio.init();
          if (state.money < unlockCost) return;
          state.money = +(state.money - unlockCost).toFixed(2);
          if (!state.unlockedPacks.includes(pid)) {
            state.unlockedPacks.push(pid);
          }
          for (const item of packItems) {
            if (item && item.id) {
              state.warehouse[item.id] = (state.warehouse[item.id] || 0) + 6;
            }
          }
          audio.sfxUnlock();
          updateHUD();
          renderPacksTab();
          checkNewlyAffordablePacks();
          saveGameToCookies(true);
          showToast(`Unlocked ${pack.name || 'Pack'}! (+6 starter stock each)`);
        });
        card.appendChild(unlockBtn);
      }

      grid.appendChild(card);
    }

    grid.querySelectorAll('[data-toggle-pack]').forEach(btn => {
      btn.addEventListener('click', () => {
        const packId = btn.getAttribute('data-toggle-pack');
        if (collapsedCatalogPacks.has(packId)) {
          collapsedCatalogPacks.delete(packId);
        } else {
          collapsedCatalogPacks.add(packId);
        }
        renderPacksTab();
      });
    });

    grid.querySelectorAll('[data-detail]').forEach(el => {
      el.addEventListener('click', () => {
        openItemDetails(el.getAttribute('data-detail'));
      });
    });

    grid.querySelectorAll('[data-order]').forEach(btn => {
      btn.addEventListener('click', () => {
        audio.init();
        const itemId = btn.getAttribute('data-order');
        const item = PRODUCT_MAP[itemId];
        if (!item) return;
        const crateCost = getCrateCost(item);
        if (state.money < crateCost) return;
        state.money = +(state.money - crateCost).toFixed(2);
        state.warehouse[itemId] = (state.warehouse[itemId] || 0) + 12;
        audio.sfxPop();
        updateHUD();
        renderPacksTab();
        saveGameToCookies(true);
        showToast(`Ordered 12 × ${item.name}`);
      });
    });

    const toggleAllBtn = document.getElementById('btn-toggle-all-packs');
    if (toggleAllBtn) {
      const unlockedCount = state.unlockedPacks.length;
      const collapsedUnlocked = [...collapsedCatalogPacks].filter(id => state.unlockedPacks.includes(id)).length;
      toggleAllBtn.textContent = (unlockedCount > 0 && collapsedUnlocked === unlockedCount) ? 'Expand All' : 'Collapse All';
    }
  }

  document.getElementById('btn-toggle-all-packs').addEventListener('click', () => {
    const unlockedIds = state.unlockedPacks;
    const allCollapsed = unlockedIds.length > 0 && unlockedIds.every(id => collapsedCatalogPacks.has(id));
    if (allCollapsed) {
      collapsedCatalogPacks.clear();
    } else {
      unlockedIds.forEach(id => collapsedCatalogPacks.add(id));
    }
    renderPacksTab();
  });

  document.getElementById('btn-order-all-low').addEventListener('click', () => {
    audio.init();
    const unlocked = getUnlockedProducts();
    let cratesBought = 0;
    let totalSpent = 0;
    for (const item of unlocked) {
      const crateCost = getCrateCost(item);
      if (state.money >= crateCost) {
        state.money = +(state.money - crateCost).toFixed(2);
        state.warehouse[item.id] = (state.warehouse[item.id] || 0) + 12;
        cratesBought++;
        totalSpent += crateCost;
      }
    }
    if (cratesBought > 0) {
      audio.sfxPop();
      updateHUD();
      renderPacksTab();
      saveGameToCookies(true);
      showToast(`Ordered ${cratesBought} crates (-$${totalSpent.toFixed(0)})`);
    } else {
      showToast('Not enough funds for full crate batch');
    }
  });

  function renderUpgradesTab() {
    const grid = document.getElementById('upgrades-grid');
    grid.innerHTML = '';

    const currentMoney = Number(state.money) || 0;

    const sortedUpgrades = [...UPGRADE_DEFS]
      .map(upg => {
        const lvl = Number(state.upgrades[upg.id]) || 0;
        const isMax = lvl >= upg.maxLevel;
        const base = Number(upg.baseCost ?? upg.cost) || 0;
        const mult = Number(upg.costMult) || 1.5;
        const cost = Math.round(base * Math.pow(mult, lvl));
        return { upg, lvl, isMax, cost };
      })
      .sort((a, b) => {
        if (a.isMax !== b.isMax) return a.isMax ? 1 : -1;
        return a.cost - b.cost;
      });

    for (const { upg, lvl, isMax, cost } of sortedUpgrades) {
      const card = document.createElement('div');
      card.className = 'upgrade-card';
      card.innerHTML = `
        <div>
          <div class="pack-header">
            <span class="pack-badge" style="background:var(--lavender-light); color:#6F6187;">
              Level ${lvl} / ${upg.maxLevel}
            </span>
            <span style="font-size:12px; font-weight:700; color:var(--sage-dark);">
              ${upg.formatEffect(lvl)}
            </span>
          </div>
          <div class="pack-title">${upg.name}</div>
          <div class="pack-desc">${upg.desc}</div>
        </div>
      `;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-primary';
      if (isMax) {
        btn.textContent = 'Max Level Reached';
        btn.disabled = true;
      } else {
        btn.textContent = `Upgrade ($${cost})`;
        btn.disabled = currentMoney < cost;
        btn.addEventListener('click', () => {
          audio.init();
          if ((Number(state.money) || 0) < cost) return;
          const oldDims = getGridDimensions(state.upgrades.floorSize || 0);
          state.money = +((Number(state.money) || 0) - cost).toFixed(2);
          state.upgrades[upg.id] = lvl + 1;

          if (upg.id === 'floorSize') {
            const newDims = getGridDimensions(lvl + 1);
            const dRows = newDims.rows - oldDims.rows;
            if (dRows > 0) {
              for (const s of state.shelves) s.gy += dRows;
              for (const c of customers) {
                c.y += dRows;
                if (typeof c.streetY === 'number') c.streetY += dRows;
                if (typeof c.targetY === 'number') c.targetY += dRows;
              }
              for (const p of particles) p.y += dRows;
            }
          }

          audio.sfxUnlock();
          updateHUD();
          renderUpgradesTab();
          saveGameToCookies(true);
          showToast(`${upg.name} upgraded to Level ${lvl + 1}!`);
        });
      }

      card.appendChild(btn);
      grid.appendChild(card);
    }
  }

  /* ==========================================================================
     9. NAVIGATION, HUD UPDATES & CONFIRMATION MODAL
     ========================================================================== */
  let currentTab = 'floor';

  function switchTab(tabName) {
    audio.init();
    currentTab = tabName;
    audio.setScene(tabName);

    document.querySelectorAll('.nav-tab').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === tabName);
    });

    document.getElementById('floor-view').style.display = tabName === 'floor' ? 'flex' : 'none';
    document.getElementById('tab-stock').classList.toggle('active', tabName === 'stock');
    document.getElementById('tab-upgrades').classList.toggle('active', tabName === 'upgrades');

    if (tabName === 'floor') resizeCanvas();
    if (tabName === 'stock') renderPacksTab();
    if (tabName === 'upgrades') renderUpgradesTab();
  }

  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
  });

  document.querySelectorAll('[data-tool]').forEach(btn => {
    btn.addEventListener('click', () => {
      audio.init();
      activeTool = btn.getAttribute('data-tool');
      document.querySelectorAll('[data-tool]').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
    });
  });

  document.getElementById('btn-restock-all').addEventListener('click', restockAllShelves);

  const audioBtn = document.getElementById('btn-audio');
  const audioLabel = document.getElementById('audio-label');
  audioBtn.addEventListener('click', () => {
    const on = audio.toggle();
    audioBtn.classList.toggle('active', on);
    audioLabel.textContent = on ? 'Music On' : 'Muted';
  });

  document.getElementById('btn-save').addEventListener('click', () => {
    audio.init();
    saveGameToCookies(false);
  });

  // Reusable Confirm Modal
  const modalBackdrop = document.getElementById('modal-backdrop');
  let pendingConfirmAction = null;

  function openConfirmModal(title, desc, confirmLabel, onConfirm) {
    document.getElementById('confirm-modal-title').textContent = title;
    document.getElementById('confirm-modal-desc').textContent = desc;
    document.getElementById('modal-confirm').textContent = confirmLabel;
    pendingConfirmAction = onConfirm;
    modalBackdrop.classList.add('open');
  }

  document.getElementById('btn-reset').addEventListener('click', () => {
    openConfirmModal(
      'Reset Pastel Mart?',
      'This will clear your saved cookie data and start a fresh corner shop with $120.00.',
      'Reset Store',
      () => {
        clearGameCookies();
        state = createDefaultState();
        customers = [];
        particles = [];
        closeInspector();
        updateHUD();
        if (currentTab === 'stock') renderPacksTab();
        if (currentTab === 'upgrades') renderUpgradesTab();
        showToast('Started a fresh Pastel Mart');
      }
    );
  });

  document.getElementById('modal-cancel').addEventListener('click', () => {
    modalBackdrop.classList.remove('open');
    pendingConfirmAction = null;
  });

  document.getElementById('modal-confirm').addEventListener('click', () => {
    modalBackdrop.classList.remove('open');
    if (typeof pendingConfirmAction === 'function') {
      pendingConfirmAction();
    }
    pendingConfirmAction = null;
  });

  function updateHUD() {
    const shopperCount = customers.filter(
      c => c.state !== 'passing' && c.state !== 'leaving'
    ).length;
    document.getElementById('hud-money').textContent = `$${state.money.toFixed(2)}`;
    document.getElementById('hud-revenue').textContent = `Earned: $${Math.floor(state.totalEarned)}`;
    document.getElementById('hud-shoppers').textContent = `${shopperCount} Shopper${shopperCount === 1 ? '' : 's'}`;
    document.getElementById('store-tier-label').textContent = getStoreTierName();
  }

  function checkNewlyAffordablePacks() {
    const activeSeason = getActiveSeason();

    const canUnlock = PACKS.some((p, idx) => {
      const pid = getPackId(p, idx);
      const visible = !p.seasonal || state.unlockedPacks.includes(pid) || p.seasonal === activeSeason;
      return visible && !state.unlockedPacks.includes(pid) && state.money >= getPackUnlockCost(p);
    });
    document.getElementById('badge-new-packs').style.display = canUnlock ? 'inline-block' : 'none';
  }

  let moneyPulseTimeout = null;
  function pulseMoneyPill() {
    const pill = document.getElementById('money-pill');
    pill.classList.add('pulse');
    clearTimeout(moneyPulseTimeout);
    moneyPulseTimeout = setTimeout(() => pill.classList.remove('pulse'), 220);
  }

  let toastTimeout = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => el.classList.remove('show'), 2200);
  }

  /* ==========================================================================
     10. MAIN ANIMATION LOOP & INITIALIZATION
     ========================================================================== */
  let lastTime = performance.now();
  function gameLoop(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (isGameActive) {
      updateSimulation(dt);
      renderCanvas();
    }

    requestAnimationFrame(gameLoop);
  }

  window.addEventListener('resize', () => {
    if (isGameActive) resizeCanvas();
  });

  window.addEventListener('DOMContentLoaded', () => {
    activeSeasonPalette = applySeasonalTheme();

    // Pre-cache all 120 kawaii product sprites for instant canvas rendering
    window.PastelArt.preloadAll(Object.values(PRODUCT_MAP));

    hasSavedSession = loadGameFromCookies();
    initHomescreen();
    updateHUD();
    checkNewlyAffordablePacks();

    // Periodic autosave every 20 seconds while playing
    setInterval(() => {
      if (isGameActive) saveGameToCookies(true);
    }, 20000);

    window.addEventListener('pagehide', () => {
      if (isGameActive) saveGameToCookies(true);
    });

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden' && isGameActive) {
        saveGameToCookies(true);
      }
    });

    lastTime = performance.now();
    requestAnimationFrame(gameLoop);
  });
})();
