(function () {
    const artFolders = {
        weapon: 'WeaponIcon',
        head: 'HeadItemIcon',
        face: 'FaceItemIcon',
        neck: 'NeckItemIcon',
        trinket: 'TrinketIcon',
        modifier: 'TrinketIcon',
    };
    const consumableRarities = new Set(['common', 'uncommon', 'rare', 'very_rare']);

    function rarityFrame(item) {
        const rarity = item.rarity === 'uncommmon' ? 'uncommon' : item.rarity;
        if (rarity === 'quest' || rarity === 'sidequest') {
            return item.cursed ? `${rarity}cursed` : rarity;
        }
        if (item.cursed) return 'cursed';
        if (consumableRarities.has(rarity)) {
            return item.is_consumable ? `consumable_${rarity}` : rarity;
        }
        return rarity === 'unique' ? 'unique' : 'unknown';
    }

    function renderEquipmentIcon(item, label) {
        const frame = Number(item.frame);
        if (!Number.isSafeInteger(frame) || frame < 1) return '';

        const kind = Object.hasOwn(artFolders, item.kind) ? item.kind : 'modifier';
        const slot = item.is_consumable && (kind === 'trinket' || kind === 'modifier') ? 'consumable' : kind;
        const badge = slot === 'modifier' ? '' : `<img class="equipment-slot" src="rarity/slots/${slot}.png" alt="">`;
        return `<span class="equipment-icon">
            <img class="equipment-rarity" src="rarity/${rarityFrame(item)}.png" alt="">
            <img class="equipment-art" src="${artFolders[kind]}/${frame}.png" alt="${escapeHtml(label || '')}" loading="lazy" decoding="async">
            ${badge}
        </span>`;
    }

    window.renderEquipmentIcon = renderEquipmentIcon;
})();
