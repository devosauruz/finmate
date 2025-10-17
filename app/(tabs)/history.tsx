import React from 'react'
import { Platform, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function HistoryScreen() {
    return (
        <SafeAreaView style={styles.container} edges={['top']}>
			<View style={styles.header}>
				<Text style={styles.headerTitle}>History</Text>
				<Text style={styles.headerSub}>Messages and events</Text>
			</View>
			<View style={styles.item}>
				<Text style={styles.itemTitle}>Coffee</Text>
				<Text style={styles.itemSub}>$4.20 • Today</Text>
			</View>
			<View style={styles.item}>
				<Text style={styles.itemTitle}>Groceries</Text>
				<Text style={styles.itemSub}>$62.70 • Yesterday</Text>
			</View>
			<View style={styles.item}>
				<Text style={styles.itemTitle}>Transport</Text>
				<Text style={styles.itemSub}>$13.10 • 2 days ago</Text>
			</View>
        </SafeAreaView>
	)
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: '#fdfdfd',
		padding: 16,
		paddingTop: 24,
	},
	header: {
		backgroundColor: '#fff',
		borderRadius: 24,
		padding: 16,
		marginBottom: 12,
		...Platform.select({
			ios: {
				shadowColor: '#000',
				shadowOpacity: 0.04,
				shadowRadius: 10,
				shadowOffset: { width: 0, height: 6 },
			},
			android: { elevation: 4 },
		}),
	},
	headerTitle: { fontSize: 18, color: '#0f172a', fontWeight: '700' },
	headerSub: {
		marginTop: 4,
		fontSize: 13,
		color: '#334155',
		fontWeight: '600',
		opacity: 0.8,
	},
	item: {
		backgroundColor: '#fff',
		borderRadius: 20,
		padding: 14,
		marginBottom: 10,
		...Platform.select({
			ios: {
				shadowColor: '#000',
				shadowOpacity: 0.04,
				shadowRadius: 8,
				shadowOffset: { width: 0, height: 4 },
			},
			android: { elevation: 3 },
		}),
	},
	itemTitle: { fontSize: 15, color: '#0f172a', fontWeight: '700' },
	itemSub: {
		marginTop: 2,
		fontSize: 12,
		color: '#475569',
		fontWeight: '600',
		opacity: 0.8,
	},
})
