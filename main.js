
// ── Phone obfuscation — wired at runtime so crawlers can't harvest ──
document.querySelectorAll('.contact-phone').forEach(el => {
    const p = el.dataset.p;
    if (p) {
        el.href = 'tel:+' + p;
        el.removeAttribute('data-p');
    }
});

let userLat = 51.5074, userLon = -0.1278;
let sunriseTime = null, sunsetTime = null;
let locTimezone = null;
const DIM_BRIGHTNESS = 0.72;

// ── Geolocation ────────────────────────────────────────────
function applyLocation(lat, lon) {
    userLat = lat;
    userLon = lon;
    updateCoordinates(lat, lon);
    updateCityName(lat, lon);
    updateWeather();
    fetchSunTimes(lat, lon);
}

function initLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            pos => applyLocation(pos.coords.latitude, pos.coords.longitude),
            ()  => applyLocation(userLat, userLon), // denied or unavailable, keep London default
            { timeout: 6000 }
        );
    } else {
        applyLocation(userLat, userLon);
    }
}

// ── Accordion helpers ──────────────────────────────────────
function collapseBody(el, bodySelector) {
    const b = el.querySelector(bodySelector);
    const innerSel = bodySelector === '.what-body' ? '.what-body-inner' : '.accordion-body-inner';
    const inner = b.querySelector(innerSel);
    if (inner) { inner.style.opacity = '0'; inner.style.transform = 'translateY(-4px)'; }
    b.style.height = b.scrollHeight + 'px';
    requestAnimationFrame(() => requestAnimationFrame(() => { b.style.height = '0px'; }));
    el.classList.remove('open');
    if (el.tagName === 'BUTTON') el.setAttribute('aria-expanded', 'false');
}

function expandBody(el, bodySelector) {
    const b = el.querySelector(bodySelector);
    const innerSel = bodySelector === '.what-body' ? '.what-body-inner' : '.accordion-body-inner';
    const inner = b.querySelector(innerSel);
    el.classList.add('open');
    if (el.tagName === 'BUTTON') el.setAttribute('aria-expanded', 'true');
    b.style.height = '0px';
    requestAnimationFrame(() => requestAnimationFrame(() => {
        b.style.height = b.scrollHeight + 'px';
        if (inner) { inner.style.opacity = ''; inner.style.transform = ''; }
        b.addEventListener('transitionend', function handler(e) {
            if (e.propertyName !== 'height') return;
            b.style.height = 'auto';
            b.removeEventListener('transitionend', handler);
        });
    }));
}

function toggleWhat(item) {
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.what-item.open').forEach(el => collapseBody(el, '.what-body'));
    if (!isOpen) expandBody(item, '.what-body');
}

function toggleAccordion(header) {
    const item = header.parentElement;
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.accordion-item.open').forEach(el => {
        collapseBody(el, '.accordion-body');
        const btn = el.querySelector('.accordion-header');
        if (btn) btn.setAttribute('aria-expanded', 'false');
    });
    if (!isOpen) {
        expandBody(item, '.accordion-body');
        header.setAttribute('aria-expanded', 'true');
    }
}

// ── Theme toggle ───────────────────────────────────────────
function toggleTheme() {
    const body = document.body;
    const flash = document.getElementById('theme-flash');
    const currentTheme = body.getAttribute('data-theme') || 'dark';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    flash.style.background = newTheme === 'light' ? 'rgba(244,241,235,0.2)' : 'rgba(14,15,11,0.2)';
    flash.classList.add('active');

    // Spin each 'a' with a stagger
    document.querySelectorAll('.spin-a').forEach((el, i) => {
        setTimeout(() => {
            el.classList.remove('spinning');
            void el.offsetWidth;
            el.classList.add('spinning');
            el.addEventListener('animationend', () => el.classList.remove('spinning'), { once: true });
        }, i * 120);
    });

    // Spin the tagline dots (twirl) — staggered between each other
    document.querySelectorAll('.dot').forEach((el, i) => {
        setTimeout(() => {
            el.classList.remove('spinning');
            void el.offsetWidth;
            el.classList.add('spinning');
            el.addEventListener('animationend', () => el.classList.remove('spinning'), { once: true });
        }, i * 150);
    });

    try { localStorage.setItem('theme', newTheme); } catch (e) {}

    setTimeout(() => {
        applyThemeChrome(newTheme);
        setTimeout(() => flash.classList.remove('active'), 400);
    }, 120);
}

// Sets the theme and everything that depends on it (browser colour, label, icon)
function applyThemeChrome(newTheme) {
    const body = document.body;
    body.setAttribute('data-theme', newTheme);
    const tcMeta = document.getElementById('theme-color-meta');
    if (tcMeta) tcMeta.setAttribute('content', newTheme === 'dark' ? '#0e0f0b' : '#f4f1eb');
    const themeText = document.getElementById('theme-text');
    const themeIcon = document.getElementById('theme-icon');
    // The label's translation key is dynamic: it depends on the current
    // theme, not a fixed data-i18n value. Keep data-i18n in sync with the
    // theme and resolve the text through i18next when it is available,
    // falling back to English. This keeps the label in the active language
    // after a theme toggle, and lets a later language switch translate it
    // correctly instead of forcing it back to "Light".
    const themeKey = newTheme === 'dark' ? 'theme_light' : 'theme_dark';
    const themeFallback = newTheme === 'dark' ? 'Light' : 'Dark';
    if (themeText) {
        themeText.setAttribute('data-i18n', themeKey);
        const translated = (window.i18next && window.i18next.isInitialized)
            ? window.i18next.t(themeKey) : null;
        themeText.textContent = (translated && translated !== themeKey) ? translated : themeFallback;
    }
    if (themeIcon) {
        if (newTheme === 'dark') {
            themeIcon.innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
        } else {
            themeIcon.innerHTML = '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>';
        }
    }
}

// Restore a theme chosen on an earlier visit (set early in <body>, synced here)
(function () {
    const t = document.body.getAttribute('data-theme');
    if (t === 'light') applyThemeChrome('light');
})();

// ── Random highlight colour — picked once per visit ────────
(function() {
    const hlPairs = [
        { dark: '#FFC300', light: '#FF4400' },  // originals
        { dark: '#FF7EE2', light: '#FF7EE2' }   // pink
    ];
    let hlIndex = NaN;
    try { hlIndex = parseInt(sessionStorage.getItem('hlIndex'), 10); } catch (e) {}
    if (isNaN(hlIndex) || hlIndex < 0 || hlIndex >= hlPairs.length) {
        hlIndex = Math.floor(Math.random() * hlPairs.length);
        try { sessionStorage.setItem('hlIndex', hlIndex); } catch (e) {}
    }
    const pair = hlPairs[hlIndex];
    document.documentElement.style.setProperty('--hl-dark', pair.dark);
    document.documentElement.style.setProperty('--hl-light', pair.light);
})();


// ── Clock ──────────────────────────────────────────────────

function updateTime() {
    const el = document.getElementById('time');
    if (!el) return;
    let h, m, s;
    if (locTimezone) {
        const parts = new Intl.DateTimeFormat('en-GB', {
            timeZone: locTimezone,
            hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
        }).formatToParts(new Date());
        const get = t => (parts.find(p => p.type === t) || {}).value || '00';
        h = get('hour'); m = get('minute'); s = get('second');
        if (h === '24') h = '00'; // guard against midnight edge case
    } else {
        const n = new Date(), pad = v => String(v).padStart(2, '0');
        h = pad(n.getHours()); m = pad(n.getMinutes()); s = pad(n.getSeconds());
    }
    el.textContent = `${h}:${m}:${s}`;
}

