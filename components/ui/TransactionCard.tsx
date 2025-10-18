import { Ionicons } from '@expo/vector-icons'
import React from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

interface TransactionCardProps {
	icon: string
	title: string
	amount: string
	time: string
	category: string
	onPress?: () => void
}

export function TransactionCard({
	icon,
	title,
	amount,
	time,
	category,
	onPress,
}: TransactionCardProps) {
	return (
		<TouchableOpacity style={styles.transactionCard} onPress={onPress}>
			<View style={styles.transactionIcon}>
				<Ionicons name={icon as any} size={20} color='#6B7280' />
			</View>
			<View style={styles.transactionDetails}>
				<Text style={styles.transactionTitle}>{title}</Text>
				<Text style={styles.transactionCategory}>{category}</Text>
			</View>
			<View style={styles.transactionRight}>
				<Text style={styles.transactionAmount}>{amount}</Text>
				<Text style={styles.transactionTime}>{time}</Text>
			</View>
		</TouchableOpacity>
	)
}

const styles = StyleSheet.create({
	transactionCard: {
		flexDirection: 'row',
		alignItems: 'center',
		backgroundColor: '#FFFFFF',
		borderRadius: 12,
		padding: 14,
		marginBottom: 6,
	},
	transactionIcon: {
		width: 36,
		height: 36,
		borderRadius: 18,
		backgroundColor: '#F8FAFC',
		alignItems: 'center',
		justifyContent: 'center',
		marginRight: 10,
	},
	transactionDetails: {
		flex: 1,
	},
	transactionTitle: {
		fontSize: 14,
		fontWeight: '600',
		color: '#0F172A',
		marginBottom: 1,
	},
	transactionCategory: {
		fontSize: 12,
		color: '#64748B',
		fontWeight: '500',
	},
	transactionRight: {
		alignItems: 'flex-end',
	},
	transactionAmount: {
		fontSize: 14,
		fontWeight: '700',
		color: '#DC2626',
		marginBottom: 1,
	},
	transactionTime: {
		fontSize: 11,
		color: '#94A3B8',
		fontWeight: '500',
	},
})
