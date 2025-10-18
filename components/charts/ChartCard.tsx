import React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { ChartBar } from '../charts/ChartBar'

interface ChartCardProps {
	title: string
	period: string
	data: number[]
	labels: string[]
	stats: {
		color: string
		label: string
	}[]
	summary: {
		label: string
		value: string
	}[]
	onPeriodChange?: () => void
}

export function ChartCard({
	title,
	period,
	data,
	labels,
	stats,
	summary,
	onPeriodChange,
}: ChartCardProps) {
	const maxValue = Math.max(...data)

	return (
		<View style={styles.chartCard}>
			<View style={styles.chartContent}>
				{/* Chart Bars */}
				<View style={styles.chartBars}>
					{data.map((value, index) => (
						<ChartBar
							key={index}
							value={value}
							maxValue={maxValue}
							label={labels[index]}
						/>
					))}
				</View>

				{/* Chart Stats */}
				<View style={styles.chartStats}>
					{stats.map((stat, index) => (
						<View key={index} style={styles.chartStatItem}>
							<View
								style={[styles.chartStatDot, { backgroundColor: stat.color }]}
							/>
							<Text style={styles.chartStatText}>{stat.label}</Text>
						</View>
					))}
				</View>
			</View>

			{/* Chart Summary */}
			<View style={styles.chartSummary}>
				{summary.map((item, index) => (
					<View key={index} style={styles.summaryItem}>
						<Text style={styles.summaryLabel}>{item.label}</Text>
						<Text style={styles.summaryValue}>{item.value}</Text>
					</View>
				))}
			</View>
		</View>
	)
}

const styles = StyleSheet.create({
	chartCard: {
		backgroundColor: '#FFFFFF',
		borderRadius: 16,
		padding: 16,
	},
	chartContent: {
		marginBottom: 16,
	},
	chartBars: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'flex-end',
		height: 120,
		marginBottom: 12,
	},
	chartStats: {
		flexDirection: 'row',
		justifyContent: 'space-around',
	},
	chartStatItem: {
		flexDirection: 'row',
		alignItems: 'center',
	},
	chartStatDot: {
		width: 8,
		height: 8,
		borderRadius: 4,
		marginRight: 6,
	},
	chartStatText: {
		fontSize: 11,
		fontWeight: '500',
		color: '#6B7280',
	},
	chartSummary: {
		flexDirection: 'row',
		justifyContent: 'space-around',
		paddingTop: 8,
		paddingHorizontal: 4,
	},
	summaryItem: {
		alignItems: 'center',
		flex: 1,
	},
	summaryLabel: {
		fontSize: 10,
		color: '#9CA3AF',
		marginBottom: 2,
		fontWeight: '500',
	},
	summaryValue: {
		fontSize: 12,
		color: '#374151',
		fontWeight: '600',
	},
})