// ── Coordinates display ────────────────────────────────────
function updateCoordinates(lat, lon) {
    const latDir = lat >= 0 ? 'N' : 'S';
    const lonDir = lon >= 0 ? 'E' : 'W';
    const latStr = Math.abs(lat).toFixed(4) + '° ' + latDir;
    const lonStr = Math.abs(lon).toFixed(4) + '° ' + lonDir;
    const el = document.getElementById('coordinates');
    if (el) el.textContent = latStr + ', ' + lonStr;
}

// ── City name (reverse geocode) ────────────────────────────
async function updateCityName(lat, lon) {
    try {
        const r = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`);
        const d = await r.json();
        const name = d.city || d.locality || d.principalSubdivision || d.countryName;
        const el = document.querySelector('[data-i18n="location"]');
        if (el && name) {
            el.textContent = name;
            el.removeAttribute('data-i18n'); // stop language switch resetting it to "London"
        }
    } catch (e) { /* keep existing label on failure */ }
}

// ── Weather ────────────────────────────────────────────────
async function updateWeather() {
    try {
        const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${userLat}&longitude=${userLon}&current=temperature_2m,weather_code&timezone=auto`);
        const d = await r.json();
        if (d.timezone) locTimezone = d.timezone; // e.g. "Europe/Madrid", drives the clock
        document.getElementById('temp').textContent = `${Math.round(d.current.temperature_2m)}°`;
        const wc = d.current.weather_code;
        const wi = document.getElementById('weather-icon');
        wi.setAttribute('stroke', 'currentColor');
        wi.setAttribute('fill', 'none');
        wi.setAttribute('stroke-width', '2');
        wi.setAttribute('stroke-linecap', 'round');
        wi.setAttribute('stroke-linejoin', 'round');
        if (wc === 0)
            wi.innerHTML = '<circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="6.34" y2="6.34"/><line x1="17.66" y1="17.66" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="6.34" y2="17.66"/><line x1="17.66" y1="6.34" x2="19.07" y2="4.93"/>';
        else if (wc <= 3)
            wi.innerHTML = '<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>';
        else if (wc <= 67 || (wc >= 80 && wc <= 82))
            wi.innerHTML = '<line x1="16" y1="13" x2="16" y2="21"/><line x1="8" y1="13" x2="8" y2="21"/><line x1="12" y1="15" x2="12" y2="23"/><path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25"/>';
        else if (wc <= 77 || (wc >= 85 && wc <= 86))
            wi.innerHTML = '<path d="M20 17.58A5 5 0 0 0 18 8h-1.26A8 8 0 1 0 4 16.25"/><line x1="8" y1="16" x2="8.01" y2="16"/><line x1="12" y1="18" x2="12.01" y2="18"/><line x1="16" y1="16" x2="16.01" y2="16"/>';
        else if (wc >= 95)
            wi.innerHTML = '<path d="M19 16.9A5 5 0 0 0 18 7h-1.26a8 8 0 1 0-11.62 9"/><polyline points="13 11 9 17 15 17 11 23"/>';
        else
            wi.innerHTML = '<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>';
    } catch(e) {
        document.getElementById('temp').textContent = '--°';
    }
}

// ── Auto brightness dimming ────────────────────────────────
function parseHHMM(isoStr) {
    const d = new Date(isoStr), today = new Date();
    today.setHours(d.getHours(), d.getMinutes(), d.getSeconds(), 0);
    return today;
}

