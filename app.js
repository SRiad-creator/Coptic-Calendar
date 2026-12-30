// ============================================================
// COPTIC ORTHODOX CALENDAR — RENDERING ENGINE (2026 & 2027)
// ============================================================

const YEAR_CONFIG = {
    2026: {
        year: 2026,
        copticRange: '1742–1743 AM',
        lentStart: new Date(2026, 1, 16),   // Feb 16, 2026
        lentEnd: new Date(2026, 3, 11),     // Apr 11, 2026
        holy50Start: new Date(2026, 3, 12), // Apr 12, 2026
        holy50End: new Date(2026, 4, 31),   // May 31, 2026
        getData: () => (typeof CALENDAR_DATA_2026 !== 'undefined' ? CALENDAR_DATA_2026 : CALENDAR_DATA),
        ics: {
            all:        { href: 'coptic_calendar_2026.ics',   download: 'Coptic_Calendar_2026.ics' },
            feasts:     { href: 'coptic_feasts_2026.ics',     download: 'Coptic_Feasts_2026.ics' },
            saints:     { href: 'coptic_saints_2026.ics',     download: 'Coptic_Saints_2026.ics' },
            sundays:    { href: 'coptic_sundays_2026.ics',    download: 'Coptic_Sundays_2026.ics' },
            fasts:      { href: 'coptic_fasts_2026.ics',      download: 'Coptic_Fasts_2026.ics' },
            synaxarium: { href: 'coptic_synaxarium_2026.ics', download: 'Coptic_Daily_Synaxarium_2026.ics' }
        }
    },
    2027: {
        year: 2027,
        copticRange: '1743–1744 AM',
        lentStart: new Date(2027, 2, 8),    // Mar 8, 2027
        lentEnd: new Date(2027, 3, 25),     // Apr 25, 2027
        holy50Start: new Date(2027, 4, 2),  // May 2, 2027
        holy50End: new Date(2027, 5, 20),   // Jun 20, 2027
        getData: () => CALENDAR_DATA,
        // Katameros Sunday labels that differ from the plain calendar week (per Coptic Reader):
        // the Meshir Sundays move one week earlier because the Sunday before Lent takes the 4th slot.
        sundayLabels: {
            '2027-02-07': '1st Sunday of Meshir',
            '2027-02-14': '2nd Sunday of Meshir',
            '2027-02-21': '3rd Sunday of Meshir',
            '2027-02-28': '4th Sunday of Meshir',
            '2027-03-07': 'Sunday before the Great Fast'
        },
        ics: {
            all:        { href: 'coptic_calendar_2027.ics',   download: 'Coptic_Calendar_2027.ics' },
            feasts:     { href: 'coptic_feasts.ics',          download: 'Coptic_Feasts_2027.ics' },
            saints:     { href: 'coptic_saints.ics',          download: 'Coptic_Saints_2027.ics' },
            sundays:    { href: 'coptic_sundays.ics',         download: 'Coptic_Sundays_2027.ics' },
            fasts:      { href: 'coptic_fasts.ics',           download: 'Coptic_Fasts_2027.ics' },
            synaxarium: { href: 'coptic_synaxarium_2027.ics', download: 'Coptic_Daily_Synaxarium_2027.ics' }
        }
    }
};

let activeYear = 2027;

/**
 * Calculate the Coptic day for a given Gregorian day in the month.
 * Special handling for September (Mesore → Nesi → Thoout transition).
 * Uses monthData.copticTransitionDay so both 5-day and 6-day (leap year) Nesi work.
 */
function getCopticDay(monthData, gregDay) {
    if (monthData.isSeptember) {
        if (gregDay < 6) {
            return { day: 25 + gregDay, month: monthData.copticStart.month };
        } else if (gregDay < monthData.copticTransitionDay) {
            return { day: gregDay - 5, month: 'Nesi' };
        } else {
            return { day: gregDay - monthData.copticTransitionDay + 1, month: monthData.copticNext };
        }
    }

    const startDay = monthData.copticStart.day;
    const copticDay = ((startDay + gregDay - 2) % 30) + 1;
    const isInFirst = gregDay < monthData.copticTransitionDay;
    const monthName = isInFirst ? monthData.copticStart.month : monthData.copticNext;
    return { day: copticDay, month: monthName };
}

/**
 * Build the sidebar HTML for a given month.
 * Wisdom of the Fathers moved to main footer.
 * Fasting guide removed.
 * Prayer of the Month is now a blank box.
 */
