import { Header, TransactionCard } from '@/components'
import React, { useState } from 'react'
import {
	ScrollView,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export default function HistoryScreen() {
	const insets = useSafeAreaInsets()
	const [selectedPeriod, setSelectedPeriod] = useState('Bugun')

	const periods = ['Bugun', 'Hafta', 'Oy', 'Yil']

	const transactions = [
		{
			icon: 'storefront',
			title: 'Supermarket',
			amount: "120,000 so'm",
			time: '13:45',
			category: 'Xaridlar',
		},
		{
			icon: 'car',
			title: 'Taksi',
			amount: "25,000 so'm",
			time: '12:30',
			category: 'Transport',
		},
		{
			icon: 'cafe',
			title: 'Kofe',
			amount: "15,000 so'm",
			time: '10:15',
			category: 'Ovqat',
		},
		{
			icon: 'restaurant',
			title: 'Pitsa',
			amount: "85,000 so'm",
			time: '19:20',
			category: 'Ovqat',
		},
		{
			icon: 'car-sport',
			title: 'Yoqilgʻi quyish shoxobchasi',
			amount: "200,000 so'm",
			time: '08:45',
			category: 'Transport',
		},
		{
			icon: 'medical',
			title: 'Dorixona',
			amount: "45,000 so'm",
			time: '16:20',
			category: 'Sogʻliq',
		},
		{
			icon: 'game-controller',
			title: 'Oʻyinlar',
			amount: "30,000 so'm",
			time: '20:15',
			category: 'Oʻyin',
		},
		{
			icon: 'book',
			title: 'Kitob doʻkoni',
			amount: "65,000 so'm",
			time: '14:30',
			category: 'Taʼlim',
		},
	]

	const totalAmount = transactions.reduce((sum, transaction) => {
		const amount = parseInt(transaction.amount.replace(/[^\d]/g, ''))
		return sum + amount
	}, 0)

	return (
		<View style={[styles.container, { paddingTop: insets.top }]}>
			<Header
				balanceLabel='Tarix'
				balanceAmount={`${totalAmount.toLocaleString()} so'm`}
				onAvatarPress={() => console.log('Avatar pressed')}
				onNotificationPress={() => console.log('Notification pressed')}
			/>

			<ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
				{/* Period Selector */}
				<View style={styles.periodContainer}>
					<Text style={styles.sectionTitle}>Davr tanlang</Text>
					<View style={styles.periodButtons}>
						{periods.map(period => (
							<TouchableOpacity
								key={period}
								style={[
									styles.periodButton,
									selectedPeriod === period && styles.periodButtonActive,
								]}
								onPress={() => setSelectedPeriod(period)}
							>
								<Text
									style={[
										styles.periodButtonText,
										selectedPeriod === period && styles.periodButtonTextActive,
									]}
								>
									{period}
								</Text>
							</TouchableOpacity>
						))}
					</View>
				</View>

				{/* Summary Card */}
				<View style={styles.summaryContainer}>
					<View style={styles.summaryCard}>
						<Text style={styles.summaryTitle}>
							{selectedPeriod} uchun jami xarajatlar
						</Text>
						<Text style={styles.summaryAmount}>
							{totalAmount.toLocaleString()} so'm
						</Text>
						<Text style={styles.summarySubtext}>
							{transactions.length} ta tranzaksiya
						</Text>
					</View>
				</View>

				{/* Transactions List */}
				<View style={styles.transactionsContainer}>
					<Text style={styles.sectionTitle}>
						{selectedPeriod} tranzaksiyalari
					</Text>
					{transactions.map((transaction, index) => (
						<TransactionCard
							key={index}
							icon={transaction.icon}
							title={transaction.title}
							amount={transaction.amount}
							time={transaction.time}
							category={transaction.category}
							onPress={() =>
								console.log('Transaction pressed:', transaction.title)
							}
						/>
					))}
				</View>
			</ScrollView>
		</View>
	)
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: '#FFFFFF',
	},
	content: {
		flex: 1,
		paddingHorizontal: 20,
	},
	periodContainer: {
		marginTop: 20,
	},
	summaryContainer: {
		marginTop: 24,
	},
	transactionsContainer: {
		marginTop: 24,
		marginBottom: 100,
	},
	sectionTitle: {
		fontSize: 16,
		fontWeight: '700',
		color: '#0F172A',
		marginBottom: 16,
	},
	periodButtons: {
		flexDirection: 'row',
		gap: 8,
	},
	periodButton: {
		flex: 1,
		backgroundColor: '#F8FAFC',
		paddingVertical: 12,
		paddingHorizontal: 16,
		borderRadius: 8,
		alignItems: 'center',
		borderWidth: 1,
		borderColor: '#E2E8F0',
	},
	periodButtonActive: {
		backgroundColor: '#3B82F6',
		borderColor: '#3B82F6',
	},
	periodButtonText: {
		fontSize: 14,
		fontWeight: '600',
		color: '#64748B',
	},
	periodButtonTextActive: {
		color: '#FFFFFF',
	},
	summaryCard: {
		backgroundColor: '#FFFFFF',
		borderRadius: 16,
		padding: 20,
		alignItems: 'center',
	},
	summaryTitle: {
		fontSize: 14,
		fontWeight: '500',
		color: '#6B7280',
		marginBottom: 8,
	},
	summaryAmount: {
		fontSize: 24,
		fontWeight: '700',
		color: '#111827',
		marginBottom: 4,
	},
	summarySubtext: {
		fontSize: 13,
		color: '#10B981',
		fontWeight: '500',
	},
})
