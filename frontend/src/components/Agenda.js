import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { 
  Mail, 
  MessageSquare, 
  Phone,
  AlertTriangle,
  Clock,
  CheckCircle,
  User,
  Send,
  Trash2,
  Eye,
  Plus,
  Minus,
  ChevronDown,
  ChevronUp,
  MessageCircle2,
  Bell
} from 'lucide-react';

// Mock data for communications
const mockCommunications = {
  email: [
    {
      id: 1,
      type: 'email',
      from: 'sarah.johnson@email.com',
      subject: 'URGENT: Pre-approval expires tomorrow',
      summary: 'Lead Sarah Johnson needs immediate action - pre-approval expires 12/17. Ready to submit offer on Cedar Park property. Requires rate lock extension.',
      timestamp: '2 hours ago',
      priority: 'high',
      leadStatus: 'hot'
    },
    {
      id: 2,
      type: 'email',
      from: 'jennifer.martinez@yahoo.com',
      subject: 'Refinance Application Status',
      summary: 'Refinance application submitted last week. Client asking for status update and timeline for appraisal scheduling.',
      timestamp: '1 day ago',
      priority: 'medium',
      leadStatus: 'warm'
    },
    {
      id: 3,
      type: 'email',
      from: 'michael.wilson@gmail.com',
      subject: 'FHA Loan Documentation Questions',
      summary: 'First-time buyer needs clarification on required documentation for FHA loan. Specifically asking about employment verification.',
      timestamp: '4 hours ago',
      priority: 'medium',
      leadStatus: 'warm'
    },
    {
      id: 4,
      type: 'email',
      from: 'info@austinhomevalues.com',
      subject: 'Market Report - December 2024',
      summary: 'Monthly market report showing Austin home values up 3.2%. Contains useful data for client conversations about equity positions.',
      timestamp: '2 days ago',
      priority: 'low',
      leadStatus: 'informational'
    }
  ],
  text: [
    {
      id: 5,
      type: 'text',
      from: 'Robert Thompson',
      subject: 'VA Loan Closing Date',
      summary: 'Navy veteran confirming closing date for VA loan. Wants to ensure all paperwork is ready for 12/20 closing.',
      timestamp: '1 hour ago',
      priority: 'high',
      leadStatus: 'hot'
    },
    {
      id: 6,
      type: 'text',
      from: 'Michael Chen',
      subject: 'Investment Property Rates',
      summary: 'Follow-up on investment property financing rates. Comparing with other lenders. Needs response within 24 hours to maintain interest.',
      timestamp: '6 hours ago',
      priority: 'medium',
      leadStatus: 'warm'
    },
    {
      id: 7,
      type: 'text',
      from: 'David Rodriguez',
      subject: 'Thank you follow-up',
      summary: 'Recently resurrected lead thanking for market update email. Showing renewed interest in cash-out refinance options.',
      timestamp: '3 days ago',
      priority: 'low',
      leadStatus: 'cold'
    }
  ],
  voicemail: [
    {
      id: 8,
      type: 'voicemail',
      from: 'Lisa Park',
      subject: 'Jumbo Loan Application',
      summary: 'High-net-worth client interested in jumbo loan for $850K purchase. Requesting consultation appointment this week.',
      timestamp: '3 hours ago',
      priority: 'high',
      leadStatus: 'hot'
    },
    {
      id: 9,
      type: 'voicemail',
      from: 'James Peterson',
      subject: 'Refinance Rate Inquiry',
      summary: 'Existing customer asking about current refinance rates. Mentioned competitor quoted 6.75%, wants to know if we can beat it.',
      timestamp: '5 hours ago',
      priority: 'medium',
      leadStatus: 'warm'
    },
    {
      id: 10,
      type: 'voicemail',
      from: 'Amanda Foster',
      subject: 'First-time buyer questions',
      summary: 'Young professional asking about FHA vs conventional loans. Wants to understand down payment requirements and PMI.',
      timestamp: '1 day ago',
      priority: 'medium',
      leadStatus: 'cold'
    }
  ],
  crm: [
    {
      id: 11,
      type: 'crm',
      from: 'Bonzo CRM Alert',
      subject: 'Pipeline Update: 5 loans advancing',
      summary: '5 loans moved to underwriting stage: Thompson (VA), Martinez (Refinance), Chen (Investment), Park (Jumbo), Wilson (FHA). All docs complete.',
      timestamp: '30 minutes ago',
      priority: 'medium',
      leadStatus: 'system'
    },
    {
      id: 12,
      type: 'crm',
      from: 'Bonzo CRM Alert',
      subject: 'Task Reminders: 3 follow-ups due',
      summary: 'Automated reminder: 3 lead follow-ups due today - Johnson (rate lock), Peterson (refinance quote), Foster (consultation scheduling).',
      timestamp: '1 hour ago',
      priority: 'high',
      leadStatus: 'system'
    },
    {
      id: 13,
      type: 'crm',
      from: 'Bonzo CRM Alert',
      subject: 'Lead Scoring Update',
      summary: 'Lead scoring algorithm updated 8 prospects: 3 moved to hot, 4 to warm, 1 to cold based on recent engagement patterns.',
      timestamp: '2 hours ago',
      priority: 'low',
      leadStatus: 'system'
    }
  ]
};

