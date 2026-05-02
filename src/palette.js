/**
 * 配色方案生成模块
 * Color Palette Generator Module
 */

class PaletteGenerator {
    constructor(options = {}) {
        this.options = {
            defaultCount: 5,
            maxCount: 7,
            minCount: 3,
            ...options
        };

        // 预设配色方案库
        this.presets = {
            modern: {
                primary: ['#2563EB', '#3B82F6', '#60A5FA'],
                neutral: ['#1F2937', '#4B5563', '#9CA3AF', '#F3F4F6'],
                accent: ['#10B981', '#F59E0B']
            },
            classic: {
                primary: ['#1E3A5F', '#2C5282', '#4299E1'],
                neutral: ['#2D3748', '#4A5568', '#718096', '#E2E8F0'],
                accent: ['#C05621', '#9C4221']
            },
            vibrant: {
                primary: ['#E53E3E', '#ED8936', '#ECC94B'],
                neutral: ['#1A202C', '#2D3748', '#4A5568', '#F7FAFC'],
                accent: ['#48BB78', '#38B2AC']
            },
            minimal: {
                primary: ['#18181B', '#3F3F46', '#71717A'],
                neutral: ['#FAFAFA', '#F4F4F5', '#E4E4E7', '#D4D4D8'],
                accent: ['#2563EB']
            }
        };

        // 情感色彩映射
        this.moodColors = {
            professional: ['#1E3A5F', '#2C5282', '#4299E1', '#63B3ED', '#90CDF4'],
            playful: ['#F56565', '#ED8936', '#ECC94B', '#48BB78', '#38B2AC'],
            calm: ['#4299E1', '#63B3ED', '#90CDF4', '#BEE3F8', '#EBF8FF'],
            energetic: ['#E53E3E', '#DD6B20', '#D69E2E', '#38A169', '#319795']
        };

        // 行业配色参考
        this.industryPalettes = {
            tech: { base: '#2563EB', style: 'modern' },
            finance: { base: '#1E3A5F', style: 'classic' },
            healthcare: { base: '#38A169', style: 'calm' },
            education: { base: '#D69E2E', style: 'playful' },
            retail: { base: '#E53E3E', style: 'vibrant' }
        };
    }

    /**
     * 生成配色方案
     * @param {Object} options - 配色选项
     * @returns {Promise<Object>} 配色方案
     */
    async generate(options) {
        const {
            style = 'modern',
            mood = 'professional',
            industry,
            count = this.options.defaultCount,
            baseColor,
            accessibility = true
        } = options;

        // 验证颜色数量
        const validCount = Math.max(this.options.minCount, 
                          Math.min(this.options.maxCount, count));

        // 生成基础调色板
        let palette = this._generateBasePalette(style, mood, industry, baseColor);

        // 扩展到指定数量
        palette = this._expandPalette(palette, validCount);

        // 生成完整方案
        const scheme = {
            primary: palette.slice(0, Math.ceil(validCount / 2)),
            secondary: palette.slice(Math.ceil(validCount / 2)),
            accent: this._generateAccentColors(palette),
            neutral: this._generateNeutralColors(style)
        };

        // 计算对比度
        const contrastRatios = this._calculateContrastRatios(scheme);

        // 生成使用指南
        const guidelines = this._generateGuidelines(scheme, style, mood);

        // 无障碍检查
        let accessibilityReport = null;
        if (accessibility) {
            accessibilityReport = this._checkAccessibility(scheme);
        }

        return {
            style,
            mood,
            industry,
            palette: scheme,
            colors: palette,
            contrastRatios,
            guidelines,
            accessibility: accessibilityReport,
            cssVariables: this._generateCSSVariables(scheme),
            tailwindConfig: this._generateTailwindConfig(scheme),
            timestamp: new Date().toISOString()
        };
    }

