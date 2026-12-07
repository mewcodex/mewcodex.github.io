(() => {
    const copy = mergeUiText(COMMON_UI_TEXT, {
        en: {
            headerTitle: 'Mewgenics Encyclopedia',
            title: 'Cat Appearance', preview: 'Cat preview', action: 'Animation', frame: 'Frame', clawTips: 'Extra claw tips',
            parts: 'Parts and mutations', palettes: 'Palettes', random: 'Randomize', reset: 'Reset cat', play: 'Play', pause: 'Pause',
            partFilter: 'Show', paletteFilter: 'Source', paletteSearch: 'Palette ID or hex color',
            search: 'Search', previous: 'Previous', next: 'Next', loading: 'Loading cat parts and animations…',
            error: 'The cat assets failed to load. Reload the page to retry.',
            assetError: 'This preview could not load its images. Try choosing another part.',
            noMatches: 'No matches found.', detail: 'Mutation details', missingPart: 'Absent',
            all: 'All', ordinary: 'Ordinary', mutation: 'Mutations', defect: 'Birth defects',
            standard: 'Standard', custom: 'Preset cats', palette: 'Palette', presetStyle: 'Preset parts',
            presets: 'Preset cats', presetFilter: 'Version', presetSearch: 'Search name or ID', base: 'Base versions', champion: 'Champion',
            viewPreview: 'View preview', presetError: 'The preset list failed to load. Reload the page to retry.',
            colorClosest: 'Sorted by nearest fur swatch', body: 'Body', head: 'Head', frontLegs: 'Front legs', hindLegs: 'Hind legs',
            tail: 'Tail', ears: 'Ears', eyes: 'Eyes', eyebrows: 'Brows', mouth: 'Mouth', texture: 'Fur pattern',
            footerSource: 'Free fan site with data from the game’s 2D cat assets.',
        },
        zh: {
            headerTitle: 'Mewgenics 百科',
            title: '猫咪外观', preview: '猫咪预览', action: '动作', frame: '帧', clawTips: '额外爪尖',
            parts: '部位与变异', palettes: '调色板', random: '随机外观', reset: '重置猫咪', play: '播放', pause: '暂停',
            partFilter: '筛选', paletteFilter: '来源', paletteSearch: '调色板编号或十六进制色值',
            search: '搜索', previous: '上一页', next: '下一页', loading: '正在加载猫咪部位和动作…',
            error: '猫咪素材加载失败，请刷新页面重试。',
            assetError: '当前预览的图片未能加载，请尝试选择其他部位。',
            noMatches: '没有找到匹配项。', detail: '查看变异详情', missingPart: '缺失',
            all: '全部', ordinary: '普通部位', mutation: '变异', defect: '先天缺陷',
            standard: '常规', custom: '预设猫咪', palette: '调色板', presetStyle: '预设部位',
            presets: '预设猫咪', presetFilter: '版本', presetSearch: '搜索名称或编号', base: '普通版本', champion: '冠军版本',
            viewPreview: '查看预览', presetError: '预设列表加载失败，请刷新页面重试。',
            colorClosest: '已按最接近的毛色色块排序', body: '身体', head: '头部', frontLegs: '前肢', hindLegs: '后肢',
            tail: '尾巴', ears: '耳朵', eyes: '眼睛', eyebrows: '眉毛', mouth: '嘴巴', texture: '毛纹',
            footerSource: '这是一个免费同人站点，数据来自游戏猫咪素材。',
        },
    });
    const actionLabels = {
        neutral: '中立', standingIdle: '站立', sittingIdle: '坐着', layingIdle: '趴着',
        sleepingIdle: '睡觉', oldIdle: '年迈时站立', proudIdle: '得意', angryIdle: '生气',
        scaredIdle: '害怕', scaredSittingIdle: '害怕地坐着', scaredLayingIdle: '害怕地趴着',
        standingToSitting: '站到坐', sittingToStanding: '坐到站', standingToLaying: '站到趴',
        layingToStanding: '趴到站', sittingToLaying: '坐到趴', layingToSitting: '趴到坐',
        walk: '走路', run: '跑步', walkTimid: '胆怯地走', jumpFull: '跳跃', jumpStart: '起跳',
        jumpUp: '上升', jumpUpDownTransition: '跳跃转折', jumpDown: '下落', jumpLand: '落地',
        walkProud: '昂首走路', walkOld: '年迈时走路', swat: '挥爪', hit: '受击',
        cleanSelf: '梳洗', stretch: '伸懒腰', scratching: '抓挠', pooping: '排便',
        hairballCough: '咳毛球', puking: '呕吐', humpCombo: '交配（双猫）', humping: '交配',
        beingHumped: '交配（另一方）', givingBirthCombo: '生产', birthGiver: '产仔',
        die: '倒地', licking: '舔舐', brushup: '蹭靠', eating: '进食', playfulRoll: '打滚',
        playWithObject: '玩耍', spazOut: '抽动', bringPet: '带来小动物', buttWiggle: '摇屁股',
        showButt: '抬起屁股', hissing: '哈气', fallHard: '重摔', dead: '倒地静止',
        ragdoll2air: '抛起', fallDead: '跌落后倒地', pose_sit: '坐姿', in_box_center: '在箱中',
        pipe_down: '进入管道', in_box_side: '在箱边', dragging: '拖行', ragdoll: '布娃娃姿势',
        ragdoll_dead: '倒地姿势',
    };
    const partSlots = {
        body: ['body'], head: ['head'], frontLegs: ['arm1', 'arm2'], hindLegs: ['leg1', 'leg2'],
        tail: ['tail'], ears: ['ears', 'rightEar'], eyes: ['eyes', 'rightEye'],
        eyebrows: ['eyebrows', 'rightBrow'], mouth: ['mouth'], texture: ['texture'],
    };
    const parts = Object.keys(partSlots);
    const limbGroups = ['frontLegs', 'hindLegs'];
    const assetGroup = group => limbGroups.includes(group) ? 'legs' : group;
    const spriteGroups = Object.fromEntries(parts.flatMap(group => partSlots[group].map(slot => [slot, assetGroup(group)])));
    spriteGroups.rightEye = 'rightEye';
    const tilePageSize = 36;
    const presetPageSize = 24;
    const assetUrl = name => `cat-assets/${name}?v=3`;
    const defaultAction = 'standingIdle';
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const get = id => document.getElementById(id);
    let lang = initLanguage('en');
    const t = createTranslator(copy);
    const canvas = get('catCanvas');
    const context = canvas.getContext('2d');
    const atlases = new Map();
    const mutationByPart = new Map();

    let catalog;
    let presets;
    let presetPage = 0;
    let activePreset = null;
    let part = 'body';
    let partPage = 0;
    let selection;
    let palette;
    let textureOverrides = {};
    let expression = 'default';
    let showClaws = false;
    let clip = defaultAction;
    let playing = !reducedMotion.matches;
    let frame = 0;
    let lastTick = 0;
    let preview;
    let previewRevision = 0;
    let previewError = false;

    function languageLabel() {
        document.title = `${t('title')} | ${t('headerTitle')}`;
        document.querySelectorAll('[data-copy]').forEach(element => {
            element.textContent = t(element.dataset.copy);
        });
        document.querySelectorAll('.lang-link').forEach(button => {
            const active = button.dataset.lang === lang;
            button.classList.toggle('active', active);
            button.setAttribute('aria-pressed', String(active));
        });
        for (const link of document.querySelectorAll('#navbarMount .navbar a, #navMiscMenu a')) {
            if (link.id === 'navCats') continue;
            link.textContent = COMMON_UI_TEXT[lang][link.id] || link.textContent;
        }
        const misc = document.querySelector('#navMisc .nav-dropdown-label');
        if (misc) misc.textContent = COMMON_UI_TEXT[lang].navMisc;
        updateNavbarLinks();
        updateAnnouncementLanguageButtons();
        loadAnnouncementContent();
        canvas.setAttribute('aria-label', t('preview'));
        renderControls();
    }

    function titleCase(key) {
        const readable = key.replaceAll('_', ' ').replace(/([a-z])([A-Z])/g, '$1 $2');
        return readable[0].toUpperCase() + readable.slice(1);
    }

    function fillSelect(select, entries, preferred) {
        const value = preferred ?? select.value;
        select.replaceChildren(...entries.map(([key, label]) => new Option(label, key)));
        if (entries.some(([key]) => key === value)) select.value = value;
    }

    function renderControls() {
        if (!catalog) return;
        fillSelect(get('actionSelect'), Object.keys(catalog.actions).map(key =>
            [key, lang === 'zh' ? actionLabels[key] || titleCase(key) : titleCase(key)]), clip);
        fillSelect(get('partFilter'), ['all', 'ordinary', 'mutation', 'defect', 'presetStyle'].map(key => [key, t(key)]));
        fillSelect(get('paletteFilter'), ['all', 'standard', 'custom'].map(key => [key, t(key)]));
        fillSelect(get('presetFilter'), ['all', 'base', 'champion'].map(key => [key, t(key)]));
        renderParts();
        renderPalettes();
        renderPresets();
        updatePlayback();
    }

    function makeButton(label, selected) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = label;
        button.setAttribute('aria-pressed', String(selected));
        return button;
    }

    function mutationFor(group, id) {
        return mutationByPart.get(`${group === 'texture' ? 'fur' : assetGroup(group)}:${id}`);
    }

    function partType(group, id, mutation) {
        if (mutation) return mutation.is_birth_defect ? 'defect' : 'mutation';
        return id <= catalog.ordinaryCounts[assetGroup(group)] ? 'ordinary' : 'presetStyle';
    }

    function selectedIds(group) {
        return [...new Set(partSlots[group].map(slot => selection[slot]))];
    }

    function renderPartButtons() {
        get('partButtons').replaceChildren(...parts.map(group => {
            const button = makeButton(`${t(group)} · ${selectedIds(group).join(' / ')}`, part === group);
            button.dataset.part = group;
            return button;
        }));
    }

    function renderPartDetail() {
        const detail = get('partDetail');
        detail.replaceChildren();
        for (const id of selectedIds(part)) {
            const mutation = mutationFor(part, id);
            const row = document.createElement('div');
            row.textContent = [t(part), `#${id}`, t(partType(part, id, mutation)), mutation?.raw_comment?.split('//')[0].trim()]
                .filter(Boolean).join(' · ');
            if (mutation) {
                const link = document.createElement('a');
                link.href = `mutations.html?lang=${lang}#${encodeURIComponent(`${mutation.part}:${id}`)}`;
                link.textContent = t('detail');
                row.append(link);
            }
            detail.append(row);
        }
    }

    function thumbnail(tile) {
        const [file, x, y, width, height] = tile;
        const [atlasWidth, atlasHeight] = catalog.atlases[file];
        const scale = Math.min(48 / width, 43 / height, 1.4);
        const result = document.createElement('span');
        result.setAttribute('aria-hidden', 'true');
        result.style.width = `${width * scale}px`;
        result.style.height = `${height * scale}px`;
        result.style.backgroundImage = `url("${assetUrl(file)}")`;
        result.style.backgroundSize = `${atlasWidth * scale}px ${atlasHeight * scale}px`;
        result.style.backgroundPosition = `${-x * scale}px ${-y * scale}px`;
        return result;
    }

    function renderParts() {
        renderPartButtons();
        renderPartDetail();
        get('clawControl').hidden = !limbGroups.includes(part);
        get('showClaws').checked = showClaws;
        const query = get('partSearch').value.trim().toLowerCase().replace(/^#/, '');
        const filter = get('partFilter').value;
        const matches = Object.entries(catalog.parts[assetGroup(part)]).filter(([id]) => {
            const mutation = mutationFor(part, id);
            const searchable = [id, mutation?.display_name, mutation?.description_texts?.en, mutation?.description_texts?.zh];
            return (filter === 'all' || filter === partType(part, Number(id), mutation))
                && (!query || searchable.some(text => text?.toLowerCase().includes(query)));
        });
        const pageCount = Math.max(1, Math.ceil(matches.length / tilePageSize));
        partPage = Math.min(partPage, pageCount - 1);
        const displayed = matches.slice(partPage * tilePageSize, (partPage + 1) * tilePageSize);
        const current = selectedIds(part);
        const buttons = displayed.map(([id, entry]) => {
            const mutation = mutationFor(part, id);
            const description = entry.empty ? t('missingPart') : mutation?.raw_comment;
            const caption = description ? `#${id} ${description}` : `#${id}`;
            const tile = makeButton('', current.includes(Number(id)));
            tile.className = 'cat-tile';
            tile.dataset.id = id;
            tile.title = caption;
            const label = document.createElement('span');
            label.className = 'cat-tile-name';
            label.textContent = caption;
            const art = limbGroups.includes(part) ? catalog.parts[legArtwork(id)][id].art : entry.art;
            if (art) tile.append(thumbnail(art));
            else tile.append(document.createTextNode('∅'));
            tile.append(label);
            return tile;
        });
        get('partResults').replaceChildren(...(buttons.length ? buttons : [document.createTextNode(t('noMatches'))]));
        get('partPage').textContent = `${partPage + 1} / ${pageCount} · ${matches.length}`;
        get('partPrev').disabled = partPage === 0;
        get('partNext').disabled = partPage >= pageCount - 1;
    }

    function rgb(hex) {
        return hex.slice(1).match(/../g).map(chunk => Number.parseInt(chunk, 16));
    }

    function furSwatches(entry) {
        return entry.colors.slice(1, 8);
    }

    function nearestSwatch(entry, target) {
        return Math.min(...furSwatches(entry).map(hex =>
            rgb(hex).reduce((distance, component, index) => distance + (component - target[index]) ** 2, 0)));
    }

    function paletteLabel(entry) {
        return `${t('palette')} #${entry.id} · ${t(entry.standard ? 'standard' : 'custom')}`;
    }

    function renderPalettes() {
        const filter = get('paletteFilter').value;
        const query = get('paletteSearch').value.trim().toLowerCase();
        const pureHex = query.replace(/^#/, '');
        const hexQuery = (/^#[0-9a-f]{3}$/i.test(query) || /^[0-9a-f]{6}$/i.test(pureHex))
            ? rgb(`#${pureHex.length === 3 ? [...pureHex].map(c => c.repeat(2)).join('') : pureHex}`)
            : null;
        const matching = catalog.palettes.filter(entry => filter === 'all' || entry.standard === (filter === 'standard'));
        const shown = hexQuery
            ? matching.sort((a, b) => nearestSwatch(a, hexQuery) - nearestSwatch(b, hexQuery))
            : matching.filter(entry => !query || String(entry.id) === query || furSwatches(entry).some(color => color.includes(query)));
        get('colorStatus').textContent = shown.length ? (hexQuery ? t('colorClosest') : '') : t('noMatches');
        get('activePalette').textContent = paletteLabel(palette);
        get('paletteResults').replaceChildren(...shown.map(entry => {
            const label = paletteLabel(entry);
            const tile = makeButton('', entry.id === palette.id);
            tile.className = 'cat-tile';
            tile.dataset.palette = entry.id;
            const swatches = document.createElement('span');
            swatches.className = 'cat-swatches';
            for (const color of furSwatches(entry)) {
                const swatch = document.createElement('span');
                swatch.style.backgroundColor = color;
                swatch.title = color;
                swatches.append(swatch);
            }
            const caption = document.createElement('span');
            caption.textContent = `#${entry.id}`;
            tile.setAttribute('aria-label', `${label} · ${furSwatches(entry).join(' ')}`);
            tile.append(swatches, caption);
            return tile;
        }));
    }

    function presetLabel(preset) {
        const name = preset.names?.[lang] || preset.names?.en || titleCase(preset.id.replace(/_Champion$/, ''));
        return preset.id.endsWith('_Champion') ? `${name} · ${t('champion')}` : name;
    }

    function showActivePreset() {
        get('activePreset').textContent = activePreset ? presetLabel(activePreset) : '';
        get('presetPreviewLink').hidden = !activePreset;
        get('presetResults').querySelectorAll('[data-preset]').forEach(button => {
            button.setAttribute('aria-pressed', String(button.dataset.preset === activePreset?.id));
        });
    }

    function renderPresets() {
        const results = get('presetResults');
        const pagination = get('presetPagination');
        if (!presets) {
            results.textContent = t('presetError');
            pagination.hidden = true;
            return;
        }
        const query = get('presetSearch').value.trim().toLowerCase().replace(/[\s_'’-]+/g, '');
        const filter = get('presetFilter').value;
        const matches = presets.filter(preset => {
            const kind = preset.id.endsWith('_Champion') ? 'champion' : 'base';
            return (filter === 'all' || filter === kind) && (!query || [preset.id, presetLabel(preset),
                preset.names?.en, preset.names?.zh].some(name => name?.toLowerCase().replace(/[\s_'’-]+/g, '').includes(query)));
        });
        const pages = Math.max(1, Math.ceil(matches.length / presetPageSize));
        presetPage = Math.min(presetPage, pages - 1);
        const buttons = matches.slice(presetPage * presetPageSize, (presetPage + 1) * presetPageSize).map(preset => {
            const label = presetLabel(preset);
            const button = makeButton(label, activePreset?.id === preset.id);
            button.dataset.preset = preset.id;
            if (label !== preset.id) {
                const identifier = document.createElement('small');
                identifier.textContent = preset.id;
                button.append(identifier);
            }
            return button;
        });
        results.replaceChildren(...(buttons.length ? buttons : [document.createTextNode(t('noMatches'))]));
        pagination.hidden = !matches.length;
        get('presetPage').value = `${presetPage + 1} / ${pages} · ${matches.length}`;
        get('presetPrev').disabled = presetPage === 0;
        get('presetNext').disabled = presetPage + 1 >= pages;
        showActivePreset();
    }

    function setPart(group, id) {
        for (const slot of partSlots[group]) {
            selection[slot] = id;
            delete textureOverrides[slot];
        }
    }

    function clearActivePreset() {
        activePreset = null;
        showActivePreset();
    }

    function applyPreset(preset) {
        activePreset = preset;
        selection = { ...preset.parts };
        textureOverrides = { ...preset.textures };
        showClaws = preset.claws === 1;
        palette = catalog.palettes.find(entry => entry.id === preset.palette) || catalog.palettes[0];
        expression = preset.expression || 'default';
        showActivePreset();
        renderParts();
        renderPalettes();
        refreshPreview();
    }

    function fetchAtlas(filename) {
        const existing = atlases.get(filename);
        if (existing) {
            atlases.delete(filename);
            atlases.set(filename, existing);
            return existing;
        }
        const image = new Image();
        image.src = assetUrl(filename);
        const decoded = image.decode().then(() => image).catch(error => {
            if (atlases.get(filename) === decoded) atlases.delete(filename);
            throw error;
        });
        atlases.set(filename, decoded);
        if (atlases.size > 14) atlases.delete(atlases.keys().next().value);
        return decoded;
    }

    async function drawTile(target, tile, x = 0, y = 0) {
        const [file, sx, sy, width, height] = tile;
        const image = await fetchAtlas(file);
        target.drawImage(image, sx, sy, width, height, x, y, width, height);
    }

    async function makeSprite(group, partId, patternId, colors) {
        const entry = catalog.parts[group]?.[partId];
        if (!entry?.art) return null;
        const [, , , width, height] = entry.art;
        const image = document.createElement('canvas');
        image.width = width;
        image.height = height;
        const target = image.getContext('2d', { willReadFrequently: true });
        const texture = catalog.parts[entry.pattern]?.[patternId];
        if (texture?.art) {
            target.translate(-entry.x, -entry.y);
            target.transform(...entry.textureTransform);
            await drawTile(target, texture.art, texture.x, texture.y);
            target.resetTransform();
            target.globalCompositeOperation = 'destination-in';
            await drawTile(target, entry.mask);
            target.globalCompositeOperation = 'source-over';
            await drawTile(target, entry.ink);
        } else {
            await drawTile(target, entry.art);
        }
        const pixels = target.getImageData(0, 0, width, height);
        for (let i = 0; i < pixels.data.length; i += 4) {
            const gray = pixels.data[i];
            if (!pixels.data[i + 3] || gray !== pixels.data[i + 1] || gray !== pixels.data[i + 2]) continue;
            const [r, g, b] = colors[Math.round(gray * 15 / 255)];
            pixels.data[i] = r;
            pixels.data[i + 1] = g;
            pixels.data[i + 2] = b;
        }
        target.putImageData(pixels, 0, 0);
        return { image, x: entry.x, y: entry.y, face: entry.face };
    }

    function legArtwork(id) {
        return !showClaws && catalog.parts.bareLegs[id] ? 'bareLegs' : 'legs';
    }

    function facePose(name, blend) {
        const face = catalog.expressions[name && name !== 'default' ? name : expression];
        if (!blend) return face;
        const [targetName, weight] = blend;
        const target = catalog.expressions[targetName];
        // The rig mixes continuous fields and switches the eye/mouth clips past half weight.
        const mix = key => face[key].map((value, i) => value + (target[key][i] - value) * weight);
        return {
            ...(weight > 0.5 ? target : face),
            shift: mix('shift'),
            browRise: mix('browRise'),
            browAngle: mix('browAngle'),
            earAngle: mix('earAngle'),
        };
    }

    function frameLayers(frameParts, sprites) {
        return frameParts.flatMap(([group, raw, faceName, blend]) => {
            const sprite = sprites[group];
            if (!sprite) return [];
            const matrix = new DOMMatrix(raw);
            if (group !== 'head' || !sprite.face) return [[sprite, matrix]];
            const pose = facePose(faceName, blend);
            const feature = (key, anchor, dx = 0, dy = 0, angle = 0) => {
                const art = sprites[key];
                const placement = sprite.face[anchor];
                return art && placement
                    ? [[art, matrix.translate(dx, dy).multiply(new DOMMatrix(placement)).rotate(angle)]]
                    : [];
            };
            const base = [
                ...feature('ears', 'lear', 0, 0, pose.earAngle[0]),
                ...feature('rightEar', 'rear', 0, 0, pose.earAngle[1]),
                [sprite, matrix],
            ];
            if (pose.back) return base;
            const [x, y] = pose.shift;
            const browRise = catalog.expressions.default.browRise;
            const leftEye = pose.eyes === 'closed' ? 'eyesClosed' : 'eyes';
            const rightEye = pose.eyes === 'closed' ? 'rightEyeClosed' : 'rightEye';
            const mouth = {open: 'mouthOpen', smile: 'mouthSmile'}[pose.mouth] || 'mouth';
            return [
                ...base,
                ...feature(leftEye, 'leye', x, y), ...feature(rightEye, 'reye', x, y),
                ...feature('eyebrows', 'lbrow', x, y + browRise[0] - pose.browRise[0], pose.browAngle[0]),
                ...feature('rightBrow', 'rbrow', x, y + browRise[1] - pose.browRise[1], pose.browAngle[1]),
                ...feature(mouth, 'mouth', x, y),
            ];
        });
    }

    function stageTransform(frames) {
        let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
        for (const layers of frames) {
            for (const [{image, x, y}, matrix] of layers) {
                for (const cx of [x, x + image.width]) {
                    for (const cy of [y, y + image.height]) {
                        const point = matrix.transformPoint({x: cx, y: cy});
                        left = Math.min(left, point.x);
                        right = Math.max(right, point.x);
                        top = Math.min(top, point.y);
                        bottom = Math.max(bottom, point.y);
                    }
                }
            }
        }
        const width = right - left;
        const height = bottom - top;
        const scale = Math.min((canvas.width - 56) / width, (canvas.height - 52) / height, 2.2);
        return {
            scale,
            x: (canvas.width - width * scale) / 2 - left * scale,
            y: (canvas.height - height * scale) / 2 - top * scale,
        };
    }

    function drawFrame() {
        if (!preview) return;
        const {frames, stage} = preview;
        context.resetTransform();
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.translate(stage.x, stage.y);
        context.scale(stage.scale, stage.scale);
        for (const [sprite, matrix] of frames[frame] || []) {
            context.save();
            context.transform(matrix.a, matrix.b, matrix.c, matrix.d, matrix.e, matrix.f);
            context.drawImage(sprite.image, sprite.x, sprite.y);
            context.restore();
        }
    }

    function updatePlayback() {
        const action = catalog.actions[clip];
        get('playToggle').textContent = t(playing ? 'pause' : 'play');
        get('playToggle').disabled = action.frames.length <= 1;
        get('frameSlider').max = action.frames.length;
        get('frameSlider').value = frame + 1;
        get('frameLabel').value = `${frame + 1} / ${action.frames.length}`;
        get('loadStatus').textContent = previewError ? t('assetError') : '';
        drawFrame();
    }

    async function refreshPreview() {
        const generation = ++previewRevision;
        const action = catalog.actions[clip];
        const colors = palette.colors.map(rgb);
        const chosen = selection;
        const textures = textureOverrides;
        const expressions = new Set([catalog.expressions[expression]]);
        for (const frame of action.frames) {
            for (const [group, , face, blend] of frame) {
                if (group !== 'head') continue;
                if (face) expressions.add(catalog.expressions[face]);
                if (blend) expressions.add(catalog.expressions[blend[0]]);
            }
        }
        const uses = (key, value) => [...expressions].some(face => face[key] === value);
        const variants = {};
        if (uses('eyes', 'closed')) Object.assign(variants, { eyesClosed: 'eyes', rightEyeClosed: 'rightEye' });
        if (uses('mouth', 'open')) variants.mouthOpen = 'mouth';
        if (uses('mouth', 'smile')) variants.mouthSmile = 'mouth';
        const artwork = Object.entries(chosen).filter(([slot]) => slot !== 'texture').map(([slot, id]) => {
            const group = spriteGroups[slot];
            return [slot, group === 'legs' ? legArtwork(id) : group, id];
        });
        for (const [key, fallback] of Object.entries(variants)) {
            const id = chosen[fallback];
            artwork.push([key, catalog.parts[key][id] ? key : spriteGroups[fallback], id]);
        }
        try {
            const spritesByPart = new Map();
            const images = await Promise.all(artwork.map(async ([key, group, id]) => {
                const texture = textures[variants[key] || key] ?? chosen.texture;
                const assetKey = `${group}:${id}:${texture}`;
                if (!spritesByPart.has(assetKey)) spritesByPart.set(assetKey, makeSprite(group, id, texture, colors));
                return [key, await spritesByPart.get(assetKey)];
            }));
            if (generation !== previewRevision) return;
            const sprites = Object.fromEntries(images);
            const frames = action.frames.map(entries => frameLayers(entries, sprites));
            preview = { frames, stage: stageTransform(frames), fps: action.fps };
            lastTick = 0;
            previewError = false;
            updatePlayback();
        } catch (error) {
            if (generation !== previewRevision) return;
            previewError = true;
            updatePlayback();
            console.error(error);
        }
    }

    function animate(now) {
        if (playing && preview && preview.frames.length > 1) {
            const tick = 1000 / preview.fps;
            if (!lastTick) lastTick = now;
            const elapsed = Math.floor((now - lastTick) / tick);
            if (elapsed > 0) {
                frame = (frame + elapsed) % preview.frames.length;
                lastTick += elapsed * tick;
                updatePlayback();
            }
        }
        requestAnimationFrame(animate);
    }

    function selectAction() {
        clip = get('actionSelect').value;
        frame = 0;
        preview = null;
        updatePlayback();
        refreshPreview();
    }

    function resetSelection() {
        selection = Object.fromEntries(Object.keys(spriteGroups).map(slot => [slot, 1]));
        textureOverrides = {};
        expression = 'default';
        clearActivePreset();
        palette = catalog.palettes[0];
        showClaws = false;
        get('actionSelect').value = defaultAction;
        selectAction();
        renderParts();
        renderPalettes();
    }

    function randomizeAppearance() {
        const pick = options => options[Math.floor(Math.random() * options.length)];
        const randomPart = group => Number(pick(Object.entries(catalog.parts[group]).filter(([id, entry]) =>
            entry.art && partType(group, Number(id), mutationFor(group, id)) !== 'presetStyle').map(([id]) => id)));
        const limb = randomPart('legs');
        textureOverrides = {};
        expression = 'default';
        clearActivePreset();
        for (const group of parts) setPart(group, limbGroups.includes(group) ? limb : randomPart(group));
        palette = pick(catalog.palettes);
        showClaws = Math.floor(Math.random() * catalog.clawChoices) === 0;
        renderParts();
        renderPalettes();
        refreshPreview();
    }

    function bindControls() {
        get('actionSelect').addEventListener('change', selectAction);
        get('randomCat').addEventListener('click', randomizeAppearance);
        get('resetCat').addEventListener('click', resetSelection);
        get('playToggle').addEventListener('click', () => {
            playing = !playing;
            lastTick = 0;
            updatePlayback();
        });
        get('frameSlider').addEventListener('input', event => {
            frame = Number(event.target.value) - 1;
            playing = false;
            updatePlayback();
        });
        document.querySelector('.cat-mode').addEventListener('click', event => {
            const button = event.target.closest('button[data-panel]');
            if (!button) return;
            document.querySelectorAll('.cat-mode button').forEach(tab => {
                get(tab.getAttribute('aria-controls')).hidden = tab !== button;
                tab.setAttribute('aria-pressed', String(tab === button));
            });
        });
        get('partButtons').addEventListener('click', event => {
            const button = event.target.closest('button[data-part]');
            if (!button) return;
            part = button.dataset.part;
            partPage = 0;
            get('partSearch').value = '';
            renderParts();
            get('partButtons').querySelector(`[data-part="${part}"]`).focus({ preventScroll: true });
        });
        get('partResults').addEventListener('click', event => {
            const button = event.target.closest('button[data-id]');
            if (!button) return;
            setPart(part, Number(button.dataset.id));
            clearActivePreset();
            get('partResults').querySelectorAll('button').forEach(tile =>
                tile.setAttribute('aria-pressed', String(tile === button)));
            renderPartButtons();
            renderPartDetail();
            refreshPreview();
        });
        get('showClaws').addEventListener('change', event => {
            showClaws = event.target.checked;
            clearActivePreset();
            renderParts();
            refreshPreview();
        });
        for (const [id, delta] of [['partPrev', -1], ['partNext', 1]]) {
            get(id).addEventListener('click', () => {
                partPage += delta;
                renderParts();
            });
        }
        for (const [id, event] of [['partFilter', 'change'], ['partSearch', 'input']]) {
            get(id).addEventListener(event, () => {
                partPage = 0;
                renderParts();
            });
        }
        get('paletteFilter').addEventListener('change', renderPalettes);
        get('paletteSearch').addEventListener('input', renderPalettes);
        get('paletteResults').addEventListener('click', event => {
            const button = event.target.closest('button[data-palette]');
            if (!button) return;
            palette = catalog.palettes.find(entry => String(entry.id) === button.dataset.palette);
            clearActivePreset();
            get('paletteResults').querySelectorAll('button').forEach(tile =>
                tile.setAttribute('aria-pressed', String(tile === button)));
            get('activePalette').textContent = paletteLabel(palette);
            refreshPreview();
        });
        for (const [id, delta] of [['presetPrev', -1], ['presetNext', 1]]) {
            get(id).addEventListener('click', () => {
                presetPage += delta;
                renderPresets();
            });
        }
        for (const [id, event] of [['presetFilter', 'change'], ['presetSearch', 'input']]) {
            get(id).addEventListener(event, () => {
                presetPage = 0;
                renderPresets();
            });
        }
        get('presetResults').addEventListener('click', event => {
            const button = event.target.closest('button[data-preset]');
            if (button) applyPreset(presets.find(preset => preset.id === button.dataset.preset));
        });
    }

    function setLanguage(nextLanguage) {
        codexSetLanguage(nextLanguage, current => {
            lang = current;
            languageLabel();
        });
    }

    async function init() {
        renderNavbar('navbarMount', 'cats');
        document.querySelectorAll('.lang-link').forEach(button => {
            button.addEventListener('click', () => setLanguage(button.dataset.lang));
        });
        window.setLanguage = setLanguage;
        initAnnouncement();
        languageLabel();
        maybeShowAnnouncement();
        try {
            const [data, mutations, presetData] = await Promise.all([
                fetchJsonWithFallback('cat-assets/catalog.json?v=5', 'cat catalog'),
                fetchJsonWithFallback('mutations_combined.json', 'mutations').catch(() => ({mutations: []})),
                fetchJsonWithFallback('cat-assets/presets.json?v=1', 'cat presets').catch(() => null),
            ]);
            catalog = data;
            presets = presetData;
            for (const mutation of mutations.mutations) {
                mutationByPart.set(`${mutation.part}:${mutation.mutation_id}`, mutation);
            }
            selection = Object.fromEntries(Object.keys(spriteGroups).map(slot => [slot, 1]));
            palette = catalog.palettes[0];
            bindControls();
            renderControls();
            get('workbench').hidden = false;
            await refreshPreview();
            requestAnimationFrame(animate);
        } catch (error) {
            get('loadStatus').textContent = t('error');
            console.error(error);
        }
    }

    init();
})();
