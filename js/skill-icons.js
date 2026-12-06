(function () {
    const typeIcons = new Set(['melee', 'movement', 'defense', 'misc', 'heal', 'ranged', 'debuff', 'buff', 'spawn', 'magic', 'unknown']);
    const tagIcons = new Set(['electric', 'fire', 'water', 'grass', 'ice', 'earth', 'wind', 'holy', 'shadow', 'explosion', 'gravity', 'music']);
    const damageIcons = new Set(['physical', 'heal', 'contextual', 'magic', 'combo', 'contextualspell']);
    const frameClasses = new Set(['butcher', 'colorless', 'druid', 'fighter', 'hunter', 'jester', 'mage', 'medic', 'monk', 'necromancer', 'psychic', 'tank', 'thief', 'tinkerer']);

    function layer(path, className) {
        const loading = className === 'skill-art' ? ' loading="lazy" decoding="async"' : '';
        return `<img class="${className}" src="skill-icons/${path}" alt=""${loading}>`;
    }

    function normalizeSkillType(type) {
        const key = String(type || 'melee').toLowerCase();
        if (key === 'attack') return 'melee';
        return typeIcons.has(key) ? key : 'unknown';
    }

    function normalizeSkillTags(tags) {
        if (!Array.isArray(tags)) return [];
        return [...new Set(tags.filter(Boolean).map(tag => {
            const key = String(tag).toLowerCase();
            return key === 'musical' ? 'music' : key;
        }))];
    }

    function renderTagLayers(tags) {
        let slot = 0;
        const extras = [];
        const icons = tags.map(key => {
            if (!tagIcons.has(key) || slot === 3) {
                extras.push(key);
                return '';
            }
            slot += 1;
            return layer(`tags/${slot}/${key}.png`, 'skill-tag-layer')
                + `<span class="skill-tag-slot-${slot}" title="${escapeHtml(key)}" data-skill-tag="${escapeHtml(key)}"></span>`;
        }).join('');
        const spillover = extras.length ? `<span class="skill-extra-tags">${escapeHtml(extras.join(' · '))}</span>` : '';
        return icons + spillover;
    }

    function showStat(value, key) {
        if (value === null || value === undefined || value === '') return '';
        const text = String(value);
        // Full formulas remain in the adjacent statistics and the native slot's tooltip.
        const short = text.length > 7 ? '?' : text;
        return `<span class="skill-stat skill-stat-${key}" title="${escapeHtml(text)}">${escapeHtml(short)}</span>`;
    }

    function renderSkillIcon(kind, frame, label, { type, tags, stats, skillClass } = {}) {
        const framed = Number.isSafeInteger(Number(frame)) && Number(frame) > 0;
        const typeLayer = kind === 'ability' ? layer(`types/${normalizeSkillType(type)}.png`, 'skill-type-layer') : '';
        const damage = stats?.damage;
        const mana = stats?.mana;
        const damageIcon = damageIcons.has(damage?.type) ? damage.type : 'physical';
        const tagKeys = kind === 'ability' ? normalizeSkillTags(tags) : [];
        const caption = [label, ...tagKeys].filter(Boolean).join(' · ');
        const palette = String(skillClass || '').toLowerCase();
        const front = frameClasses.has(palette) ? `fronts/${kind}/${palette}.png` : `${kind}-front.png`;
        return `<span class="native-skill skill-${kind}" role="img" aria-label="${escapeHtml(caption)}">
            ${layer(`${kind}-back.png`, 'skill-shell-back')}
            ${framed ? layer(`${kind}/${Number(frame)}.png`, 'skill-art') : ''}
            ${layer(front, 'skill-shell-front')}
            ${typeLayer}
            ${damage ? layer(`damage/${damageIcon}.png`, 'skill-damage-layer') + showStat(damage.value, 'damage') : ''}
            ${mana !== null && mana !== undefined ? layer('ability-mana.png', 'skill-mana-layer') + showStat(mana, 'mana') : ''}
            ${tagKeys.length ? renderTagLayers(tagKeys) : ''}
        </span>`;
    }

    function bindSkillIconZoom(container, modal) {
        let trigger;
        const content = modal.querySelector('.skill-modal-content');
        const close = modal.querySelector('.modal-close');
        const hide = () => {
            modal.style.display = 'none';
            content.replaceChildren();
            trigger?.focus();
        };
        container.addEventListener('click', event => {
            const button = event.target.closest('.skill-icon-button');
            if (!button) return;
            trigger = button;
            content.replaceChildren(button.querySelector('.native-skill').cloneNode(true));
            modal.style.display = 'block';
            close.focus();
        });
        modal.addEventListener('click', event => {
            if (event.target === modal || event.target === close) hide();
        });
        modal.addEventListener('keydown', event => {
            if (event.key === 'Escape') hide();
        });
    }

    Object.assign(window, { normalizeSkillType, normalizeSkillTags, renderSkillIcon, bindSkillIconZoom });
})();
