import { useState } from "react";
import { Send, Bot, User, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  flagged?: boolean;
}

interface ChatInterfaceProps {
  onCrisisDetected?: () => void;
  onBookCounseling?: () => void;
}

export function ChatInterface({ onCrisisDetected, onBookCounseling }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: "Hello! I'm here to provide mental health support and coping strategies. How are you feeling today?",
      sender: 'bot',
      timestamp: new Date(),
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const quickResponses = [
    "I feel anxious",
    "I can't sleep",
    "I need immediate help",
    "I feel overwhelmed"
  ];

  const sendMessage = (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      let botResponse = "I understand you're going through a difficult time. ";
      
      if (content.toLowerCase().includes('help') || content.toLowerCase().includes('crisis')) {
        botResponse = "I'm concerned about what you're sharing. Let me connect you with immediate support resources.";
        setTimeout(() => onCrisisDetected?.(), 1000);
      } else if (content.toLowerCase().includes('anxious')) {
        botResponse = "Anxiety can feel overwhelming. Try this breathing exercise: Breathe in for 4 counts, hold for 4, breathe out for 4. Would you like to book a session with a counselor?";
      } else if (content.toLowerCase().includes('sleep')) {
        botResponse = "Sleep issues are common with stress. Consider a regular bedtime routine and limiting screen time before bed. Professional support can help develop better sleep strategies.";
      } else {
        botResponse += "Would you like to try some coping strategies, or would you prefer to speak with a counselor?";
      }

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: botResponse,
        sender: 'bot',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto h-[600px] flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
              <Bot className="h-4 w-4 text-primary" />
            </div>
            <CardTitle className="text-lg">AI Mental Health Support</CardTitle>
          </div>
          <Badge variant="outline" className="text-xs">Confidential</Badge>
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col gap-4 p-0">
        <ScrollArea className="flex-1 px-6">
          <div className="space-y-4 pb-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex gap-2 max-w-[80%] ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`h-6 w-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.sender === 'user' ? 'bg-primary' : 'bg-muted'
                  }`}>
                    {message.sender === 'user' ? (
                      <User className="h-3 w-3 text-primary-foreground" />
                    ) : (
                      <Bot className="h-3 w-3 text-muted-foreground" />
                    )}
                  </div>
                  <div className={`rounded-lg px-3 py-2 text-sm ${
                    message.sender === 'user' 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-muted'
                  }`}>
                    {message.content}
                    {message.flagged && (
                      <div className="flex items-center gap-1 mt-1 text-xs opacity-70">
                        <AlertTriangle className="h-3 w-3" />
                        Flagged for review
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex gap-3">
                <div className="h-6 w-6 rounded-full bg-muted flex items-center justify-center">
                  <Bot className="h-3 w-3 text-muted-foreground" />
                </div>
                <div className="bg-muted rounded-lg px-3 py-2 text-sm">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <div className="px-6 pb-6 space-y-3">
          <div className="flex flex-wrap gap-2">
            {quickResponses.map((response, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={() => sendMessage(response)}
                data-testid={`button-quick-${index}`}
                className="text-xs hover-elevate"
              >
                {response}
              </Button>
            ))}
          </div>

          <div className="flex gap-2">
            <Input
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && input.trim() && sendMessage(input)}
              data-testid="input-chat-message"
              className="flex-1"
            />
            <Button
              onClick={() => input.trim() && sendMessage(input)}
              disabled={!input.trim() || isTyping}
              data-testid="button-send-message"
              size="icon"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onBookCounseling}
              data-testid="button-book-counseling"
              className="flex-1"
            >
              Book Counseling Session
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={onCrisisDetected}
              data-testid="button-crisis-help"
            >
              Emergency Help
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}