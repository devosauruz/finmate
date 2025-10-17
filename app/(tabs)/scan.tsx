import { Ionicons } from '@expo/vector-icons'
import { LinearGradient } from 'expo-linear-gradient'
import React from 'react'
import { Platform, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function ScanScreen() {
	return (
		<SafeAreaView style={styles.container} edges={['top']}>
			<LinearGradient
				colors={['#a0e7e5', '#b9fbc0']}
				start={{ x: 0, y: 0 }}
				end={{ x: 1, y: 1 }}
				style={styles.scanCard}
			>
				<Ionicons
					name={Platform.select({ ios: 'ios-scan', android: 'md-scan' }) as any}
					size={48}
					color='#0f766e'
				/>
				<Text style={styles.title}>Scan receipt</Text>
				<Text style={styles.sub}>
					Use your camera to capture expenses quickly.
				</Text>
			</LinearGradient>
			<View style={styles.tipCard}>
				<Text style={styles.tipTitle}>Pro tip</Text>
				<Text style={styles.tipText}>
					Good lighting improves recognition and reduces corrections.
				</Text>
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
	scanCard: {
		borderRadius: 26,
		padding: 24,
		alignItems: 'center',
		...Platform.select({
			ios: {
				shadowColor: '#000',
				shadowOpacity: 0.06,
				shadowRadius: 12,
				shadowOffset: { width: 0, height: 8 },
			},
			android: { elevation: 6 },
		}),
	},
	title: { marginTop: 10, fontSize: 20, color: '#0f766e', fontWeight: '700' },
	sub: {
		marginTop: 6,
		fontSize: 14,
		color: '#0f766e',
		opacity: 0.85,
		textAlign: 'center',
		fontWeight: '600',
	},
	tipCard: {
		marginTop: 14,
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
	tipTitle: {
		fontSize: 16,
		color: '#0f172a',
		fontWeight: '700',
		marginBottom: 6,
	},
	tipText: { fontSize: 14, color: '#334155', fontWeight: '600', opacity: 0.8 },
})
