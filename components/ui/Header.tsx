import { Ionicons } from '@expo/vector-icons'
import React from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

interface HeaderProps {
	balanceLabel: string
	balanceAmount: string
	onAvatarPress?: () => void
	onNotificationPress?: () => void
}

export function Header({
	balanceLabel,
	balanceAmount,
	onAvatarPress,
	onNotificationPress,
}: HeaderProps) {
	return (
		<View style={styles.header}>
			<View style={styles.headerContent}>
				<TouchableOpacity style={styles.avatar} onPress={onAvatarPress}>
					<Ionicons name='person' size={20} color='#6B7280' />
				</TouchableOpacity>

				<View style={styles.balanceContainer}>
					<Text style={styles.balanceLabel}>{balanceLabel}</Text>
					<Text style={styles.balanceAmount}>{balanceAmount}</Text>
				</View>

				<TouchableOpacity
					style={styles.notificationIcon}
					onPress={onNotificationPress}
				>
					<Ionicons name='notifications-outline' size={20} color='#6B7280' />
				</TouchableOpacity>
			</View>
		</View>
	)
}

const styles = StyleSheet.create({
	header: {
		backgroundColor: '#FFFFFF',
		paddingHorizontal: 20,
		paddingVertical: 20,
	},
	headerContent: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
	},
	avatar: {
		width: 40,
		height: 40,
		borderRadius: 20,
		backgroundColor: '#F8FAFC',
		alignItems: 'center',
		justifyContent: 'center',
		borderWidth: 1,
		borderColor: '#E2E8F0',
	},
	balanceContainer: {
		alignItems: 'center',
		flex: 1,
	},
	balanceLabel: {
		color: '#64748B',
		fontSize: 13,
		fontWeight: '600',
		textTransform: 'uppercase',
		letterSpacing: 0.8,
	},
	balanceAmount: {
		color: '#0F172A',
		fontSize: 20,
		fontWeight: '700',
		marginTop: 4,
	},
	notificationIcon: {
		width: 40,
		height: 40,
		borderRadius: 20,
		backgroundColor: '#F8FAFC',
		alignItems: 'center',
		justifyContent: 'center',
		borderWidth: 1,
		borderColor: '#E2E8F0',
	},
})