function buildSidebar(monthData) {
    const synaxItems = monthData.synaxarium
        .map(s => `<li>${s}</li>`)
        .join('');
    const listClass = monthData.synaxarium.length >= 15 ? 'synaxarium-list dense' : 'synaxarium-list';

    return `
        <div class="sidebar">
            <div class="sidebar-header">
                <div class="sidebar-cross">✝</div>
                <div class="sidebar-section-label">Synaxarium</div>
            </div>
            <ul class="${listClass}">${synaxItems}</ul>

            <div class="sidebar-divider"></div>
            <div class="sidebar-section-label" style="color: var(--text-muted);">Scripture for the Season</div>
            <div class="scripture-text">${monthData.scripture}</div>

            <div class="sidebar-icon">
                <img src="icon_${monthData.month.toLowerCase()}.png" alt="${monthData.month} feast" class="watercolour-cross">
            </div>

            <div class="prayer-month">
                <div class="prayer-month-label">☦ Prayer of the Month</div>
                <div class="prayer-box"></div>
            </div>

            <div class="legend">
                <div class="legend-label">Legend</div>
                <div class="legend-items">
                    <div class="legend-item">
                        <div class="legend-swatch" style="background: rgba(178,34,34,0.15);"></div>
                        <span class="legend-text">Major Feast</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-swatch" style="background: rgba(135,190,230,0.20);"></div>
                        <span class="legend-text">Minor Feast</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-swatch" style="background: rgba(109,40,217,0.12);"></div>
                        <span class="legend-text">Fast Period</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-swatch" style="background: rgba(243,244,246,0.9);"></div>
                        <span class="legend-text">Commemoration</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

/**
 * Build the calendar grid for a given month.
 * Now includes tiny saint icons next to commemoration names.
 * Supports multiple feasts per day with priority-based coloring.
 */
function buildCalendarGrid(monthData) {
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const monthToIndex = { January: 0, February: 1, March: 2, April: 3, May: 4, June: 5, July: 6, August: 7, September: 8, October: 9, November: 10, December: 11 };
    const mIdx = monthToIndex[monthData.month];

    // Build header row
    let gridHTML = dayNames.map(d =>
        `<div class="day-header">${d}</div>`
    ).join('');

    // Build feast lookup — multiple feasts per day
    const feastMap = {};
    monthData.feasts.forEach(f => {
        if (!feastMap[f.day]) feastMap[f.day] = [];
        feastMap[f.day].push(f);
    });

    // Feast type priority (higher = takes precedence for cell color)
    const typePriority = { 'M': 6, 'P': 5, 'm': 4, 'f': 3, 'e': 2, 'c': 1 };

    // Calculate total cells needed (6 rows × 7 cols = 42)
    const totalCells = 42;

    for (let i = 0; i < totalCells; i++) {
        const dayNum = i - monthData.firstWeekday + 1;

        if (dayNum < 1 || dayNum > monthData.days) {
            gridHTML += `<div class="day-cell empty"></div>`;
            continue;
        }

        const coptic = getCopticDay(monthData, dayNum);
        const feasts = feastMap[dayNum] || [];

        // Determine day of week: 0=Sun, 1=Mon, ... 6=Sat
        const dayOfWeek = (monthData.firstWeekday + dayNum - 1) % 7;
        const isSunday = dayOfWeek === 0;

        // Sunday Gospel reading periods with faint background colors
        // Only applied on Sundays within each liturgical period
        const m = mIdx;
        const cfg = YEAR_CONFIG[monthData.year] || YEAR_CONFIG[2027];
        const thisDay = new Date(monthData.year, m, dayNum);
        const inLent = thisDay >= cfg.lentStart && thisDay <= cfg.lentEnd;
        const inHoly50 = thisDay >= cfg.holy50Start && thisDay <= cfg.holy50End;

        let liturgicalClass = '';
        let gospelLabel = '';

        if (isSunday) {
            // Coptic week label for ALL Sundays
            const copticWeekNum = Math.ceil(coptic.day / 7);
            const ordinals = ['', '1st', '2nd', '3rd', '4th', '5th'];
            const copticWeekLabel = `${ordinals[copticWeekNum] || copticWeekNum + 'th'} Sunday of ${coptic.month}`;

            // Great Lent Sundays (faint purple) — with Gospel titles
            if (inLent) {
                liturgicalClass = ' period-lent';
                const weekNum = Math.ceil((thisDay - cfg.lentStart + 1) / (7 * 86400000));
                const lentTitles = [
                    '', 'Treasures in Heaven', 'Temptation', 'Prodigal Son',
                    'Samaritan Woman', 'Paralytic Man', 'Man Born Blind', 'Palm Sunday'
                ];
                const title = lentTitles[weekNum] || '';
                const ordSuffix = ['','st','nd','rd'][weekNum] || 'th';
                const lentLabel = `${weekNum}${ordSuffix} Sunday of Lent`;
                gospelLabel = `<div class="gospel-label">${lentLabel}${title ? ' — ' + title : ''}</div>`;
            }
            // Holy 50 Sundays (faint gold) — with Gospel titles
            else if (inHoly50) {
                liturgicalClass = ' period-holy50';
                const weekNum = Math.ceil((thisDay - cfg.holy50Start + 1) / (7 * 86400000));
                const h50Titles = [
                    '', 'Resurrection', 'Thomas Sunday', 'Bread of Life',
                    'Water of Life', 'Light of the World', 'The Way, The Truth, The Life',
                    'Conqueror of the World', 'Pentecost'
                ];
                const title = h50Titles[weekNum] || '';
                const ordSuffix = ['','st','nd','rd'][weekNum] || 'th';
                const h50Label = `${weekNum}${ordSuffix} Sunday of Holy 50`;
                gospelLabel = `<div class="gospel-label">${h50Label}${title ? ' — ' + title : ''}</div>`;
            }
            // Kiahk Sundays (faint green) — with Gospel titles (works for any Coptic year, including leap year 1743/1744 AM)
            else if (coptic.month === 'Kiahk') {
                liturgicalClass = ' period-kiahk';
                const weekNum = Math.ceil(coptic.day / 7);
                const kiahkTitles = [
                    '', 'Annunciation to Zechariah', 'Annunciation to Mary',
                    'Visitation', 'Birth of John'
                ];
                const title = kiahkTitles[weekNum] || '';
                const kiahkOrdSuffix = ['','st','nd','rd'][weekNum] || 'th';
                const kiahkLabel = `${weekNum}${kiahkOrdSuffix} Sunday of Kiahk`;
                gospelLabel = `<div class="gospel-label">${kiahkLabel}${title ? ' — ' + title : ''}</div>`;
            }
            // All other Sundays — Coptic week label (or Katameros override)
            else {
                const iso = `${monthData.year}-${String(m + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
                const override = cfg.sundayLabels && cfg.sundayLabels[iso];
                gospelLabel = `<div class="gospel-label">${override || copticWeekLabel}</div>`;
            }
        }

        // Check monthly commemorations
        // Skip 29th for Toba and Meshir; during Holy 50 only show Resurrection
        let monthlyFeast = null;
        const skip29th = coptic.day === 29 && (coptic.month === 'Tobe' || coptic.month === 'Meshir');
        if (dayNum !== monthData.excludeMonthly && MONTHLY_COMMEMORATIONS[coptic.day] && !skip29th) {
            if (coptic.day === 29 && inHoly50) {
                monthlyFeast = { name: 'Resurrection' };
            } else {
                monthlyFeast = MONTHLY_COMMEMORATIONS[coptic.day];
            }
        }

        // Sort feasts by priority (highest first) so feast color wins
        const sorted = [...feasts].sort((a, b) =>
            (typePriority[b.type] || 0) - (typePriority[a.type] || 0)
        );

        // Determine cell class — use highest priority feast type for color
        let cellClass = 'day-cell' + liturgicalClass;
        if (sorted.length > 0) {
            cellClass += ` feast-${sorted[0].type}`;
        } else if (monthlyFeast) {
            cellClass += ' monthly-commem';
        }

        // Coptic month label (show on day 1)
        let copticMonthLabel = '';
        if (coptic.day === 1) {
            copticMonthLabel = `<div class="coptic-month-label">${coptic.month}</div>`;
        }

        // Build feast labels — icon + name at bottom, same format for all days
        let feastLabel = '';
        if (sorted.length > 0) {
            const hasNonSaint = sorted.some(f => f.type !== 'c');
            const display = hasNonSaint ? sorted.filter(f => f.type !== 'c') : sorted;
            feastLabel = display.slice(0, 1).map(f => {
                const saintKey = f.icon || null;
                const iconHTML = saintKey ? `<img src="${saintKey}.png" class="saint-tiny-icon" alt="">` : '';
                return `<div class="feast-label">${iconHTML}${f.name}</div>`;
            }).join('');
        } else if (monthlyFeast) {
            const mIcon = monthlyFeast.icon ? `<img src="${monthlyFeast.icon}.png" class="saint-tiny-icon" alt="">` : '';
            feastLabel = `<div class="feast-label">${mIcon}${monthlyFeast.name}</div>`;
        }

        gridHTML += `
            <div class="${cellClass}">
                <div class="day-number">${dayNum}</div>
                ${copticMonthLabel}
                <div class="coptic-day">${coptic.day}</div>
                ${feastLabel}
                ${gospelLabel}
            </div>
        `;
    }

    return gridHTML;
}


