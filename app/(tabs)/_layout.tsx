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
import Svg, { Circle, Path, Rect } from 'react-native-svg'

// Brand colors matching screenshot design
const ACTIVE_COLOR = '#2b7bfb'
const ACTIVE_ICON = ACTIVE_COLOR
const ACTIVE_TEXT = ACTIVE_COLOR
const INACTIVE = '#9CA3AF' // Gray for inactive state

// SVG Icon Components
function HouseIcon({ color, size = 22 }: { color: string; size?: number }) {
	return (
		<Svg width={size} height={size} viewBox='0 0 24 24' fill='none'>
			<Path
				d='M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8'
				stroke={color}
				strokeWidth='2'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
			<Path
				d='M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'
				stroke={color}
				strokeWidth='2'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
		</Svg>
	)
}

function ChartIcon({ color, size = 22 }: { color: string; size?: number }) {
	return (
		<Svg width={size} height={size} viewBox='0 0 24 24' fill='none'>
			<Path
				d='M11 13H7'
				stroke={color}
				strokeWidth='2'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
			<Path
				d='M19 9h-4'
				stroke={color}
				strokeWidth='2'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
			<Path
				d='M3 3v16a2 2 0 0 0 2 2h16'
				stroke={color}
				strokeWidth='2'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
			<Rect
				x='15'
				y='5'
				width='4'
				height='12'
				rx='1'
				stroke={color}
				strokeWidth='2'
			/>
			<Rect
				x='7'
				y='8'
				width='4'
				height='9'
				rx='1'
				stroke={color}
				strokeWidth='2'
			/>
		</Svg>
	)
}

function ClockIcon({ color, size = 22 }: { color: string; size?: number }) {
	return (
		<Svg width={size} height={size} viewBox='0 0 24 24' fill='none'>
			<Path
				d='M14 2v4a2 2 0 0 0 2 2h4'
				stroke={color}
				strokeWidth='2'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
			<Path
				d='M16 22h2a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3'
				stroke={color}
				strokeWidth='2'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
			<Path
				d='M8 14v2.2l1.6 1'
				stroke={color}
				strokeWidth='2'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
			<Circle cx='8' cy='16' r='6' stroke={color} strokeWidth='2' />
		</Svg>
	)
}

function BotIcon({ color, size = 22 }: { color: string; size?: number }) {
	return (
		<Svg width={size} height={size} viewBox='0 0 24 24' fill='none'>
			<Path
				d='M12 6V2H8'
				stroke={color}
				strokeWidth='2'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
			<Path
				d='M15 11v2'
				stroke={color}
				strokeWidth='2'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
			<Path
				d='M2 12h2'
				stroke={color}
				strokeWidth='2'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
			<Path
				d='M20 12h2'
				stroke={color}
				strokeWidth='2'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
			<Path
				d='M20 16a2 2 0 0 1-2 2H8.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 4 20.286V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z'
				stroke={color}
				strokeWidth='2'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
			<Path
				d='M9 11v2'
				stroke={color}
				strokeWidth='2'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
		</Svg>
	)
}

function SquarePlusIcon({
	color,
	size = 22,
}: {
	color: string
	size?: number
}) {
	return (
		<Svg width={size} height={size} viewBox='0 0 24 24' fill='none'>
			<Rect
				width='18'
				height='18'
				x='3'
				y='3'
				rx='2'
				stroke={color}
				strokeWidth='2'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
			<Path
				d='M8 12h8'
				stroke={color}
				strokeWidth='2'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
			<Path
				d='M12 8v8'
				stroke={color}
				strokeWidth='2'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
		</Svg>
	)
}

function TabIcon({ name, focused }: { name: string; focused: boolean }) {
	const color = focused ? ACTIVE_ICON : INACTIVE

	return (
		<View style={[styles.iconWrapper, focused && styles.iconWrapperActive]}>
			{name === 'home' && <HouseIcon color={color} />}
			{name === 'analytics' && <ChartIcon color={color} />}
			{name === 'plus' && <SquarePlusIcon color={color} />}
			{name === 'history' && <ClockIcon color={color} />}
			{name === 'chatbot' && <BotIcon color={color} />}
		</View>
	)
}

function CustomTabBar({ state, descriptors, navigation }: any) {
	const insets = useSafeAreaInsets()
	return (
		<View style={styles.tabWrapper}>
			<View style={[styles.tabBar, { paddingBottom: insets.bottom }]}>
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

					const iconName =
						route.name === 'index'
							? 'home'
							: route.name === 'analytics'
							? 'analytics'
							: route.name === 'plus'
							? 'plus'
							: route.name === 'history'
							? 'history'
							: route.name === 'ai'
							? 'chatbot'
							: 'home'

					return (
						<TouchableOpacity
							key={route.key}
							onPress={onPress}
							style={styles.tabItem}
							activeOpacity={0.8}
						>
							<TabIcon name={iconName} focused={isFocused} />
							<Text
								style={isFocused ? styles.activeLabel : styles.inactiveLabel}
							>
								{label}
							</Text>
						</TouchableOpacity>
					)
				})}
			</View>
		</View>
	)
}

export default function TabLayout() {
	return (
		<Tabs
			screenOptions={{ headerShown: false }}
			tabBar={props => <CustomTabBar {...props} />}
		>
			<Tabs.Screen name='index' options={{ title: 'Asosiy' }} />
			<Tabs.Screen name='analytics' options={{ title: 'Tahlil' }} />
			<Tabs.Screen name='plus' options={{ title: 'Yangi' }} />
			<Tabs.Screen name='history' options={{ title: 'Tarix' }} />
			<Tabs.Screen name='ai' options={{ title: 'AI' }} />
		</Tabs>
	)
}

const styles = StyleSheet.create({
	tabWrapper: {
		position: 'absolute',
		left: 0,
		right: 0,
		bottom: 0,
	},
	tabBar: {
		paddingVertical: 8,
		paddingHorizontal: 16,
		flexDirection: 'row',
		justifyContent: 'space-around',
		alignItems: 'center',
		backgroundColor: '#ffffff',
		borderTopWidth: 0.5,
		borderTopColor: '#E5E7EB',
		...Platform.select({
			ios: {
				shadowColor: '#000000',
				shadowOpacity: 0.05,
				shadowRadius: 8,
				shadowOffset: { width: 0, height: -2 },
			},
			android: { elevation: 4 },
		}),
	},
	tabItem: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
		paddingVertical: 8,
		paddingHorizontal: 4,
	},
	iconWrapper: {
		width: 28,
		height: 28,
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: 'transparent',
	},
	iconWrapperActive: {
		backgroundColor: 'transparent',
	},
	activeLabel: {
		marginTop: 4,
		fontSize: 11,
		color: ACTIVE_TEXT,
		fontWeight: '600',
	},
	inactiveLabel: {
		marginTop: 4,
		fontSize: 11,
		color: INACTIVE,
		fontWeight: '500',
	},
})
