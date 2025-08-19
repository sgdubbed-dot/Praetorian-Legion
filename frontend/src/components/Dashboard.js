import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  MessageSquare, 
  Target, 
  Users, 
  MessageCircle, 
  Bot, 
  BarChart3, 
  Lightbulb, 
  Settings,
  TrendingUp,
  Phone,
  Mail,
  MapPin,
  ExternalLink,
  CheckCircle,
  Clock,
  Pause,
  AlertCircle,
  Calendar
} from 'lucide-react';
import { campaigns, agents, kpis, insights, forums, settings } from '../mockData';
import { leads } from '../leadsData';
import CampaignControl from './CampaignControl';
import Campaigns from './Campaigns';
import Leads from './Leads';
import Forums from './Forums';
import Agents from './Agents';
import KPIs from './KPIs';
import Insights from './Insights';
import Agenda from './Agenda';
import SettingsTab from './SettingsTab';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('campaign-control');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                LoanAI Pro
              </h1>
              <p className="text-slate-600 mt-2">Intelligent Mortgage Lead Management System</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-slate-500">Welcome back</p>
                <p className="font-semibold text-slate-700">{settings.broker.name}</p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center text-white font-semibold">
                DM
              </div>
            </div>
          </div>
        </div>

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-9 w-full mb-8 bg-white/50 backdrop-blur-sm border shadow-sm">
            <TabsTrigger 
              value="campaign-control" 
              className="flex items-center space-x-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:shadow-lg"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Campaign Control</span>
            </TabsTrigger>
            <TabsTrigger 
              value="campaigns" 
              className="flex items-center space-x-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:shadow-lg"
            >
              <Target className="w-4 h-4" />
              <span>Campaigns</span>
            </TabsTrigger>
            <TabsTrigger 
              value="leads" 
              className="flex items-center space-x-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:shadow-lg"
            >
              <Users className="w-4 h-4" />
              <span>Leads</span>
            </TabsTrigger>
            <TabsTrigger 
              value="forums" 
              className="flex items-center space-x-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:shadow-lg"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Forums</span>
            </TabsTrigger>
            <TabsTrigger 
              value="agents" 
              className="flex items-center space-x-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:shadow-lg"
            >
              <Bot className="w-4 h-4" />
              <span>Agents</span>
            </TabsTrigger>
            <TabsTrigger 
              value="kpis" 
              className="flex items-center space-x-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:shadow-lg"
            >
              <BarChart3 className="w-4 h-4" />
              <span>KPIs</span>
            </TabsTrigger>
            <TabsTrigger 
              value="insights" 
              className="flex items-center space-x-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:shadow-lg"
            >
              <Lightbulb className="w-4 h-4" />
              <span>Insights</span>
            </TabsTrigger>
            <TabsTrigger 
              value="agenda" 
              className="flex items-center space-x-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:shadow-lg"
            >
              <Calendar className="w-4 h-4" />
              <span>Agenda</span>
            </TabsTrigger>
            <TabsTrigger 
              value="settings" 
              className="flex items-center space-x-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:shadow-lg"
            >
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="campaign-control">
            <CampaignControl />
          </TabsContent>

          <TabsContent value="campaigns">
            <Campaigns campaigns={campaigns} />
          </TabsContent>

          <TabsContent value="leads">
            <Leads leads={leads} />
          </TabsContent>

          <TabsContent value="forums">
            <Forums forums={forums} />
          </TabsContent>

          <TabsContent value="agents">
            <Agents agents={agents} />
          </TabsContent>

          <TabsContent value="kpis">
            <KPIs kpis={kpis} />
          </TabsContent>

          <TabsContent value="insights">
            <Insights insights={insights} />
          </TabsContent>

          <TabsContent value="agenda">
            <Agenda />
          </TabsContent>

          <TabsContent value="settings">
            <SettingsTab settings={settings} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;