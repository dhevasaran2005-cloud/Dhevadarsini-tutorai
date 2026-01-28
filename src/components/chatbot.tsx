'use client';

import { useState, useEffect, useRef } from 'react';
import { chatbot, ChatbotInput, ChatbotOutput } from '@/ai/flows/chatbot';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Loader2, User, Bot, Send } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';
import { Avatar, AvatarFallback } from './ui/avatar';
import { cn } from '@/lib/utils';

type Message = {
    role: 'user' | 'model';
    content: string;
};

export function Chatbot() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [subject, setSubject] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        if (messages.length === 0 && !isLoading) {
            const fetchInitialMessage = async () => {
                setIsLoading(true);
                try {
                    const result = await chatbot({ message: 'start new conversation' });
                    setMessages([{ role: 'model', content: result.response }]);
                } catch (error) {
                    setMessages([{ role: 'model', content: 'Sorry, I am having trouble connecting. Please try again later.' }]);
                    console.error("Error fetching initial message:", error);
                }
                setIsLoading(false);
            }
            fetchInitialMessage();
        }
    }, []);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const userInput = formData.get('message') as string;

        if (!userInput.trim() || isLoading) return;
        
        e.currentTarget.reset();

        const newMessages: Message[] = [...messages, { role: 'user', content: userInput }];
        setMessages(newMessages);
        setIsLoading(true);

        const historyForApi = messages; 

        const input: ChatbotInput = {
            message: userInput,
            subject: subject || undefined,
            history: historyForApi,
        };
        
        try {
            const result: ChatbotOutput = await chatbot(input);
            
            if (result.subject !== undefined) {
                setSubject(result.subject || null);
            }
            
            const botResponse: Message = { role: 'model', content: result.response };
            setMessages([...newMessages, botResponse]);

        } catch(error) {
            const errorResponse: Message = { role: 'model', content: 'Sorry, I encountered an error. Please try again.' };
            setMessages([...newMessages, errorResponse]);
            console.error("Chatbot error:", error);
        }

        setIsLoading(false);
    };

    return (
        <Card className="max-w-2xl mx-auto flex flex-col h-[70vh]">
            <CardHeader className="border-b">
                <p>Chatting about: <span className="font-bold text-primary">{subject || 'Not selected'}</span></p>
            </CardHeader>
            <CardContent className="flex-grow p-0">
                <ScrollArea className="h-full p-4">
                    <div className="space-y-4">
                        {messages.map((message, index) => (
                            <div key={index} className={cn("flex items-start gap-4", message.role === 'user' ? 'justify-end' : '')}>
                                {message.role === 'model' && (
                                    <Avatar className="h-8 w-8">
                                        <AvatarFallback><Bot /></AvatarFallback>
                                    </Avatar>
                                )}
                                <div className={cn("p-3 rounded-lg max-w-[80%]", message.role === 'model' ? 'bg-secondary' : 'bg-primary text-primary-foreground')}>
                                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                                </div>
                                {message.role === 'user' && (
                                    <Avatar className="h-8 w-8">
                                        <AvatarFallback><User /></AvatarFallback>
                                    </Avatar>
                                )}
                            </div>
                        ))}
                         {isLoading && messages.length > 0 && (
                            <div className="flex items-start gap-4">
                                <Avatar className="h-8 w-8">
                                    <AvatarFallback><Bot /></AvatarFallback>
                                </Avatar>
                                <div className="p-3 rounded-lg bg-secondary">
                                    <Loader2 className="h-5 w-5 animate-spin" />
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                </ScrollArea>
            </CardContent>
            <CardFooter className="p-4 border-t">
                <form onSubmit={handleFormSubmit} className="w-full flex items-center gap-2">
                    <Input name="message" placeholder="Ask a question..." autoComplete="off" disabled={isLoading} />
                    <Button type="submit" size="icon" disabled={isLoading}>
                        <Send className="h-4 w-4" />
                    </Button>
                </form>
            </CardFooter>
        </Card>
    );
}
