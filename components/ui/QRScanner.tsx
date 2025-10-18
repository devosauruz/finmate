import { Ionicons } from '@expo/vector-icons'
import React, { useState } from 'react'
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native'

interface QRScannerProps {
	onScan?: (data: string) => void
	onClose?: () => void
}

export function QRScanner({ onScan, onClose }: QRScannerProps) {
	const [isScanning, setIsScanning] = useState(false)

	const handleScan = () => {
		setIsScanning(true)
		// Simulate QR scan
		setTimeout(() => {
			setIsScanning(false)
			const mockData = 'https://example.com/payment/12345'
			onScan?.(mockData)
			Alert.alert('QR Code Scanned', `Data: ${mockData}`)
		}, 2000)
	}

	const handleClose = () => {
		setIsScanning(false)
		onClose?.()
	}

	return (
		<View style={styles.container}>
			{/* Header */}
			<View style={styles.header}>
				<Text style={styles.title}>QR Scanner</Text>
				<TouchableOpacity style={styles.closeButton} onPress={handleClose}>
					<Ionicons name='close' size={24} color='#6B7280' />
				</TouchableOpacity>
			</View>

			{/* Scanner Card */}
			<View style={styles.scannerCard}>
				<View style={styles.scannerContent}>
					{/* Scanner Icon */}
					<View style={styles.scannerIcon}>
						<Ionicons
							name={isScanning ? 'scan' : 'qr-code'}
							size={32}
							color='#3B82F6'
						/>
					</View>

					{/* Scanner Info */}
					<View style={styles.scannerInfo}>
						<Text style={styles.scannerTitle}>
							{isScanning ? 'Scanning...' : 'Scan QR Code'}
						</Text>
						<Text style={styles.scannerDescription}>
							{isScanning
								? 'Point your camera at the QR code'
								: 'Tap to start scanning'}
						</Text>
					</View>
				</View>

				{/* Action Button */}
				<TouchableOpacity
					style={[styles.scanButton, isScanning && styles.scanButtonActive]}
					onPress={handleScan}
					disabled={isScanning}
				>
					<Ionicons
						name={isScanning ? 'stop' : 'camera'}
						size={20}
						color='#FFFFFF'
					/>
					<Text style={styles.scanButtonText}>
						{isScanning ? 'Stop' : 'Start Scan'}
					</Text>
				</TouchableOpacity>

				{/* Bottom Border */}
				<View style={styles.cardBorder} />
			</View>

			{/* Recent Scans */}
			<View style={styles.recentScans}>
				<Text style={styles.recentTitle}>Recent Scans</Text>
				<View style={styles.scanHistory}>
					<View style={styles.historyItem}>
						<View style={styles.historyIcon}>
							<Ionicons name='link' size={16} color='#10B981' />
						</View>
						<Text style={styles.historyText}>
							https://example.com/payment/12345
						</Text>
						<Text style={styles.historyTime}>2 min ago</Text>
					</View>
					<View style={styles.historyItem}>
						<View style={styles.historyIcon}>
							<Ionicons name='card' size={16} color='#F59E0B' />
						</View>
						<Text style={styles.historyText}>Card: ****1234</Text>
						<Text style={styles.historyTime}>5 min ago</Text>
					</View>
				</View>
			</View>
		</View>
	)
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: '#F8FAFC',
		padding: 16,
	},
	header: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		marginBottom: 24,
	},
	title: {
		fontSize: 20,
		fontWeight: '700',
		color: '#0F172A',
	},
	closeButton: {
		width: 40,
		height: 40,
		borderRadius: 20,
		backgroundColor: '#FFFFFF',
		alignItems: 'center',
		justifyContent: 'center',
		shadowColor: '#000',
		shadowOffset: {
			width: 0,
			height: 2,
		},
		shadowOpacity: 0.1,
		shadowRadius: 4,
		elevation: 2,
	},
	scannerCard: {
		backgroundColor: '#FFFFFF',
		borderRadius: 16,
		marginBottom: 24,
		shadowColor: '#000',
		shadowOffset: {
			width: 0,
			height: 2,
		},
		shadowOpacity: 0.1,
		shadowRadius: 8,
		elevation: 4,
		position: 'relative',
		overflow: 'hidden',
	},
	scannerContent: {
		padding: 20,
		flexDirection: 'row',
		alignItems: 'center',
	},
	scannerIcon: {
		width: 60,
		height: 60,
		borderRadius: 30,
		backgroundColor: '#EBF4FF',
		alignItems: 'center',
		justifyContent: 'center',
		marginRight: 16,
	},
	scannerInfo: {
		flex: 1,
	},
	scannerTitle: {
		fontSize: 18,
		fontWeight: '600',
		color: '#0F172A',
		marginBottom: 4,
	},
	scannerDescription: {
		fontSize: 14,
		color: '#6B7280',
		lineHeight: 20,
	},
	scanButton: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: '#3B82F6',
		margin: 20,
		paddingVertical: 12,
		paddingHorizontal: 24,
		borderRadius: 12,
	},
	scanButtonActive: {
		backgroundColor: '#EF4444',
	},
	scanButtonText: {
		color: '#FFFFFF',
		fontSize: 16,
		fontWeight: '600',
		marginLeft: 8,
	},
	cardBorder: {
		position: 'absolute',
		bottom: 0,
		left: 0,
		right: 0,
		height: 3,
		backgroundColor: '#3B82F6',
	},
	recentScans: {
		backgroundColor: '#FFFFFF',
		borderRadius: 16,
		padding: 20,
		shadowColor: '#000',
		shadowOffset: {
			width: 0,
			height: 2,
		},
		shadowOpacity: 0.1,
		shadowRadius: 8,
		elevation: 4,
	},
	recentTitle: {
		fontSize: 16,
		fontWeight: '600',
		color: '#0F172A',
		marginBottom: 16,
	},
	scanHistory: {
		gap: 12,
	},
	historyItem: {
		flexDirection: 'row',
		alignItems: 'center',
		paddingVertical: 8,
	},
	historyIcon: {
		width: 32,
		height: 32,
		borderRadius: 16,
		backgroundColor: '#F3F4F6',
		alignItems: 'center',
		justifyContent: 'center',
		marginRight: 12,
	},
	historyText: {
		flex: 1,
		fontSize: 14,
		color: '#374151',
		fontWeight: '500',
	},
	historyTime: {
		fontSize: 12,
		color: '#9CA3AF',
	},
})
