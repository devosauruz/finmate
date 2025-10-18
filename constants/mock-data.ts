// Mock data for development and testing
export const MOCK_TRANSACTIONS = [
	{
		icon: 'storefront',
		title: 'Supermarket',
		amount: "120,000 so'm",
		time: '13:45',
		category: 'Xaridlar',
	},
	{
		icon: 'car',
		title: 'Taksi',
		amount: "25,000 so'm",
		time: '12:30',
		category: 'Transport',
	},
	{
		icon: 'cafe',
		title: 'Kofe',
		amount: "15,000 so'm",
		time: '10:15',
		category: 'Ovqat',
	},
	{
		icon: 'restaurant',
		title: 'Pitsa',
		amount: "85,000 so'm",
		time: '19:20',
		category: 'Ovqat',
	},
	{
		icon: 'car-sport',
		title: 'Yoqilgʻi quyish shoxobchasi',
		amount: "200,000 so'm",
		time: '08:45',
		category: 'Transport',
	},
]

export const CHART_DATA = {
	data: [45, 62, 38, 71, 55, 48, 39],
	labels: ['D', 'S', 'Ch', 'P', 'J', 'Sh', 'Y'],
	stats: [
		{ color: '#10B981', label: 'Kam (0-40k)' },
		{ color: '#F59E0B', label: "O'rtacha (40-60k)" },
		{ color: '#EF4444', label: "Ko'p (60k+)" },
	],
	summary: [
		{ label: "O'rtacha kunlik", value: "51,000 so'm" },
		{ label: 'Eng kam', value: "38,000 so'm" },
		{ label: "Eng ko'p", value: "71,000 so'm" },
	],
}

export const REFRESH_CONFIG = {
	tintColor: '#3B82F6',
	colors: ['#3B82F6'],
	progressBackgroundColor: '#FFFFFF',
	title: 'Yangilanmoqda...',
	titleColor: '#6B7280',
}