/**
 * Build a complete month page.
 * Wisdom of the Fathers now at the bottom, fasting guide removed.
 */
function buildMonthPage(monthData) {
    const sidebar = buildSidebar(monthData);
    const grid = buildCalendarGrid(monthData);

    return `
        <div class="month-page" data-month="${monthData.month.toLowerCase()}">
            ${sidebar}
            <div class="main-content">
                <div class="month-header-row">
                    <div class="month-header-text">
                        <div class="month-title">${monthData.month}</div>
                        <div class="month-subtitle">Year of Our Lord ${monthData.year}</div>
                        <div class="month-church">The Orthodox Church of Alexandria</div>
                    </div>
                    <div class="month-cross">
                        <img src="coptic_cross.png" alt="Coptic Cross">
                    </div>
                </div>
                <div class="calendar-grid">
                    ${grid}
                </div>
                <div class="wisdom-footer">
                    <span class="wisdom-quote">"${monthData.quote}"</span>
                    <span class="wisdom-author">— ${monthData.quoteAuthor}</span>
                </div>
            </div>
        </div>
    `;
}

/**
 * Remove near-white backgrounds from images using canvas pixel manipulation.
 * Only pushes near-white pixels to pure white — preserves artwork colours.
 * @param {HTMLImageElement} img - The image element to process.
 * @param {number} threshold - RGB threshold (pixels with all channels above this become white). Default 235.
 */
