import { Ionicons } from '@expo/vector-icons'
import { LinearGradient } from 'expo-linear-gradient'
import { Tabs } from 'expo-router'
import React from 'react'
import {
	Platform,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const pastel = {
	active: ['#a0e7e5', '#b9fbc0'] as const,
	activeAlt: ['#ffd6a5', '#ffb085'] as const,
	bar: ['#ffffff', '#f7f7f7'] as const,
} as const

function GlowIcon({ name, focused }: { name: string; focused: boolean }) {
	return (
		<View style={focused ? styles.iconGlow : undefined}>
			<Ionicons
				name={Platform.select({
					ios: `ios-${name}` as any,
					android: `md-${name}` as any,
					default: name as any,
				})}
				size={22}
				color={focused ? '#0f766e' : '#b0b0b5'}
			/>
		</View>
	)
}

function CustomTabBar({ state, descriptors, navigation }: any) {
	const insets = useSafeAreaInsets()
	return (
		<View
			style={[
				styles.tabWrapper,
				{ bottom: insets.bottom > 0 ? insets.bottom : 14 },
			]}
		>
			<LinearGradient
				colors={pastel.bar}
				start={{ x: 0, y: 0 }}
				end={{ x: 1, y: 1 }}
				style={[
					styles.tabBar,
					insets.bottom > 0 ? { paddingBottom: 10 } : null,
				]}
			>
				{state.routes.map((route: any, index: number) => {
					const { options } = descriptors[route.key]
					const label =
						options.tabBarLabel !== undefined
							? options.tabBarLabel
							: options.title !== undefined
							? options.title
							: route.name

					const isFocused = state.index === index

					const onPress = () => {
						navigation.navigate(route.name)
					}

					if (route.name === 'scan') {
						return (
							<View key={route.key} style={styles.scanContainer}>
								<TouchableOpacity
									onPress={onPress}
									activeOpacity={0.9}
									style={styles.scanButtonShadow}
								>
									<LinearGradient
										colors={isFocused ? pastel.activeAlt : pastel.active}
										start={{ x: 0, y: 0 }}
										end={{ x: 1, y: 1 }}
										style={styles.scanButton}
									>
										<GlowIcon name='scan' focused />
									</LinearGradient>
								</TouchableOpacity>
							</View>
						)
					}

					const iconName =
						route.name === 'index'
							? 'home'
							: route.name === 'analytics'
							? 'stats-chart'
							: route.name === 'history'
							? 'chatbubbles'
							: route.name === 'profile'
							? 'person'
							: 'ellipse'

					return (
						<TouchableOpacity
							key={route.key}
							onPress={onPress}
							style={styles.tabItem}
							activeOpacity={0.9}
						>
							{isFocused ? (
								<LinearGradient
									colors={pastel.active}
									start={{ x: 0, y: 0 }}
									end={{ x: 1, y: 1 }}
									style={styles.activePill}
								>
									<GlowIcon name={iconName} focused />
									<Text style={styles.activeLabel}>{label}</Text>
								</LinearGradient>
							) : (
								<View style={styles.inactivePill}>
									<GlowIcon name={iconName} focused={false} />
									<Text style={styles.inactiveLabel}>{label}</Text>
								</View>
							)}
						</TouchableOpacity>
					)
				})}
			</LinearGradient>
		</View>
	)
}

export default function TabLayout() {
	return (
		<Tabs
			screenOptions={{ headerShown: false, tabBarStyle: { display: 'none' } }}
			tabBar={props => <CustomTabBar {...props} />}
		>
			<Tabs.Screen name='index' options={{ title: 'Home' }} />
			<Tabs.Screen name='analytics' options={{ title: 'Analytics' }} />
			<Tabs.Screen name='scan' options={{ title: 'Scan' }} />
			<Tabs.Screen name='history' options={{ title: 'History' }} />
			<Tabs.Screen name='profile' options={{ title: 'Profile' }} />
		</Tabs>
	)
}

const styles = StyleSheet.create({
	tabWrapper: {
		position: 'absolute',
		left: 0,
		right: 0,
		bottom: 14,
	},
	tabBar: {
		marginHorizontal: 16,
		borderRadius: 26,
		padding: 10,
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		backgroundColor: '#ffffff',
		...Platform.select({
			ios: {
				shadowColor: '#000000',
				shadowOpacity: 0.08,
				shadowRadius: 12,
				shadowOffset: { width: 0, height: 6 },
			},
			android: { elevation: 8 },
		}),
	},
	tabItem: {
		flex: 1,
		alignItems: 'center',
		paddingHorizontal: 6,
	},
	activePill: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		paddingHorizontal: 14,
		paddingVertical: 10,
		borderRadius: 18,
		gap: 8,
	},
	inactivePill: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		paddingHorizontal: 14,
		paddingVertical: 10,
		borderRadius: 18,
	},
	activeLabel: {
		fontSize: 13,
		color: '#0f766e',
		fontWeight: '600',
	},
	inactiveLabel: {
		fontSize: 12,
		color: '#b0b0b5',
		fontWeight: '600',
	},
	iconGlow: {
		...Platform.select({
			ios: {
				shadowColor: '#7de3d7',
				shadowOpacity: 0.9,
				shadowRadius: 8,
				shadowOffset: { width: 0, height: 0 },
			},
			android: {},
		}),
	},
	scanContainer: { width: 72, alignItems: 'center' },
	scanButtonShadow: {
		borderRadius: 24,
		...Platform.select({
			ios: {
				shadowColor: '#ffb085',
				shadowOpacity: 0.35,
				shadowRadius: 12,
				shadowOffset: { width: 0, height: 8 },
			},
			android: { elevation: 10 },
		}),
	},
	scanButton: {
		width: 56,
		height: 56,
		borderRadius: 20,
		alignItems: 'center',
		justifyContent: 'center',
		borderWidth: 1,
		borderColor: '#ffffffaa',
	},
})