const mockTasks = [
  {
    id: 1,
    priority: 'high',
    activity: 'Call Sarah Johnson - Pre-approval Extension',
    description: 'Contact client immediately regarding pre-approval expiration. Arrange rate lock extension and coordinate with Cedar Park property timeline.',
    dueTime: '10:00 AM Today',
    leadId: 'L001',
    completed: false,
    progress: 'in process',
    status: 'callback',
    reminder: 'email'
  },
  {
    id: 2,
    priority: 'high',
    activity: 'Prepare VA Loan Closing Docs',
    description: 'Finalize closing documentation for Robert Thompson VA loan. Schedule final walkthrough and coordinate with title company.',
    dueTime: '2:00 PM Today',
    leadId: 'L004',
    completed: false,
    progress: 'waiting on callback',
    status: 'pending',
    reminder: 'text'
  },
  {
    id: 3,
    priority: 'high',
    activity: 'Review Credit Report - Martinez Application',
    description: 'Analyze credit report anomalies and prepare explanation letter for underwriter review.',
    dueTime: '11:30 AM Today',
    leadId: 'L007',
    completed: false,
    progress: 'in process',
    status: 'active',
    reminder: 'email'
  },
  {
    id: 4,
    priority: 'medium',
    activity: 'Send Investment Property Rate Quote',
    description: 'Prepare competitive rate quote for Michael Chen investment property. Include comparison with conventional rates.',
    dueTime: 'End of Day',
    leadId: 'L002',
    completed: false,
    progress: 'in process',
    status: 'active',
    reminder: 'email'
  },
  {
    id: 5,
    priority: 'medium',
    activity: 'Schedule Appraisal - Martinez Refinance',
    description: 'Coordinate appraisal appointment for Jennifer Martinez refinance application. Target date within 7 days.',
    dueTime: 'Tomorrow AM',
    leadId: 'L003',
    completed: true,
    progress: 'completed',
    status: 'completed',
    reminder: 'none'
  },
  {
    id: 6,
    priority: 'medium',
    activity: 'Follow Up - Wilson FHA Application',
    description: 'Contact underwriter regarding income documentation questions on Wilson FHA loan application.',
    dueTime: '3:00 PM Today',
    leadId: 'L008',
    completed: false,
    progress: 'waiting on callback',
    status: 'pending',
    reminder: 'text'
  },
  {
    id: 7,
    priority: 'low',
    activity: 'Update Dead Lead Resurrection Campaign',
    description: 'Review and optimize dead lead resurrection email sequences based on December performance data.',
    dueTime: 'This Week',
    leadId: null,
    completed: false,
    progress: 'waiting on callback',
    status: 'pending',
    reminder: 'email'
  },
  {
    id: 8,
    priority: 'low',
    activity: 'Prepare Monthly Performance Report',
    description: 'Compile loan volume, conversion rates, and pipeline metrics for December monthly review meeting.',
    dueTime: 'Friday',
    leadId: null,
    completed: false,
    progress: 'in process',
    status: 'active',
    reminder: 'email'
  }
];

