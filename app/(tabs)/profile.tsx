import { LinearGradient } from 'expo-linear-gradient'
import React from 'react'
import { Platform, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function ProfileScreen() {
	return (
		<SafeAreaView style={styles.container} edges={['top']}>
			<LinearGradient
				colors={['#a0e7e5', '#b9fbc0']}
				start={{ x: 0, y: 0 }}
				end={{ x: 1, y: 1 }}
				style={styles.header}
			>
				<Text style={styles.name}>Your Profile</Text>
				<Text style={styles.sub}>Personal settings and preferences</Text>
			</LinearGradient>
			<View style={styles.card}>
				<Text style={styles.cardTitle}>Account</Text>
				<Text style={styles.cardText}>Email, password, and security</Text>
			</View>
			<View style={styles.card}>
				<Text style={styles.cardTitle}>Notifications</Text>
				<Text style={styles.cardText}>Manage reminders and alerts</Text>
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
	name: { fontSize: 20, color: '#0f766e', fontWeight: '700' },
	sub: {
		marginTop: 4,
		fontSize: 13,
		color: '#0f766e',
		opacity: 0.85,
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
