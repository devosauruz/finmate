import React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { ActionCard } from './ActionCard'

interface QuickActionsProps {
	onQRScan?: () => void
	onAddCard?: () => void
	title?: string
}

export function QuickActions({ onQRScan, onAddCard }: QuickActionsProps) {
	const actions = [
		{
			icon: 'add-outline',
			title: 'Yangi qayd',
			description: 'Xarajat qoʻlda qoʻshish',
			color: 'green' as const,
			onPress: onAddCard,
		},
		{
			icon: 'qr-code',
			title: 'QR skaner',
			description: 'Soliq QR kodlarni orqali qoshish',
			color: 'blue' as const,
			onPress: onQRScan,
		},
	]

	return (
		<View style={styles.container}>
			<Text style={styles.title}>Tezkor amallar</Text>
			<View style={styles.grid}>
				{actions.map((action, index) => (
					<ActionCard
						key={index}
						icon={action.icon}
						title={action.title}
						description={action.description}
						color={action.color}
						onPress={action.onPress}
					/>
				))}
			</View>
		</View>
	)
}

const styles = StyleSheet.create({
	container: {
		marginTop: 32,
		marginBottom: 16,
	},
	title: {
		fontSize: 20,
		fontWeight: '600',
		color: '#0F172A',
		marginBottom: 16,
		letterSpacing: -0.025,
	},
	grid: {
		flexDirection: 'row',
		gap: 16,
	},
})
