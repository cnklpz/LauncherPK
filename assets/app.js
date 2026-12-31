(() => {
    'use strict';

    const DOWNLOAD = {
        ok: { label: '可下载', title: '未发现针对中国大陆地区的下载限制', rank: 0 },
        limited: { label: '大陆受限', title: '中国大陆地区的下载功能被部分或全部禁用', rank: 1 },
        removed: { label: '已移除', title: '下载功能已从启动器中移除', rank: 2 },
        unknown: { label: '未知', title: '尚未确认', rank: 3 }
    };
    const STATE = {
        active: '维护中',
        dev: '开发中',
        archived: '已归档',
        unknown: '状态未知'
    };
    const PLATFORM = {
        windows: 'Win',
        macos: 'Mac',
        linux: 'Linux',
        android: '安卓',
        ios: 'iOS'
    };
    const FEATURE = {
        mirror: '国内镜像',
        authlib: '外置登录'
    };
    const COLUMNS = [
        { key: 'rank', label: '#', cls: 'c-rank' },
        { key: 'name', label: '启动器', sort: 'name' },
        { key: 'group', label: '分组', cls: 'c-group' },
        { key: 'download', label: '大陆下载', sort: 'download' },
        { key: 'plat', label: '平台', cls: 'c-plat' },
        { key: 'feat', label: '功能', cls: 'c-feat' },
        { key: 'created', label: '创建', cls: 'c-date', sort: 'created' },
        { key: 'pk', label: '', cls: 'c-pk' }
    ];
    const PK_MAX = 4;
    const GH_CACHE_KEY = 'launcherpk.gh.v1';

    const $ = (sel, root = document) => root.querySelector(sel);

    const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[c]);

    const toTime = (d) => {
        const t = new Date(d).getTime();
        return Number.isNaN(t) ? Infinity : t;
    };

    const safeUrl = (u) => {
        try {
            const url = new URL(u);
            return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : '#';
        } catch (e) {
            return '#';
        }
    };

    const launchers = db_launchers.map((e, i) => ({
        group: 'desktop',
        state: 'unknown',
        download: 'unknown',
        platforms: [],
        features: [],
        downloadLog: [],
        reference: [],
        note: '',
        ...e,
        id: 'l' + i
    }));
    const byId = new Map(launchers.map((e) => [e.id, e]));
    const eventDay = toTime(SITE.eventAt.slice(0, 10));
    const isNew = (e) => toTime(e.createdAt) >= eventDay && toTime(e.createdAt) !== Infinity;

    const filter = {
        group: 'all',
        download: new Set(),
        platform: new Set(),
        archived: false,
        search: '',
        sort: 'created',
        onlyArchived: false,
        onlyNew: false
    };
    const pk = [];
    const open = new Set();
    let gh = loadGhCache();

    // ---------- 报头 ----------

    function renderHero() {
        const d = new Date(SITE.eventAt);
        const now = new Date();
        const days = Math.max(0, Math.floor((now - d) / 86400000));
        $('#issue-line').textContent = `${now.getFullYear()} 年 ${now.getMonth() + 1} 月 ${now.getDate()} 日 · 赛事第 ${days + 1} 天`;
        $('#event-date').textContent = `${d.getFullYear()} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日`;
        $('#event-date').dateTime = d.toISOString();
        $('#event-ref').href = safeUrl(SITE.eventRef);
        $('#data-date').textContent = SITE.dataUpdatedAt;
        $('#new-count').textContent = launchers.filter(isNew).length;

        const start = d.getTime();
        const cells = {};
        document.querySelectorAll('.clock [data-k]').forEach((el) => { cells[el.dataset.k] = el; });
        const pad = (n) => String(n).padStart(2, '0');
        const tick = () => {
            const s = Math.max(0, Math.floor((Date.now() - start) / 1000));
            cells.d.textContent = Math.floor(s / 86400);
            cells.h.textContent = pad(Math.floor(s / 3600) % 24);
            cells.m.textContent = pad(Math.floor(s / 60) % 60);
            cells.s.textContent = pad(s % 60);
        };
        tick();
        setInterval(tick, 1000);
    }

    function renderTally() {
        const count = (fn) => launchers.filter(fn).length;
        const items = [
            { cls: '', value: launchers.length, label: '收录', act: () => resetFilters(true) },
            { cls: 'ok', value: count((e) => e.download === 'ok'), label: '可下载', act: () => onlyDownload('ok') },
            { cls: 'limited', value: count((e) => e.download === 'limited'), label: '大陆受限', act: () => onlyDownload('limited') },
            { cls: 'removed', value: count((e) => e.download === 'removed'), label: '已移除下载', act: () => onlyDownload('removed') },
            { cls: 'new', value: count(isNew), label: '事件后出现', act: () => onlyNew() },
            { cls: '', value: count((e) => e.state === 'archived'), label: '已归档', act: () => onlyArchived() }
        ];
        const root = $('#tally');
        root.innerHTML = items.map((e, i) => `
            <button class="${e.cls}" type="button" data-i="${i}">
                <span class="tally-value">${e.value}</span>
                <span class="tally-label">${e.label}</span>
            </button>`).join('');
        root.addEventListener('click', (ev) => {
            const btn = ev.target.closest('button');
            if (!btn) return;
            items[btn.dataset.i].act();
            $('#board').scrollIntoView();
        });
    }

    // ---------- 筛选 ----------

    function renderFilters() {
        const groups = { all: '全部', ...GROUPS };
        const groupCount = (k) => k === 'all' ? launchers.length : launchers.filter((e) => e.group === k).length;
        $('#f-group').innerHTML = Object.entries(groups).map(([k, v]) =>
            `<button type="button" role="tab" data-v="${k}" aria-selected="${k === filter.group}">${v}<span class="tab-n">${groupCount(k)}</span></button>`
        ).join('');

        $('#f-download').insertAdjacentHTML('beforeend', Object.entries(DOWNLOAD).map(([k, v]) =>
            `<button type="button" data-v="${k}" aria-pressed="false" title="${v.title}">${v.label}</button>`
        ).join(''));

        const usedPlatforms = Object.keys(PLATFORM).filter((p) => launchers.some((e) => e.platforms.includes(p)));
        $('#f-platform').insertAdjacentHTML('beforeend', usedPlatforms.map((k) =>
            `<button type="button" data-v="${k}" aria-pressed="false">${PLATFORM[k]}</button>`
        ).join(''));

        $('#f-group').addEventListener('click', (ev) => {
            const b = ev.target.closest('button');
            if (!b) return;
            filter.group = b.dataset.v;
            update();
        });
        const toggleHandler = (set) => (ev) => {
            const b = ev.target.closest('button');
            if (!b) return;
            set.has(b.dataset.v) ? set.delete(b.dataset.v) : set.add(b.dataset.v);
            update();
        };
        $('#f-download').addEventListener('click', toggleHandler(filter.download));
        $('#f-platform').addEventListener('click', toggleHandler(filter.platform));
        $('#f-archived').addEventListener('change', (ev) => {
            filter.archived = ev.target.checked;
            update();
        });
        $('#f-search').addEventListener('input', (ev) => {
            filter.search = ev.target.value.trim().toLowerCase();
            update();
        });
    }

    function update() {
        filter.onlyArchived = false;
        filter.onlyNew = false;
        syncFilterUI();
        renderBoard();
    }

    function syncFilterUI() {
        document.querySelectorAll('#f-group button').forEach((b) => {
            b.setAttribute('aria-selected', b.dataset.v === filter.group);
        });
        document.querySelectorAll('#f-download button').forEach((b) => {
            b.setAttribute('aria-pressed', filter.download.has(b.dataset.v));
        });
        document.querySelectorAll('#f-platform button').forEach((b) => {
            b.setAttribute('aria-pressed', filter.platform.has(b.dataset.v));
        });
        $('#f-archived').checked = filter.archived;
        $('#f-search').value = filter.search;
    }

    function resetFilters(archived) {
        filter.group = 'all';
        filter.download.clear();
        filter.platform.clear();
        filter.archived = archived;
        filter.search = '';
        update();
    }

    function onlyDownload(k) {
        resetFilters(false);
        filter.download.add(k);
        update();
    }

    function onlyArchived() {
        resetFilters(true);
        filter.onlyArchived = true;
        renderBoard();
    }

    function onlyNew() {
        resetFilters(true);
        filter.onlyNew = true;
        filter.sort = 'created';
        renderBoard();
    }

    function visibleLaunchers() {
        const list = launchers.filter((e) => {
            if (filter.onlyArchived) return e.state === 'archived';
            if (filter.onlyNew) return isNew(e);
            if (filter.group !== 'all' && e.group !== filter.group) return false;
            if (!filter.archived && e.state === 'archived') return false;
            if (filter.download.size && !filter.download.has(e.download)) return false;
            if (filter.platform.size && !e.platforms.some((p) => filter.platform.has(p))) return false;
            if (filter.search) {
                const hay = [e.name, e.dev, e.lang, e.repo, e.note, GROUPS[e.group]].join(' ').toLowerCase();
                if (!hay.includes(filter.search)) return false;
            }
            return true;
        });
        const sorters = {
            download: (a, b) => (DOWNLOAD[a.download]?.rank ?? 9) - (DOWNLOAD[b.download]?.rank ?? 9)
                || (a.state === 'archived') - (b.state === 'archived')
                || (gh ? (gh[b.repo]?.stars ?? -1) - (gh[a.repo]?.stars ?? -1) : 0)
                || toTime(a.createdAt) - toTime(b.createdAt),
            created: (a, b) => toTime(a.createdAt) - toTime(b.createdAt),
            name: (a, b) => a.name.localeCompare(b.name, 'zh-CN'),
            stars: (a, b) => (gh?.[b.repo]?.stars ?? -1) - (gh?.[a.repo]?.stars ?? -1)
        };
        return list.sort(sorters[filter.sort] || sorters.download);
    }

    // ---------- 积分榜 ----------

    function dlTag(e) {
        const d = DOWNLOAD[e.download] || DOWNLOAD.unknown;
        return `<span class="dl ${esc(e.download)}" title="${d.title}">${d.label}</span>`;
    }

    function renderHead() {
        const cols = [...COLUMNS];
        if (gh) cols.splice(cols.length - 1, 0, { key: 'stars', label: '★', cls: 'c-date', sort: 'stars' });
        $('#board-head').innerHTML = `<tr>${cols.map((c) => `<th class="${c.cls || ''}">${c.sort
            ? `<button type="button" data-sort="${c.sort}" ${filter.sort === c.sort ? `aria-sort="${c.sort === 'download' || c.sort === 'stars' ? 'descending' : 'ascending'}"` : ''}>${c.label}</button>`
            : c.label}</th>`).join('')}</tr>`;
        return cols.length;
    }

    function row(e, i) {
        const inPk = pk.includes(e.id);
        const isOpen = open.has(e.id);
        const info = gh?.[e.repo];
        return `<tr class="row ${e.state === 'archived' ? 'is-archived' : ''} ${isOpen ? 'open' : ''}" data-id="${e.id}">
            <td class="c-rank">${String(i + 1).padStart(2, '0')}</td>
            <td class="name">
                <button type="button" class="toggle" aria-expanded="${isOpen}"><b>${esc(e.name)}</b>${isNew(e) ? '<i class="new-tag" title="创建于 PCL 移除下载之后">新</i>' : ''}</button>
                <small>${esc(e.dev)}</small>
            </td>
            <td class="c-group">${esc(GROUPS[e.group] || e.group)}</td>
            <td>${dlTag(e)}<span class="st">${STATE[e.state] || STATE.unknown}</span></td>
            <td class="c-plat">${e.platforms.map((p) => PLATFORM[p] || esc(p)).join(' / ') || '—'}</td>
            <td class="c-feat">${e.features.map((f) => FEATURE[f]).filter(Boolean).join('、') || '—'}</td>
            <td class="c-date">${esc(e.createdAt || '—')}</td>
            ${gh ? `<td class="c-date">${info ? info.stars.toLocaleString() : '—'}</td>` : ''}
            <td class="c-pk"><button type="button" class="pk-btn" data-pk="${e.id}" aria-pressed="${inPk}">${inPk ? '✓ PK' : 'PK'}</button></td>
        </tr>${isOpen ? detail(e) : ''}`;
    }

    function detail(e) {
        const info = gh?.[e.repo];
        const repoUrl = e.repo ? `https://github.com/${e.repo}` : '';
        const formatChips = (codes, catalog) => {
            if (!codes?.length) return '<span class="fmt-chip fmt-chip--none">未声明 / 未实现</span>';
            return codes.map((code) => {
                const item = catalog?.[code] || { label: code, custom: false };
                return `<span class="fmt-chip${item.custom ? ' fmt-chip--custom' : ''}${code === 'unknown' ? ' fmt-chip--unknown' : ''}" title="${esc(item.description || '')}">${esc(item.label)}${item.custom ? `<small>${esc(item.tag || '自创 / 专有')}</small>` : ''}</span>`;
            }).join('');
        };
        return `<tr class="detail" data-detail="${e.id}"><td colspan="99">
            <div class="detail-grid">
                <dl class="specs">
                    <dt>平台</dt><dd>${e.platforms.map((p) => PLATFORM[p] || esc(p)).join(' / ') || '—'}</dd>
                    <dt>语言</dt><dd>${esc(e.lang || '—')}</dd>
                    <dt>协议</dt><dd>${esc(e.license || '—')}</dd>
                    <dt>功能</dt><dd>${e.features.map((f) => FEATURE[f]).filter(Boolean).join('、') || '—'}</dd>
                    <dt>实例数据格式</dt><dd class="fmt-list">${formatChips(e.dataFormats, LAUNCHER_DATA_FORMATS)}</dd>
                    ${e.dataDialects?.length ? `<dt>原版兼容方言</dt><dd class="fmt-list">${formatChips(e.dataDialects, LAUNCHER_VANILLA_DIALECTS)}</dd>` : ''}
                    ${e.mmcDialects?.length ? `<dt>MMC 实现方言</dt><dd class="fmt-list">${formatChips(e.mmcDialects, LAUNCHER_MMC_DIALECTS)}</dd>` : ''}
                    <dt>整合包格式</dt><dd class="fmt-list">${formatChips(e.modpackFormats, LAUNCHER_MODPACK_FORMATS)}</dd>
                    <dt>${e.repo ? '仓库创建' : '首次公开'}</dt><dd class="num">${esc(e.createdAt || '—')}</dd>
                    ${info ? `<dt>GitHub</dt><dd class="num">★ ${info.stars.toLocaleString()} · 推送 ${esc(info.pushed)}</dd>` : ''}
                </dl>
                <div>
                    ${e.note ? `<p class="note">${esc(e.note)}</p>` : ''}
                    ${e.formatNote ? `<p class="format-note"><b>格式说明：</b>${esc(e.formatNote)}</p>` : ''}
                    ${e.downloadLog.length ? `<ol class="log">${e.downloadLog.map((l) => `
                        <li><time>${esc(l.date)}</time>${esc(l.text)}${l.ref ? ` <a href="${esc(safeUrl(l.ref))}" target="_blank" rel="noopener">来源</a>` : ''}</li>`).join('')}
                    </ol>` : ''}
                    <div class="links">
                        <a href="${esc(safeUrl(e.url))}" target="_blank" rel="noopener">官网</a>
                        ${repoUrl ? `<a href="${esc(repoUrl)}" target="_blank" rel="noopener">${esc(e.repo)}</a>` : ''}
                        ${e.reference.map((r) => `<a href="${esc(safeUrl(r.url))}" target="_blank" rel="noopener">${esc(r.title)}</a>`).join('')}
                    </div>
                </div>
            </div>
        </td></tr>`;
    }

    function renderBoard() {
        const span = renderHead();
        const list = visibleLaunchers();
        let rows = list.map(row);
        if (filter.sort === 'created') {
            const at = list.findIndex(isNew);
            if (at > 0) {
                rows.splice(at, 0, `<tr class="divider"><td colspan="${span}"><div><span>${esc(SITE.eventAt.slice(0, 10))} · PCL 移除下载功能</span></div></td></tr>`);
            }
        }
        $('#board-body').innerHTML = list.length
            ? rows.join('')
            : `<tr class="empty"><td colspan="${span}">没有符合条件的启动器</td></tr>`;
        const hidden = !filter.archived && !filter.onlyArchived
            ? launchers.filter((e) => e.state === 'archived').length : 0;
        $('#result-count').textContent = filter.onlyArchived
            ? `共 ${list.length} 个已归档项目`
            : filter.onlyNew
            ? `共 ${list.length} 个在 PCL 移除下载后创建或首次公开的启动器`
            : `显示 ${list.length} / ${launchers.length}${hidden ? `，已隐藏 ${hidden} 个已归档项目` : ''}。点击行查看详情。`;
    }

    function bindBoard() {
        $('#board-head').addEventListener('click', (ev) => {
            const b = ev.target.closest('[data-sort]');
            if (!b) return;
            filter.sort = b.dataset.sort;
            renderBoard();
        });
        $('#board-body').addEventListener('click', (ev) => {
            const pkBtn = ev.target.closest('[data-pk]');
            if (pkBtn) {
                togglePk(pkBtn.dataset.pk);
                return;
            }
            if (ev.target.closest('a')) return;
            const tr = ev.target.closest('tr.row');
            if (!tr) return;
            const id = tr.dataset.id;
            open.has(id) ? open.delete(id) : open.add(id);
            renderBoard();
        });
    }

    // ---------- 大事记 / 场外 ----------

    function renderTimeline() {
        const events = launchers.flatMap((e) => e.downloadLog.map((l) => ({ ...l, launcher: e })));
        events.sort((a, b) => toTime(a.date) - toTime(b.date));
        $('#timeline-list').innerHTML = events.map((e) => `
            <li>
                <time>${esc(e.date)}</time>
                <div>
                    <b>${esc(e.launcher.name)}</b><span class="tag ${esc(e.launcher.download)}">现${(DOWNLOAD[e.launcher.download] || DOWNLOAD.unknown).label}</span>
                    ${e.ref ? `<a href="${esc(safeUrl(e.ref))}" target="_blank" rel="noopener">来源</a>` : ''}
                    <p>${esc(e.text)}</p>
                </div>
            </li>`).join('');
    }

    function renderExtra() {
        $('#extra-list').innerHTML = db_launchers_ex.map((e) => `
            <li>
                <a href="${esc(safeUrl(e.url))}" target="_blank" rel="noopener">${esc(e.name)}</a>
                <p>${esc(e.note)}</p>
            </li>`).join('');

        const links = $('#contribute-links');
        if (SITE.repo) {
            const base = `https://github.com/${SITE.repo}`;
            links.innerHTML = `<a href="${base}" target="_blank" rel="noopener">GitHub 仓库</a> · <a href="${base}/fork" target="_blank" rel="noopener">Fork 并修改</a> · <a href="${base}/issues/new" target="_blank" rel="noopener">报告错误</a>`;
        } else {
            links.remove();
        }
    }

    // ---------- 对阵 ----------

    function togglePk(id) {
        const i = pk.indexOf(id);
        if (i >= 0) {
            pk.splice(i, 1);
        } else {
            if (pk.length >= PK_MAX) pk.shift();
            pk.push(id);
        }
        renderPkTray();
        renderBoard();
    }

    function renderPkTray() {
        $('#pk-tray').hidden = pk.length === 0;
        $('#pk-slots').innerHTML = pk.map((id) => `
            <span class="pk-slot">${esc(byId.get(id).name)}<button type="button" data-rm="${id}" aria-label="移除">×</button></span>`
        ).join('<span class="vs">VS</span>');
        $('#pk-open').disabled = pk.length < 2;
        $('#pk-open').textContent = pk.length < 2 ? `再选 ${2 - pk.length} 个` : '对阵';
    }

    function renderPkTable() {
        const items = pk.map((id) => byId.get(id));
        const yesNo = (v) => v ? '<span class="yes">●</span>' : '<span class="no">—</span>';
        const rows = [
            ['分组', (e) => esc(GROUPS[e.group] || e.group), (e) => e.group],
            ['开发者', (e) => esc(e.dev)],
            ['大陆下载', (e) => dlTag(e), (e) => e.download],
            ['维护状态', (e) => STATE[e.state] || STATE.unknown, (e) => e.state],
            ...Object.entries(PLATFORM).map(([k, v]) => [v, (e) => yesNo(e.platforms.includes(k)), (e) => e.platforms.includes(k)]),
            ...Object.entries(FEATURE).map(([k, v]) => [v, (e) => yesNo(e.features.includes(k)), (e) => e.features.includes(k)]),
            ['语言', (e) => esc(e.lang || '—')],
            ['协议', (e) => esc(e.license || '—')],
            ['仓库创建', (e) => `<span class="num">${esc(e.createdAt || '—')}</span>`],
            ['GitHub 星标', (e) => gh?.[e.repo] ? `<span class="num">${gh[e.repo].stars.toLocaleString()}</span>` : '—'],
            ['最近推送', (e) => gh?.[e.repo] ? `<span class="num">${esc(gh[e.repo].pushed)}</span>` : '—'],
            ['下载相关变动', (e) => e.downloadLog.length
                ? e.downloadLog.map((l) => `<div><span class="num">${esc(l.date)}</span> ${esc(l.text)}</div>`).join('')
                : '—']
        ];
        $('#pk-table').innerHTML = `
            <thead><tr><th></th>${items.map((e) => `<th>${esc(e.name)}</th>`).join('')}</tr></thead>
            <tbody>${rows.map(([label, cell, key]) => {
                const diff = key && new Set(items.map(key)).size > 1;
                return `<tr class="${diff ? 'diff' : ''}"><th>${label}</th>${items.map((e) => `<td>${cell(e)}</td>`).join('')}</tr>`;
            }).join('')}</tbody>`;
    }

    function bindPk() {
        $('#pk-slots').addEventListener('click', (ev) => {
            const b = ev.target.closest('[data-rm]');
            if (b) togglePk(b.dataset.rm);
        });
        $('#pk-clear').addEventListener('click', () => {
            pk.length = 0;
            renderPkTray();
            renderBoard();
        });
        $('#pk-open').addEventListener('click', () => {
            renderPkTable();
            $('#pk-dialog').showModal();
        });
        $('#pk-close').addEventListener('click', () => $('#pk-dialog').close());
        $('#pk-dialog').addEventListener('click', (ev) => {
            if (ev.target === ev.currentTarget) ev.currentTarget.close();
        });
    }

    // ---------- GitHub 数据 ----------

    function loadGhCache() {
        try {
            const raw = sessionStorage.getItem(GH_CACHE_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch (e) {
            return null;
        }
    }

    async function loadGitHub() {
        const btn = $('#btn-gh');
        btn.disabled = true;
        btn.textContent = '加载中…';
        const repos = [...new Set(launchers.map((e) => e.repo).filter(Boolean))];
        const result = {};
        let failed = 0;
        await Promise.all(repos.map(async (repo) => {
            try {
                const res = await fetch(`https://api.github.com/repos/${repo}`);
                if (!res.ok) throw new Error(res.status);
                const j = await res.json();
                result[repo] = {
                    stars: j.stargazers_count,
                    pushed: (j.pushed_at || '').slice(0, 10).replace(/-/g, '/'),
                    archived: j.archived
                };
            } catch (e) {
                failed++;
            }
        }));
        if (Object.keys(result).length) {
            gh = result;
            try { sessionStorage.setItem(GH_CACHE_KEY, JSON.stringify(gh)); } catch (e) { /* 忽略 */ }
        }
        btn.disabled = false;
        btn.textContent = failed
            ? `${failed} 个仓库加载失败（可能触发 API 频率限制），重试`
            : '刷新 GitHub 星标';
        renderBoard();
    }

    // ---------- 谱系图 ----------

    const LINEAGE = (() => {
        if (typeof db_lineage_nodes === 'undefined' || typeof LINEAGE_FAMILIES === 'undefined') return null;

        const entryByName = new Map(launchers.map((e) => [e.name, e]));
        const nodes = db_lineage_nodes.map((raw) => {
            const entry = raw.entry ? entryByName.get(raw.entry) : null;
            if (raw.entry && !entry) console.warn('谱系元数据引用了不存在的启动器：' + raw.entry);
            return {
                ...raw,
                entryObj: entry || null,
                external: !entry,
                label: raw.label || (entry ? entry.name : raw.name),
                state: entry ? entry.state : (raw.state || 'unknown'),
                startText: entry ? (raw.since || entry.createdAt) : (raw.since || null)
            };
        });
        // 尚未录入谱系元数据的启动器也进入全量视图，统一归入中性的“独立 / 未明”家族。
        const autoEntries = launchers
            .filter((e) => !nodes.some((n) => n.entry === e.name))
            .sort((a, b) => toTime(a.createdAt) - toTime(b.createdAt));
        for (const entry of autoEntries) {
            nodes.push({
                id: 'standalone-' + entry.id,
                entry: entry.name,
                entryObj: entry,
                external: false,
                unresolved: true,
                label: entry.name,
                state: entry.state,
                startText: entry.createdAt,
                family: 'unlinked',
                compat: [],
                summary: '未查到可公开证实的代码上游，暂列入“独立 / 未明”，不代表它在技术上完全没有借鉴其他项目。',
                upstream: []
            });
        }
        const byId = new Map(nodes.map((n) => [n.id, n]));
        const children = new Map(nodes.map((n) => [n.id, []]));
        for (const n of nodes) {
            const valid = [];
            for (const u of n.upstream || []) {
                const parent = byId.get(u.id);
                if (!parent || !LINEAGE_RELATIONS[u.relation]) {
                    console.warn('谱系元数据中的关系无效：' + n.id + ' ← ' + u.id);
                    continue;
                }
                valid.push(u);
                children.get(parent.id).push({ id: n.id, relation: u.relation, primary: valid.length === 1 });
            }
            n.upstream = valid;
        }
        const findRoot = (node) => {
            let cur = node;
            const trail = new Set();
            while (cur) {
                if (cur.family && LINEAGE_FAMILIES[cur.family]) return cur.family;
                if (trail.has(cur.id)) break;
                trail.add(cur.id);
                if (!cur.upstream.length) return cur.id;
                cur = byId.get(cur.upstream[0].id);
            }
            return node.id;
        };
        for (const n of nodes) {
            n.rootKey = findRoot(n);
            const family = LINEAGE_FAMILIES[n.rootKey];
            if (!family) console.warn('节点没有已知谱系家族：' + n.id);
            n.tone = family ? family.tone : 'headless';
            // 首条关系只是思路/设计借鉴时，节点使用独立灰蓝色，避免被误看成代码后代；排版仍留在关联家族附近。
            if (n.upstream.length && LINEAGE_RELATIONS[n.upstream[0].relation].kind === 'influence') n.tone = 'influence';
        }
        const primaryChildren = new Map(nodes.map((n) => [n.id, []]));
        for (const n of nodes) {
            if (n.upstream.length) primaryChildren.get(n.upstream[0].id).push(n.id);
        }

        const toLineageTime = (s) => {
            // 史料只可靠到年份/月份时允许 yyyy 或 yyyy/MM，缺失的月日取 1，不制造更细的精度。
            const m = /^(\d{4})(?:\/(\d{2}))?(?:\/(\d{2}))?$/.exec(s || '');
            return m ? Date.UTC(Number(m[1]), m[2] ? Number(m[2]) - 1 : 0, m[3] ? Number(m[3]) : 1) : null;
        };
        const labelWidth = (text) => {
            let units = 0;
            for (const ch of String(text)) {
                if (/[\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef]/.test(ch)) units += 1;
                else if (/[ilI1.,:;'|!]/.test(ch)) units += .32;
                else if (/[MW@#%&]/.test(ch)) units += .9;
                else if (/[A-Z]/.test(ch)) units += .68;
                else if (ch === ' ' || ch === '-') units += .38;
                else if (ch === '/' || ch === '_') units += .48;
                else units += .56;
            }
            return Math.ceil(units * 12.5) + 24;
        };
        for (const n of nodes) {
            n.start = toLineageTime(n.startText);
            n.width = labelWidth(n.label);
        }

        const known = nodes.map((n) => n.start).filter(Number.isFinite);
        const domainStart = Date.UTC(new Date(Math.min(...known)).getUTCFullYear(), 0, 1);
        const latestKnown = Math.max(...known);
        const now = Date.now();
        const domainEnd = Date.UTC(new Date(Math.max(now, latestKnown)).getUTCFullYear() + 4, 0, 1);
        // maintenance 支持多段维护期：start 可省略（首段默认继承维护起点），end 为 null 表示该段持续至今。
        for (const n of nodes) {
            const rawPeriods = Array.isArray(n.maintenance) ? n.maintenance : [];
            n.segments = rawPeriods.map((period, index) => {
                const startText = period.start || (index === 0 ? n.startText : null);
                const endText = period.end ?? null;
                return {
                    startText,
                    start: toLineageTime(startText),
                    endText,
                    end: endText ? toLineageTime(endText) : now
                };
            }).filter((period) => Number.isFinite(period.start) && Number.isFinite(period.end) && period.end >= period.start);
            if (!rawPeriods.length && Number.isFinite(n.start) && ['active', 'dev'].includes(n.state)) {
                n.segments = [{ startText: n.startText, start: n.start, endText: null, end: now }];
            }
        }
        const W = 1160;
        const PLOT_LEFT = 68;
        const PLOT_RIGHT = W - 26;
        const toX = (t) => PLOT_LEFT + (t - domainStart) / (domainEnd - domainStart) * (PLOT_RIGHT - PLOT_LEFT);
        for (const n of nodes) if (Number.isFinite(n.start)) n.x = toX(n.start);
        let pending = nodes.filter((n) => !Number.isFinite(n.x));
        while (pending.length) {
            let progressed = false;
            for (let i = pending.length - 1; i >= 0; i--) {
                const n = pending[i];
                const downstream = children.get(n.id).map((c) => byId.get(c.id)).filter((c) => Number.isFinite(c.x));
                if (!downstream.length) continue;
                n.x = Math.min(...downstream.map((c) => c.x)) - 34;
                pending.splice(i, 1);
                progressed = true;
            }
            if (!progressed) break;
        }
        for (const n of pending) n.x = PLOT_LEFT;

        const orderedFamilies = Object.keys(LINEAGE_FAMILIES).filter((f) => nodes.some((n) => n.rootKey === f));
        const tones = [...new Set([...Object.values(LINEAGE_FAMILIES).map((f) => f.tone), 'influence'])];
        const totalEdges = nodes.reduce((sum, n) => sum + n.upstream.length, 0);
        const unresolvedCount = nodes.filter((n) => n.rootKey === 'unlinked').length;

        const PILL_H = 24;
        const ROW_H = 33;
        const TOP = 58;
        const FAMILY_GAP = 12;
        function layout(filterKey) {
            let cursor = TOP;
            const rows = new Map();
            const bands = [];
            const families = filterKey === 'all' ? orderedFamilies : [filterKey];
            for (const fam of families) {
                if (cursor > TOP) cursor += FAMILY_GAP;
                const start = cursor;
                const roots = nodes.filter((n) => n.rootKey === fam && !n.upstream.length).sort((a, b) => {
                    if (fam === 'unlinked') return a.start - b.start;
                    const ax = a.external && a.family === fam ? 0 : 1;
                    const bx = b.external && b.family === fam ? 0 : 1;
                    return ax - bx || nodes.indexOf(a) - nodes.indexOf(b);
                });
                const seen = new Set();
                const visit = (id) => {
                    if (seen.has(id)) return;
                    const n = byId.get(id);
                    if (!n || n.rootKey !== fam) return;
                    seen.add(id);
                    rows.set(id, cursor + ROW_H / 2);
                    cursor += ROW_H;
                    for (const cid of primaryChildren.get(id)) visit(cid);
                };
                roots.forEach((n) => visit(n.id));
                for (const n of nodes) if (n.rootKey === fam && !seen.has(n.id)) visit(n.id);
                bands.push({ fam, y: start + 2, height: cursor - start - 4 });
            }
            return { rows, bands, height: cursor + 24 };
        }

        return { nodes, byId, children, orderedFamilies, tones, totalEdges, unresolvedCount, domainStart, domainEnd, now, W, PLOT_LEFT, PLOT_RIGHT, toX, layout, PILL_H, ROW_H, TOP };
    })();
    let lineageFilter = 'all';
    let lineageSelected = null;
    let lineageFollow = false;
    let lineageFollowFrame = 0;
    let lineageOrientation = 'horizontal';
    try { lineageFollow = localStorage.getItem('launcherpk.lineage.follow') === '1'; } catch (e) { /* 本地文件可能禁用存储 */ }
    try { if (localStorage.getItem('launcherpk.lineage.orientation') === 'vertical') lineageOrientation = 'vertical'; } catch (e) { /* 本地文件可能禁用存储 */ }

    function lineageDormantPeriods(n, now) {
        if (n.segments.length < 2) return [];
        const periods = [...n.segments].sort((a, b) => a.start - b.start);
        const dormant = [];
        // 灰线只表示“停更后又恢复”的中间空窗；永久结束的线段直接用终止标记收尾。
        for (let i = 1; i < periods.length; i++) dormant.push([periods[i - 1].end, periods[i].start]);
        return dormant;
    }

    function renderLineage() {
        if (!LINEAGE) return;
        const g = LINEAGE;
        const root = $('#lineage-families');
        root.innerHTML = [
            `<button type="button" class="lineage-btn" role="tab" data-family="all" aria-selected="${lineageFilter === 'all'}">全部<span class="lineage-btn-n">${g.nodes.length}</span></button>`,
            ...g.orderedFamilies.map((key) => {
                const fam = LINEAGE_FAMILIES[key];
                const count = g.nodes.filter((n) => n.rootKey === key).length;
                return `<button type="button" class="lineage-btn lin-tone-${fam.tone}" role="tab" data-family="${esc(key)}" aria-selected="${lineageFilter === key}"><i class="lineage-dot"></i>${esc(fam.label)}<span class="lineage-btn-n">${count}</span></button>`;
            })
        ].join('');
        $('#lineage-count').textContent = `${g.nodes.length} 个节点 · ${g.totalEdges} 条关系 · ${launchers.length} 项已收录`;
        if (lineageOrientation === 'vertical') {
            drawLineageVerticalTransposed(g);
            completeLineageRender(g);
            return;
        }

        const view = g.layout(lineageFilter);
        const height = view.height;
        const nowX = g.toX(g.now);
        const parts = [];
        parts.push(`<defs>${g.tones.map((tone) => `<marker id="lin-arrow-${tone}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 Z" class="lin-arrow lin-tone-${tone}"></path></marker>`).join('')}<marker id="lin-arrow-claimed" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 Z" class="lin-arrow lin-arrow--claimed"></path></marker><marker id="lin-arrow-influence" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 Z" class="lin-arrow lin-arrow--influence"></path></marker></defs>`);

        for (const band of view.bands) {
            parts.push(`<rect class="lin-band lin-tone-${LINEAGE_FAMILIES[band.fam].tone}" x="6" y="${band.y}" width="${g.W - 12}" height="${band.height}" rx="7"></rect>`);
        }

        const startYear = new Date(g.domainStart).getUTCFullYear();
        const endYear = new Date(g.now).getUTCFullYear();
        const ticks = [];
        for (let year = startYear + 1; year <= endYear; year++) {
            const x = g.toX(Date.UTC(year, 0, 1));
            parts.push(`<line class="lin-grid" x1="${x.toFixed(1)}" y1="34" x2="${x.toFixed(1)}" y2="${height - 14}"></line>`);
            ticks.push(`<text class="lin-axis-year" x="${x.toFixed(1)}" y="23" text-anchor="middle">${year}</text>`);
        }
        parts.push(`<line class="lin-now" x1="${nowX.toFixed(1)}" y1="34" x2="${nowX.toFixed(1)}" y2="${height - 14}"></line>`);
        parts.push(`<text class="lin-axis-now" x="${nowX.toFixed(1)}" y="11" text-anchor="middle">至今</text>`);
        parts.push(...ticks);

        const lifeMarkers = [];
        for (const n of g.nodes) {
            if (!view.rows.has(n.id)) continue;
            const y = view.rows.get(n.id);
            for (const [from, to] of lineageDormantPeriods(n, g.now)) {
                const startX = Math.max(n.x + n.width, g.toX(from));
                const endX = g.toX(to);
                if (endX > startX + 3) parts.push(`<line class="lin-life lin-life--dormant" data-lineage-id="${esc(n.id)}" data-life-status="dormant" x1="${startX.toFixed(1)}" y1="${y}" x2="${endX.toFixed(1)}" y2="${y}"></line>`);
            }
            for (const period of n.segments) {
                // 维护色线从实际维护起点画起并置于节点底层；即使整段被较长的标签盖住也保留数据与至今圆点，不能把仍在维护误判成“没有线”。
                const startX = g.toX(period.start);
                const endX = g.toX(period.end);
                if (endX > startX + 3) parts.push(`<line class="lin-life lin-life--maintained lin-tone-${n.tone}" data-lineage-id="${esc(n.id)}" data-life-status="maintained" x1="${startX.toFixed(1)}" y1="${y}" x2="${endX.toFixed(1)}" y2="${y}"></line>`);
            }
            const ongoing = n.segments.length && ['active', 'dev'].includes(n.state) && n.segments.some((period) => period.endText === null);
            if (ongoing) {
                const endX = g.toX(g.now);
                lifeMarkers.push(`<circle class="lin-life-now lin-tone-${n.tone}" data-ongoing-marker="${esc(n.id)}" cx="${endX.toFixed(1)}" cy="${y}" r="3.8"><title>${esc(n.label)}：至今仍在维护</title></circle>`);
            } else if (n.segments.length) {
                const last = n.segments.reduce((a, b) => a.end >= b.end ? a : b);
                if (last.endText) {
                    const endX = g.toX(last.end);
                    lifeMarkers.push(`<rect class="lin-life-end lin-tone-${n.tone}" data-end-marker="${esc(n.id)}" x="${(endX - 3.5).toFixed(1)}" y="${(y - 3.5).toFixed(1)}" width="7" height="7" rx="1.2"><title>${esc(n.label)}：维护期于 ${esc(last.endText)} 结束</title></rect>`);
                }
            }
        }

        for (const child of g.nodes) {
            if (!view.rows.has(child.id)) continue;
            for (const u of child.upstream) {
                const parent = g.byId.get(u.id);
                if (!view.rows.has(parent.id)) continue;
                const rel = LINEAGE_RELATIONS[u.relation];
                const py = view.rows.get(parent.id);
                const cy = view.rows.get(child.id);
                const primary = child.upstream[0].id === parent.id;
                const useTrunk = primary && rel.kind !== 'influence';
                const related = lineageSelected === child.id || lineageSelected === parent.id;
                const marker = rel.kind === 'claimed' ? 'lin-arrow-claimed' : (rel.kind === 'influence' ? 'lin-arrow-influence' : `lin-arrow-${parent.tone}`);
                let d;
                if (useTrunk) {
                    // 主谱系使用左侧主干线，沿空白列下行后从左侧接入子节点，避免穿过同级的其他节点。
                    const primaryXs = g.children.get(parent.id).filter((c) => c.primary).map((c) => g.byId.get(c.id).x);
                    const trunkX = parent.x + Math.max(.5, Math.min(4, Math.min(...primaryXs) - parent.x - 3));
                    const topY = py + g.PILL_H / 2 - .5;
                    const endX = child.x - 1.5;
                    const radius = Math.min(7, Math.max(1, (endX - trunkX) * .45));
                    d = `M ${trunkX.toFixed(1)} ${topY.toFixed(1)} L ${trunkX.toFixed(1)} ${(cy - radius).toFixed(1)} Q ${trunkX.toFixed(1)} ${cy.toFixed(1)} ${(trunkX + radius).toFixed(1)} ${cy.toFixed(1)} L ${endX.toFixed(1)} ${cy.toFixed(1)}`;
                } else {
                    // 附加上游（合并、局部复用、名称续作等）保留虚线曲线，以便与主干的归属关系区分。
                    const birthX = child.x - 10;
                    const onLifeline = ['active', 'dev'].includes(parent.state) && birthX > parent.x + parent.width + 12 && birthX <= nowX;
                    const sx = onLifeline ? birthX : parent.x + parent.width / 2;
                    const sy = onLifeline ? py : py + g.PILL_H / 2;
                    const tx = child.x + child.width * .72;
                    const ty = cy - g.PILL_H / 2 - 3;
                    const dy = ty - sy;
                    const bend = Math.max(14, Math.abs(tx - sx) * .42);
                    d = `M ${sx.toFixed(1)} ${sy.toFixed(1)} C ${(sx + bend).toFixed(1)} ${sy.toFixed(1)}, ${tx.toFixed(1)} ${(ty - dy * .5).toFixed(1)}, ${tx.toFixed(1)} ${ty.toFixed(1)}`;
                }
                const edgeClass = `lin-edge lin-tone-${parent.tone}${rel.kind === 'lineage' ? '' : ` lin-edge--${rel.kind}`}${related ? ' is-related' : ''}${primary ? ' lin-edge--primary' : ' lin-edge--secondary'}`;
                parts.push(`<path class="${edgeClass}" d="${d}" marker-end="url(#${marker})"></path>`);
            }
        }

        for (const n of g.nodes) {
            if (!view.rows.has(n.id)) continue;
            const y = view.rows.get(n.id);
            const cls = ['lin-node', `lin-tone-${n.tone}`, n.external ? 'lin-node--external' : '', `lin-node--${n.state}`, lineageSelected === n.id ? 'is-selected' : ''].filter(Boolean).join(' ');
            parts.push(`<g class="${cls}" data-lineage-id="${esc(n.id)}" role="button" tabindex="0" aria-label="${esc(n.label + '，' + lineageState(n) + (n.external ? '，' + lineageExternalTag(n) : ''))}"><title>${esc(n.label + ' · ' + lineageState(n))}</title><rect x="${n.x.toFixed(1)}" y="${(y - g.PILL_H / 2).toFixed(1)}" width="${n.width}" height="${g.PILL_H}" rx="5"></rect><text x="${(n.x + 12).toFixed(1)}" y="${y.toFixed(1)}" dominant-baseline="central">${esc(n.label)}</text></g>`);
        }
        parts.push(...lifeMarkers);

        const svg = $('#lineage-svg');
        svg.classList.remove('lineage-chart--vertical');
        svg.style.width = '';
        svg.style.minWidth = '';
        svg.setAttribute('width', g.W);
        svg.setAttribute('height', height);
        svg.setAttribute('viewBox', `0 0 ${g.W} ${height}`);
        svg.innerHTML = parts.join('');
        completeLineageRender(g);
    }

    function completeLineageRender(g) {
        $('#lineage-detail').innerHTML = lineageSelected && g.byId.has(lineageSelected)
            ? lineageDetail(g.byId.get(lineageSelected))
            : `<span class="lineage-hint">点击或聚焦任意节点，查看它的上游依据与下游分支。${g.unresolvedCount} 个未查到可公开证实上游的启动器已归入“独立 / 未明”，仍会全部显示在时间线上。</span>`;
        updateLineageFollowButton();
        updateLineageOrientationButton();
        positionLineageDetail();
    }

    function lineageState(n) {
        return n.external && n.state === 'inactive' ? '已停止' : (STATE[n.state] || STATE.unknown);
    }

    function lineageExternalTag(n) {
        if (n.badge) return n.badge;
        if (n.historic) return n.official ? '官方 · 历史名作' : '已停更名作';
        if (n.official) return '官方启动器';
        return n.legacy ? '早期世代' : '库外上游';
    }

    function lineageDetail(n) {
        const g = LINEAGE;
        const entry = n.entryObj;
        const sharesBandWithOtherRoot = g.nodes.some((other) => other.id !== n.id && other.rootKey === n.rootKey && !other.upstream.length);
        const relLabel = (key) => LINEAGE_RELATIONS[key]?.label || key;
        const upstreams = n.upstream.map((u) => {
            const parent = g.byId.get(u.id);
            const rel = LINEAGE_RELATIONS[u.relation];
            return `<li><span class="lineage-rel lineage-rel--${rel.kind}">${esc(rel.label)}</span><button type="button" class="lineage-goto" data-goto="${esc(parent.id)}">${esc(parent.label)}</button><span class="lineage-evidence"> — ${esc(u.evidence)}</span></li>`;
        }).join('');
        const kids = g.children.get(n.id).map((c) => {
            const child = g.byId.get(c.id);
            return `<button type="button" class="lineage-goto" data-goto="${esc(child.id)}">${esc(child.label)}</button><span class="lineage-evidence">（${esc(relLabel(c.relation))}）</span>`;
        }).join('、');
        const links = [];
        if (entry) {
            links.push(`<a href="${esc(safeUrl(entry.url))}" target="_blank" rel="noopener">官网</a>`);
            if (entry.repo) links.push(`<a href="${esc(safeUrl('https://github.com/' + entry.repo))}" target="_blank" rel="noopener">${esc(entry.repo)}</a>`);
        } else if (n.url) {
            links.push(`<a href="${esc(safeUrl(n.url))}" target="_blank" rel="noopener">上游资料</a>`);
        }
        const compats = (n.compat || []).map((key) => LINEAGE_COMPAT?.[key]).filter(Boolean);
        let periodText;
        if (n.segments.length) periodText = '维护期：' + n.segments.map((period) => `${period.startText || '起点不详'} → ${period.endText || '至今'}`).join('；');
        else periodText = `${n.startText ? '维护起点：' + n.startText : '起始时间不详'} · 终点不详`;
        return `<div class="lineage-detail-head">
                <h3 class="lineage-detail-title">${esc(n.label)}</h3>
                ${n.external ? `<span class="lineage-badge lineage-badge--external${n.legacy ? ' lineage-badge--legacy' : ''}">${esc(lineageExternalTag(n))}</span>` : ''}
                ${n.rootKey === 'unlinked' ? '<span class="lineage-badge lineage-badge--independent">独立 / 未明</span>' : ''}
                ${compats.map((c) => `<span class="lineage-badge lineage-badge--compat">${esc(c.label)}</span>`).join('')}
                <span class="lineage-badge">${esc(lineageState(n))}</span>
                <button type="button" class="lineage-detail-close" data-lineage-close aria-label="关闭详情" title="关闭详情">×</button>
            </div>
            <p class="lineage-detail-meta">${esc(periodText)}${entry ? ` · ${esc(GROUPS[entry.group] || entry.group)}` : ''}${!n.startText ? ' · 图中位置仅用于显示传承关系' : ''}</p>
            ${n.summary ? `<p>${esc(n.summary)}</p>` : ''}
            ${compats.length ? `<p class="lineage-compat"><b>兼容 ≠ 谱系：</b>${compats.map((c) => esc(c.description)).join(' ')}</p>` : ''}
            ${upstreams
                ? `<p class="lineage-subhead">上游与依据</p><ul class="lineage-upstreams">${upstreams}</ul>`
                : n.rootKey === 'unlinked'
                    ? '<p class="lineage-subhead">谱系状态</p><p class="lineage-evidence">未查到可公开证实的代码上游，暂列为“独立 / 未明”；格式兼容不等于代码沿袭。</p>'
                    : sharesBandWithOtherRoot
                        ? '<p class="lineage-subhead">关联节点</p><p class="lineage-evidence">它没有可核实的代码上游，只因名称、兼容或主题关联而排在同一色带；不是该家族的代码源头，也不代表与同带有代码亲缘。</p>'
                        : '<p class="lineage-subhead">谱系根节点</p><p class="lineage-evidence">它是所在家族的已知源头，未记录更早的代码上游。</p>'}
            ${kids ? `<p class="lineage-subhead">下游分支</p><p class="lineage-children">${kids}</p>` : ''}
            ${links.length ? `<p class="lineage-detail-links">${links.join('')}</p>` : ''}`;
    }

    function drawLineageVerticalTransposed(g) {
        // 纵向不是另一套谱系：直接以横向 g.layout() 的结果为母版，把“行”换成“列”、把时间轴转成上今下史。
        const view = g.layout(lineageFilter);
        const V = { left: 96, top: 62, plotHeight: 1240, colGap: 12, rightPad: 26 };
        const NH = 42;
        const dateLabel = new Map();
        const widths = new Map();
        const metric = document.createElement('canvas').getContext('2d');
        metric.font = '10px system-ui, sans-serif';
        const shortDate = (s) => {
            if (!s) return '?';
            if (/^\d{4}$/.test(s)) return s;
            const parts = s.split('/');
            return parts.length >= 2 ? parts[0] + '/' + parts[1] : s;
        };
        for (const n of g.nodes) {
            const label = n.segments.length
                ? n.segments.map((period) => `${shortDate(period.startText) || '?'}–${period.endText ? shortDate(period.endText) : '今'}`).join(' / ')
                : (n.startText ? `${shortDate(n.startText)}–终点不详` : '起止不详');
            dateLabel.set(n.id, label);
            widths.set(n.id, Math.max(n.width, Math.ceil(metric.measureText(label).width) + 24));
        }
        const toY = (t) => V.top + Math.max(0, Math.min(1, (g.now - t) / (g.now - g.domainStart))) * V.plotHeight;
        const visible = g.nodes.filter((n) => view.rows.has(n.id));
        const yAt = new Map();
        for (const n of visible) if (Number.isFinite(n.start)) yAt.set(n.id, toY(n.start));
        let missingY = visible.filter((n) => !yAt.has(n.id));
        while (missingY.length) {
            let progressed = false;
            for (let i = missingY.length - 1; i >= 0; i--) {
                const n = missingY[i];
                const downstream = g.children.get(n.id).filter((c) => c.primary).map((c) => g.byId.get(c.id)).filter((kid) => kid && view.rows.has(kid.id) && yAt.has(kid.id));
                if (!downstream.length) continue;
                yAt.set(n.id, Math.max(...downstream.map((kid) => yAt.get(kid.id))) + NH + 18);
                missingY.splice(i, 1);
                progressed = true;
            }
            if (!progressed) break;
        }
        const undatedY = V.top + V.plotHeight + 38;
        missingY.forEach((n, i) => yAt.set(n.id, undatedY + i * 46));

        // 唯一区别：横向的每一行变成独立的一列，列顺序完全沿用横向的家族 + DFS 行序，节点宽度按含日期的标签需求展开。
        const rowOrder = [...view.rows.entries()].sort((a, b) => a[1] - b[1]).map(([id]) => id);
        const positions = new Map();
        let cursor = V.left;
        for (const id of rowOrder) {
            positions.set(id, { x: cursor, y: yAt.get(id) });
            cursor += widths.get(id) + V.colGap;
        }
        const plotBottom = V.top + V.plotHeight;
        const maxNodeBottom = Math.max(...[...positions.values()].map((p) => p.y + NH / 2));
        const width = Math.max(g.W, Math.ceil(cursor - V.colGap + V.rightPad));
        const height = Math.max(plotBottom + 32, maxNodeBottom + 28);
        const parts = [];
        parts.push(`<defs>${g.tones.map((tone) => `<marker id="lin-arrow-${tone}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 Z" class="lin-arrow lin-tone-${tone}"></path></marker>`).join('')}<marker id="lin-arrow-claimed" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 Z" class="lin-arrow lin-arrow--claimed"></path></marker><marker id="lin-arrow-influence" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 Z" class="lin-arrow lin-arrow--influence"></path></marker></defs>`);

        for (const fam of g.orderedFamilies) {
            if (!g.nodes.some((n) => n.rootKey === fam && positions.has(n.id))) continue;
            const famNodes = g.nodes.filter((n) => n.rootKey === fam && positions.has(n.id));
            const left = Math.min(...famNodes.map((n) => positions.get(n.id).x)) - 10;
            const right = Math.max(...famNodes.map((n) => positions.get(n.id).x + widths.get(n.id))) + 10;
            const top = V.top - 24;
            const bottom = Math.max(plotBottom + 24, ...famNodes.map((n) => positions.get(n.id).y + NH / 2 + 12));
            parts.push(`<rect class="lin-band lin-tone-${LINEAGE_FAMILIES[fam].tone}" x="${left.toFixed(1)}" y="${top.toFixed(1)}" width="${(right - left).toFixed(1)}" height="${(bottom - top).toFixed(1)}" rx="7"></rect>`);
        }
        const axisLeft = V.left - 18;
        const axisLabelX = V.left - 25;
        const startYear = new Date(g.domainStart).getUTCFullYear();
        const endYear = new Date(g.now).getUTCFullYear();
        for (let year = startYear + 1; year <= endYear; year++) {
            const y = toY(Date.UTC(year, 0, 1));
            parts.push(`<line class="lin-grid" x1="${axisLeft}" y1="${y.toFixed(1)}" x2="${width - 12}" y2="${y.toFixed(1)}"></line>`);
            parts.push(`<text class="lin-axis-year" x="${axisLabelX}" y="${(y + 4).toFixed(1)}" text-anchor="end">${year}</text>`);
        }
        const nowY = toY(g.now);
        parts.push(`<line class="lin-now" x1="${axisLeft}" y1="${nowY.toFixed(1)}" x2="${width - 12}" y2="${nowY.toFixed(1)}"></line>`);
        parts.push(`<text class="lin-axis-now" x="${axisLabelX}" y="${(nowY + 4).toFixed(1)}" text-anchor="end">至今</text>`);

        // 横向的维护生命线向右；转置后从各节点独立列的顶部向上延伸，不会穿过其他列。
        const lifeMarkers = [];
        for (const n of visible) {
            const p = positions.get(n.id);
            const cx = p.x + widths.get(n.id) / 2;
            for (const [from, to] of lineageDormantPeriods(n, g.now)) {
                const bottomY = Math.min(toY(from), p.y - NH / 2);
                const topY = toY(to);
                if (bottomY > topY + 3) parts.push(`<line class="lin-life lin-life--dormant" data-lineage-id="${esc(n.id)}" data-life-status="dormant" x1="${cx.toFixed(1)}" y1="${topY.toFixed(1)}" x2="${cx.toFixed(1)}" y2="${bottomY.toFixed(1)}"></line>`);
            }
            for (const period of n.segments) {
                const bottomY = Math.min(toY(period.start), p.y - NH / 2);
                const topY = toY(period.end);
                if (bottomY > topY + 3) parts.push(`<line class="lin-life lin-life--maintained lin-tone-${n.tone}" data-lineage-id="${esc(n.id)}" data-life-status="maintained" x1="${cx.toFixed(1)}" y1="${topY.toFixed(1)}" x2="${cx.toFixed(1)}" y2="${bottomY.toFixed(1)}"></line>`);
            }
            const ongoing = n.segments.length && ['active', 'dev'].includes(n.state) && n.segments.some((period) => period.endText === null);
            if (ongoing) {
                const topY = toY(g.now);
                lifeMarkers.push(`<circle class="lin-life-now lin-tone-${n.tone}" data-ongoing-marker="${esc(n.id)}" cx="${cx.toFixed(1)}" cy="${topY.toFixed(1)}" r="3.8"><title>${esc(n.label)}：至今仍在维护</title></circle>`);
            } else if (n.segments.length) {
                const last = n.segments.reduce((a, b) => a.end >= b.end ? a : b);
                if (last.endText) {
                    const topY = toY(last.end);
                    lifeMarkers.push(`<rect class="lin-life-end lin-tone-${n.tone}" data-end-marker="${esc(n.id)}" x="${(cx - 3.5).toFixed(1)}" y="${(topY - 3.5).toFixed(1)}" width="7" height="7" rx="1.2"><title>${esc(n.label)}：维护期于 ${esc(last.endText)} 结束</title></rect>`);
                }
            }
        }

        // 横向上游支线是曲线，转置后仍是曲线：父列在左，接右侧；若附加关系逆着列序，则从左侧接出。
        for (const child of visible) {
            const cp = positions.get(child.id);
            for (const u of child.upstream.slice(1)) {
                const parent = g.byId.get(u.id);
                const pp = positions.get(parent.id);
                if (!pp) continue;
                const rel = LINEAGE_RELATIONS[u.relation];
                const related = lineageSelected === child.id || lineageSelected === parent.id;
                const marker = rel.kind === 'claimed' ? 'lin-arrow-claimed' : (rel.kind === 'influence' ? 'lin-arrow-influence' : `lin-arrow-${parent.tone}`);
                const rightward = cp.x >= pp.x;
                const sx = rightward ? pp.x + widths.get(parent.id) : pp.x;
                const tx = rightward ? cp.x - 3 : cp.x + widths.get(child.id) + 3;
                const sy = pp.y;
                const ty = cp.y;
                const bend = Math.max(18, Math.abs(tx - sx) * .36) * (rightward ? 1 : -1);
                const d = `M ${sx.toFixed(1)} ${sy.toFixed(1)} C ${(sx + bend).toFixed(1)} ${sy.toFixed(1)}, ${(tx - bend).toFixed(1)} ${ty.toFixed(1)}, ${tx.toFixed(1)} ${ty.toFixed(1)}`;
                parts.push(`<path class="lin-edge lin-edge--vertical-sub lin-tone-${parent.tone}${rel.kind === 'lineage' ? '' : ` lin-edge--${rel.kind}`}${related ? ' is-related' : ''} lin-edge--secondary" d="${d}" marker-end="url(#${marker})"></path>`);
            }
        }
        // 横向主谱系线从父节点左下方的主干向下、再向右接入子节点；转置后从父节点右下侧横向出行，再向上接入较新的子节点。
        for (const parent of visible) {
            const pp = positions.get(parent.id);
            const kids = g.children.get(parent.id).filter((c) => c.primary).map((c) => ({ info: c, node: g.byId.get(c.id) })).filter((pair) => pair.node && positions.has(pair.node.id));
            if (!kids.length) continue;
            const sx = pp.x + widths.get(parent.id) - .5;
            const sy = pp.y + NH / 2 - .5;
            for (const { info: edgeInfo, node: child } of kids) {
                const cp = positions.get(child.id);
                const cx = cp.x + widths.get(child.id) / 2;
                const childNewer = cp.y < pp.y;
                const endY = childNewer ? cp.y + NH / 2 + 3 : cp.y - NH / 2 - 3;
                const d = `M ${sx.toFixed(1)} ${sy.toFixed(1)} H ${cx.toFixed(1)} V ${endY.toFixed(1)}`;
                const rel = LINEAGE_RELATIONS[edgeInfo.relation];
                const related = lineageSelected === child.id || lineageSelected === parent.id;
                const marker = rel.kind === 'claimed' ? 'lin-arrow-claimed' : (rel.kind === 'influence' ? 'lin-arrow-influence' : `lin-arrow-${parent.tone}`);
                parts.push(`<path class="lin-edge lin-edge--vertical-main lin-tone-${parent.tone}${rel.kind === 'lineage' ? '' : ` lin-edge--${rel.kind}`}${related ? ' is-related' : ''} lin-edge--primary" d="${d}" marker-end="url(#${marker})"></path>`);
            }
        }

        for (const n of visible) {
            const p = positions.get(n.id);
            const cls = ['lin-node', `lin-tone-${n.tone}`, n.external ? 'lin-node--external' : '', `lin-node--${n.state}`, lineageSelected === n.id ? 'is-selected' : ''].filter(Boolean).join(' ');
            parts.push(`<g class="${cls}" data-lineage-id="${esc(n.id)}" role="button" tabindex="0" aria-label="${esc(n.label + '，' + dateLabel.get(n.id) + '，' + lineageState(n) + (n.external ? '，' + lineageExternalTag(n) : ''))}"><title>${esc(n.label + ' · ' + dateLabel.get(n.id) + ' · ' + lineageState(n))}</title><rect x="${p.x.toFixed(1)}" y="${(p.y - NH / 2).toFixed(1)}" width="${widths.get(n.id)}" height="${NH}" rx="6"></rect><text class="lin-node-label" x="${(p.x + 12).toFixed(1)}" y="${(p.y - 6).toFixed(1)}" dominant-baseline="central">${esc(n.label)}</text><text class="lin-node-date" x="${(p.x + 12).toFixed(1)}" y="${(p.y + 10).toFixed(1)}" dominant-baseline="central">${esc(dateLabel.get(n.id))}</text></g>`);
        }
        parts.push(...lifeMarkers);
        const svg = $('#lineage-svg');
        svg.classList.add('lineage-chart--vertical');
        svg.style.width = width + 'px';
        svg.style.minWidth = '100%';
        svg.setAttribute('width', width);
        svg.setAttribute('height', height);
        svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
        svg.innerHTML = parts.join('');
    }

    function buildLineageExportSvg(rasterOnly = false) {
        const svg = $('#lineage-svg');
        if (!svg || !svg.children.length) return null;
        const clone = svg.cloneNode(true);
        const originals = [svg, ...svg.querySelectorAll('*')];
        const copies = [clone, ...clone.querySelectorAll('*')];
        const props = ['fill', 'fill-opacity', 'stroke', 'stroke-width', 'stroke-dasharray', 'stroke-dashoffset', 'stroke-linecap', 'stroke-linejoin', 'opacity', 'font-family', 'font-size', 'font-weight', 'font-style', 'text-anchor', 'dominant-baseline', 'alignment-baseline', 'letter-spacing', 'visibility'];
        originals.forEach((original, index) => {
            const copy = copies[index];
            const computed = getComputedStyle(original);
            copy.setAttribute('style', props.map((prop) => `${prop}:${computed.getPropertyValue(prop)}`).join(';'));
            copy.removeAttribute('tabindex');
            copy.removeAttribute('role');
            if (copy.hasAttribute('aria-label')) copy.removeAttribute('aria-label');
        });
        // <title> 只为页面内的鼠标提示服务；带内联字体样式后部分 SVG 栅格器会把它当正文叠画在节点上。
        clone.querySelectorAll('title').forEach((title) => title.remove());
        // SVG 作为独立图片栅格化时，system-ui 别名在部分环境会丢个别字形；导出时落到明确的系统字体栈。
        clone.querySelectorAll('text').forEach((text) => text.style.setProperty('font-family', '"Segoe UI", Arial, "Microsoft YaHei", sans-serif'));
        // 组透明度在 SVG→Canvas 栅格化时会把部分字形合成黑块；导出图保持完整对比度，不套用页面上的归档淡化。
        clone.querySelectorAll('g').forEach((group) => group.style.setProperty('opacity', '1'));
        const width = Number(svg.getAttribute('width'));
        const height = Number(svg.getAttribute('height'));
        const textRuns = [];
        if (rasterOnly) {
            // Canvas 自己绘制文字，规避 Chrome 将独立 SVG 图片栅格化时偶发缺字/豆腐块的问题。
            for (const text of svg.querySelectorAll('text')) {
                const computed = getComputedStyle(text);
                let alpha = 1;
                for (let node = text; node && node !== svg; node = node.parentElement) alpha *= parseFloat(getComputedStyle(node).opacity) || 1;
                textRuns.push({
                    text: text.textContent,
                    x: Number(text.getAttribute('x')),
                    y: Number(text.getAttribute('y')),
                    fontStyle: computed.fontStyle,
                    fontWeight: computed.fontWeight,
                    fontSize: computed.fontSize,
                    fill: computed.fill,
                    anchor: computed.textAnchor,
                    baseline: computed.dominantBaseline,
                    alpha
                });
            }
            clone.querySelectorAll('text').forEach((text) => text.remove());
        }
        const background = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        background.setAttribute('x', '0');
        background.setAttribute('y', '0');
        background.setAttribute('width', String(width));
        background.setAttribute('height', String(height));
        background.setAttribute('fill', getComputedStyle($('.lineage-scroll')).backgroundColor || getComputedStyle(document.body).backgroundColor);
        clone.insertBefore(background, clone.firstChild);
        clone.removeAttribute('style');
        clone.removeAttribute('class');
        clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
        clone.setAttribute('width', String(width));
        clone.setAttribute('height', String(height));
        return { text: '<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(clone), width, height, textRuns };
    }

    function lineageExportFilename(extension) {
        const now = new Date();
        const stamp = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('');
        const filter = lineageFilter === 'all' ? 'all' : String(lineageFilter).replace(/[^a-z0-9-]/gi, '');
        return `launcherpk-lineage-${lineageOrientation}-${filter}-${stamp}.${extension}`;
    }

    function downloadLineageBlob(blob, filename) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 2000);
    }

    async function rasterizeLineageSvg(payload) {
        const svgBlob = new Blob([payload.text], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(svgBlob);
        try {
            const image = new Image();
            image.src = url;
            await new Promise((resolve, reject) => { image.onload = resolve; image.onerror = () => reject(new Error('浏览器无法栅格化 SVG')); });
            const maxSide = 12000;
            const maxArea = 36000000;
            const scale = Math.max(1, Math.min(2, maxSide / Math.max(payload.width, payload.height), Math.sqrt(maxArea / (payload.width * payload.height))));
            const canvas = document.createElement('canvas');
            canvas.width = Math.round(payload.width * scale);
            canvas.height = Math.round(payload.height * scale);
            const ctx = canvas.getContext('2d');
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
            ctx.save();
            ctx.textAlign = 'left';
            ctx.textBaseline = 'alphabetic';
            for (const run of payload.textRuns || []) {
                // 与 SVG 导出一样保持完整对比度；Canvas 对半透明文字会做次像素混色，归档标签会出现空心伪影。
                ctx.globalAlpha = 1;
                ctx.font = `${run.fontStyle} 400 ${parseFloat(run.fontSize) * scale}px Arial, "Microsoft YaHei", sans-serif`;
                ctx.fillStyle = run.fill;
                ctx.textAlign = 'left';
                ctx.textBaseline = run.baseline === 'central' ? 'middle' : 'alphabetic';
                const chars = [...run.text];
                const total = chars.reduce((sum, ch) => sum + ctx.measureText(ch).width, 0);
                let pen = run.x * scale - (run.anchor === 'middle' ? total / 2 : (run.anchor === 'end' ? total : 0));
                for (const ch of chars) {
                    ctx.fillText(ch, pen, run.y * scale);
                    pen += ctx.measureText(ch).width;
                }
            }
            ctx.restore();
            const blob = await new Promise((resolve, reject) => canvas.toBlob((result) => result ? resolve(result) : reject(new Error('浏览器无法生成 PNG')), 'image/png'));
            return { blob, width: canvas.width, height: canvas.height };
        } finally {
            URL.revokeObjectURL(url);
        }
    }

    async function exportLineage(format) {
        const btn = $('#lineage-export-toggle');
        const status = $('#lineage-export-status');
        const menu = $('#lineage-export-menu');
        if (!btn || !status || !menu) return;
        const options = [...menu.querySelectorAll('[data-export-format]')];
        menu.hidden = true;
        btn.setAttribute('aria-expanded', 'false');
        options.forEach((option) => { option.disabled = true; });
        status.textContent = '导出中…';
        try {
            await document.fonts.ready;
            if (format === 'svg') {
                const payload = buildLineageExportSvg();
                if (!payload) throw new Error('没有可导出的谱系图');
                downloadLineageBlob(new Blob([payload.text], { type: 'image/svg+xml;charset=utf-8' }), lineageExportFilename('svg'));
                status.textContent = `已导出 SVG · ${payload.width}×${payload.height}`;
            } else {
                const payload = buildLineageExportSvg(true);
                if (!payload) throw new Error('没有可导出的谱系图');
                const result = await rasterizeLineageSvg(payload);
                downloadLineageBlob(result.blob, lineageExportFilename('png'));
                status.textContent = `已导出 PNG · ${result.width}×${result.height}`;
            }
        } catch (error) {
            console.error('谱系图导出失败', error);
            status.textContent = '导出失败，请重试';
        } finally {
            options.forEach((option) => { option.disabled = false; });
        }
    }

    function updateLineageOrientationButton() {
        const btn = $('#lineage-orientation-toggle');
        if (!btn) return;
        const vertical = lineageOrientation === 'vertical';
        btn.setAttribute('aria-pressed', String(vertical));
        btn.title = vertical
            ? '当前为纵向时间轴：现在置顶、历史向下，并行分支各占独立列并按真实日期推进。点击恢复横向时间轴。'
            : '当前为横向时间轴。点击切换为纵向时间轴：现在置顶、历史向下，并行分支各有独立列。';
    }

    function updateLineageFollowButton() {
        const btn = $('#lineage-follow-toggle');
        if (!btn) return;
        btn.setAttribute('aria-pressed', String(lineageFollow));
        btn.title = lineageFollow
            ? '已开启：选中节点的详情会浮在节点旁并跟随滚动；点击关闭，恢复显示在图下方。'
            : '已关闭：详情显示在图下方；点击开启悬浮跟随，让详情贴在选中节点旁并随滚动移动。';
    }

    function clearLineageFloating() {
        const el = $('#lineage-detail');
        if (!el) return;
        el.classList.remove('lineage-detail--floating');
        el.style.left = '';
        el.style.top = '';
        el.style.visibility = '';
    }

    function positionLineageDetail() {
        const el = $('#lineage-detail');
        if (!el) return;
        const selected = lineageSelected && LINEAGE && LINEAGE.byId.has(lineageSelected)
            ? $('#lineage-svg').querySelector(`.lin-node[data-lineage-id="${lineageSelected}"]`)
            : null;
        if (!lineageFollow || !selected) {
            clearLineageFloating();
            return;
        }
        el.classList.add('lineage-detail--floating');
        el.style.visibility = 'visible';
        const anchor = selected.getBoundingClientRect();
        const scroller = $('.lineage-scroll').getBoundingClientRect();
        const vw = document.documentElement.clientWidth;
        const vh = window.innerHeight;
        const visible = anchor.bottom > Math.max(scroller.top, 0)
            && anchor.top < Math.min(scroller.bottom, vh)
            && anchor.right > Math.max(scroller.left, 0)
            && anchor.left < Math.min(scroller.right, vw);
        if (!visible) {
            el.style.visibility = 'hidden';
            return;
        }
        const card = el.getBoundingClientRect();
        const gap = 14;
        const edge = 12;
        let left;
        let top;
        if (vw <= 720) {
            left = edge;
            // 窄屏像底部/顶部抽屉：始终放在与节点相反的一侧，尽量不挡住当前节点。
            top = anchor.top > vh / 2 ? edge : Math.max(edge, vh - card.height - edge);
        } else {
            let beside = true;
            const right = anchor.right + gap;
            const leftSide = anchor.left - gap - card.width;
            if (right + card.width <= vw - edge) {
                left = right;
            } else if (leftSide >= edge) {
                left = leftSide;
            } else {
                beside = false;
                left = Math.min(vw - edge - card.width, Math.max(edge, anchor.left + anchor.width / 2 - card.width / 2));
            }
            top = anchor.top + anchor.height / 2 - card.height / 2;
            if (!beside) {
                const below = anchor.bottom + gap;
                const above = anchor.top - gap - card.height;
                if (below + card.height <= vh - edge) top = below;
                else if (above >= edge) top = above;
            }
            left = Math.max(edge, Math.min(vw - edge - card.width, left));
            top = Math.max(edge, Math.min(vh - edge - card.height, top));
        }
        el.style.left = Math.round(left) + 'px';
        el.style.top = Math.round(top) + 'px';
    }

    function scheduleLineagePosition() {
        if (!lineageFollow || lineageFollowFrame) return;
        lineageFollowFrame = requestAnimationFrame(() => {
            lineageFollowFrame = 0;
            positionLineageDetail();
        });
    }

    function chooseLineage(id, focusNode) {
        if (!LINEAGE || !LINEAGE.byId.has(id)) return;
        const n = LINEAGE.byId.get(id);
        lineageSelected = id;
        if (lineageFilter !== 'all' && lineageFilter !== n.rootKey) lineageFilter = 'all';
        renderLineage();
        if (focusNode) {
            const el = $('#lineage-svg').querySelector(`[data-lineage-id="${id}"]`);
            if (el) el.focus({ preventScroll: true });
        }
    }

    function bindLineage() {
        if (!LINEAGE) return;
        $('#lineage-follow-toggle').addEventListener('click', () => {
            lineageFollow = !lineageFollow;
            try { localStorage.setItem('launcherpk.lineage.follow', lineageFollow ? '1' : '0'); } catch (e) { /* 忽略 */ }
            updateLineageFollowButton();
            positionLineageDetail();
        });
        $('#lineage-orientation-toggle').addEventListener('click', () => {
            lineageOrientation = lineageOrientation === 'vertical' ? 'horizontal' : 'vertical';
            try { localStorage.setItem('launcherpk.lineage.orientation', lineageOrientation); } catch (e) { /* 忽略 */ }
            updateLineageOrientationButton();
            renderLineage();
            $('.lineage-scroll').scrollLeft = 0;
            requestAnimationFrame(() => { $('.lineage-scroll').scrollLeft = 0; scheduleLineagePosition(); });
        });
        const exportToggle = $('#lineage-export-toggle');
        const exportMenu = $('#lineage-export-menu');
        const exportStatus = $('#lineage-export-status');
        const setExportMenuOpen = (open) => {
            if (!exportToggle || !exportMenu) return;
            exportMenu.hidden = !open;
            exportToggle.setAttribute('aria-expanded', String(open));
            if (open && exportStatus) exportStatus.textContent = '';
        };
        if (exportToggle && exportMenu) {
            exportToggle.addEventListener('click', () => setExportMenuOpen(exportMenu.hidden));
            exportMenu.addEventListener('click', (ev) => {
                const option = ev.target.closest('[data-export-format]');
                if (option && !option.disabled) exportLineage(option.dataset.exportFormat);
            });
            document.addEventListener('click', (ev) => {
                if (!exportMenu.hidden && !ev.target.closest('.lineage-export')) setExportMenuOpen(false);
            });
            document.addEventListener('keydown', (ev) => {
                if (ev.key === 'Escape' && !exportMenu.hidden) {
                    setExportMenuOpen(false);
                    exportToggle.focus();
                }
            });
        }
        window.addEventListener('scroll', scheduleLineagePosition, { passive: true });
        window.addEventListener('resize', scheduleLineagePosition);
        $('.lineage-scroll').addEventListener('scroll', scheduleLineagePosition, { passive: true });
        $('#lineage-families').addEventListener('click', (ev) => {
            const b = ev.target.closest('button[data-family]');
            if (!b) return;
            lineageFilter = b.dataset.family;
            lineageSelected = null;
            renderLineage();
            const wrap = $('.lineage-scroll');
            if (lineageFilter === 'all' || lineageOrientation === 'vertical') {
                wrap.scrollLeft = 0;
            } else {
                const firstX = Math.min(...LINEAGE.nodes.filter((n) => n.rootKey === lineageFilter).map((n) => n.x));
                const scale = $('#lineage-svg').getBoundingClientRect().width / LINEAGE.W;
                wrap.scrollLeft = Math.max(0, firstX * scale - 18);
            }
            const fresh = $(`#lineage-families button[data-family="${lineageFilter}"]`);
            if (fresh) fresh.focus({ preventScroll: true });
        });
        const pick = (ev, focusNode) => {
            const g = ev.target.closest('[data-lineage-id]');
            if (!g) return;
            chooseLineage(g.dataset.lineageId, focusNode);
        };
        $('#lineage-svg').addEventListener('click', (ev) => pick(ev, false));
        $('#lineage-svg').addEventListener('keydown', (ev) => {
            if (ev.key !== 'Enter' && ev.key !== ' ') return;
            ev.preventDefault();
            pick(ev, true);
        });
        $('#lineage-detail').addEventListener('click', (ev) => {
            if (ev.target.closest('[data-lineage-close]')) {
                lineageSelected = null;
                renderLineage();
                return;
            }
            const b = ev.target.closest('[data-goto]');
            if (b) chooseLineage(b.dataset.goto, true);
        });
    }

    // ---------- 启动 ----------

    renderHero();
    renderTally();
    renderFilters();
    bindBoard();
    renderBoard();
    renderTimeline();
    renderExtra();
    bindPk();
    renderPkTray();
    bindLineage();
    renderLineage();
    if (gh) $('#btn-gh').textContent = '刷新 GitHub 星标';
    $('#btn-gh').addEventListener('click', loadGitHub);
})();