const Agenda = () => {
  const [messages, setMessages] = useState([
    {
      type: 'assistant',
      content: 'Good morning! I\'m your Chief of Staff AI. I can help you prioritize tasks, research leads, manage your schedule, and handle administrative work. What would you like to focus on today?',
      timestamp: '9:00 AM'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [tasks, setTasks] = useState(mockTasks);
  const [tasksExpanded, setTasksExpanded] = useState(true);

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const newUserMessage = {
      type: 'user',
      content: inputMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newUserMessage]);

    // Mock AI response
    setTimeout(() => {
      let aiResponse = '';
      const input = inputMessage.toLowerCase();

      if (input.includes('sarah johnson') || input.includes('pre-approval')) {
        aiResponse = 'I see Sarah Johnson\'s pre-approval expires tomorrow. Here\'s what I recommend:\n\n1. Call immediately - her number is (555) 123-4567\n2. Prepare rate lock extension documents\n3. Contact Cedar Park listing agent about timeline\n4. Send pre-approval extension letter today\n\nWould you like me to draft the extension letter or add a calendar reminder?';
      } else if (input.includes('priority') || input.includes('task')) {
        aiResponse = 'Your current high-priority tasks:\n\n🔥 Sarah Johnson pre-approval (URGENT - expires tomorrow)\n🔥 Robert Thompson VA loan docs (closing 12/20)\n\nMedium priority:\n⚡ Michael Chen investment rate quote\n⚡ Martinez refinance appraisal scheduling\n\nShall I help you tackle the most urgent item first?';
      } else if (input.includes('schedule') || input.includes('calendar')) {
        aiResponse = 'Here\'s your schedule overview:\n\n📅 Today: 2 urgent calls, 1 closing prep\n📅 Tomorrow: 1 appraisal scheduling, 2 follow-ups\n📅 This week: Campaign optimization, 3 new lead consultations\n\nWould you like me to block time for specific activities or reschedule anything?';
      } else {
        aiResponse = 'I can help you with:\n\n📧 Prioritizing and summarizing communications\n📋 Managing your task list and deadlines\n🔍 Researching leads and market data\n📅 Schedule management and coordination\n📊 Performance tracking and reporting\n\nWhat specific area would you like assistance with?';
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

  const toggleTask = (taskId) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high':
        return <AlertTriangle className="w-4 h-4 text-red-600" />;
      case 'medium':
        return <Clock className="w-4 h-4 text-orange-600" />;
      case 'low':
        return <CheckCircle className="w-4 h-4 text-blue-600" />;
      default:
        return <CheckCircle className="w-4 h-4 text-slate-600" />;
    }
  };

  const getProgressBadge = (progress) => {
    switch (progress) {
      case 'in process':
        return <Badge className="bg-blue-100 text-blue-800">In Process</Badge>;
      case 'waiting on callback':
        return <Badge className="bg-yellow-100 text-yellow-800">Waiting Callback</Badge>;
      case 'completed':
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>;
      default:
        return <Badge variant="secondary">{progress}</Badge>;
    }
  };

  const getReminderIcon = (reminder) => {
    switch (reminder) {
      case 'email':
        return <Mail className="w-3 h-3 text-blue-600" />;
      case 'text':
        return <MessageSquare className="w-3 h-3 text-green-600" />;
      case 'none':
        return null;
      default:
        return <Bell className="w-3 h-3 text-slate-600" />;
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'email':
        return <Mail className="w-4 h-4 text-blue-600" />;
      case 'text':
        return <MessageSquare className="w-4 h-4 text-green-600" />;
      case 'voicemail':
        return <Phone className="w-4 h-4 text-purple-600" />;
      default:
        return <Mail className="w-4 h-4 text-slate-600" />;
    }
  };

  // Calculate totals
  const totalCommunications = {
    emails: [...mockCommunications.high, ...mockCommunications.medium, ...mockCommunications.low].filter(c => c.type === 'email').length,
    texts: [...mockCommunications.high, ...mockCommunications.medium, ...mockCommunications.low].filter(c => c.type === 'text').length,
    voicemails: [...mockCommunications.high, ...mockCommunications.medium, ...mockCommunications.low].filter(c => c.type === 'voicemail').length,
    high: mockCommunications.high.length,
    medium: mockCommunications.medium.length,
    low: mockCommunications.low.length,
    junk: 12 // Mock junk count
  };

  return (
    <div className="space-y-6">
      {/* Prioritized Tasks - Top, Horizontal, Collapsible */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Prioritized Tasks</CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setTasksExpanded(!tasksExpanded)}
              className="p-1 h-auto"
            >
              {tasksExpanded ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </Button>
          </div>
        </CardHeader>
        {tasksExpanded && (
          <CardContent>
            <div className="space-y-3">
              {tasks.map((task) => (
                <div key={task.id} className={`flex items-center p-4 rounded-lg border w-full ${task.completed ? 'bg-slate-50 border-slate-200' : 'bg-white border-slate-300'}`}>
                  <div className="flex items-center space-x-4 flex-1">
                    <button
                      onClick={() => toggleTask(task.id)}
                      className={`${task.completed ? 'text-green-600' : 'text-slate-400'}`}
                    >
                      <CheckCircle className="w-5 h-5" />
                    </button>
                    
                    <div className="flex items-center space-x-2">
                      {getPriorityIcon(task.priority)}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className={`font-semibold text-sm ${task.completed ? 'line-through text-slate-500' : 'text-slate-900'}`}>
                        {task.activity}
                      </h4>
                    </div>

                    <div className="flex items-center space-x-4">
                      {getProgressBadge(task.progress)}
                      
                      <div className="flex items-center space-x-2 text-xs">
                        {getReminderIcon(task.reminder) && (
                          <div className="flex items-center space-x-1">
                            {getReminderIcon(task.reminder)}
                            <span className="text-slate-600">Reminder</span>
                          </div>
                        )}
                      </div>

                      <div className="text-xs text-slate-600 text-right min-w-0">
                        <div>{task.dueTime}</div>
                        {task.leadId && (
                          <Badge variant="outline" className="text-xs mt-1">
                            {task.leadId}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        )}
      </Card>

      {/* Two Column Layout */}
      <div className="flex gap-6">
        {/* Left Column - Communication Summary */}
        <div className="w-1/2 space-y-6">
          {/* Communication Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Communication Summary</CardTitle>
            </CardHeader>
            <CardContent>
              {/* Priority Sections */}
              <div className="space-y-6">
                {/* High Priority */}
                <div>
                  <h3 className="text-lg font-semibold text-red-800 mb-3 flex items-center">
                    <AlertTriangle className="w-5 h-5 mr-2" />
                    High Priority ({mockCommunications.high.length})
                  </h3>
                  <div className="space-y-3">
                    {mockCommunications.high.map((comm) => (
                      <div key={comm.id} className="p-4 bg-red-50 border border-red-200 rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            {getTypeIcon(comm.type)}
                            <span className="font-medium">{comm.from}</span>
                            <Badge variant="outline" className="text-red-700">
                              {comm.leadStatus}
                            </Badge>
                          </div>
                          <span className="text-xs text-slate-500">{comm.timestamp}</span>
                        </div>
                        <h4 className="font-semibold text-slate-900 mb-1">{comm.subject}</h4>
                        <p className="text-sm text-slate-700">{comm.summary}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Medium Priority */}
                <div>
                  <h3 className="text-lg font-semibold text-orange-800 mb-3 flex items-center">
                    <Clock className="w-5 h-5 mr-2" />
                    Medium Priority ({mockCommunications.medium.length})
                  </h3>
                  <div className="space-y-3">
                    {mockCommunications.medium.map((comm) => (
                      <div key={comm.id} className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            {getTypeIcon(comm.type)}
                            <span className="font-medium">{comm.from}</span>
                            <Badge variant="outline" className="text-orange-700">
                              {comm.leadStatus}
                            </Badge>
                          </div>
                          <span className="text-xs text-slate-500">{comm.timestamp}</span>
                        </div>
                        <h4 className="font-semibold text-slate-900 mb-1">{comm.subject}</h4>
                        <p className="text-sm text-slate-700">{comm.summary}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Low Priority */}
                <div>
                  <h3 className="text-lg font-semibold text-blue-800 mb-3 flex items-center">
                    <CheckCircle className="w-5 h-5 mr-2" />
                    Low Priority ({mockCommunications.low.length})
                  </h3>
                  <div className="space-y-3">
                    {mockCommunications.low.map((comm) => (
                      <div key={comm.id} className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            {getTypeIcon(comm.type)}
                            <span className="font-medium">{comm.from}</span>
                            <Badge variant="outline" className="text-blue-700">
                              {comm.leadStatus}
                            </Badge>
                          </div>
                          <span className="text-xs text-slate-500">{comm.timestamp}</span>
                        </div>
                        <h4 className="font-semibold text-slate-900 mb-1">{comm.subject}</h4>
                        <p className="text-sm text-slate-700">{comm.summary}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Chief of Staff Chat + Communication Stats */}
        <div className="w-1/2 space-y-6">
          {/* Chief of Staff Chat */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="w-5 h-5 text-blue-600" />
                <span>Chief of Staff AI</span>
                <Badge variant="secondary">
                  Online
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col h-96">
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

              <div className="flex space-x-2">
                <Input
                  placeholder="Ask your Chief of Staff anything..."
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

          {/* Communication Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Communication Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-3">
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4 text-blue-600" />
                    <span className="text-sm">Emails</span>
                  </div>
                  <span className="font-semibold">{totalCommunications.emails}</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <MessageSquare className="w-4 h-4 text-green-600" />
                    <span className="text-sm">Texts</span>
                  </div>
                  <span className="font-semibold">{totalCommunications.texts}</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <Phone className="w-4 h-4 text-purple-600" />
                    <span className="text-sm">Voicemails</span>
                  </div>
                  <span className="font-semibull">{totalCommunications.voicemails}</span>
                </div>
              </div>
              
              <div className="border-t pt-4 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-red-700">High Priority</span>
                  <span className="font-semibold text-red-700">{totalCommunications.high}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-orange-700">Medium Priority</span>
                  <span className="font-semibold text-orange-700">{totalCommunications.medium}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-blue-700">Low Priority</span>
                  <span className="font-semibold text-blue-700">{totalCommunications.low}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Junk</span>
                  <span className="font-semibold text-slate-600">{totalCommunications.junk}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Agenda;