    /**
     * 生成基础调色板
     */
    _generateBasePalette(style, mood, industry, baseColor) {
        let palette = [];

        // 如果提供了基础颜色
        if (baseColor) {
            palette = this._generateVariations(baseColor, 5);
        } else {
            // 使用预设
            const preset = this.presets[style] || this.presets.modern;
            palette = [...preset.primary];

            // 融入情感色彩
            const moodPalette = this.moodColors[mood] || this.moodColors.professional;
            palette = [...new Set([...palette, ...moodPalette.slice(0, 2)])];

            // 考虑行业特点
            if (industry && this.industryPalettes[industry]) {
                const industryColor = this.industryPalettes[industry].base;
                palette.unshift(industryColor);
            }
        }

        return palette;
    }

    /**
     * 扩展调色板
     */
    _expandPalette(palette, count) {
        if (palette.length >= count) {
            return palette.slice(0, count);
        }

        // 生成中间色
        const expanded = [...palette];
        while (expanded.length < count) {
            const index = Math.floor(expanded.length / 2);
            const newColor = this._generateIntermediateColor(
                expanded[index],
                expanded[index + 1] || expanded[0]
            );
            expanded.splice(index + 1, 0, newColor);
        }

        return expanded;
    }

    /**
     * 生成中间色
     */
    _generateIntermediateColor(color1, color2) {
        const rgb1 = this._hexToRgb(color1);
        const rgb2 = this._hexToRgb(color2);

        const r = Math.round((rgb1.r + rgb2.r) / 2);
        const g = Math.round((rgb1.g + rgb2.g) / 2);
        const b = Math.round((rgb1.b + rgb2.b) / 2);

        return this._rgbToHex(r, g, b);
    }

    /**
     * 生成颜色变体
     */
    _generateVariations(baseColor, count) {
        const variations = [];
        const hsl = this._hexToHsl(baseColor);

        for (let i = 0; i < count; i++) {
            const lightness = 30 + (i * 10);
            variations.push(this._hslToHex(hsl.h, hsl.s, lightness));
        }

        return variations;
    }

    /**
     * 生成强调色
     */
    _generateAccentColors(palette) {
        const accentColors = [];
        const complementary = this._getComplementaryColor(palette[0]);
        accentColors.push(complementary);
        return accentColors;
    }

    /**
     * 生成中性色
     */
    _generateNeutralColors(style) {
        const neutrals = {
            modern: ['#1F2937', '#374151', '#6B7280', '#9CA3AF', '#D1D5DB', '#F3F4F6'],
            classic: ['#1A202C', '#2D3748', '#4A5568', '#718096', '#A0AEC0', '#E2E8F0'],
            vibrant: ['#18181B', '#27272A', '#3F3F46', '#52525B', '#71717A', '#FAFAFA'],
            minimal: ['#09090B', '#18181B', '#27272A', '#3F3F46', '#52525B', '#FAFAFA']
        };

        return neutrals[style] || neutrals.modern;
    }

    /**
     * 计算对比度比率
     */
    _calculateContrastRatios(scheme) {
        const ratios = {};
        const white = '#FFFFFF';
        const black = '#000000';

        scheme.primary.forEach((color, index) => {
            ratios[`primary-${index + 1}`] = {
                onWhite: this._getContrastRatio(color, white),
                onBlack: this._getContrastRatio(color, black)
            };
        });

        return ratios;
    }

    /**
     * 生成使用指南
     */
    _generateGuidelines(scheme, style, mood) {
        return {
            primary: '用于主要按钮、重要标题、品牌标识',
            secondary: '用于次要按钮、图标、辅助信息',
            accent: '用于强调元素、悬停状态、特殊提示',
            neutral: '用于文本、背景、边框、分割线',
            combinations: [
                { background: scheme.neutral[5], text: scheme.neutral[0], usage: '主要文本' },
                { background: scheme.primary[0], text: '#FFFFFF', usage: '主要按钮' }
            ],
            tips: [
                '确保文本与背景的对比度至少为4.5:1',
                '避免同时使用过多强调色',
                '保持颜色使用的一致性'
            ]
        };
    }

