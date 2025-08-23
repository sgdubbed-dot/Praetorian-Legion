import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { 
  Search, 
  Filter, 
  Play, 
  Pause, 
  CheckCircle, 
  Users, 
  Calendar,
  ExternalLink,
  MoreHorizontal,
  Target,
  TrendingUp
} from 'lucide-react';
import CampaignDetails from './CampaignDetails';
import ResurrectionCampaignDetails from './ResurrectionCampaignDetails';

const Campaigns = ({ campaigns }) => {
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Render selected campaign details
  if (selectedCampaign) {
    if (selectedCampaign.id === 0) {
      return (
        <ResurrectionCampaignDetails 
          campaign={selectedCampaign} 
          onBack={() => setSelectedCampaign(null)} 
        />
      );
    }
    
    return (
      <CampaignDetails 
        campaign={selectedCampaign} 
        onBack={() => setSelectedCampaign(null)} 
      />
    );
  }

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

  const getTypeIcon = (type) => {
    switch (type) {
      case 'Lead Discovery':
        return <Target className="w-4 h-4 text-blue-600" />;
      case 'Lead Nurturing':
        return <Users className="w-4 h-4 text-green-600" />;
      case 'Research':
        return <TrendingUp className="w-4 h-4 text-purple-600" />;
      default:
        return <Target className="w-4 h-4 text-slate-600" />;
    }
  };

  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch = campaign.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || campaign.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const runningCampaigns = campaigns.filter(c => c.status === 'running').length;
  const completedCampaigns = campaigns.filter(c => c.status === 'completed').length;
  const totalLeads = campaigns.reduce((sum, campaign) => sum + campaign.leads, 0);

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Total Campaigns</p>
                <p className="text-2xl font-bold text-slate-900">{campaigns.length}</p>
              </div>
              <Target className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Running</p>
                <p className="text-2xl font-bold text-green-600">{runningCampaigns}</p>
              </div>
              <Play className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Completed</p>
                <p className="text-2xl font-bold text-slate-600">{completedCampaigns}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-slate-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Total Leads</p>
                <p className="text-2xl font-bold text-purple-600">{totalLeads}</p>
              </div>
              <Users className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
              <Input
                placeholder="Search campaigns..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={statusFilter === 'all' ? 'default' : 'outline'}
                onClick={() => setStatusFilter('all')}
                size="sm"
              >
                All
              </Button>
              <Button
                variant={statusFilter === 'running' ? 'default' : 'outline'}
                onClick={() => setStatusFilter('running')}
                size="sm"
              >
                Running
              </Button>
              <Button
                variant={statusFilter === 'completed' ? 'default' : 'outline'}
                onClick={() => setStatusFilter('completed')}
                size="sm"
              >
                Completed
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Campaigns List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredCampaigns.map((campaign) => (
          <Card key={campaign.id} className="hover:shadow-md transition-shadow flex flex-col h-full">
            {/* Header Section - Fixed Height */}
            <CardHeader className="pb-4 flex-shrink-0" style={{ minHeight: '100px' }}>
              <div className="flex items-start justify-between h-full">
                <div className="flex items-start space-x-3">
                  {getTypeIcon(campaign.type)}
                  <div className="flex-1">
                    <CardTitle className="text-lg leading-tight">{campaign.name}</CardTitle>
                    <p className="text-sm text-slate-600 mt-1">{campaign.type}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2 flex-shrink-0">
                  {getStatusBadge(campaign.status)}
                  <Button variant="ghost" size="sm">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            
            {/* Content Section - Flexible Height */}
            <CardContent className="flex-grow flex flex-col">
              {/* Description - Fixed Height */}
              <div className="mb-4" style={{ minHeight: '60px' }}>
                <p className="text-sm text-slate-700 line-clamp-3">{campaign.description}</p>
              </div>
              
              {/* Data Section - Fixed Height */}
              <div className="space-y-3 mb-4" style={{ minHeight: '120px' }}>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Leads Generated</span>
                  <span className="font-semibold">{campaign.leads}</span>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Created</span>
                  <span className="font-medium">{new Date(campaign.created).toLocaleDateString()}</span>
                </div>

                {/* Platforms Section - Fixed Height */}
                <div className="space-y-2">
                  <span className="text-sm text-slate-600">Platforms:</span>
                  <div className="flex flex-wrap gap-1" style={{ minHeight: '40px' }}>
                    {campaign.platforms.map((platform, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {platform}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Button Section - Fixed Height at Bottom */}
              <div className="mt-auto">
                <div className="flex items-center gap-2 pt-4 border-t" style={{ minHeight: '60px' }}>
                  <Button 
                    size="sm" 
                    className="flex-1"
                    onClick={() => setSelectedCampaign(campaign)}
                  >
                    View Details
                  </Button>
                  <Button variant="outline" size="sm" className="px-4">
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Campaigns;