import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

interface SummaryCardProps {
	title: string
	amount: string
	subtext?: string
	progressPercentage?: number
	progressText?: string
}

export function SummaryCard({
	title,
	amount,
	subtext,
	progressPercentage,
	progressText,
}: SummaryCardProps) {
	return (
		<View style={styles.summaryCard}>
			<View style={styles.summaryHeader}>
				<Text style={styles.summaryTitle}>{title}</Text>
				<Text style={styles.summaryAmount}>{amount}</Text>
			</View>
			{subtext && <Text style={styles.summarySubtext}>{subtext}</Text>}
			{progressPercentage !== undefined && (
				<View style={styles.progressContainer}>
					<View style={styles.progressBar}>
						<View
							style={[styles.progressFill, { width: `${progressPercentage}%` }]}
						/>
					</View>
					{progressText && (
						<Text style={styles.progressText}>{progressText}</Text>
					)}
				</View>
			)}
		</View>
	)
}

const styles = StyleSheet.create({
	summaryCard: {
		backgroundColor: '#FFFFFF',
		borderRadius: 16,
		padding: 16,
	},
	summaryHeader: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		marginBottom: 6,
	},
	summaryTitle: {
		fontSize: 14,
		fontWeight: '500',
		color: '#6B7280',
	},
	summaryAmount: {
		fontSize: 20,
		fontWeight: '700',
		color: '#111827',
	},
	summarySubtext: {
		fontSize: 13,
		color: '#10B981',
		fontWeight: '500',
		marginBottom: 12,
	},
	progressContainer: {
		marginTop: 2,
	},
	progressBar: {
		height: 6,
		backgroundColor: '#F1F5F9',
		borderRadius: 3,
		overflow: 'hidden',
	},
	progressFill: {
		height: '100%',
		backgroundColor: '#3B82F6',
		borderRadius: 3,
	},
	progressText: {
		fontSize: 11,
		color: '#6B7280',
		marginTop: 6,
	},
})
