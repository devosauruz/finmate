import React from 'react'
import {
	RefreshControl,
	ScrollView,
	StyleSheet,
	Text,
	View,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import {
	ChartCard,
	ChartHeader,
	Header,
	QuickActions,
	SummaryCard,
	TransactionCard,
} from '@/components'
import {
	CHART_DATA,
	MOCK_TRANSACTIONS,
	REFRESH_CONFIG,
} from '@/constants/mock-data'

export default function HomeScreen() {
	const insets = useSafeAreaInsets()
	const [refreshing, setRefreshing] = React.useState(false)

	const onRefresh = React.useCallback(() => {
		setRefreshing(true)
		// Simulate API call
		setTimeout(() => {
			setRefreshing(false)
		}, 2000)
	}, [])

	return (
		<View style={[styles.container, { paddingTop: insets.top }]}>
			<Header
				balanceLabel='Harajatlar'
				balanceAmount='-1,250,000 som'
				onAvatarPress={() => console.log('Avatar pressed')}
				onNotificationPress={() => console.log('Notification pressed')}
			/>

			<ScrollView
				style={styles.content}
				showsVerticalScrollIndicator={false}
				refreshControl={
					<RefreshControl
						refreshing={refreshing}
						onRefresh={onRefresh}
						{...REFRESH_CONFIG}
					/>
				}
			>
				<ChartSection />
				<QuickActions />
				<SummarySection />
				<TransactionsSection />
			</ScrollView>
		</View>
	)
}

// Component sections for better organization
function ChartSection() {
	return (
		<View style={styles.chartContainer}>
			<ChartHeader
				title='Xarajatlar tendensiyasi'
				period='7 kun'
				onPeriodChange={() => console.log('Period changed')}
			/>
			<ChartCard
				title='Xarajatlar tendensiyasi'
				period='7 kun'
				data={CHART_DATA.data}
				labels={CHART_DATA.labels}
				stats={CHART_DATA.stats}
				summary={CHART_DATA.summary}
			/>
		</View>
	)
}

function SummarySection() {
	return (
		<View style={styles.summaryContainer}>
			<SummaryCard
				title='Bugungi xarajatlar'
				amount="45,000 so'm"
				subtext="O'tgan haftadan 12% kamroq"
				progressPercentage={65}
				progressText='65% kunlik byudjetdan'
			/>
		</View>
	)
}

function TransactionsSection() {
	return (
		<View style={styles.transactionsContainer}>
			<Text style={styles.sectionTitle}>So&apos;nggi tranzaksiyalar</Text>
			{MOCK_TRANSACTIONS.map((transaction, index) => (
				<TransactionCard
					key={index}
					icon={transaction.icon}
					title={transaction.title}
					amount={transaction.amount}
					time={transaction.time}
					category={transaction.category}
					onPress={() => console.log('Transaction pressed:', transaction.title)}
				/>
			))}
		</View>
	)
}

const styles = StyleSheet.create({
	// Layout styles
	container: {
		flex: 1,
		backgroundColor: '#FFFFFF',
	},
	content: {
		flex: 1,
		paddingHorizontal: 16,
	},

	// Section styles
	chartContainer: {
		marginTop: 16,
		marginBottom: 8,
	},
	summaryContainer: {
		marginTop: 20,
	},
	transactionsContainer: {
		marginTop: 20,
		marginBottom: 100,
	},

	// Typography styles
	sectionTitle: {
		fontSize: 16,
		fontWeight: '700',
		color: '#0F172A',
		marginBottom: 12,
	},
})