    /**
     * 无障碍检查
     */
    _checkAccessibility(scheme) {
        const issues = [];
        const wcagAA = 4.5;
        const wcagAAA = 7;

        // 检查主色在白色背景上的对比度
        scheme.primary.forEach((color, index) => {
            const ratio = this._getContrastRatio(color, '#FFFFFF');
            if (ratio < wcagAA) {
                issues.push(`主色 ${index + 1} 在白色背景上的对比度不足 (当前: ${ratio.toFixed(2)}:1)`);
            }
        });

        return {
            wcagAACompliant: issues.length === 0,
            issues,
            recommendations: issues.length > 0 ? 
                ['考虑调整颜色亮度以提高对比度', '使用较深的颜色变体用于文本'] : []
        };
    }

    /**
     * 生成CSS变量
     */
    _generateCSSVariables(scheme) {
        let css = ':root {\n';
        
        scheme.primary.forEach((color, i) => {
            css += `  --color-primary-${i + 1}: ${color};\n`;
        });
        
        scheme.secondary.forEach((color, i) => {
            css += `  --color-secondary-${i + 1}: ${color};\n`;
        });
        
        scheme.accent.forEach((color, i) => {
            css += `  --color-accent-${i + 1}: ${color};\n`;
        });
        
        scheme.neutral.forEach((color, i) => {
            css += `  --color-neutral-${i + 1}: ${color};\n`;
        });
        
        css += '}';
        return css;
    }

    /**
     * 生成Tailwind配置
     */
    _generateTailwindConfig(scheme) {
        return {
            theme: {
                extend: {
                    colors: {
                        primary: scheme.primary.reduce((acc, color, i) => {
                            acc[i + 1] = color;
                            return acc;
                        }, {}),
                        secondary: scheme.secondary.reduce((acc, color, i) => {
                            acc[i + 1] = color;
                            return acc;
                        }, {}),
                        accent: scheme.accent.reduce((acc, color, i) => {
                            acc[i + 1] = color;
                            return acc;
                        }, {})
                    }
                }
            }
        };
    }

    // 辅助方法
    _hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : { r: 0, g: 0, b: 0 };
    }

    _rgbToHex(r, g, b) {
        return '#' + [r, g, b].map(x => {
            const hex = x.toString(16);
            return hex.length === 1 ? '0' + hex : hex;
        }).join('');
    }

    _hexToHsl(hex) {
        const rgb = this._hexToRgb(hex);
        const r = rgb.r / 255;
        const g = rgb.g / 255;
        const b = rgb.b / 255;

        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        let h, s, l = (max + min) / 2;

        if (max === min) {
            h = s = 0;
        } else {
            const d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            switch (max) {
                case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
                case g: h = ((b - r) / d + 2) / 6; break;
                case b: h = ((r - g) / d + 4) / 6; break;
            }
        }

        return { h: h * 360, s: s * 100, l: l * 100 };
    }

    _hslToHex(h, s, l) {
        s /= 100;
        l /= 100;

        const c = (1 - Math.abs(2 * l - 1)) * s;
        const x = c * (1 - Math.abs((h / 60) % 2 - 1));
        const m = l - c / 2;
        let r, g, b;

        if (h < 60) { r = c; g = x; b = 0; }
        else if (h < 120) { r = x; g = c; b = 0; }
        else if (h < 180) { r = 0; g = c; b = x; }
        else if (h < 240) { r = 0; g = x; b = c; }
        else if (h < 300) { r = x; g = 0; b = c; }
        else { r = c; g = 0; b = x; }

        return this._rgbToHex(
            Math.round((r + m) * 255),
            Math.round((g + m) * 255),
            Math.round((b + m) * 255)
        );
    }

    _getComplementaryColor(hex) {
        const hsl = this._hexToHsl(hex);
        return this._hslToHex((hsl.h + 180) % 360, hsl.s, hsl.l);
    }

    _getContrastRatio(color1, color2) {
        const luminance1 = this._getLuminance(color1);
        const luminance2 = this._getLuminance(color2);
        const lighter = Math.max(luminance1, luminance2);
        const darker = Math.min(luminance1, luminance2);
        return (lighter + 0.05) / (darker + 0.05);
    }

    _getLuminance(hex) {
        const rgb = this._hexToRgb(hex);
        const [r, g, b] = [rgb.r, rgb.g, rgb.b].map(v => {
            v /= 255;
            return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
        });
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    }
}

module.exports = PaletteGenerator;