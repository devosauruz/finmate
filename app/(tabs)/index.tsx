import { LinearGradient } from 'expo-linear-gradient'
import React from 'react'
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function HomeScreen() {
	return (
		<SafeAreaView style={styles.container} edges={['top']}>
			<LinearGradient
				colors={['#a0e7e5', '#b9fbc0']}
				start={{ x: 0, y: 0 }}
				end={{ x: 1, y: 1 }}
				style={styles.header}
			>
				<Text style={styles.time}>08:24</Text>
				<Text style={styles.subtle}>Total balance</Text>
				<Text style={styles.value}>$8,420.35</Text>
			</LinearGradient>
			<ScrollView
				contentContainerStyle={styles.content}
				showsVerticalScrollIndicator={false}
			>
				<View style={styles.card}>
					<Text style={styles.cardTitle}>Quick tips</Text>
					<Text style={styles.cardText}>
						Keep daily logs. Small habits lead to big wins.
					</Text>
				</View>
				<View style={styles.card}>
					<Text style={styles.cardTitle}>Recent activity</Text>
					<Text style={styles.cardText}>
						Groceries, Coffee, Transport, Subscriptions…
					</Text>
				</View>
			</ScrollView>
		</SafeAreaView>
	)
}

const styles = StyleSheet.create({
	container: { flex: 1, backgroundColor: '#fdfdfd' },
	header: {
		margin: 16,
		marginTop: 24,
		borderRadius: 24,
		padding: 18,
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
	time: { fontSize: 12, color: '#0f766e', opacity: 0.9, fontWeight: '700' },
	subtle: {
		marginTop: 10,
		fontSize: 13,
		color: '#0f766e',
		opacity: 0.8,
		fontWeight: '600',
	},
	value: { marginTop: 2, fontSize: 28, color: '#0f766e', fontWeight: '700' },
	content: { paddingHorizontal: 16, paddingBottom: 120, gap: 14 },
	card: {
		backgroundColor: '#fff',
		borderRadius: 24,
		padding: 16,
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
