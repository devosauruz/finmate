import { ChartCard, ChartHeader, Header, SummaryCard } from '@/components'
import React from 'react'
import { ScrollView, StyleSheet, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export default function AnalyticsScreen() {
	const insets = useSafeAreaInsets()

	const analyticsData = [
		{ label: 'Oylik xarajatlar', value: "2,450,000 so'm", color: '#EF4444' },
		{ label: 'Haftalik xarajatlar', value: "612,500 so'm", color: '#F59E0B' },
		{ label: 'Kunlik xarajatlar', value: "87,500 so'm", color: '#10B981' },
		{ label: 'Oʻrtacha xarajat', value: "81,667 so'm", color: '#3B82F6' },
	]

	const categoryData = [
		{
			category: 'Ovqat',
			amount: "850,000 so'm",
			percentage: 35,
			color: '#EF4444',
		},
		{
			category: 'Transport',
			amount: "450,000 so'm",
			percentage: 18,
			color: '#F59E0B',
		},
		{
			category: 'Xaridlar',
			amount: "380,000 so'm",
			percentage: 15,
			color: '#10B981',
		},
		{
			category: 'Kofe',
			amount: "250,000 so'm",
			percentage: 10,
			color: '#8B5CF6',
		},
		{
			category: 'Boshqalar',
			amount: "520,000 so'm",
			percentage: 22,
			color: '#6B7280',
		},
	]

	return (
		<View style={[styles.container, { paddingTop: insets.top }]}>
			<Header
				balanceLabel='Tahlil'
				balanceAmount="2,450,000 so'm"
				onAvatarPress={() => console.log('Avatar pressed')}
				onNotificationPress={() => console.log('Notification pressed')}
			/>

			<ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
				{/* Chart Section */}
				<View style={styles.chartContainer}>
					{/* <ChartHeader
						title='Xarajatlar tendensiyasi'
						period='30 kun'
						onPeriodChange={() => console.log('Period changed')}
					/> */}

					<ChartCard
						title='Xarajatlar tendensiyasi'
						period='30 kun'
						data={[
							45, 62, 38, 71, 55, 48, 39, 52, 68, 45, 72, 58, 41, 67, 53, 49,
							38, 71, 55, 48, 39, 52, 68, 45, 72, 58, 41, 67, 53, 49,
						]}
						labels={[
							'1',
							'2',
							'3',
							'4',
							'5',
							'6',
							'7',
							'8',
							'9',
							'10',
							'11',
							'12',
							'13',
							'14',
							'15',
							'16',
							'17',
							'18',
							'19',
							'20',
							'21',
							'22',
							'23',
							'24',
							'25',
							'26',
							'27',
							'28',
							'29',
							'30',
						]}
						stats={[
							{ color: '#10B981', label: 'Kam (0-50k)' },
							{ color: '#F59E0B', label: "O'rtacha (50-70k)" },
							{ color: '#EF4444', label: "Ko'p (70k+)" },
						]}
						summary={[
							{ label: "O'rtacha kunlik", value: "81,667 so'm" },
							{ label: 'Eng kam', value: "38,000 so'm" },
							{ label: "Eng ko'p", value: "72,000 so'm" },
						]}
					/>
				</View>

				{/* Analytics Summary Cards */}
				<View style={styles.summaryContainer}>
					<Text style={styles.sectionTitle}>Umumiy statistika</Text>
					{analyticsData.map((item, index) => (
						<SummaryCard
							key={index}
							title={item.label}
							amount={item.value}
							progressPercentage={Math.random() * 100}
							progressText={`${Math.floor(Math.random() * 100)}% o'tgan oydan`}
						/>
					))}
				</View>

				{/* Category Breakdown */}
				<View style={styles.categoryContainer}>
					<Text style={styles.sectionTitle}>Kategoriyalar bo&apos;yicha</Text>
					{categoryData.map((item, index) => (
						<View key={index} style={styles.categoryItem}>
							<View style={styles.categoryInfo}>
								<View
									style={[styles.categoryDot, { backgroundColor: item.color }]}
								/>
								<Text style={styles.categoryName}>{item.category}</Text>
							</View>
							<View style={styles.categoryRight}>
								<Text style={styles.categoryAmount}>{item.amount}</Text>
								<Text style={styles.categoryPercentage}>
									{item.percentage}%
								</Text>
							</View>
						</View>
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
	chartContainer: {
		marginTop: 20,
	},
	summaryContainer: {
		marginTop: 24,
	},
	categoryContainer: {
		marginTop: 24,
		marginBottom: 100,
	},
	sectionTitle: {
		fontSize: 16,
		fontWeight: '700',
		color: '#0F172A',
		marginBottom: 16,
	},
	categoryItem: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		backgroundColor: '#FFFFFF',
		borderRadius: 12,
		padding: 16,
		marginBottom: 8,
	},
	categoryInfo: {
		flexDirection: 'row',
		alignItems: 'center',
		flex: 1,
	},
	categoryDot: {
		width: 12,
		height: 12,
		borderRadius: 6,
		marginRight: 12,
	},
	categoryName: {
		fontSize: 14,
		fontWeight: '600',
		color: '#0F172A',
	},
	categoryRight: {
		alignItems: 'flex-end',
	},
	categoryAmount: {
		fontSize: 14,
		fontWeight: '700',
		color: '#DC2626',
		marginBottom: 2,
	},
	categoryPercentage: {
		fontSize: 12,
		color: '#64748B',
		fontWeight: '500',
	},
})
