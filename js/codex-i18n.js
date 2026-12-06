(function () {
    const COMMON_UI_TEXT = {
        en: {
            navAbilities: 'Abilities',
            navItems: 'Items',
            navWeather: 'Weather',
            navKeywords: 'Keywords',
            navFurniture: 'Furniture',
            navPassives: 'Passives',
            navMutations: 'Mutations',
            navAchievements: 'Achievements',
            navEvents: 'Events',
            navCharacters: 'Characters',
            navMisc: 'Misc',
            navItemSet: 'Item Set',
            languageLabel: 'Language:',
            languageEnglish: 'English',
            languageChinese: 'Chinese',
            showHidden: 'Show Hidden',
            footerCredit: 'Original game by Edmund McMillen and Tyler Glaiel.',
            footerAuthor: 'Created by: Bilibili@Alriph',
            footerTools: 'Tools used: mewgpaks, JPEXS FFDec',
            announcementButton: 'Announcement',
            announcementTitle: 'Announcement',
            announcementBody: 'Placeholder announcement.',
            butchJobChapter: 'Complete {chapter} in Butch Jobs',
            butchJobStreak: 'Win {streak} consecutive Butch Jobs in Act {act}',
            butchJobCompletion: 'Complete all Butch Jobs checkmarks on {difficulty}',
        },
        zh: {
            navAbilities: '能力',
            navItems: '物品',
            navWeather: '天气',
            navKeywords: '关键词',
            navFurniture: '家具',
            navPassives: '被动',
            navMutations: '突变',
            navAchievements: '成就',
            navEvents: '事件',
            navCharacters: '角色',
            navMisc: '杂项',
            navItemSet: '套装速查',
            languageLabel: '语言：',
            languageEnglish: '英语',
            languageChinese: '中文',
            showHidden: '显示隐藏项',
            footerCredit: '原作游戏作者：Edmund McMillen 与 Tyler Glaiel。',
            footerAuthor: '制作：Bilibili@Alriph',
            footerTools: '工具：mewgpaks，JPEXS FFDec',
            announcementButton: '公告',
            announcementTitle: '公告',
            announcementBody: '公告占位符。',
            butchJobChapter: '完成 Butch Jobs 的{chapter}',
            butchJobStreak: '在第 {act} 幕的 Butch Jobs 中连胜 {streak} 场',
            butchJobCompletion: '在{difficulty}难度下完成 Butch Jobs 的所有勾选章',
        }
    };

    function initLanguage(defaultLang) {
        const fallback = defaultLang || 'en';
        const urlLang = window.getUrlParameter ? getUrlParameter('lang') : null;
        if (urlLang === 'zh' || urlLang === 'en') {
            window.currentLanguage = urlLang;
        } else if (!window.currentLanguage) {
            window.currentLanguage = fallback;
        }
        document.documentElement.lang = window.currentLanguage === 'zh' ? 'zh-CN' : 'en';
        return window.currentLanguage;
    }

    function createTranslator(uiText) {
        return function t(key) {
            const lang = window.currentLanguage || 'en';
            return (uiText[lang] && uiText[lang][key])
                || (uiText.en && uiText.en[key])
                || key;
        };
    }

    function setLanguage(lang, onChange) {
        if (!lang || lang === window.currentLanguage) {
            return;
        }
        window.currentLanguage = lang;
        document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
        if (window.setUrlParameter) {
            setUrlParameter('lang', lang);
        }
        if (typeof onChange === 'function') {
            onChange(lang);
        }
    }

    function mergeUiText(baseText, pageText) {
        return {
            en: Object.assign({}, baseText && baseText.en, pageText && pageText.en),
            zh: Object.assign({}, baseText && baseText.zh, pageText && pageText.zh),
        };
    }

    function formatButchJobRequirement(requirement, chapterName, difficulty) {
        const t = createTranslator(COMMON_UI_TEXT);
        switch (requirement.type) {
            case 'butch_job_chapter':
                return t('butchJobChapter').replace('{chapter}', () => chapterName);
            case 'butch_job_streak':
                return t('butchJobStreak').replace('{act}', requirement.act).replace('{streak}', requirement.streak);
            case 'butch_job_completion':
                return t('butchJobCompletion').replace('{difficulty}', () => difficulty);
            default:
                return '';
        }
    }

    window.initLanguage = initLanguage;
    window.createTranslator = createTranslator;
    window.codexSetLanguage = setLanguage;
    window.COMMON_UI_TEXT = COMMON_UI_TEXT;
    window.mergeUiText = mergeUiText;
    window.formatButchJobRequirement = formatButchJobRequirement;
})();
