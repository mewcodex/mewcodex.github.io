(() => {
    const storageKey = 'codexFont';
    const root = document.documentElement;
    const labels = {
        en: { font: 'Font', classic: 'Classic font', game: 'Game font' },
        zh: { font: '字体', classic: '旧版字体', game: '游戏字体' },
    };
    const buttons = new Map();

    function readPreference() {
        try {
            return localStorage.getItem(storageKey);
        } catch {
            return null;
        }
    }

    function applyPreference(value) {
        const preference = value === 'game' ? 'game' : 'classic';
        root.dataset.codexFont = preference;
        for (const [key, button] of buttons) {
            button.setAttribute('aria-pressed', String(key === preference));
        }
    }

    applyPreference(readPreference());

    document.addEventListener('DOMContentLoaded', () => {
        const languageToggle = document.querySelector('.language-toggle');
        if (!languageToggle) return;

        const group = document.createElement('div');
        group.className = 'font-toggle';
        group.setAttribute('role', 'group');
        for (const key of ['classic', 'game']) {
            const button = document.createElement('button');
            button.type = 'button';
            button.addEventListener('click', () => {
                applyPreference(key);
                try {
                    localStorage.setItem(storageKey, key);
                } catch {
                    // The current page can still switch fonts when storage is unavailable.
                }
            });
            buttons.set(key, button);
            group.append(button);
        }

        const localize = () => {
            const text = root.lang.startsWith('zh') ? labels.zh : labels.en;
            group.setAttribute('aria-label', text.font);
            for (const [key, button] of buttons) button.textContent = text[key];
        };
        localize();
        new MutationObserver(localize).observe(root, { attributeFilter: ['lang'] });
        languageToggle.append(group);
        applyPreference(root.dataset.codexFont);
    });

    window.addEventListener('storage', event => {
        if (event.storageArea === localStorage && (event.key === storageKey || event.key === null)) {
            applyPreference(event.newValue);
        }
    });
    window.addEventListener('pageshow', event => {
        if (event.persisted) applyPreference(readPreference());
    });
})();
