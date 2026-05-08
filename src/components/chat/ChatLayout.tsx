import React from 'react';
import { User, Message, Conversation } from '@/types/chat';
import { Search, MoreVertical, MessageSquare, Phone, Video, Paperclip, Send, Smile, Check, CheckCheck } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';

const currentUser: User = {
  id: 'me',
  name: 'John Doe',
  avatar: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/1392ea74-b8e7-42b1-824b-3f07e127bda3/user-avatar-1-00e09ab5-1778253216736.webp',
  status: 'online'
};

const mockConversations: Conversation[] = [
  {
    id: '1',
    participants: [{
      id: '2',
      name: 'Sarah Wilson',
      avatar: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/1392ea74-b8e7-42b1-824b-3f07e127bda3/user-avatar-2-2b97c169-1778253217228.webp',
      status: 'online'
    }],
    unreadCount: 2,
    messages: [
      { id: 'm1', senderId: '2', text: 'Hey, how are you doing?', timestamp: '10:45 AM', status: 'read' },
      { id: 'm2', senderId: 'me', text: 'I am good! Just working on a project.', timestamp: '10:46 AM', status: 'read' },
      { id: 'm3', senderId: '2', text: 'That sounds great! Are we still meeting at 5?', timestamp: '10:47 AM', status: 'delivered' }
    ]
  },
  {
    id: '2',
    participants: [{
      id: '3',
      name: 'James Rodriguez',
      avatar: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/1392ea74-b8e7-42b1-824b-3f07e127bda3/user-avatar-3-c8a368b8-1778253217115.webp',
      status: 'offline',
      lastSeen: '2 hours ago'
    }],
    unreadCount: 0,
    messages: [
      { id: 'm4', senderId: '3', text: 'Did you see the latest update?', timestamp: 'Yesterday', status: 'read' }
    ]
  }
];

