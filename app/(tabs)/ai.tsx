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
	action: () => void
}

export default function AIChatScreen() {
	const insets = useSafeAreaInsets()
	const flatListRef = useRef<FlatList>(null)
	const [showWelcome, setShowWelcome] = useState(true)
	const [messages, setMessages] = useState<Message[]>([])
	const [inputText, setInputText] = useState('')
	const [isTyping, setIsTyping] = useState(false)

	const quickActions: QuickAction[] = [
		{
			id: '1',
			title: 'Xarajat tahlili',
			icon: 'analytics',
			color: '#FEF3C7',
			action: () =>
				handleQuickAction(
					"Xarajatlarimni tahlil qiling va qanday tejash mumkinligini ko'rsating"
				),
		},
		{
			id: '2',
			title: 'Byudjet yaratish',
			icon: 'calculator',
			color: '#DBEAFE',
			action: () =>
				handleQuickAction('Menga oylik byudjet yaratishda yordam bering'),
		},
		{
			id: '3',
			title: 'Investitsiya tavsiyasi',
			icon: 'trending-up',
			color: '#D1FAE5',
			action: () =>
				handleQuickAction(
					'Investitsiya qilish uchun eng yaxshi variantlarni tavsiya qiling'
				),
		},
		{
			id: '4',
			title: 'Moliyaviy hisobot',
			icon: 'document-text',
			color: '#FCE7F3',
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

	const sendMessage = () => {
		if (inputText.trim()) {
			// Hide welcome screen when user sends first message
			if (showWelcome) {
				setShowWelcome(false)
			}

			const newMessage: Message = {
				id: Date.now().toString(),
				text: inputText.trim(),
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

			// Simulate AI response
			setTimeout(() => {
				const responses = [
					"Bu savolni tahlil qilaman. Moliyaviy masalalar bo'yicha tavsiyalar beraman.",
					'Xarajatlaringizni optimallashtirish uchun bir necha takliflarim bor.',
					"Bu masala bo'yicha batafsil ma'lumot beraman.",
					"Sizning moliyaviy holatingizni ko'rib chiqib, eng yaxshi yechimni taklif qilaman.",
				]
				const randomResponse =
					responses[Math.floor(Math.random() * responses.length)]

				const aiResponse: Message = {
					id: (Date.now() + 1).toString(),
					text: randomResponse,
					isUser: false,
					timestamp: new Date(),
				}
				setMessages(prev => [...prev, aiResponse])
				setIsTyping(false)

				// Scroll to bottom after response
				setTimeout(() => {
					flatListRef.current?.scrollToEnd({ animated: true })
				}, 100)
			}, 1500)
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
						<Ionicons name='sparkles' size={16} color='#6366F1' />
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
					<Ionicons name='sparkles' size={16} color='#6366F1' />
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
			style={styles.welcomeContainer}
			contentContainerStyle={styles.welcomeContent}
		>
			<View style={styles.welcomeHeader}>
				<Text style={styles.welcomeTitle}>Script ga xush kelibsiz</Text>
				<Text style={styles.welcomeSubtitle}>
					Vazifani yozing va Chat qolgan ishlarni bajaradi. Qayerdan boshlashni
					bilmayapsizmi?
				</Text>
			</View>

			<View style={styles.quickActionsGrid}>
				{quickActions.map(action => (
					<TouchableOpacity
						key={action.id}
						style={[
							styles.quickActionButton,
							{ backgroundColor: action.color },
						]}
						onPress={action.action}
					>
						<View style={styles.quickActionContent}>
							<Ionicons name={action.icon as any} size={24} color='#374151' />
							<Text style={styles.quickActionText}>{action.title}</Text>
							<Ionicons name='add' size={16} color='#6B7280' />
						</View>
					</TouchableOpacity>
				))}
			</View>
		</ScrollView>
	)

	return (
		<View style={[styles.container, { paddingTop: insets.top }]}>
			<Header
				balanceLabel='AI Yordamchi'
				balanceAmount=''
				onAvatarPress={() => console.log('Avatar pressed')}
				onNotificationPress={() => console.log('Notification pressed')}
			/>

			{showWelcome ? (
				renderWelcomeScreen()
			) : (
				<KeyboardAvoidingView
					style={styles.chatContainer}
					behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
				>
					{/* Chat Messages */}
					<FlatList
						ref={flatListRef}
						data={messages}
						renderItem={renderMessage}
						keyExtractor={item => item.id}
						style={styles.messagesList}
						contentContainerStyle={styles.messagesContent}
						showsVerticalScrollIndicator={false}
						ListFooterComponent={isTyping ? renderTypingIndicator : null}
					/>
				</KeyboardAvoidingView>
			)}

			{/* Input Area */}
			<View style={styles.inputContainer}>
				<View style={styles.inputWrapper}>
					<TextInput
						style={styles.textInput}
						value={inputText}
						onChangeText={setInputText}
						placeholder="Eng so'nggi..."
						placeholderTextColor='#9CA3AF'
						multiline
						maxLength={3000}
						returnKeyType='send'
						onSubmitEditing={() => sendMessage()}
					/>
					<TouchableOpacity
						style={[
							styles.sendButton,
							!inputText.trim() && styles.sendButtonDisabled,
						]}
						onPress={sendMessage}
						disabled={!inputText.trim() || isTyping}
					>
						<Ionicons
							name='send'
							size={18}
							color={inputText.trim() ? '#FFFFFF' : '#9CA3AF'}
						/>
					</TouchableOpacity>
				</View>

				{/* Bottom Options */}
				<View style={styles.bottomOptions}>
					<TouchableOpacity style={styles.bottomOption}>
						<Ionicons name='attach' size={16} color='#6B7280' />
						<Text style={styles.bottomOptionText}>Biriktirish</Text>
					</TouchableOpacity>
					<TouchableOpacity style={styles.bottomOption}>
						<Ionicons name='mic' size={16} color='#6B7280' />
						<Text style={styles.bottomOptionText}>Ovozli xabar</Text>
					</TouchableOpacity>
					<TouchableOpacity style={styles.bottomOption}>
						<Ionicons name='folder-open' size={16} color='#6B7280' />
						<Text style={styles.bottomOptionText}>
							Promptlarni ko&apos;rish
						</Text>
					</TouchableOpacity>
					<Text style={styles.characterCount}>{inputText.length}/3,000</Text>
				</View>
			</View>
		</View>
	)
}

const styles = StyleSheet.create({
	// Layout styles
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
		paddingHorizontal: 20,
		paddingVertical: 16,
		paddingBottom: 8,
	},

	// Welcome screen styles
	welcomeContainer: {
		flex: 1,
		backgroundColor: '#FFFFFF',
	},
	welcomeContent: {
		flexGrow: 1,
		paddingHorizontal: 24,
		paddingVertical: 32,
	},
	welcomeHeader: {
		alignItems: 'center',
		marginBottom: 48,
	},
	welcomeTitle: {
		fontSize: 32,
		fontWeight: '700',
		color: '#111827',
		marginBottom: 12,
		textAlign: 'center',
	},
	welcomeSubtitle: {
		fontSize: 16,
		color: '#6B7280',
		textAlign: 'center',
		lineHeight: 24,
	},
	quickActionsGrid: {
		flexDirection: 'row',
		flexWrap: 'wrap',
		justifyContent: 'space-between',
		gap: 16,
	},
	quickActionButton: {
		width: '48%',
		height: 120,
		borderRadius: 16,
		padding: 16,
		shadowColor: '#000000',
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.1,
		shadowRadius: 8,
		elevation: 3,
	},
	quickActionContent: {
		flex: 1,
		justifyContent: 'space-between',
	},
	quickActionText: {
		fontSize: 16,
		fontWeight: '600',
		color: '#374151',
		marginTop: 8,
	},

	// Message styles
	messageContainer: {
		marginVertical: 6,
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
		width: 32,
		height: 32,
		borderRadius: 16,
		backgroundColor: '#F0F0FF',
		alignItems: 'center',
		justifyContent: 'center',
		marginRight: 8,
		borderWidth: 1,
		borderColor: '#E0E7FF',
	},

	// Bubble styles
	userBubble: {
		backgroundColor: '#3B82F6',
		paddingHorizontal: 16,
		paddingVertical: 12,
		borderRadius: 20,
		borderBottomRightRadius: 6,
		maxWidth: '85%',
		shadowColor: '#3B82F6',
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.1,
		shadowRadius: 4,
		elevation: 2,
	},
	aiBubble: {
		backgroundColor: '#FFFFFF',
		paddingHorizontal: 16,
		paddingVertical: 12,
		borderRadius: 20,
		borderBottomLeftRadius: 6,
		borderWidth: 1,
		borderColor: '#E5E7EB',
		shadowColor: '#000000',
		shadowOffset: { width: 0, height: 1 },
		shadowOpacity: 0.05,
		shadowRadius: 2,
		elevation: 1,
	},
	typingBubble: {
		backgroundColor: '#FFFFFF',
		paddingHorizontal: 16,
		paddingVertical: 12,
		borderRadius: 20,
		borderBottomLeftRadius: 6,
		borderWidth: 1,
		borderColor: '#E5E7EB',
	},

	// Text styles
	userText: {
		color: '#FFFFFF',
		fontSize: 15,
		lineHeight: 20,
		fontWeight: '500',
	},
	aiText: {
		color: '#1F2937',
		fontSize: 15,
		lineHeight: 20,
		fontWeight: '400',
	},
	userTimestamp: {
		color: '#93C5FD',
		fontSize: 11,
		marginTop: 4,
		fontWeight: '500',
	},
	aiTimestamp: {
		color: '#9CA3AF',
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

	// Input styles
	inputContainer: {
		paddingHorizontal: 20,
		paddingVertical: 16,
		backgroundColor: '#FFFFFF',
		borderTopWidth: 1,
		borderTopColor: '#E5E7EB',
	},
	inputWrapper: {
		flexDirection: 'row',
		alignItems: 'flex-end',
		backgroundColor: '#F8FAFC',
		borderRadius: 24,
		paddingHorizontal: 16,
		paddingVertical: 12,
		borderWidth: 1,
		borderColor: '#E2E8F0',
		shadowColor: '#000000',
		shadowOffset: { width: 0, height: 1 },
		shadowOpacity: 0.05,
		shadowRadius: 2,
		elevation: 1,
	},
	textInput: {
		flex: 1,
		fontSize: 15,
		color: '#1F2937',
		maxHeight: 120,
		paddingVertical: 4,
		fontWeight: '400',
	},
	sendButton: {
		width: 32,
		height: 32,
		borderRadius: 16,
		backgroundColor: '#3B82F6',
		alignItems: 'center',
		justifyContent: 'center',
		marginLeft: 8,
		shadowColor: '#3B82F6',
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.2,
		shadowRadius: 4,
		elevation: 2,
	},
	sendButtonDisabled: {
		backgroundColor: '#E5E7EB',
		shadowOpacity: 0,
		elevation: 0,
	},

	// Bottom options styles
	bottomOptions: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		marginTop: 12,
		paddingHorizontal: 4,
	},
	bottomOption: {
		flexDirection: 'row',
		alignItems: 'center',
		paddingVertical: 8,
		paddingHorizontal: 12,
	},
	bottomOptionText: {
		fontSize: 12,
		color: '#6B7280',
		marginLeft: 4,
		fontWeight: '500',
	},
	characterCount: {
		fontSize: 12,
		color: '#9CA3AF',
		fontWeight: '500',
	},
})
