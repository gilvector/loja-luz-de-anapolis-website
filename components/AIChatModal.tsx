import React, { useState, useRef, useEffect } from 'react';
import { askMasonicAssistant } from '../services/aiService';

interface Message {
    id: string;
    sender: 'user' | 'assistant';
    text: string;
    timestamp: Date;
}

interface AIChatModalProps {
    isOpen: boolean;
    onClose: () => void;
}

// Add Web Speech API Type Declaration
declare global {
    interface Window {
        SpeechRecognition: any;
        webkitSpeechRecognition: any;
    }
}

const AIChatModal: React.FC<AIChatModalProps> = ({ isOpen, onClose }) => {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 'welcome',
            sender: 'assistant',
            text: 'Saudações. Sou o assistente virtual da A.R.L.S. Luz de Anápolis nº 10. Como posso auxiliar em sua busca pela verdade?',
            timestamp: new Date()
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isListening, setIsListening] = useState(false);

    const messagesEndRef = useRef<HTMLDivElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const recognitionRef = useRef<any>(null);
    const isListeningDesired = useRef(false);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        if (isOpen) {
            scrollToBottom();
        }
    }, [messages, isOpen]);

    // Auto-resize textarea
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto'; // Reset height
            textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`; // Set new height, max 120px
        }
    }, [inputValue]);

    const startListening = () => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            alert("Seu navegador não suporta reconhecimento de voz.");
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.lang = 'pt-BR';
        recognition.continuous = true;
        recognition.interimResults = true;

        recognition.onstart = () => {
            setIsListening(true);
        };

        recognition.onresult = (event: any) => {
            let finalTranscript = '';

            // Loop only through new results
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    finalTranscript += event.results[i][0].transcript + ' ';
                }
            }

            if (finalTranscript) {
                setInputValue(prev => {
                    const newValue = (prev + finalTranscript).replace(/\s+/g, ' '); // Normalize spaces
                    return newValue;
                });
            }
        };

        recognition.onerror = (event: any) => {
            console.error("Speech recognition error", event.error);
            // Don't stop desired listening on simple errors like 'no-speech' for continuous feel
            if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
                stopListening();
            }
        };

        recognition.onend = () => {
            setIsListening(false);
            if (isListeningDesired.current) {
                // Auto-restart logic with delay
                setTimeout(() => {
                    try {
                        recognition.start();
                    } catch (e) {
                        // Ignore if already started
                    }
                }, 200);
            }
        };

        recognitionRef.current = recognition;
        recognition.start();
    };

    const stopListening = () => {
        isListeningDesired.current = false;
        if (recognitionRef.current) {
            recognitionRef.current.stop();
        }
        setIsListening(false);
    };

    const toggleListening = () => {
        if (isListening) {
            stopListening();
        } else {
            isListeningDesired.current = true;
            startListening();
        }
    };

    if (!isOpen) return null;

    const handleSendMessage = async () => {
        if (!inputValue.trim() || isLoading) return;

        // Stop listening when sending
        if (isListening) stopListening();

        const userMessage: Message = {
            id: Date.now().toString(),
            sender: 'user',
            text: inputValue.trim(),
            timestamp: new Date(),
        };

        setMessages(prev => [...prev, userMessage]);
        setInputValue('');
        setIsLoading(true);

        try {
            const responseText = await askMasonicAssistant(userMessage.text);

            const assistantMessage: Message = {
                id: (Date.now() + 1).toString(),
                sender: 'assistant',
                text: responseText,
                timestamp: new Date(),
            };

            setMessages(prev => [...prev, assistantMessage]);
        } catch (error) {
            const errorMessage: Message = {
                id: (Date.now() + 1).toString(),
                sender: 'assistant',
                text: 'Perdoe-me, houve um erro na comunicação. Por favor, tente novamente.',
                timestamp: new Date(),
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            <div className="relative w-full max-w-2xl bg-white dark:bg-masonic-blue border-2 border-masonic-gold shadow-2xl rounded-lg overflow-hidden flex flex-col h-[600px] max-h-[90vh] animate-fade-in-up">
                {/* Header */}
                <div className="bg-masonic-blue dark:bg-black/40 p-4 border-b border-masonic-gold/30 flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-3">
                        <span className="text-2xl">🏛️</span>
                        <div>
                            <h3 className="font-heading text-xl text-masonic-gold uppercase tracking-wider">Câmara de Instrução</h3>
                            <p className="font-body text-xs text-slate-300 uppercase tracking-widest">Assistente Virtual</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-white/70 hover:text-masonic-red transition-colors p-2"
                        aria-label="Fechar"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </div>

                {/* Chat Area */}
                <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 bg-slate-50 dark:bg-masonic-blue/95 scrollbar-thin scrollbar-thumb-masonic-gold/20">
                    {messages.map((msg) => {
                        const hasWhatsAppLink = msg.text.includes('[[WHATSAPP_LINK]]');
                        const displayText = msg.text.replace('[[WHATSAPP_LINK]]', '').trim();

                        return (
                            <div
                                key={msg.id}
                                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                            >
                                <div
                                    className={`
                                        max-w-[85%] sm:max-w-[75%] p-4 rounded-lg shadow-sm border
                                        ${msg.sender === 'user'
                                            ? 'bg-masonic-blue text-white border-masonic-blue dark:bg-masonic-blue dark:border-masonic-gold/50 rounded-br-none'
                                            : 'bg-white text-slate-800 border-slate-200 dark:bg-white/10 dark:text-white dark:border-white/10 rounded-bl-none'}
                                    `}
                                >
                                    <div className="font-body text-base leading-relaxed whitespace-pre-wrap">
                                        {displayText}
                                    </div>
                                    <div className={`text-[10px] mt-2 opacity-60 uppercase tracking-wider flex items-center gap-1 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </div>
                                </div>

                                {hasWhatsAppLink && (
                                    <a
                                        href="https://chat.whatsapp.com/GfCMQu70ETT94ej6ltTJck"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-2 text-center bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full shadow-lg transition-transform transform hover:-translate-y-1 flex items-center gap-2 animate-bounce cursor-pointer max-w-[85%] sm:max-w-[75%]"
                                        style={{ textDecoration: 'none' }}
                                    >
                                        Entrar no Grupo de Interessados na Maçonaria
                                    </a>
                                )}
                            </div>
                        );
                    })}
                    {isLoading && (
                        <div className="flex justify-start">
                            <div className="bg-white dark:bg-white/10 p-4 rounded-lg rounded-bl-none shadow-sm border border-slate-200 dark:border-white/10">
                                <div className="flex gap-1">
                                    <span className="w-2 h-2 bg-masonic-gold rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                                    <span className="w-2 h-2 bg-masonic-gold rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                                    <span className="w-2 h-2 bg-masonic-gold rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 bg-white dark:bg-black/20 border-t border-masonic-gold/30 shrink-0">
                    <div className="flex gap-2 relative items-end">
                        <textarea
                            ref={textareaRef}
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Digite ou fale sua pergunta..."
                            className="flex-1 bg-slate-100 dark:bg-black/30 border-2 border-transparent focus:border-masonic-gold rounded-lg px-4 py-3 font-body text-sm dark:text-white resize-none outline-none transition-all placeholder:text-slate-400 overflow-hidden"
                            rows={1}
                            style={{ minHeight: '50px', maxHeight: '120px' }}
                        />

                        <button
                            onClick={toggleListening}
                            className={`p-3 rounded-lg transition-all flex items-center justify-center shrink-0 ${isListening
                                    ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse shadow-[0_0_15px_rgba(239,68,68,0.5)]'
                                    : 'bg-slate-200 dark:bg-white/10 text-slate-500 dark:text-white/60 hover:bg-slate-300 dark:hover:bg-white/20'
                                }`}
                            title={isListening ? "Parar de ouvir" : "Falar com o assistente"}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
                                <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
                                <line x1="12" y1="19" x2="12" y2="23"></line>
                                <line x1="8" y1="23" x2="16" y2="23"></line>
                            </svg>
                        </button>

                        <button
                            onClick={handleSendMessage}
                            disabled={!inputValue.trim() || isLoading}
                            className="bg-masonic-gold hover:bg-masonic-gold/80 disabled:opacity-50 disabled:cursor-not-allowed text-masonic-blue font-bold p-3 rounded-lg transition-colors flex items-center justify-center shrink-0"
                            style={{ height: '46px' }}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="22" y1="2" x2="11" y2="13"></line>
                                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                            </svg>
                        </button>
                    </div>
                    <div className="text-center mt-2">
                        <p className="text-[10px] text-slate-400 uppercase tracking-widest">
                            Conhecimento é a primeira luz
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AIChatModal;