export const ChatLayout: React.FC = () => {
  const [selectedChatId, setSelectedChatId] = React.useState<string | null>(null);
  const [messages, setMessages] = React.useState<Record<string, Message[]>>({
    '1': mockConversations[0].messages,
    '2': mockConversations[1].messages
  });
  const [inputValue, setInputValue] = React.useState('');

  const selectedConversation = mockConversations.find(c => c.id === selectedChatId);
  const otherUser = selectedConversation?.participants[0];

  const handleSendMessage = () => {
    if (!inputValue.trim() || !selectedChatId) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: 'me',
      text: inputValue,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sent'
    };

    setMessages(prev => ({
      ...prev,
      [selectedChatId]: [...(prev[selectedChatId] || []), newMessage]
    }));
    setInputValue('');
  };

  return (
    <div className="flex h-screen w-full bg-[#f0f2f5] overflow-hidden">
      {/* Sidebar */}
      <div className={`w-full md:w-[400px] bg-white border-r border-[#e9edef] flex flex-col ${selectedChatId ? 'hidden md:flex' : 'flex'}`}>
        <header className="h-[60px] bg-[#f0f2f5] px-4 flex items-center justify-between">
          <Avatar className="w-10 h-10 border border-white">
            <AvatarImage src={currentUser.avatar} />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div className="flex gap-4 text-[#54656f]">
            <MessageSquare className="w-6 h-6 cursor-pointer" />
            <MoreVertical className="w-6 h-6 cursor-pointer" />
          </div>
        </header>

        <div className="p-2">
          <div className="bg-[#f0f2f5] rounded-lg flex items-center px-4 py-1">
            <Search className="w-5 h-5 text-[#54656f] mr-4" />
            <Input 
              placeholder="Search or start new chat" 
              className="bg-transparent border-none focus-visible:ring-0 shadow-none text-sm h-8"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {mockConversations.map(conv => (
            <div 
              key={conv.id} 
              onClick={() => setSelectedChatId(conv.id)}
              className={`flex items-center p-3 cursor-pointer hover:bg-[#f5f6f6] border-b border-[#f0f2f5] transition-colors ${selectedChatId === conv.id ? 'bg-[#f0f2f5]' : ''}`}
            >
              <Avatar className="w-12 h-12">
                <AvatarImage src={conv.participants[0].avatar} />
                <AvatarFallback>{conv.participants[0].name[0]}</AvatarFallback>
              </Avatar>
              <div className="ml-3 flex-1 overflow-hidden">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-medium text-[#111b21]">{conv.participants[0].name}</span>
                  <span className="text-xs text-[#667781]">{conv.messages[conv.messages.length - 1]?.timestamp}</span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-sm text-[#667781] truncate">
                    {conv.messages[conv.messages.length - 1]?.text}
                  </p>
                  {conv.unreadCount > 0 && (
                    <span className="bg-[#25D366] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                      {conv.unreadCount}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className={`flex-1 bg-[#efeae2] relative flex flex-col ${!selectedChatId ? 'hidden md:flex' : 'flex'}`}>
        {selectedChatId && otherUser ? (
          <>
            <header className="h-[60px] bg-[#f0f2f5] px-4 flex items-center justify-between border-b border-[#e9edef] z-10">
              <div className="flex items-center cursor-pointer" onClick={() => setSelectedChatId(null)}>
                <div className="md:hidden mr-2">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="#54656f">
                    <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
                  </svg>
                </div>
                <Avatar className="w-10 h-10">
                  <AvatarImage src={otherUser.avatar} />
                  <AvatarFallback>{otherUser.name[0]}</AvatarFallback>
                </Avatar>
                <div className="ml-3">
                  <h3 className="text-base font-medium text-[#111b21] leading-tight">{otherUser.name}</h3>
                  <p className="text-xs text-[#667781]">{otherUser.status === 'online' ? 'online' : `last seen ${otherUser.lastSeen}`}</p>
                </div>
              </div>
              <div className="flex gap-6 text-[#54656f]">
                <Video className="w-5 h-5 cursor-pointer" />
                <Phone className="w-5 h-5 cursor-pointer" />
                <Search className="w-5 h-5 cursor-pointer" />
                <MoreVertical className="w-5 h-5 cursor-pointer" />
              </div>
            </header>

            <div 
              className="flex-1 overflow-y-auto p-4 md:px-16 space-y-2 pb-24"
              style={{ backgroundImage: `url('https://storage.googleapis.com/dala-prod-public-storage/generated-images/1392ea74-b8e7-42b1-824b-3f07e127bda3/chat-background-4816f143-1778253217161.webp')`, backgroundBlendMode: 'overlay', backgroundColor: 'rgba(239, 234, 226, 0.9)' }}
            >
              {messages[selectedChatId]?.map((msg, i) => (
                <div 
                  key={msg.id} 
                  className={`flex ${msg.senderId === 'me' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}
                >
                  <div className={`max-w-[85%] md:max-w-[65%] rounded-lg p-2 shadow-sm relative ${msg.senderId === 'me' ? 'bg-[#dcf8c6] rounded-tr-none' : 'bg-white rounded-tl-none'}`}>
                    <p className="text-sm text-[#111b21] pr-12">{msg.text}</p>
                    <div className="absolute bottom-1 right-2 flex items-center gap-1">
                      <span className="text-[10px] text-[#667781]">{msg.timestamp}</span>
                      {msg.senderId === 'me' && (
                        msg.status === 'read' ? <CheckCheck className="w-3 h-3 text-[#53bdeb]" /> : <Check className="w-3 h-3 text-[#667781]" />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <footer className="h-[62px] bg-[#f0f2f5] px-4 flex items-center gap-4 border-t border-[#e9edef] absolute bottom-0 w-full">
              <Smile className="w-6 h-6 text-[#54656f] cursor-pointer" />
              <Paperclip className="w-6 h-6 text-[#54656f] cursor-pointer" />
              <div className="flex-1">
                <Input 
                  placeholder="Type a message" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="bg-white border-none focus-visible:ring-0 shadow-none h-10 rounded-lg text-sm"
                />
              </div>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={handleSendMessage}
                disabled={!inputValue.trim()}
                className={`${inputValue.trim() ? 'text-[#00a884]' : 'text-[#54656f]'}`}
              >
                <Send className="w-6 h-6" />
              </Button>
            </footer>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-12 space-y-4">
            <div className="w-64 h-64 bg-slate-200/50 rounded-full flex items-center justify-center mb-4">
              <svg viewBox="0 0 512 512" width="200" height="200" className="opacity-20">
                <path d="M256,32C132.3,32,32,132.3,32,256c0,41.4,11.3,80.1,31,113.3L32,480l110.7-31c33.2,19.7,71.9,31,113.3,31 c123.7,0,224-100.3,224-224S379.7,32,256,32z" />
              </svg>
            </div>
            <h2 className="text-3xl font-light text-[#41525d]">WhatsApp Web</h2>
            <p className="max-w-md text-sm text-[#667781]">
              Send and receive messages without keeping your phone online.<br />
              Use WhatsApp on up to 4 linked devices and 1 phone at the same time.
            </p>
            <div className="pt-10 flex items-center text-[#8696a0] text-sm">
              <svg viewBox="0 0 24 24" width="16" height="16" className="mr-2" fill="currentColor">
                <path d="M12.75 3.75a.75.75 0 00-1.5 0v1.5a.75.75 0 001.5 0v-1.5zm-3.5 1.5a.75.75 0 010 1.5H7.75a.75.75 0 010-1.5h1.5zm6.5 0a.75.75 0 000 1.5h1.5a.75.75 0 000-1.5h-1.5zM12 9a3 3 0 100 6 3 3 0 000-6zm-9 3a9 9 0 1118 0 9 9 0 01-18 0z" />
              </svg>
              End-to-end encrypted
            </div>
          </div>
        )}
      </div>
    </div>
  );
};