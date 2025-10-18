/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native'

const tintColorLight = '#3B82F6' // Blue-500
const tintColorDark = '#60A5FA' // Blue-400

export const Colors = {
	light: {
		text: '#0F172A', // Slate-900
		background: '#FFFFFF',
		tint: tintColorLight,
		icon: '#6B7280', // Gray-500
		tabIconDefault: '#9CA3AF', // Gray-400
		tabIconSelected: tintColorLight,
		// Additional colors for better UI
		primary: '#3B82F6', // Blue-500
		secondary: '#10B981', // Emerald-500
		success: '#10B981', // Emerald-500
		warning: '#F59E0B', // Amber-500
		error: '#EF4444', // Red-500
		surface: '#F8FAFC', // Slate-50
		surfaceVariant: '#F1F5F9', // Slate-100
		border: '#E2E8F0', // Slate-200
		muted: '#64748B', // Slate-500
		accent: '#8B5CF6', // Violet-500
	},
	dark: {
		text: '#F8FAFC', // Slate-50
		background: '#0F172A', // Slate-900
		tint: tintColorDark,
		icon: '#94A3B8', // Slate-400
		tabIconDefault: '#64748B', // Slate-500
		tabIconSelected: tintColorDark,
		// Additional colors for better UI
		primary: '#60A5FA', // Blue-400
		secondary: '#34D399', // Emerald-400
		success: '#34D399', // Emerald-400
		warning: '#FBBF24', // Amber-400
		error: '#F87171', // Red-400
		surface: '#1E293B', // Slate-800
		surfaceVariant: '#334155', // Slate-700
		border: '#475569', // Slate-600
		muted: '#94A3B8', // Slate-400
		accent: '#A78BFA', // Violet-400
	},
}

export const Fonts = Platform.select({
	ios: {
		/** iOS `UIFontDescriptorSystemDesignDefault` */
		sans: 'system-ui',
		/** iOS `UIFontDescriptorSystemDesignSerif` */
		serif: 'ui-serif',
		/** iOS `UIFontDescriptorSystemDesignRounded` */
		rounded: 'ui-rounded',
		/** iOS `UIFontDescriptorSystemDesignMonospaced` */
		mono: 'ui-monospace',
		/** Uzbek-friendly font */
		uzbek: 'system-ui',
	},
	default: {
		sans: 'normal',
		serif: 'serif',
		rounded: 'normal',
		mono: 'monospace',
		/** Uzbek-friendly font */
		uzbek: 'normal',
	},
	web: {
		sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
		serif: "Georgia, 'Times New Roman', serif",
		rounded:
			"'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
		mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
		/** Uzbek-friendly font stack */
		uzbek: "'Inter', 'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif",
	},
})

// Typography scale
export const Typography = {
	xs: { fontSize: 12, lineHeight: 16 },
	sm: { fontSize: 14, lineHeight: 20 },
	base: { fontSize: 16, lineHeight: 24 },
	lg: { fontSize: 18, lineHeight: 28 },
	xl: { fontSize: 20, lineHeight: 28 },
	'2xl': { fontSize: 24, lineHeight: 32 },
	'3xl': { fontSize: 30, lineHeight: 36 },
	'4xl': { fontSize: 36, lineHeight: 40 },
}

// Spacing scale
export const Spacing = {
	xs: 4,
	sm: 8,
	md: 12,
	lg: 16,
	xl: 20,
	'2xl': 24,
	'3xl': 32,
	'4xl': 40,
	'5xl': 48,
	'6xl': 64,
}

// Border radius scale
export const BorderRadius = {
	none: 0,
	sm: 4,
	md: 6,
	lg: 8,
	xl: 12,
	'2xl': 16,
	'3xl': 24,
	full: 9999,
}
