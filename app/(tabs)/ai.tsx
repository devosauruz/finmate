import { Header } from '@/components'
import { Ionicons } from '@expo/vector-icons'
import React, { useRef, useState } from 'react'
import {
	FlatList,
	KeyboardAvoidingView,
	Platform,
	ScrollView,
	StyleSheet,
	Text,
	TextInput,
	TouchableOpacity,
	View,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

interface Message {
	id: string
	text: string
	isUser: boolean
	timestamp: Date
	isTyping?: boolean
}

interface QuickAction {
	id: string
	title: string
	icon: string
	color: string
	gradient: string[]
	action: () => void
}

export default function AIChatScreen() {
	const insets = useSafeAreaInsets()
	const flatListRef = useRef<FlatList>(null)
	const [showWelcome, setShowWelcome] = useState(true)
	const [messages, setMessages] = useState<Message[]>([])
	const [inputText, setInputText] = useState('')
	const [isTyping, setIsTyping] = useState(false)

	const clearChat = () => {
		setMessages([])
		setShowWelcome(true)
		setInputText('')
	}

	const quickActions: QuickAction[] = [
		{
			id: '1',
			title: 'Xarajat tahlili',
			icon: 'analytics',
			color: '#F59E0B',
			gradient: ['#FEF3C7', '#FDE68A'],
			action: () =>
				handleQuickAction(
					"Xarajatlarimni tahlil qiling va qanday tejash mumkinligini ko'rsating"
				),
		},
		{
			id: '2',
			title: 'Byudjet yaratish',
			icon: 'calculator',
			color: '#0F172A',
			gradient: ['#F1F5F9', '#E2E8F0'],
			action: () =>
				handleQuickAction('Menga oylik byudjet yaratishda yordam bering'),
		},
		{
			id: '3',
			title: 'Investitsiya',
			icon: 'trending-up',
			color: '#059669',
			gradient: ['#D1FAE5', '#A7F3D0'],
			action: () =>
				handleQuickAction(
					'Investitsiya qilish uchun eng yaxshi variantlarni tavsiya qiling'
				),
		},
		{
			id: '4',
			title: 'Moliyaviy hisobot',
			icon: 'document-text',
			color: '#7C3AED',
			gradient: ['#F3E8FF', '#E9D5FF'],
			action: () =>
				handleQuickAction(
					'Mening moliyaviy holatim haqida batafsil hisobot tayyorlang'
				),
		},
	]

	const handleQuickAction = (message: string) => {
		setInputText(message)
		setShowWelcome(false)
	}

	const getAIResponse = (userMessage: string): string => {
		const message = userMessage.toLowerCase()

		// Xarajat tahlili
		if (message.includes('xarajat') || message.includes('tahlil')) {
			return "Xarajatlaringizni tahlil qilish uchun quyidagi maslahatlarni beraman:\n\n• Oylik xarajatlaringizni kategoriyalarga bo'ling (oziq-ovqat, transport, kiyim-kechak)\n• Eng katta xarajat manbalarini aniqlang\n• Tejash imkoniyatlarini qidiring\n• Byudjet yarating va unga amal qiling\n\nQaysi kategoriyada ko'proq xarajat qilayapsiz?"
		}

		// Byudjet yaratish
		if (message.includes('byudjet') || message.includes('budget')) {
			return "Byudjet yaratish uchun 50/30/20 qoidasini qo'llang:\n\n• 50% - asosiy ehtiyojlar (uy, oziq-ovqat, transport)\n• 30% - xohishlar (dam olish, kiyim-kechak)\n• 20% - jamg'arish va qarzlar\n\nOylik daromadingizni kiriting, men sizga batafsil byudjet tayyorlayman."
		}

		// Investitsiya
		if (message.includes('investitsiya') || message.includes('investment')) {
			return "Investitsiya qilish uchun quyidagi variantlarni tavsiya qilaman:\n\n• Bank depozitlari (xavfsiz, kam daromad)\n• Davlat obligatsiyalari (o'rtacha xavf)\n• Aksiyalar (yuqori xavf, yuqori daromad)\n• Kriptovalyutalar (juda yuqori xavf)\n\nQancha mablag' va qancha muddatga investitsiya qilmoqchisiz?"
		}

		// Moliyaviy hisobot
		if (message.includes('hisobot') || message.includes('report')) {
			return "Moliyaviy hisobot tayyorlash uchun quyidagi ma'lumotlar kerak:\n\n• Oylik daromad\n• Barcha xarajatlar\n• Qarzlar va majburiyatlar\n• Jamg'armalar\n• Investitsiyalar\n\nBu ma'lumotlarni bering, men batafsil tahlil qilaman."
		}

		// Umumiy javoblar
		const generalResponses = [
			"Bu masala bo'yicha sizga yordam berishim mumkin. Batafsilroq ma'lumot bering.",
			"Moliyaviy masalalar bo'yicha professional tavsiyalar beraman. Savolingizni aniqroq qilib yozing.",
			"Sizning moliyaviy holatingizni tahlil qilish uchun qo'shimcha ma'lumot kerak.",
			'Bu mavzuda sizga foydali maslahatlar beraman. Qaysi sohada yordam kerak?',
		]

		return generalResponses[Math.floor(Math.random() * generalResponses.length)]
	}

	const sendMessage = () => {
		if (inputText.trim()) {
			// Hide welcome screen when user sends first message
			if (showWelcome) {
				setShowWelcome(false)
			}

			const userMessage = inputText.trim()
			const newMessage: Message = {
				id: Date.now().toString(),
				text: userMessage,
				isUser: true,
				timestamp: new Date(),
			}
			setMessages(prev => [...prev, newMessage])
			setInputText('')
			setIsTyping(true)

			// Scroll to bottom
			setTimeout(() => {
				flatListRef.current?.scrollToEnd({ animated: true })
			}, 100)

			// Generate AI response
			setTimeout(() => {
				const aiResponseText = getAIResponse(userMessage)
				const aiResponse: Message = {
					id: (Date.now() + 1).toString(),
					text: aiResponseText,
					isUser: false,
					timestamp: new Date(),
				}
				setMessages(prev => [...prev, aiResponse])
				setIsTyping(false)

				// Scroll to bottom after response
				setTimeout(() => {
					flatListRef.current?.scrollToEnd({ animated: true })
				}, 100)
			}, 1200)
		}
	}

	const renderMessage = ({ item }: { item: Message }) => (
		<View
			style={[
				styles.messageContainer,
				item.isUser ? styles.userMessage : styles.aiMessage,
			]}
		>
			{item.isUser ? (
				<View style={styles.userBubble}>
					<Text style={styles.userText}>{item.text}</Text>
					<Text style={styles.userTimestamp}>
						{item.timestamp.toLocaleTimeString('uz-UZ', {
							hour: '2-digit',
							minute: '2-digit',
						})}
					</Text>
				</View>
			) : (
				<View style={styles.aiMessageWrapper}>
					<View style={styles.aiAvatar}>
						<Ionicons name='sparkles' size={14} color='#0F172A' />
					</View>
					<View style={styles.aiBubble}>
						<Text style={styles.aiText}>{item.text}</Text>
						<Text style={styles.aiTimestamp}>
							{item.timestamp.toLocaleTimeString('uz-UZ', {
								hour: '2-digit',
								minute: '2-digit',
							})}
						</Text>
					</View>
				</View>
			)}
		</View>
	)

	const renderTypingIndicator = () => (
		<View style={styles.messageContainer}>
			<View style={styles.aiMessageWrapper}>
				<View style={styles.aiAvatar}>
					<Ionicons name='sparkles' size={14} color='#0F172A' />
				</View>
				<View style={styles.typingBubble}>
					<View style={styles.typingDots}>
						<View style={[styles.dot, styles.dot1]} />
						<View style={[styles.dot, styles.dot2]} />
						<View style={[styles.dot, styles.dot3]} />
					</View>
				</View>
			</View>
		</View>
	)

	const renderWelcomeScreen = () => (
		<ScrollView
			style={styles.welcomeScrollView}
			contentContainerStyle={styles.welcomeContent}
			showsVerticalScrollIndicator={false}
		>
			<View style={styles.welcomeHeader}>
				<View style={styles.welcomeIconContainer}>
					<Ionicons name='sparkles' size={28} color='#0F172A' />
				</View>
				<Text style={styles.welcomeTitle}>Script ga xush kelibsiz</Text>
				<Text style={styles.welcomeSubtitle}>
					Vazifani yozing va Chat qolgan ishlarni bajaradi.{'\n'}
					Qayerdan boshlashni bilmayapsizmi?
				</Text>
			</View>

			<View style={styles.quickActionsGrid}>
				{quickActions.map((action, index) => (
					<TouchableOpacity
						key={action.id}
						style={[
							styles.quickActionButton,
							{ backgroundColor: action.gradient[0] },
						]}
						onPress={action.action}
						activeOpacity={0.7}
					>
						<View style={styles.quickActionContent}>
							<View
								style={[
									styles.quickActionIcon,
									{ backgroundColor: action.color },
								]}
							>
								<Ionicons name={action.icon as any} size={18} color='#FFFFFF' />
							</View>
							<Text style={styles.quickActionText}>{action.title}</Text>
							<View style={styles.quickActionAdd}>
								<Ionicons name='add' size={12} color='#64748B' />
							</View>
						</View>
					</TouchableOpacity>
				))}
			</View>

			<View style={styles.welcomeFooter}>
				<Text style={styles.welcomeFooterText}>
					Yoki quyidagi maydonda savolingizni yozing
				</Text>
			</View>
		</ScrollView>
	)

	return (
		<View style={[styles.container, { paddingTop: insets.top }]}>
			<Header
				balanceLabel='AI Yordamchi'
				balanceAmount='Script'
				onAvatarPress={clearChat}
				onNotificationPress={() => console.log('Notification pressed')}
			/>

			{showWelcome ? (
				<View
					style={[
						styles.welcomeContainer,
						{ paddingBottom: insets.bottom + 120 }, // Input area uchun joy
					]}
				>
					{renderWelcomeScreen()}
				</View>
			) : (
				<KeyboardAvoidingView
					style={styles.chatContainer}
					behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
					keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
				>
					{/* Chat Messages */}
					<FlatList
						ref={flatListRef}
						data={messages}
						renderItem={renderMessage}
						keyExtractor={item => item.id}
						style={styles.messagesList}
						contentContainerStyle={[
							styles.messagesContent,
							{ paddingBottom: insets.bottom + 120 }, // Input area uchun joy
						]}
						showsVerticalScrollIndicator={false}
						ListFooterComponent={isTyping ? renderTypingIndicator : null}
					/>
				</KeyboardAvoidingView>
			)}

			{/* Input Area - Fixed at bottom above tab bar */}
			<View
				style={[
					styles.inputContainer,
					{
						paddingBottom: Math.max(insets.bottom, 16) + 8,
						transform: [{ translateY: -80 }], // Bottom navigation ustiga ko'tarish
					},
				]}
			>
				<View style={styles.inputWrapper}>
					<View style={styles.inputField}>
						<TextInput
							style={styles.textInput}
							value={inputText}
							onChangeText={setInputText}
							placeholder="Eng so'nggi..."
							placeholderTextColor='#94A3B8'
							multiline
							maxLength={3000}
							returnKeyType='send'
							onSubmitEditing={() => sendMessage()}
							blurOnSubmit={false}
						/>
						<TouchableOpacity
							style={[
								styles.sendButton,
								!inputText.trim() && styles.sendButtonDisabled,
							]}
							onPress={sendMessage}
							disabled={!inputText.trim() || isTyping}
							activeOpacity={0.8}
						>
							<Ionicons
								name='send'
								size={16}
								color={inputText.trim() ? '#FFFFFF' : '#94A3B8'}
							/>
						</TouchableOpacity>
					</View>
				</View>

				{/* Bottom Options */}
				<View style={styles.bottomOptions}>
					<View style={styles.bottomOptionsLeft}>
						<TouchableOpacity
							style={styles.bottomOption}
							activeOpacity={0.7}
							onPress={() => {
								// TODO: Implement file attachment
								console.log('Attach file')
							}}
						>
							<Ionicons name='attach' size={14} color='#64748B' />
							<Text style={styles.bottomOptionText}>Biriktirish</Text>
						</TouchableOpacity>
						<TouchableOpacity
							style={styles.bottomOption}
							activeOpacity={0.7}
							onPress={() => {
								// TODO: Implement voice message
								console.log('Voice message')
							}}
						>
							<Ionicons name='mic' size={14} color='#64748B' />
							<Text style={styles.bottomOptionText}>Ovozli xabar</Text>
						</TouchableOpacity>
						<TouchableOpacity
							style={styles.bottomOption}
							activeOpacity={0.7}
							onPress={() => {
								// Show quick actions again
								setShowWelcome(true)
							}}
						>
							<Ionicons name='folder-open' size={14} color='#64748B' />
							<Text style={styles.bottomOptionText}>
								Promptlarni ko&apos;rish
							</Text>
						</TouchableOpacity>
					</View>
					<View style={styles.characterCountContainer}>
						<Text
							style={[
								styles.characterCount,
								inputText.length > 2500 && styles.characterCountWarning,
							]}
						>
							{inputText.length}/3,000
						</Text>
					</View>
				</View>
			</View>
		</View>
	)
}

const styles = StyleSheet.create({
	// Layout styles - shadcn/ui inspired
	container: {
		flex: 1,
		backgroundColor: '#FFFFFF',
	},
	chatContainer: {
		flex: 1,
	},
	messagesList: {
		flex: 1,
	},
	messagesContent: {
		paddingHorizontal: 16,
		paddingVertical: 20,
		paddingBottom: 8,
	},

	// Welcome screen styles - shadcn/ui design system
	welcomeContainer: {
		flex: 1,
		backgroundColor: '#FFFFFF',
	},
	welcomeScrollView: {
		flex: 1,
		backgroundColor: '#FFFFFF',
	},
	welcomeContent: {
		flexGrow: 1,
		paddingHorizontal: 20,
		paddingVertical: 32,
	},
	welcomeHeader: {
		alignItems: 'center',
		marginBottom: 48,
	},
	welcomeIconContainer: {
		width: 56,
		height: 56,
		borderRadius: 12,
		backgroundColor: '#F8FAFC',
		alignItems: 'center',
		justifyContent: 'center',
		marginBottom: 20,
		borderWidth: 1,
		borderColor: '#E2E8F0',
		shadowColor: '#000000',
		shadowOffset: { width: 0, height: 1 },
		shadowOpacity: 0.05,
		shadowRadius: 2,
		elevation: 1,
	},
	welcomeTitle: {
		fontSize: 24,
		fontWeight: '700',
		color: '#0F172A',
		marginBottom: 12,
		textAlign: 'center',
		letterSpacing: -0.025,
	},
	welcomeSubtitle: {
		fontSize: 15,
		color: '#64748B',
		textAlign: 'center',
		lineHeight: 22,
		fontWeight: '400',
	},
	quickActionsGrid: {
		flexDirection: 'row',
		flexWrap: 'wrap',
		justifyContent: 'space-between',
		gap: 12,
		marginBottom: 32,
	},
	quickActionButton: {
		width: '48%',
		height: 112,
		borderRadius: 12,
		padding: 16,
		shadowColor: '#000000',
		shadowOffset: { width: 0, height: 1 },
		shadowOpacity: 0.05,
		shadowRadius: 2,
		elevation: 1,
		borderWidth: 1,
		borderColor: '#E2E8F0',
	},
	quickActionContent: {
		flex: 1,
		justifyContent: 'space-between',
	},
	quickActionIcon: {
		width: 32,
		height: 32,
		borderRadius: 8,
		alignItems: 'center',
		justifyContent: 'center',
		marginBottom: 8,
	},
	quickActionText: {
		fontSize: 14,
		fontWeight: '600',
		color: '#0F172A',
		lineHeight: 20,
	},
	quickActionAdd: {
		alignSelf: 'flex-end',
		width: 20,
		height: 20,
		borderRadius: 10,
		backgroundColor: '#F1F5F9',
		alignItems: 'center',
		justifyContent: 'center',
	},
	welcomeFooter: {
		alignItems: 'center',
		paddingTop: 16,
	},
	welcomeFooterText: {
		fontSize: 13,
		color: '#64748B',
		fontWeight: '500',
	},

	// Message styles - shadcn/ui inspired
	messageContainer: {
		marginVertical: 4,
	},
	userMessage: {
		alignItems: 'flex-end',
	},
	aiMessage: {
		alignItems: 'flex-start',
	},
	aiMessageWrapper: {
		flexDirection: 'row',
		alignItems: 'flex-end',
		maxWidth: '85%',
	},
	aiAvatar: {
		width: 28,
		height: 28,
		borderRadius: 8,
		backgroundColor: '#F8FAFC',
		alignItems: 'center',
		justifyContent: 'center',
		marginRight: 8,
		borderWidth: 1,
		borderColor: '#E2E8F0',
	},

	// Bubble styles - shadcn/ui design
	userBubble: {
		backgroundColor: '#0F172A',
		paddingHorizontal: 14,
		paddingVertical: 10,
		borderRadius: 12,
		borderBottomRightRadius: 4,
		maxWidth: '85%',
		shadowColor: '#000000',
		shadowOffset: { width: 0, height: 1 },
		shadowOpacity: 0.05,
		shadowRadius: 2,
		elevation: 1,
	},
	aiBubble: {
		backgroundColor: '#FFFFFF',
		paddingHorizontal: 14,
		paddingVertical: 10,
		borderRadius: 12,
		borderBottomLeftRadius: 4,
		borderWidth: 1,
		borderColor: '#E2E8F0',
		shadowColor: '#000000',
		shadowOffset: { width: 0, height: 1 },
		shadowOpacity: 0.05,
		shadowRadius: 2,
		elevation: 1,
	},
	typingBubble: {
		backgroundColor: '#FFFFFF',
		paddingHorizontal: 14,
		paddingVertical: 10,
		borderRadius: 12,
		borderBottomLeftRadius: 4,
		borderWidth: 1,
		borderColor: '#E2E8F0',
	},

	// Text styles - shadcn/ui typography
	userText: {
		color: '#FFFFFF',
		fontSize: 14,
		lineHeight: 20,
		fontWeight: '500',
	},
	aiText: {
		color: '#0F172A',
		fontSize: 14,
		lineHeight: 20,
		fontWeight: '400',
	},
	userTimestamp: {
		color: '#94A3B8',
		fontSize: 11,
		marginTop: 4,
		fontWeight: '500',
	},
	aiTimestamp: {
		color: '#64748B',
		fontSize: 11,
		marginTop: 4,
		fontWeight: '500',
	},

	// Typing indicator
	typingDots: {
		flexDirection: 'row',
		alignItems: 'center',
	},
	dot: {
		width: 6,
		height: 6,
		borderRadius: 3,
		backgroundColor: '#9CA3AF',
		marginHorizontal: 2,
	},
	dot1: {
		opacity: 0.4,
	},
	dot2: {
		opacity: 0.7,
	},
	dot3: {
		opacity: 1,
	},

	// Input styles - shadcn/ui design
	inputContainer: {
		position: 'absolute',
		left: 0,
		right: 0,
		bottom: 0,
		paddingHorizontal: 16,
		paddingTop: 12,
		paddingBottom: 8,
		backgroundColor: '#FFFFFF',
		borderTopWidth: 1,
		borderTopColor: '#E2E8F0',
		shadowColor: '#000000',
		shadowOffset: { width: 0, height: -2 },
		shadowOpacity: 0.08,
		shadowRadius: 8,
		elevation: 8,
		zIndex: 1000,
	},
	inputWrapper: {
		backgroundColor: 'transparent',
		borderRadius: 0,
		paddingHorizontal: 0,
		paddingVertical: 0,
		borderWidth: 0,
		shadowColor: 'transparent',
		shadowOffset: { width: 0, height: 0 },
		shadowOpacity: 0,
		shadowRadius: 0,
		elevation: 0,
	},
	inputField: {
		flexDirection: 'row',
		alignItems: 'flex-end',
		backgroundColor: '#F8FAFC',
		borderRadius: 12,
		paddingHorizontal: 16,
		paddingVertical: 12,
		borderWidth: 1,
		borderColor: '#E2E8F0',
		shadowColor: '#000000',
		shadowOffset: { width: 0, height: 1 },
		shadowOpacity: 0.05,
		shadowRadius: 3,
		elevation: 2,
		minHeight: 48,
	},
	textInput: {
		flex: 1,
		fontSize: 15,
		color: '#0F172A',
		maxHeight: 120,
		paddingVertical: 0,
		fontWeight: '400',
		lineHeight: 20,
		textAlignVertical: 'top',
	},
	sendButton: {
		width: 36,
		height: 36,
		borderRadius: 8,
		backgroundColor: '#0F172A',
		alignItems: 'center',
		justifyContent: 'center',
		marginLeft: 12,
		shadowColor: '#000000',
		shadowOffset: { width: 0, height: 1 },
		shadowOpacity: 0.15,
		shadowRadius: 3,
		elevation: 3,
	},
	sendButtonDisabled: {
		backgroundColor: '#E2E8F0',
		shadowOpacity: 0,
		elevation: 0,
	},

	// Bottom options styles - shadcn/ui
	bottomOptions: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		marginTop: 12,
		paddingHorizontal: 0,
	},
	bottomOptionsLeft: {
		flexDirection: 'row',
		alignItems: 'center',
		flex: 1,
	},
	bottomOption: {
		flexDirection: 'row',
		alignItems: 'center',
		paddingVertical: 8,
		paddingHorizontal: 8,
		marginRight: 12,
		borderRadius: 6,
		backgroundColor: 'transparent',
	},
	bottomOptionText: {
		fontSize: 12,
		color: '#64748B',
		marginLeft: 4,
		fontWeight: '500',
	},
	characterCountContainer: {
		backgroundColor: '#F1F5F9',
		paddingHorizontal: 6,
		paddingVertical: 2,
		borderRadius: 4,
	},
	characterCount: {
		fontSize: 11,
		color: '#64748B',
		fontWeight: '500',
	},
	characterCountWarning: {
		color: '#EF4444',
		fontWeight: '600',
	},
})
