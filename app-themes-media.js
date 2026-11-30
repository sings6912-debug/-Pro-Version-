// Pro Cloud Finance V15.10 — Themes (36), Live FX, Avatar Cropper, Menu Icons, Music Studio, Quests, Calendar, Flex Card
Object.assign(ProApp, {
    // ⚙️ CUSTOMIZATION & CONFIG
    switchSettingsTab: function(tabName) {
        ['general', 'studio', 'sync', 'security'].forEach(t => {
            const pane = document.getElementById('cfgTabPane-' + t);
            const btn = document.getElementById('cfgTabBtn-' + t);
            if (pane) pane.classList.toggle('hidden', t !== tabName);
            if (btn) {
                if (t === tabName) {
                    btn.className = 'py-2 px-1.5 rounded-xl text-[10.5px] font-extrabold transition-all cursor-pointer flex items-center justify-center gap-1 bg-white dark:bg-white/15 theme-accent-text shadow-sm';
                } else {
                    btn.className = 'py-2 px-1.5 rounded-xl text-[10.5px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1 text-slate-500 dark:text-slate-400';
                }
            }
        });
    },
    themeStudioFilter: 'all',
    // 🎨 28 HANDCRAFTED THEMES (7 DARK LUXURY + 7 LIGHT LUXURY + 14 FAMOUS ANIME)
    themeCatalog: [
        // --- 👑 7 DARK LUXURY THEMES ---
        {
            id: 'aba-dark', group: 'dark', isDark: true, icon: '👑',
            name: 'Obsidian Gold', sub: 'ខ្មៅកាំម្ញី & មាស VIP',
            swatches: ['#09090b', '#78350f', '#f59e0b'], metaColor: '#09090b', pattern: 'diamond',
            bodyBg: '#050507', bodyGrad: 'radial-gradient(circle at top right, rgba(245,158,11,0.12), transparent 48%), linear-gradient(180deg, #09090b 0%, #000000 100%)',
            heroBg: 'linear-gradient(145deg, #18181b 0%, #271b08 55%, #050507 100%)',
            heroBorder: 'rgba(245, 158, 11, 0.38)', heroGlow: 'rgba(251, 191, 36, 0.34)',
            panelBg: 'rgba(20, 20, 24, 0.78)', panelBorder: 'rgba(245, 158, 11, 0.16)', modalBg: 'rgba(18, 18, 22, 0.95)',
            accent: '#f59e0b', accent2: '#fbbf24', accentSoft: 'rgba(245, 158, 11, 0.22)',
            fabBg: 'linear-gradient(135deg, #f59e0b, #d97706)', fabShadow: '0 8px 22px rgba(245, 158, 11, 0.42)',
            insightBg: 'linear-gradient(135deg, #d97706, #b45309)', navBg: 'rgba(9, 9, 11, 0.94)'
        },
        {
            id: 'emerald-wealth', group: 'dark', isDark: true, icon: '💚',
            name: 'Emerald Wealth', sub: 'បៃតងមរកត & មាស Fintech',
            swatches: ['#021b14', '#065f46', '#10b981'], metaColor: '#021b14', pattern: 'luxury-grid',
            bodyBg: '#02120d', bodyGrad: 'radial-gradient(circle at top right, rgba(16,185,129,0.16), transparent 50%), linear-gradient(180deg, #031a13 0%, #020d0a 100%)',
            heroBg: 'linear-gradient(145deg, #064e3b 0%, #022c22 55%, #01140f 100%)',
            heroBorder: 'rgba(52, 211, 153, 0.35)', heroGlow: 'rgba(16, 185, 129, 0.35)',
            panelBg: 'rgba(6, 32, 25, 0.74)', panelBorder: 'rgba(52, 211, 153, 0.16)', modalBg: 'rgba(5, 24, 19, 0.95)',
            accent: '#10b981', accent2: '#d4af37', accentSoft: 'rgba(16, 185, 129, 0.22)',
            fabBg: 'linear-gradient(135deg, #10b981, #059669)', fabShadow: '0 8px 22px rgba(16, 185, 129, 0.42)',
            insightBg: 'linear-gradient(135deg, #059669, #0d9488)', navBg: 'rgba(2, 20, 15, 0.94)'
        },
        {
            id: 'slate', group: 'dark', isDark: true, icon: '🌌',
            name: 'Midnight Sapphire', sub: 'ខៀវរាត្រី & Cyan ទំនើប',
            swatches: ['#020617', '#1e3a8a', '#38bdf8'], metaColor: '#020617', pattern: 'hex',
            bodyBg: '#020617', bodyGrad: 'radial-gradient(circle at top right, rgba(56,189,248,0.14), transparent 50%), linear-gradient(180deg, #0b1120 0%, #020617 100%)',
            heroBg: 'linear-gradient(145deg, #1e293b 0%, #0f172a 55%, #020617 100%)',
            heroBorder: 'rgba(56, 189, 248, 0.34)', heroGlow: 'rgba(56, 189, 248, 0.32)',
            panelBg: 'rgba(15, 23, 42, 0.76)', panelBorder: 'rgba(56, 189, 248, 0.16)', modalBg: 'rgba(15, 23, 42, 0.95)',
            accent: '#38bdf8', accent2: '#3b82f6', accentSoft: 'rgba(56, 189, 248, 0.22)',
            fabBg: 'linear-gradient(135deg, #0ea5e9, #3b82f6)', fabShadow: '0 8px 22px rgba(14, 165, 233, 0.42)',
            insightBg: 'linear-gradient(135deg, #0284c7, #2563eb)', navBg: 'rgba(2, 6, 23, 0.94)'
        },
        {
            id: 'royal-amethyst', group: 'dark', isDark: true, icon: '🔮',
            name: 'Royal Amethyst', sub: 'ស្វាយរាជវង្ស & Neon Orchid',
            swatches: ['#100521', '#581c87', '#c084fc'], metaColor: '#100521', pattern: 'stars',
            bodyBg: '#0b0416', bodyGrad: 'radial-gradient(circle at top right, rgba(168,85,247,0.16), transparent 50%), linear-gradient(180deg, #130726 0%, #090312 100%)',
            heroBg: 'linear-gradient(145deg, #3b0764 0%, #240942 55%, #0d041a 100%)',
            heroBorder: 'rgba(192, 132, 252, 0.35)', heroGlow: 'rgba(168, 85, 247, 0.38)',
            panelBg: 'rgba(26, 12, 46, 0.76)', panelBorder: 'rgba(192, 132, 252, 0.18)', modalBg: 'rgba(20, 9, 36, 0.95)',
            accent: '#c084fc', accent2: '#e879f9', accentSoft: 'rgba(168, 85, 247, 0.24)',
            fabBg: 'linear-gradient(135deg, #9333ea, #d946ef)', fabShadow: '0 8px 22px rgba(168, 85, 247, 0.46)',
            insightBg: 'linear-gradient(135deg, #7e22ce, #c026d3)', navBg: 'rgba(12, 5, 24, 0.94)'
        },
        {
            id: 'burgundy-velvet', group: 'dark', isDark: true, icon: '🍷',
            name: 'Burgundy Velvet', sub: 'ស្រាក្រហមប្រណីត & Rose Gold',
            swatches: ['#1a040a', '#7f1d1d', '#fb7185'], metaColor: '#1a040a', pattern: 'diamond',
            bodyBg: '#120307', bodyGrad: 'radial-gradient(circle at top right, rgba(251,113,133,0.16), transparent 50%), linear-gradient(180deg, #1d060d 0%, #0d0205 100%)',
            heroBg: 'linear-gradient(145deg, #5c0d24 0%, #380716 55%, #160309 100%)',
            heroBorder: 'rgba(251, 113, 133, 0.36)', heroGlow: 'rgba(244, 63, 94, 0.36)',
            panelBg: 'rgba(38, 10, 19, 0.76)', panelBorder: 'rgba(251, 113, 133, 0.18)', modalBg: 'rgba(30, 7, 14, 0.95)',
            accent: '#fb7185', accent2: '#f43f5e', accentSoft: 'rgba(244, 63, 94, 0.24)',
            fabBg: 'linear-gradient(135deg, #e11d48, #fb7185)', fabShadow: '0 8px 22px rgba(225, 29, 72, 0.44)',
            insightBg: 'linear-gradient(135deg, #be123c, #e11d48)', navBg: 'rgba(20, 4, 9, 0.94)'
        },
        {
            id: 'espresso-copper', group: 'dark', isDark: true, icon: '☕',
            name: 'Espresso Copper', sub: 'កាហ្វេដុតងងឹត & ទង់ដែង',
            swatches: ['#140b06', '#6b3410', '#fb923c'], metaColor: '#140b06', pattern: 'luxury-grid',
            bodyBg: '#100905', bodyGrad: 'radial-gradient(circle at top right, rgba(251,146,60,0.15), transparent 50%), linear-gradient(180deg, #1c1009 0%, #0c0603 100%)',
            heroBg: 'linear-gradient(145deg, #431e0c 0%, #2b1307 55%, #120803 100%)',
            heroBorder: 'rgba(251, 146, 60, 0.35)', heroGlow: 'rgba(234, 88, 12, 0.34)',
            panelBg: 'rgba(34, 20, 12, 0.76)', panelBorder: 'rgba(251, 146, 60, 0.18)', modalBg: 'rgba(26, 15, 9, 0.95)',
            accent: '#fb923c', accent2: '#d97706', accentSoft: 'rgba(234, 88, 12, 0.24)',
            fabBg: 'linear-gradient(135deg, #ea580c, #d97706)', fabShadow: '0 8px 22px rgba(234, 88, 12, 0.42)',
            insightBg: 'linear-gradient(135deg, #c2410c, #d97706)', navBg: 'rgba(18, 10, 6, 0.94)'
        },
        {
            id: 'carbon-titanium', group: 'dark', isDark: true, icon: '🦾',
            name: 'Carbon Titanium', sub: 'ទីតានីញ៉ូម & ប្រាក់រលោង',
            swatches: ['#0c0e12', '#334155', '#cbd5e1'], metaColor: '#0c0e12', pattern: 'slash',
            bodyBg: '#0b0d11', bodyGrad: 'radial-gradient(circle at top right, rgba(203,213,225,0.12), transparent 48%), linear-gradient(180deg, #13161c 0%, #090b0e 100%)',
            heroBg: 'linear-gradient(145deg, #272c35 0%, #171a21 55%, #0a0c10 100%)',
            heroBorder: 'rgba(203, 213, 225, 0.28)', heroGlow: 'rgba(148, 163, 184, 0.28)',
            panelBg: 'rgba(24, 28, 35, 0.78)', panelBorder: 'rgba(203, 213, 225, 0.14)', modalBg: 'rgba(20, 23, 29, 0.95)',
            accent: '#cbd5e1', accent2: '#94a3b8', accentSoft: 'rgba(148, 163, 184, 0.22)',
            fabBg: 'linear-gradient(135deg, #64748b, #334155)', fabShadow: '0 8px 22px rgba(148, 163, 184, 0.34)',
            insightBg: 'linear-gradient(135deg, #475569, #334155)', navBg: 'rgba(12, 14, 18, 0.94)'
        },

        // --- 💎 7 LIGHT LUXURY THEMES ---
        {
            id: 'default', group: 'light', isDark: false, icon: '💎',
            name: 'Classic Royal Blue', sub: 'សស្អាត & ខៀវធនាគារ Pro',
            swatches: ['#f1f5f9', '#2563eb', '#1e3a8a'], metaColor: '#1e3a8a', pattern: 'luxury-grid',
            bodyBg: '#f1f5f9', bodyGrad: 'radial-gradient(circle at top right, rgba(59,130,246,0.10), transparent 45%), linear-gradient(180deg, #f8fafc 0%, #eef2ff 100%)',
            heroBg: 'linear-gradient(145deg, #1d4ed8 0%, #1e40af 55%, #172554 100%)',
            heroBorder: 'rgba(147, 197, 253, 0.3)', heroGlow: 'rgba(96, 165, 250, 0.35)',
            panelBg: 'rgba(255, 255, 255, 0.88)', panelBorder: 'rgba(255, 255, 255, 0.8)', modalBg: 'rgba(255, 255, 255, 0.96)',
            accent: '#2563eb', accent2: '#4f46e5', accentSoft: 'rgba(37, 99, 235, 0.16)',
            fabBg: 'linear-gradient(135deg, #3b82f6, #6366f1)', fabShadow: '0 8px 22px rgba(59, 130, 246, 0.42)',
            insightBg: 'linear-gradient(135deg, #f59e0b, #ea580c)', navBg: 'rgba(255, 255, 255, 0.92)'
        },
        {
            id: 'champagne-ivory', group: 'light', isDark: false, icon: '🥂',
            name: 'Champagne Ivory', sub: 'ក្រែមភ្លុក & មាសសណ្ឋាគារ ៥★',
            swatches: ['#faf6ef', '#b45309', '#d97706'], metaColor: '#78350f', pattern: 'diamond',
            bodyBg: '#faf6ef', bodyGrad: 'radial-gradient(circle at top right, rgba(217,119,6,0.12), transparent 48%), linear-gradient(180deg, #fcfaf5 0%, #f5ece0 100%)',
            heroBg: 'linear-gradient(145deg, #92400e 0%, #78350f 55%, #451a03 100%)',
            heroBorder: 'rgba(253, 230, 138, 0.38)', heroGlow: 'rgba(251, 191, 36, 0.32)',
            panelBg: 'rgba(255, 252, 247, 0.90)', panelBorder: 'rgba(217, 119, 6, 0.16)', modalBg: 'rgba(255, 252, 247, 0.97)',
            accent: '#b45309', accent2: '#d97706', accentSoft: 'rgba(180, 83, 9, 0.16)',
            fabBg: 'linear-gradient(135deg, #d97706, #92400e)', fabShadow: '0 8px 22px rgba(180, 83, 9, 0.38)',
            insightBg: 'linear-gradient(135deg, #b45309, #d97706)', navBg: 'rgba(255, 252, 247, 0.94)'
        },
        {
            id: 'sage-mint', group: 'light', isDark: false, icon: '🌿',
            name: 'Sage Mint Fintech', sub: 'បៃតងខ្ចី & មរកតសម័យថ្មី',
            swatches: ['#eff8f4', '#059669', '#064e3b'], metaColor: '#065f46', pattern: 'luxury-grid',
            bodyBg: '#eff8f4', bodyGrad: 'radial-gradient(circle at top right, rgba(16,185,129,0.12), transparent 48%), linear-gradient(180deg, #f3faf7 0%, #e4f4ec 100%)',
            heroBg: 'linear-gradient(145deg, #059669 0%, #047857 52%, #064e3b 100%)',
            heroBorder: 'rgba(110, 231, 183, 0.35)', heroGlow: 'rgba(52, 211, 153, 0.35)',
            panelBg: 'rgba(255, 255, 255, 0.90)', panelBorder: 'rgba(16, 185, 129, 0.16)', modalBg: 'rgba(255, 255, 255, 0.97)',
            accent: '#059669', accent2: '#0d9488', accentSoft: 'rgba(5, 150, 105, 0.16)',
            fabBg: 'linear-gradient(135deg, #10b981, #047857)', fabShadow: '0 8px 22px rgba(5, 150, 105, 0.40)',
            insightBg: 'linear-gradient(135deg, #0d9488, #059669)', navBg: 'rgba(248, 253, 250, 0.94)'
        },
        {
            id: 'frost-lavender', group: 'light', isDark: false, icon: '🪻',
            name: 'Frost Lavender', sub: 'ស្វាយឡាវេនឌឺ & កញ្ចក់ថ្លា',
            swatches: ['#f5f3ff', '#7c3aed', '#4c1d95'], metaColor: '#5b21b6', pattern: 'stars',
            bodyBg: '#f5f3ff', bodyGrad: 'radial-gradient(circle at top right, rgba(139,92,246,0.13), transparent 48%), linear-gradient(180deg, #f8f7ff 0%, #ede9fe 100%)',
            heroBg: 'linear-gradient(145deg, #7c3aed 0%, #6d28d9 52%, #3b0764 100%)',
            heroBorder: 'rgba(221, 214, 254, 0.35)', heroGlow: 'rgba(167, 139, 250, 0.38)',
            panelBg: 'rgba(255, 255, 255, 0.88)', panelBorder: 'rgba(124, 58, 237, 0.15)', modalBg: 'rgba(255, 255, 255, 0.97)',
            accent: '#7c3aed', accent2: '#6366f1', accentSoft: 'rgba(124, 58, 237, 0.16)',
            fabBg: 'linear-gradient(135deg, #8b5cf6, #6366f1)', fabShadow: '0 8px 22px rgba(124, 58, 237, 0.40)',
            insightBg: 'linear-gradient(135deg, #7c3aed, #a855f7)', navBg: 'rgba(252, 250, 255, 0.94)'
        },
        {
            id: 'rose-pearl', group: 'light', isDark: false, icon: '🌸',
            name: 'Rose Pearl', sub: 'ផ្កាឈូកគុជ & ក្រហមប៊ឺរី',
            swatches: ['#fff1f2', '#e11d48', '#881337'], metaColor: '#9f1239', pattern: 'sakura',
            bodyBg: '#fff1f2', bodyGrad: 'radial-gradient(circle at top right, rgba(244,63,94,0.12), transparent 48%), linear-gradient(180deg, #fff5f6 0%, #ffe4e6 100%)',
            heroBg: 'linear-gradient(145deg, #e11d48 0%, #be123c 55%, #881337 100%)',
            heroBorder: 'rgba(254, 205, 211, 0.35)', heroGlow: 'rgba(251, 113, 133, 0.38)',
            panelBg: 'rgba(255, 255, 255, 0.90)', panelBorder: 'rgba(225, 29, 72, 0.14)', modalBg: 'rgba(255, 255, 255, 0.97)',
            accent: '#e11d48', accent2: '#f43f5e', accentSoft: 'rgba(225, 29, 72, 0.16)',
            fabBg: 'linear-gradient(135deg, #f43f5e, #be123c)', fabShadow: '0 8px 22px rgba(225, 29, 72, 0.40)',
            insightBg: 'linear-gradient(135deg, #e11d48, #ec4899)', navBg: 'rgba(255, 250, 251, 0.94)'
        },
        {
            id: 'ocean-glacier', group: 'light', isDark: false, icon: '❄️',
            name: 'Ocean Glacier', sub: 'ទឹកកកត្រជាក់ភ្នែក Minimal',
            swatches: ['#f0f9ff', '#0284c7', '#0c4a6e'], metaColor: '#0369a1', pattern: 'wave',
            bodyBg: '#f0f9ff', bodyGrad: 'radial-gradient(circle at top right, rgba(14,165,233,0.12), transparent 48%), linear-gradient(180deg, #f5fbff 0%, #e0f2fe 100%)',
            heroBg: 'linear-gradient(145deg, #0284c7 0%, #0369a1 55%, #0c4a6e 100%)',
            heroBorder: 'rgba(186, 230, 253, 0.36)', heroGlow: 'rgba(56, 189, 248, 0.36)',
            panelBg: 'rgba(255, 255, 255, 0.90)', panelBorder: 'rgba(2, 132, 199, 0.14)', modalBg: 'rgba(255, 255, 255, 0.97)',
            accent: '#0284c7', accent2: '#06b6d4', accentSoft: 'rgba(2, 132, 199, 0.16)',
            fabBg: 'linear-gradient(135deg, #06b6d4, #0284c7)', fabShadow: '0 8px 22px rgba(2, 132, 199, 0.40)',
            insightBg: 'linear-gradient(135deg, #0284c7, #0891b2)', navBg: 'rgba(248, 253, 255, 0.94)'
        },
        {
            id: 'sunset-amber', group: 'light', isDark: false, icon: '🌅',
            name: 'Sunset Amber', sub: 'ថ្ងៃលិចមាស & Coral ថាមពល',
            swatches: ['#fffbeb', '#ea580c', '#9a3412'], metaColor: '#c2410c', pattern: 'wave',
            bodyBg: '#fffbeb', bodyGrad: 'radial-gradient(circle at top right, rgba(249,115,22,0.12), transparent 48%), linear-gradient(180deg, #fffdf5 0%, #ffedd5 100%)',
            heroBg: 'linear-gradient(145deg, #ea580c 0%, #c2410c 55%, #7c2d12 100%)',
            heroBorder: 'rgba(254, 215, 170, 0.36)', heroGlow: 'rgba(251, 146, 60, 0.38)',
            panelBg: 'rgba(255, 255, 255, 0.90)', panelBorder: 'rgba(234, 88, 12, 0.15)', modalBg: 'rgba(255, 255, 255, 0.97)',
            accent: '#ea580c', accent2: '#f59e0b', accentSoft: 'rgba(234, 88, 12, 0.16)',
            fabBg: 'linear-gradient(135deg, #f97316, #ea580c)', fabShadow: '0 8px 22px rgba(234, 88, 12, 0.40)',
            insightBg: 'linear-gradient(135deg, #f59e0b, #dc2626)', navBg: 'rgba(255, 252, 245, 0.94)'
        },

        // --- ⛩️ 14 FAMOUS ANIME EDITIONS ---
        {
            id: 'anime-spyxfamily', group: 'anime', isDark: true, icon: '🥜',
            name: 'Spy x Family', sub: 'Anya Peanuts 🥜 • Eden Emerald & Rose',
            swatches: ['#051d17', '#f472b6', '#fbbf24'], metaColor: '#051d17', pattern: 'stars',
            bodyBg: '#041410', bodyGrad: 'radial-gradient(circle at top right, rgba(244,114,182,0.14), transparent 48%), radial-gradient(circle at bottom left, rgba(251,191,36,0.10), transparent 50%), linear-gradient(180deg, #06211a 0%, #03110d 100%)',
            heroBg: 'linear-gradient(145deg, #064e3b 0%, #0b2b22 52%, #1d1019 100%)',
            heroBorder: 'rgba(251, 191, 36, 0.42)', heroGlow: 'rgba(244, 114, 182, 0.36)',
            panelBg: 'rgba(8, 34, 27, 0.78)', panelBorder: 'rgba(251, 191, 36, 0.20)', modalBg: 'rgba(6, 26, 20, 0.95)',
            accent: '#f472b6', accent2: '#fbbf24', accentSoft: 'rgba(244, 114, 182, 0.24)',
            fabBg: 'linear-gradient(135deg, #ec4899, #f59e0b)', fabShadow: '0 8px 22px rgba(244, 114, 182, 0.44)',
            insightBg: 'linear-gradient(135deg, #059669, #db2777)', navBg: 'rgba(4, 20, 16, 0.95)'
        },
        {
            id: 'anime-btth', group: 'anime', isDark: true, icon: '🪷',
            name: 'BTTH Heavenly Flame', sub: 'ដុតភ្លើងទេវតា • Azure Lotus Flame',
            swatches: ['#041517', '#0d9488', '#38bdf8'], metaColor: '#041517', pattern: 'flame',
            bodyBg: '#031012', bodyGrad: 'radial-gradient(circle at top right, rgba(20,184,166,0.18), transparent 48%), radial-gradient(circle at bottom left, rgba(245,158,11,0.12), transparent 50%), linear-gradient(180deg, #04191c 0%, #020a0d 100%)',
            heroBg: 'linear-gradient(145deg, #115e59 0%, #0c2f3a 52%, #06121a 100%)',
            heroBorder: 'rgba(45, 212, 191, 0.42)', heroGlow: 'rgba(20, 184, 166, 0.42)',
            panelBg: 'rgba(7, 29, 34, 0.78)', panelBorder: 'rgba(45, 212, 191, 0.20)', modalBg: 'rgba(5, 22, 26, 0.95)',
            accent: '#2dd4bf', accent2: '#f59e0b', accentSoft: 'rgba(45, 212, 191, 0.24)',
            fabBg: 'linear-gradient(135deg, #14b8a6, #0284c7)', fabShadow: '0 8px 22px rgba(20, 184, 166, 0.46)',
            insightBg: 'linear-gradient(135deg, #0d9488, #f59e0b)', navBg: 'rgba(3, 16, 18, 0.95)'
        },
        {
            id: 'anime-demonslayer', group: 'anime', isDark: true, icon: '⚔️',
            name: 'Demon Slayer', sub: 'Tanjiro Checkered • Hinokami Flame',
            swatches: ['#071310', '#10b981', '#ef4444'], metaColor: '#071310', pattern: 'checkered',
            bodyBg: '#070c0b', bodyGrad: 'radial-gradient(circle at top right, rgba(16,185,129,0.15), transparent 46%), radial-gradient(circle at bottom left, rgba(239,68,68,0.12), transparent 50%), linear-gradient(180deg, #0b1412 0%, #060908 100%)',
            heroBg: 'linear-gradient(145deg, #065f46 0%, #111827 54%, #450a0a 100%)',
            heroBorder: 'rgba(16, 185, 129, 0.40)', heroGlow: 'rgba(16, 185, 129, 0.36)',
            panelBg: 'rgba(14, 22, 20, 0.80)', panelBorder: 'rgba(16, 185, 129, 0.20)', modalBg: 'rgba(11, 18, 16, 0.95)',
            accent: '#10b981', accent2: '#ef4444', accentSoft: 'rgba(16, 185, 129, 0.24)',
            fabBg: 'linear-gradient(135deg, #10b981, #ef4444)', fabShadow: '0 8px 22px rgba(16, 185, 129, 0.40)',
            insightBg: 'linear-gradient(135deg, #059669, #dc2626)', navBg: 'rgba(7, 13, 11, 0.95)'
        },
        {
            id: 'anime-jjk', group: 'anime', isDark: true, icon: '♾️',
            name: 'Jujutsu Kaisen (Gojo)', sub: 'Infinite Void • Six Eyes & Hollow Purple',
            swatches: ['#060718', '#38bdf8', '#a855f7'], metaColor: '#060718', pattern: 'hex',
            bodyBg: '#050614', bodyGrad: 'radial-gradient(circle at top right, rgba(56,189,248,0.18), transparent 48%), radial-gradient(circle at bottom left, rgba(168,85,247,0.16), transparent 50%), linear-gradient(180deg, #090b24 0%, #04050f 100%)',
            heroBg: 'linear-gradient(145deg, #1e1b4b 0%, #3b0764 52%, #0c4a6e 100%)',
            heroBorder: 'rgba(56, 189, 248, 0.44)', heroGlow: 'rgba(168, 85, 247, 0.42)',
            panelBg: 'rgba(14, 15, 38, 0.78)', panelBorder: 'rgba(139, 92, 246, 0.22)', modalBg: 'rgba(11, 12, 30, 0.95)',
            accent: '#38bdf8', accent2: '#a855f7', accentSoft: 'rgba(56, 189, 248, 0.24)',
            fabBg: 'linear-gradient(135deg, #38bdf8, #9333ea)', fabShadow: '0 8px 24px rgba(139, 92, 246, 0.48)',
            insightBg: 'linear-gradient(135deg, #2563eb, #9333ea)', navBg: 'rgba(6, 7, 22, 0.95)'
        },
        {
            id: 'anime-onepiece', group: 'anime', isDark: true, icon: '👒',
            name: 'One Piece (Grand Line)', sub: 'Straw Hat Gold • Ocean & Gear 5',
            swatches: ['#0a1930', '#dc2626', '#facc15'], metaColor: '#0a1930', pattern: 'wave',
            bodyBg: '#081426', bodyGrad: 'radial-gradient(circle at top right, rgba(250,204,21,0.14), transparent 46%), radial-gradient(circle at bottom left, rgba(220,38,38,0.12), transparent 50%), linear-gradient(180deg, #0d213f 0%, #071121 100%)',
            heroBg: 'linear-gradient(145deg, #1d4ed8 0%, #0f172a 54%, #7f1d1d 100%)',
            heroBorder: 'rgba(250, 204, 21, 0.42)', heroGlow: 'rgba(250, 204, 21, 0.34)',
            panelBg: 'rgba(13, 29, 54, 0.78)', panelBorder: 'rgba(250, 204, 21, 0.20)', modalBg: 'rgba(10, 23, 44, 0.95)',
            accent: '#facc15', accent2: '#ef4444', accentSoft: 'rgba(250, 204, 21, 0.24)',
            fabBg: 'linear-gradient(135deg, #ef4444, #eab308)', fabShadow: '0 8px 22px rgba(234, 179, 8, 0.42)',
            insightBg: 'linear-gradient(135deg, #dc2626, #ca8a04)', navBg: 'rgba(8, 20, 38, 0.95)'
        },
        {
            id: 'anime-naruto', group: 'anime', isDark: true, icon: '🦊',
            name: 'Naruto (Kurama Sage)', sub: 'Nine-Tails Flame • Chakra Gold',
            swatches: ['#160a04', '#f97316', '#facc15'], metaColor: '#160a04', pattern: 'flame',
            bodyBg: '#120804', bodyGrad: 'radial-gradient(circle at top right, rgba(249,115,22,0.18), transparent 48%), linear-gradient(180deg, #1d0d05 0%, #0d0502 100%)',
            heroBg: 'linear-gradient(145deg, #c2410c 0%, #7c2d12 52%, #1c0a04 100%)',
            heroBorder: 'rgba(251, 146, 60, 0.44)', heroGlow: 'rgba(249, 115, 22, 0.42)',
            panelBg: 'rgba(34, 16, 8, 0.78)', panelBorder: 'rgba(249, 115, 22, 0.22)', modalBg: 'rgba(26, 12, 6, 0.95)',
            accent: '#f97316', accent2: '#facc15', accentSoft: 'rgba(249, 115, 22, 0.24)',
            fabBg: 'linear-gradient(135deg, #f97316, #eab308)', fabShadow: '0 8px 22px rgba(249, 115, 22, 0.46)',
            insightBg: 'linear-gradient(135deg, #ea580c, #eab308)', navBg: 'rgba(18, 8, 4, 0.95)'
        },
        {
            id: 'anime-sololeveling', group: 'anime', isDark: true, icon: '⚔️',
            name: 'Solo Leveling (Arise)', sub: 'Shadow Monarch • Neon Violet Aura',
            swatches: ['#050410', '#4c1d95', '#8b5cf6'], metaColor: '#050410', pattern: 'slash',
            bodyBg: '#04030c', bodyGrad: 'radial-gradient(circle at top right, rgba(139,92,246,0.20), transparent 48%), radial-gradient(circle at bottom left, rgba(59,130,246,0.14), transparent 50%), linear-gradient(180deg, #09061a 0%, #03020a 100%)',
            heroBg: 'linear-gradient(145deg, #312e81 0%, #1e1042 52%, #05030f 100%)',
            heroBorder: 'rgba(139, 92, 246, 0.46)', heroGlow: 'rgba(139, 92, 246, 0.45)',
            panelBg: 'rgba(15, 11, 34, 0.80)', panelBorder: 'rgba(139, 92, 246, 0.24)', modalBg: 'rgba(11, 8, 26, 0.96)',
            accent: '#8b5cf6', accent2: '#3b82f6', accentSoft: 'rgba(139, 92, 246, 0.26)',
            fabBg: 'linear-gradient(135deg, #7c3aed, #2563eb)', fabShadow: '0 8px 24px rgba(124, 58, 237, 0.50)',
            insightBg: 'linear-gradient(135deg, #6d28d9, #1d4ed8)', navBg: 'rgba(5, 4, 16, 0.95)'
        },
        {
            id: 'anime-aot', group: 'anime', isDark: true, icon: '🦅',
            name: 'Attack on Titan', sub: 'Survey Corps Olive • Wings Steel Blue',
            swatches: ['#0f1511', '#365314', '#60a5fa'], metaColor: '#0f1511', pattern: 'slash',
            bodyBg: '#0c110d', bodyGrad: 'radial-gradient(circle at top right, rgba(96,165,250,0.13), transparent 48%), linear-gradient(180deg, #131b15 0%, #0a0e0b 100%)',
            heroBg: 'linear-gradient(145deg, #1e3a2f 0%, #1c241d 55%, #17120e 100%)',
            heroBorder: 'rgba(96, 165, 250, 0.34)', heroGlow: 'rgba(96, 165, 250, 0.30)',
            panelBg: 'rgba(22, 30, 24, 0.80)', panelBorder: 'rgba(132, 204, 22, 0.16)', modalBg: 'rgba(18, 24, 20, 0.95)',
            accent: '#60a5fa', accent2: '#a3e635', accentSoft: 'rgba(96, 165, 250, 0.22)',
            fabBg: 'linear-gradient(135deg, #2563eb, #4d7c0f)', fabShadow: '0 8px 22px rgba(37, 99, 235, 0.38)',
            insightBg: 'linear-gradient(135deg, #3f6212, #1d4ed8)', navBg: 'rgba(12, 17, 13, 0.95)'
        },
        {
            id: 'anime-dragonball', group: 'anime', isDark: true, icon: '🐉',
            name: 'Dragon Ball (UI)', sub: 'Ultra Instinct Silver • Super Saiyan Gold',
            swatches: ['#070b1a', '#2563eb', '#93c5fd'], metaColor: '#070b1a', pattern: 'stars',
            bodyBg: '#060a17', bodyGrad: 'radial-gradient(circle at top right, rgba(147,197,253,0.18), transparent 48%), radial-gradient(circle at bottom left, rgba(245,158,11,0.12), transparent 50%), linear-gradient(180deg, #0b132b 0%, #050814 100%)',
            heroBg: 'linear-gradient(145deg, #1d4ed8 0%, #0f172a 55%, #1e1b4b 100%)',
            heroBorder: 'rgba(147, 197, 253, 0.44)', heroGlow: 'rgba(147, 197, 253, 0.40)',
            panelBg: 'rgba(14, 22, 46, 0.78)', panelBorder: 'rgba(147, 197, 253, 0.22)', modalBg: 'rgba(10, 16, 36, 0.95)',
            accent: '#93c5fd', accent2: '#f59e0b', accentSoft: 'rgba(147, 197, 253, 0.24)',
            fabBg: 'linear-gradient(135deg, #3b82f6, #f59e0b)', fabShadow: '0 8px 22px rgba(59, 130, 246, 0.46)',
            insightBg: 'linear-gradient(135deg, #2563eb, #f59e0b)', navBg: 'rgba(6, 10, 23, 0.95)'
        },
        {
            id: 'anime-bleach', group: 'anime', isDark: true, icon: '🌙',
            name: 'Bleach (Bankai)', sub: 'Getsuga Pitch Black • Crimson Blade',
            swatches: ['#050507', '#991b1b', '#ef4444'], metaColor: '#050507', pattern: 'slash',
            bodyBg: '#040406', bodyGrad: 'radial-gradient(circle at top right, rgba(220,38,38,0.18), transparent 46%), linear-gradient(180deg, #0a0a0f 0%, #030305 100%)',
            heroBg: 'linear-gradient(145deg, #18181b 0%, #3f090c 55%, #050507 100%)',
            heroBorder: 'rgba(239, 68, 68, 0.44)', heroGlow: 'rgba(220, 38, 38, 0.40)',
            panelBg: 'rgba(16, 16, 20, 0.82)', panelBorder: 'rgba(239, 68, 68, 0.20)', modalBg: 'rgba(12, 12, 16, 0.96)',
            accent: '#ef4444', accent2: '#f8fafc', accentSoft: 'rgba(239, 68, 68, 0.24)',
            fabBg: 'linear-gradient(135deg, #dc2626, #7f1d1d)', fabShadow: '0 8px 22px rgba(220, 38, 38, 0.48)',
            insightBg: 'linear-gradient(135deg, #b91c1c, #18181b)', navBg: 'rgba(5, 5, 7, 0.96)'
        },
        {
            id: 'anime-chainsaw', group: 'anime', isDark: true, icon: '🪚',
            name: 'Chainsaw Man', sub: 'Pochita Hazard Orange • Crimson Neon',
            swatches: ['#120906', '#dc2626', '#fb923c'], metaColor: '#120906', pattern: 'slash',
            bodyBg: '#0e0705', bodyGrad: 'radial-gradient(circle at top right, rgba(239,68,68,0.18), transparent 48%), linear-gradient(180deg, #190c08 0%, #0a0503 100%)',
            heroBg: 'linear-gradient(145deg, #991b1b 0%, #431407 52%, #110705 100%)',
            heroBorder: 'rgba(251, 146, 60, 0.44)', heroGlow: 'rgba(239, 68, 68, 0.42)',
            panelBg: 'rgba(30, 15, 11, 0.80)', panelBorder: 'rgba(251, 146, 60, 0.22)', modalBg: 'rgba(24, 11, 8, 0.96)',
            accent: '#fb923c', accent2: '#ef4444', accentSoft: 'rgba(251, 146, 60, 0.24)',
            fabBg: 'linear-gradient(135deg, #ef4444, #f97316)', fabShadow: '0 8px 22px rgba(239, 68, 68, 0.48)',
            insightBg: 'linear-gradient(135deg, #dc2626, #ea580c)', navBg: 'rgba(14, 7, 5, 0.95)'
        },
        {
            id: 'anime-ghibli', group: 'anime', isDark: false, icon: '🍃',
            name: 'Studio Ghibli', sub: 'Spirited Sky • Totoro Teal (Light Anime)',
            swatches: ['#eef9f6', '#0d9488', '#e11d48'], metaColor: '#0f766e', pattern: 'sakura',
            bodyBg: '#eef9f6', bodyGrad: 'radial-gradient(circle at top right, rgba(20,184,166,0.14), transparent 48%), radial-gradient(circle at bottom left, rgba(244,63,94,0.08), transparent 50%), linear-gradient(180deg, #f2fbf9 0%, #e1f4f0 100%)',
            heroBg: 'linear-gradient(145deg, #0f766e 0%, #115e59 55%, #134e4a 100%)',
            heroBorder: 'rgba(153, 246, 228, 0.40)', heroGlow: 'rgba(45, 212, 191, 0.36)',
            panelBg: 'rgba(255, 255, 255, 0.90)', panelBorder: 'rgba(13, 148, 136, 0.16)', modalBg: 'rgba(255, 255, 255, 0.97)',
            accent: '#0d9488', accent2: '#e11d48', accentSoft: 'rgba(13, 148, 136, 0.16)',
            fabBg: 'linear-gradient(135deg, #14b8a6, #e11d48)', fabShadow: '0 8px 22px rgba(13, 148, 136, 0.38)',
            insightBg: 'linear-gradient(135deg, #0d9488, #e11d48)', navBg: 'rgba(246, 253, 251, 0.95)'
        },
        {
            id: 'anime-yourname', group: 'anime', isDark: true, icon: '☄️',
            name: 'Your Name (Twilight)', sub: 'Kataware-doki Comet • Dusk Pink Gold',
            swatches: ['#120c29', '#ec4899', '#fb923c'], metaColor: '#120c29', pattern: 'stars',
            bodyBg: '#0e0a21', bodyGrad: 'radial-gradient(circle at top right, rgba(236,72,153,0.20), transparent 48%), radial-gradient(circle at bottom left, rgba(251,146,60,0.14), transparent 50%), linear-gradient(180deg, #171036 0%, #0a071a 100%)',
            heroBg: 'linear-gradient(145deg, #312e81 0%, #831843 56%, #9a3412 100%)',
            heroBorder: 'rgba(244, 114, 182, 0.42)', heroGlow: 'rgba(236, 72, 153, 0.42)',
            panelBg: 'rgba(24, 17, 50, 0.78)', panelBorder: 'rgba(244, 114, 182, 0.22)', modalBg: 'rgba(19, 13, 40, 0.95)',
            accent: '#f472b6', accent2: '#fb923c', accentSoft: 'rgba(236, 72, 153, 0.24)',
            fabBg: 'linear-gradient(135deg, #ec4899, #f97316)', fabShadow: '0 8px 22px rgba(236, 72, 153, 0.46)',
            insightBg: 'linear-gradient(135deg, #db2777, #f97316)', navBg: 'rgba(14, 10, 33, 0.95)'
        },
        {
            id: 'anime-cyberpunk', group: 'anime', isDark: true, icon: '🌆',
            name: 'Cyberpunk Edgerunners', sub: 'Night City • Cyber Yellow & Neon Pink',
            swatches: ['#0a0614', '#facc15', '#ec4899'], metaColor: '#0a0614', pattern: 'cyber',
            bodyBg: '#080510', bodyGrad: 'radial-gradient(circle at top right, rgba(250,204,21,0.15), transparent 45%), radial-gradient(circle at bottom left, rgba(236,72,153,0.16), transparent 50%), linear-gradient(180deg, #110921 0%, #06030d 100%)',
            heroBg: 'linear-gradient(145deg, #1f1035 0%, #3b0764 52%, #422006 100%)',
            heroBorder: 'rgba(250, 204, 21, 0.50)', heroGlow: 'rgba(236, 72, 153, 0.44)',
            panelBg: 'rgba(20, 12, 36, 0.80)', panelBorder: 'rgba(250, 204, 21, 0.24)', modalBg: 'rgba(15, 9, 28, 0.96)',
            accent: '#facc15', accent2: '#ec4899', accentSoft: 'rgba(250, 204, 21, 0.26)',
            fabBg: 'linear-gradient(135deg, #eab308, #ec4899)', fabShadow: '0 8px 24px rgba(236, 72, 153, 0.48)',
            insightBg: 'linear-gradient(135deg, #ca8a04, #db2777)', navBg: 'rgba(10, 6, 20, 0.95)'
        },
        {
            id: 'v13-liquid-aura', group: 'studio', isDark: false, icon: '🫧',
            name: 'Liquid Glass Aura', sub: 'កញ្ចក់រាវ & ពពុះពន្លឺ Pastel',
            swatches: ['#e0e7ff', '#6366f1', '#ec4899'], metaColor: '#6366f1', pattern: 'soft-dots',
            bodyBg: '#eef2ff', bodyGrad: 'radial-gradient(circle at 15% 20%, rgba(244,114,182,0.26), transparent 45%), radial-gradient(circle at 85% 25%, rgba(56,189,248,0.26), transparent 45%), radial-gradient(circle at 50% 90%, rgba(251,191,36,0.22), transparent 50%), linear-gradient(180deg, #f5f3ff 0%, #eff6ff 100%)',
            heroBg: 'linear-gradient(135deg, #4f46e5 0%, #9333ea 52%, #ec4899 100%)',
            heroBorder: 'rgba(255, 255, 255, 0.55)', heroGlow: 'rgba(236, 72, 153, 0.36)',
            panelBg: 'rgba(255, 255, 255, 0.68)', panelBorder: 'rgba(255, 255, 255, 0.85)', modalBg: 'rgba(255, 255, 255, 0.90)',
            accent: '#6366f1', accent2: '#ec4899', accentSoft: 'rgba(99, 102, 241, 0.18)',
            fabBg: 'linear-gradient(135deg, #6366f1, #ec4899)', fabShadow: '0 10px 24px rgba(99, 102, 241, 0.42)',
            insightBg: 'linear-gradient(135deg, #6366f1, #ec4899)', navBg: 'rgba(255, 255, 255, 0.72)'
        },
        {
            id: 'v13-amber-flip', group: 'studio', isDark: true, icon: '⏱️',
            name: 'Amber Flip Studio', sub: 'ខ្មៅ Matte & នាឡិកាពណ៌មាស',
            swatches: ['#111216', '#f59e0b', '#fbbf24'], metaColor: '#111216', pattern: 'luxury-grid',
            bodyBg: '#0c0d10', bodyGrad: 'radial-gradient(circle at top center, rgba(245,158,11,0.12), transparent 52%), linear-gradient(180deg, #13151b 0%, #090a0d 100%)',
            heroBg: 'linear-gradient(145deg, #1c1e26 0%, #111217 55%, #271b08 100%)',
            heroBorder: 'rgba(251, 191, 36, 0.42)', heroGlow: 'rgba(245, 158, 11, 0.34)',
            panelBg: 'rgba(22, 24, 31, 0.86)', panelBorder: 'rgba(251, 191, 36, 0.18)', modalBg: 'rgba(17, 18, 23, 0.96)',
            accent: '#fbbf24', accent2: '#f97316', accentSoft: 'rgba(251, 191, 36, 0.22)',
            fabBg: 'linear-gradient(135deg, #f59e0b, #ea580c)', fabShadow: '0 8px 24px rgba(245, 158, 11, 0.46)',
            insightBg: 'linear-gradient(135deg, #d97706, #b45309)', navBg: 'rgba(14, 15, 19, 0.95)'
        },
        {
            id: 'v13-frost-orb', group: 'studio', isDark: true, icon: '💠',
            name: '3D Frost Orb', sub: 'កញ្ចក់ 3D & រង្វង់រលកពណ៌ខៀវ',
            swatches: ['#0b192c', '#38bdf8', '#60a5fa'], metaColor: '#0b192c', pattern: 'seigaiha',
            bodyBg: '#071324', bodyGrad: 'radial-gradient(circle at top right, rgba(56,189,248,0.22), transparent 48%), linear-gradient(180deg, #0d213d 0%, #06101f 100%)',
            heroBg: 'linear-gradient(135deg, #1d4ed8 0%, #0284c7 52%, #0c4a6e 100%)',
            heroBorder: 'rgba(125, 211, 252, 0.50)', heroGlow: 'rgba(56, 189, 248, 0.42)',
            panelBg: 'rgba(14, 34, 62, 0.78)', panelBorder: 'rgba(125, 211, 252, 0.24)', modalBg: 'rgba(10, 25, 47, 0.96)',
            accent: '#38bdf8', accent2: '#818cf8', accentSoft: 'rgba(56, 189, 248, 0.24)',
            fabBg: 'linear-gradient(135deg, #0ea5e9, #3b82f6)', fabShadow: '0 8px 24px rgba(56, 189, 248, 0.48)',
            insightBg: 'linear-gradient(135deg, #0284c7, #2563eb)', navBg: 'rgba(9, 22, 42, 0.94)'
        },
        {
            id: 'v13-holo-prism', group: 'studio', isDark: true, icon: '🌈',
            name: 'Holographic Prism', sub: 'កាត Foil ឥន្ទធនូ 3D Tilt',
            swatches: ['#18102b', '#f43f5e', '#38bdf8'], metaColor: '#18102b', pattern: 'diamonds',
            bodyBg: '#0c081a', bodyGrad: 'radial-gradient(circle at 20% 20%, rgba(244,63,94,0.18), transparent 42%), radial-gradient(circle at 80% 30%, rgba(56,189,248,0.18), transparent 45%), linear-gradient(180deg, #160e2e 0%, #090614 100%)',
            heroBg: 'linear-gradient(130deg, #be123c 0%, #4338ca 48%, #0284c7 100%)',
            heroBorder: 'rgba(255, 255, 255, 0.36)', heroGlow: 'rgba(244, 63, 94, 0.42)',
            panelBg: 'rgba(24, 16, 46, 0.80)', panelBorder: 'rgba(244, 114, 182, 0.24)', modalBg: 'rgba(17, 11, 33, 0.96)',
            accent: '#f472b6', accent2: '#38bdf8', accentSoft: 'rgba(244, 114, 182, 0.24)',
            fabBg: 'linear-gradient(135deg, #f43f5e, #6366f1, #06b6d4)', fabShadow: '0 8px 26px rgba(99, 102, 241, 0.48)',
            insightBg: 'linear-gradient(135deg, #e11d48, #4f46e5)', navBg: 'rgba(13, 9, 26, 0.95)'
        },
        {
            id: 'v13-forest-brass', group: 'studio', isDark: true, icon: '🌲',
            name: 'Executive Forest Brass', sub: 'បៃតងព្រៃជ្រៅ & លង្ហិនមាស',
            swatches: ['#111e18', '#c8a96e', '#10b981'], metaColor: '#111e18', pattern: 'luxury-grid',
            bodyBg: '#0c1612', bodyGrad: 'radial-gradient(circle at top right, rgba(200,169,110,0.14), transparent 48%), linear-gradient(180deg, #14241d 0%, #0a120e 100%)',
            heroBg: 'linear-gradient(145deg, #1a3328 0%, #102119 55%, #2a2414 100%)',
            heroBorder: 'rgba(200, 169, 110, 0.44)', heroGlow: 'rgba(200, 169, 110, 0.28)',
            panelBg: 'rgba(20, 34, 27, 0.84)', panelBorder: 'rgba(200, 169, 110, 0.22)', modalBg: 'rgba(15, 26, 21, 0.96)',
            accent: '#d4af6a', accent2: '#34d399', accentSoft: 'rgba(212, 175, 106, 0.22)',
            fabBg: 'linear-gradient(135deg, #b8924a, #059669)', fabShadow: '0 8px 22px rgba(212, 175, 106, 0.36)',
            insightBg: 'linear-gradient(135deg, #9a7736, #047857)', navBg: 'rgba(12, 22, 17, 0.95)'
        },
        {
            id: 'v13-warm-lamp', group: 'studio', isDark: true, icon: '💡',
            name: 'Warm Lamp Lounge', sub: 'អំពូលភ្លើងមាស & ខ្មៅកក់ក្តៅ',
            swatches: ['#181512', '#fde047', '#d97706'], metaColor: '#181512', pattern: 'soft-dots',
            bodyBg: '#12100d', bodyGrad: 'radial-gradient(circle at 50% 0%, rgba(253,224,71,0.16), transparent 50%), linear-gradient(180deg, #1c1813 0%, #0e0c0a 100%)',
            heroBg: 'linear-gradient(180deg, #3b2d14 0%, #1c1711 58%, #120f0c 100%)',
            heroBorder: 'rgba(253, 224, 71, 0.38)', heroGlow: 'rgba(253, 224, 71, 0.32)',
            panelBg: 'rgba(28, 24, 19, 0.86)', panelBorder: 'rgba(253, 224, 71, 0.16)', modalBg: 'rgba(22, 19, 15, 0.96)',
            accent: '#facc15', accent2: '#f59e0b', accentSoft: 'rgba(250, 204, 21, 0.20)',
            fabBg: 'linear-gradient(135deg, #eab308, #d97706)', fabShadow: '0 8px 24px rgba(234, 179, 8, 0.42)',
            insightBg: 'linear-gradient(135deg, #ca8a04, #b45309)', navBg: 'rgba(18, 15, 12, 0.95)'
        },
        {
            id: 'v13-pixel-bat', group: 'studio', isDark: true, icon: '🦇',
            name: 'Midnight Pixel Bat', sub: 'Gothic ងងឹត & ប្រចៀវ Pixel',
            swatches: ['#09090b', '#f43f5e', '#94a3b8'], metaColor: '#09090b', pattern: 'cyber',
            bodyBg: '#070709', bodyGrad: 'radial-gradient(circle at top left, rgba(244,63,94,0.16), transparent 46%), linear-gradient(180deg, #121218 0%, #050507 100%)',
            heroBg: 'linear-gradient(145deg, #181820 0%, #2b0b18 58%, #09090d 100%)',
            heroBorder: 'rgba(244, 63, 94, 0.44)', heroGlow: 'rgba(244, 63, 94, 0.34)',
            panelBg: 'rgba(18, 18, 24, 0.86)', panelBorder: 'rgba(244, 63, 94, 0.22)', modalBg: 'rgba(13, 13, 18, 0.96)',
            accent: '#fb7185', accent2: '#94a3b8', accentSoft: 'rgba(244, 63, 94, 0.22)',
            fabBg: 'linear-gradient(135deg, #e11d48, #475569)', fabShadow: '0 8px 24px rgba(225, 29, 72, 0.44)',
            insightBg: 'linear-gradient(135deg, #be123c, #334155)', navBg: 'rgba(9, 9, 13, 0.96)'
        },
        {
            id: 'v13-day-night', group: 'studio', isDark: false, icon: '☀️',
            name: 'Day-Night Horizon', sub: 'ផ្ទៃមេឃភ្លឺថ្លា & ភ្នំពណ៌ខៀវ',
            swatches: ['#e0f2fe', '#0284c7', '#fb923c'], metaColor: '#0284c7', pattern: 'seigaiha',
            bodyBg: '#f0f9ff', bodyGrad: 'radial-gradient(circle at 18% 12%, rgba(251,146,60,0.22), transparent 36%), linear-gradient(180deg, #e0f2fe 0%, #f8fafc 100%)',
            heroBg: 'linear-gradient(145deg, #0284c7 0%, #38bdf8 55%, #f59e0b 100%)',
            heroBorder: 'rgba(255, 255, 255, 0.48)', heroGlow: 'rgba(251, 146, 60, 0.34)',
            panelBg: 'rgba(255, 255, 255, 0.86)', panelBorder: 'rgba(186, 230, 253, 0.85)', modalBg: 'rgba(255, 255, 255, 0.96)',
            accent: '#0284c7', accent2: '#f97316', accentSoft: 'rgba(2, 132, 199, 0.16)',
            fabBg: 'linear-gradient(135deg, #0284c7, #f97316)', fabShadow: '0 8px 22px rgba(2, 132, 199, 0.38)',
            insightBg: 'linear-gradient(135deg, #f97316, #0284c7)', navBg: 'rgba(248, 252, 255, 0.92)'
        }
    ],
    getThemePatternUri: function(patternName) {
        const svgMap = {
            'luxury-grid': `<svg xmlns='http://www.w3.org/2000/svg' width='36' height='36'><path d='M36 0H0v36' fill='none' stroke='%23ffffff' stroke-width='0.7'/></svg>`,
            'diamond': `<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28'><path d='M14 0L28 14L14 28L0 14Z' fill='none' stroke='%23ffffff' stroke-width='0.8'/></svg>`,
            'checkered': `<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32'><rect width='16' height='16' fill='%23ffffff'/><rect x='16' y='16' width='16' height='16' fill='%23ffffff'/></svg>`,
            'hex': `<svg xmlns='http://www.w3.org/2000/svg' width='28' height='49'><path d='M14 0l14 8v16l-14 8L0 24V8z' fill='none' stroke='%23ffffff' stroke-width='0.8'/></svg>`,
            'wave': `<svg xmlns='http://www.w3.org/2000/svg' width='48' height='24'><path d='M0 12 Q12 0 24 12 T48 12' fill='none' stroke='%23ffffff' stroke-width='1.1'/></svg>`,
            'stars': `<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40'><path d='M20 4l2.5 7.5L30 14l-7.5 2.5L20 24l-2.5-7.5L10 14l7.5-2.5z' fill='%23ffffff'/></svg>`,
            'flame': `<svg xmlns='http://www.w3.org/2000/svg' width='36' height='36'><path d='M18 4 C24 12 28 18 18 32 C8 18 12 12 18 4Z' fill='none' stroke='%23ffffff' stroke-width='0.9'/></svg>`,
            'sakura': `<svg xmlns='http://www.w3.org/2000/svg' width='36' height='36'><circle cx='18' cy='18' r='5' fill='none' stroke='%23ffffff' stroke-width='0.9'/><circle cx='8' cy='8' r='2' fill='%23ffffff'/></svg>`,
            'slash': `<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24'><path d='M0 24L24 0' stroke='%23ffffff' stroke-width='0.9'/></svg>`,
            'cyber': `<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40'><path d='M0 20h14l6-6h20M20 0v14' fill='none' stroke='%23ffffff' stroke-width='0.8'/></svg>`
        };
        const raw = svgMap[patternName] || svgMap['luxury-grid'];
        return `url("data:image/svg+xml,${raw}")`;
    },
    getThemeMeta: function(id) {
        return ProApp.themeCatalog.find(t => t.id === id) || ProApp.themeCatalog.find(t => t.id === 'default');
    },
    themeFxRaf: null,
    themeFxResizeBound: false,
    themeFxMap: {
        'aba-dark':          { fx: 'gold-dust',    label: '✨ Gold Dust' },
        'emerald-wealth':    { fx: 'gold-dust',    label: '💚 Emerald Glow' },
        'slate':             { fx: 'aurora',       label: '🌌 Starlight' },
        'royal-amethyst':    { fx: 'aurora',       label: '🔮 Violet Aura' },
        'burgundy-velvet':   { fx: 'embers',       label: '🍷 Rose Embers' },
        'espresso-copper':   { fx: 'embers',       label: '☕ Copper Sparks' },
        'carbon-titanium':   { fx: 'cyber',        label: '⚡ Metallic Beam' },
        'default':           { fx: 'aurora',       label: '💎 Crystal Glow' },
        'champagne-ivory':   { fx: 'gold-dust',    label: '🥂 Gold Shimmer' },
        'sage-mint':         { fx: 'bubbles',      label: '🌿 Mint Dew' },
        'frost-lavender':    { fx: 'sakura',       label: '🪻 Soft Petals' },
        'rose-pearl':        { fx: 'sakura',       label: '🌸 Sakura Drift' },
        'ocean-glacier':     { fx: 'snow',         label: '❄️ Frost Snow' },
        'sunset-amber':      { fx: 'embers',       label: '🌅 Warm Glow' },
        'anime-spyxfamily':  { fx: 'peanut',       label: '🥜 Peanuts & Petals' },
        'anime-btth':        { fx: 'flame',        label: '🔥 Lotus Flame' },
        'anime-demonslayer': { fx: 'flame',        label: '⚔️ Hinokami Flame' },
        'anime-jjk':         { fx: 'void',         label: '♾️ Infinite Void' },
        'anime-onepiece':    { fx: 'bubbles',      label: '👒 Grand Line' },
        'anime-naruto':      { fx: 'flame',        label: '🦊 Kurama Chakra' },
        'anime-sololeveling':{ fx: 'void',         label: '⚔️ Shadow Arise' },
        'anime-aot':         { fx: 'slash',        label: '🦅 Wind Streaks' },
        'anime-dragonball':  { fx: 'void',         label: '🐉 Ultra Instinct' },
        'anime-bleach':      { fx: 'slash',        label: '🌙 Bankai Slash' },
        'anime-chainsaw':    { fx: 'flame',        label: '🪚 Hazard Sparks' },
        'anime-ghibli':      { fx: 'sakura',       label: '🍃 Floating Leaves' },
        'anime-yourname':    { fx: 'comet',        label: '☄️ Comet Trails' },
        'anime-cyberpunk':   { fx: 'cyber',        label: '🌆 Neon Matrix' },
        'v13-liquid-aura':   { fx: 'bubbles',      label: '🫧 Liquid Metaballs' },
        'v13-amber-flip':    { fx: 'gold-dust',    label: '⏱️ Amber Sparks' },
        'v13-frost-orb':     { fx: 'bubbles',      label: '💠 3D Orb Rings' },
        'v13-holo-prism':    { fx: 'aurora',       label: '🌈 Prism Foil' },
        'v13-forest-brass':  { fx: 'gold-dust',    label: '🌲 Brass Dust' },
        'v13-warm-lamp':     { fx: 'gold-dust',    label: '💡 Warm Glow' },
        'v13-pixel-bat':     { fx: 'embers',       label: '🦇 Pixel Bat' },
        'v13-day-night':     { fx: 'aurora',       label: '☀️ Sky Horizon' }
    },
    toggleThemeFx: function(enabled) {
        ProApp.state.themeFxEnabled = !!enabled;
        ProApp.applyUiConfig();
        ProApp.saveAppearanceToLocal();
        ProApp.showToast(enabled ? '✨ បានបើក Live Effects!' : 'បានបិទ Live Effects (សន្សំថ្ម)', 'info');
    },
    stopThemeFxEngine: function() {
        if (ProApp.themeFxRaf) {
            cancelAnimationFrame(ProApp.themeFxRaf);
            ProApp.themeFxRaf = null;
        }
        ['heroFxCanvas', 'themeAmbientCanvas'].forEach(cid => {
            const cv = document.getElementById(cid);
            if (cv) {
                const ctx = cv.getContext('2d');
                if (ctx) ctx.clearRect(0, 0, cv.width, cv.height);
            }
        });
    },
    isScrollingFast: false,
    scrollPauseTimer: null,
    bindPerfScrollGuard: function() {
        if (ProApp._perfScrollBound) return;
        ProApp._perfScrollBound = true;
        window.addEventListener('scroll', () => {
            ProApp.isScrollingFast = true;
            clearTimeout(ProApp.scrollPauseTimer);
            ProApp.scrollPauseTimer = setTimeout(() => { ProApp.isScrollingFast = false; }, 160);
        }, { passive: true });
    },
    startThemeFxEngine: function(themeMeta) {
        ProApp.stopThemeFxEngine();
        ProApp.bindPerfScrollGuard();
        if (ProApp.state.themeFxEnabled === false) return;
        const heroCv = document.getElementById('heroFxCanvas');
        const ambCv = document.getElementById('themeAmbientCanvas');
        if (!heroCv && !ambCv) return;

        const fxInfo = ProApp.themeFxMap[themeMeta.id] || { fx: 'gold-dust', label: '✨ Shimmer' };
        const fx = fxInfo.fx;
        const c1 = themeMeta.accent || '#fbbf24';
        const c2 = themeMeta.accent2 || '#ffffff';
        const isDark = !!themeMeta.isDark;
        const isMobile = window.innerWidth < 768;

        const resizeCanvases = () => {
            if (heroCv && heroCv.parentElement) {
                const r = heroCv.parentElement.getBoundingClientRect();
                heroCv.width = Math.max(1, Math.floor(r.width));
                heroCv.height = Math.max(1, Math.floor(r.height));
            }
            if (ambCv) {
                ambCv.width = Math.max(1, Math.floor(window.innerWidth));
                ambCv.height = Math.max(1, Math.floor(window.innerHeight));
            }
        };
        resizeCanvases();
        if (!ProApp.themeFxResizeBound) {
            ProApp.themeFxResizeBound = true;
            let rzT = null;
            window.addEventListener('resize', () => {
                clearTimeout(rzT);
                rzT = setTimeout(() => {
                    if (ProApp.state.themeFxEnabled !== false) {
                        ProApp.startThemeFxEngine(ProApp.getThemeMeta(ProApp.state.themeStyle || 'default'));
                    }
                }, 200);
            });
        }

        const makeParticles = (count, w, h, isHero) => {
            const arr = [];
            for (let i = 0; i < count; i++) {
                arr.push({
                    x: Math.random() * w,
                    y: Math.random() * h,
                    r: (isHero ? 1.8 : 2.1) + Math.random() * (fx === 'sakura' || fx === 'peanut' || fx === 'bubbles' ? 3.8 : 2.6),
                    vx: (Math.random() - 0.5) * (fx === 'slash' ? 3.2 : 0.65),
                    vy: (fx === 'flame' || fx === 'embers' || fx === 'bubbles' || fx === 'gold-dust')
                        ? -(0.45 + Math.random() * 1.05)
                        : (fx === 'sakura' || fx === 'snow' || fx === 'peanut' || fx === 'stella' || fx === 'comet')
                            ? (0.45 + Math.random() * 0.9)
                            : ((Math.random() - 0.5) * 0.6),
                    a: 0.28 + Math.random() * 0.58,
                    ph: Math.random() * Math.PI * 2,
                    rot: Math.random() * Math.PI * 2,
                    vrot: (Math.random() - 0.5) * 0.04,
                    color: Math.random() > 0.42 ? c1 : c2,
                    isPeanut: fx === 'peanut' && Math.random() > 0.45,
                    len: 18 + Math.random() * 30
                });
            }
            return arr;
        };

        const hCtx = heroCv ? heroCv.getContext('2d') : null;
        const aCtx = ambCv ? ambCv.getContext('2d') : null;
        const hParts = heroCv ? makeParticles(isMobile ? 16 : 22, heroCv.width, heroCv.height, true) : [];
        const aParts = ambCv ? makeParticles(isMobile ? 12 : 18, ambCv.width, ambCv.height, false) : [];
        const comets = [
            { x: -60, y: 40, vx: 4.8, vy: 2.1 },
            { x: 180, y: -40, vx: 4.1, vy: 1.8 }
        ];

        const drawSet = (ctx, cv, parts, isHero, t) => {
            if (!ctx || !cv || cv.width <= 1 || cv.height <= 1) return;
            const w = cv.width, h = cv.height;
            ctx.clearRect(0, 0, w, h);

            if (fx === 'comet') {
                comets.forEach((cm) => {
                    cm.x += cm.vx; cm.y += cm.vy;
                    if (cm.x > w + 120 || cm.y > h + 120) {
                        cm.x = Math.random() * w * 0.55 - 80;
                        cm.y = Math.random() * h * 0.25 - 40;
                    }
                    ctx.strokeStyle = c1;
                    ctx.globalAlpha = 0.55;
                    ctx.lineWidth = isHero ? 2.4 : 1.8;
                    ctx.beginPath();
                    ctx.moveTo(cm.x, cm.y);
                    ctx.lineTo(cm.x - cm.vx * 13, cm.y - cm.vy * 13);
                    ctx.stroke();
                });
            }

            if (fx === 'void' && isHero) {
                const cx = w * 0.78, cy = h * 0.36;
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(t * 0.014);
                ctx.strokeStyle = c1;
                ctx.globalAlpha = 0.24;
                ctx.lineWidth = 1.6;
                ctx.setLineDash([12, 10]);
                ctx.beginPath(); ctx.arc(0, 0, Math.min(w, h) * 0.26, 0, Math.PI * 2); ctx.stroke();
                ctx.rotate(-t * 0.028);
                ctx.strokeStyle = c2;
                ctx.beginPath(); ctx.arc(0, 0, Math.min(w, h) * 0.17, 0, Math.PI * 2); ctx.stroke();
                ctx.restore();
            }

            for (let i = 0; i < parts.length; i++) {
                const p = parts[i];
                p.ph += 0.05;
                p.rot += p.vrot;
                p.x += p.vx + Math.sin(p.ph) * (fx === 'sakura' || fx === 'peanut' || fx === 'flame' ? 0.55 : 0.22);
                p.y += p.vy;

                if (p.y < -18) { p.y = h + 14; p.x = Math.random() * w; }
                if (p.y > h + 18) { p.y = -14; p.x = Math.random() * w; }
                if (p.x < -18) p.x = w + 14;
                if (p.x > w + 18) p.x = -14;

                const alpha = Math.max(0.12, (p.a * (0.68 + 0.32 * Math.sin(p.ph))) * (isHero ? 1 : (isDark ? 0.62 : 0.50)));
                ctx.globalAlpha = alpha;
                ctx.fillStyle = p.color;
                ctx.strokeStyle = p.color;

                if (p.isPeanut) {
                    ctx.save();
                    ctx.translate(p.x, p.y);
                    ctx.rotate(p.rot);
                    ctx.fillStyle = '#eab308';
                    ctx.beginPath();
                    ctx.arc(-p.r * 0.55, 0, p.r * 0.85, 0, Math.PI * 2);
                    ctx.arc(p.r * 0.65, 0, p.r * 0.72, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();
                } else if (fx === 'sakura' || fx === 'peanut') {
                    ctx.save();
                    ctx.translate(p.x, p.y);
                    ctx.rotate(p.rot);
                    ctx.beginPath();
                    ctx.ellipse(0, 0, p.r * 1.4, p.r * 0.7, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();
                } else if (fx === 'flame' || fx === 'embers') {
                    ctx.globalAlpha = alpha * 0.28;
                    ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 2.2, 0, Math.PI * 2); ctx.fill();
                    ctx.globalAlpha = alpha;
                    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
                } else if (fx === 'slash') {
                    ctx.lineWidth = 1.8;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p.x + p.len, p.y - p.len * 0.45);
                    ctx.stroke();
                } else if (fx === 'cyber') {
                    ctx.fillRect(p.x, p.y, p.r * 2.6, 2.2);
                } else if (fx === 'bubbles') {
                    ctx.lineWidth = 1.3;
                    ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 1.15, 0, Math.PI * 2); ctx.stroke();
                } else {
                    ctx.globalAlpha = alpha * 0.25;
                    ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 2.1, 0, Math.PI * 2); ctx.fill();
                    ctx.globalAlpha = alpha;
                    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
                }
            }
            ctx.globalAlpha = 1;
        };

        let tick = 0, lastFrame = 0;
        const loop = (ts) => {
            if (!document.hidden && !ProApp.isScrollingFast && ProApp.state.uiMode !== 'simple' && !ProApp.hasAnyActiveOverlay() && (ts - lastFrame >= 40)) {
                lastFrame = ts;
                tick++;
                drawSet(hCtx, heroCv, hParts, true, tick);
                drawSet(aCtx, ambCv, aParts, false, tick);
            }
            ProApp.themeFxRaf = requestAnimationFrame(loop);
        };
        ProApp.themeFxRaf = requestAnimationFrame(loop);
    },
    // 🔥 V11 THEME MORPHING PROFILES (UI Shape, Emblem Watermark, FAB Icon, Badge, Sound)
    themeSkinMap: {
        'aba-dark':          { skin: 'vip',   badge: 'BLACK CARD VIP',      fab: '👑', sound: 'vip',        emblem: 'crown',    banner: '👑 Obsidian Gold • VIP Black Card' },
        'emerald-wealth':    { skin: 'vip',   badge: 'EMERALD PRIVATE',     fab: '💎', sound: 'vip',        emblem: 'diamond',  banner: '💚 Emerald Wealth • Private Reserve' },
        'slate':             { skin: 'vip',   badge: 'SAPPHIRE EXECUTIVE',  fab: '🌌', sound: 'vip',        emblem: 'compass',  banner: '🌌 Midnight Sapphire • Executive' },
        'royal-amethyst':    { skin: 'vip',   badge: 'ROYAL AMETHYST',      fab: '🔮', sound: 'anime-soft', emblem: 'crown',    banner: '🔮 Royal Amethyst • Crown Edition' },
        'burgundy-velvet':   { skin: 'vip',   badge: 'VELVET PRESTIGE',     fab: '🍷', sound: 'vip',        emblem: 'diamond',  banner: '🍷 Burgundy Velvet • Prestige' },
        'espresso-copper':   { skin: 'vip',   badge: 'ESPRESSO RESERVE',    fab: '☕', sound: 'vip',        emblem: 'crown',    banner: '☕ Espresso Copper • Reserve' },
        'carbon-titanium':   { skin: 'cyber', badge: '[ TITANIUM PRO ]',    fab: '🦾', sound: 'cyber',      emblem: 'circuit',  banner: '🦾 [ TITANIUM PRO ] Activated' },
        'default':           { skin: 'soft',  badge: 'PRO CLOUD ROYAL',     fab: '⚡', sound: 'vip',        emblem: 'diamond',  banner: '💎 Classic Royal Blue' },
        'champagne-ivory':   { skin: 'vip',   badge: 'CHAMPAGNE 5★ VIP',    fab: '🥂', sound: 'vip',        emblem: 'crown',    banner: '🥂 Champagne Ivory • 5-Star' },
        'sage-mint':         { skin: 'soft',  badge: 'SAGE FINTECH',        fab: '🌿', sound: 'anime-soft', emblem: 'leaf',     banner: '🌿 Sage Mint Fintech' },
        'frost-lavender':    { skin: 'soft',  badge: 'FROST LAVENDER',      fab: '🪻', sound: 'anime-soft', emblem: 'sakura',   banner: '🪻 Frost Lavender Glass' },
        'rose-pearl':        { skin: 'soft',  badge: 'ROSE PEARL EDITION',  fab: '🌸', sound: 'anime-soft', emblem: 'sakura',   banner: '🌸 Rose Pearl Edition' },
        'ocean-glacier':     { skin: 'soft',  badge: 'GLACIER MINIMAL',     fab: '❄️', sound: 'anime-soft', emblem: 'compass',  banner: '❄️ Ocean Glacier Minimal' },
        'sunset-amber':      { skin: 'soft',  badge: 'SUNSET CORAL',        fab: '🌅', sound: 'anime-fire', emblem: 'sun',      banner: '🌅 Sunset Amber Energy' },
        'anime-spyxfamily':  { skin: 'anime', badge: 'OPERATION STRIX 🥜',  fab: '🥜', sound: 'peanut',     emblem: 'peanut',   banner: '🥜 WAKU WAKU! Spy x Family Activated!' },
        'anime-btth':        { skin: 'anime', badge: 'ដុតភ្លើងទេវតា • BTTH', fab: '🪷', sound: 'anime-fire', emblem: 'lotus',    banner: '🪷 BTTH • Azure Lotus Flame Awakened!' },
        'anime-demonslayer': { skin: 'anime', badge: 'HINOKAMI KAGURA',     fab: '⚔️', sound: 'anime-fire', emblem: 'katana',   banner: '⚔️ Demon Slayer • Hinokami Kagura!' },
        'anime-jjk':         { skin: 'cyber', badge: '[ INFINITE VOID ♾️ ]', fab: '♾️', sound: 'cyber',      emblem: 'void',     banner: '♾️ Domain Expansion: Infinite Void!' },
        'anime-onepiece':    { skin: 'anime', badge: 'GRAND LINE • STRAWHATS', fab: '👒', sound: 'anime-fire', emblem: 'strawhat', banner: '👒 One Piece • Set Sail to Grand Line!' },
        'anime-naruto':      { skin: 'anime', badge: 'KURAMA SAGE MODE',    fab: '🦊', sound: 'anime-fire', emblem: 'spiral',   banner: '🦊 Naruto • Kurama Sage Mode!' },
        'anime-sololeveling':{ skin: 'cyber', badge: '[ SYSTEM • ARISE ]',  fab: '⚔️', sound: 'cyber',      emblem: 'dagger',   banner: '⚔️ [ SYSTEM ] Shadow Monarch Arise!' },
        'anime-aot':         { skin: 'anime', badge: 'SURVEY CORPS • WINGS',fab: '🦅', sound: 'anime-fire', emblem: 'wings',    banner: '🦅 Attack on Titan • Wings of Freedom!' },
        'anime-dragonball':  { skin: 'cyber', badge: '[ ULTRA INSTINCT ]',  fab: '🐉', sound: 'cyber',      emblem: 'dragon',   banner: '🐉 Dragon Ball • Ultra Instinct!' },
        'anime-bleach':      { skin: 'cyber', badge: '[ BANKAI • TENSA ]',  fab: '🌙', sound: 'cyber',      emblem: 'moon',     banner: '🌙 Bleach • Bankai Released!' },
        'anime-chainsaw':    { skin: 'anime', badge: 'PUBLIC SAFETY • CSM', fab: '🪚', sound: 'anime-fire', emblem: 'gear',     banner: '🪚 Chainsaw Man • Rev It Up!' },
        'anime-ghibli':      { skin: 'soft',  badge: 'STUDIO GHIBLI SKY',   fab: '🍃', sound: 'anime-soft', emblem: 'leaf',     banner: '🍃 Studio Ghibli • Spirited Breeze' },
        'anime-yourname':    { skin: 'anime', badge: 'KATAWARE-DOKI ☄️',     fab: '☄️', sound: 'anime-soft', emblem: 'comet',    banner: '☄️ Your Name • Twilight Comet' },
        'anime-cyberpunk':   { skin: 'cyber', badge: '[ NIGHT CITY 2077 ]', fab: '🌆', sound: 'cyber',      emblem: 'circuit',  banner: '🌆 [ NIGHT CITY ] Edgerunners Online!' },
        'v13-liquid-aura':   { skin: 'soft',  badge: 'LIQUID GLASS 🫧',      fab: '🫧', sound: 'anime-soft', emblem: 'diamond',  banner: '🫧 Liquid Glass Aura • Frosted' },
        'v13-amber-flip':    { skin: 'vip',   badge: 'AMBER FLIP STUDIO',    fab: '⏱️', sound: 'vip',        emblem: 'compass',  banner: '⏱️ Amber Flip Studio • Live Time' },
        'v13-frost-orb':     { skin: 'orb',   badge: '3D FROST ORB 💠',      fab: '💠', sound: 'cyber',      emblem: 'compass',  banner: '💠 3D Frost Orb • Depth Glass' },
        'v13-holo-prism':    { skin: 'anime', badge: 'HOLO PRISM 3D 🌈',     fab: '🌈', sound: 'cyber',      emblem: 'diamond',  banner: '🌈 Holographic Prism • 3D Foil' },
        'v13-forest-brass':  { skin: 'vip',   badge: 'FOREST BRASS VIP',     fab: '🌲', sound: 'vip',        emblem: 'crown',    banner: '🌲 Executive Forest Brass' },
        'v13-warm-lamp':     { skin: 'vip',   badge: 'WARM LAMP LOUNGE',     fab: '💡', sound: 'vip',        emblem: 'sun',      banner: '💡 Warm Lamp Lounge • Cozy Gold' },
        'v13-pixel-bat':     { skin: 'bat',   badge: 'MIDNIGHT PIXEL BAT',   fab: '🦇', sound: 'anime-fire', emblem: 'void',     banner: '🦇 Midnight Pixel Bat • Gothic' },
        'v13-day-night':     { skin: 'soft',  badge: 'DAY-NIGHT HORIZON',    fab: '☀️', sound: 'anime-soft', emblem: 'sun',      banner: '☀️ Day-Night Horizon • Scenic' }
    },
    getHeroEmblemSvg: function(name) {
        const svgs = {
            crown:   `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="3"><path d="M18 86L10 38l28 20L60 22l22 36 28-20-8 48H18z"/><circle cx="60" cy="18" r="4" fill="currentColor"/><circle cx="10" cy="34" r="3.5" fill="currentColor"/><circle cx="110" cy="34" r="3.5" fill="currentColor"/><line x1="20" y1="98" x2="100" y2="98" stroke-width="4"/></svg>`,
            diamond: `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2.6"><polygon points="60,12 104,46 60,108 16,46"/><polyline points="16,46 104,46"/><polyline points="60,12 42,46 60,108 78,46 60,12"/></svg>`,
            lotus:   `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M60 14C46 38 46 64 60 88C74 64 74 38 60 14Z"/><path d="M60 88C34 78 20 56 22 34C40 42 52 60 60 88Z"/><path d="M60 88C86 78 100 56 98 34C80 42 68 60 60 88Z"/><path d="M60 92C26 92 10 76 10 62C28 66 44 76 60 92Z"/><path d="M60 92C94 92 110 76 110 62C92 66 76 76 60 92Z"/></svg>`,
            peanut:  `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="3"><path d="M46 22C30 22 22 36 28 50c4 8 6 12 2 20-8 14 2 30 20 30 10 0 18-4 24-10 14-14 22-26 20-42-2-14-12-26-26-26-8 0-14 4-22 0z"/><path d="M38 42c6 4 14 2 20-4M40 60c8 4 18 2 26-4M44 78c8 4 18 2 26-4" stroke-width="1.8" opacity="0.7"/><path d="M54 30c-4 14-4 38 4 54M70 36c-4 14-4 34 2 46" stroke-width="1.5" opacity="0.55"/></svg>`,
            strawhat:`<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="3"><path d="M12 72c18 14 78 14 96 0" stroke-width="3.5"/><path d="M28 70C30 38 44 26 60 26s30 12 32 44"/><path d="M29 58c16 8 46 8 62 0" stroke-width="6" opacity="0.55"/></svg>`,
            stella:  `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2.8"><polygon points="60,10 72,44 108,44 79,65 90,100 60,79 30,100 41,65 12,44 48,44"/><circle cx="60" cy="58" r="14"/></svg>`,
            void:    `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="60" cy="60" r="46" stroke-dasharray="10 6"/><circle cx="60" cy="60" r="32"/><circle cx="60" cy="60" r="16" stroke-dasharray="4 4"/><circle cx="60" cy="60" r="5" fill="currentColor"/></svg>`,
            dagger:  `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2.8"><path d="M96 16L48 64L38 54L86 6Z"/><path d="M36 52L68 84"/><path d="M44 72L20 96L24 100L48 76"/><circle cx="60" cy="60" r="46" stroke-dasharray="6 8" stroke-width="1.8"/></svg>`,
            helm:    `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2.8"><circle cx="60" cy="60" r="34"/><circle cx="60" cy="60" r="12"/><line x1="60" y1="8" x2="60" y2="112"/><line x1="8" y1="60" x2="112" y2="60"/><line x1="23" y1="23" x2="97" y2="97"/><line x1="97" y1="23" x2="23" y2="97"/></svg>`,
            spiral:  `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="3"><path d="M60 60 m-4 0 a4 4 0 1 1 8 0 a10 10 0 1 1 -20 0 a18 18 0 1 1 36 0 a26 26 0 1 1 -52 0 a34 34 0 1 1 68 0 a42 42 0 1 1 -84 0"/></svg>`,
            katana:  `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2.8"><circle cx="60" cy="60" r="40"/><path d="M24 96L96 24" stroke-width="4"/><path d="M32 76L44 88"/><path d="M60 16v88M16 60h88" stroke-width="1.5" opacity="0.5"/></svg>`,
            wings:   `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M60 95C34 86 16 64 14 26c18 12 34 22 46 38C72 48 88 38 106 26c-2 38-20 60-46 69Z"/><path d="M26 44c14 8 24 18 34 30M94 44c-14 8-24 18-34 30"/></svg>`,
            dragon:  `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2.8"><circle cx="60" cy="60" r="44"/><polygon points="60,26 65,40 80,40 68,49 72,63 60,54 48,63 52,49 40,40 55,40" fill="currentColor" opacity="0.55"/><circle cx="38" cy="76" r="5" fill="currentColor"/><circle cx="60" cy="84" r="5" fill="currentColor"/><circle cx="82" cy="76" r="5" fill="currentColor"/></svg>`,
            moon:    `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="3"><path d="M84 22A44 44 0 1 0 98 86A34 34 0 1 1 84 22Z"/></svg>`,
            gear:    `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2.8"><circle cx="60" cy="60" r="22"/><circle cx="60" cy="60" r="38" stroke-dasharray="10 8" stroke-width="8"/></svg>`,
            leaf:    `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2.8"><path d="M24 96C24 44 58 20 98 22C96 62 72 96 24 96Z"/><path d="M24 96L82 38"/></svg>`,
            sakura:  `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="60" cy="60" r="9" fill="currentColor"/><path d="M60 18C72 32 72 48 60 52C48 48 48 32 60 18Z"/><path d="M98 46C92 62 78 68 68 60C70 46 84 40 98 46Z"/><path d="M84 96C68 94 58 82 62 70C74 70 86 80 84 96Z"/><path d="M36 96C34 80 46 70 58 70C62 82 52 94 36 96Z"/><path d="M22 46C36 40 50 46 52 60C42 68 28 62 22 46Z"/></svg>`,
            comet:   `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2.6"><polygon points="88,32 93,44 106,44 96,52 100,64 88,57 76,64 80,52 70,44 83,44" fill="currentColor"/><path d="M74 58L16 102M64 46L26 74M82 70L44 98" stroke-linecap="round"/></svg>`,
            circuit: `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2.6"><rect x="34" y="34" width="52" height="52" rx="6"/><path d="M48 34V14M72 34V14M48 86v20M72 86v20M34 48H14M34 72H14M86 48h20M86 72h20"/><circle cx="60" cy="60" r="10"/></svg>`,
            compass: `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="60" cy="60" r="44"/><polygon points="60,20 70,60 60,100 50,60"/></svg>`,
            sun:     `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2.8"><circle cx="60" cy="60" r="24"/><path d="M60 12v14M60 94v14M12 60h14M94 60h14M26 26l10 10M84 84l10 10M94 26L84 36M36 84L26 94"/></svg>`
        };
        return svgs[name] || svgs.diamond;
    },
    getThemeSkinMeta: function(id) {
        return ProApp.themeSkinMap[id] || ProApp.themeSkinMap['default'];
    },
    sharedAudioCtx: null,
    masterGainNode: null,
    audioUnlocked: false,
    getAudioCtx: function() {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        if (!ProApp.sharedAudioCtx || ProApp.sharedAudioCtx.state === 'closed') {
            ProApp.sharedAudioCtx = new AudioCtx();
            // Master Compressor + Gain for rich, loud, zero-clipping mobile speaker playback!
            const comp = ProApp.sharedAudioCtx.createDynamicsCompressor();
            comp.threshold.setValueAtTime(-16, ProApp.sharedAudioCtx.currentTime);
            comp.knee.setValueAtTime(18, ProApp.sharedAudioCtx.currentTime);
            comp.ratio.setValueAtTime(6, ProApp.sharedAudioCtx.currentTime);
            const master = ProApp.sharedAudioCtx.createGain();
            master.gain.setValueAtTime(1.0, ProApp.sharedAudioCtx.currentTime);
            master.connect(comp);
            comp.connect(ProApp.sharedAudioCtx.destination);
            ProApp.masterGainNode = master;
        }
        return ProApp.sharedAudioCtx;
    },
    unlockAudioEngine: function() {
        try {
            const ctx = ProApp.getAudioCtx();
            if (!ctx) return;
            if (ctx.state === 'suspended') {
                ctx.resume().catch(() => {});
            }
            if (!ProApp.audioUnlocked) {
                const buf = ctx.createBuffer(1, 1, 22050);
                const src = ctx.createBufferSource();
                src.buffer = buf;
                src.connect(ctx.destination);
                src.start(0);
                ProApp.audioUnlocked = true;
            }
        } catch (e) {}
    },
    withAudioReady: function(fn) {
        const ctx = ProApp.getAudioCtx();
        if (!ctx) return;
        const dest = ProApp.masterGainNode || ctx.destination;
        if (ctx.state === 'running') {
            fn(ctx, dest);
        } else {
            ctx.resume().then(() => {
                if (ctx.state === 'running') fn(ctx, dest);
            }).catch(() => {});
        }
    },
    testSoundNow: function() {
        ProApp.state.themeSoundEnabled = true;
        ProApp.updateHeaderSoundUI();
        ProApp.unlockAudioEngine();
        ProApp.playThemeSound('welcome');
        ProApp.showToast(ProApp.state.language === 'en' ? '🔊 Sound Active! Make sure phone Media Volume is up.' : '🔊 សំឡេងដំណើរការហើយ! (សូមពិនិត្យកម្រិតសំឡេង Media ទូរស័ព្ទផង)', 'success');
    },
    updateHeaderSoundUI: function() {
        const on = ProApp.state.themeSoundEnabled !== false;
        const ic = document.getElementById('headerSoundIcon');
        const btn = document.getElementById('headerSoundBtn');
        const chk = document.getElementById('chkThemeSoundEnabled');
        if (ic) ic.className = on ? 'fa-solid fa-volume-high text-xs sm:text-sm' : 'fa-solid fa-volume-xmark text-xs sm:text-sm text-rose-300';
        if (btn) btn.classList.toggle('opacity-70', !on);
        if (chk) chk.checked = on;
    },
    quickToggleGlobalSound: function() {
        const next = ProApp.state.themeSoundEnabled === false;
        ProApp.state.themeSoundEnabled = next;
        if (!next && ProApp.musicState && ProApp.musicState.playing) {
            ProApp.stopAllMusic();
        }
        ProApp.updateHeaderSoundUI();
        ProApp.saveAppearanceToLocal();
        if (next) {
            ProApp.unlockAudioEngine();
            ProApp.playThemeSound('switch');
        }
        ProApp.showToast(next ? '🔊 បានបើកសំឡេង & Effect!' : '🔇 បានបិទសំឡេងទាំងអស់', 'info');
    },
    toggleThemeSound: function(enabled) {
        ProApp.state.themeSoundEnabled = !!enabled;
        if (!enabled && ProApp.musicState && ProApp.musicState.playing) ProApp.stopAllMusic();
        ProApp.updateHeaderSoundUI();
        ProApp.saveAppearanceToLocal();
        if (enabled) {
            ProApp.unlockAudioEngine();
            ProApp.playThemeSound('switch');
        }
        ProApp.showToast(enabled ? '🔊 បានបើកសំឡេង Effect តាម Theme!' : '🔇 បានបិទសំឡេង Effect', 'info');
    },
    playThemeSound: function(kind = 'tap') {
        if (ProApp.state.themeSoundEnabled === false) return;
        try {
            ProApp.withAudioReady((ctx, dest) => {
                const skinMeta = ProApp.getThemeSkinMeta(ProApp.state.themeStyle || 'default');
                const prof = skinMeta.sound || 'vip';
                const now = ctx.currentTime + 0.005;
                const playNote = (freq, start, dur, wave = 'triangle', vol = 0.28, slideTo = null) => {
                    const osc = ctx.createOscillator();
                    const g = ctx.createGain();
                    osc.type = wave;
                    osc.frequency.setValueAtTime(freq, now + start);
                    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + start + dur);
                    g.gain.setValueAtTime(0.001, now + start);
                    g.gain.linearRampToValueAtTime(vol, now + start + 0.012);
                    g.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
                    osc.connect(g); g.connect(dest);
                    osc.start(now + start); osc.stop(now + start + dur + 0.03);
                };
                if (kind === 'welcome' || kind === 'switch') {
                    if (prof === 'peanut') {
                        playNote(523.25, 0, 0.13, 'triangle', 0.34, 659.25);
                        playNote(659.25, 0.10, 0.14, 'triangle', 0.34, 783.99);
                        playNote(1046.5, 0.20, 0.32, 'sine', 0.36);
                    } else if (prof === 'cyber') {
                        playNote(440, 0, 0.10, 'triangle', 0.32);
                        playNote(660, 0.07, 0.12, 'sawtooth', 0.18);
                        playNote(1100, 0.14, 0.28, 'triangle', 0.32);
                    } else if (prof === 'anime-fire') {
                        playNote(392, 0, 0.14, 'triangle', 0.34);
                        playNote(587.33, 0.08, 0.18, 'triangle', 0.34);
                        playNote(880, 0.16, 0.30, 'triangle', 0.34);
                    } else if (prof === 'anime-soft') {
                        playNote(523.25, 0, 0.20, 'triangle', 0.30);
                        playNote(659.25, 0.09, 0.24, 'triangle', 0.30);
                        playNote(1046.5, 0.18, 0.34, 'sine', 0.32);
                    } else {
                        playNote(587.33, 0, 0.22, 'triangle', 0.32);
                        playNote(880, 0.09, 0.28, 'triangle', 0.32);
                        playNote(1174.66, 0.18, 0.36, 'sine', 0.28);
                    }
                } else if (kind === 'quest') {
                    playNote(587.33, 0, 0.12, 'triangle', 0.34);
                    playNote(880, 0.09, 0.15, 'triangle', 0.34);
                    playNote(1174.66, 0.18, 0.32, 'triangle', 0.36);
                } else {
                    // Audible, crisp tap click/pop for mobile speakers!
                    if (prof === 'peanut') playNote(560, 0, 0.09, 'triangle', 0.26, 920);
                    else if (prof === 'cyber') playNote(880, 0, 0.075, 'triangle', 0.24, 1240);
                    else if (prof === 'anime-fire') playNote(640, 0, 0.095, 'triangle', 0.24, 460);
                    else playNote(720, 0, 0.085, 'triangle', 0.24, 960);
                }
            });
        } catch (e) {}
    },
    triggerThemeActivationEffect: function(themeId, isQuietModal = false) {
        const t = ProApp.getThemeMeta(themeId);
        const s = ProApp.getThemeSkinMeta(themeId);
        ProApp.unlockAudioEngine();
        ProApp.playThemeSound('switch');
        if (!isQuietModal && ProApp.state.themeFxEnabled !== false) {
            const fl = document.getElementById('themeFlashOverlay');
            if (fl) {
                fl.classList.remove('flashing');
                requestAnimationFrame(() => fl.classList.add('flashing'));
            }
            ProApp.spawnTouchBurst(window.innerWidth / 2, window.innerHeight * 0.32, 12);
        }
        const banner = document.getElementById('themeActivationBanner');
        const bIcon = document.getElementById('themeBannerIcon');
        const bText = document.getElementById('themeBannerText');
        if (banner && bIcon && bText) {
            bIcon.textContent = t.icon;
            bText.textContent = s.banner || `${t.icon} ${t.name}`;
            banner.classList.remove('show-banner');
            requestAnimationFrame(() => banner.classList.add('show-banner'));
        }
        if (ProApp.musicState && ProApp.musicState.playing && ProApp.musicState.mode === 'synth' && ProApp.state.autoMatchMusic !== false) {
            const trackIdx = ProApp.getThemeMusicTrackIndex(themeId);
            if (trackIdx !== ProApp.musicState.synthIdx) {
                ProApp.playSynthTrack(trackIdx);
            }
        }
    },
    burstParticles: [],
    burstRaf: null,
    burstInitialized: false,
    lastTapSoundTs: 0,
    initTouchBurstEngine: function() {
        if (ProApp.burstInitialized) return;
        ProApp.burstInitialized = true;
        // Unlock AudioContext on guaranteed Android/iOS user gestures (click, touchend, keydown)
        const unlockOnce = () => ProApp.unlockAudioEngine();
        document.addEventListener('touchend', unlockOnce, { capture: true, passive: true });
        document.addEventListener('click', unlockOnce, { capture: true, passive: true });
        document.addEventListener('keydown', unlockOnce, { capture: true, passive: true });

        // Play crisp tap SFX on click (100% guaranteed valid audio gesture on Android Chrome!)
        document.addEventListener('click', (e) => {
            const btn = e.target && e.target.closest('button, .service-item-btn, .tab-btn, .theme-swatch-card, .tx-tag-pill, .cal-day-cell, .ios-switch');
            if (!btn) return;
            const nowTs = Date.now();
            if (ProApp.state.themeSoundEnabled !== false && nowTs - ProApp.lastTapSoundTs > 85) {
                ProApp.lastTapSoundTs = nowTs;
                ProApp.playThemeSound('tap');
            }
        }, { capture: true, passive: true });

        // Visual touch burst immediately on pointerdown
        document.addEventListener('pointerdown', (e) => {
            const btn = e.target && e.target.closest('button, .service-item-btn, .tab-btn, .theme-swatch-card, .tx-tag-pill, .cal-day-cell');
            if (!btn) return;
            if (ProApp.state.themeFxEnabled !== false) {
                ProApp.spawnTouchBurst(e.clientX, e.clientY, 8);
            }
        }, { passive: true });
    },
    spawnTouchBurst: function(cx, cy, count = 8) {
        const cv = document.getElementById('touchBurstCanvas');
        if (!cv) return;
        const w = window.innerWidth, h = window.innerHeight;
        if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
        const t = ProApp.getThemeMeta(ProApp.state.themeStyle || 'default');
        const fxInfo = ProApp.themeFxMap[t.id] || { fx: 'gold-dust' };
        for (let i = 0; i < count; i++) {
            const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
            const spd = 2.0 + Math.random() * 3.8;
            ProApp.burstParticles.push({
                x: cx, y: cy,
                vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
                r: 2.2 + Math.random() * 2.5,
                life: 1, decay: 0.042 + Math.random() * 0.02,
                rot: Math.random() * Math.PI * 2,
                color: fxInfo.fx === 'peanut' && i % 2 === 0 ? '#eab308' : (Math.random() > 0.35 ? t.accent : (t.accent2 || '#ffffff')),
                fx: fxInfo.fx
            });
        }
        if (!ProApp.burstRaf) {
            const ctx = cv.getContext('2d');
            const step = () => {
                ctx.clearRect(0, 0, cv.width, cv.height);
                for (let i = ProApp.burstParticles.length - 1; i >= 0; i--) {
                    const p = ProApp.burstParticles[i];
                    p.x += p.vx; p.y += p.vy;
                    p.vx *= 0.93; p.vy = p.vy * 0.93 + 0.09;
                    p.life -= p.decay;
                    if (p.life <= 0) { ProApp.burstParticles.splice(i, 1); continue; }
                    ctx.globalAlpha = p.life;
                    ctx.fillStyle = p.color;
                    ctx.strokeStyle = p.color;
                    if (p.fx === 'cyber' || p.fx === 'void') {
                        ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
                    } else if (p.fx === 'slash') {
                        ctx.lineWidth = 1.8;
                        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 3, p.y - p.vy * 3); ctx.stroke();
                    } else if (p.fx === 'peanut') {
                        ctx.beginPath(); ctx.arc(p.x - 1.5, p.y, p.r * p.life, 0, Math.PI * 2); ctx.arc(p.x + 1.5, p.y, p.r * 0.85 * p.life, 0, Math.PI * 2); ctx.fill();
                    } else {
                        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2); ctx.fill();
                    }
                }
                ctx.globalAlpha = 1;
                if (ProApp.burstParticles.length > 0) {
                    ProApp.burstRaf = requestAnimationFrame(step);
                } else {
                    ProApp.burstRaf = null;
                    ctx.clearRect(0, 0, cv.width, cv.height);
                }
            };
            ProApp.burstRaf = requestAnimationFrame(step);
        }
    },
    // 🖼️ INTERACTIVE 1:1 SQUARE AVATAR CROPPER ENGINE (ULTRA-LIGHT WEBP ~5–10 KB)
    cropState: { img: null, zoom: 1, offsetX: 0, offsetY: 0, dragging: false, startX: 0, startY: 0, shape: 'rounded', bound: false },
    openAvatarCropperModal: function() {
        ProApp.cropState.shape = ProApp.state.appAvatarShape || 'rounded';
        ProApp.updateAvatarShapeUI();
        const emptyOv = document.getElementById('cropEmptyOverlay');
        const zoomInp = document.getElementById('cropZoomRange');
        const zoomLbl = document.getElementById('cropZoomLabel');
        if (ProApp.state.appAvatar && ProApp.state.appAvatar.startsWith('data:image/')) {
            const img = new Image();
            img.onload = () => {
                ProApp.cropState.img = img;
                ProApp.cropState.zoom = 1;
                ProApp.cropState.offsetX = 0;
                ProApp.cropState.offsetY = 0;
                if (zoomInp) zoomInp.value = 1;
                if (zoomLbl) zoomLbl.textContent = '1.0x';
                if (emptyOv) emptyOv.classList.add('hidden');
                ProApp.drawCropCanvas();
                ProApp.updateCropSizeEstimate();
            };
            img.src = ProApp.state.appAvatar;
        } else {
            ProApp.cropState.img = null;
            if (emptyOv) emptyOv.classList.remove('hidden');
            const cv = document.getElementById('cropCanvas');
            if (cv) cv.getContext('2d').clearRect(0, 0, cv.width, cv.height);
            const badge = document.getElementById('cropSizeBadge');
            if (badge) badge.textContent = '160×160px • WebP (~6 KB)';
        }
        ProApp.bindCropViewportEvents();
        document.getElementById('avatarCropperModal')?.classList.remove('hidden');
    },
    closeAvatarCropperModal: function() {
        document.getElementById('avatarCropperModal')?.classList.add('hidden');
    },
    bindCropViewportEvents: function() {
        if (ProApp.cropState.bound) return;
        const vp = document.getElementById('cropViewport');
        if (!vp) return;
        ProApp.cropState.bound = true;
        const startDrag = (clientX, clientY) => {
            if (!ProApp.cropState.img) return;
            ProApp.cropState.dragging = true;
            ProApp.cropState.startX = clientX - ProApp.cropState.offsetX;
            ProApp.cropState.startY = clientY - ProApp.cropState.offsetY;
        };
        const moveDrag = (clientX, clientY) => {
            if (!ProApp.cropState.dragging || !ProApp.cropState.img) return;
            ProApp.cropState.offsetX = clientX - ProApp.cropState.startX;
            ProApp.cropState.offsetY = clientY - ProApp.cropState.startY;
            ProApp.clampCropOffsets();
            ProApp.drawCropCanvas();
        };
        const endDrag = () => { ProApp.cropState.dragging = false; };

        vp.addEventListener('pointerdown', (e) => {
            if (!ProApp.cropState.img) return;
            vp.setPointerCapture?.(e.pointerId);
            startDrag(e.clientX, e.clientY);
        });
        vp.addEventListener('pointermove', (e) => moveDrag(e.clientX, e.clientY));
        vp.addEventListener('pointerup', endDrag);
        vp.addEventListener('pointercancel', endDrag);
    },
    loadAvatarFileForCrop: function(event) {
        const file = event.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                ProApp.cropState.img = img;
                ProApp.cropState.zoom = 1;
                ProApp.cropState.offsetX = 0;
                ProApp.cropState.offsetY = 0;
                const zEl = document.getElementById('cropZoomRange');
                const zLbl = document.getElementById('cropZoomLabel');
                if (zEl) zEl.value = 1;
                if (zLbl) zLbl.textContent = '1.0x';
                document.getElementById('cropEmptyOverlay')?.classList.add('hidden');
                ProApp.drawCropCanvas();
                ProApp.updateCropSizeEstimate();
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
        event.target.value = '';
    },
    clampCropOffsets: function() {
        const st = ProApp.cropState;
        if (!st.img) return;
        const vpSize = 236;
        const baseScale = Math.max(vpSize / st.img.width, vpSize / st.img.height);
        const drawW = st.img.width * baseScale * st.zoom;
        const drawH = st.img.height * baseScale * st.zoom;
        const maxX = Math.max(0, (drawW - vpSize) / 2);
        const maxY = Math.max(0, (drawH - vpSize) / 2);
        st.offsetX = Math.max(-maxX, Math.min(maxX, st.offsetX));
        st.offsetY = Math.max(-maxY, Math.min(maxY, st.offsetY));
    },
    onCropZoomChange: function(val) {
        ProApp.cropState.zoom = Math.max(1, Math.min(3.2, parseFloat(val) || 1));
        const zLbl = document.getElementById('cropZoomLabel');
        if (zLbl) zLbl.textContent = ProApp.cropState.zoom.toFixed(1) + 'x';
        ProApp.clampCropOffsets();
        ProApp.drawCropCanvas();
    },
    drawCropCanvas: function() {
        const cv = document.getElementById('cropCanvas');
        const st = ProApp.cropState;
        if (!cv || !st.img) return;
        const ctx = cv.getContext('2d');
        const s = cv.width;
        ctx.clearRect(0, 0, s, s);
        const baseScale = Math.max(s / st.img.width, s / st.img.height);
        const drawW = st.img.width * baseScale * st.zoom;
        const drawH = st.img.height * baseScale * st.zoom;
        const dx = (s - drawW) / 2 + st.offsetX;
        const dy = (s - drawH) / 2 + st.offsetY;
        ctx.drawImage(st.img, dx, dy, drawW, drawH);
    },
    exportCroppedDataUrl: function() {
        const st = ProApp.cropState;
        if (!st.img) return '';
        const outSize = 160;
        const off = document.createElement('canvas');
        off.width = outSize; off.height = outSize;
        const ctx = off.getContext('2d');
        const vpSize = 236;
        const ratio = outSize / vpSize;
        const baseScale = Math.max(vpSize / st.img.width, vpSize / st.img.height);
        const drawW = st.img.width * baseScale * st.zoom * ratio;
        const drawH = st.img.height * baseScale * st.zoom * ratio;
        const dx = (outSize - drawW) / 2 + st.offsetX * ratio;
        const dy = (outSize - drawH) / 2 + st.offsetY * ratio;
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(st.img, dx, dy, drawW, drawH);
        let dataUrl = off.toDataURL('image/webp', 0.76);
        if (!dataUrl.startsWith('data:image/webp')) {
            dataUrl = off.toDataURL('image/jpeg', 0.72);
        }
        return dataUrl;
    },
    updateCropSizeEstimate: function() {
        const badge = document.getElementById('cropSizeBadge');
        if (!badge || !ProApp.cropState.img) return;
        const dataUrl = ProApp.exportCroppedDataUrl();
        const kb = ((dataUrl.length * 0.75) / 1024).toFixed(1);
        const fmt = dataUrl.startsWith('data:image/webp') ? 'WebP' : 'JPEG';
        badge.textContent = `160×160px • ~${kb} KB (${fmt})`;
    },
    validAvatarShapes: ['rounded', 'squircle', 'circle', 'leaf', 'blob'],
    getAvatarShapeClass: function(sh) {
        return 'av-shape-' + (ProApp.validAvatarShapes.includes(sh) ? sh : 'rounded');
    },
    setAvatarShape: function(shape) {
        ProApp.cropState.shape = ProApp.validAvatarShapes.includes(shape) ? shape : 'rounded';
        ProApp.updateAvatarShapeUI();
    },
    updateAvatarShapeUI: function() {
        const cur = ProApp.validAvatarShapes.includes(ProApp.cropState.shape) ? ProApp.cropState.shape : 'rounded';
        const vp = document.getElementById('cropViewport');
        if (vp) {
            vp.classList.remove('shape-circle', 'shape-rounded', 'av-shape-rounded', 'av-shape-squircle', 'av-shape-circle', 'av-shape-leaf', 'av-shape-blob');
            vp.classList.add('av-shape-' + cur);
        }
        const map = { rounded: 'btnShapeRounded', squircle: 'btnShapeSquircle', circle: 'btnShapeCircle', leaf: 'btnShapeLeaf', blob: 'btnShapeBlob' };
        const activeCls = 'py-1.5 rounded-lg text-[9.5px] font-extrabold bg-white dark:bg-zinc-700 text-blue-600 dark:text-amber-400 shadow-sm cursor-pointer';
        const inactCls = 'py-1.5 rounded-lg text-[9.5px] font-bold text-slate-500 cursor-pointer';
        Object.keys(map).forEach(k => {
            const b = document.getElementById(map[k]);
            if (b) b.className = (k === cur) ? activeCls : inactCls;
        });
    },
    selectPresetAvatar: function(val) {
        ProApp.vibrate();
        ProApp.state.appAvatar = val;
        ProApp.state.appAvatarShape = ProApp.cropState.shape || 'rounded';
        ProApp.applyAvatarUI();
        ProApp.saveAppearanceToLocal();
        ProApp.closeAvatarCropperModal();
        ProApp.playThemeSound('tap');
        ProApp.showToast(val ? '✅ បានដូររូប Icon កាបូបជោគជ័យ!' : '↩️ បានប្តូរមករូបកាបូបដើមវិញ', 'success');
    },
    saveCroppedAvatar: function() {
        if (!ProApp.cropState.img) {
            ProApp.state.appAvatarShape = ProApp.cropState.shape || 'rounded';
            ProApp.applyAvatarUI();
            ProApp.saveAppearanceToLocal();
            ProApp.closeAvatarCropperModal();
            ProApp.showToast('✅ បានរក្សាទុករូបរាងស៊ុម!', 'success');
            return;
        }
        const cropped = ProApp.exportCroppedDataUrl();
        const kb = ((cropped.length * 0.75) / 1024).toFixed(1);
        ProApp.state.appAvatar = cropped;
        ProApp.state.appAvatarShape = ProApp.cropState.shape || 'rounded';
        ProApp.applyAvatarUI();
        ProApp.saveAppearanceToLocal();
        ProApp.closeAvatarCropperModal();
        ProApp.playThemeSound('switch');
        ProApp.showToast(`🖼️ បានកាត់ & រក្សាទុករូបកាបូប (${kb} KB)!`, 'success');
    },
    applyAvatarUI: function() {
        const av = ProApp.state.appAvatar || '';
        const shCls = ProApp.getAvatarShapeClass(ProApp.state.appAvatarShape || 'rounded');
        const allSh = ['rounded-full', 'rounded-2xl', 'rounded-[14px]', 'av-shape-rounded', 'av-shape-squircle', 'av-shape-circle', 'av-shape-leaf', 'av-shape-blob'];
        const headerBtn = document.getElementById('headerAvatarBtn');
        const headerContent = document.getElementById('headerAvatarContent');
        const settingsPrev = document.getElementById('settingsAvatarPreview');
        const sidebarAv = document.getElementById('sidebarAvatarBox');
        const rcLogo = document.getElementById('rcLogoBox');

        [headerBtn, settingsPrev, sidebarAv, rcLogo].forEach(el => {
            if (!el) return;
            el.classList.remove(...allSh);
            el.classList.add(shCls);
        });
        if (sidebarAv) {
            if (av.startsWith('data:image/')) sidebarAv.innerHTML = `<img src="${av}" alt="Avatar" class="w-full h-full object-cover">`;
            else if (av.startsWith('emoji:')) sidebarAv.innerHTML = `<span class="text-lg leading-none">${ProApp.escapeHtml(av.slice(6))}</span>`;
            else sidebarAv.innerHTML = '<i class="fa-solid fa-wallet text-white text-sm"></i>';
        }
        if (headerContent) {
            headerContent.className = `w-full h-full ${shCls} overflow-hidden flex items-center justify-center`;
            if (av.startsWith('data:image/')) {
                headerContent.innerHTML = `<img src="${av}" alt="Avatar" class="w-full h-full object-cover">`;
            } else if (av.startsWith('emoji:')) {
                headerContent.innerHTML = `<span class="text-2xl leading-none">${ProApp.escapeHtml(av.slice(6))}</span>`;
            } else {
                headerContent.innerHTML = `<i class="fa-solid fa-wallet text-amber-300 text-xl"></i>`;
            }
        }
        if (settingsPrev) {
            if (av.startsWith('data:image/')) {
                settingsPrev.innerHTML = `<img src="${av}" alt="Avatar" class="w-full h-full object-cover">`;
            } else if (av.startsWith('emoji:')) {
                settingsPrev.innerHTML = `<span class="text-2xl leading-none">${ProApp.escapeHtml(av.slice(6))}</span>`;
            } else {
                settingsPrev.innerHTML = `<i class="fa-solid fa-wallet"></i>`;
            }
        }
        if (rcLogo) {
            if (av.startsWith('data:image/')) {
                rcLogo.innerHTML = `<img src="${av}" alt="Logo" class="w-full h-full object-cover">`;
            } else if (av.startsWith('emoji:')) {
                rcLogo.innerHTML = `<span class="text-2xl leading-none">${ProApp.escapeHtml(av.slice(6))}</span>`;
            } else {
                rcLogo.innerHTML = `<i class="fa-solid fa-wallet"></i>`;
            }
        }
    },

    // 🚀 V12 ULTIMATE ENGINES
    activeTxTag: '',
    calYear: new Date().getFullYear(),
    calMonth: new Date().getMonth(),
    calSelectedDate: '',
    welcomeAutoTimer: null,
    musicState: { playing: false, mode: 'synth', synthIdx: 0, songIdx: -1, volume: 0.70, stepTimer: null, stepNum: 0, localUrls: [] },

    // 🧸 V14.1 BUILT-IN FLATICON-STYLE CARTOON SVG PACK + CUSTOM UPLOAD/URL STUDIO (100% LOCAL PHONE STORAGE)
    menuIconUploadSlot: null,
    menuIconSlotsMeta: [
        { key: 'srv-0', elId: 'srvIcon-0', group: 'srv', label: 'បញ្ជី (Ledger)' },
        { key: 'srv-1', elId: 'srvIcon-1', group: 'srv', label: 'ផ្ទេរប្រាក់ (Transfer)' },
        { key: 'srv-2', elId: 'srvIcon-2', group: 'srv', label: 'ប្តូរប្រាក់ (Exchange)' },
        { key: 'srv-3', elId: 'srvIcon-3', group: 'srv', label: 'បំណុល (Debts)' },
        { key: 'srv-4', elId: 'srvIcon-4', group: 'srv', label: 'ស្វ័យប្រវត្តិ (Auto)' },
        { key: 'srv-5', elId: 'srvIcon-5', group: 'srv', label: 'គណនី (Accounts)' },
        { key: 'srv-6', elId: 'srvIcon-6', group: 'srv', label: 'ប្រភេទ (Categories)' },
        { key: 'srv-7', elId: 'srvIcon-7', group: 'srv', label: 'ខ្នាត (Currencies)' },
        { key: 'srv-8', elId: 'srvIcon-8', group: 'srv', label: 'ការកំណត់ Menu' },
        { key: 'nav-0', elId: 'navIcon-0', group: 'nav', label: 'របារក្រោម៖ ទំព័រដើម' },
        { key: 'nav-1', elId: 'navIcon-1', group: 'nav', label: 'របារក្រោម៖ ប្រតិបត្តិការ' },
        { key: 'nav-fab', elId: 'fabDockIcon', group: 'fab', label: 'ប៊ូតុងកណ្តាល៖ កត់ត្រា' },
        { key: 'nav-2', elId: 'navIcon-2', group: 'nav', label: 'របារក្រោម៖ របាយការណ៍' },
        { key: 'nav-3', elId: 'navIcon-3', group: 'nav', label: 'របារក្រោម៖ ការកំណត់' }
    ],
    cartoonSvgPack: {
        'srv-0': '<svg viewBox="0 0 48 48" class="w-8 h-8" fill="none"><rect x="9" y="6" width="24" height="34" rx="5" fill="#60a5fa" stroke="#1e293b" stroke-width="2.4"/><rect x="13" y="10" width="16" height="26" rx="2.5" fill="#ffffff" stroke="#1e293b" stroke-width="2"/><path d="M16 17h10M16 22h10M16 27h6" stroke="#3b82f6" stroke-width="2.4" stroke-linecap="round"/><path d="M31 24l8-8a2.5 2.5 0 0 1 3.5 3.5l-8 8-5 1.5 1.5-5z" fill="#fbbf24" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/><circle cx="19" cy="31" r="1.4" fill="#1e293b"/><circle cx="25" cy="31" r="1.4" fill="#1e293b"/></svg>',
        'srv-1': '<svg viewBox="0 0 48 48" class="w-8 h-8" fill="none"><rect x="6" y="12" width="32" height="20" rx="5" fill="#34d399" stroke="#1e293b" stroke-width="2.4"/><rect x="10" y="16" width="24" height="12" rx="2.5" fill="#a7f3d0"/><circle cx="22" cy="22" r="4.5" fill="#fbbf24" stroke="#1e293b" stroke-width="2"/><path d="M29 36h11m0 0-4-4m4 4-4 4" stroke="#10b981" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 8H8m0 0 4-4M8 8l4 4" stroke="#3b82f6" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        'srv-2': '<svg viewBox="0 0 48 48" class="w-8 h-8" fill="none"><circle cx="17" cy="18" r="10" fill="#fbbf24" stroke="#1e293b" stroke-width="2.4"/><text x="17" y="22.5" text-anchor="middle" font-size="12" font-weight="900" fill="#1e293b">$</text><circle cx="31" cy="30" r="10" fill="#c084fc" stroke="#1e293b" stroke-width="2.4"/><text x="31" y="34.5" text-anchor="middle" font-size="12" font-weight="900" fill="#ffffff">៛</text><path d="M30 10a10 10 0 0 1 8 8" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/><path d="M18 38a10 10 0 0 1-8-8" stroke="#f472b6" stroke-width="2.6" stroke-linecap="round"/></svg>',
        'srv-3': '<svg viewBox="0 0 48 48" class="w-8 h-8" fill="none"><path d="M15 16c0-4 4-7 9-7s9 3 9 7l4 15c1.5 5-2 10-8 10H19c-6 0-9.5-5-8-10l4-15z" fill="#fb7185" stroke="#1e293b" stroke-width="2.4"/><path d="M18 15h12" stroke="#fde047" stroke-width="3" stroke-linecap="round"/><circle cx="20" cy="27" r="1.8" fill="#1e293b"/><circle cx="28" cy="27" r="1.8" fill="#1e293b"/><path d="M21.5 31.5c1.5 1.5 3.5 1.5 5 0" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round"/><circle cx="35" cy="11" r="4" fill="#fde047" stroke="#1e293b" stroke-width="2"/></svg>',
        'srv-4': '<svg viewBox="0 0 48 48" class="w-8 h-8" fill="none"><circle cx="24" cy="26" r="14" fill="#fde047" stroke="#1e293b" stroke-width="2.4"/><circle cx="24" cy="26" r="10" fill="#ffffff" stroke="#1e293b" stroke-width="1.8"/><path d="M10 13l5-5M38 13l-5-5" stroke="#f97316" stroke-width="3.5" stroke-linecap="round"/><path d="M24 20v6l4 3" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="26" r="2" fill="#1e293b"/><path d="M16 39l-3 4M32 39l3 4" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round"/></svg>',
        'srv-5': '<svg viewBox="0 0 48 48" class="w-8 h-8" fill="none"><path d="M6 19L24 7l18 12H6z" fill="#38bdf8" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round"/><rect x="9" y="19" width="30" height="19" fill="#e0f2fe" stroke="#1e293b" stroke-width="2.4"/><path d="M16 23v11M24 23v11M32 23v11" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/><rect x="6" y="37" width="36" height="5" rx="2" fill="#fbbf24" stroke="#1e293b" stroke-width="2.2"/><circle cx="24" cy="14" r="2.2" fill="#fde047" stroke="#1e293b" stroke-width="1.6"/></svg>',
        'srv-6': '<svg viewBox="0 0 48 48" class="w-8 h-8" fill="none"><rect x="7" y="7" width="15" height="15" rx="4.5" fill="#f472b6" stroke="#1e293b" stroke-width="2.4"/><rect x="26" y="7" width="15" height="15" rx="4.5" fill="#fbbf24" stroke="#1e293b" stroke-width="2.4"/><rect x="7" y="26" width="15" height="15" rx="4.5" fill="#34d399" stroke="#1e293b" stroke-width="2.4"/><circle cx="33.5" cy="33.5" r="7.5" fill="#60a5fa" stroke="#1e293b" stroke-width="2.4"/><circle cx="14.5" cy="14.5" r="2" fill="#ffffff"/><circle cx="33.5" cy="14.5" r="2" fill="#ffffff"/></svg>',
        'srv-7': '<svg viewBox="0 0 48 48" class="w-8 h-8" fill="none"><ellipse cx="22" cy="34" rx="13" ry="6" fill="#f59e0b" stroke="#1e293b" stroke-width="2.4"/><ellipse cx="22" cy="27" rx="13" ry="6" fill="#fbbf24" stroke="#1e293b" stroke-width="2.4"/><ellipse cx="22" cy="20" rx="13" ry="6" fill="#fde047" stroke="#1e293b" stroke-width="2.4"/><path d="M37 8l1.6 3.8L42.5 13l-3.9 1.2L37 18l-1.6-3.8L31.5 13l3.9-1.2L37 8z" fill="#38bdf8" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round"/></svg>',
        'srv-8': '<svg viewBox="0 0 48 48" class="w-8 h-8" fill="none"><circle cx="24" cy="24" r="14" fill="#a78bfa" stroke="#1e293b" stroke-width="2.4" stroke-dasharray="6 3"/><circle cx="24" cy="24" r="10.5" fill="#c4b5fd" stroke="#1e293b" stroke-width="2.2"/><circle cx="24" cy="24" r="5" fill="#fde047" stroke="#1e293b" stroke-width="2.2"/></svg>',
        'nav-0': '<svg viewBox="0 0 48 48" class="w-6 h-6" fill="none"><path d="M7 22L24 8l17 14v18a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3V22z" fill="#fef3c7" stroke="#1e293b" stroke-width="2.8" stroke-linejoin="round"/><path d="M5 23L24 7l19 16" stroke="#f97316" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/><rect x="19" y="28" width="10" height="15" rx="3" fill="#38bdf8" stroke="#1e293b" stroke-width="2.4"/></svg>',
        'nav-1': '<svg viewBox="0 0 48 48" class="w-6 h-6" fill="none"><rect x="8" y="6" width="32" height="36" rx="6" fill="#bae6fd" stroke="#1e293b" stroke-width="2.8"/><path d="M15 17h18M15 25h18M15 33h11" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/><circle cx="34" cy="34" r="6" fill="#34d399" stroke="#1e293b" stroke-width="2.4"/></svg>',
        'nav-fab': '<svg viewBox="0 0 48 48" class="w-7 h-7" fill="none"><path d="M27 5L11 27h12l-3 16 17-22H25l2-16z" fill="#fde047" stroke="#1e293b" stroke-width="2.6" stroke-linejoin="round"/></svg>',
        'nav-2': '<svg viewBox="0 0 48 48" class="w-6 h-6" fill="none"><circle cx="24" cy="24" r="16" fill="#34d399" stroke="#1e293b" stroke-width="2.8"/><path d="M24 24V8a16 16 0 0 1 16 16H24z" fill="#fbbf24" stroke="#1e293b" stroke-width="2.6" stroke-linejoin="round"/><path d="M24 24h16a16 16 0 0 1-11 15L24 24z" fill="#f472b6" stroke="#1e293b" stroke-width="2.6" stroke-linejoin="round"/></svg>',
        'nav-3': '<svg viewBox="0 0 48 48" class="w-6 h-6" fill="none"><circle cx="24" cy="24" r="15" fill="#c084fc" stroke="#1e293b" stroke-width="2.8" stroke-dasharray="7 3"/><circle cx="24" cy="24" r="10" fill="#e9d5ff" stroke="#1e293b" stroke-width="2.4"/><circle cx="24" cy="24" r="4.5" fill="#fde047" stroke="#1e293b" stroke-width="2.2"/></svg>'
    },
    getCustomMenuIconsMap: function() {
        try {
            const raw = localStorage.getItem('finance_custom_menu_icons');
            const parsed = raw ? JSON.parse(raw) : {};
            return (parsed && typeof parsed === 'object') ? parsed : {};
        } catch (e) { return {}; }
    },
    saveCustomMenuIconsMap: function(map) {
        try {
            localStorage.setItem('finance_custom_menu_icons', JSON.stringify(map || {}));
            return true;
        } catch (e) {
            ProApp.showToast('⚠️ ម៉ាស៊ីនពេញ Cache រូបភាព — សូមលុបរូបចាស់ខ្លះសិន!', 'error');
            return false;
        }
    },
    setMenuIconPack: function(pack) {
        ProApp.state.menuIconPack = ['cartoon', 'auto', 'classic'].includes(pack) ? pack : 'auto';
        ProApp.saveAppearanceToLocal();
        ProApp.applyThemeMenuIcons(ProApp.state.themeStyle || 'default');
        ProApp.renderMenuIconStudioList();
        ProApp.playThemeSound('tap');
    },
    openMenuIconStudioModal: function() {
        ProApp.renderMenuIconStudioList();
        document.getElementById('menuIconStudioModal')?.classList.remove('hidden');
    },
    closeMenuIconStudioModal: function() {
        document.getElementById('menuIconStudioModal')?.classList.add('hidden');
    },
    triggerMenuIconUpload: function(slotKey) {
        ProApp.menuIconUploadSlot = slotKey;
        const inp = document.getElementById('menuIconFileInput');
        if (inp) { inp.value = ''; inp.click(); }
    },
    handleMenuIconFilePick: function(event) {
        const file = event.target.files?.[0];
        const slotKey = ProApp.menuIconUploadSlot;
        if (!file || !slotKey) return;

        const saveIconData = (dataUrl) => {
            const map = ProApp.getCustomMenuIconsMap();
            map[slotKey] = dataUrl;
            if (ProApp.saveCustomMenuIconsMap(map)) {
                ProApp.applyThemeMenuIcons(ProApp.state.themeStyle || 'default');
                ProApp.renderMenuIconStudioList();
                ProApp.playThemeSound('tap');
                ProApp.showToast('✅ បានប្តូររូប Menu រក្សាទុកក្នុងទូរស័ព្ទរួចរាល់!', 'success');
            }
        };

        // Direct crisp SVG storage if small vector file
        if (file.type === 'image/svg+xml' && file.size <= 28000) {
            const r = new FileReader();
            r.onload = (e) => saveIconData(e.target.result);
            r.readAsDataURL(file);
            return;
        }

        // Resize PNG/JPG/WebP to crisp 96x96px transparent WebP/PNG (preserves Flaticon transparency!)
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                const dim = 96;
                const cv = document.createElement('canvas');
                cv.width = dim; cv.height = dim;
                const ctx = cv.getContext('2d');
                ctx.clearRect(0, 0, dim, dim);
                const ratio = Math.min(dim / img.width, dim / img.height);
                const nw = Math.round(img.width * ratio);
                const nh = Math.round(img.height * ratio);
                const ox = Math.round((dim - nw) / 2);
                const oy = Math.round((dim - nh) / 2);
                ctx.drawImage(img, ox, oy, nw, nh);
                let dataUrl = cv.toDataURL('image/webp', 0.86);
                if (!dataUrl.startsWith('data:image/webp')) dataUrl = cv.toDataURL('image/png');
                saveIconData(dataUrl);
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    },
    promptMenuIconUrl: function(slotKey) {
        const map = ProApp.getCustomMenuIconsMap();
        const current = (map[slotKey] && !String(map[slotKey]).startsWith('data:')) ? map[slotKey] : '';
        const url = prompt('បិទភ្ជាប់ Link រូបភាពពី Flaticon (ឧ. https://cdn-icons-png.flaticon.com/... ឬ ./icons/ledger.png)៖', current);
        if (url === null) return;
        const clean = url.trim();
        if (!clean) {
            ProApp.resetSingleMenuIcon(slotKey);
            return;
        }
        if (!/^(https?:\/\/|\.?\/|data:image\/)/i.test(clean)) {
            ProApp.showToast('⚠️ សូមបញ្ចូល Link រូបភាពត្រឹមត្រូវ (https://... ឬ ./icons/...)', 'error');
            return;
        }
        map[slotKey] = clean;
        if (ProApp.saveCustomMenuIconsMap(map)) {
            ProApp.applyThemeMenuIcons(ProApp.state.themeStyle || 'default');
            ProApp.renderMenuIconStudioList();
            ProApp.playThemeSound('tap');
            ProApp.showToast('✅ បានដាក់ Link រូប Menu រួចរាល់!', 'success');
        }
    },
    resetSingleMenuIcon: function(slotKey) {
        const map = ProApp.getCustomMenuIconsMap();
        delete map[slotKey];
        ProApp.saveCustomMenuIconsMap(map);
        ProApp.applyThemeMenuIcons(ProApp.state.themeStyle || 'default');
        ProApp.renderMenuIconStudioList();
        ProApp.showToast('↩️ បានស្តាររូបដើមសម្រាប់ Menu នេះ', 'info');
    },
    resetAllCustomMenuIcons: function() {
        localStorage.removeItem('finance_custom_menu_icons');
        ProApp.applyThemeMenuIcons(ProApp.state.themeStyle || 'default');
        ProApp.renderMenuIconStudioList();
        ProApp.showToast('↩️ បានស្តាររូប Menu ដើមទាំងអស់វិញ!', 'success');
    },
    getMenuSlotPreviewHtml: function(slotKey, sizeCls = 'w-8 h-8') {
        const customMap = ProApp.getCustomMenuIconsMap();
        const customSrc = customMap[slotKey];
        if (customSrc) {
            return `<img src="${ProApp.escapeHtml(customSrc)}" alt="icon" class="${sizeCls} object-contain rounded-lg" onerror="this.style.opacity='0.35'">`;
        }
        const pack = ProApp.state.menuIconPack || 'auto';
        if (pack === 'cartoon' && ProApp.cartoonSvgPack[slotKey]) {
            return ProApp.cartoonSvgPack[slotKey];
        }
        const el = document.getElementById((ProApp.menuIconSlotsMeta.find(s => s.key === slotKey) || {}).elId || '');
        return el ? el.innerHTML : '✨';
    },
    renderMenuIconStudioList: function() {
        const pack = ProApp.state.menuIconPack || 'auto';
        ['cartoon', 'auto', 'classic'].forEach(k => {
            document.getElementById('cfgIconPack-' + k)?.classList.toggle('is-selected', k === pack);
            document.getElementById('misPack-' + k)?.classList.toggle('is-selected', k === pack);
        });
        const customMap = ProApp.getCustomMenuIconsMap();
        const customCount = Object.keys(customMap).length;
        const badge = document.getElementById('customIconsCountBadge');
        if (badge) badge.textContent = customCount > 0 ? `${customCount} ផ្ទាល់ខ្លួន` : '14 Menu';

        const listEl = document.getElementById('menuIconStudioList');
        if (!listEl) return;
        listEl.innerHTML = ProApp.menuIconSlotsMeta.map(slot => {
            const hasCustom = !!customMap[slot.key];
            const preview = ProApp.getMenuSlotPreviewHtml(slot.key, 'w-8 h-8');
            return `
                <div class="settings-card !p-2.5 flex items-center justify-between gap-2.5">
                    <div class="flex items-center gap-2.5 min-w-0">
                        <div class="w-11 h-11 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-white/15 flex items-center justify-center shrink-0 overflow-hidden shadow-sm">${preview}</div>
                        <div class="min-w-0">
                            <div class="text-xs font-black truncate">${ProApp.escapeHtml(slot.label)}</div>
                            <div class="text-[9.5px] font-bold ${hasCustom ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}">${hasCustom ? '✅ រូបផ្ទាល់ខ្លួន (Local)' : (pack === 'cartoon' ? '🧸 Cartoon SVG' : (pack === 'auto' ? '✨ តាម Theme' : '🔷 Classic'))}</div>
                        </div>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                        <button type="button" onclick="ProApp.vibrate(); ProApp.triggerMenuIconUpload('${slot.key}')" class="px-2.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-[10.5px] font-extrabold cursor-pointer active:scale-95 transition flex items-center gap-1" title="Upload PNG / SVG ពីម៉ាស៊ីន">
                            <i class="fa-solid fa-upload text-[9px]"></i> <span>Upload</span>
                        </button>
                        <button type="button" onclick="ProApp.vibrate(); ProApp.promptMenuIconUrl('${slot.key}')" class="px-2 py-1.5 rounded-xl glass-input text-[10.5px] font-bold cursor-pointer active:scale-95 transition" title="ដាក់ Link រូបភាពពី Flaticon ឬ GitHub"><i class="fa-solid fa-link text-sky-500"></i></button>
                        ${hasCustom ? `<button type="button" onclick="ProApp.vibrate(); ProApp.resetSingleMenuIcon('${slot.key}')" class="px-2 py-1.5 rounded-xl bg-rose-500/15 text-rose-500 text-[10.5px] font-bold cursor-pointer active:scale-95 transition" title="ស្តាររូបដើម"><i class="fa-solid fa-rotate-left"></i></button>` : ''}
                    </div>
                </div>`;
        }).join('');
    },
    // 🎨 ALL 36 THEMES — UNIQUE SIGNATURE MENU & BOTTOM-NAV EMOJI SETS
    themeSignatureIcons: {
        // Dark Luxury VIP (7)
        'aba-dark':          { srv: ['👑','💸','⚖️','🤝','⏳','🏛️','🏷️','🪙','⚙️'], nav: ['🏛️','📜','📊','⚙️'], fab: '👑' },
        'emerald-wealth':    { srv: ['📗','💵','♻️','💼','⏱️','🏦','🌿','💎','⚙️'], nav: ['🏦','📋','📈','⚙️'], fab: '💚' },
        'slate':             { srv: ['🌌','🚀','🪐','☄️','🕰️','🛸','✨','💠','⚙️'], nav: ['🌠','📓','📡','⚙️'], fab: '🌌' },
        'royal-amethyst':    { srv: ['🔮','✨','🌀','👑','⏳','🏰','💜','💎','⚙️'], nav: ['🏰','📖','📊','⚙️'], fab: '🔮' },
        'burgundy-velvet':   { srv: ['🍷','🥂','♦️','🎭','🕰️','🏛️','🌹','🪙','⚙️'], nav: ['🏛️','📜','📈','⚙️'], fab: '🍷' },
        'espresso-copper':   { srv: ['☕','🥐','🔄','🧾','⏰','🏪','🫘','🪙','⚙️'], nav: ['☕','📒','📊','⚙️'], fab: '☕' },
        'carbon-titanium':   { srv: ['🦾','⚡','🔩','🛡️','⏱️','🏢','⚙️','💎','🔧'], nav: ['🏢','📑','📈','⚙️'], fab: '🦾' },
        // Light Luxury (7)
        'default':           { srv: 'CLASSIC', nav: 'CLASSIC', fab: '⚡' },
        'champagne-ivory':   { srv: ['🥂','✨','🔄','💌','🕰️','🏛️','🎀','🪙','⚙️'], nav: ['🏡','📖','📊','⚙️'], fab: '🥂' },
        'sage-mint':         { srv: ['🌿','🍃','♻️','🌱','⏱️','🏡','🪴','🪙','⚙️'], nav: ['🌿','📒','📈','⚙️'], fab: '🌿' },
        'frost-lavender':    { srv: ['🪻','🦋','✨','🎀','🕰️','🏰','💜','💎','⚙️'], nav: ['🏡','📖','📊','⚙️'], fab: '🪻' },
        'rose-pearl':        { srv: ['🌸','🎀','✨','💝','🕰️','🏩','🌷','💎','⚙️'], nav: ['🌸','📖','📊','⚙️'], fab: '🌸' },
        'ocean-glacier':     { srv: ['❄️','🌊','🔄','🧊','⏱️','🏝️','🐚','💎','⚙️'], nav: ['🏝️','📘','📊','⚙️'], fab: '❄️' },
        'sunset-amber':      { srv: ['🌅','🔥','🔄','🧡','⏳','🏜️','☀️','🪙','⚙️'], nav: ['🌅','📙','📈','⚙️'], fab: '🌅' },
        // Famous Anime (14)
        'anime-spyxfamily':  { srv: ['📋','🥜','⭐','🕵️','⏱️','🏰','🎀','🪙','🔧'], nav: ['🏰','🕵️','⭐','🔧'], fab: '🥜' },
        'anime-btth':        { srv: ['📜','🔥','🪷','⚔️','⏳','🏯','☯️','💎','⚙️'], nav: ['🏯','📜','🔥','☯️'], fab: '🪷' },
        'anime-demonslayer': { srv: ['📜','🌊','🔥','⚔️','⏳','⛩️','👹','🪙','⚙️'], nav: ['⛩️','📜','🔥','⚙️'], fab: '⚔️' },
        'anime-jjk':         { srv: ['📜','♾️','🌀','🤞','⏳','⛩️','👁️','💎','⚙️'], nav: ['⛩️','📜','🌀','⚙️'], fab: '♾️' },
        'anime-onepiece':    { srv: ['🗺️','⛵','🧭','🏴‍☠️','⏳','🏝️','👒','🪙','⚙️'], nav: ['⛵','🗺️','🧭','⚙️'], fab: '👒' },
        'anime-naruto':      { srv: ['📜','🦊','🌀','🍥','⏳','⛩️','🍃','💰','⚙️'], nav: ['⛩️','📜','🌀','⚙️'], fab: '🦊' },
        'anime-sololeveling':{ srv: ['📜','⚡','🌀','💀','⏳','🛡️','⚔️','💎','⚙️'], nav: ['🛡️','📜','⚡','⚙️'], fab: '⚔️' },
        'anime-aot':         { srv: ['📜','🦅','⚔️','🛡️','⏳','🏰','🧣','🪙','⚙️'], nav: ['🏰','📜','⚔️','⚙️'], fab: '🦅' },
        'anime-dragonball':  { srv: ['📜','⚡','🔥','🥋','⏳','☁️','🟠','💎','⚙️'], nav: ['☁️','📜','🔥','⚙️'], fab: '🐉' },
        'anime-bleach':      { srv: ['📜','🌙','⚔️','💀','⏳','⛩️','🦋','🪙','⚙️'], nav: ['⛩️','📜','🌙','⚙️'], fab: '🌙' },
        'anime-chainsaw':    { srv: ['📋','🪚','🔥','😈','⏱️','🏙️','🩸','🪙','⚙️'], nav: ['🏙️','📋','🔥','⚙️'], fab: '🪚' },
        'anime-ghibli':      { srv: ['📖','🍃','✨','🐾','🕰️','🏡','🌻','🪙','⚙️'], nav: ['🏡','📖','🌿','⚙️'], fab: '🍃' },
        'anime-yourname':    { srv: ['📓','☄️','🌌','🎀','⏳','⛩️','✨','💎','⚙️'], nav: ['⛩️','📓','☄️','⚙️'], fab: '☄️' },
        'anime-cyberpunk':   { srv: ['💾','⚡','🧬','🤖','⏱️','🌆','🕶️','💎','🔧'], nav: ['🌆','💾','📡','🔧'], fab: '⚡' },
        // Studio 3D (8)
        'v13-liquid-aura':   { srv: ['🫧','💧','🔄','💎','⏱️','🪩','✨','🪙','⚙️'], nav: ['🫧','📋','📊','⚙️'], fab: '🫧' },
        'v13-amber-flip':    { srv: ['⏱️','⚡','🔄','🔶','🕰️','🏛️','✨','🪙','⚙️'], nav: ['⏱️','📋','📈','⚙️'], fab: '⏱️' },
        'v13-frost-orb':     { srv: ['💠','🧊','🌀','❄️','⏱️','🏛️','💎','🪙','⚙️'], nav: ['💠','📋','📊','⚙️'], fab: '💠' },
        'v13-holo-prism':    { srv: ['🌈','🦄','✨','💎','⏱️','🪩','🎨','🪙','⚙️'], nav: ['🌈','📋','📊','⚙️'], fab: '🌈' },
        'v13-forest-brass':  { srv: ['🌲','🪙','🔄','🦌','🕰️','🏛️','🍃','💎','⚙️'], nav: ['🌲','📜','📈','⚙️'], fab: '🌲' },
        'v13-warm-lamp':     { srv: ['💡','🕯️','🔄','☕','🕰️','🏠','✨','🪙','⚙️'], nav: ['🏠','📒','📊','⚙️'], fab: '💡' },
        'v13-pixel-bat':     { srv: ['🦇','🌙','🌀','🕯️','⏳','🏰','👾','💎','⚙️'], nav: ['🏰','📜','🌙','⚙️'], fab: '🦇' },
        'v13-day-night':     { srv: ['☀️','🌤️','🔄','🌈','⏱️','🏡','☁️','🪙','⚙️'], nav: ['🏡','📋','📊','⚙️'], fab: '☀️' }
    },
    applyThemeMenuIcons: function(themeId) {
        const pack = ProApp.state.menuIconPack || 'auto';
        const customMap = ProApp.getCustomMenuIconsMap();
        const sig = ProApp.themeSignatureIcons[themeId] || ProApp.themeSignatureIcons['default'];
        const defaultFA = [
            '<i class="fa-solid fa-pen-to-square"></i>',
            '<i class="fa-solid fa-money-bill-transfer"></i>',
            '<i class="fa-solid fa-right-left"></i>',
            '<i class="fa-solid fa-hand-holding-dollar"></i>',
            '<i class="fa-solid fa-clock-rotate-left"></i>',
            '<i class="fa-solid fa-building-columns"></i>',
            '<i class="fa-solid fa-icons"></i>',
            '<i class="fa-solid fa-coins"></i>',
            '<i class="fa-solid fa-gear"></i>'
        ];
        for (let i = 0; i < 9; i++) {
            const el = document.getElementById('srvIcon-' + i);
            if (!el) continue;
            const key = 'srv-' + i;
            if (customMap[key]) {
                el.innerHTML = `<img src="${ProApp.escapeHtml(customMap[key])}" alt="" class="w-8 h-8 object-contain rounded-lg" onerror="this.outerHTML='✨'">`;
            } else if (pack === 'cartoon' || (pack === 'auto' && sig.srv === 'CARTOON')) {
                el.innerHTML = ProApp.cartoonSvgPack[key] || defaultFA[i];
            } else if (pack === 'auto' && Array.isArray(sig.srv)) {
                el.innerHTML = `<span class="text-[22px] leading-none drop-shadow-sm">${sig.srv[i]}</span>`;
            } else {
                el.innerHTML = defaultFA[i];
            }
        }

        // Bottom Navigation Icons (4 Tabs + Center FAB)
        const navDefaultFA = [
            '<i class="fa-solid fa-house text-[19px]"></i>',
            '<i class="fa-solid fa-list-check text-[19px]"></i>',
            '<i class="fa-solid fa-chart-pie text-[19px]"></i>',
            '<i class="fa-solid fa-gear text-[19px]"></i>'
        ];
        for (let j = 0; j < 4; j++) {
            const navEl = document.getElementById('navIcon-' + j);
            if (!navEl) continue;
            const nKey = 'nav-' + j;
            if (customMap[nKey]) {
                navEl.innerHTML = `<img src="${ProApp.escapeHtml(customMap[nKey])}" alt="" class="w-6 h-6 object-contain rounded-md" onerror="this.outerHTML='✨'">`;
            } else if (pack === 'cartoon' || (pack === 'auto' && sig.nav === 'CARTOON')) {
                navEl.innerHTML = ProApp.cartoonSvgPack[nKey] || navDefaultFA[j];
            } else if (pack === 'auto' && Array.isArray(sig.nav)) {
                navEl.innerHTML = `<span class="text-[19px] leading-none">${sig.nav[j]}</span>`;
            } else {
                navEl.innerHTML = navDefaultFA[j];
            }
        }
        const fabEl = document.getElementById('fabDockIcon');
        if (fabEl) {
            if (customMap['nav-fab']) {
                fabEl.innerHTML = `<img src="${ProApp.escapeHtml(customMap['nav-fab'])}" alt="" class="w-7 h-7 object-contain rounded-lg" onerror="this.outerHTML='<i class=\\'fa-solid fa-bolt\\'></i>'">`;
            } else if (pack === 'cartoon') {
                fabEl.innerHTML = ProApp.cartoonSvgPack['nav-fab'];
            } else if (pack === 'auto') {
                fabEl.innerHTML = (themeId === 'default')
                    ? '<i class="fa-solid fa-bolt"></i>'
                    : `<span class="text-[21px] leading-none drop-shadow">${sig.fab || '⚡'}</span>`;
            } else {
                fabEl.innerHTML = '<i class="fa-solid fa-bolt"></i>';
            }
        }

        // Sync radio buttons in Settings -> Studio, Menu Icon Studio, AND Theme Studio!
        ['cartoon', 'auto', 'classic'].forEach(k => {
            document.getElementById('cfgIconPack-' + k)?.classList.toggle('is-selected', k === pack);
            document.getElementById('misPack-' + k)?.classList.toggle('is-selected', k === pack);
            const tsBtn = document.getElementById('tsIconMode-' + k);
            if (tsBtn) {
                tsBtn.className = (k === pack)
                    ? 'py-1 rounded-lg text-[10px] font-extrabold cursor-pointer transition text-center theme-btn-primary shadow-sm'
                    : 'py-1 rounded-lg text-[10px] font-bold text-slate-500 dark:text-slate-300 cursor-pointer transition text-center';
            }
        });
        const badge = document.getElementById('customIconsCountBadge');
        if (badge) {
            const cnt = Object.keys(customMap).length;
            badge.textContent = cnt > 0 ? `${cnt} ផ្ទាល់ខ្លួន` : '14 Menu';
        }
    },

    applyThemedPinLock: function() {
        const t = ProApp.getThemeMeta(ProApp.state.themeStyle || 'default');
        const s = ProApp.getThemeSkinMeta(t.id);
        const bg = document.getElementById('pinLockEmblemBg');
        const avBox = document.getElementById('pinLockAvatarBox');
        const badge = document.getElementById('pinLockBadge');
        const title = document.getElementById('pinLockTitle');
        if (bg) bg.innerHTML = ProApp.getHeroEmblemSvg(s.emblem);
        if (avBox) {
            const av = ProApp.state.appAvatar || '';
            if (av.startsWith('data:image/')) avBox.innerHTML = `<img src="${av}" alt="Avatar" class="w-full h-full object-cover">`;
            else if (av.startsWith('emoji:')) avBox.innerHTML = `<span class="text-4xl">${ProApp.escapeHtml(av.slice(6))}</span>`;
            else avBox.innerHTML = `<span class="text-4xl">${t.icon}</span>`;
        }
        if (badge) {
            if (t.id === 'anime-spyxfamily') badge.textContent = '🥜 SECRET PEANUT CODE';
            else if (s.skin === 'cyber') badge.textContent = `⚔️ ${s.badge} LOCK`;
            else if (s.skin === 'vip') badge.textContent = `👑 ${s.badge} VAULT`;
            else badge.textContent = `${t.icon} ${s.badge}`;
        }
        if (title) {
            title.textContent = ProApp.state.language === 'en' ? 'Enter 4-Digit PIN' : 'បញ្ចូលលេខកូដ PIN ៤ ខ្ទង់';
        }
    },

    getThemeWelcomeCopy: function(themeId) {
        const t = ProApp.getThemeMeta(themeId);
        const s = ProApp.getThemeSkinMeta(themeId);
        const owner = (ProApp.state.welcomeName || '').trim();
        const greetName = owner ? ` ${owner}` : '';
        const customMap = {
            'anime-spyxfamily':  { title: `WAKU WAKU!${greetName} 🥜`, sub: 'Operation Strix រួចរាល់ — គ្រប់គ្រងលុយឱ្យបានល្អ ទិញភីណាតឱ្យច្រើន!' },
            'anime-btth':        { title: `ភ្លើងទេវតាភ្ញាក់ឡើង${greetName} 🪷`, sub: 'ថាមពលទ្រព្យសម្បត្តិកំពុងកើនឡើង — សូមស្វាគមន៍ការត្រឡប់មកវិញ!' },
            'anime-sololeveling':{ title: `[ SYSTEM ] ARISE${greetName}`, sub: 'Shadow Monarch Dashboard Online — គ្រប់ប្រតិបត្តិការស្ថិតក្រោមការគ្រប់គ្រង!' },
            'anime-jjk':         { title: `Infinite Void ♾️${greetName}`, sub: 'Domain Expansion Opened — វិភាគហិរញ្ញវត្ថុច្បាស់គ្រប់ចំណុច!' },
            'anime-onepiece':    { title: `Set Sail!${greetName} 👒`, sub: 'ដំណើរស្វែងរកកំណប់ Grand Line — សូមស្វាគមន៍កាពីទែន!' },
            'anime-naruto':      { title: `Believe It!${greetName} 🦊`, sub: 'Kurama Sage Mode — សន្សំកម្លាំង និងទ្រព្យសម្បត្តិជារៀងរាល់ថ្ងៃ!' },
            'anime-demonslayer': { title: `Hinokami Kagura${greetName} ⚔️`, sub: 'កាត់បន្ថយចំណាយមិនចាំបាច់ រក្សាទ្រព្យឱ្យរឹងមាំ!' },
            'anime-cyberpunk':   { title: `Night City Online${greetName} 🌆`, sub: 'Neural Finance Synced — ទិន្នន័យរួចរាល់ ១០០%!' },
            'anime-dragonball':  { title: `Ultra Instinct${greetName} 🐉`, sub: 'កម្រិតថាមពលហិរញ្ញវត្ថុលើស 9000!' },
            'anime-bleach':      { title: `BANKAI!${greetName} 🌙`, sub: 'Soul Finance Awakened — ស្វាគមន៍ការត្រឡប់មកវិញ!' },
            'anime-ghibli':      { title: `សូមស្វាគមន៍${greetName} 🍃`, sub: 'ថ្ងៃថ្មីដ៏ស្រស់ស្រាយ — កត់ត្រាហិរញ្ញវត្ថុដោយភាពស្ងប់ចិត្ត' },
            'anime-yourname':    { title: `Twilight Sky${greetName} ☄️`, sub: 'គ្រប់ពេលវេលា និងគ្រប់កាក់សុទ្ធតែមានតម្លៃ!' },
            'aba-dark':          { title: `Welcome Back${greetName} 👑`, sub: 'Obsidian Gold Private Vault — សុវត្ថិភាព និងប្រណីតភាព' },
            'emerald-wealth':    { title: `Emerald Private${greetName} 💚`, sub: 'ទ្រព្យសម្បត្តិរីកចម្រើនប្រកបដោយស្ថិរភាព' },
            'v13-liquid-aura':   { title: `Liquid Aura${greetName} 🫧`, sub: 'កញ្ចក់រាវភ្លឺថ្លា — គ្រប់គ្រងហិរញ្ញវត្ថុយ៉ាងស្រាល និងរលូន!' },
            'v13-amber-flip':    { title: `Amber Studio${greetName} ⏱️`, sub: 'គ្រប់វិនាទីមានតម្លៃ — តាមដានលំហូរប្រាក់ទាន់ពេលវេលា!' },
            'v13-frost-orb':     { title: `Frost Orb 3D${greetName} 💠`, sub: 'ពន្លឺកញ្ចក់ 3D ត្រជាក់ភ្នែក — វិភាគទិន្នន័យច្បាស់គ្រប់ជ្រុង!' },
            'v13-holo-prism':    { title: `Holo Prism${greetName} 🌈`, sub: 'ពន្លឺឥន្ទធនូ 3D Foil — កត់ត្រាហិរញ្ញវត្ថុបែបទំនើប!' },
            'v13-forest-brass':  { title: `Forest Brass${greetName} 🌲`, sub: 'រឹងមាំដូចដើមឈើធំ — សន្សំ និងពង្រីកទ្រព្យរយៈពេលវែង!' },
            'v13-warm-lamp':     { title: `Warm Lounge${greetName} 💡`, sub: 'ពន្លឺអំពូលមាសកក់ក្តៅ — រៀបចំផែនការហិរញ្ញវត្ថុដោយស្ងប់ចិត្ត!' },
            'v13-pixel-bat':     { title: `Midnight Bat${greetName} 🦇`, sub: 'Gothic Vault Online — ការពារសមតុល្យរបស់អ្នកគ្រប់ពេល!' },
            'v13-day-night':     { title: `Sky Horizon${greetName} ☀️`, sub: 'ថ្ងៃថ្មីដ៏ភ្លឺថ្លា — ចាប់ផ្តើមគ្រប់គ្រងចំណូលចំណាយដោយវៃឆ្លាត!' }
        };
        if (customMap[themeId]) return { tag: s.badge, ...customMap[themeId], icon: t.icon, emblem: s.emblem };
        return {
            tag: s.badge,
            title: owner ? `សូមស្វាគមន៍ ${owner}! ${t.icon}` : `សូមស្វាគមន៍ការត្រឡប់មកវិញ! ${t.icon}`,
            sub: ProApp.state.appTitle || 'Pro Cloud Finance — រួចរាល់សម្រាប់ថ្ងៃថ្មី ✨',
            icon: t.icon,
            emblem: s.emblem
        };
    },
    dismissSmartInsightSession: function() {
        document.getElementById('smartInsightContainer')?.classList.add('hidden');
        try { sessionStorage.setItem('procloud_insight_hidden', '1'); } catch (e) {}
    },
    showWelcomeIntro: function(playSoundNow = false, forceShow = false) {
        const ov = document.getElementById('welcomeIntroOverlay');
        if (!ov) return;
        if (!forceShow) {
            try {
                if (sessionStorage.getItem('procloud_welcome_seen') === '1') return;
                sessionStorage.setItem('procloud_welcome_seen', '1');
            } catch (e) {}
        }
        const t = ProApp.getThemeMeta(ProApp.state.themeStyle || 'default');
        const copy = ProApp.getThemeWelcomeCopy(t.id);
        const av = ProApp.state.appAvatar || '';
        const orb = document.getElementById('welcomeAvatarOrb');
        if (orb) {
            if (av.startsWith('data:image/')) orb.innerHTML = `<img src="${av}" alt="Avatar" class="w-full h-full object-cover">`;
            else if (av.startsWith('emoji:')) orb.innerHTML = `<span>${ProApp.escapeHtml(av.slice(6))}</span>`;
            else orb.innerHTML = `<span>${copy.icon}</span>`;
        }
        const wm = document.getElementById('welcomeEmblemWatermark');
        if (wm) wm.innerHTML = ProApp.getHeroEmblemSvg(copy.emblem);
        const tagEl = document.getElementById('welcomeThemeTag');
        const ttlEl = document.getElementById('welcomeTitleText');
        const subEl = document.getElementById('welcomeSubtitleText');
        if (tagEl) tagEl.textContent = copy.tag;
        if (ttlEl) ttlEl.textContent = copy.title;
        if (subEl) ProApp.runTypewriterText('welcomeSubtitleText', ProApp.state.language === 'en' ? ProApp.translateKmToEnString(copy.sub) : copy.sub);

        ov.classList.remove('hidden', 'welcome-fade-out');
        if (playSoundNow) {
            ProApp.playThemeSound('welcome');
            if (ProApp.state.themeFxEnabled !== false) ProApp.spawnTouchBurst(window.innerWidth / 2, window.innerHeight * 0.42, 14);
        }
        clearTimeout(ProApp.welcomeAutoTimer);
        ProApp.welcomeAutoTimer = setTimeout(() => ProApp.dismissWelcomeIntro(false), 1650);
    },
    dismissWelcomeIntro: function(fromUserTap = false) {
        clearTimeout(ProApp.welcomeAutoTimer);
        const ov = document.getElementById('welcomeIntroOverlay');
        if (!ov || ov.classList.contains('hidden')) return;
        if (fromUserTap) {
            ProApp.playThemeSound('welcome');
            if (ProApp.state.themeFxEnabled !== false) ProApp.spawnTouchBurst(window.innerWidth / 2, window.innerHeight * 0.45, 14);
        }
        ov.classList.add('welcome-fade-out');
        setTimeout(() => { ov.classList.add('hidden'); ov.classList.remove('welcome-fade-out'); }, 420);
    },

    musicCatalog: [
        { id: 'lofi',      icon: '☕', name: 'Lo-Fi Cafe Chill',      bpm: 84,  wave: 'triangle', bassWave: 'sine',     notes: [261.6,329.6,392.0,493.9, 440.0,392.0,329.6,293.7, 349.2,440.0,523.3,493.9, 392.0,329.6,293.7,261.6], bass: [130.8,130.8,110.0,110.0, 174.6,174.6,196.0,196.0] },
        { id: 'piano',     icon: '🎹', name: 'Luxury Piano Lounge',   bpm: 76,  wave: 'sine',     bassWave: 'sine',     notes: [523.3,659.3,784.0,987.8, 880.0,784.0,659.3,587.3, 698.5,880.0,1046.5,880.0, 784.0,659.3,587.3,523.3], bass: [130.8,164.8,110.0,146.8, 174.6,220.0,196.0,146.8] },
        { id: 'spyjazz',   icon: '🥜', name: 'Spy Jazz Swing',        bpm: 112, wave: 'triangle', bassWave: 'triangle', notes: [293.7,349.2,440.0,415.3, 440.0,523.3,587.3,523.3, 440.0,349.2,329.6,293.7, 349.2,440.0,523.3,440.0], bass: [146.8,174.6,220.0,196.0, 146.8,130.8,110.0,130.8] },
        { id: 'guzheng',   icon: '🪷', name: 'Heavenly Guzheng',      bpm: 88,  wave: 'triangle', bassWave: 'sine',     notes: [293.7,329.6,440.0,523.3, 587.3,659.3,587.3,440.0, 523.3,440.0,329.6,293.7, 440.0,587.3,659.3,880.0], bass: [146.8,146.8,220.0,220.0, 130.8,130.8,146.8,110.0] },
        { id: 'sakura',    icon: '🌸', name: 'Sakura Music Box',      bpm: 92,  wave: 'sine',     bassWave: 'sine',     notes: [659.3,784.0,880.0,1046.5, 987.8,880.0,784.0,659.3, 587.3,659.3,784.0,880.0, 784.0,659.3,587.3,523.3], bass: [261.6,261.6,220.0,220.0, 174.6,174.6,196.0,196.0] },
        { id: 'cyber',     icon: '🌆', name: 'Cyberpunk Synthwave',   bpm: 118, wave: 'sawtooth', bassWave: 'sawtooth', notes: [220.0,261.6,329.6,440.0, 392.0,329.6,261.6,220.0, 196.0,246.9,293.7,392.0, 329.6,293.7,246.9,220.0], bass: [110.0,110.0,87.3,87.3, 98.0,98.0,82.4,82.4] },
        { id: 'shadow',    icon: '⚔️', name: 'Shadow Dungeon Pulse',  bpm: 102, wave: 'sawtooth', bassWave: 'triangle', notes: [196.0,233.1,293.7,311.1, 293.7,233.1,196.0,174.6, 196.0,293.7,392.0,349.2, 311.1,293.7,233.1,196.0], bass: [98.0,98.0,77.8,77.8, 87.3,87.3,98.0,73.4] },
        { id: 'grandline', icon: '👒', name: 'Grand Line Adventure',  bpm: 122, wave: 'triangle', bassWave: 'triangle', notes: [392.0,493.9,587.3,784.0, 659.3,587.3,493.9,587.3, 523.3,659.3,784.0,659.3, 587.3,493.9,440.0,392.0], bass: [196.0,196.0,146.8,146.8, 130.8,130.8,146.8,196.0] },
        { id: 'ghibli',    icon: '🍃', name: 'Ghibli Meadow Harp',    bpm: 82,  wave: 'sine',     bassWave: 'sine',     notes: [349.2,440.0,523.3,659.3, 587.3,523.3,440.0,392.0, 349.2,392.0,440.0,587.3, 523.3,440.0,392.0,349.2], bass: [174.6,174.6,130.8,130.8, 116.5,116.5,130.8,174.6] },
        { id: 'comet',     icon: '☄️', name: 'Twilight Comet Pad',    bpm: 78,  wave: 'sine',     bassWave: 'triangle', notes: [440.0,523.3,659.3,784.0, 880.0,784.0,659.3,523.3, 392.0,493.9,587.3,784.0, 659.3,587.3,523.3,440.0], bass: [110.0,130.8,174.6,130.8, 98.0,123.5,130.8,110.0] },
        { id: 'rainy',     icon: '🌧️', name: 'Rainy Study Rhodes',    bpm: 72,  wave: 'sine',     bassWave: 'sine',     notes: [261.6,311.1,392.0,466.2, 440.0,392.0,311.1,261.6, 233.1,293.7,349.2,440.0, 392.0,349.2,293.7,261.6], bass: [130.8,130.8,116.5,116.5, 103.8,103.8,116.5,130.8] },
        { id: 'emerald',   icon: '💎', name: 'Emerald Wealth Ambient',bpm: 70,  wave: 'sine',     bassWave: 'sine',     notes: [329.6,392.0,493.9,659.3, 587.3,493.9,392.0,329.6, 293.7,392.0,493.9,587.3, 493.9,392.0,329.6,293.7], bass: [164.8,164.8,146.8,146.8, 130.8,130.8,146.8,164.8] },
        { id: 'shamisen',  icon: '🔥', name: 'Kurama Shamisen Beat',  bpm: 126, wave: 'triangle', bassWave: 'sawtooth', notes: [293.7,311.1,440.0,466.2, 587.3,466.2,440.0,311.1, 293.7,440.0,587.3,622.3, 587.3,440.0,311.1,293.7], bass: [146.8,146.8,116.5,116.5, 146.8,116.5,110.0,146.8] },
        { id: 'edm',       icon: '⚡', name: 'EDM Focus Groove',      bpm: 128, wave: 'sawtooth', bassWave: 'triangle', notes: [523.3,523.3,659.3,784.0, 659.3,784.0,880.0,784.0, 698.5,698.5,880.0,1046.5, 880.0,784.0,659.3,587.3], bass: [130.8,130.8,110.0,110.0, 174.6,174.6,196.0,196.0] }
    ],
    getThemeMusicTrackIndex: function(themeId) {
        const map = {
            'anime-spyxfamily': 2, 'anime-btth': 3, 'rose-pearl': 4, 'frost-lavender': 4,
            'anime-cyberpunk': 5, 'carbon-titanium': 5, 'anime-sololeveling': 6, 'anime-jjk': 6,
            'anime-bleach': 6, 'anime-onepiece': 7, 'anime-aot': 7, 'anime-ghibli': 8,
            'sage-mint': 8, 'anime-yourname': 9, 'slate': 9, 'ocean-glacier': 9,
            'default': 10, 'espresso-copper': 10, 'emerald-wealth': 11, 'aba-dark': 11,
            'champagne-ivory': 11, 'burgundy-velvet': 11, 'royal-amethyst': 1,
            'anime-naruto': 12, 'anime-demonslayer': 12, 'anime-chainsaw': 12,
            'sunset-amber': 12, 'anime-dragonball': 13,
            'v13-liquid-aura': 4, 'v13-amber-flip': 0, 'v13-frost-orb': 9, 'v13-holo-prism': 5,
            'v13-forest-brass': 11, 'v13-warm-lamp': 10, 'v13-pixel-bat': 6, 'v13-day-night': 8
        };
        return map[themeId] !== undefined ? map[themeId] : 0;
    },
    // 🗄️ IndexedDB Persistent Local MP3 Storage (0 KB Cloud, Survives Reload 100% Offline!)
    openMusicDB: function() {
        return new Promise((resolve) => {
            if (!window.indexedDB) { resolve(null); return; }
            try {
                const req = indexedDB.open('ProCloudMusicDB', 1);
                req.onupgradeneeded = (e) => {
                    const db = e.target.result;
                    if (!db.objectStoreNames.contains('tracks')) {
                        db.createObjectStore('tracks', { keyPath: 'id' });
                    }
                };
                req.onsuccess = () => resolve(req.result);
                req.onerror = () => resolve(null);
            } catch (e) { resolve(null); }
        });
    },
    saveLocalMp3ToDB: async function(trackObj, fileBlob) {
        const db = await ProApp.openMusicDB();
        if (!db) return;
        return new Promise((resolve) => {
            try {
                const tx = db.transaction('tracks', 'readwrite');
                tx.objectStore('tracks').put({ id: trackObj.id, title: trackObj.title, blob: fileBlob, addedAt: Date.now() });
                tx.oncomplete = () => resolve(true);
                tx.onerror = () => resolve(false);
            } catch (e) { resolve(false); }
        });
    },
    deleteLocalMp3FromDB: async function(trackId) {
        const db = await ProApp.openMusicDB();
        if (!db) return;
        try {
            const tx = db.transaction('tracks', 'readwrite');
            tx.objectStore('tracks').delete(trackId);
        } catch (e) {}
    },
    loadLocalMp3sFromDB: async function() {
        const db = await ProApp.openMusicDB();
        if (!db) return;
        try {
            const tx = db.transaction('tracks', 'readonly');
            const req = tx.objectStore('tracks').getAll();
            req.onsuccess = () => {
                const items = req.result || [];
                if (!items.length) return;
                if (!Array.isArray(ProApp.state.customSongs)) ProApp.state.customSongs = [];
                const existingIds = new Set(ProApp.state.customSongs.map(s => s && s.id));
                items.forEach(item => {
                    if (item && item.blob && !existingIds.has(item.id)) {
                        const blobUrl = URL.createObjectURL(item.blob);
                        ProApp.musicState.localUrls.push(blobUrl);
                        ProApp.state.customSongs.push({ id: item.id, title: item.title, url: blobUrl, isLocal: true });
                    }
                });
                ProApp.renderMusicLists();
            };
        } catch (e) {}
    },
    formatAudioTime: function(sec) {
        if (!isFinite(sec) || sec < 0) return '00:00';
        const m = Math.floor(sec / 60);
        const s = Math.floor(sec % 60);
        return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    },
    updateMediaSession: function(title, artist = 'Pro Cloud Music Studio') {
        try {
            if (!('mediaSession' in navigator)) return;
            navigator.mediaSession.metadata = new MediaMetadata({ title: title, artist: artist, album: 'Pro Cloud Finance' });
            navigator.mediaSession.setActionHandler('play', () => ProApp.toggleMusicPlay());
            navigator.mediaSession.setActionHandler('pause', () => ProApp.stopAllMusic());
            navigator.mediaSession.setActionHandler('previoustrack', () => ProApp.prevMusicTrack());
            navigator.mediaSession.setActionHandler('nexttrack', () => ProApp.nextMusicTrack());
        } catch (e) {}
    },
    openMusicModal: function() {
        const autoChk = document.getElementById('chkAutoMatchMusic');
        if (autoChk) autoChk.checked = ProApp.state.autoMatchMusic !== false;
        const volEl = document.getElementById('musicVolumeRange');
        if (volEl) volEl.value = ProApp.musicState.volume;
        ProApp.renderMusicLists();
        ProApp.updateMusicUI();
        document.getElementById('musicPlayerModal')?.classList.remove('hidden');
        ProApp.updateMiniMusicBar();
    },
    closeMusicModal: function() {
        document.getElementById('musicPlayerModal')?.classList.add('hidden');
        ProApp.updateMiniMusicBar();
    },
    switchMusicTab: function(tab) {
        const isSynth = tab === 'synth';
        document.getElementById('musicPane-synth')?.classList.toggle('hidden', !isSynth);
        document.getElementById('musicPane-songs')?.classList.toggle('hidden', isSynth);
        const t1 = document.getElementById('musicTab-synth'), t2 = document.getElementById('musicTab-songs');
        if (t1) t1.className = isSynth ? 'py-1.5 rounded-xl text-[11px] font-extrabold theme-btn-primary cursor-pointer text-center' : 'py-1.5 rounded-xl text-[11px] font-bold bg-slate-200/70 dark:bg-white/10 text-slate-600 dark:text-slate-300 cursor-pointer text-center';
        if (t2) t2.className = !isSynth ? 'py-1.5 rounded-xl text-[11px] font-extrabold theme-btn-primary cursor-pointer text-center' : 'py-1.5 rounded-xl text-[11px] font-bold bg-slate-200/70 dark:bg-white/10 text-slate-600 dark:text-slate-300 cursor-pointer text-center';
    },
    toggleAutoMatchMusic: function(en) {
        ProApp.state.autoMatchMusic = !!en;
        ProApp.saveAppearanceToLocal();
    },
    toggleMusicLoop: function() {
        ProApp.musicState.loop = !ProApp.musicState.loop;
        const audioEl = document.getElementById('customSongAudioEl');
        if (audioEl) audioEl.loop = !!ProApp.musicState.loop;
        ProApp.updateMusicUI();
    },
    toggleMusicShuffle: function() {
        ProApp.musicState.shuffle = !ProApp.musicState.shuffle;
        ProApp.updateMusicUI();
    },
    seekCustomSong: function(pct) {
        const audioEl = document.getElementById('customSongAudioEl');
        if (!audioEl || !isFinite(audioEl.duration) || audioEl.duration <= 0) return;
        audioEl.currentTime = (parseFloat(pct) / 100) * audioEl.duration;
    },
    setMusicVolume: function(v) {
        const val = Math.max(0, Math.min(1, parseFloat(v) || 0));
        ProApp.musicState.volume = val;
        const pct = document.getElementById('musicVolPct');
        if (pct) pct.textContent = Math.round(val * 100) + '%';
        const audioEl = document.getElementById('customSongAudioEl');
        if (audioEl) audioEl.volume = val;
    },
    stopAllMusic: function() {
        if (ProApp.musicState.stepTimer) {
            clearInterval(ProApp.musicState.stepTimer);
            ProApp.musicState.stepTimer = null;
        }
        const audioEl = document.getElementById('customSongAudioEl');
        if (audioEl) { audioEl.pause(); }
        ProApp.musicState.playing = false;
        ProApp.updateMusicUI();
    },
    // 🎹 RICH POLYPHONIC 4-LAYER SYNTH ENGINE (MELODY + BASS + WARM CHORD PAD + SOFT BEAT)
    playSynthTrack: function(idx) {
        if (ProApp.state.themeSoundEnabled === false) {
            ProApp.state.themeSoundEnabled = true;
            ProApp.updateHeaderSoundUI();
        }
        ProApp.stopAllMusic();
        const safeIdx = ((idx % ProApp.musicCatalog.length) + ProApp.musicCatalog.length) % ProApp.musicCatalog.length;
        const tr = ProApp.musicCatalog[safeIdx];
        ProApp.musicState.mode = 'synth';
        ProApp.musicState.synthIdx = safeIdx;
        ProApp.musicState.playing = true;
        ProApp.musicState.stepNum = 0;

        const stepMs = Math.round((60 / tr.bpm) * 500);
        const hasBeat = ['lofi', 'spyjazz', 'cyber', 'shadow', 'grandline', 'shamisen', 'edm'].includes(tr.id);
        ProApp.unlockAudioEngine();
        const playStep = () => {
            if (!ProApp.musicState.playing || ProApp.state.themeSoundEnabled === false) return;
            ProApp.withAudioReady((ctx, dest) => {
                const now = ctx.currentTime + 0.01;
                const s = ProApp.musicState.stepNum++;
                const rawVol = ProApp.musicState.volume !== undefined ? ProApp.musicState.volume : 0.70;
                const leadVol = Math.max(0.002, rawVol * 0.30);
                const bassVol = Math.max(0.002, rawVol * 0.26);
                const padVol  = Math.max(0.001, rawVol * 0.11);
                const melFreq = tr.notes[s % tr.notes.length];
                const dur = (stepMs / 1000) * 1.45;

                const flt = ctx.createBiquadFilter();
                flt.type = 'lowpass';
                flt.frequency.setValueAtTime(tr.wave === 'sawtooth' ? 1850 : 3200, now);
                flt.connect(dest);

                // 1. Lead Melody
                const o1 = ctx.createOscillator(), g1 = ctx.createGain();
                o1.type = tr.wave;
                o1.frequency.setValueAtTime(melFreq, now);
                g1.gain.setValueAtTime(0.001, now);
                g1.gain.linearRampToValueAtTime(leadVol, now + 0.02);
                g1.gain.exponentialRampToValueAtTime(0.001, now + dur);
                o1.connect(g1); g1.connect(flt);
                o1.start(now); o1.stop(now + dur + 0.04);

                // 2. Warm Bass Harmony (every 2 steps)
                if (s % 2 === 0) {
                    const bFreq = tr.bass[Math.floor(s / 2) % tr.bass.length];
                    const o2 = ctx.createOscillator(), g2 = ctx.createGain();
                    o2.type = tr.bassWave;
                    o2.frequency.setValueAtTime(bFreq, now);
                    g2.gain.setValueAtTime(0.001, now);
                    g2.gain.linearRampToValueAtTime(bassVol, now + 0.025);
                    g2.gain.exponentialRampToValueAtTime(0.001, now + dur * 1.75);
                    o2.connect(g2); g2.connect(flt);
                    o2.start(now); o2.stop(now + dur * 1.8);
                }

                // 3. Atmospheric Chord Pad (every 4 steps)
                if (s % 4 === 0) {
                    const bFreq = tr.bass[Math.floor(s / 2) % tr.bass.length];
                    [bFreq * 2, bFreq * 2.5, bFreq * 3].forEach((cf) => {
                        const op = ctx.createOscillator(), gp = ctx.createGain();
                        op.type = 'sine';
                        op.frequency.setValueAtTime(cf, now);
                        gp.gain.setValueAtTime(0.0005, now);
                        gp.gain.linearRampToValueAtTime(padVol, now + 0.14);
                        gp.gain.exponentialRampToValueAtTime(0.0005, now + dur * 3.2);
                        op.connect(gp); gp.connect(flt);
                        op.start(now); op.stop(now + dur * 3.3);
                    });
                }

                // 4. Soft Lo-Fi / Groove Kick & Hat Pulse
                if (hasBeat) {
                    if (s % 4 === 0) {
                        const ok = ctx.createOscillator(), gk = ctx.createGain();
                        ok.type = 'sine';
                        ok.frequency.setValueAtTime(118, now);
                        ok.frequency.exponentialRampToValueAtTime(42, now + 0.11);
                        gk.gain.setValueAtTime(Math.max(0.001, rawVol * 0.24), now);
                        gk.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
                        ok.connect(gk); gk.connect(dest);
                        ok.start(now); ok.stop(now + 0.14);
                    } else if (s % 2 === 1) {
                        const oh = ctx.createOscillator(), gh = ctx.createGain();
                        oh.type = 'triangle';
                        oh.frequency.setValueAtTime(2800, now);
                        gh.gain.setValueAtTime(Math.max(0.001, rawVol * 0.045), now);
                        gh.gain.exponentialRampToValueAtTime(0.0005, now + 0.035);
                        oh.connect(gh); gh.connect(dest);
                        oh.start(now); oh.stop(now + 0.04);
                    }
                }
            });
        };
        playStep();
        ProApp.musicState.stepTimer = setInterval(playStep, stepMs);
        ProApp.updateMediaSession(`${tr.icon} ${tr.name}`, 'Pro Cloud Built-in Music');
        ProApp.renderMusicLists();
        ProApp.updateMusicUI();
    },
    playCustomSong: function(idx) {
        const songs = ProApp.state.customSongs || [];
        if (!songs[idx]) return;
        if (ProApp.state.themeSoundEnabled === false) {
            ProApp.state.themeSoundEnabled = true;
            ProApp.updateHeaderSoundUI();
        }
        ProApp.stopAllMusic();
        const audioEl = document.getElementById('customSongAudioEl');
        if (!audioEl) return;
        ProApp.musicState.mode = 'song';
        ProApp.musicState.songIdx = idx;
        ProApp.musicState.playing = true;
        audioEl.src = songs[idx].url;
        audioEl.loop = !!ProApp.musicState.loop;
        audioEl.volume = ProApp.musicState.volume !== undefined ? ProApp.musicState.volume : 0.70;
        audioEl.ontimeupdate = () => {
            const seek = document.getElementById('musicSeekRange');
            const curT = document.getElementById('musicCurTime');
            const durT = document.getElementById('musicDurTime');
            if (curT) curT.textContent = ProApp.formatAudioTime(audioEl.currentTime);
            if (durT) durT.textContent = ProApp.formatAudioTime(audioEl.duration);
            if (seek && isFinite(audioEl.duration) && audioEl.duration > 0) {
                seek.value = (audioEl.currentTime / audioEl.duration) * 100;
            }
        };
        audioEl.onended = () => {
            if (!ProApp.musicState.loop) ProApp.nextMusicTrack();
        };
        audioEl.play().catch(() => {
            ProApp.showToast('❌ មិនអាចចាក់ឯកសារចម្រៀងនេះបានទេ (សូមពិនិត្យ Link/MP3)', 'error');
            ProApp.stopAllMusic();
        });
        ProApp.updateMediaSession(songs[idx].title, songs[idx].isLocal ? 'Local MP3' : 'Online Stream');
        ProApp.renderMusicLists();
        ProApp.updateMusicUI();
    },
    toggleMusicPlay: function() {
        if (ProApp.musicState.playing) {
            ProApp.stopAllMusic();
        } else if (ProApp.musicState.mode === 'song' && ProApp.musicState.songIdx >= 0 && (ProApp.state.customSongs || [])[ProApp.musicState.songIdx]) {
            ProApp.playCustomSong(ProApp.musicState.songIdx);
        } else {
            const startIdx = ProApp.state.autoMatchMusic !== false ? ProApp.getThemeMusicTrackIndex(ProApp.state.themeStyle || 'default') : ProApp.musicState.synthIdx;
            ProApp.playSynthTrack(startIdx);
        }
    },
    nextMusicTrack: function() {
        if (ProApp.musicState.mode === 'song' && (ProApp.state.customSongs || []).length > 0) {
            const len = ProApp.state.customSongs.length;
            const nextIdx = (ProApp.musicState.shuffle && len > 1)
                ? Math.floor(Math.random() * len)
                : (ProApp.musicState.songIdx + 1) % len;
            ProApp.playCustomSong(nextIdx);
        } else {
            const len = ProApp.musicCatalog.length;
            const nextIdx = ProApp.musicState.shuffle
                ? Math.floor(Math.random() * len)
                : (ProApp.musicState.synthIdx + 1) % len;
            ProApp.playSynthTrack(nextIdx);
        }
    },
    prevMusicTrack: function() {
        if (ProApp.musicState.mode === 'song' && (ProApp.state.customSongs || []).length > 0) {
            const len = ProApp.state.customSongs.length;
            ProApp.playCustomSong((ProApp.musicState.songIdx - 1 + len) % len);
        } else {
            ProApp.playSynthTrack(ProApp.musicState.synthIdx - 1);
        }
    },
    addLocalAudioFiles: async function(event) {
        const files = Array.from(event.target.files || []);
        if (!files.length) return;
        if (!Array.isArray(ProApp.state.customSongs)) ProApp.state.customSongs = [];
        for (const file of files) {
            const blobUrl = URL.createObjectURL(file);
            ProApp.musicState.localUrls.push(blobUrl);
            const trackObj = { id: ProApp.generateId(), title: file.name.replace(/\.[^.]+$/, ''), url: blobUrl, isLocal: true };
            ProApp.state.customSongs.push(trackObj);
            await ProApp.saveLocalMp3ToDB(trackObj, file);
        }
        event.target.value = '';
        ProApp.renderMusicLists();
        ProApp.playCustomSong(ProApp.state.customSongs.length - 1);
        ProApp.showToast(`🎤 បានបន្ថែមចម្រៀង ${files.length} បទ!`, 'success');
    },
    addCustomSongUrl: function() {
        const tEl = document.getElementById('newSongTitle');
        const uEl = document.getElementById('newSongUrl');
        const title = (tEl?.value || '').trim();
        const url = (uEl?.value || '').trim();
        if (!url) { ProApp.showToast('សូមបញ្ចូល Link ចម្រៀង MP3!', 'error'); return; }
        if (!Array.isArray(ProApp.state.customSongs)) ProApp.state.customSongs = [];
        ProApp.state.customSongs.push({ id: ProApp.generateId(), title: title || 'Custom Song', url: url, isLocal: false });
        if (tEl) tEl.value = ''; if (uEl) uEl.value = '';
        ProApp.saveUiConfigToCloud();
        ProApp.renderMusicLists();
        ProApp.playCustomSong(ProApp.state.customSongs.length - 1);
        ProApp.showToast('🎵 បានរក្សាទុកចម្រៀងចូល Playlist!', 'success');
    },
    deleteCustomSong: function(idx) {
        if (!Array.isArray(ProApp.state.customSongs)) return;
        const removed = ProApp.state.customSongs[idx];
        if (ProApp.musicState.mode === 'song') {
            if (ProApp.musicState.songIdx === idx) {
                ProApp.stopAllMusic();
                ProApp.musicState.songIdx = -1;
            } else if (idx < ProApp.musicState.songIdx) {
                ProApp.musicState.songIdx--;
            }
        }
        ProApp.state.customSongs.splice(idx, 1);
        if (removed && removed.url && String(removed.url).startsWith('blob:')) {
            try { URL.revokeObjectURL(removed.url); } catch (e) {}
        }
        if (removed && removed.isLocal && removed.id) ProApp.deleteLocalMp3FromDB(removed.id);
        ProApp.saveUiConfigToCloud();
        ProApp.renderMusicLists();
        ProApp.updateMusicUI();
    },
    renderMusicLists: function() {
        const sBox = document.getElementById('musicPane-synth');
        if (sBox) {
            sBox.innerHTML = ProApp.musicCatalog.map((tr, idx) => {
                const isCur = ProApp.musicState.playing && ProApp.musicState.mode === 'synth' && ProApp.musicState.synthIdx === idx;
                return `<button type="button" onclick="ProApp.playSynthTrack(${idx})" class="p-2.5 rounded-2xl border text-left flex items-center justify-between gap-2 cursor-pointer transition active:scale-95 ${isCur ? 'theme-btn-primary border-transparent' : 'glass-input'}">
                    <span class="flex items-center gap-2 min-w-0"><span class="text-base shrink-0">${tr.icon}</span><span class="text-[11px] font-extrabold truncate">${idx + 1}. ${ProApp.escapeHtml(tr.name)}</span></span>
                    <i class="fa-solid ${isCur ? 'fa-volume-high' : 'fa-play opacity-50'} text-[10px] shrink-0"></i>
                </button>`;
            }).join('');
        }
        const cBox = document.getElementById('customSongsList');
        if (cBox) {
            const songs = ProApp.state.customSongs || [];
            if (!songs.length) {
                cBox.innerHTML = '<div class="text-center text-xs text-slate-400 py-6 font-bold">មិនទាន់មានចម្រៀង MP3 ទេ • ចុច «+ ជ្រើស MP3» ខាងលើដើម្បីស្តាប់ចម្រៀងរបស់អ្នក 🎤</div>';
            } else {
                cBox.innerHTML = songs.map((sg, idx) => {
                    const isCur = ProApp.musicState.playing && ProApp.musicState.mode === 'song' && ProApp.musicState.songIdx === idx;
                    return `<div class="p-2.5 rounded-2xl flex items-center justify-between gap-2 ${isCur ? 'theme-btn-primary' : 'glass-input'}">
                        <button type="button" onclick="ProApp.playCustomSong(${idx})" class="flex items-center gap-2 min-w-0 flex-1 text-left cursor-pointer">
                            <i class="fa-solid ${isCur ? 'fa-circle-pause' : 'fa-circle-play'} text-sm shrink-0"></i>
                            <div class="min-w-0">
                                <div class="text-xs font-extrabold truncate">${ProApp.escapeHtml(sg.title)}</div>
                                <div class="text-[9px] opacity-70 truncate">${sg.isLocal ? '📱 រក្សាក្នុងម៉ាស៊ីន (Offline)' : '☁️ URL / GitHub'}</div>
                            </div>
                        </button>
                        <button type="button" onclick="ProApp.deleteCustomSong(${idx})" class="w-7 h-7 rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center text-xs cursor-pointer shrink-0"><i class="fa-solid fa-trash-can"></i></button>
                    </div>`;
                }).join('');
            }
        }
    },
    updateMiniMusicBar: function() {
        const bar = document.getElementById('miniMusicBar');
        if (!bar) return;
        const modalOpen = !document.getElementById('musicPlayerModal')?.classList.contains('hidden');
        const show = !!ProApp.musicState.playing && !modalOpen;
        bar.classList.toggle('hidden', !show);
        if (!show) return;
        const ttl = document.getElementById('miniMusicTitle');
        const ic = document.getElementById('miniMusicPlayIcon');
        if (ic) ic.className = ProApp.musicState.playing ? 'fa-solid fa-pause' : 'fa-solid fa-play';
        if (ttl) {
            if (ProApp.musicState.mode === 'song' && (ProApp.state.customSongs || [])[ProApp.musicState.songIdx]) {
                ttl.textContent = '🎤 ' + ProApp.state.customSongs[ProApp.musicState.songIdx].title;
            } else {
                const tr = ProApp.musicCatalog[ProApp.musicState.synthIdx] || ProApp.musicCatalog[0];
                ttl.textContent = `${tr.icon} ${tr.name}`;
            }
        }
    },
    updateMusicUI: function() {
        const playing = !!ProApp.musicState.playing;
        const playIc = document.getElementById('musicPlayIcon');
        const hIc = document.getElementById('headerMusicIcon');
        const hEq = document.getElementById('headerMusicEq');
        const lbl = document.getElementById('musicNowPlayingLbl');
        const seekRow = document.getElementById('musicSeekRow');
        const loopBtn = document.getElementById('musicLoopBtn');
        const shufBtn = document.getElementById('musicShuffleBtn');

        if (playIc) playIc.className = playing ? 'fa-solid fa-pause' : 'fa-solid fa-play ml-0.5';
        if (hIc) hIc.classList.toggle('hidden', playing);
        if (hEq) hEq.classList.toggle('hidden', !playing);
        if (seekRow) seekRow.classList.toggle('hidden', !(ProApp.musicState.mode === 'song' && playing));
        if (loopBtn) {
            loopBtn.classList.toggle('theme-accent-text', !!ProApp.musicState.loop);
            loopBtn.classList.toggle('text-slate-400', !ProApp.musicState.loop);
        }
        if (shufBtn) {
            shufBtn.classList.toggle('theme-accent-text', !!ProApp.musicState.shuffle);
            shufBtn.classList.toggle('text-slate-400', !ProApp.musicState.shuffle);
        }
        if (lbl) {
            if (!playing) lbl.textContent = 'បានផ្អាក • ចុច Play ឬរើសបទដើម្បីស្តាប់';
            else if (ProApp.musicState.mode === 'song' && (ProApp.state.customSongs || [])[ProApp.musicState.songIdx]) {
                lbl.textContent = '🎤 កំពុងចាក់៖ ' + ProApp.state.customSongs[ProApp.musicState.songIdx].title;
            } else {
                const tr = ProApp.musicCatalog[ProApp.musicState.synthIdx] || ProApp.musicCatalog[0];
                lbl.textContent = `🎵 កំពុងចាក់៖ ${tr.icon} ${tr.name}`;
            }
        }
        ProApp.updateMiniMusicBar();
    },

    // 🔔 DEBT DUE-DATE REMINDER BANNER + ✨ FIRST-TIME SETUP WIZARD
    debtAlertDismissed: false,
    checkDebtDueAlerts: function() {
        const bar = document.getElementById('debtDueAlertBar');
        if (!bar) return;
        if (ProApp.debtAlertDismissed) { bar.classList.add('hidden'); return; }
        const todayStr = ProApp.getLocalDateStr();
        const in3Days = new Date(); in3Days.setDate(in3Days.getDate() + 3);
        const limitStr = ProApp.getLocalDateStr(in3Days);
        const dueDebts = (ProApp.state.debts || []).filter(d => {
            if (!d || d.hidden || !d.dueDate) return false;
            const rem = (Number(d.amount) || 0) - (Number(d.paid) || 0);
            return rem > 0.001 && d.dueDate <= limitStr;
        }).sort((a, b) => a.dueDate.localeCompare(b.dueDate));

        if (!dueDebts.length) {
            bar.classList.add('hidden');
            return;
        }
        const first = dueDebts[0];
        const isOverdue = first.dueDate < todayStr;
        const remAmt = Math.max(0, (Number(first.amount) || 0) - (Number(first.paid) || 0));
        const ttl = document.getElementById('debtDueAlertTitle');
        const sub = document.getElementById('debtDueAlertSub');
        const isEn = ProApp.state.language === 'en';
        if (ttl) {
            ttl.textContent = isEn
                ? `${isOverdue ? 'Overdue' : 'Due Soon'}: ${dueDebts.length} debt(s) require attention!`
                : `${isOverdue ? 'ហួសថ្ងៃកំណត់សង' : 'ជិតដល់ថ្ងៃសង'}៖ មានបំណុល ${dueDebts.length} កំណត់ត្រា!`;
        }
        if (sub) {
            sub.textContent = `${first.type === 'SHARE' ? '🤝' : (first.type === 'LENT' ? '🟢' : '🔴')} ${first.person} • ${ProApp.formatMoney(remAmt, first.cur)} (${first.dueDate})`;
        }
        bar.classList.remove('hidden');
    },
    dismissDebtDueAlert: function() {
        ProApp.debtAlertDismissed = true;
        document.getElementById('debtDueAlertBar')?.classList.add('hidden');
    },
    wizardStep: 1,
    wizardSessionChecked: false,
    maybePromptSetupWizard: function(hasExistingCloudTx) {
        if (ProApp.wizardSessionChecked) return;
        ProApp.wizardSessionChecked = true;
        if (hasExistingCloudTx || (ProApp.state.transactions || []).length > 0) {
            ProApp.safeLocalSet('finance_setup_done', '1');
            return;
        }
        if (localStorage.getItem('finance_setup_done') === '1') return;
        if (ProApp.hasPinEnabled()) return;
        const licHidden = document.getElementById('licenseModalOverlay')?.classList.contains('hidden');
        if (!licHidden) return;
        // Close Welcome overlay if open so Setup Wizard takes clean focus for brand-new client
        ProApp.dismissWelcomeIntro(false);
        setTimeout(() => ProApp.openSetupWizardModal(), 260);
    },
    openSetupWizardModal: function() {
        ProApp.wizardStep = 1;
        const wName = document.getElementById('wizWelcomeName');
        const wRate = document.getElementById('wizExchangeRate');
        if (wName) wName.value = ProApp.state.welcomeName || '';
        if (wRate) wRate.value = ProApp.state.exchangeRate || 4100;
        ProApp.setWizardStep(1);
        document.getElementById('setupWizardModal')?.classList.remove('hidden');
    },
    closeSetupWizardModal: function(markDone = false) {
        if (markDone) ProApp.safeLocalSet('finance_setup_done', '1');
        document.getElementById('setupWizardModal')?.classList.add('hidden');
    },
    setWizardStep: function(step) {
        const s = Math.max(1, Math.min(3, step));
        ProApp.wizardStep = s;
        [1, 2, 3].forEach(n => document.getElementById('wizPane-' + n)?.classList.toggle('hidden', n !== s));
        document.getElementById('wizPrevBtn')?.classList.toggle('hidden', s === 1);
        document.getElementById('wizNextBtn')?.classList.toggle('hidden', s === 3);
        document.getElementById('wizFinishBtn')?.classList.toggle('hidden', s !== 3);
        const ind = document.getElementById('wizStepIndicator');
        if (ind) {
            const isEn = ProApp.state.language === 'en';
            const titles = isEn
                ? ['Step 1 / 3 • Choose Language', 'Step 2 / 3 • Choose Theme', 'Step 3 / 3 • Personalize']
                : ['ជំហានទី 1 / 3 • ជ្រើសរើសភាសា', 'ជំហានទី 2 / 3 • ជ្រើសរើស Theme', 'ជំហានទី 3 / 3 • ឈ្មោះ & អត្រាប្តូរប្រាក់'];
            ind.textContent = titles[s - 1];
        }
    },
    finishSetupWizard: function() {
        try {
            const wName = document.getElementById('wizWelcomeName')?.value.trim() || '';
            const wRate = parseFloat(document.getElementById('wizExchangeRate')?.value) || 4100;
            ProApp.state.welcomeName = wName;
            const cfgWName = document.getElementById('cfgWelcomeName');
            if (cfgWName) cfgWName.value = wName;
            if (wRate > 0) {
                ProApp.state.exchangeRate = wRate;
                ProApp.state.hasSavedExchangeRate = true;
                if (ProApp.state.currencyRates) ProApp.state.currencyRates.KHR = wRate;
                const rEl = document.getElementById('exchangeRate');
                if (rEl) rEl.value = wRate;
            }
            ProApp.safeLocalSet('finance_setup_done', '1');
            ProApp.applyUiConfig();
            ProApp.saveUiConfigToCloud(true);
            ProApp.updateDashboard();
        } catch (err) {
            console.error('finishSetupWizard error:', err);
        } finally {
            ProApp.closeSetupWizardModal(true);
            try { ProApp.fireConfetti(); } catch (e) {}
            ProApp.showToast('🚀 រៀបចំប្រព័ន្ធ Pro Cloud រួចរាល់!', 'success');
            if (ProApp.state.welcomeEnabled !== false) {
                setTimeout(() => ProApp.showWelcomeIntro(true), 120);
            }
        }
    },
    computeDailyStreak: function() {
        const daysSet = new Set();
        (ProApp.state.transactions || []).forEach(tx => {
            if (tx && tx.date) daysSet.add(tx.date.split('T')[0]);
        });
        if (!daysSet.size) return 0;
        const today = new Date();
        let streak = 0;
        let checkDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        if (!daysSet.has(ProApp.getLocalDateStr(checkDate))) {
            checkDate.setDate(checkDate.getDate() - 1);
        }
        while (daysSet.has(ProApp.getLocalDateStr(checkDate))) {
            streak++;
            checkDate.setDate(checkDate.getDate() - 1);
        }
        return streak;
    },
    getRankProfile: function(xp, themeId) {
        const level = Math.floor(xp / 100) + 1;
        const pct = xp % 100;
        const tier = Math.min(4, Math.floor((level - 1) / 2));
        const ladders = {
            'anime-spyxfamily':  ['Eden Student 🥜', 'Stella ★', 'Stella ★★★', 'Secret Agent 🕵️', 'Imperial Scholar 🥜'],
            'anime-btth':        ['Dou Zhe 🪷', 'Dou Shi 🔥', 'Dou Huang 🪷', 'Dou Zun 🔥', 'Dou Di 👑'],
            'anime-sololeveling':['E-Rank Hunter', 'B-Rank Hunter', 'S-Rank Hunter ⚔️', 'National Level', 'Shadow Monarch ⚔️'],
            'anime-onepiece':    ['East Blue Rookie', 'Supernova 👒', 'Warlord ⛵', 'Yonko 🏴‍☠️', 'Pirate King 👒'],
            'anime-naruto':      ['Genin 🍃', 'Chunin 🌀', 'Jonin ⚡', 'Sage Mode 🦊', 'Hokage 🦊'],
            'anime-jjk':         ['Grade 3 Sorcerer', 'Grade 1', 'Special Grade ♾️', 'Six Eyes', 'Honored One ♾️'],
            'anime-dragonball':  ['Earth Fighter', 'Super Saiyan', 'SSJ God 🔥', 'SSJ Blue ⚡', 'Ultra Instinct 🐉'],
            'anime-demonslayer': ['Mizunoto', 'Kinoe', 'Hashira ⚔️', 'Sun Breather 🔥', 'Demon Slayer Master']
        };
        const vipLadder = ['Silver Member', 'Gold Member', 'Platinum VIP', 'Diamond Reserve', 'Black Card VIP 👑'];
        const ladder = ladders[themeId] || vipLadder;
        return { level, pct, title: ladder[tier], xpToNext: 100 - pct };
    },
    getDailyQuestsList: function() {
        const todayStr = ProApp.getLocalDateStr();
        const claimed = (ProApp.state.claimedQuests && ProApp.state.claimedQuests[todayStr]) || {};
        const txs = ProApp.state.transactions || [];
        const todayTxs = txs.filter(t => t && t.date && t.date.split('T')[0] === todayStr);
        const todayExpUSD = todayTxs.reduce((s, t) => s + (ProApp.isInternalMovement(t) ? 0 : ProApp.toUSD(t.exp, t.cur)), 0);
        const curM = ProApp.getLocalMonthStr(0);
        const monthExpUSD = txs.reduce((s, t) => s + (t && t.date && t.date.startsWith(curM) && !ProApp.isInternalMovement(t) ? ProApp.toUSD(t.exp, t.cur) : 0), 0);
        const avgDailyExp = Math.max(5, monthExpUSD / Math.max(1, new Date().getDate()));
        const hasGoal = (ProApp.state.goals || []).length > 0;
        return [
            { id: 'checkin', icon: '☀️', title: 'ចូលពិនិត្យហិរញ្ញវត្ថុប្រចាំថ្ងៃ (Daily Check-in)', xp: 15, done: true, claimed: !!claimed.checkin },
            { id: 'tx1',     icon: '📝', title: 'កត់ត្រាយ៉ាងតិច ១ ប្រតិបត្តិការថ្ងៃនេះ', xp: 25, done: todayTxs.length >= 1, claimed: !!claimed.tx1 },
            { id: 'tx3',     icon: '⚡', title: 'កត់ត្រាបាន ៣ ប្រតិបត្តិការឡើងទៅថ្ងៃនេះ', xp: 35, done: todayTxs.length >= 3, claimed: !!claimed.tx3 },
            { id: 'saver',   icon: '🛡️', title: hasGoal ? 'រក្សាចំណាយថ្ងៃនេះមិនឱ្យលើសមធ្យមភាគ' : 'បង្កើតគោលដៅសន្សំ ឬ ចាយតិចជាងមធ្យម', xp: 40, done: todayTxs.length >= 1 && todayExpUSD <= avgDailyExp * 1.15, claimed: !!claimed.saver }
        ];
    },
    computeTotalXp: function() {
        const txXp = (ProApp.state.transactions || []).length * 10;
        const goalXp = (ProApp.state.goals || []).length * 25;
        const streakXp = ProApp.computeDailyStreak() * 15;
        return txXp + goalXp + streakXp + (Number(ProApp.state.bonusXp) || 0);
    },
    updateXpAndStreakUI: function() {
        const xp = ProApp.computeTotalXp();
        const streak = ProApp.computeDailyStreak();
        const rank = ProApp.getRankProfile(xp, ProApp.state.themeStyle || 'default');
        const quests = ProApp.getDailyQuestsList();
        const hasClaimable = quests.some(q => q.done && !q.claimed);

        const rEl = document.getElementById('heroRankBadge');
        const sEl = document.getElementById('heroStreakBadge');
        const xEl = document.getElementById('heroXpNumbers');
        const bEl = document.getElementById('heroXpBarFill');
        const dEl = document.getElementById('heroQuestDot');
        if (rEl) rEl.textContent = `Lv.${rank.level} • ${rank.title}`;
        if (sEl) sEl.textContent = `🔥 ${streak} ថ្ងៃ`;
        if (xEl) xEl.textContent = `${xp} XP`;
        if (bEl) bEl.style.width = `${Math.max(8, rank.pct)}%`;
        if (dEl) dEl.classList.toggle('hidden', !hasClaimable);
    },
    openQuestsModal: function() {
        ProApp.renderQuestsModal();
        document.getElementById('questsModal')?.classList.remove('hidden');
    },
    closeQuestsModal: function() { document.getElementById('questsModal')?.classList.add('hidden'); },
    renderQuestsModal: function() {
        const t = ProApp.getThemeMeta(ProApp.state.themeStyle || 'default');
        const s = ProApp.getThemeSkinMeta(t.id);
        const xp = ProApp.computeTotalXp();
        const streak = ProApp.computeDailyStreak();
        const rank = ProApp.getRankProfile(xp, t.id);
        const quests = ProApp.getDailyQuestsList();

        const iconBox = document.getElementById('questModalIconBox');
        const mTitle = document.getElementById('questModalTitle');
        if (iconBox) iconBox.textContent = t.icon;
        if (mTitle) {
            if (t.id === 'anime-sololeveling') mTitle.textContent = '[ DAILY QUEST • SYSTEM ]';
            else if (t.id === 'anime-spyxfamily') mTitle.textContent = '🥜 MISSION STRIX • Daily Quests';
            else mTitle.textContent = `${t.icon} បេសកកម្មប្រចាំថ្ងៃ (${s.badge})`;
        }
        const setTxt = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
        setTxt('qmRankTitle', `Lv.${rank.level} • ${rank.title}`);
        setTxt('qmStreakNum', `🔥 ${streak} ថ្ងៃជាប់គ្នា`);
        setTxt('qmTotalXp', `${xp} XP`);
        setTxt('qmNextRankHint', `សល់ ${rank.xpToNext} XP ទៀតឡើង Lv.${rank.level + 1}!`);
        const bar = document.getElementById('qmXpBar');
        if (bar) bar.style.width = `${Math.max(6, rank.pct)}%`;

        const listEl = document.getElementById('dailyQuestsList');
        if (listEl) {
            listEl.innerHTML = quests.map(q => `
                <div class="settings-card flex items-center justify-between gap-2.5">
                    <div class="flex items-center gap-2.5 min-w-0">
                        <span class="w-9 h-9 rounded-xl theme-icon-chip flex items-center justify-center text-base shrink-0">${q.icon}</span>
                        <div class="min-w-0">
                            <div class="text-xs font-extrabold leading-snug">${ProApp.escapeHtml(q.title)}</div>
                            <div class="text-[10px] font-mono font-bold text-amber-500">+${q.xp} XP</div>
                        </div>
                    </div>
                    ${q.claimed
                        ? '<span class="px-2.5 py-1 rounded-xl bg-emerald-500/20 text-emerald-500 text-[10px] font-black shrink-0">✓ ទទួលរួច</span>'
                        : (q.done
                            ? `<button type="button" onclick="ProApp.claimDailyQuest('${q.id}', ${q.xp})" class="px-3 py-1.5 rounded-xl theme-btn-primary text-[11px] font-black cursor-pointer active:scale-90 shrink-0">Claim +${q.xp}</button>`
                            : '<span class="px-2.5 py-1 rounded-xl bg-slate-200/70 dark:bg-white/10 text-slate-400 text-[10px] font-bold shrink-0">មិនទាន់គ្រប់</span>')}
                </div>`).join('');
        }
    },
    claimDailyQuest: function(qid, xpAmt) {
        const todayStr = ProApp.getLocalDateStr();
        if (!ProApp.state.claimedQuests || typeof ProApp.state.claimedQuests !== 'object') ProApp.state.claimedQuests = {};
        const keys = Object.keys(ProApp.state.claimedQuests).sort();
        while (keys.length > 7) delete ProApp.state.claimedQuests[keys.shift()];
        if (!ProApp.state.claimedQuests[todayStr]) ProApp.state.claimedQuests[todayStr] = {};
        if (ProApp.state.claimedQuests[todayStr][qid]) return;
        ProApp.state.claimedQuests[todayStr][qid] = true;
        ProApp.state.bonusXp = (Number(ProApp.state.bonusXp) || 0) + xpAmt;
        ProApp.playThemeSound('quest');
        ProApp.fireConfetti();
        ProApp.updateXpAndStreakUI();
        ProApp.renderQuestsModal();
        ProApp.saveUiConfigToCloud();
        ProApp.showToast(`🎉 ទទួលបាន +${xpAmt} XP ជោគជ័យ!`, 'success');
    },

    openCalendarModal: function() {
        const now = new Date();
        ProApp.calYear = now.getFullYear();
        ProApp.calMonth = now.getMonth();
        ProApp.calSelectedDate = ProApp.getLocalDateStr(now);
        ProApp.renderCalendarHeatmap();
        document.getElementById('calendarModal')?.classList.remove('hidden');
    },
    closeCalendarModal: function() { document.getElementById('calendarModal')?.classList.add('hidden'); },
    shiftCalendarMonth: function(delta) {
        const d = new Date(ProApp.calYear, ProApp.calMonth + delta, 1);
        ProApp.calYear = d.getFullYear();
        ProApp.calMonth = d.getMonth();
        ProApp.renderCalendarHeatmap();
    },
    renderCalendarHeatmap: function() {
        const y = ProApp.calYear, m = ProApp.calMonth;
        const ymStr = `${y}-${String(m + 1).padStart(2, '0')}`;
        const titleEl = document.getElementById('calMonthTitle');
        const subEl = document.getElementById('calStreakSubtitle');
        if (titleEl) titleEl.textContent = `ខែ ${m + 1} ឆ្នាំ ${y}`;
        if (subEl) subEl.textContent = `🔥 កត់ត្រាជាប់គ្នា ${ProApp.computeDailyStreak()} ថ្ងៃ`;

        const dayStats = {};
        const hidden = ProApp.state.hiddenAccounts || [];
        (ProApp.state.transactions || []).forEach(tx => {
            if (!tx || !tx.date || hidden.includes(tx.acc) || ProApp.isInternalMovement(tx)) return;
            const ds = tx.date.split('T')[0];
            if (!ds.startsWith(ymStr)) return;
            if (!dayStats[ds]) dayStats[ds] = { inc: 0, exp: 0, count: 0 };
            dayStats[ds].inc += ProApp.toUSD(tx.inc, tx.cur);
            dayStats[ds].exp += ProApp.toUSD(tx.exp, tx.cur);
            dayStats[ds].count++;
        });

        const firstDow = new Date(y, m, 1).getDay();
        const daysInMonth = new Date(y, m + 1, 0).getDate();
        const todayStr = ProApp.getLocalDateStr();
        const maxExp = Math.max(10, ...Object.values(dayStats).map(v => v.exp));
        let cells = '';
        for (let b = 0; b < firstDow; b++) cells += '<div></div>';
        for (let d = 1; d <= daysInMonth; d++) {
            const ds = `${ymStr}-${String(d).padStart(2, '0')}`;
            const st = dayStats[ds];
            let bgCls = 'bg-slate-100/80 dark:bg-white/5 text-slate-500 dark:text-slate-400';
            if (st) {
                if (st.exp === 0 && st.inc > 0) bgCls = 'bg-emerald-500/25 text-emerald-600 dark:text-emerald-300 border border-emerald-500/40';
                else if (st.exp > maxExp * 0.65) bgCls = 'bg-rose-500/30 text-rose-600 dark:text-rose-200 border border-rose-500/45';
                else if (st.exp > maxExp * 0.3) bgCls = 'bg-amber-500/25 text-amber-700 dark:text-amber-300 border border-amber-500/40';
                else bgCls = 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30';
            }
            const isSel = ProApp.calSelectedDate === ds;
            const isToday = todayStr === ds;
            cells += `<button type="button" onclick="ProApp.selectCalendarDay('${ds}')" class="cal-day-cell ${bgCls} ${isSel ? 'is-selected' : ''} ${isToday ? 'font-black' : 'font-bold'}">
                <span class="text-[11px] leading-none">${d}</span>
                ${st ? `<span class="text-[8px] font-mono opacity-90 leading-none">${st.exp > 0 ? '-' + Math.round(st.exp) + '$' : '+' + Math.round(st.inc) + '$'}</span>` : ''}
            </button>`;
        }
        const grid = document.getElementById('calHeatmapGrid');
        if (grid) grid.innerHTML = cells;
        if (ProApp.calSelectedDate) ProApp.renderCalendarDayDetails(ProApp.calSelectedDate);
    },
    selectCalendarDay: function(ds) {
        ProApp.calSelectedDate = ds;
        ProApp.renderCalendarHeatmap();
    },
    addTxForCalendarDay: function(ds) {
        ProApp.closeCalendarModal();
        ProApp.openSmartAddModal('form', ds);
    },
    renderCalendarDayDetails: function(ds) {
        const box = document.getElementById('calDayDetailsBox');
        if (!box) return;
        const rows = (ProApp.state.transactions || []).filter(t => t && t.date && t.date.split('T')[0] === ds);
        const addBtnHtml = `<button type="button" onclick="ProApp.vibrate(); ProApp.addTxForCalendarDay('${ProApp.escapeJsStr(ds)}')" class="px-2.5 py-1 rounded-xl theme-btn-primary text-[10px] font-extrabold cursor-pointer active:scale-95 shrink-0">+ កត់ត្រាថ្ងៃនេះ</button>`;
        if (!rows.length) {
            box.innerHTML = `<div class="flex items-center justify-between gap-2 py-1">
                <span class="text-xs font-bold text-slate-400">📅 ថ្ងៃ ${ds} មិនមានប្រតិបត្តិការទេ</span>
                ${addBtnHtml}
            </div>`;
            return;
        }
        let incU = 0, expU = 0;
        rows.forEach(t => { if (!ProApp.isInternalMovement(t)) { incU += ProApp.toUSD(t.inc, t.cur); expU += ProApp.toUSD(t.exp, t.cur); } });
        box.innerHTML = `
            <div class="flex items-center justify-between gap-2 border-b border-slate-200/70 dark:border-white/10 pb-2">
                <div class="min-w-0">
                    <span class="text-xs font-black">📅 ${ds} (${rows.length} ជួរ)</span>
                    <div class="text-[10px] font-mono font-bold"><span class="text-emerald-500">+$${incU.toFixed(2)}</span> / <span class="text-rose-500">-$${expU.toFixed(2)}</span></div>
                </div>
                ${addBtnHtml}
            </div>
            <div class="space-y-1.5 max-h-36 overflow-y-auto custom-scrollbar">
                ${rows.map(r => {
                    const isInc = r.inc > 0;
                    return `<button type="button" onclick="ProApp.vibrate(); ProApp.openMobileEditModal('${ProApp.escapeJsStr(r.id)}')" class="w-full text-left flex items-center justify-between text-[11px] py-1.5 px-1.5 rounded-lg hover:bg-slate-200/50 dark:hover:bg-white/5 border-b border-slate-200/40 dark:border-white/5 last:border-0 cursor-pointer">
                        <span class="truncate pr-2 font-bold">${ProApp.escapeHtml(r.cat)} <span class="opacity-65 font-normal">${ProApp.escapeHtml(r.desc || '')}</span></span>
                        <span class="font-mono font-black shrink-0 ${isInc ? 'text-emerald-500' : 'text-rose-500'}">${isInc ? '+' : '-'}${ProApp.formatMoney(isInc ? r.inc : r.exp, r.cur)}</span>
                    </button>`;
                }).join('')}
            </div>`;
    },

    extractTags: function(text) {
        if (!text) return [];
        const m = String(text).match(/#[ក-៿a-zA-Z0-9_]+/g);
        return m ? [...new Set(m.map(t => t.toLowerCase()))] : [];
    },
    renderTxTagsBar: function() {
        const bar = document.getElementById('txTagsFilterBar');
        const wrap = document.getElementById('txTagsChipsWrap');
        const clearBtn = document.getElementById('btnClearActiveTag');
        if (!bar || !wrap) return;
        const tagTotals = {};
        (ProApp.state.transactions || []).forEach(tx => {
            const tags = ProApp.extractTags((tx.desc || '') + ' ' + (tx.cat || ''));
            tags.forEach(tg => {
                if (!tagTotals[tg]) tagTotals[tg] = { count: 0, exp: 0, inc: 0 };
                tagTotals[tg].count++;
                if (!ProApp.isInternalMovement(tx)) {
                    tagTotals[tg].exp += ProApp.toUSD(tx.exp, tx.cur);
                    tagTotals[tg].inc += ProApp.toUSD(tx.inc, tx.cur);
                }
            });
        });
        const keys = Object.keys(tagTotals).sort((a, b) => tagTotals[b].count - tagTotals[a].count);
        if (!keys.length) {
            bar.classList.add('hidden');
            return;
        }
        bar.classList.remove('hidden');
        if (clearBtn) clearBtn.classList.toggle('hidden', !ProApp.activeTxTag);
        wrap.innerHTML = keys.map(tg => {
            const info = tagTotals[tg];
            const active = ProApp.activeTxTag === tg;
            const amtTxt = info.exp > 0 ? `-$${info.exp.toFixed(0)}` : `+$${info.inc.toFixed(0)}`;
            return `<button type="button" onclick="ProApp.selectTxTag('${ProApp.escapeJsStr(tg)}')" class="tx-tag-pill ${active ? 'is-active' : ''}">${ProApp.escapeHtml(tg)} <span class="opacity-75 font-mono text-[9.5px]">(${info.count} • ${amtTxt})</span></button>`;
        }).join('');
    },
    selectTxTag: function(tag) {
        ProApp.activeTxTag = (ProApp.activeTxTag === tag) ? '' : tag;
        if (ProApp.activeTxTag) {
            const periodSel = document.getElementById('filterDatePeriod');
            if (periodSel) periodSel.value = 'ALL';
        }
        ProApp.renderTable();
    },

    openAffordModal: function() {
        document.getElementById('affItemName').value = '';
        document.getElementById('affPrice').value = '';
        document.getElementById('btnAffCreateGoal')?.classList.add('hidden');
        document.getElementById('affResultCard').innerHTML = '<div class="text-xs text-slate-400 font-bold">បញ្ចូលតម្លៃខាងលើ ដើម្បីឱ្យប្រព័ន្ធវិភាគភ្លាមៗ ✨</div>';
        document.getElementById('affordModal')?.classList.remove('hidden');
        setTimeout(() => document.getElementById('affPrice')?.focus(), 180);
    },
    closeAffordModal: function() { document.getElementById('affordModal')?.classList.add('hidden'); },
    calculateAffordability: function() {
        const rawPrice = document.getElementById('affPrice')?.value || '';
        const cur = document.getElementById('affCur')?.value || 'USD';
        const box = document.getElementById('affResultCard');
        const goalBtn = document.getElementById('btnAffCreateGoal');
        if (!box) return;
        const parsed = ProApp.parseSmartAmount(rawPrice);
        const actualCur = parsed.hasCurrencyStr ? (parsed.isUSD ? 'USD' : 'KHR') : cur;
        const priceUSD = ProApp.toUSD(parsed.amount, actualCur);
        if (priceUSD <= 0) {
            goalBtn?.classList.add('hidden');
            box.innerHTML = '<div class="text-xs text-slate-400 font-bold">បញ្ចូលតម្លៃខាងលើ ដើម្បីឱ្យប្រព័ន្ធវិភាគភ្លាមៗ ✨</div>';
            return;
        }
        const hidden = ProApp.state.hiddenAccounts || [];
        let netUSD = 0, mInc = 0, mExp = 0;
        const curM = ProApp.getLocalMonthStr(0);
        (ProApp.state.transactions || []).forEach(tx => {
            if (hidden.includes(tx.acc)) return;
            netUSD += ProApp.toUSD(tx.inc, tx.cur) - ProApp.toUSD(tx.exp, tx.cur);
            if (tx.date && tx.date.startsWith(curM) && !ProApp.isInternalMovement(tx)) {
                mInc += ProApp.toUSD(tx.inc, tx.cur);
                mExp += ProApp.toUSD(tx.exp, tx.cur);
            }
        });
        let oweUSD = 0;
        (ProApp.state.debts || []).forEach(d => {
            if (!d.hidden && d.type !== 'LENT') oweUSD += ProApp.toUSD(Math.max(0, (Number(d.amount)||0) - (Number(d.paid)||0)), d.cur);
        });
        const trueCash = netUSD - oweUSD;
        const afterBuy = trueCash - priceUSD;
        const pctOfCash = trueCash > 0 ? Math.round((priceUSD / trueCash) * 100) : 999;
        const monthlySave = Math.max(10, mInc - mExp);
        const dailySave = monthlySave / 30;

        let verdictIcon = '🟢', verdictTitle = 'ទិញបានដោយសុវត្ថិភាព!', verdictCls = 'text-emerald-600 dark:text-emerald-400', advice = `ក្រោយទិញ អ្នកនៅសល់សមតុល្យសុទ្ធ ${ProApp.formatMoney(afterBuy, 'USD')} (ប្រើអស់តែ ${pctOfCash}% នៃប្រាក់សុទ្ធ)។`;
        if (afterBuy < 0) {
            const needUSD = Math.abs(afterBuy);
            const daysNeed = Math.ceil(needUSD / dailySave);
            verdictIcon = '🔴'; verdictTitle = 'មិនទាន់គួរទិញទេ! (ខ្វះសាច់ប្រាក់)'; verdictCls = 'text-rose-600 dark:text-rose-400';
            advice = `ខ្វះ ${ProApp.formatMoney(needUSD, 'USD')} ទៀត! តាមល្បឿនសន្សំខែនេះ អ្នកត្រូវសន្សំបន្ថែមប្រហែល <strong>${daysNeed} ថ្ងៃ</strong> (~${(daysNeed/30).toFixed(1)} ខែ) ទើបទិញបានស្រួល។`;
        } else if (pctOfCash > 35) {
            const recoverDays = Math.ceil(priceUSD / dailySave);
            verdictIcon = '🟡'; verdictTitle = 'ប្រយ័ត្ន! ប៉ះពាល់ថវិកាខែនេះ'; verdictCls = 'text-amber-600 dark:text-amber-400';
            advice = `តម្លៃនេះស្មើ <strong>${pctOfCash}%</strong> នៃសាច់ប្រាក់សុទ្ធរបស់អ្នក (សល់ ${ProApp.formatMoney(afterBuy, 'USD')})។ ត្រូវចំណាយពេលប្រហែល <strong>${recoverDays} ថ្ងៃ</strong> ដើម្បីសន្សំបំពេញវិញ។`;
        }
        goalBtn?.classList.remove('hidden');
        box.innerHTML = `
            <div class="text-3xl">${verdictIcon}</div>
            <div class="text-sm font-black ${verdictCls}">${verdictTitle}</div>
            <p class="text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">${advice}</p>
            <div class="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200/70 dark:border-white/10 text-[10.5px] font-mono">
                <div class="p-2 rounded-xl bg-white/70 dark:bg-black/20"><div class="text-slate-400 font-sans text-[9.5px]">សាច់ប្រាក់សុទ្ធពិត</div><strong>${ProApp.formatMoney(trueCash, 'USD')}</strong></div>
                <div class="p-2 rounded-xl bg-white/70 dark:bg-black/20"><div class="text-slate-400 font-sans text-[9.5px]">តម្លៃរបស់ (USD)</div><strong class="theme-accent-text">$${priceUSD.toFixed(2)}</strong></div>
            </div>`;
    },
    convertAffordToGoal: function() {
        const name = (document.getElementById('affItemName')?.value || '').trim() || 'គោលដៅទិញរបស់ថ្មី';
        const rawPrice = document.getElementById('affPrice')?.value || '';
        const cur = document.getElementById('affCur')?.value || 'USD';
        const parsed = ProApp.parseSmartAmount(rawPrice);
        if (parsed.amount <= 0) return;
        const finalCur = parsed.hasCurrencyStr ? (parsed.isUSD ? 'USD' : 'KHR') : cur;
        ProApp.state.goals.push({ id: ProApp.generateId(), name: '🎯 ' + name, target: parsed.amount, current: 0, cur: finalCur, linkedAcc: '', hidden: false });
        ProApp.saveGoalsToCloud();
        ProApp.updateDashboard();
        ProApp.closeAffordModal();
        ProApp.fireConfetti();
        ProApp.showToast(`🐖 បានបង្កើតគោលដៅសន្សំ «${name}» រួចរាល់!`, 'success');
    },

    openFlexCardModal: function() {
        ProApp.renderFlexCard();
        document.getElementById('flexCardModal')?.classList.remove('hidden');
    },
    closeFlexCardModal: function() { document.getElementById('flexCardModal')?.classList.add('hidden'); },
    renderFlexCard: function() {
        const t = ProApp.getThemeMeta(ProApp.state.themeStyle || 'default');
        const s = ProApp.getThemeSkinMeta(t.id);
        const hideMoney = !!document.getElementById('chkFlexHideMoney')?.checked;
        const curM = ProApp.getLocalMonthStr(0);
        const hidden = ProApp.state.hiddenAccounts || [];
        let inc = 0, exp = 0; const catMap = {};
        (ProApp.state.transactions || []).forEach(tx => {
            if (!tx.date || !tx.date.startsWith(curM) || hidden.includes(tx.acc) || ProApp.isInternalMovement(tx)) return;
            const iU = ProApp.toUSD(tx.inc, tx.cur);
            const eU = ProApp.toUSD(tx.exp, tx.cur);
            inc += iU; exp += eU;
            if (eU > 0 || iU > 0) {
                const canonCat = ProApp.resolveCanonicalCat(tx.cat);
                catMap[canonCat] = (catMap[canonCat] || 0) + eU - iU;
            }
        });
        const topCat = Object.entries(catMap).filter(([, v]) => v > 0.005).sort((a, b) => b[1] - a[1])[0]?.[0] || 'មិនទាន់មាន';
        const saveRate = inc > 0 ? Math.max(-99, Math.round(((inc - exp) / inc) * 100)) : 0;
        const xp = ProApp.computeTotalXp();
        const rank = ProApp.getRankProfile(xp, t.id);
        const streak = ProApp.computeDailyStreak();

        const avBox = document.getElementById('flexAvatarBox');
        const av = ProApp.state.appAvatar || '';
        if (avBox) {
            if (av.startsWith('data:image/')) avBox.innerHTML = `<img src="${av}" class="w-full h-full object-cover">`;
            else if (av.startsWith('emoji:')) avBox.innerHTML = `<span>${ProApp.escapeHtml(av.slice(6))}</span>`;
            else avBox.innerHTML = `<span>${t.icon}</span>`;
        }
        const emb = document.getElementById('flexEmblemBg');
        if (emb) emb.innerHTML = ProApp.getHeroEmblemSvg(s.emblem);
        const setT = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
        setT('flexAppTitle', ProApp.state.welcomeName || ProApp.state.appTitle || 'Pro Cloud Finance');
        setT('flexMonthLabel', `Monthly Flex • ${curM}`);
        setT('flexThemeBadge', `${t.icon} ${s.badge}`);
        setT('flexSaveRate', `${saveRate}%`);
        setT('flexRankVal', `Lv.${rank.level} • ${rank.title}`);
        setT('flexStreakVal', `🔥 ${streak} ថ្ងៃជាប់គ្នា • ${xp} XP`);
        setT('flexTopCat', topCat);
        document.getElementById('flexMoneyGrid')?.classList.toggle('hidden', hideMoney);
        setT('flexIncVal', '$' + inc.toFixed(2));
        setT('flexExpVal', '$' + exp.toFixed(2));
        setT('flexNetVal', (inc - exp >= 0 ? '+' : '') + '$' + (inc - exp).toFixed(2));
    },
    downloadFlexCard: async function() {
        const el = document.getElementById('flexCardExportArea');
        if (!el) return;
        const ok = await ProApp.ensureLib('html2canvas');
        if (!ok) return;
        ProApp.showToast('កំពុងបង្កើតរូបភាពកាតសង្ខេប...', 'info');
        window.html2canvas(el, { scale: 2, backgroundColor: null, logging: false }).then(canvas => {
            const link = document.createElement('a');
            link.download = `ProCloud_Flex_${ProApp.getLocalMonthStr(0)}.png`;
            link.href = canvas.toDataURL('image/png');
            link.click();
            ProApp.fireConfetti();
            ProApp.showToast('🪪 បានទាញយកកាតសង្ខេបជោគជ័យ!', 'success');
        }).catch(() => ProApp.showToast('មានបញ្ហាក្នុងការបង្កើតរូបភាព', 'error'));
    },

    openThemeStudioModal: function() {
        const fxChk = document.getElementById('chkThemeFxEnabled');
        if (fxChk) fxChk.checked = ProApp.state.themeFxEnabled !== false;
        const sndChk = document.getElementById('chkThemeSoundEnabled');
        if (sndChk) sndChk.checked = ProApp.state.themeSoundEnabled !== false;
        document.getElementById('tsCustomBgBanner')?.classList.toggle('hidden', !ProApp.state.bgImageUrl);
        // Pause heavy background canvases while scrolling 36 themes -> 120fps silky smooth!
        document.body.classList.add('ts-modal-open');
        ProApp.stopThemeFxEngine();
        ProApp.applyThemeMenuIcons(ProApp.state.themeStyle || 'default');
        ProApp.renderThemeStudio();
        document.getElementById('themeStudioModal')?.classList.remove('hidden');
    },
    closeThemeStudioModal: function() {
        document.getElementById('themeStudioModal')?.classList.add('hidden');
        document.body.classList.remove('ts-modal-open');
        requestAnimationFrame(() => {
            if (ProApp.state.themeFxEnabled !== false) {
                ProApp.startThemeFxEngine(ProApp.getThemeMeta(ProApp.state.themeStyle || 'default'));
            }
            if (ProApp.pendingDashRefresh) {
                ProApp.pendingDashRefresh = false;
                ProApp.updateDashboard();
            }
        });
    },
    setThemeStudioFilter: function(filterKey) {
        ProApp.themeStudioFilter = filterKey;
        ['all', 'studio', 'dark', 'light', 'anime'].forEach(k => {
            const btn = document.getElementById('tsTab-' + k);
            if (!btn) return;
            if (k === filterKey) {
                btn.className = 'px-2.5 py-2 rounded-xl text-[11px] font-extrabold cursor-pointer transition theme-btn-primary text-center';
            } else {
                btn.className = 'px-2.5 py-2 rounded-xl text-[11px] font-bold cursor-pointer transition bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 text-center';
            }
        });
        ProApp.renderThemeStudio();
    },
    pickRandomTheme: function() {
        const cur = ProApp.state.themeStyle || 'default';
        const pool = ProApp.themeCatalog.filter(t => t.id !== cur);
        const chosen = pool[Math.floor(Math.random() * pool.length)];
        if (chosen) {
            ProApp.setThemeStyle(chosen.id);
            ProApp.showToast(`${chosen.icon} ប្តូរទៅ Theme: ${chosen.name}`, 'success');
        }
    },
    updateActiveThemeStudioCard: function(themeId) {
        const activeLbl = document.getElementById('themeStudioActiveLabel');
        const curTheme = ProApp.getThemeMeta(themeId || 'default');
        if (activeLbl && curTheme) {
            activeLbl.textContent = ProApp.state.language === 'en'
                ? `Active: ${curTheme.icon} ${curTheme.name} • Tap to switch`
                : `កំពុងប្រើ៖ ${curTheme.icon} ${curTheme.name} • ចុចដើម្បីប្តូរភ្លាមៗ`;
        }
        const grid = document.getElementById('themeStudioGrid');
        if (!grid) return;
        grid.querySelectorAll('.theme-swatch-card.is-active').forEach(oldCard => {
            if (oldCard.dataset.themeId === curTheme.id) return;
            oldCard.classList.remove('is-active');
            const b = oldCard.querySelector('[data-ts-badge]');
            if (b) {
                b.className = 'px-1.5 py-0.5 rounded-md text-[8px] font-black tracking-wider bg-black/50 text-white';
                b.textContent = b.dataset.tagTxt || '';
            }
        });
        const newCard = grid.querySelector(`.theme-swatch-card[data-theme-id="${curTheme.id}"]`);
        if (newCard) {
            newCard.classList.add('is-active');
            const b = newCard.querySelector('[data-ts-badge]');
            if (b) {
                b.className = 'px-1.5 py-0.5 rounded-full text-[8px] font-black tracking-wider bg-emerald-500 text-white shadow-sm ring-1 ring-white/80 flex items-center gap-0.5';
                b.innerHTML = '<i class="fa-solid fa-check text-[7px]"></i> ACTIVE';
            }
        }
    },
    renderThemeStudio: function() {
        const grid = document.getElementById('themeStudioGrid');
        const activeLbl = document.getElementById('themeStudioActiveLabel');
        const curTheme = ProApp.getThemeMeta(ProApp.state.themeStyle || 'default');
        if (activeLbl && curTheme) {
            activeLbl.textContent = ProApp.state.language === 'en'
                ? `Active: ${curTheme.icon} ${curTheme.name} • Tap to switch`
                : `កំពុងប្រើ៖ ${curTheme.icon} ${curTheme.name} • ចុចដើម្បីប្តូរភ្លាមៗ`;
        }
        if (!grid) return;
        const f = ProApp.themeStudioFilter || 'all';
        const list = f === 'all' ? ProApp.themeCatalog : ProApp.themeCatalog.filter(t => t.group === f);
        grid.innerHTML = list.map(t => {
            const isActive = t.id === (ProApp.state.themeStyle || 'default');
            const fxInfo = ProApp.themeFxMap[t.id] || { label: '✨ Glow' };
            const tagTxt = t.group === 'studio' ? '3D STUDIO' : (t.group === 'anime' ? 'ANIME' : (t.isDark ? 'DARK VIP' : 'LIGHT'));
            const cardBg = t.isDark ? 'bg-zinc-900 text-white border-white/15' : 'bg-white text-slate-900 border-slate-200';
            return `
                <button type="button" data-theme-id="${t.id}" onclick="ProApp.vibrate(); ProApp.setThemeStyle('${t.id}')" class="theme-swatch-card ${isActive ? 'is-active' : ''} ${cardBg} border p-2 text-left cursor-pointer gap-2 shadow-sm">
                    <div class="swatch-preview-hero" style="background:${t.heroBg};">
                        <div class="absolute inset-0 pointer-events-none" style="background:radial-gradient(circle at 86% 18%, ${t.accent}88 0%, transparent 56%);"></div>
                        <div class="relative z-10 h-full p-2 flex flex-col justify-between">
                            <div class="flex items-center justify-between gap-1">
                                <span class="w-6 h-6 rounded-lg bg-black/45 flex items-center justify-center text-xs shadow-sm border border-white/20">${t.icon}</span>
                                ${isActive
                                    ? `<span data-ts-badge="1" data-tag-txt="${tagTxt}" class="px-1.5 py-0.5 rounded-full text-[8px] font-black tracking-wider bg-emerald-500 text-white shadow-sm ring-1 ring-white/80 flex items-center gap-0.5"><i class="fa-solid fa-check text-[7px]"></i> ACTIVE</span>`
                                    : `<span data-ts-badge="1" data-tag-txt="${tagTxt}" class="px-1.5 py-0.5 rounded-md text-[8px] font-black tracking-wider bg-black/50 text-white">${tagTxt}</span>`}
                            </div>
                            <div class="flex items-center justify-between gap-1">
                                <span class="px-1.5 py-0.5 rounded-md text-[8px] font-bold bg-black/35 text-white truncate">${ProApp.escapeHtml(fxInfo.label)}</span>
                                <span class="flex items-center gap-0.5 shrink-0">
                                    <span class="w-2.5 h-2.5 rounded-full border border-white/60" style="background:${t.swatches[1]}"></span>
                                    <span class="w-2.5 h-2.5 rounded-full border border-white/60" style="background:${t.swatches[2]}"></span>
                                </span>
                            </div>
                        </div>
                    </div>
                    <div class="px-1 pb-0.5 min-w-0">
                        <div class="text-[11px] font-black truncate leading-snug">${ProApp.escapeHtml(t.name)}</div>
                        <div class="text-[9.5px] opacity-75 truncate mt-0.5 font-medium">${ProApp.escapeHtml(t.sub)}</div>
                    </div>
                </button>`;
        }).join('');
    },
    updateThemeButtonsUI: function() {
        const curTheme = ProApp.getThemeMeta(ProApp.state.themeStyle || 'default');
        const pill = document.getElementById('activeThemePill');
        if (pill && curTheme) pill.textContent = `${curTheme.icon} ${curTheme.name}`;
        const quickGrid = document.getElementById('settingsQuickThemeGrid');
        if (quickGrid) {
            const quickIds = ['default', 'aba-dark', 'emerald-wealth', 'burgundy-velvet', 'anime-spyxfamily', 'anime-btth'];
            quickGrid.innerHTML = quickIds.map(id => {
                const t = ProApp.getThemeMeta(id);
                const isActive = t.id === curTheme.id;
                const cardBg = t.isDark ? 'bg-zinc-950 text-white border-zinc-700' : 'bg-white text-slate-900 border-slate-200';
                return `
                    <button type="button" onclick="ProApp.vibrate(); ProApp.setThemeStyle('${t.id}')" class="p-2 rounded-2xl border-2 ${cardBg} ${isActive ? 'ring-2 ring-blue-500 ring-offset-1 dark:ring-offset-zinc-900' : ''} text-[10px] font-extrabold flex flex-col items-center gap-1.5 shadow-sm transition active:scale-95 cursor-pointer">
                        <span class="w-full h-5 rounded-lg flex overflow-hidden border border-white/15">
                            <span class="flex-1" style="background:${t.swatches[0]}"></span>
                            <span class="flex-1" style="background:${t.swatches[1]}"></span>
                            <span class="flex-1" style="background:${t.swatches[2]}"></span>
                        </span>
                        <span class="truncate w-full text-center">${t.icon} ${ProApp.escapeHtml(t.name.split(' ')[0])}</span>
                    </button>`;
            }).join('');
        }
        document.querySelectorAll('.wiz-theme-btn[data-wiz-theme]').forEach(btn => {
            const isSel = btn.getAttribute('data-wiz-theme') === curTheme.id;
            btn.style.boxShadow = isSel ? '0 0 0 2.5px var(--t-accent), 0 8px 18px -6px var(--t-accent-soft)' : '';
            btn.style.borderColor = isSel ? 'var(--t-accent)' : '';
        });
        if (!document.getElementById('themeStudioModal')?.classList.contains('hidden')) {
            ProApp.updateActiveThemeStudioCard(curTheme.id);
        }
    },
    openCustomizeModal: function() {
        ProApp.switchSettingsTab('general');
        ProApp.applyV13StudioStyles();
        ProApp.updateThemeButtonsUI();
        ProApp.updateBiometricUI();
        ProApp.syncSettingsModalFields();
        ProApp.updateSyncUI();
        document.getElementById('customizeModal').classList.remove('hidden');
    },
    closeCustomizeModal: function() {
        document.getElementById('customizeModal').classList.add('hidden');
    },
    handleLocalBgUpload: function(event) {
        const file = event.target.files[0]; if (!file) return;
        const reader = new FileReader();
        reader.onload = function(e) {
            const img = new Image();
            img.onload = function() {
                const maxDim = 960;
                let w = img.width, h = img.height;
                if (w > maxDim || h > maxDim) {
                    const ratio = Math.min(maxDim / w, maxDim / h);
                    w = Math.round(w * ratio); h = Math.round(h * ratio);
                }
                const canvas = document.createElement('canvas');
                canvas.width = w; canvas.height = h;
                canvas.getContext('2d').drawImage(img, 0, 0, w, h);
                ProApp.state.bgImageUrl = canvas.toDataURL('image/jpeg', 0.68);
                document.getElementById('cfgBgImageUrl').value = '';
                ProApp.applyUiConfig(); ProApp.saveAppearanceToLocal();
                ProApp.showToast('✅ បានរក្សាទុករូប Background ក្នុងម៉ាស៊ីនរួចរាល់!', 'success');
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    },
    clearBgImage: function() {
        document.getElementById('cfgBgImageUrl').value = '';
        document.getElementById('cfgBgFileInput').value = '';
        ProApp.state.bgImageUrl = '';
        ProApp.applyUiConfig();
        ProApp.saveAppearanceToLocal();
        ProApp.showToast('បានលុបរូបភាពផ្ទៃខាងក្រោយ', 'info');
    },
    saveUiCustomizations: function() {
        try {
            const titleInp = document.getElementById('cfgAppTitle');
            const subInp = document.getElementById('cfgAppSubtitle');
            if (titleInp) ProApp.state.appTitle = titleInp.value.trim() || 'ប្រព័ន្ធគ្រប់គ្រងហិរញ្ញវត្ថុ Pro Cloud';
            if (subInp) ProApp.state.appSubtitle = subInp.value.trim() || 'ទិន្នន័យ Sync ស្វ័យប្រវត្តិ ☁️';
            const wNameEl = document.getElementById('cfgWelcomeName');
            if (wNameEl) ProApp.state.welcomeName = wNameEl.value.trim();
            const wEnEl = document.getElementById('cfgWelcomeEnabled');
            if (wEnEl) ProApp.state.welcomeEnabled = !!wEnEl.checked;
            const chkFlip = document.getElementById('chkFlipClock');
            if (chkFlip) ProApp.state.showFlipClock = !!chkFlip.checked;
            const urlVal = document.getElementById('cfgBgImageUrl')?.value.trim() || '';
            if (urlVal) ProApp.state.bgImageUrl = urlVal;
            if (document.getElementById('cfgTgToken')) ProApp.state.tgBotToken = document.getElementById('cfgTgToken').value.trim();
            if (document.getElementById('cfgTgChatId')) ProApp.state.tgChatId = document.getElementById('cfgTgChatId').value.trim();
            if (document.getElementById('cfgTgAuto')) ProApp.state.tgAutoNotify = document.getElementById('cfgTgAuto').checked;
            ProApp.applyUiConfig({ skipDashboard: true, skipFx: true });
            ProApp.saveUiConfigToCloud(true);
        } catch (err) {
            console.error('saveUiCustomizations error:', err);
        } finally {
            ProApp.closeAvatarCropperModal();
            ProApp.closeThemeStudioModal();
            ProApp.closeCustomizeModal();
            ProApp.showToast('✅ បានរក្សាទុកការកំណត់រួចរាល់!', 'success');
            requestAnimationFrame(() => ProApp.updateDashboard());
        }
    },
    pendingDashRefresh: false,
    setThemeStyle: function(theme) {
        ProApp.state.themeStyle = theme;
        ProApp.state.customHueColor = '';
        const inOverlay = ProApp.hasOpenSettingsOverlay();
        const inTsModal = !document.getElementById('themeStudioModal')?.classList.contains('hidden');
        ProApp.applyUiConfig({ skipDashboard: inOverlay, skipFx: inTsModal, skipOrder: inTsModal });
        if (inOverlay) ProApp.pendingDashRefresh = true;
        ProApp.triggerThemeActivationEffect(theme, inTsModal);
        ProApp.saveAppearanceToLocal();
    },
    dashboardSectionsMeta: {
        'sec-accounts': { label: 'សមតុល្យគណនី', icon: 'fa-credit-card', color: 'bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400' },
        'sec-goals':    { label: 'គោលដៅសន្សំប្រាក់', icon: 'fa-piggy-bank', color: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400' },
        'sec-budgets':  { label: 'ថវិកាចំណាយ', icon: 'fa-bullseye', color: 'bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400' },
        'sec-debts':    { label: 'បំណុល (ខ្ចី/ជំពាក់)', icon: 'fa-hand-holding-dollar', color: 'bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-400' },
        'sec-charts':   { label: 'ក្រាហ្វវិភាគ', icon: 'fa-chart-simple', color: 'bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400' }
    },
    getNormalizedDashboardOrder: function() {
        const defaults = ['sec-accounts', 'sec-goals', 'sec-budgets', 'sec-debts', 'sec-charts'];
        const cur = Array.isArray(ProApp.state.dashboardOrder) ? ProApp.state.dashboardOrder.filter(id => defaults.includes(id)) : [];
        defaults.forEach(id => { if (!cur.includes(id)) cur.push(id); });
        ProApp.state.dashboardOrder = cur;
        return cur;
    },
    applyDashboardOrderAndCollapse: function() {
        const container = document.getElementById('view-dashboard');
        const order = ProApp.getNormalizedDashboardOrder();
        if (container) {
            order.forEach(secId => {
                const secEl = document.getElementById(secId);
                if (secEl) container.appendChild(secEl);
            });
        }
        const collapsed = ProApp.state.collapsedSections || {};
        order.forEach(secId => {
            const isCol = !!collapsed[secId];
            const bodyEl = document.getElementById('secBody-' + secId);
            const iconEl = document.getElementById('collapseIcon-' + secId);
            if (bodyEl) bodyEl.classList.toggle('hidden', isCol);
            if (iconEl) iconEl.style.transform = isCol ? 'rotate(-90deg)' : 'rotate(0deg)';
            if (secId === 'sec-goals') {
                document.getElementById('goalsHeaderRow')?.classList.toggle('mb-0', isCol);
                document.getElementById('goalsHeaderRow')?.classList.toggle('mb-4', !isCol && ProApp.state.goals.length > 0);
            }
            if (secId === 'sec-budgets') {
                document.getElementById('budgetsHeaderRow')?.classList.toggle('mb-0', isCol);
                document.getElementById('budgetsHeaderRow')?.classList.toggle('mb-4', !isCol && ProApp.state.budgets.length > 0);
            }
            if (secId === 'sec-debts') {
                document.getElementById('debtsHeaderRow')?.classList.toggle('mb-0', isCol);
                document.getElementById('debtsHeaderRow')?.classList.toggle('mb-4', !isCol && (ProApp.state.debts || []).length > 0);
            }
        });
    },
    toggleCollapseSection: function(secId) {
        if (!ProApp.state.collapsedSections) ProApp.state.collapsedSections = {};
        ProApp.state.collapsedSections[secId] = !ProApp.state.collapsedSections[secId];
        ProApp.applyDashboardOrderAndCollapse();
        ProApp.saveAppearanceToLocal();
    },
    moveDashboardSection: function(idx, dir) {
        const order = ProApp.getNormalizedDashboardOrder();
        const n = idx + dir;
        if (n < 0 || n >= order.length) return;
        [order[idx], order[n]] = [order[n], order[idx]];
        ProApp.state.dashboardOrder = order;
        ProApp.applyDashboardOrderAndCollapse();
        ProApp.renderDashboardSectionsConfig();
        ProApp.saveAppearanceToLocal();
    },
    renderDashboardSectionsConfig: function() {
        const listEl = document.getElementById('dashboardSectionsConfigList');
        if (!listEl) return;
        const order = ProApp.getNormalizedDashboardOrder();
        const vis = ProApp.state.visibleSections || {};
        listEl.innerHTML = order.map((secId, idx) => {
            const meta = ProApp.dashboardSectionsMeta[secId];
            if (!meta) return '';
            const isChecked = vis[secId] !== false;
            return `
                <div class="flex items-center justify-between px-3 py-2.5 hover:bg-white/60 dark:hover:bg-white/5 transition gap-2">
                    <div class="flex items-center gap-2 min-w-0 flex-1">
                        <div class="flex flex-col gap-0.5 shrink-0">
                            <button type="button" onclick="ProApp.vibrate(); ProApp.moveDashboardSection(${idx}, -1)" ${idx === 0 ? 'disabled class="opacity-25 text-slate-400 px-1 py-0.5 leading-none"' : 'class="text-blue-600 dark:text-amber-400 hover:bg-blue-50 dark:hover:bg-white/10 rounded px-1 py-0.5 leading-none cursor-pointer"'} title="រំកិលឡើងលើ"><i class="fa-solid fa-chevron-up text-[9px]"></i></button>
                            <button type="button" onclick="ProApp.vibrate(); ProApp.moveDashboardSection(${idx}, 1)" ${idx === order.length - 1 ? 'disabled class="opacity-25 text-slate-400 px-1 py-0.5 leading-none"' : 'class="text-blue-600 dark:text-amber-400 hover:bg-blue-50 dark:hover:bg-white/10 rounded px-1 py-0.5 leading-none cursor-pointer"'} title="រំកិលចុះក្រោម"><i class="fa-solid fa-chevron-down text-[9px]"></i></button>
                        </div>
                        <label for="chkDash-${secId}" class="flex items-center gap-2 min-w-0 flex-1 cursor-pointer select-none">
                            <span class="w-7 h-7 rounded-lg ${meta.color} flex items-center justify-center text-xs shrink-0"><i class="fa-solid ${meta.icon}"></i></span>
                            <span class="text-xs font-bold truncate">${meta.label}</span>
                        </label>
                    </div>
                    <label class="ios-switch"><input type="checkbox" id="chkDash-${secId}" ${isChecked ? 'checked' : ''} onchange="ProApp.vibrate(); ProApp.toggleSection('${secId}', this.checked)"><span class="ios-slider"></span></label>
                </div>`;
        }).join('');
    },
    toggleSection: function(secId, isVisible) {
        if (!ProApp.state.visibleSections) ProApp.state.visibleSections = {};
        ProApp.state.visibleSections[secId] = !!isVisible;
        const el = document.getElementById(secId);
        if (el) el.classList.toggle('hidden', !isVisible);
        ProApp.saveAppearanceToLocal();
    },
    applyUiConfig: function(opts = {}) {
        const titleEl = document.getElementById('displayAppTitle');
        const subTitleEl = document.getElementById('displayAppSubtitle');
        if (titleEl) titleEl.textContent = ProApp.state.appTitle;
        if (subTitleEl) subTitleEl.textContent = ProApp.state.appSubtitle;
        const body = document.getElementById('appBody');
        const hero = document.getElementById('heroCard');
        const root = document.documentElement;
        const t = ProApp.getThemeMeta(ProApp.state.themeStyle || 'default');

        // Inject all CSS variables for active Luxury / Anime theme
        root.style.setProperty('--t-bg', t.bodyBg);
        root.style.setProperty('--t-bg-grad', t.bodyGrad);
        root.style.setProperty('--t-hero-bg', t.heroBg);
        root.style.setProperty('--t-hero-border', t.heroBorder);
        root.style.setProperty('--t-hero-glow', t.heroGlow);
        root.style.setProperty('--t-panel-bg', t.panelBg);
        root.style.setProperty('--t-panel-border', t.panelBorder);
        root.style.setProperty('--t-modal-bg', t.modalBg);
        root.style.setProperty('--t-accent', t.accent);
        root.style.setProperty('--t-accent-2', t.accent2);
        root.style.setProperty('--t-accent-soft', t.accentSoft);
        root.style.setProperty('--t-fab-bg', t.fabBg);
        root.style.setProperty('--t-fab-shadow', t.fabShadow);
        root.style.setProperty('--t-fab-ring', t.isDark ? t.bodyBg : '#ffffff');
        root.style.setProperty('--t-insight-bg', t.insightBg);
        root.style.setProperty('--t-nav-bg', t.navBg);

        const metaTheme = document.querySelector('meta[name="theme-color"]');
        if (metaTheme) metaTheme.setAttribute('content', t.metaColor);

        const patEl = document.getElementById('heroPatternOverlay');
        if (patEl) patEl.style.backgroundImage = ProApp.getThemePatternUri(t.pattern);

        const skinMeta = ProApp.getThemeSkinMeta(t.id);
        const keepTsOpen = body.classList.contains('ts-modal-open');
        body.className = "text-slate-800 antialiased min-h-screen pt-safe";
        if (t.isDark) body.classList.add('theme-dark', 'dark');
        if (skinMeta && skinMeta.skin) body.classList.add('skin-' + skinMeta.skin);
        if (ProApp.state.themeFxEnabled === false) body.classList.add('fx-disabled');
        if (keepTsOpen) body.classList.add('ts-modal-open');

        // Morph Hero Emblem Watermark, Signature Badge, and Center Quick-Add FAB Icon!
        const embEl = document.getElementById('heroEmblemLayer');
        if (embEl) embEl.innerHTML = ProApp.getHeroEmblemSvg(skinMeta.emblem);
        const badgeIcon = document.getElementById('heroThemeBadgeIcon');
        const badgeText = document.getElementById('heroThemeBadgeText');
        if (badgeIcon) badgeIcon.textContent = t.icon;
        if (badgeText) badgeText.textContent = skinMeta.badge || t.name;
        const fabIcon = document.getElementById('fabDockIcon');
        if (fabIcon) {
            fabIcon.innerHTML = (t.id === 'default')
                ? '<i class="fa-solid fa-bolt"></i>'
                : `<span class="text-[21px] leading-none drop-shadow">${skinMeta.fab || t.icon}</span>`;
        }
        ProApp.applyAvatarUI();
        ProApp.applyV13StudioStyles();
        ProApp.applyThemeMenuIcons(t.id);
        ProApp.applyThemedPinLock();
        ProApp.updateHeaderSoundUI();
        ProApp.updateXpAndStreakUI();
        ProApp.initTouchBurstEngine();
        if (ProApp.state.bgImageUrl) {
            body.classList.add('has-custom-bg');
            body.style.backgroundImage = `url('${ProApp.state.bgImageUrl}')`;
        } else {
            body.classList.remove('has-custom-bg');
            body.style.backgroundImage = '';
        }
        document.getElementById('tsCustomBgBanner')?.classList.toggle('hidden', !ProApp.state.bgImageUrl);
        if (hero) {
            hero.className = "bg-gradient-to-b from-blue-700 to-blue-900 rounded-b-[2rem] shadow-lg px-4 sm:px-5 pb-6 text-white relative overflow-hidden pt-4 z-10 pt-safe transition-colors duration-300";
        }
        if (!opts.skipFx) ProApp.startThemeFxEngine(t);

        const allVis = Object.assign({ 'smartInsightContainer': true, 'servicesGridCard': true, 'sec-accounts': true, 'sec-goals': true, 'sec-budgets': true, 'sec-debts': true, 'sec-charts': true }, ProApp.state.visibleSections || {});
        ProApp.state.visibleSections = allVis;
        Object.keys(allVis).forEach(secId => {
            const secEl = document.getElementById(secId);
            if (secEl) secEl.classList.toggle('hidden', allVis[secId] === false);
        });
        if (!opts.skipOrder) ProApp.applyDashboardOrderAndCollapse();
        const eyeCls = ProApp.state.hideAmounts ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye';
        const eyeIcon = document.getElementById('eyeIcon');
        const compactEye = document.getElementById('compactEyeIcon');
        if (eyeIcon) eyeIcon.className = eyeCls + ' text-[14px]';
        if (compactEye) compactEye.className = eyeCls + ' text-xs';
        ProApp.updateThemeButtonsUI();
        if (!opts.skipDashboard) ProApp.updateDashboard();
    },
    saveAppearanceToLocal: function() {
        // 📱 Appearance & Device UI stay 100% local on this device (0ms, zero Cloud conflict!)
        ProApp.saveUiConfigToLocal();
    },
    saveUiConfigToLocal: function() {
        const payload = ProApp.buildLocalUiPayload();
        try {
            localStorage.setItem('finance_ui_config', JSON.stringify(payload));
        } catch (e) {
            // QuotaExceededError fallback: strip heavy Base64 background/avatar from localStorage copy only (all settings still saved!)
            try {
                const slim = { ...payload };
                if (String(slim.bgImageUrl || '').startsWith('data:')) slim.bgImageUrl = '';
                localStorage.setItem('finance_ui_config', JSON.stringify(slim));
            } catch (e2) {
                try {
                    const ultraSlim = { ...payload, bgImageUrl: '', appAvatar: '' };
                    localStorage.setItem('finance_ui_config', JSON.stringify(ultraSlim));
                } catch (e3) { console.warn('saveUiConfigToLocal fallback failed:', e3); }
            }
        }
    },
    hasOpenSettingsOverlay: function() {
        return ['customizeModal', 'themeStudioModal', 'avatarCropperModal', 'setupWizardModal'].some(id => {
            const el = document.getElementById(id);
            return el && !el.classList.contains('hidden');
        });
    },
    hasAnyActiveOverlay: function() {
        if (!document.getElementById('v13SidebarBackdrop')?.classList.contains('hidden')) return true;
        return !!document.querySelector('.modal-overlay:not(.hidden)');
    },
    saveUiConfigToCloud: function(immediate = false) {
        const nowTs = Date.now();
        ProApp.state.uiUpdatedAt = Math.max((Number(ProApp.state.uiUpdatedAt) || 0) + 1, nowTs);
        ProApp.uiWriteLockUntil = nowTs + 6000;
        ProApp.saveUiConfigToLocal();
        if (ProApp.uiCloudSyncTimer) clearTimeout(ProApp.uiCloudSyncTimer);
        const pushNow = () => {
            ProApp.uiCloudSyncTimer = null;
            ProApp.uiWriteLockUntil = Date.now() + 5000;
            ProApp.writeCloudNode('uiConfig', ProApp.buildUiConfigPayload());
        };
        if (immediate) pushNow();
        else ProApp.uiCloudSyncTimer = setTimeout(pushNow, 220);
    },
});
