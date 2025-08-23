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
  const [selectedAgent, setSelectedAgent] = useState(agents?.[0] || null);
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
    } else if (name.toLowerCase().includes('loan match')) {
      return <TrendingUp className="w-5 h-5 text-cyan-600" />;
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

      {/* Two Column Layout */}
      <div className="flex gap-6">
        {/* Left Column - Agent List (wider by 10px) */}
        <div className="w-80">
          <Card>
            <CardHeader>
              <CardTitle>AI Agents</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {agents.map((agent) => (
                <div key={agent.id} className="w-full">
                  <Button
                    variant={selectedAgent?.id === agent.id ? "default" : "outline"}
                    className={`w-full justify-start p-0 h-auto text-left ${
                      selectedAgent?.id === agent.id 
                        ? 'bg-blue-600 text-white hover:bg-blue-700' 
                        : 'hover:bg-slate-50'
                    }`}
                    onClick={() => handleAgentSelect(agent)}
                  >
                    <div className="w-full">
                      {/* Main Button Content */}
                      <div className="flex items-start space-x-3 p-4">
                        {getAgentIcon(agent.name)}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <p className="font-medium text-sm truncate pr-2">{agent.name.replace(' Agent', '')}</p>
                            <div className="flex items-center space-x-1 flex-shrink-0">
                              {getStatusBadge(agent.status)}
                            </div>
                          </div>
                          <p className="text-xs opacity-80 mb-2">{agent.description}</p>
                          <div className="flex items-center justify-between text-xs">
                            <div className="flex space-x-3">
                              <span>
                                <span className="font-medium">{agent.tasksCompleted}</span> tasks
                              </span>
                              <span className={`font-medium ${getSuccessRateColor(agent.successRate)}`}>
                                {agent.successRate}
                              </span>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleAgentExpansion(agent.id);
                              }}
                              className="p-0 h-auto opacity-60 hover:opacity-100"
                            >
                              {expandedAgents[agent.id] ? (
                                <ChevronUp className="w-4 h-4" />
                              ) : (
                                <ChevronDown className="w-4 h-4" />
                              )}
                            </Button>
                          </div>
                        </div>
                      </div>

                      {/* Expanded Agent Details - Full information restored */}
                      {expandedAgents[agent.id] && (
                        <div className="px-4 pb-4 border-t border-white/20">
                          <div className="pt-3 space-y-3">
                            {/* Performance Metrics */}
                            <div className="grid grid-cols-2 gap-3">
                              <div className="text-center p-2 bg-white/10 rounded text-xs">
                                <p className="text-lg font-bold">{agent.tasksCompleted}</p>
                                <p className="text-xs opacity-80">Tasks Completed</p>
                              </div>
                              <div className="text-center p-2 bg-white/10 rounded text-xs">
                                <p className={`text-lg font-bold ${selectedAgent?.id === agent.id ? 'text-white' : getSuccessRateColor(agent.successRate)}`}>
                                  {agent.successRate}
                                </p>
                                <p className="text-xs opacity-80">Success Rate</p>
                              </div>
                            </div>

                            {/* Success Rate Progress */}
                            <div>
                              <div className="flex justify-between items-center mb-1">
                                <span className="text-xs opacity-80">Performance</span>
                                <span className="text-xs font-medium">
                                  {agent.successRate}
                                </span>
                              </div>
                              <Progress value={getSuccessRateProgress(agent.successRate)} className="h-2" />
                            </div>

                            {/* Last Activity */}
                            <div className="flex items-center justify-between text-xs pt-2 border-t border-white/20">
                              <span className="opacity-80">Last Active</span>
                              <span className="font-medium">{agent.lastActive}</span>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-2 pt-2">
                              <Button 
                                size="sm" 
                                variant={selectedAgent?.id === agent.id ? "secondary" : (agent.status === 'active' ? 'outline' : 'default')}
                                className="flex-1 text-xs"
                              >
                                {agent.status === 'active' ? (
                                  <>
                                    <Pause className="w-3 h-3 mr-1" />
                                    Pause
                                  </>
                                ) : (
                                  <>
                                    <Play className="w-3 h-3 mr-1" />
                                    Start
                                  </>
                                )}
                              </Button>
                              <Button variant={selectedAgent?.id === agent.id ? "secondary" : "outline"} size="sm" className="flex-1 text-xs">
                                <BarChart3 className="w-3 h-3 mr-1" />
                                Analytics
                              </Button>
                              <Button variant={selectedAgent?.id === agent.id ? "secondary" : "outline"} size="sm" className="px-2">
                                <Settings className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Agent Activity (narrower by 10px) */}
        <div className="flex-1">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Agent Activity</CardTitle>
              {selectedAgent && (
                <p className="text-sm text-slate-600">
                  Current activities for {selectedAgent.name}
                </p>
              )}
            </CardHeader>
            <CardContent>
              {selectedAgent ? (
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 mb-4">
                    {getAgentIcon(selectedAgent.name)}
                    <div>
                      <h3 className="font-semibold text-lg">{selectedAgent.name.replace(' Agent', '')}</h3>
                      <p className="text-sm text-slate-600">{selectedAgent.description}</p>
                    </div>
                    {getStatusBadge(selectedAgent.status)}
                  </div>
                  
                  <div className="space-y-3">
                    <h4 className="font-medium text-slate-900">Current Activities</h4>
                    {selectedAgent.activities.map((activity, index) => (
                      <div key={index} className="flex items-start space-x-3 p-3 bg-slate-50 rounded-lg">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-sm text-slate-700">{activity}</p>
                      </div>
                    ))}
                  </div>

                  {/* Agent Performance Summary */}
                  <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-blue-800">Performance Summary</p>
                        <p className="text-xs text-blue-600 mt-1">Last updated: {selectedAgent.lastActive}</p>
                      </div>
                      <div className="text-right">
                        <p className={`text-xl font-bold ${getSuccessRateColor(selectedAgent.successRate)}`}>
                          {selectedAgent.successRate}
                        </p>
                        <p className="text-xs text-slate-600">{selectedAgent.tasksCompleted} tasks completed</p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-64 text-center">
                  <Bot className="w-16 h-16 text-slate-400 mb-4" />
                  <p className="text-lg text-slate-600 mb-2">Select an Agent</p>
                  <p className="text-sm text-slate-500">
                    Choose an agent from the left panel to view their current activities and performance details.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Agents;