async function fetchSunTimes(lat, lon) {
    try {
        const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=sunrise,sunset&timezone=auto&forecast_days=1`);
        const data = await res.json();
        sunriseTime = parseHHMM(data.daily.sunrise[0]);
        sunsetTime  = parseHHMM(data.daily.sunset[0]);
        applyAutoBrightness();
    } catch(e) {}
}

function easeInOut(t) {
    t = Math.max(0, Math.min(1, t));
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}

function applyAutoBrightness() {
    if (!sunriseTime || !sunsetTime) return;
    const nowMs  = Date.now();
    const riseMs = sunriseTime.getTime();
    const setMs  = sunsetTime.getTime();
    const W = 45 * 60 * 1000;
    let b = 1.0;
    if (nowMs < riseMs - W || nowMs > setMs + W)
        b = DIM_BRIGHTNESS;
    else if (nowMs >= riseMs - W && nowMs <= riseMs + W)
        b = DIM_BRIGHTNESS + (1 - DIM_BRIGHTNESS) * easeInOut((nowMs - (riseMs - W)) / (2 * W));
    else if (nowMs >= setMs - W && nowMs <= setMs + W)
        b = 1 - (1 - DIM_BRIGHTNESS) * easeInOut((nowMs - (setMs - W)) / (2 * W));
    const dl = document.getElementById('dim-layer');
    if (dl) dl.style.opacity = (1 - b).toFixed(3);
    updateDimIndicator(b, nowMs < riseMs || nowMs > setMs);
}

function updateDimIndicator(b, isNight) {
    const el   = document.getElementById('dim-indicator');
    const icon = document.getElementById('dim-icon');
    const pct  = document.getElementById('dim-pct');
    if (!el || !icon || !pct) return;
    if (b < 0.99) {
        pct.textContent = `${Math.round(b * 100)}%`;
        icon.innerHTML = isNight
            ? '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'
            : '<path d="M17 18a5 5 0 0 0-10 0"/><line x1="12" y1="9" x2="12" y2="2"/><line x1="4.22" y1="10.22" x2="5.64" y2="11.64"/><line x1="1" y1="18" x2="3" y2="18"/><line x1="21" y1="18" x2="23" y2="18"/><line x1="18.36" y1="11.64" x2="19.78" y2="10.22"/>';
        el.style.opacity = '1';
    } else {
        el.style.opacity = '0';
    }
}

// ── Dim indicator over the footer ─────────────────────────
// The indicator sits bottom right, where the footer's postmark is, so it is
// hidden while the footer is behind it.
(function () {
    var footer = document.querySelector('footer');
    var dim = document.getElementById('dim-indicator');
    if (!footer || !dim) return;
    function check() {
        var r = dim.getBoundingClientRect();
        dim.classList.toggle('on-footer', footer.getBoundingClientRect().top < r.top + r.height / 2);
    }
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    check();
})();

// ── Scroll to top visibility ───────────────────────────────
const scrollTopBtn = document.getElementById('scroll-top');
window.addEventListener('scroll', () => {
    if (window.scrollY > 400) scrollTopBtn.classList.add('visible');
    else scrollTopBtn.classList.remove('visible');
}, { passive: true });

// ── Init ───────────────────────────────────────────────────
function init() {
    updateTime();
    setInterval(updateTime, 1000);
    setInterval(updateWeather, 600000);
    setInterval(applyAutoBrightness, 60000);
    initLocation();
}

// ── Cert drag-to-scroll ───────────────────────────────────
const certScroll = document.querySelector('.cert-scroll-container');
if (certScroll) {
    let isDown = false, startX, scrollLeft;
    certScroll.addEventListener('mousedown', e => {
        isDown = true;
        startX = e.pageX - certScroll.offsetLeft;
        scrollLeft = certScroll.scrollLeft;
    });
    certScroll.addEventListener('mouseleave', () => isDown = false);
    certScroll.addEventListener('mouseup', () => isDown = false);
    certScroll.addEventListener('mousemove', e => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - certScroll.offsetLeft;
        certScroll.scrollLeft = scrollLeft - (x - startX);
    });
}

init();

// ── Writing mind-map — radial layout with SVG lines ──────
(function() {
    const hub    = document.getElementById('mindmapHub');
    const inner  = document.getElementById('mindmapInner');
    const svg    = document.getElementById('mindmapLines');
    if (!hub || !inner || !svg) return;

    const nodes  = inner.querySelectorAll('.mindmap-node');

    /* ── Draw SVG lines from hub-circle-edge → node-pill-edge ──
       When nodes are scale(0), getBoundingClientRect collapses
       the element to its centre point (transform-origin:50% 50%).
       So nRect.left / top == the node's centre in viewport space.
       offsetWidth / offsetHeight give layout size, unaffected by
       the CSS transform, so we can compute edge offsets correctly. */
    function buildLines() {
        svg.innerHTML = '';
        accentClearAll();
        const cRect = inner.getBoundingClientRect();
        const hRect = hub.getBoundingClientRect();

        // Hub centre + radius
        const hx = hRect.left + hRect.width  / 2 - cRect.left;
        const hy = hRect.top  + hRect.height / 2 - cRect.top;
        const hr = hRect.width / 2;

        const isOpen = inner.classList.contains('is-open');
        const GAP    = 7; // px gap so line never overlaps border

        // Below 768px the cards stack two-per-row above and below the
        // hub rather than fanning out in a ring, so straight radial
        // lines cross each other. On mobile we route elbow connectors
        // off a shared central spine instead (see the mobile branch).
        const mobile = window.matchMedia('(max-width: 768px)').matches;

        nodes.forEach((node, i) => {
            const nRect = node.getBoundingClientRect();

            // Node centre — when scale(0) rect collapses to centre point
            const nx = isOpen
                ? nRect.left + nRect.width  / 2 - cRect.left
                : nRect.left - cRect.left;
            const ny = isOpen
                ? nRect.top  + nRect.height / 2 - cRect.top
                : nRect.top  - cRect.top;

            // Pill half-dimensions (offsetWidth/Height ignore CSS transforms)
            const hw2 = node.offsetWidth  / 2;
            const hh2 = node.offsetHeight / 2;

            let el, drawLen;

            if (mobile) {
                // ── Mobile: elbow connector off a central spine ──
                // Vertical trunk on the hub's centre axis up/down to the
                // card's row, then a short horizontal tick into the card's
                // inner edge. Every trunk shares x = hx, so they overlap
                // into one clean spine and no two connectors ever cross.
                const above  = ny < hy;
                const trunkY = above ? (hy - hr - GAP) : (hy + hr + GAP);
                const dxc    = nx - hx;
                let pts;

                if (Math.abs(dxc) < 12) {
                    // Centred card (e.g. the bottom one) — straight along the spine
                    const edgeY = above ? (ny + hh2 + GAP) : (ny - hh2 - GAP);
                    pts = `${hx.toFixed(1)},${trunkY.toFixed(1)} ${hx.toFixed(1)},${edgeY.toFixed(1)}`;
                    drawLen = Math.abs(edgeY - trunkY);
                } else {
                    // Side card — trunk to its row, then tick to the inner edge
                    const innerX = dxc < 0 ? (nx + hw2) : (nx - hw2);
                    pts = `${hx.toFixed(1)},${trunkY.toFixed(1)} ` +
                          `${hx.toFixed(1)},${ny.toFixed(1)} ` +
                          `${innerX.toFixed(1)},${ny.toFixed(1)}`;
                    drawLen = Math.abs(ny - trunkY) + Math.abs(innerX - hx);
                }

                el = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
                el.setAttribute('class', 'mm-line');
                el.setAttribute('points', pts);
            } else {
                // ── Desktop: straight radial line, hub edge → pill edge ──
                const dx  = nx - hx;
                const dy  = ny - hy;
                const len = Math.hypot(dx, dy);
                if (len < 1) return;

                // Start point: just outside the hub circle
                const x1 = hx + (hr + GAP) * dx / len;
                const y1 = hy + (hr + GAP) * dy / len;

                // End point: on the nearest edge of the pill. Parametrise
                // from node centre toward hub; smallest t hits the closest face.
                let t = Infinity;
                if (Math.abs(dx) > 0.001) t = Math.min(t, hw2 * len / Math.abs(dx));
                if (Math.abs(dy) > 0.001) t = Math.min(t, hh2 * len / Math.abs(dy));

                // Step back GAP px toward the hub so the line stops just
                // short of the card border, mirroring the hub end.
                const x2 = nx - (t + GAP) * dx / len;
                const y2 = ny - (t + GAP) * dy / len;

                drawLen = Math.hypot(x2 - x1, y2 - y1);

                el = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                el.setAttribute('class', 'mm-line');
                el.setAttribute('x1', x1.toFixed(1));
                el.setAttribute('y1', y1.toFixed(1));
                el.setAttribute('x2', x2.toFixed(1));
                el.setAttribute('y2', y2.toFixed(1));
            }

            const dl = drawLen.toFixed(1);
            el.setAttribute('stroke-dasharray',  dl);
            // If the map is already open (e.g. rebuild triggered by a
            // mobile address-bar resize on touch), keep the line drawn
            // instead of resetting it back to hidden.
            el.setAttribute('stroke-dashoffset', isOpen ? '0' : dl);
            el.dataset.len = dl;
            el.dataset.idx = String(i);   // stable id — survives reordering
            svg.appendChild(el);
        });
    }

    /* Debounced resize rebuild */
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(buildLines, 120);
    }, { passive: true });

    /* Rebuild whenever a card changes size without the window
       resizing: switching language rewraps the titles, which changes
       card heights and shifts the grid, and a late web font does the
       same. Without this the lines keep pointing at the old layout.
       ResizeObserver ignores CSS transforms, so the pop-in animation
       never triggers a rebuild. */
    if ('ResizeObserver' in window) {
        let relayoutFrame = 0;
        const relayout = new ResizeObserver(() => {
            cancelAnimationFrame(relayoutFrame);
            relayoutFrame = requestAnimationFrame(() => { armed = -1; buildLines(); });
        });
        nodes.forEach(node => relayout.observe(node));
        relayout.observe(inner);
    }

    /* ── Reveal — fires once, the moment the map scrolls into
       view. The hub is now a plain link straight to the Medium
       profile, so there's no separate open/close interaction to
       gate the cards behind; they simply appear as you scroll to
       them, the same way the rest of the page's content does. */
    let revealed = false;
    function reveal() {
        if (revealed) return;
        revealed = true;

        buildLines();
        inner.classList.add('is-open');

        const svgLines = svg.querySelectorAll('.mm-line');

        nodes.forEach((node, i) => {
            const delay = parseInt(node.dataset.popDelay || 200, 10);
            const dur   = parseInt(node.dataset.popDur   || 480, 10);
            const ease  = node.dataset.popEase || 'cubic-bezier(0.34,1.56,0.64,1)';

            node.style.transition = [
                `opacity  ${dur * 0.55}ms ease ${delay}ms`,
                `transform ${dur}ms ${ease} ${delay}ms`,
                `border-color 0.3s ease`,
                `color        0.3s ease`,
                `box-shadow   0.3s ease`
            ].join(', ');

            /* Animate SVG line — starts a touch after node pops */
            const line = svgLines[i];
            if (line) {
                const lineDelay = delay + 40;
                const lineDur   = Math.round(dur * 0.7);
                line.style.transition = `stroke-dashoffset ${lineDur}ms cubic-bezier(0.4,0,0.2,1) ${lineDelay}ms, stroke 0.3s ease`;
                line.style.strokeDashoffset = '0';
            }
        });
    }

    /* Hover accent on lines + hub glow — card, line, and circle
       light up together so the whole path reads as one element. */
    function accentOn(i) {
        const line = svg.querySelector('.mm-line[data-idx="' + i + '"]');
        if (line) {
            line.classList.add('is-lit');
            // Trunks overlap into one spine and SVG has no z-index, so a
            // lit line hidden under later-drawn neutral trunks looks unlit.
            // Re-append it to paint it on top for as long as it's active.
            svg.appendChild(line);
        }
        hub.classList.add('hub-glow');
        if (nodes[i]) nodes[i].classList.add('is-accent');
    }
    function accentOff(i) {
        const line = svg.querySelector('.mm-line[data-idx="' + i + '"]');
        if (line) line.classList.remove('is-lit');
        hub.classList.remove('hub-glow');
        if (nodes[i]) nodes[i].classList.remove('is-accent');
    }
    /* Reset the whole map at once — for a rebuild, a tab switch, or a
       scroll gesture that should never leave a stray line lit. */
    function accentClearAll() {
        svg.querySelectorAll('.mm-line.is-lit').forEach(l => l.classList.remove('is-lit'));
        hub.classList.remove('hub-glow');
        nodes.forEach(n => n.classList.remove('is-accent'));
    }

    /* Index of the card lit by a first tap on a touch screen (-1 = none) */
    let armed = -1;
    document.addEventListener('touchstart', (e) => {
        if (armed >= 0 && !e.target.closest('.mindmap-node')) { armed = -1; accentClearAll(); }
    }, { passive: true });

    nodes.forEach((node, i) => {
        /* Desktop pointer + keyboard: lit while hovered or focused */
        node.addEventListener('mouseenter', () => accentOn(i));
        node.addEventListener('mouseleave', () => { if (armed !== i) accentOff(i); });
        node.addEventListener('focus',  () => accentOn(i));
        node.addEventListener('blur',   () => { if (armed !== i) accentOff(i); });

        /* Touch: phones have no hover, so the first tap does what hovering
           does on a desktop (card, line and hub light up together and stay
           lit) and a second tap on the same card opens the article.
           A finger that lands on a card and then drags is a scroll, so it
           never lights anything. */
        let sx = 0, sy = 0, moved = false, touched = false;
        node.addEventListener('touchstart', (e) => {
            const t = e.touches[0];
            sx = t.clientX; sy = t.clientY; moved = false; touched = true;
        }, { passive: true });
        node.addEventListener('touchmove', (e) => {
            const t = e.touches[0];
            if (Math.abs(t.clientX - sx) > 10 || Math.abs(t.clientY - sy) > 10) moved = true;
        }, { passive: true });
        node.addEventListener('click', (e) => {
            if (!touched) return;            // mouse or keyboard: open as normal
            touched = false;
            if (moved) { e.preventDefault(); return; }
            if (armed !== i) {               // first tap: preview the path
                e.preventDefault();
                accentClearAll();
                accentOn(i);
                armed = i;
            } else {                         // second tap: open, then reset
                armed = -1;
                setTimeout(accentClearAll, 300);
            }
        });
    });

    /* Coming back to a backgrounded tab (after the Medium link opens)
       should never show a line still lit — clear on the way out. */
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) { armed = -1; accentClearAll(); }
    });
    window.addEventListener('pagehide', accentClearAll, { passive: true });

    /* Build the (hidden) lines once fonts + layout settle, so
       they're ready the instant reveal() fires. */
    if (document.readyState === 'complete') {
        requestAnimationFrame(buildLines);
    } else {
        window.addEventListener('load', () => requestAnimationFrame(buildLines));
    }
    if (window.document.fonts && window.document.fonts.ready) {
        window.document.fonts.ready.then(buildLines).catch(() => {});
    }

    /* Reveal the map the moment it scrolls into view */
    const revealTrigger = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                reveal();
                revealTrigger.disconnect();
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    revealTrigger.observe(inner);
})();


// ── Scroll progress bar ────────────────────────────────────
const progressBar = document.getElementById('scroll-progress');
const topBar = document.querySelector('.top-bar');

function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = pct + '%';

    // Top-bar blur — kick in after a small scroll so hero text never bleeds through
    if (topBar) {
        if (scrollTop > 80) topBar.classList.add('scrolled');
        else topBar.classList.remove('scrolled');
    }
}
window.addEventListener('scroll', updateScrollProgress, { passive: true });

// ── Scroll-reveal (IntersectionObserver) ──────────────────
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ── Section nav dots ──────────────────────────────────────
// Each dot names its section with data-target="#id", so the page order can
// change without touching this code.
const navDots = [...document.querySelectorAll('.nav-dot')];
const sections = navDots.map(d => document.querySelector(d.dataset.target));

navDots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
        if (sections[i]) sections[i].scrollIntoView({ behavior: 'smooth' });
    });
});

// The active dot is the section that crosses the middle of the screen.
// (A visibility threshold fails for sections taller than the screen.)
function updateActiveDot() {
    const mid = window.innerHeight / 2;
    let idx = -1;
    sections.forEach((sec, i) => {
        if (!sec) return;
        const r = sec.getBoundingClientRect();
        if (r.top <= mid && r.bottom > mid) idx = i;
    });
    navDots.forEach((d, i) => {
        const on = i === idx;
        d.classList.toggle('active', on);
        if (on) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
    });
}
let navTick = false;
window.addEventListener('scroll', () => {
    if (navTick) return;
    navTick = true;
    requestAnimationFrame(() => { updateActiveDot(); navTick = false; });
}, { passive: true });
window.addEventListener('resize', updateActiveDot);
updateActiveDot();

// ── Scramble heading animation ─────────────────────────────
(function () {
    const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*?!';

    // Wrap every non-space character in a text node with a span
    function prepareHeading(el) {
        function processNode(node) {
            if (node.nodeType === Node.TEXT_NODE) {
                const text = node.textContent;
                const frag = document.createDocumentFragment();
                for (const ch of text) {
                    if (ch === ' ' || ch === '\n') {
                        frag.appendChild(document.createTextNode(ch));
                    } else {
                        const span = document.createElement('span');
                        span.className = 'scramble-char';
                        span.dataset.final = ch;
                        span.textContent = ch;
                        frag.appendChild(span);
                    }
                }
                node.parentNode.replaceChild(frag, node);
            } else if (node.nodeType === Node.ELEMENT_NODE && node.tagName !== 'BR') {
                [...node.childNodes].forEach(processNode);
            }
        }
        [...el.childNodes].forEach(processNode);
        el.dataset.scrambleReady = '1';
    }

    function triggerScramble(el) {
        // Respect reduced-motion preference — show final chars immediately
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            el.querySelectorAll('.scramble-char').forEach(span => {
                span.textContent = span.dataset.final;
            });
            return;
        }
        const spans = el.querySelectorAll('.scramble-char');
        spans.forEach(span => {
            const finalChar = span.dataset.final;
            // Each letter gets its own random duration between 600–1000ms
            const duration    = 600 + Math.random() * 400;
            const tickRate    = 65 + Math.random() * 45; // 65–110ms per flicker
            const start       = performance.now();

            const id = setInterval(() => {
                const elapsed = performance.now() - start;
                if (elapsed >= duration) {
                    span.textContent = finalChar;
                    clearInterval(id);
                } else {
                    // Very gradual settle — stays chaotic for longer,
                    // then gently drifts toward the real character near the end
                    const progress = elapsed / duration;
                    const settleProbability = Math.pow(progress, 4);
                    if (Math.random() < settleProbability) {
                        span.textContent = finalChar;
                    } else {
                        span.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
                    }
                }
            }, tickRate);
        });
    }

    // Prepare all scramble headings
    document.querySelectorAll('[data-scramble]').forEach(prepareHeading);

    // Expose prepare function so i18next can re-prepare after language change
    window._scramblePrepare = prepareHeading;

    // Fire when heading enters viewport — once only
    const scrambleObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                triggerScramble(entry.target);
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('[data-scramble]').forEach(el => scrambleObserver.observe(el));

    // Expose observer so i18next can re-observe re-prepared headings
    window._scrambleObserver = scrambleObserver;
})();


// ═══════════════════════════════════════════════════════
// KNOK MATRIX — stamp geometric glyphs into .knok-slot
// DOMContentLoaded used because the <template> block sits
// after this <script> tag and isn't parsed until then.
// ═══════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', function () {
    const tmpl = document.getElementById('digit-templates');
    if (!tmpl) return;
    const svgs = Array.from(tmpl.content.querySelectorAll('.art-digit:not(.art-plus)'));
    const plus = tmpl.content.querySelector('.art-plus');
    document.querySelectorAll('.knok-slot').forEach(slot => {
        if (slot.dataset.digit === '+') {
            if (plus) slot.appendChild(plus.cloneNode(true));
            return;
        }
        const d = parseInt(slot.dataset.digit, 10);
        if (!isNaN(d) && svgs[d]) slot.appendChild(svgs[d].cloneNode(true));
    });
});


// ═══════════════════════════════════════════════════════
// TYPOGRAPHY DIGITS — generative word-cloud (light mode)
// Runs after Roboto loads; renders unique digit art into
// every .typo-slot[data-digit] using canvas pixel masking
// + AABB collision detection → SVG clipPath.
// ═══════════════════════════════════════════════════════
(function () {

    /* ── Mobile detection: use lighter tiers, not a bail-out ──
       We still render the word-cloud on mobile — it's the expected
       visual — but we dramatically reduce the work per digit so it
       stays smooth on iOS / Android WKWebView.
       Desktop: 4 tiers, ~197 words, ~10200 tries per digit.
       Mobile:  3 tiers,  ~55 words,  ~2200 tries per digit.      */
    const isMobile = window.innerWidth <= 900 ||
        /Mobi|Android|iPhone|iPad|iPod|Windows Phone/i.test(navigator.userAgent);

    /* ── Geometry ── */
    const VW = 300, VH = 400;
    const CLIP_FS   = Math.round(VH * 0.96);
    const CLIP_X    = VW / 2;
    const CLIP_Y    = VH - 5;
    const CLIP_FONT = `900 ${CLIP_FS}px Roboto, "Arial Black", Arial, sans-serif`;
    const WORD_PADDING   = 1.5;
    const SOFT_THRESHOLD = 0.50;

    /* ── Placement tiers (large anchors → tiny gap-fill) ── */
    const TIERS = isMobile ? [
        /* Mobile-lite: 3 tiers, ~55 words total, ~2200 tries */
        { minFs: 16, maxFs: 26, weight: 700, target: 8,  tries:  600, lineH: 1.10 },
        { minFs: 10, maxFs: 16, weight: 700, target: 22, tries:  900, lineH: 1.12 },
        { minFs:  7, maxFs: 10, weight: 400, target: 25, tries:  700, lineH: 1.15 },
    ] : [
        /* Desktop-full: 4 tiers, ~197 words total */
        { minFs: 18, maxFs: 26, weight: 700, target: 12,  tries:  900, lineH: 1.10 },
        { minFs: 11, maxFs: 18, weight: 700, target: 35,  tries: 1800, lineH: 1.12 },
        { minFs:  7, maxFs: 11, weight: 400, target: 80,  tries: 3500, lineH: 1.15 },
        { minFs:  5, maxFs:  7, weight: 400, target: 70,  tries: 3000, lineH: 1.18 },
    ];

    /* ── Per-digit background tint ── */
    const DIGIT_TINTS = {
        0:'#6DE1D2',1:'#FFC81E',2:'#EA2264',3:'#36ADA3',
        4:'#0046FF',5:'#FF4400',6:'#CB9DF0',7:'#FA8112',
        8:'#6A9C89',9:'#FF6500',
    };

    /* ── Vocabulary pool ── */
    const WORDS = [
        'Shaz Moghaddam','Shaz Moghaddam','Shaz Moghaddam','Shaz Moghaddam',
        'Shaz','Moghaddam',
        'data science','machine learning','deep learning',
        'app development','data analysis','neural network',
        'algorithm','Python','API',
        'AI','ML','NLP','LLM','SQL','CSS','HTML','Git',
        'ETL','GCP','AWS','OOP','GPT','BERT','CI/CD',
        'DevOps','MLOps','AUC','F1','R',
        'JavaScript','TypeScript','React','Node.js','Vue.js',
        'TensorFlow','PyTorch','scikit-learn','pandas','NumPy',
        'Flask','Django','FastAPI','GraphQL','JSON',
        'Scala','Next.js','Svelte','R lang',
        'MongoDB','PostgreSQL','Redis','Hadoop','Spark',
        'Kafka','Tableau','Power BI','big data','data viz',
        'Docker','Kubernetes','Terraform','Azure','cloud','GitHub',
        'transformer','embedding','attention','encoder','decoder',
        'pipeline','training','validation','regression','clustering',
        'gradient','backprop','dropout','epoch','accuracy',
        'precision','recall','overfitting','inference','forecasting',
        'statistics','probability','Bayesian','linear algebra',
        'debugging','testing','refactoring','agile','scrum',
        'microservices','automation',
    ];

    /* ── Colour rules: keyword → CSS class ── */
    const COLOUR_RULES = [
        ['shaz moghaddam','w-crimson'],['moghaddam','w-crimson'],['shaz','w-crimson'],
        ['transformer','w-crimson'],['bert','w-crimson'],['gpt','w-crimson'],['llm','w-crimson'],
        ['data science','w-gold'],['data analysis','w-gold'],['data viz','w-gold'],['epoch','w-gold'],
        ['scikit','w-lavender'],['algorithm','w-lavender'],['regression','w-lavender'],
        ['clustering','w-lavender'],['overfitting','w-lavender'],['validation','w-lavender'],
        ['python','w-blue'],['docker','w-blue'],['kubernetes','w-blue'],['gcp','w-blue'],
        ['azure','w-blue'],['cloud','w-blue'],['github','w-blue'],
        ['javascript','w-amber'],['typescript','w-amber'],['node','w-amber'],['react','w-amber'],
        ['app development','w-amber'],
        ['deep learning','w-vermillion'],['neural network','w-vermillion'],['tensorflow','w-vermillion'],
        ['pytorch','w-vermillion'],['backprop','w-vermillion'],['gradient','w-vermillion'],
        ['sql','w-orange'],['aws','w-orange'],['pipeline','w-orange'],['etl','w-orange'],
        ['kafka','w-orange'],['spark','w-orange'],['hadoop','w-orange'],
        ['nlp','w-aqua'],['gpt','w-aqua'],['embedding','w-aqua'],['attention','w-aqua'],
        ['encoder','w-aqua'],['decoder','w-aqua'],
        ['kubernetes','w-teal'],['ci/cd','w-teal'],['terraform','w-teal'],
        ['pytorch','w-red'],['tensorflow','w-red'],
        ['debugging','w-coral'],['testing','w-coral'],['refactoring','w-coral'],
        ['statistics','w-sage'],['probability','w-sage'],['bayesian','w-sage'],
        ['forecasting','w-sage'],['inference','w-sage'],['f1','w-sage'],['auc','w-sage'],
        ['linear algebra','w-sage'],
        ['devops','w-olive'],['mlops','w-olive'],['microservices','w-olive'],
        ['automation','w-olive'],['agile','w-olive'],['scrum','w-olive'],
        ['html','w-tangerine'],['big data','w-tangerine'],['tableau','w-tangerine'],
        ['power bi','w-tangerine'],
        ['pandas','w-gold-deep'],['numpy','w-gold-deep'],['mongodb','w-gold-deep'],['redis','w-gold-deep'],
        ['scala','w-slate'],['oop','w-slate'],['r','w-slate'],
    ];

    const COLOUR_POOL = [
        'w-gold','w-gold-deep','w-amber','w-vermillion','w-orange','w-red',
        'w-coral','w-tangerine','w-blue','w-slate','w-crimson','w-lavender',
        'w-aqua','w-sage','w-teal','w-olive',
    ];

    /* ── Helpers ── */
    function pickColour(word) {
        const lc = word.toLowerCase();
        for (const [key, cls] of COLOUR_RULES) { if (lc.includes(key)) return cls; }
        return COLOUR_POOL[Math.floor(Math.random() * COLOUR_POOL.length)];
    }
    function rndWord() { return WORDS[Math.floor(Math.random() * WORDS.length)]; }

    /* ── Step 1: pixel mask ── */
    function buildMask(digit) {
        const c = document.createElement('canvas');
        c.width = VW; c.height = VH;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, VH);
        ctx.fillStyle = '#fff';
        ctx.font = CLIP_FONT;
        ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
        ctx.fillText(String(digit), CLIP_X, CLIP_Y);
        return ctx.getImageData(0, 0, VW, VH);
    }

    /* ── Step 2a: two-gate mask test ── */
    function isInsideMask(mask, x, y, w, h) {
        const cx = Math.round(x + w * 0.5), cy = Math.round(y + h * 0.5);
        if (cx < 0 || cx >= VW || cy < 0 || cy >= VH) return false;
        if (mask.data[(cy * VW + cx) * 4] < 128) return false;
        const ROWS = 5, COLS = 5; let inside = 0, total = 0;
        for (let r = 0; r <= ROWS; r++) {
            for (let c = 0; c <= COLS; c++) {
                const px = Math.round(x + w * c / COLS);
                const py = Math.round(y + h * r / ROWS);
                total++;
                if (px < 0 || px >= VW || py < 0 || py >= VH) continue;
                if (mask.data[(py * VW + px) * 4] > 128) inside++;
            }
        }
        return inside / total >= SOFT_THRESHOLD;
    }

    /* ── Step 2b: AABB collision ── */
    function collides(rect, placed) {
        const P = WORD_PADDING;
        return placed.some(p =>
            rect.x < p.x + p.w + P && rect.x + rect.w + P > p.x &&
            rect.y < p.y + p.h + P && rect.y + rect.h + P > p.y
        );
    }

    /* ── Step 3: place words ── */
    function placeWords(mask) {
        const mc = document.createElement('canvas');
        mc.width = VW; mc.height = VH;
        const mCtx = mc.getContext('2d');
        const placed = [], result = [];
        for (const tier of TIERS) {
            const { minFs, maxFs, weight, target, tries, lineH } = tier;
            let count = 0;
            for (let attempt = 0; attempt < tries && count < target; attempt++) {
                const word = rndWord();
                const fs   = minFs + Math.random() * (maxFs - minFs);
                mCtx.font  = `${weight} ${fs}px Roboto, Arial, sans-serif`;
                const tw   = mCtx.measureText(word).width;
                const th   = fs * lineH;
                if (tw < 1) continue;
                const x = 1 + Math.random() * Math.max(1, VW - tw - 2);
                const y = 1 + Math.random() * Math.max(1, VH - th - 2);
                const box = { x, y, w: tw, h: th };
                if (!isInsideMask(mask, x, y, tw, th)) continue;
                if (collides(box, placed)) continue;
                placed.push(box);
                result.push({ word, x, svgY: y + fs * 0.78, fs: fs.toFixed(1), fw: weight, col: pickColour(word) });
                count++;
            }
        }
        return result;
    }

    /* ── Step 4: build SVG ── */
    let _uid = 0;
    function buildSVG(digit, words) {
        const clipId  = `sc-${digit}-${++_uid}`;
        const shimId  = `sg-${clipId}`;
        const shimDel = (Math.random() * 7).toFixed(2);
        const wordEls = words.map(w => {
            const wo  = (0.75 + Math.random() * 0.25).toFixed(2);
            const dur = (4    + Math.random() * 5   ).toFixed(2);
            const del = (Math.random() * 5          ).toFixed(2);
            return `<text class="word ${w.col}" x="${w.x.toFixed(2)}" y="${w.svgY.toFixed(2)}" font-size="${w.fs}" font-weight="${w.fw}" font-family="Roboto,Arial,sans-serif" data-dur="${dur}" style="--wo:${wo};animation:wordLife ${dur}s ${del}s ease-in-out infinite both">${w.word}</text>`;
        }).join('');
        return (
            `<svg viewBox="0 0 ${VW} ${VH}" xmlns="http://www.w3.org/2000/svg" class="digit-svg" role="img" aria-label="Digit ${digit} as word cloud">` +
            `<defs>` +
            `<clipPath id="${clipId}"><text x="${CLIP_X}" y="${CLIP_Y}" font-size="${CLIP_FS}" font-weight="900" text-anchor="middle" font-family="Roboto,'Arial Black',Arial,sans-serif">${digit}</text></clipPath>` +
            `<linearGradient id="${shimId}" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="white" stop-opacity="0"/><stop offset="42%" stop-color="white" stop-opacity="0"/><stop offset="50%" stop-color="white" stop-opacity="0.55"/><stop offset="58%" stop-color="white" stop-opacity="0"/><stop offset="100%" stop-color="white" stop-opacity="0"/></linearGradient>` +
            `</defs>` +
            `<g clip-path="url(#${clipId})">` +
            `<rect x="0" y="0" width="${VW}" height="${VH}" fill="${DIGIT_TINTS[digit]||'#fff'}" opacity="0.07"/>` +
            wordEls +
            `<rect class="shimmer-rect" x="-${VW}" y="0" width="${VW}" height="${VH}" fill="url(#${shimId})" style="animation-delay:${shimDel}s"/>` +
            `</g></svg>`
        );
    }

    /* ── Render after Roboto loads ── */
    document.fonts.ready.then(() => {
        const slots = Array.from(document.querySelectorAll('.typo-slot'));
        function processNext(i) {
            if (i >= slots.length) return;
            const slot = slots[i];
            const d = parseInt(slot.dataset.digit, 10);
            if (!isNaN(d)) {
                const mask  = buildMask(d);
                const words = placeWords(mask);
                slot.innerHTML = buildSVG(d, words);
            }
            // Yield back to browser between each digit to avoid blocking
            const schedule = typeof requestIdleCallback === 'function'
                ? cb => requestIdleCallback(cb, { timeout: 3000 })
                : cb => setTimeout(cb, 0);
            schedule(() => processNext(i + 1));
        }
        processNext(0);
    });

})();


/* ── Stat backdrop chart ─────────────────────────────────── */
/* One bar per quarter since 2022, stacked by what shipped in it, plus a
   running total of projects. Muted greys at rest; hovering (or tapping)
   a number colours the parts of the chart that number counts.
   To correct a date or add something new, edit SHIPPED below. */
(function(){
  var mount = document.getElementById('statBackdrop');
  var bar = mount && mount.parentNode;
  if(!mount || !bar) return;

  // [type, 'YYYY-MM', name]
  // types: plat = platform, build = other build, app, dig = digital product,
  //        pub = publication, cert = certification
  var SHIPPED = [
    ['plat','2025-08','SalaryAxis'], ['plat','2025-11','ClinIQ'], ['plat','2026-03','VoltEdge'],
    ['plat','2026-08','VoltScope'], ['plat','2026-10','LedgerLet'], ['plat','2026-11','PerilMap'],

    ['app','2024-03','Math Adventure'], ['app','2024-05','Bingo Maths'], ['app','2024-09','World Builders'],
    ['app','2025-01','Animated Month Wallpaper'], ['app','2025-02','Animated Weekday Wallpaper'],
    ['app','2025-05','Split Flap World Clock'], ['app','2025-10','SearchWars'],

    ['dig','2025-03','KNOK Matrix / Mono'], ['dig','2025-04','Typography Digits'], ['dig','2025-12','World Map'],
    ['dig','2026-09','Orbs'], ['dig','2026-10','UX Boards'], ['dig','2026-10','Strata Symbol Kit'],
    ['dig','2026-10','Top Universities 2027'], ['dig','2026-10','Bezel'], ['dig','2026-10','Bezel Charts'], ['dig','2026-11','Hunchy'], ['dig','2026-11','Bezel Film'], ['dig','2026-12','Mathling'],
    ['dig','2026-12','Hi-Fi Arcade'], ['dig','2026-12','Bezel Diagram'],
    ['dig','2022-11','Digital product'], ['dig','2023-05','Digital product'], ['dig','2023-11','Digital product'],
    ['dig','2024-01','Digital product'], ['dig','2024-05','Digital product'], ['dig','2024-10','Digital product'],
    ['dig','2024-11','Digital product'], ['dig','2025-02','Digital product'], ['dig','2025-06','Digital product'],
    ['dig','2025-07','Digital product'], ['dig','2025-12','Digital product'], ['dig','2026-03','Digital product'],
    ['dig','2026-10','Digital product'], ['dig','2026-10','Digital product'], ['dig','2026-10','Digital product'],
    ['dig','2026-10','Digital product'], ['dig','2026-11','Digital product'], ['dig','2026-11','Digital product'],

    ['build','2022-04','Build'], ['build','2022-07','Build'], ['build','2022-07','Build'], ['build','2022-09','Build'],
    ['build','2022-10','Build'], ['build','2023-02','Build'], ['build','2023-12','Build'], ['build','2024-05','Build'],
    ['build','2024-10','Build'], ['build','2024-11','Build'], ['build','2024-12','Build'], ['build','2025-04','Build'],
    ['build','2026-06','Build'], ['build','2026-09','Build'], ['build','2026-09','Build'],
    ['build','2026-10','Jobs & the Economy'], ['build','2026-10','Bezel Charts for Python'],
    ['build','2026-10','House Prices & the Economy'], ['build','2026-11','AI & the Economy'],
    ['build','2026-11','Energy & the Economy'],
    ['build','2026-11','World in Charts'], ['build','2026-11','Wall Street in Charts'],
    ['build','2026-12','Website Blueprint'], ['build','2026-12','Dev Decoded'],
    ['build','2026-12','Taste in Charts'], ['build','2026-12','Global Aviation in Charts'],

    ['pub','2024-03','Article'], ['pub','2024-06','The Art of Becoming'], ['pub','2024-09','The Art of Unlearning'],
    ['pub','2025-01','Building Resilience in the Face of Change'], ['pub','2025-05','The Road Is Always Calling'],
    ['pub','2025-05','Article'], ['pub','2025-09','One Ear, Two Kids, and Fifty Pints of Gratitude'],
    ['pub','2025-11','Article'], ['pub','2026-02','Co-Evolving'], ['pub','2026-06','The Weight of Enough'],
    ['pub','2026-11','Article'], ['pub','2026-11','Article'], ['pub','2026-11','Article'],
    ['pub','2026-11','Article'], ['pub','2026-12','Article'],

    ['cert','2023-07','100 Days of Code'], ['cert','2024-01','iOS & Swift Bootcamp'],
    ['cert','2025-06','Data Science Bootcamp'], ['cert','2025-10','The Data Science Course'],
    ['cert','2026-01','50 Blood Donations'], ['cert','2026-04','Google Play Store Listing']
  ];
  var PROJECT_TYPES = ['plat','build','app','dig'];   // what "Projects" counts
  var STACK_ORDER   = ['plat','build','app','dig','pub','cert'];
  var START_YEAR = 2022;

  // which part of the chart each number lights up (matches the CSS)
  var KEY_BY_HREF = {'#projects':'proj','#apps':'app','#digital':'dig','#writing':'pub','#certifications':'cert'};

  var NS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs, parent){
    var e = document.createElementNS(NS, tag);
    for(var k in attrs) e.setAttribute(k, attrs[k]);
    if(parent) parent.appendChild(e);
    return e;
  }

  // bucket into quarters, up to the current quarter
  var now = new Date();
  var nQ = (now.getFullYear() - START_YEAR) * 4 + Math.floor(now.getMonth() / 3) + 1;
  var quarters = [], i;
  for(i = 0; i < nQ; i++) quarters.push([]);
  SHIPPED.forEach(function(row){
    var p = row[1].split('-'), q = (+p[0] - START_YEAR) * 4 + Math.floor((+p[1] - 1) / 3);
    if(q >= 0 && q < nQ) quarters[q].push(row[0]);
  });
  quarters.forEach(function(list){
    list.sort(function(a, b){ return STACK_ORDER.indexOf(a) - STACK_ORDER.indexOf(b); });
  });
  var maxQ = Math.max.apply(null, quarters.map(function(l){ return l.length; })) || 1;
  var totalProjects = SHIPPED.filter(function(r){ return PROJECT_TYPES.indexOf(r[0]) > -1; }).length;

  function spline(pts){
    var d = 'M' + pts[0][0] + ',' + pts[0][1], k;
    for(k = 0; k < pts.length - 1; k++){
      var p0 = pts[k-1] || pts[k], p1 = pts[k], p2 = pts[k+1], p3 = pts[k+2] || p2;
      d += ' C' + (p1[0] + (p2[0] - p0[0]) / 6).toFixed(1) + ',' + (p1[1] + (p2[1] - p0[1]) / 6).toFixed(1) +
           ' ' + (p2[0] - (p3[0] - p1[0]) / 6).toFixed(1) + ',' + (p2[1] - (p3[1] - p1[1]) / 6).toFixed(1) +
           ' ' + p2[0].toFixed(1) + ',' + p2[1].toFixed(1);
    }
    return d;
  }

  var drawn = false;
  function draw(animate){
    var W = mount.clientWidth, H = mount.clientHeight;
    if(W < 50 || H < 50) return;
    var narrow = W < 600;
    var base = H - 22, top = narrow ? 18 : 26, plotH = base - top;
    var bw = W / nQ, gap = Math.max(2, bw * 0.3), iw = bw - gap;
    var unit = (plotH * 0.7) / maxQ;

    var svg = el('svg', {viewBox:'0 0 ' + W + ' ' + H, width:W, height:H, 'aria-hidden':'true', focusable:'false'});
    if(animate) svg.classList.add('sb-play');
    var marks = el('g', {'class':'sb-marks'}, svg);
    el('line', {'class':'sb-rule', x1:0, x2:W, y1:base + .5, y2:base + .5}, svg);

    quarters.forEach(function(list, q){
      var x = q * bw + gap / 2, y = base;
      // Square-root scale: a quarter's stack grows with the square root of its count,
      // so a busy quarter stays tallest without dwarfing the rest. Blocks in a stack
      // share its height equally, so the order and the trend stay honest.
      var unitQ = list.length ? (plotH * 0.7) * Math.sqrt(list.length / maxQ) / list.length : unit;
      list.forEach(function(type){
        var unit = unitQ;
        y -= unit;
        el('rect', {'class':'sb-m sb-grow', 'data-t':type, x:x.toFixed(1), y:(y + 2).toFixed(1),
          width:iw.toFixed(1), height:Math.max(1, unit - 2).toFixed(1), rx:2,
          style:'--d:' + (q * 0.035).toFixed(2) + 's'}, marks);
      });
      if(!list.length) el('rect', {'class':'sb-empty', x:x.toFixed(1), y:base - 2, width:iw.toFixed(1), height:2}, marks);
    });

    // running total of projects, on its own 0..total scale
    var cum = 0, pts = [];
    quarters.forEach(function(list, q){
      list.forEach(function(t){ if(PROJECT_TYPES.indexOf(t) > -1) cum++; });
      pts.push([q * bw + bw / 2, base - (cum / totalProjects) * plotH * 0.96]);
    });
    var line = el('path', {'class':'sb-m sb-total sb-line', 'data-t':'total', d:spline(pts),
      fill:'none', 'stroke-width':narrow ? 2.2 : 3, 'stroke-linecap':'round'}, marks);
    var len = line.getTotalLength ? Math.ceil(line.getTotalLength()) : 2000;
    line.style.setProperty('--len', len);
    var end = pts[pts.length - 1];
    el('circle', {'class':'sb-m sb-total-dot', 'data-t':'total', cx:end[0].toFixed(1), cy:end[1].toFixed(1), r:4}, marks);
    var lab = el('text', {'class':'sb-m sb-endlab', 'data-t':'total', x:(end[0] - 8).toFixed(1), y:(end[1] - 10).toFixed(1), 'text-anchor':'end'}, svg);
    // round down to the nearest 10 so the label matches the stats bar ("50+")
    lab.textContent = (Math.floor(totalProjects / 10) * 10) + '+ projects';

    // year ticks
    for(var yr = START_YEAR; yr * 4 - START_YEAR * 4 < nQ; yr++){
      var xi = (yr - START_YEAR) * 4 * bw;
      el('line', {'class':'sb-rule', x1:xi, x2:xi, y1:base, y2:base + 5}, svg);
      var t = el('text', {'class':'sb-axis', x:xi + 3, y:base + 15}, svg);
      t.textContent = yr;
    }

    mount.replaceChildren(svg);
    drawn = true;
  }

  // draw (with the grow-in) once the bar is on screen; after that, redraw on resize without animating
  function start(){ draw(true); }
  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      if(entries[0].isIntersecting){ io.disconnect(); start(); }
    }, {threshold:0.2});
    io.observe(bar);
  } else start();
  if('ResizeObserver' in window){
    var lastW = 0, t;
    new ResizeObserver(function(){
      if(!drawn || mount.clientWidth === lastW) return;
      lastW = mount.clientWidth;
      clearTimeout(t); t = setTimeout(function(){ draw(false); }, 80);
    }).observe(mount);
  }

  // ── which number is lit ──
  var items = Array.prototype.slice.call(bar.querySelectorAll('.stat-item'));
  var current = null;
  function light(item){
    items.forEach(function(it){ it.classList.toggle('is-on', it === item); });
    current = item;
    if(item){ bar.setAttribute('data-sb', KEY_BY_HREF[item.getAttribute('href')] || ''); }
    else bar.removeAttribute('data-sb');
  }
  var touchOnly = window.matchMedia('(hover: none)');
  items.forEach(function(item){
    item.addEventListener('pointerenter', function(e){ if(e.pointerType === 'mouse') light(item); });
    item.addEventListener('pointerleave', function(e){ if(e.pointerType === 'mouse' && current === item) light(null); });
    item.addEventListener('focus', function(){ if(item.matches(':focus-visible')) light(item); });
    item.addEventListener('blur',  function(){ if(current === item) light(null); });
    // on touch screens, the first tap lights the number; a second tap follows the link
    item.addEventListener('click', function(e){
      if(touchOnly.matches && current !== item){ e.preventDefault(); light(item); }
    });
  });
  // tapping anywhere else clears it
  document.addEventListener('pointerdown', function(e){
    if(current && !current.contains(e.target)) light(null);
  });
})();

// ── Cert card tilt (desktop, pointer-fine, motion-safe) ───
(function () {
    var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return;   // touch + reduced-motion get a flat card

    var MAX = 7;   // max tilt in degrees — the one dial
    document.querySelectorAll('.cert-card').forEach(function (card) {
        var raf;
        card.addEventListener('pointermove', function (e) {
            var r = card.getBoundingClientRect();
            var px = (e.clientX - r.left) / r.width;   // 0..1
            var py = (e.clientY - r.top) / r.height;   // 0..1
            var rx = (0.5 - py) * 2 * MAX;             // up/down
            var ry = (px - 0.5) * 2 * MAX;             // left/right
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(function () {
                card.style.transform =
                    'perspective(900px) rotateX(' + rx.toFixed(2) +
                    'deg) rotateY(' + ry.toFixed(2) + 'deg) scale(1.02)';
            });
        });
        card.addEventListener('pointerleave', function () {
            cancelAnimationFrame(raf);
            card.style.transform = '';   // eases home via the CSS transition
        });
    });
})();


/* ── Stamp the footer once ──
   The stamp waits, hidden, until the whole footer is on screen, then lands. With
   reduced motion on, or without this script, it is simply there from the start. */
(function () {
    var footer = document.querySelector('footer');
    var stamp = document.querySelector('.footer-stamp');
    if (!footer || !stamp || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    stamp.classList.add('is-waiting');
    var io = new IntersectionObserver(function (entries) {
        if (!entries.some(function (e) { return e.isIntersecting; })) return;
        io.disconnect();
        stamp.classList.replace('is-waiting', 'is-pressed');
    }, { threshold: 0.95 });
    io.observe(footer);
})();


/* ── Playground ──
   Opens the panel and only then adds the three live frames; closing takes them out
   again, so nothing keeps running behind the page. Each frame is drawn at a full
   desktop size and scaled down to its tile, so the pieces look the same everywhere. */
(function () {
    var panel = document.getElementById('playground');
    var btn = document.getElementById('playgroundBtn');
    if (!panel || !btn || !panel.showModal) return;
    var stages = [].slice.call(panel.querySelectorAll('.pg-stage'));
    var count = function (name, params) { if (typeof gtag === 'function') gtag('event', name, params || {}); };

    function fit() {
        stages.forEach(function (s) { s.style.setProperty('--pg-scale', s.clientWidth / s.dataset.frame); });
    }
    function start() {
        stop();
        stages.forEach(function (s) {
            var f = document.createElement('iframe');
            f.width = s.dataset.frame;
            f.height = Math.round(s.dataset.frame * 3 / 4);   // the tiles are 4:3
            f.tabIndex = -1; f.title = '';
            f.src = s.href;
            s.appendChild(f);
        });
        fit();
    }
    function stop() { stages.forEach(function (s) { s.textContent = ''; }); }

    btn.addEventListener('click', function () {
        panel.showModal();
        document.body.classList.add('playground-open');
        start();
        count('playground_open');
    });
    // Opening the full version leaves this tab behind, so its pieces stop until
    // the visitor comes back: nothing moves, or makes a sound, out of sight.
    document.addEventListener('visibilitychange', function () {
        if (!panel.open) return;
        if (document.hidden) stop(); else start();
    });
    document.getElementById('playgroundClose').addEventListener('click', function () { panel.close(); });
    panel.addEventListener('close', function () {
        stop();
        document.body.classList.remove('playground-open');
        btn.focus();
    });
    panel.addEventListener('click', function (e) {
        var a = e.target.closest('.pg-stage, .pg-try');
        if (a) count('playground_launch', { piece: a.closest('.pg-item').querySelector('h3').textContent });
    });
    window.addEventListener('resize', fit);
})();