function whitenBackground(img, threshold = 235) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    ctx.drawImage(img, 0, 0);

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;

    for (let i = 0; i < data.length; i += 4) {
        if (data[i] > threshold && data[i + 1] > threshold && data[i + 2] > threshold) {
            data[i] = 255;
            data[i + 1] = 255;
            data[i + 2] = 255;
        }
    }

    ctx.putImageData(imageData, 0, 0);
    img.src = canvas.toDataURL('image/png');
}

/**
 * Render all 12 months for the selected year.
 */
function renderCalendar(year = activeYear) {
    const cfg = YEAR_CONFIG[year] || YEAR_CONFIG[2027];
    const data = cfg.getData();
    const container = document.getElementById('calendar-container');
    let html = '';
    data.forEach(monthData => {
        html += buildMonthPage(monthData);
    });
    container.innerHTML = html;

    // Process sidebar icons (watercolor on light paper — threshold 235)
    document.querySelectorAll('.watercolour-cross').forEach(img => {
        if (img.complete && img.naturalWidth > 0) {
            whitenBackground(img, 235);
        } else {
            img.addEventListener('load', () => whitenBackground(img, 235), { once: true });
        }
    });

    // Process saint icons (photos of physical art with darker paper — threshold 215)
    document.querySelectorAll('.saint-tiny-icon').forEach(img => {
        if (img.complete && img.naturalWidth > 0) {
            whitenBackground(img, 215);
        } else {
            img.addEventListener('load', () => whitenBackground(img, 215), { once: true });
        }
    });

    // Process header cross images
    document.querySelectorAll('.month-cross img').forEach(img => {
        if (img.complete && img.naturalWidth > 0) {
            whitenBackground(img, 220);
        } else {
            img.addEventListener('load', () => whitenBackground(img, 220), { once: true });
        }
    });
}

/**
 * Switch active calendar year (2026 or 2027), updating header, ICS links, and grid.
 */
