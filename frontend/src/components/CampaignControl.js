import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { 
  Send, 
  Sparkles, 
  Target, 
  Users, 
  MessageSquare,
  TrendingUp,
  Lightbulb,
  CheckCircle
} from 'lucide-react';

const CampaignControl = () => {
  const [messages, setMessages] = useState([
    {
      type: 'assistant',
      content: 'Hello! I\'m your AI Campaign Strategist. I can help you create targeted mortgage campaigns. What type of campaign would you like to build today?',
      timestamp: '10:30 AM'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const quickActions = [
    { text: 'Create First-Time Buyer Campaign', icon: Users },
    { text: 'Refinance Opportunity Campaign', icon: TrendingUp },
    { text: 'Jumbo Mortgage Campaign', icon: Target },
    { text: 'Market Research Campaign', icon: Lightbulb }
  ];

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const newUserMessage = {
      type: 'user',
      content: inputMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newUserMessage]);

    // Mock AI response based on input
    setTimeout(() => {
      let aiResponse = '';
      const input = inputMessage.toLowerCase();

      if (input.includes('first-time') || input.includes('first time')) {
        aiResponse = 'Great choice! For a First-Time Buyer campaign, I recommend targeting:\n\n📍 Demographics: Ages 25-35, Income $50k-$100k\n🎯 Platforms: Facebook Groups, Reddit r/FirstTimeHomeBuyer\n📝 Strategy: Focus on education content about FHA loans and down payment assistance\n💡 Timeline: 30-day nurture sequence\n\nWould you like me to create this campaign structure?';
      } else if (input.includes('refinance')) {
        aiResponse = 'Perfect! For a Refinance campaign, here\'s my strategy:\n\n📍 Target: Homeowners with 6%+ current rates\n🎯 Platforms: Facebook, NextDoor, Email lists\n📝 Strategy: Rate comparison calculators and savings projections\n💡 Timeline: 14-day fast-track sequence\n\nThis could capture significant market share. Ready to build it?';
      } else {
        aiResponse = 'I can help you create effective mortgage campaigns! Here are some proven strategies:\n\n✨ Lead Discovery: Social listening for buying signals\n📊 Market Research: Demographic and competitor analysis\n💬 Nurture Sequences: Multi-touch follow-up campaigns\n🎯 Targeted Outreach: Platform-specific messaging\n\nWhat specific type of campaign interests you most?';
      }

      const aiMessage = {
        type: 'assistant',
        content: aiResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMessage]);
    }, 1000);

    setInputMessage('');
  };

  const handleQuickAction = (text) => {
    setInputMessage(text);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Chat Interface */}
      <div className="lg:col-span-2">
        <Card className="h-[600px] flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MessageSquare className="w-5 h-5 text-blue-600" />
              <span>Campaign Strategy Assistant</span>
              <Badge variant="secondary" className="ml-auto">
                <Sparkles className="w-3 h-3 mr-1" />
                AI Powered
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col">
            <ScrollArea className="flex-1 pr-4 mb-4">
              <div className="space-y-4">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg px-4 py-3 ${
                        message.type === 'user'
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 text-slate-800'
                      }`}
                    >
                      <div className="whitespace-pre-line">{message.content}</div>
                      <div
                        className={`text-xs mt-2 ${
                          message.type === 'user' ? 'text-blue-100' : 'text-slate-500'
                        }`}
                      >
                        {message.timestamp}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Input Area */}
            <div className="flex space-x-2">
              <Input
                placeholder="Describe the campaign you want to create..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                className="flex-1"
              />
              <Button onClick={handleSendMessage} className="px-4">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions & Stats */}
      <div className="space-y-6">
        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Campaign Templates</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {quickActions.map((action, index) => {
              const IconComponent = action.icon;
              return (
                <Button
                  key={index}
                  variant="outline"
                  className="w-full justify-start text-left h-auto p-4"
                  onClick={() => handleQuickAction(action.text)}
                >
                  <IconComponent className="w-4 h-4 mr-3 text-blue-600" />
                  <span className="text-sm">{action.text}</span>
                </Button>
              );
            })}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Campaign Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">First-Time Buyer Campaign</p>
                <p className="text-xs text-slate-500">Started 2 hours ago</p>
              </div>
              <Badge variant="outline" className="text-green-600">
                <CheckCircle className="w-3 h-3 mr-1" />
                Active
              </Badge>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">Refinance Opportunity</p>
                <p className="text-xs text-slate-500">Started yesterday</p>
              </div>
              <Badge variant="outline" className="text-blue-600">
                Running
              </Badge>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">VA Loan Specialists</p>
                <p className="text-xs text-slate-500">Completed last week</p>
              </div>
              <Badge variant="secondary">
                Completed
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Campaign Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Campaign Performance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Active Campaigns</span>
              <span className="font-semibold text-lg">7</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Total Leads Generated</span>
              <span className="font-semibold text-lg text-green-600">302</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Avg. Conversion Rate</span>
              <span className="font-semibold text-lg text-blue-600">24.5%</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CampaignControl;