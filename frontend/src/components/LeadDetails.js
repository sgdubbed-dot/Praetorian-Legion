import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  ArrowLeft,
  Phone, 
  Mail, 
  MapPin, 
  Linkedin, 
  MessageCircle,
  Calendar,
  DollarSign,
  CreditCard,
  Home,
  User,
  Activity,
  Star,
  Flame,
  Snowflake,
  Skull,
  RotateCcw,
  ExternalLink,
  Edit,
  Plus
} from 'lucide-react';

const LeadDetails = ({ lead, onBack }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const getStatusBadge = (status) => {
    switch (status) {
      case 'hot':
        return (
          <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
            <Flame className="w-3 h-3 mr-1" />
            Hot
          </Badge>
        );
      case 'warm':
        return (
          <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">
            <Star className="w-3 h-3 mr-1" />
            Warm
          </Badge>
        );
      case 'cold':
        return (
          <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">
            <Snowflake className="w-3 h-3 mr-1" />
            Cold
          </Badge>
        );
      case 'dead':
        return (
          <Badge className="bg-slate-100 text-slate-800 hover:bg-slate-100">
            <Skull className="w-3 h-3 mr-1" />
            Dead
          </Badge>
        );
      case 'resurrected':
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
            <RotateCcw className="w-3 h-3 mr-1" />
            Resurrected
          </Badge>
        );
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const mockInteractions = [
    {
      id: 1,
      type: 'email',
      date: '2024-12-16',
      time: '10:30 AM',
      subject: 'Follow-up on mortgage pre-approval',
      status: 'sent'
    },
    {
      id: 2,
      type: 'call',
      date: '2024-12-15',
      time: '2:15 PM',
      subject: 'Initial consultation call - 45 minutes',
      status: 'completed'
    },
    {
      id: 3,
      type: 'social',
      date: '2024-12-14',
      time: '9:20 AM',
      subject: 'Engaged with post about first-time buyer tips',
      status: 'completed'
    }
  ];

  const mockDocuments = [
    { name: 'Pre-approval Letter', date: '2024-12-15', type: 'PDF' },
    { name: 'Income Verification', date: '2024-12-14', type: 'PDF' },
    { name: 'Credit Report', date: '2024-12-13', type: 'PDF' }
  ];

  return (
    <div className="space-y-6">
      {/* Back Button & Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Leads
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{lead.name}</h1>
            <p className="text-slate-600">{lead.location} • Age {lead.age}</p>
          </div>
          {getStatusBadge(lead.status)}
        </div>
        <div className="flex space-x-2">
          <Button>
            <Phone className="w-4 h-4 mr-2" />
            Call
          </Button>
          <Button variant="outline">
            <Mail className="w-4 h-4 mr-2" />
            Email
          </Button>
          <Button variant="outline">
            <Edit className="w-4 h-4 mr-2" />
            Edit
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Details */}
        <div className="lg:col-span-2">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="financial">Financial</TabsTrigger>
              <TabsTrigger value="interactions">History</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <Phone className="w-5 h-5 text-slate-500" />
                        <div>
                          <p className="text-sm text-slate-600">Phone</p>
                          <p className="font-medium">{lead.phone}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Mail className="w-5 h-5 text-slate-500" />
                        <div>
                          <p className="text-sm text-slate-600">Email</p>
                          <p className="font-medium">{lead.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <MapPin className="w-5 h-5 text-slate-500" />
                        <div>
                          <p className="text-sm text-slate-600">Location</p>
                          <p className="font-medium">{lead.location}</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <User className="w-5 h-5 text-slate-500" />
                        <div>
                          <p className="text-sm text-slate-600">Age</p>
                          <p className="font-medium">{lead.age} years</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Activity className="w-5 h-5 text-slate-500" />
                        <div>
                          <p className="text-sm text-slate-600">Lead Source</p>
                          <p className="font-medium">{lead.source}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Calendar className="w-5 h-5 text-slate-500" />
                        <div>
                          <p className="text-sm text-slate-600">Last Contact</p>
                          <p className="font-medium">{lead.lastContact}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Social Presence & Communities</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-3">Social Media</h4>
                    <div className="flex flex-wrap gap-3">
                      {Object.entries(lead.social).map(([platform, url]) => (
                        <Button key={platform} variant="outline" size="sm">
                          {platform === 'linkedin' && <Linkedin className="w-4 h-4 mr-2" />}
                          {platform}
                          <ExternalLink className="w-3 h-3 ml-2" />
                        </Button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Active Communities</h4>
                    <div className="flex flex-wrap gap-2">
                      {lead.communities.map((community, index) => (
                        <Badge key={index} variant="outline">
                          {community}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="financial" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Financial Profile</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="p-4 bg-green-50 rounded-lg">
                        <DollarSign className="w-6 h-6 text-green-600 mb-2" />
                        <p className="text-sm text-green-700">Annual Income</p>
                        <p className="text-2xl font-bold text-green-900">{lead.income}</p>
                      </div>
                      <div className="p-4 bg-blue-50 rounded-lg">
                        <CreditCard className="w-6 h-6 text-blue-600 mb-2" />
                        <p className="text-sm text-blue-700">Credit Score</p>
                        <p className="text-2xl font-bold text-blue-900">{lead.creditScore}</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 bg-purple-50 rounded-lg">
                        <Home className="w-6 h-6 text-purple-600 mb-2" />
                        <p className="text-sm text-purple-700">Loan Amount</p>
                        <p className="text-2xl font-bold text-purple-900">{lead.loanAmount}</p>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-lg">
                        <Activity className="w-6 h-6 text-slate-600 mb-2" />
                        <p className="text-sm text-slate-700">Qualification Status</p>
                        <p className="text-lg font-semibold text-slate-900">Pre-qualified</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="interactions" className="mt-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Interaction History</CardTitle>
                    <Button>
                      <Plus className="w-4 h-4 mr-2" />
                      Add Note
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockInteractions.map((interaction) => (
                      <div key={interaction.id} className="flex items-start space-x-4 p-4 bg-slate-50 rounded-lg">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          {interaction.type === 'email' && <Mail className="w-4 h-4 text-blue-600" />}
                          {interaction.type === 'call' && <Phone className="w-4 h-4 text-blue-600" />}
                          {interaction.type === 'social' && <MessageCircle className="w-4 h-4 text-blue-600" />}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <p className="font-medium text-slate-900">{interaction.subject}</p>
                            <div className="text-sm text-slate-500">
                              {interaction.date} at {interaction.time}
                            </div>
                          </div>
                          <p className="text-sm text-slate-600 capitalize mt-1">
                            {interaction.type} - {interaction.status}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="documents" className="mt-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Documents</CardTitle>
                    <Button>
                      <Plus className="w-4 h-4 mr-2" />
                      Upload
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {mockDocuments.map((doc, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <div>
                          <p className="font-medium text-slate-900">{doc.name}</p>
                          <p className="text-sm text-slate-600">{doc.type} • {doc.date}</p>
                        </div>
                        <Button variant="outline" size="sm">
                          View
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full">
                <Phone className="w-4 h-4 mr-2" />
                Schedule Call
              </Button>
              <Button variant="outline" className="w-full">
                <Mail className="w-4 h-4 mr-2" />
                Send Email
              </Button>
              <Button variant="outline" className="w-full">
                <MessageCircle className="w-4 h-4 mr-2" />
                Send Text
              </Button>
              <Button variant="outline" className="w-full">
                <Calendar className="w-4 h-4 mr-2" />
                Book Meeting
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                <p className="text-sm text-slate-700 italic">"{lead.notes}"</p>
              </div>
              <Button variant="outline" className="w-full mt-3">
                <Edit className="w-4 h-4 mr-2" />
                Edit Notes
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LeadDetails;