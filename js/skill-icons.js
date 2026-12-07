(function () {
    const typeIcons = new Set(['melee', 'movement', 'defense', 'misc', 'heal', 'ranged', 'debuff', 'buff', 'spawn', 'magic', 'unknown']);
    const tagIcons = new Set(['electric', 'fire', 'water', 'grass', 'ice', 'earth', 'wind', 'holy', 'shadow', 'explosion', 'gravity', 'music']);
    const damageIcons = new Set(['physical', 'heal', 'contextual', 'magic', 'combo', 'contextualspell']);
    const frameClasses = new Set(['butcher', 'colorless', 'druid', 'fighter', 'hunter', 'jester', 'mage', 'medic', 'monk', 'necromancer', 'psychic', 'tank', 'thief', 'tinkerer']);
    const typeLabels = {
        melee: ['Melee', '近战'], ranged: ['Ranged', '远程'], magic: ['Magic', '法术'],
        movement: ['Movement', '移动'], defense: ['Defense', '防御'], heal: ['Healing', '治疗'],
        buff: ['Buff', '增益'], debuff: ['Debuff', '减益'], spawn: ['Summon', '召唤'],
        misc: ['Miscellaneous', '杂项'], unknown: ['Unknown', '未知'],
    };
    const damageLabels = {
        physical: ['Physical damage', '物理伤害'], magic: ['Magic damage', '法术伤害'],
        combo: ['Physical and magic damage', '混合物理／法术伤害'], heal: ['Healing', '治疗量'],
        contextual: ['Physical damage or healing', '视条件造成物理伤害或治疗'],
        contextualspell: ['Magic damage or healing', '视条件造成法术伤害或治疗'],
    };

    function skillLanguage() {
        return typeof document !== 'undefined' && document.documentElement.lang.startsWith('zh') ? 1 : 0;
    }

    const xBindings = {
        current_mana: ['Current mana', '当前法力'], current_health: ['Current HP', '当前生命值'],
        max_health: ['Maximum HP', '最大生命值'], current_shield: ['Current shield', '当前护盾'],
        turn_count: ['Turn count', '回合数'], cast_count: ['Number of casts', '施放次数'],
        storm_count: ['Storm count', '风暴计数'], this_ability_storm_count: ['Storm count for this ability', '该技能的风暴计数'],
        is_at_max_mana: ['Whether mana is full', '是否满法力'], alpha_exists: ['Whether an alpha exists', '场上是否存在头猫'],
        you_are_the_alpha: ['Whether the caster is the alpha', '施法者是否为头猫'],
        is_dead: ['Whether the unit is dead', '单位是否死亡'], enable_if_has_ammo: ['Whether ammunition is available', '是否有弹药'],
        random_0_to_N: ['Random value from 0 to N', '0 到 N 的随机值'],
        basic_attack_damage: ['Basic attack damage', '普攻伤害'], custom: ['Calculated by the ability', '由该技能的效果计算'],
    };

    function skillDamageLabel(icon, kind) {
        if (icon === 'contextualspell' && kind === 'physical_spell') {
            return skillLanguage() ? '视条件造成混合伤害或治疗' : 'Physical and magic damage or healing';
        }
        return (damageLabels[icon] || damageLabels.physical)[skillLanguage()];
    }

    function skillTypeHint(type) {
        const language = skillLanguage();
        return (language ? '技能类型：' : 'Skill type: ') + typeLabels[type][language];
    }

    function layer(path, className) {
        const loading = className === 'skill-art' ? ' loading="lazy" decoding="async"' : '';
        return `<img class="${className}" src="skill-icons/${path}" alt=""${loading}>`;
    }

    function normalizeSkillType(type) {
        const key = String(type ?? '').trim().toLowerCase();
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

    const parseMultihitTimes = (text) => {
        if (!text) {
            return null;
        }
        const rawText = String(text);
        const multihitMatch = rawText.match(/\bmultihit\s+([^\s]+)/);
        if (multihitMatch) {
            const value = multihitMatch[1];
            return { value, isRange: false, isFormula: !isPureNumber(value) };
        }
        const minMatch = rawText.match(/\bmultihit_min\s+([^\s]+)/);
        const maxMatch = rawText.match(/\bmultihit_max\s+([^\s]+)/);
        const minValue = minMatch ? minMatch[1] : null;
        const maxValue = maxMatch ? maxMatch[1] : null;
        if (minValue && maxValue) {
            if (minValue === maxValue) {
                return { value: minValue, isRange: false, isFormula: !isPureNumber(minValue) };
            }
            return { value: `${minValue}~${maxValue}`, isRange: true, isFormula: false };
        }
        if (minValue) {
            return { value: minValue, isRange: false, isFormula: !isPureNumber(minValue) };
        }
        if (maxValue) {
            return { value: maxValue, isRange: false, isFormula: !isPureNumber(maxValue) };
        }
        return null;
    };

    const isPureNumber = (rawValue) => {
        if (rawValue === null || rawValue === undefined) {
            return false;
        }
        const text = String(rawValue).trim();
        return text !== '' && !isNaN(text);
    };

    const isSingleAttribute = (rawValue) => {
        if (typeof rawValue !== 'string') {
            return false;
        }
        return ['str', 'dex', 'con', 'int', 'spd', 'lck', 'cha']
            .includes(rawValue.trim().toLowerCase());
    };

    const isRangeValue = (rawValue) => {
        if (typeof rawValue !== 'string') {
            return false;
        }
        return /^\d+\s*-\s*\d+$/.test(rawValue.trim());
    };

    const isZeroValue = (rawValue) => {
        if (rawValue === null || rawValue === undefined) {
            return false;
        }
        const text = String(rawValue).trim();
        if (text === '' || isNaN(text)) {
            return false;
        }
        return Number(text) === 0;
    };

    const formatIconDisplayValue = value => typeof value === 'string'
        ? value.replace(/^(\d+)\s*-\s*(\d+)$/, '$1~$2') : value;

    const addOneToCastAgain = (rawValue) => {
        if (rawValue === null || rawValue === undefined) {
            return null;
        }
        const text = String(rawValue).trim();
        if (text === '') {
            return null;
        }
        if (isPureNumber(text)) {
            return String(Number(text) + 1);
        }
        const rangeMatch = text.match(/^(\d+)\s*-\s*(\d+)$/);
        if (rangeMatch) {
            const minValue = Number(rangeMatch[1]) + 1;
            const maxValue = Number(rangeMatch[2]) + 1;
            return `${minValue}-${maxValue}`;
        }
        const leadMatch = text.match(/^(\d+)\s*([+-])\s*(.+)$/);
        if (leadMatch) {
            const baseValue = Number(leadMatch[1]) + 1;
            return `${baseValue}${leadMatch[2]}${leadMatch[3].trim()}`;
        }
        const tailMatch = text.match(/^(.+?)\s*\+\s*(\d+)$/);
        if (tailMatch) {
            const baseValue = Number(tailMatch[2]) + 1;
            return `${tailMatch[1].trim()}+${baseValue}`;
        }
        return `1+${text}`;
    };

    const parseCastAgainTimes = (rawValue) => {
        if (!rawValue && rawValue !== 0) {
            return null;
        }
        const totalValue = addOneToCastAgain(rawValue);
        if (!totalValue) {
            return null;
        }
        const isRange = isRangeValue(totalValue);
        const isFormula = !isPureNumber(totalValue) && !isRange;
        return { value: totalValue, isRange, isFormula };
    };

    const parseIconDamageSuffixTimes = (rawValue) => {
        if (!rawValue) {
            return null;
        }
        const match = String(rawValue).trim().match(/^x(\d+)$/i);
        if (!match) {
            return null;
        }
        return { value: match[1], isRange: false, isFormula: false };
    };
    const isFormulaValue = (rawValue) => {
        if (rawValue === null || rawValue === undefined || rawValue === '') {
            return false;
        }
        if (!isNaN(rawValue)) {
            return false;
        }
        if (typeof rawValue === 'string' && /^\d+\s*-\s*\d+$/.test(rawValue.trim())) {
            return false;
        }
        if (typeof rawValue === 'string' && rawValue.length <= 3) {
            return false;
        }
        return true;
    };
    function getSkillStats(cost, damage, targetText, castAgainValue, iconDamageDisplay, iconDamageDisplaySuffix) {
        const mana = cost?.mana ?? null;
        const rawDamage = damage?.value;
        const rawHeal = damage?.heal_value;
        const hasDamage = rawDamage != null && rawDamage !== '' && !isZeroValue(rawDamage);
        const hasHeal = rawHeal != null && rawHeal !== '' && !isZeroValue(rawHeal);
        if (!hasDamage && !hasHeal) return { mana, damage: null };

        const type = damageIcons.has(damage.type) ? damage.type : hasDamage ? 'physical' : 'heal';
        const rawValue = hasDamage ? rawDamage : rawHeal;
        const isIconDamageDisplay = iconDamageDisplay != null && String(iconDamageDisplay).trim() !== ''
            && String(rawValue).trim() === String(iconDamageDisplay).trim();
        const rawDisplay = isIconDamageDisplay ? formatIconDisplayValue(rawValue) : rawValue;
        const sourceFormula = hasDamage ? damage.raw_value : damage.raw_heal_value;
        const source = sourceFormula != null && !isZeroValue(sourceFormula) && String(sourceFormula) !== String(rawValue)
            ? sourceFormula : null;
        const context = {
            type, kind: damage.kind, source, displayOverride: isIconDamageDisplay,
            xBinding: targetText?.match(/^\s*X_is\s+(\w+)/m)?.[1],
        };

        const hits = parseIconDamageSuffixTimes(iconDamageDisplaySuffix) || parseMultihitTimes(targetText)
            || parseCastAgainTimes(castAgainValue);
        if (!hits) {
            return { mana, damage: { ...context, value: rawDisplay, isFormula: isFormulaValue(rawValue) } };
        }

        const base = String(rawDisplay);
        const bracketBase = !isPureNumber(base) && !isSingleAttribute(base);
        const count = hits.isRange || hits.isFormula ? `[${hits.value}]` : String(hits.value);
        const value = `${bracketBase ? `[${base}]` : base}x${count}`;
        return {
            mana,
            damage: {
            ...context, value, hits: { value: base, count: String(hits.value) },
                isFormula: isFormulaValue(rawValue) || bracketBase || hits.isRange || hits.isFormula,
            },
        };
    }

    function getAbilitySkillStats(ability) {
        return getSkillStats(
            ability.cost, ability.damage, ability.target_text, ability.cast_again,
            ability.icon_damage_display, ability.icon_damage_display_suffix
        );
    }

    function compactNumber(value, showBase) {
        const text = value.trim().replace(/^\[(.*)\]$/, '$1');
        if (/^(?:-?\d{1,3}(?:\.\d{1,2})?(?:\s*[~–-]\s*\d{1,3})?|[X?])$/.test(text)) return text.replace(/\s+/g, '');
        if (showBase && /^(?:X\s*[+*-]\s*\d{1,2}|\d{1,2}\s*[+*-]\s*X)$/.test(text)) {
            return text.replace(/\s+/g, '').replace('*', '×');
        }
        const bonus = /^(-?\d+)\s*([+-])\s*bonus_[a-z_]+(?:\s*\/\s*\d+)?$/i.exec(text);
        return showBase && bonus ? `${bonus[1]}${bonus[2]}?` : '?';
    }

    function skillDamageHint(damage) {
        const language = skillLanguage();
        const lines = [`${skillDamageLabel(damage.type, damage.kind)} · ${damage.value}`];
        if (damage.displayOverride) lines.push(language ? '游戏指定的 HUD 数值' : 'HUD value authored by the game');
        if (damage.xBinding && /\bX\b/.test(`${damage.value} ${damage.source ?? ''}`)) {
            const binding = xBindings[damage.xBinding]?.[language] ?? damage.xBinding;
            lines.push(`X = ${binding}`);
        }
        if (damage.source != null) lines.push(`${language ? '原始效果公式：' : 'Underlying effect: '}${damage.source}`);
        return lines.join('\n');
    }

    function showStat(value, key, hits, hint) {
        if (value === null || value === undefined || value === '') return '';
        const text = String(value);
        const compact = hits
            ? `${compactNumber(hits.value, false)}x${compactNumber(hits.count, false)}`
            : compactNumber(text, key === 'damage');
        return `<span class="skill-stat skill-stat-${key}" style="--stat-length: ${compact.length}" title="${escapeHtml(hint || text)}">${escapeHtml(compact)}</span>`;
    }

    function isBasicAttack(ability) {
        return ability.source_file?.endsWith('/basic_attacks.gon')
            || ability.ability_pools?.some(pool => pool.endsWith('.attack_pool'));
    }

    function abilityLayout(stats, shellFrame, basicAttack) {
        const { damage, mana } = stats || {};
        const wide = damage?.hits || shellFrame === 'multihit_attack' || shellFrame === 'big_damage';
        const hasDamage = damage && shellFrame !== 'nodamage';
        if (basicAttack && (mana === null || mana === undefined || String(mana) === '0')) {
            return hasDamage ? (wide ? 'basic-wide' : 'basic') : 'basic-empty';
        }
        if (!hasDamage && shellFrame !== 'attack' && !wide) return 'mana';
        return wide ? 'wide' : 'single';
    }

    function renderSkillIcon(kind, frame, label, { type, tags, stats, skillClass, shellFrame, basicAttack, upgraded } = {}) {
        const framed = Number.isSafeInteger(Number(frame)) && Number(frame) > 0;
        const typeKey = normalizeSkillType(type);
        const category = kind === 'ability' ? skillTypeHint(typeKey) : '';
        const typeLayer = category ? layer(`types/${typeKey}.png`, 'skill-type-layer') : '';
        const damage = stats?.damage;
        const mana = stats?.mana;
        const damageIcon = damageIcons.has(damage?.type) ? damage.type : 'physical';
        const tagKeys = kind === 'ability' ? normalizeSkillTags(tags) : [];
        const caption = [label, category, ...tagKeys].filter(Boolean).join(' · ');
        const layout = kind === 'ability' ? abilityLayout(stats, shellFrame, basicAttack) : 'passive';
        const basic = layout.startsWith('basic');
        const shell = `shells/${layout}`;
        const palette = String(skillClass || '').toLowerCase();
        const variant = frameClasses.has(palette) ? `-${palette}` : '';
        return `<span class="native-skill skill-${kind} skill-layout-${layout}" role="img" aria-label="${escapeHtml(caption)}">
            ${upgraded && !basic ? layer(`${shell}/upgrade-back.png`, 'skill-upgrade-back') : ''}
            ${layer(`${shell}/back${basic ? variant : ''}.png`, 'skill-shell-back')}
            ${framed ? layer(`${kind}/${Number(frame)}.png`, 'skill-art') : ''}
            ${layer(`${shell}/front${basic ? '' : variant}.png`, 'skill-shell-front')}
            ${upgraded && !basic ? layer(`${shell}/upgrade-front.png`, 'skill-upgrade-front') : ''}
            ${typeLayer}
            ${category ? `<span class="skill-type-hint" title="${escapeHtml(category)}"></span>` : ''}
            ${damage && layout !== 'mana' && layout !== 'basic-empty' ? layer(`${shell}/damage/${damageIcon}.png`, 'skill-damage-layer') + showStat(damage.value, 'damage', damage.hits, skillDamageHint(damage)) : ''}
            ${!basic && mana !== null && mana !== undefined ? layer(`${shell}/mana.png`, 'skill-mana-layer') + showStat(mana, 'mana') : ''}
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

    Object.assign(window, { normalizeSkillType, normalizeSkillTags, isBasicAttack, getSkillStats, getAbilitySkillStats, isFormulaValue, skillDamageLabel, skillDamageHint, renderSkillIcon, bindSkillIconZoom });
})();
