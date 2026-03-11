import {createFileRoute} from '@tanstack/react-router'
import {useState, useRef, useEffect} from 'react'
import {Button} from "#/components/ui/button.tsx"
import {ScrollArea} from "#/components/ui/scroll-area.tsx"
import {Separator} from "#/components/ui/separator.tsx"
import {HugeiconsIcon} from "@hugeicons/react"
import {
    Add01Icon,
    AttachmentIcon,
    SentIcon,
    ArrowRight01Icon,
    Delete02Icon,
    RefreshIcon,
    Copy01Icon,
    CheckmarkBadge01Icon,
    ArrowLeftIcon,
    ArrowRightIcon
} from "@hugeicons/core-free-icons"
import {cn} from "#/lib/utils"

export const Route = createFileRoute('/(app)/chat')({
    component: ChatPage,
})

interface MessageVariation {
    id: string
    content: string
    timestamp: Date
}

interface Message {
    id: string
    role: 'user' | 'assistant'
    content: string
    timestamp: Date
    originalContent?: string
    variations?: MessageVariation[]
    activeVariationIndex?: number
}

interface SubConversation {
    id: string
    title: string
    messages: Message[]
}

interface Conversation {
    id: string
    title: string
    subConversations: SubConversation[]
    expanded: boolean
}

const mockConversations: Conversation[] = [
    {
        id: '1',
        title: 'Project Architecture',
        expanded: true,
        subConversations: [
            {id: '1-1', title: 'Initial setup', messages: []},
            {id: '1-2', title: 'Database schema', messages: []},
        ]
    },
    {
        id: '2',
        title: 'API Design',
        expanded: false,
        subConversations: [
            {id: '2-1', title: 'REST endpoints', messages: []},
        ]
    },
    {
        id: '3',
        title: 'Frontend Components',
        expanded: false,
        subConversations: []
    },
]

const mockMessages: Message[] = [
    {
        id: '1',
        role: 'user',
        content: 'Can you help me design the authentication flow for the application?',
        timestamp: new Date(Date.now() - 1000 * 60 * 5)
    },
    {
        id: '2',
        role: 'assistant',
        content: 'I\'d be happy to help you design the authentication flow. Let\'s start by understanding your requirements:\n\n1. What authentication methods do you want to support? (email/password, OAuth, magic links)\n2. Do you need multi-factor authentication?\n3. What\'s your session management strategy?\n\nOnce we clarify these, I can provide a detailed implementation plan.',
        timestamp: new Date(Date.now() - 1000 * 60 * 4)
    },
    {
        id: '3',
        role: 'user',
        content: 'We need email/password and Google OAuth. No MFA for now, but it should be extensible.',
        timestamp: new Date(Date.now() - 1000 * 60 * 2)
    },
    {
        id: '4',
        role: 'assistant',
        content: 'Perfect. Here\'s a recommended architecture:\n\n**Core Components:**\n- AuthProvider context for state management\n- JWT tokens with refresh rotation\n- Secure HTTP-only cookie storage\n\n**OAuth Flow:**\n```\nUser → Google OAuth → Callback → Exchange → JWT\n```\n\nThis gives you a clean separation of concerns and makes adding MFA straightforward later.',
        timestamp: new Date(Date.now() - 1000 * 60 * 1)
    },
]

