import { LinearGradient } from 'expo-linear-gradient'
import React from 'react'
import { Platform, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function AnalyticsScreen() {
	return (
		<SafeAreaView style={styles.container} edges={['top']}>
			<LinearGradient
				colors={['#ffd6a5', '#ffb085']}
				start={{ x: 0, y: 0 }}
				end={{ x: 1, y: 1 }}
				style={styles.header}
			>
				<Text style={styles.headerTitle}>Analytics</Text>
				<Text style={styles.headerSub}>Your spending patterns</Text>
			</LinearGradient>
			<View style={styles.card}>
				<Text style={styles.cardTitle}>This week</Text>
				<Text style={styles.cardText}>
					Categories, trends, and projections will appear here.
				</Text>
			</View>
			<View style={styles.card}>
				<Text style={styles.cardTitle}>Savings progress</Text>
				<Text style={styles.cardText}>Track goals with friendly visuals.</Text>
			</View>
		</SafeAreaView>
	)
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: '#fdfdfd',
		paddingHorizontal: 16,
		paddingTop: 24,
	},
	header: {
		borderRadius: 24,
		padding: 18,
		marginBottom: 14,
		...Platform.select({
			ios: {
				shadowColor: '#000',
				shadowOpacity: 0.06,
				shadowRadius: 10,
				shadowOffset: { width: 0, height: 6 },
			},
			android: { elevation: 6 },
		}),
	},
	headerTitle: { fontSize: 20, color: '#7c2d12', fontWeight: '700' },
	headerSub: {
		marginTop: 4,
		fontSize: 13,
		color: '#7c2d12',
		opacity: 0.8,
		fontWeight: '600',
	},
	card: {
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
	cardTitle: {
		fontSize: 16,
		color: '#0f172a',
		fontWeight: '700',
		marginBottom: 6,
	},
	cardText: { fontSize: 14, color: '#334155', fontWeight: '600', opacity: 0.8 },
})
