import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

interface ChartBarProps {
	value: number
	maxValue: number
	label: string
}

export function ChartBar({ value, maxValue, label }: ChartBarProps) {
	const heightPercentage = (value / maxValue) * 100
	const backgroundColor =
		value > 60 ? '#EF4444' : value > 40 ? '#F59E0B' : '#10B981'

	return (
		<View style={styles.chartBarContainer}>
			<View style={styles.chartBar}>
				<View
					style={[
						styles.chartBarFill,
						{
							height: `${heightPercentage}%`,
							backgroundColor,
						},
					]}
				/>
			</View>
			<Text style={styles.chartBarLabel}>{label}</Text>
		</View>
	)
}

const styles = StyleSheet.create({
	chartBarContainer: {
		flex: 1,
		alignItems: 'center',
		marginHorizontal: 2,
	},
	chartBar: {
		width: 24,
		height: 100,
		backgroundColor: '#F1F5F9',
		borderRadius: 12,
		justifyContent: 'flex-end',
		overflow: 'hidden',
	},
	chartBarFill: {
		width: '100%',
		borderRadius: 12,
		minHeight: 6,
	},
	chartBarLabel: {
		fontSize: 11,
		fontWeight: '600',
		color: '#6B7280',
		marginTop: 8,
	},
})
