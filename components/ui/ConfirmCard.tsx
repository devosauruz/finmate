import { Ionicons } from '@expo/vector-icons'
import React from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

interface ConfirmCardProps {
	title: string
	subtitle?: string
	amount?: string
	icon?: string
	iconColor?: string
	backgroundColor?: string
	onConfirm?: () => void
	onCancel?: () => void
	confirmText?: string
	cancelText?: string
}

export function ConfirmCard({
	title,
	subtitle,
	amount,
	icon = 'checkmark-circle',
	iconColor = '#10B981',
	backgroundColor = '#FFFFFF',
	onConfirm,
	onCancel,
	confirmText = 'Tasdiqlash',
	cancelText = 'Bekor qilish',
}: ConfirmCardProps) {
	return (
		<View style={[styles.confirmCard, { backgroundColor }]}>
			{/* Header */}
			<View style={styles.cardHeader}>
				<View style={styles.iconContainer}>
					<Ionicons name={icon as any} size={24} color={iconColor} />
				</View>
				<View style={styles.headerText}>
					<Text style={styles.title}>{title}</Text>
					{subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
				</View>
			</View>

			{/* Amount */}
			{amount && (
				<View style={styles.amountContainer}>
					<Text style={styles.amount}>{amount}</Text>
				</View>
			)}

			{/* Actions */}
			<View style={styles.actionContainer}>
				<TouchableOpacity
					style={styles.cancelButton}
					onPress={onCancel}
					activeOpacity={0.8}
				>
					<Text style={styles.cancelButtonText}>{cancelText}</Text>
				</TouchableOpacity>

				<TouchableOpacity
					style={styles.confirmButton}
					onPress={onConfirm}
					activeOpacity={0.8}
				>
					<Text style={styles.confirmButtonText}>{confirmText}</Text>
				</TouchableOpacity>
			</View>

			{/* Bottom Border */}
			<View style={[styles.cardBorder, { backgroundColor: iconColor }]} />
		</View>
	)
}

const styles = StyleSheet.create({
	confirmCard: {
		borderRadius: 16,
		padding: 20,
		marginVertical: 8,
		shadowColor: '#000',
		shadowOffset: {
			width: 0,
			height: 2,
		},
		shadowOpacity: 0.1,
		shadowRadius: 8,
		elevation: 4,
		position: 'relative',
		overflow: 'hidden',
	},
	cardHeader: {
		flexDirection: 'row',
		alignItems: 'center',
		marginBottom: 16,
	},
	iconContainer: {
		width: 48,
		height: 48,
		borderRadius: 24,
		backgroundColor: '#F3F4F6',
		alignItems: 'center',
		justifyContent: 'center',
		marginRight: 16,
	},
	headerText: {
		flex: 1,
	},
	title: {
		fontSize: 18,
		fontWeight: '600',
		color: '#0F172A',
		marginBottom: 4,
	},
	subtitle: {
		fontSize: 14,
		color: '#6B7280',
		lineHeight: 20,
	},
	amountContainer: {
		alignItems: 'center',
		marginBottom: 20,
	},
	amount: {
		fontSize: 24,
		fontWeight: '700',
		color: '#0F172A',
	},
	actionContainer: {
		flexDirection: 'row',
		gap: 12,
	},
	cancelButton: {
		flex: 1,
		paddingVertical: 12,
		paddingHorizontal: 16,
		borderRadius: 12,
		borderWidth: 1,
		borderColor: '#E5E7EB',
		alignItems: 'center',
		backgroundColor: '#FFFFFF',
	},
	cancelButtonText: {
		fontSize: 16,
		fontWeight: '600',
		color: '#6B7280',
	},
	confirmButton: {
		flex: 1,
		paddingVertical: 12,
		paddingHorizontal: 16,
		borderRadius: 12,
		alignItems: 'center',
		backgroundColor: '#3B82F6',
	},
	confirmButtonText: {
		fontSize: 16,
		fontWeight: '600',
		color: '#FFFFFF',
	},
	cardBorder: {
		position: 'absolute',
		bottom: 0,
		left: 0,
		right: 0,
		height: 3,
		borderBottomLeftRadius: 16,
		borderBottomRightRadius: 16,
	},
})