function setYear(year, updateUrl = true) {
    const yr = YEAR_CONFIG[year] ? Number(year) : 2027;
    activeYear = yr;
    const cfg = YEAR_CONFIG[yr];

    try { localStorage.setItem('coptic_calendar_year', String(yr)); } catch (e) {}
    if (updateUrl && window.history && window.history.replaceState) {
        const url = new URL(window.location.href);
        url.searchParams.set('year', String(yr));
        window.history.replaceState({}, '', url);
    }

    document.title = `Coptic Orthodox Calendar ${yr} — Year of Our Lord`;
    const titleEl = document.getElementById('headerTitle');
    const subEl = document.getElementById('headerSubtitle');
    if (titleEl) titleEl.textContent = `Coptic Orthodox Calendar ${yr}`;
    if (subEl) subEl.innerHTML = `Year of Our Lord ${yr} &bull; Coptic Year ${cfg.copticRange}`;

    document.querySelectorAll('.year-btn').forEach(btn => {
        btn.classList.toggle('active', Number(btn.dataset.year) === yr);
    });

    const linkMap = [
        ['mainCalBtn', cfg.ics.all],
        ['feastsCalBtn', cfg.ics.feasts],
        ['saintsCalBtn', cfg.ics.saints],
        ['sundaysCalBtn', cfg.ics.sundays],
        ['fastsCalBtn', cfg.ics.fasts],
        ['synaxCalBtn', cfg.ics.synaxarium]
    ];
    linkMap.forEach(([id, info]) => {
        const el = document.getElementById(id);
        if (el && info) {
            el.setAttribute('href', info.href);
            el.setAttribute('download', info.download);
        }
    });

    renderCalendar(yr);
}

// Subscribe by URL modal helpers
function getCalendarBaseUrl() {
    if (window.location && /^https?:/i.test(window.location.protocol)) {
        return window.location.href.split(/[?#]/)[0].replace(/[^/]*$/, '');
    }
    return 'https://sriad-creator.github.io/Coptic-Calendar/';
}

function buildSubscribeModalBody(year = activeYear) {
    const cfg = YEAR_CONFIG[year] || YEAR_CONFIG[2027];
    const yearEl = document.getElementById('subModalYear');
    const listEl = document.getElementById('subFeedList');
    if (yearEl) yearEl.textContent = String(cfg.year);
    if (!listEl) return;

    const base = getCalendarBaseUrl();
    const feeds = [
        { label: '📅 All Events', desc: 'Feasts, Saints, Sundays & Fasts', href: cfg.ics.all.href },
        { label: '📖 Daily Synaxarium', desc: 'Full 365-day Synaxarium', href: cfg.ics.synaxarium.href },
        { label: '🎄 Feasts', desc: 'Major & Minor Feasts', href: cfg.ics.feasts.href },
        { label: '☦️ Saints', desc: 'Saints & Commemorations', href: cfg.ics.saints.href },
        { label: '🟢 Sundays', desc: 'Sunday Gospels & Tunes', href: cfg.ics.sundays.href },
        { label: '🐟 Fasts', desc: 'Fasting Periods', href: cfg.ics.fasts.href }
    ];

    listEl.innerHTML = feeds.map(f => {
        const httpsUrl = base + f.href;
        const webcalUrl = httpsUrl.replace(/^https?:/i, 'webcal:');
        return `
            <div class="sub-feed-row">
                <div class="sub-feed-info">
                    <div class="sub-feed-name">${f.label}</div>
                    <div class="sub-feed-desc">${f.desc}</div>
                </div>
                <div class="sub-feed-actions">
                    <button type="button" class="sub-copy-btn" onclick="copySubscribeUrl('${httpsUrl}', this)">Copy URL</button>
                    <a href="${webcalUrl}" class="sub-webcal-btn">Apple / Outlook</a>
                </div>
            </div>
        `;
    }).join('');
}

function openSubscribeModal() {
    buildSubscribeModalBody(activeYear);
    const modal = document.getElementById('subscribeModal');
    if (modal) modal.hidden = false;
}

function closeSubscribeModal() {
    const modal = document.getElementById('subscribeModal');
    if (modal) modal.hidden = true;
}

function copySubscribeUrl(url, btn) {
    const markCopied = () => {
        if (!btn) return;
        const orig = btn.textContent;
        btn.textContent = '✓ Copied!';
        btn.classList.add('copied');
        setTimeout(() => {
            btn.textContent = orig;
            btn.classList.remove('copied');
        }, 2000);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(markCopied).catch(() => {
            window.prompt('Copy this calendar URL:', url);
        });
    } else {
        window.prompt('Copy this calendar URL:', url);
    }
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSubscribeModal();
});

// Initialize — check ?year= query param, then saved preference, default 2027
document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const paramYear = Number(params.get('year'));
    let savedYear = 0;
    try { savedYear = Number(localStorage.getItem('coptic_calendar_year')); } catch (e) {}
    const initialYear = YEAR_CONFIG[paramYear] ? paramYear : (YEAR_CONFIG[savedYear] ? savedYear : 2027);
    setYear(initialYear, false);
});
