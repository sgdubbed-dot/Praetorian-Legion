import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  Bot, 
  Activity, 
  CheckCircle, 
  Clock, 
  Pause,
  Search,
  Users,
  Target,
  TrendingUp,
  FileText,
  Play,
  Settings,
  BarChart3,
  Shield,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

const Agents = ({ agents }) => {
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [expandedAgents, setExpandedAgents] = useState({});

  const toggleAgentExpansion = (agentId) => {
    setExpandedAgents(prev => ({
      ...prev,
      [agentId]: !prev[agentId]
    }));
  };

  const handleAgentSelect = (agent) => {
    setSelectedAgent(agent);
  };

  const getStatusBadge = (status) => {
    switch (status.toLowerCase()) {
      case 'active':
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
            <Activity className="w-3 h-3 mr-1" />
            Active
          </Badge>
        );
      case 'idle':
        return (
          <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
            <Clock className="w-3 h-3 mr-1" />
            Idle
          </Badge>
        );
      case 'paused':
        return (
          <Badge className="bg-slate-100 text-slate-800 hover:bg-slate-100">
            <Pause className="w-3 h-3 mr-1" />
            Paused
          </Badge>
        );
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getAgentIcon = (name) => {
    if (name.toLowerCase().includes('research')) {
      return <Search className="w-5 h-5 text-purple-600" />;
    } else if (name.toLowerCase().includes('discovery')) {
      return <Target className="w-5 h-5 text-blue-600" />;
    } else if (name.toLowerCase().includes('nurturing')) {
      return <Users className="w-5 h-5 text-green-600" />;
    } else if (name.toLowerCase().includes('closing')) {
      return <CheckCircle className="w-5 h-5 text-orange-600" />;
    } else if (name.toLowerCase().includes('chief of staff')) {
      return <Bot className="w-5 h-5 text-indigo-600" />;
    } else if (name.toLowerCase().includes('compliance')) {
      return <Shield className="w-5 h-5 text-red-600" />;
    }
    return <Bot className="w-5 h-5 text-slate-600" />;
  };

  const getSuccessRateColor = (rate) => {
    const percentage = parseFloat(rate.replace('%', ''));
    if (percentage >= 90) return 'text-green-600';
    if (percentage >= 80) return 'text-blue-600';
    if (percentage >= 70) return 'text-orange-600';
    return 'text-red-600';
  };

  const getSuccessRateProgress = (rate) => {
    return parseFloat(rate.replace('%', ''));
  };

  const activeAgents = agents.filter(agent => agent.status === 'active').length;
  const totalTasks = agents.reduce((sum, agent) => sum + agent.tasksCompleted, 0);
  const avgSuccessRate = agents.reduce((sum, agent) => sum + parseFloat(agent.successRate.replace('%', '')), 0) / agents.length;

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Total Agents</p>
                <p className="text-2xl font-bold text-slate-900">{agents.length}</p>
              </div>
              <Bot className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Active Agents</p>
                <p className="text-2xl font-bold text-green-600">{activeAgents}</p>
              </div>
              <Activity className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Tasks Completed</p>
                <p className="text-2xl font-bold text-purple-600">{totalTasks}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Avg Success Rate</p>
                <p className="text-2xl font-bold text-orange-600">{avgSuccessRate.toFixed(1)}%</p>
              </div>
              <TrendingUp className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Agent Performance Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Agent Performance Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {agents.map((agent) => (
              <div key={agent.id} className="flex items-center space-x-4 p-4 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors">
                <div className="flex items-center space-x-3 flex-1">
                  {getAgentIcon(agent.name)}
                  <div>
                    <p className="font-medium">{agent.name}</p>
                    <p className="text-sm text-slate-600">{agent.activity}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-sm text-slate-600">Success Rate</p>
                    <p className={`font-semibold ${getSuccessRateColor(agent.successRate)}`}>
                      {agent.successRate}
                    </p>
                  </div>
                  <div className="w-24">
                    <Progress value={getSuccessRateProgress(agent.successRate)} className="h-2" />
                  </div>
                  {getStatusBadge(agent.status)}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Individual Agent Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {agents.map((agent) => (
          <Card key={agent.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  {getAgentIcon(agent.name)}
                  <div>
                    <CardTitle className="text-lg">{agent.name}</CardTitle>
                    <p className="text-sm text-slate-600 mt-1">AI Agent</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {getStatusBadge(agent.status)}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleAgentExpansion(agent.id)}
                    className="p-1 h-auto"
                  >
                    {expandedAgents[agent.id] ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>
            </CardHeader>
            {expandedAgents[agent.id] && (
              <CardContent className="space-y-4">
                {/* Current Activity */}
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-100">
                  <p className="text-sm font-medium text-blue-800 mb-1">Current Activity</p>
                  <p className="text-sm text-blue-700">{agent.activity}</p>
                </div>

                {/* Performance Metrics */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-slate-50 rounded-lg">
                    <p className="text-2xl font-bold text-slate-900">{agent.tasksCompleted}</p>
                    <p className="text-sm text-slate-600">Tasks Completed</p>
                  </div>
                  <div className="text-center p-3 bg-slate-50 rounded-lg">
                    <p className={`text-2xl font-bold ${getSuccessRateColor(agent.successRate)}`}>
                      {agent.successRate}
                    </p>
                    <p className="text-sm text-slate-600">Success Rate</p>
                  </div>
                </div>

                {/* Success Rate Progress */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-slate-600">Performance</span>
                    <span className={`text-sm font-medium ${getSuccessRateColor(agent.successRate)}`}>
                      {agent.successRate}
                    </span>
                  </div>
                  <Progress value={getSuccessRateProgress(agent.successRate)} className="h-3" />
                </div>

                {/* Last Activity */}
                <div className="flex items-center justify-between text-sm pt-2 border-t">
                  <span className="text-slate-600">Last Active</span>
                  <span className="font-medium">{agent.lastActive}</span>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-4">
                  <Button 
                    size="sm" 
                    variant={agent.status === 'active' ? 'outline' : 'default'}
                    className="flex-1"
                  >
                    {agent.status === 'active' ? (
                      <>
                        <Pause className="w-4 h-4 mr-2" />
                        Pause
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 mr-2" />
                        Start
                      </>
                    )}
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Analytics
                  </Button>
                  <Button variant="outline" size="sm">
                    <Settings className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            )}
          </Card>
        ))}
      </div>

      {/* Agent Types Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Agent Specializations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
            <div className="text-center p-6 bg-purple-50 rounded-lg border border-purple-100">
              <Search className="w-8 h-8 text-purple-600 mx-auto mb-3" />
              <h3 className="font-semibold text-purple-900">Market Research</h3>
              <p className="text-sm text-purple-700 mt-1">Demographic & market analysis</p>
            </div>
            
            <div className="text-center p-6 bg-blue-50 rounded-lg border border-blue-100">
              <Target className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-blue-900">Lead Discovery</h3>
              <p className="text-sm text-blue-700 mt-1">Finding potential customers</p>
            </div>
            
            <div className="text-center p-6 bg-green-50 rounded-lg border border-green-100">
              <Users className="w-8 h-8 text-green-600 mx-auto mb-3" />
              <h3 className="font-semibold text-green-900">Lead Nurturing</h3>
              <p className="text-sm text-green-700 mt-1">Relationship building & follow-up</p>
            </div>
            
            <div className="text-center p-6 bg-orange-50 rounded-lg border border-orange-100">
              <CheckCircle className="w-8 h-8 text-orange-600 mx-auto mb-3" />
              <h3 className="font-semibold text-orange-900">Lead Closing</h3>
              <p className="text-sm text-orange-700 mt-1">Converting leads to customers</p>
            </div>

            <div className="text-center p-6 bg-indigo-50 rounded-lg border border-indigo-100">
              <Bot className="w-8 h-8 text-indigo-600 mx-auto mb-3" />
              <h3 className="font-semibold text-indigo-900">Chief of Staff</h3>
              <p className="text-sm text-indigo-700 mt-1">Administrative & task management</p>
            </div>

            <div className="text-center p-6 bg-red-50 rounded-lg border border-red-100">
              <Shield className="w-8 h-8 text-red-600 mx-auto mb-3" />
              <h3 className="font-semibold text-red-900">Compliance</h3>
              <p className="text-sm text-red-700 mt-1">Regulatory monitoring & enforcement</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Agents;