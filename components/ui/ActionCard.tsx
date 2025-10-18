import { Ionicons } from '@expo/vector-icons'
import React from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

// shadcn/ui color schemes
const getColorScheme = (color: string) => {
	const schemes = {
		blue: {
			bg: '#EFF6FF',
			icon: '#2563EB',
			border: '#DBEAFE',
		},
		green: {
			bg: '#F0FDF4',
			icon: '#16A34A',
			border: '#DCFCE7',
		},
		purple: {
			bg: '#FAF5FF',
			icon: '#9333EA',
			border: '#E9D5FF',
		},
		orange: {
			bg: '#FFF7ED',
			icon: '#EA580C',
			border: '#FED7AA',
		},
		red: {
			bg: '#FEF2F2',
			icon: '#DC2626',
			border: '#FECACA',
		},
		gray: {
			bg: '#F9FAFB',
			icon: '#6B7280',
			border: '#E5E7EB',
		},
	}
	return schemes[color as keyof typeof schemes] || schemes.blue
}

interface ActionCardProps {
	icon: string
	title: string
	description?: string
	color?: 'blue' | 'green' | 'purple' | 'orange' | 'red' | 'gray'
	onPress?: () => void
}

export function ActionCard({
	icon,
	title,
	description,
	color = 'blue',
	onPress,
}: ActionCardProps) {
	const colorScheme = getColorScheme(color)

	return (
		<TouchableOpacity
			style={styles.card}
			onPress={onPress}
			activeOpacity={0.95}
		>
			<View style={styles.content}>
				<View
					style={[styles.iconContainer, { backgroundColor: colorScheme.bg }]}
				>
					<Ionicons name={icon as any} size={24} color={colorScheme.icon} />
				</View>

				<View style={styles.textContainer}>
					<Text style={styles.title}>{title}</Text>
					{description && <Text style={styles.description}>{description}</Text>}
				</View>
			</View>
		</TouchableOpacity>
	)
}

const styles = StyleSheet.create({
	card: {
		flex: 1,
		backgroundColor: '#FFFFFF',
		borderRadius: 12,
		borderWidth: 1,
		borderColor: '#E2E8F0',
		shadowColor: '#000',
		shadowOffset: {
			width: 0,
			height: 1,
		},
		shadowOpacity: 0.05,
		shadowRadius: 2,
		elevation: 1,
	},
	content: {
		padding: 20,
		alignItems: 'center',
		minHeight: 120,
		justifyContent: 'center',
	},
	iconContainer: {
		width: 48,
		height: 48,
		borderRadius: 8,
		alignItems: 'center',
		justifyContent: 'center',
		marginBottom: 12,
	},
	textContainer: {
		alignItems: 'center',
	},
	title: {
		fontSize: 14,
		fontWeight: '600',
		color: '#0F172A',
		textAlign: 'center',
		marginBottom: 4,
		letterSpacing: -0.025,
	},
	description: {
		fontSize: 12,
		fontWeight: '400',
		color: '#64748B',
		textAlign: 'center',
		lineHeight: 16,
	},
})