function ChatPage() {
    const [conversations, setConversations] = useState(mockConversations)
    const [activeConversation, setActiveConversation] = useState<string | null>('1-1')
    const [messages, setMessages] = useState<Message[]>(mockMessages)
    const [inputValue, setInputValue] = useState('')
    const [isTyping, setIsTyping] = useState(false)
    const [copiedId, setCopiedId] = useState<string | null>(null)
    const scrollRef = useRef<HTMLDivElement>(null)
    const inputRef = useRef<HTMLTextAreaElement>(null)

    // biome-ignore lint/correctness/useExhaustiveDependencies: Messages is required so the chat automatically scrolls to the latest message
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight
        }
    }, [messages])

    const toggleConversation = (id: string) => {
        setConversations(prev => prev.map(conv =>
            conv.id === id ? {...conv, expanded: !conv.expanded} : conv
        ))
    }

    const selectSubConversation = (subId: string) => {
        setActiveConversation(subId)
    }

    const handleSend = () => {
        if (!inputValue.trim()) return

        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: inputValue.trim(),
            timestamp: new Date()
        }

        setMessages(prev => [...prev, userMessage])
        setInputValue('')
        setIsTyping(true)

        setTimeout(() => {
            const aiMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: `I understand your request. Let me process that and provide a detailed response. Message: ${inputValue.trim()}`,
                timestamp: new Date()
            }
            setMessages(prev => [...prev, aiMessage])
            setIsTyping(false)
        }, 1500)
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleSend()
        }
    }

    const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setInputValue(e.target.value)
        if (inputRef.current) {
            inputRef.current.style.height = 'auto'
            inputRef.current.style.height = `${inputRef.current.scrollHeight}px`
        }
    }

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString('en-US', {hour: '2-digit', minute: '2-digit'})
    }

    const handleRegenerate = (messageId: string) => {
        const messageIndex = messages.findIndex(m => m.id === messageId)
        if (messageIndex === -1) return

        setIsTyping(true)

        setTimeout(() => {
            const newVariation: MessageVariation = {
                id: Date.now().toString(),
                content: 'Here is an alternative response with a different perspective.',
                timestamp: new Date()
            }

            setMessages(prev => prev.map(msg => {
                if (msg.id !== messageId) return msg

                const originalContent = msg.originalContent ?? msg.content
                const variations = msg.variations ? [...msg.variations, newVariation] : [newVariation]
                return {
                    ...msg,
                    originalContent,
                    variations,
                    activeVariationIndex: variations.length - 1,
                    content: newVariation.content
                }
            }))
            setIsTyping(false)
        }, 1500)
    }

    const handleCycleVariation = (messageId: string, direction: 'prev' | 'next') => {
        setMessages(prev => prev.map(msg => {
            if (msg.id !== messageId || !msg.variations) return msg

            const numVariations = msg.variations.length
            const currentIndex = msg.activeVariationIndex ?? -1

            const currentPos = currentIndex + 1
            const totalPositions = numVariations + 1

            let newPos: number
            if (direction === 'prev') {
                newPos = (currentPos - 1 + totalPositions) % totalPositions
            } else {
                newPos = (currentPos + 1) % totalPositions
            }

            const newIndex = newPos - 1
            const originalContent = msg.originalContent ?? msg.content
            const actualContent = newIndex === -1 ? originalContent : msg.variations[newIndex]?.content

            return {
                ...msg,
                activeVariationIndex: newIndex,
                content: actualContent
            }
        }))
    }

    const getVariationCount = (message: Message) => {
        return (message.variations?.length ?? 0) + 1
    }

    const getCurrentVariationIndex = (message: Message) => {
        return (message.activeVariationIndex ?? -1) + 2
    }

    const handleCopy = async (content: string, messageId: string) => {
        await navigator.clipboard.writeText(content)
        setCopiedId(messageId)
        setTimeout(() => setCopiedId(null), 2000)
    }

    const handleDelete = (messageId: string) => {
        setMessages(prev => prev.filter(m => m.id !== messageId))
    }

    return (
        <div className="flex h-full w-full overflow-hidden">
            <aside className="w-80 flex flex-col border-r border-border">
                <div className="p-4">
                    <Button
                        variant="outline"
                        className="w-full justify-start gap-2"
                    >
                        <HugeiconsIcon icon={Add01Icon} className="size-4"/>
                        <span>New Chat</span>
                    </Button>
                </div>

                <Separator/>

                <ScrollArea className="flex-1">
                    <div className="p-2">
                        {conversations.map((conversation) => (
                            <div key={conversation.id} className="mb-1">
                                <Button
                                    variant="ghost"
                                    onClick={() => conversation.subConversations.length > 0 && toggleConversation(conversation.id)}
                                    className={cn(
                                        "w-full justify-start gap-2",
                                        conversation.subConversations.length === 0 && "cursor-default",
                                        conversation.subConversations.some(s => s.id === activeConversation) && "bg-accent"
                                    )}
                                >
                                    {conversation.subConversations.length > 0 && (
                                        <HugeiconsIcon
                                            icon={ArrowRight01Icon}
                                            className={cn(
                                                "size-3.5 transition-transform duration-200 text-muted-foreground",
                                                conversation.expanded && "rotate-90"
                                            )}
                                        />
                                    )}
                                    <span className="truncate">{conversation.title}</span>
                                </Button>

                                {conversation.expanded && conversation.subConversations.length > 0 && (
                                    <div className="ml-5 pl-4 border-l border-border">
                                        {conversation.subConversations.map((sub) => (
                                            <div key={sub.id} className="relative -ml-4 pl-4">
                                                <div className="absolute left-0 top-1/2 w-4 h-px bg-border"/>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => selectSubConversation(sub.id)}
                                                    className={cn(
                                                        "w-full justify-start text-muted-foreground",
                                                        activeConversation === sub.id && "bg-accent text-accent-foreground"
                                                    )}
                                                >
                                                    <span>{sub.title}</span>
                                                </Button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </ScrollArea>

                <Separator/>

                <div className="p-3">
                    <Button variant="ghost" size="sm" className="w-full justify-start gap-2 text-muted-foreground">
                        <HugeiconsIcon icon={Delete02Icon} className="size-3.5"/>
                        <span>Clear Conversations</span>
                    </Button>
                </div>
            </aside>

            <main className="flex-1 flex flex-col min-w-0">
                <div
                    ref={scrollRef}
                    className="flex-1 overflow-y-auto"
                >
                    <div className="max-w-3xl mx-auto px-6 py-8">
                        {messages.map((message) => (
                            <div
                                key={message.id}
                                className={cn(
                                    "mb-6 animate-in fade-in-0 slide-in-from-bottom-2 duration-300",
                                    message.role === 'user' ? 'flex justify-end' : 'flex justify-start'
                                )}
                            >
                                {message.role === 'user' ? (
                                    <div className="max-w-4/5">
                                        <div className="bg-primary/10 border border-primary/20 rounded-2xl rounded-br-md px-4 py-3">
                                            <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                                        </div>
                                        <p className="text-xs text-muted-foreground mt-1 text-right font-mono">
                                            {formatTime(message.timestamp)}
                                        </p>
                                    </div>
                                ) : (
                                    <div className="max-w-[85%] group">
                                        <div className="flex items-start gap-3">
                                            <div className="size-7 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                                <span className="text-xs font-bold text-primary">AI</span>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="bg-muted/30 border border-border rounded-2xl rounded-tl-md px-4 py-3">
                                                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                                                </div>

                                                <div className="flex items-center justify-between mt-1.5">
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-xs text-muted-foreground font-mono">
                                                            AI Assistant
                                                        </span>
                                                        <span className="text-xs text-muted-foreground/50">·</span>
                                                        <span className="text-xs text-muted-foreground font-mono">
                                                            {formatTime(message.timestamp)}
                                                        </span>

                                                        {message.variations && message.variations.length > 0 && (
                                                            <>
                                                                <span className="text-xs text-muted-foreground/50">·</span>
                                                                <div className="flex items-center gap-0.5">
                                                                    <Button
                                                                        variant="ghost"
                                                                        size="icon-xs"
                                                                        onClick={() => handleCycleVariation(message.id, 'prev')}
                                                                        className="text-muted-foreground hover:text-foreground size-5"
                                                                        title="Previous version"
                                                                    >
                                                                        <HugeiconsIcon icon={ArrowLeftIcon} className="size-2.5"/>
                                                                    </Button>
                                                                    <span className="text-xs text-muted-foreground font-mono px-1">
                                                                        {getCurrentVariationIndex(message)} / {getVariationCount(message)}
                                                                    </span>
                                                                    <Button
                                                                        variant="ghost"
                                                                        size="icon-xs"
                                                                        onClick={() => handleCycleVariation(message.id, 'next')}
                                                                        className="text-muted-foreground hover:text-foreground size-5"
                                                                        title="Next version"
                                                                    >
                                                                        <HugeiconsIcon icon={ArrowRightIcon} className="size-2.5"/>
                                                                    </Button>
                                                                </div>
                                                            </>
                                                        )}
                                                    </div>
                                                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <Button
                                                            variant="ghost"
                                                            size="icon-xs"
                                                            onClick={() => handleRegenerate(message.id)}
                                                            className="text-muted-foreground hover:text-foreground"
                                                            title="Regenerate"
                                                        >
                                                            <HugeiconsIcon icon={RefreshIcon} className="size-3.5"/>
                                                        </Button>
                                                        <Button
                                                            variant="ghost"
                                                            size="icon-xs"
                                                            onClick={() => handleCopy(message.content, message.id)}
                                                            className="text-muted-foreground hover:text-foreground"
                                                            title="Copy"
                                                        >
                                                            {copiedId === message.id ? (
                                                                <HugeiconsIcon icon={CheckmarkBadge01Icon} className="size-3.5 text-primary"/>
                                                            ) : (
                                                                <HugeiconsIcon icon={Copy01Icon} className="size-3.5"/>
                                                            )}
                                                        </Button>
                                                        <Button
                                                            variant="ghost"
                                                            size="icon-xs"
                                                            onClick={() => handleDelete(message.id)}
                                                            className="text-muted-foreground hover:text-destructive"
                                                            title="Delete"
                                                        >
                                                            <HugeiconsIcon icon={Delete02Icon} className="size-3.5"/>
                                                        </Button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}

                        {isTyping && (
                            <div className="flex items-start gap-3 animate-in fade-in-0 duration-200">
                                <div className="size-7 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                                    <span className="text-xs font-bold text-primary">AI</span>
                                </div>
                                <div className="bg-muted/30 border border-border rounded-2xl rounded-tl-md px-4 py-3">
                                    <div className="flex gap-1">
                                        <span className="size-2 rounded-full bg-muted-foreground/40 animate-bounce" style={{animationDelay: '0ms'}}/>
                                        <span className="size-2 rounded-full bg-muted-foreground/40 animate-bounce" style={{animationDelay: '150ms'}}/>
                                        <span className="size-2 rounded-full bg-muted-foreground/40 animate-bounce" style={{animationDelay: '300ms'}}/>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div className="border-t border-border bg-background/80 backdrop-blur-sm p-4">
                    <div className="max-w-3xl mx-auto">
                        <div
                            className="flex items-center gap-2 bg-muted/20 border border-border rounded-lg px-3 py-2 transition-colors focus-within:border-ring focus-within:ring-1 focus-within:ring-ring/20">
                            <Button
                                variant="ghost"
                                size="icon"
                                className="text-muted-foreground hover:text-foreground flex-shrink-0"
                            >
                                <HugeiconsIcon icon={AttachmentIcon} className="size-4"/>
                            </Button>

                            <textarea
                                ref={inputRef}
                                value={inputValue}
                                onChange={handleInputChange}
                                onKeyDown={handleKeyDown}
                                placeholder="Type your message..."
                                rows={1}
                                className="flex-1 bg-transparent text-sm resize-none outline-none placeholder:text-muted-foreground min-h-6 max-h-32"
                            />

                            <Button
                                size="icon"
                                onClick={handleSend}
                                disabled={!inputValue.trim()}
                                className="shrink-0"
                            >
                                <HugeiconsIcon icon={SentIcon} className="size-4"/>
                            </Button>
                        </div>

                        <p className="text-xs text-muted-foreground/60 text-center mt-2 font-mono">
                            Press Enter to send, Shift+Enter for new line
                        </p>
                    </div>
                </div>
            </main>
        </div>
    )
}
