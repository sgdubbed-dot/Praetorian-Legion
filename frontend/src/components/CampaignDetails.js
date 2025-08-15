import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  ArrowLeft,
  Target, 
  Users, 
  Calendar,
  DollarSign,
  TrendingUp,
  Play,
  Pause,
  CheckCircle,
  ExternalLink,
  Mail,
  MessageCircle,
  BarChart3,
  MessageSquare,
  Phone,
  AlertTriangle,
  Clock,
  Zap,
  TrendingDown
} from 'lucide-react';

const CampaignDetails = ({ campaign, onBack }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const getStatusBadge = (status) => {
    switch (status) {
      case 'running':
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
            <Play className="w-3 h-3 mr-1" />
            Running
          </Badge>
        );
      case 'completed':
        return (
          <Badge className="bg-slate-100 text-slate-800 hover:bg-slate-100">
            <CheckCircle className="w-3 h-3 mr-1" />
            Completed
          </Badge>
        );
      case 'paused':
        return (
          <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
            <Pause className="w-3 h-3 mr-1" />
            Paused
          </Badge>
        );
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const isResurrectionCampaign = campaign.id === 0;

  return (
    <div className="space-y-6">
      {/* Back Button & Header */}
      <div className="flex items-center space-x-4">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Campaigns
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{campaign.name}</h1>
          <p className="text-slate-600">{campaign.type}</p>
        </div>
        {getStatusBadge(campaign.status)}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {isResurrectionCampaign ? (
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="strategies">Strategies</TabsTrigger>
                <TabsTrigger value="timeline">Timeline</TabsTrigger>
                <TabsTrigger value="messaging">Messaging</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Campaign Objective</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-700 leading-relaxed mb-6">{campaign.details.objective}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                        <TrendingDown className="w-6 h-6 text-red-600 mb-2" />
                        <p className="text-sm font-medium text-red-800">Total Dead Leads</p>
                        <p className="text-2xl font-bold text-red-900">{campaign.details.totalDeadLeads.toLocaleString()}</p>
                      </div>
                      <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                        <AlertTriangle className="w-6 h-6 text-orange-600 mb-2" />
                        <p className="text-sm font-medium text-orange-800">DNC Leads (15%)</p>
                        <p className="text-2xl font-bold text-orange-900">{campaign.details.dncLeads}</p>
                      </div>
                      <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <Users className="w-6 h-6 text-blue-600 mb-2" />
                        <p className="text-sm font-medium text-blue-800">Eligible Leads</p>
                        <p className="text-2xl font-bold text-blue-900">{campaign.details.nonDncLeads.toLocaleString()}</p>
                      </div>
                      <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                        <Target className="w-6 h-6 text-green-600 mb-2" />
                        <p className="text-sm font-medium text-green-800">Target Engagement (30%)</p>
                        <p className="text-2xl font-bold text-green-900">{campaign.details.expectedEngagement}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="mt-6">
                  <CardHeader>
                    <CardTitle>Revenue Projections</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-4 bg-purple-50 rounded-lg text-center">
                        <p className="text-sm text-purple-700">Expected Closings</p>
                        <p className="text-2xl font-bold text-purple-900">{campaign.details.expectedCloses}</p>
                        <p className="text-xs text-purple-600">30% close rate</p>
                      </div>
                      <div className="p-4 bg-green-50 rounded-lg text-center">
                        <p className="text-sm text-green-700">Avg Refinance Amount</p>
                        <p className="text-2xl font-bold text-green-900">{campaign.details.avgRefinanceAmount}</p>
                      </div>
                      <div className="p-4 bg-emerald-50 rounded-lg text-center">
                        <p className="text-sm text-emerald-700">Estimated Revenue</p>
                        <p className="text-2xl font-bold text-emerald-900">{campaign.details.estimatedRevenue}</p>
                        <p className="text-xs text-emerald-600">ROI: {campaign.details.keyMetrics.roi}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="strategies" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Engagement Strategies</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {campaign.details.touchPoints && (
                      <div>
                        <h4 className="font-semibold mb-3">Multi-Channel Approach</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {campaign.details.touchPoints.map((point, index) => (
                            <div key={index} className="flex items-center space-x-2 p-3 bg-slate-50 rounded-lg">
                              <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                              <span className="text-sm text-slate-700">{point}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <MessageSquare className="w-6 h-6 text-blue-600 mb-3" />
                        <h4 className="font-semibold text-blue-900 mb-2">SMS Campaign</h4>
                        <p className="text-sm text-blue-800 mb-2">Frequency: {campaign.details.engagementStrategies.sms.frequency}</p>
                        <p className="text-sm text-blue-700">{campaign.details.engagementStrategies.sms.sequences.length} messages over 8 weeks</p>
                      </div>
                      <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                        <Mail className="w-6 h-6 text-purple-600 mb-3" />
                        <h4 className="font-semibold text-purple-900 mb-2">Email Nurture</h4>
                        <p className="text-sm text-purple-800 mb-2">Frequency: {campaign.details.engagementStrategies.email.frequency}</p>
                        <p className="text-sm text-purple-700">{campaign.details.engagementStrategies.email.sequences.length} emails over 10 weeks</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="timeline" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Campaign Timeline</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {campaign.details.timeline.map((phase, index) => (
                        <div key={index} className="border-l-4 border-blue-500 pl-4">
                          <h4 className="font-semibold text-slate-900 mb-2">{phase.phase}</h4>
                          <p className="text-sm text-green-700 font-medium mb-2">Target: {phase.target}</p>
                          <div className="space-y-1">
                            {phase.activities.map((activity, actIndex) => (
                              <div key={actIndex} className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                <span className="text-sm text-slate-700">{activity}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="messaging" className="mt-6">
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <MessageSquare className="w-5 h-5 text-blue-600" />
                        <span>SMS Sequence</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {campaign.details.engagementStrategies.sms.sequences.map((msg, index) => (
                          <div key={index} className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                            <div className="flex justify-between items-start mb-2">
                              <span className="text-sm font-medium text-blue-800">Week {msg.week}</span>
                              <Badge variant="outline" className="text-blue-700">{msg.purpose}</Badge>
                            </div>
                            <p className="text-sm text-slate-700 italic">"{msg.message}"</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Mail className="w-5 h-5 text-purple-600" />
                        <span>Email Sequence</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {campaign.details.engagementStrategies.email.sequences.map((email, index) => (
                          <div key={index} className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                            <div className="flex justify-between items-start mb-2">
                              <span className="text-sm font-medium text-purple-800">Week {email.week}</span>
                              <Badge variant="outline" className="text-purple-700">{email.purpose}</Badge>
                            </div>
                            <h4 className="font-semibold text-slate-900 mb-1">{email.subject}</h4>
                            <p className="text-sm text-slate-700">{email.content}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>Campaign Overview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Description</h3>
                  <p className="text-slate-700 leading-relaxed">{campaign.description}</p>
                </div>

                {campaign.details && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Campaign Strategy</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {campaign.details.targetDemographic && (
                        <div className="p-4 bg-blue-50 rounded-lg">
                          <p className="text-sm font-medium text-blue-800">Target Demographic</p>
                          <p className="text-lg font-bold text-blue-900">{campaign.details.targetDemographic}</p>
                        </div>
                      )}
                      {campaign.details.avgLoanAmount && (
                        <div className="p-4 bg-green-50 rounded-lg">
                          <p className="text-sm font-medium text-green-800">Avg Loan Amount</p>
                          <p className="text-lg font-bold text-green-900">{campaign.details.avgLoanAmount}</p>
                        </div>
                      )}
                      {campaign.details.conversionRate && (
                        <div className="p-4 bg-purple-50 rounded-lg">
                          <p className="text-sm font-medium text-purple-800">Conversion Rate</p>
                          <p className="text-lg font-bold text-purple-900">{campaign.details.conversionRate}</p>
                        </div>
                      )}
                      {campaign.details.campaignLength && (
                        <div className="p-4 bg-orange-50 rounded-lg">
                          <p className="text-sm font-medium text-orange-800">Campaign Length</p>
                          <p className="text-lg font-bold text-orange-900">{campaign.details.campaignLength}</p>
                        </div>
                      )}
                    </div>

                    {campaign.details.touchPoints && (
                      <div className="p-4 bg-slate-50 rounded-lg">
                        <h4 className="font-semibold mb-3">Campaign Tactics</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {campaign.details.touchPoints.map((point, index) => (
                            <div key={index} className="flex items-center space-x-2">
                              <CheckCircle className="w-4 h-4 text-green-600" />
                              <span className="text-sm text-slate-700">{point}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {campaign.details.currentProgress && (
                      <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <h4 className="font-semibold text-blue-900 mb-2">Current Progress</h4>
                        <p className="text-blue-800">{campaign.details.currentProgress}</p>
                      </div>
                    )}
                  </div>
                )}

                <div>
                  <h3 className="text-lg font-semibold mb-3">Platforms</h3>
                  <div className="flex flex-wrap gap-2">
                    {campaign.platforms.map((platform, index) => (
                      <Badge key={index} variant="outline">
                        {platform}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Stats Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Campaign Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-blue-900">{campaign.leads}</p>
                <p className="text-sm text-blue-700">Leads Generated</p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-slate-600">Created</span>
                  <span className="text-sm font-medium">{new Date(campaign.created).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-slate-600">Status</span>
                  <span className="text-sm font-medium capitalize">{campaign.status}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-slate-600">Type</span>
                  <span className="text-sm font-medium">{campaign.type}</span>
                </div>
              </div>

              {campaign.details && (
                <div className="pt-4 border-t space-y-3">
                  {campaign.details.campaignLength && (
                    <div className="flex justify-between">
                      <span className="text-sm text-slate-600">Campaign Length</span>
                      <span className="text-sm font-medium">{campaign.details.campaignLength}</span>
                    </div>
                  )}
                  {(campaign.details.avgDealSize || campaign.details.avgLoanAmount || campaign.details.avgRefinanceAmount) && (
                    <div className="flex justify-between">
                      <span className="text-sm text-slate-600">Avg Deal Size</span>
                      <span className="text-sm font-medium">{campaign.details.avgDealSize || campaign.details.avgLoanAmount || campaign.details.avgRefinanceAmount}</span>
                    </div>
                  )}
                  {(campaign.details.estimatedRevenue || campaign.details.conversionRate) && (
                    <div className="flex justify-between">
                      <span className="text-sm text-slate-600">
                        {campaign.details.estimatedRevenue ? 'Est. Revenue' : 'Conversion Rate'}
                      </span>
                      <span className="text-sm font-medium text-green-600">
                        {campaign.details.estimatedRevenue || campaign.details.conversionRate}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {isResurrectionCampaign && campaign.details && (
            <Card>
              <CardHeader>
                <CardTitle>Key Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center p-3 bg-red-50 rounded-lg">
                  <p className="text-sm text-red-700">DNC Rate</p>
                  <p className="text-lg font-bold text-red-900">{campaign.details.keyMetrics.dncPercentage}</p>
                </div>
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-700">Eligible Leads</p>
                  <p className="text-lg font-bold text-blue-900">{campaign.details.keyMetrics.eligibleLeads.toLocaleString()}</p>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-700">ROI</p>
                  <p className="text-lg font-bold text-green-900">{campaign.details.keyMetrics.roi}</p>
                </div>
                <div className="text-center p-3 bg-purple-50 rounded-lg">
                  <p className="text-sm text-purple-700">Cost per Lead</p>
                  <p className="text-lg font-bold text-purple-900">{campaign.details.keyMetrics.costPerLead}</p>
                </div>
              </CardContent>
            </Card>
          )}

          {isResurrectionCampaign && campaign.details && (
            <Card>
              <CardHeader>
                <CardTitle>Progress Tracking</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Revival Progress</span>
                    <span className="text-sm text-slate-600">12.4%</span>
                  </div>
                  <Progress value={12.4} className="h-3" />
                  <p className="text-xs text-slate-500 mt-1">103 of 828 target leads resurrected</p>
                </div>

                <div className="pt-4 border-t">
                  <p className="text-sm font-medium text-slate-900 mb-2">Current Status</p>
                  <p className="text-sm text-slate-700">{campaign.details.currentProgress}</p>
                </div>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full">
                <BarChart3 className="w-4 h-4 mr-2" />
                View Analytics
              </Button>
              <Button variant="outline" className="w-full">
                <Mail className="w-4 h-4 mr-2" />
                Email Sequence
              </Button>
              <Button variant="outline" className="w-full">
                <MessageCircle className="w-4 h-4 mr-2" />
                SMS Campaign
              </Button>
              <Button variant="outline" className="w-full">
                <ExternalLink className="w-4 h-4 mr-2" />
                Export Data
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CampaignDetails;