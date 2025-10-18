import { Ionicons } from '@expo/vector-icons'
import React from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

interface ChartHeaderProps {
	title: string
	period: string
	onPeriodChange?: () => void
}

export function ChartHeader({ title, period, onPeriodChange }: ChartHeaderProps) {
	return (
		<View style={styles.chartHeader}>
			<Text style={styles.chartTitle}>{title}</Text>
			<TouchableOpacity style={styles.chartPeriodButton} onPress={onPeriodChange}>
				<Text style={styles.chartPeriodText}>{period}</Text>
				<Ionicons name='chevron-down' size={16} color='#6B7280' />
			</TouchableOpacity>
		</View>
	)
}

const styles = StyleSheet.create({
	chartHeader: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		marginBottom: 16,
	},
	chartTitle: {
		fontSize: 18,
		fontWeight: '700',
		color: '#0F172A',
	},
	chartPeriodButton: {
		flexDirection: 'row',
		alignItems: 'center',
		backgroundColor: '#F8FAFC',
		paddingHorizontal: 12,
		paddingVertical: 6,
		borderRadius: 8,
	},
	chartPeriodText: {
		fontSize: 14,
		fontWeight: '700',
		color: '#475569',
		marginRight: 6,
	},
})
