import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { 
  Search, 
  ExternalLink, 
  Users, 
  MessageCircle, 
  TrendingUp,
  Star,
  Globe,
  Hash,
  Eye,
  Activity
} from 'lucide-react';

const Forums = ({ forums }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [engagementFilter, setEngagementFilter] = useState('all');

  const getPlatformIcon = (platform) => {
    switch (platform.toLowerCase()) {
      case 'reddit':
        return <Hash className="w-4 h-4 text-orange-600" />;
      case 'facebook':
        return <Users className="w-4 h-4 text-blue-600" />;
      case 'linkedin':
        return <Users className="w-4 h-4 text-blue-700" />;
      case 'biggerpockets':
        return <TrendingUp className="w-4 h-4 text-green-600" />;
      default:
        return <Globe className="w-4 h-4 text-slate-600" />;
    }
  };

  const getEngagementBadge = (engagement) => {
    switch (engagement.toLowerCase()) {
      case 'very high':
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
            <Activity className="w-3 h-3 mr-1" />
            Very High
          </Badge>
        );
      case 'high':
        return (
          <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">
            <TrendingUp className="w-3 h-3 mr-1" />
            High
          </Badge>
        );
      case 'medium':
        return (
          <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">
            <Star className="w-3 h-3 mr-1" />
            Medium
          </Badge>
        );
      default:
        return <Badge variant="secondary">{engagement}</Badge>;
    }
  };

  const filteredForums = forums.filter(forum => {
    const matchesSearch = forum.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         forum.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         forum.platform.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesEngagement = engagementFilter === 'all' || 
                             forum.engagement.toLowerCase() === engagementFilter.toLowerCase();
    return matchesSearch && matchesEngagement;
  });

  const platformCounts = forums.reduce((acc, forum) => {
    acc[forum.platform] = (acc[forum.platform] || 0) + 1;
    return acc;
  }, {});

  const totalMembers = forums.reduce((sum, forum) => {
    const memberCount = parseFloat(forum.members.replace(/[^\d.]/g, ''));
    const multiplier = forum.members.includes('K') ? 1000 : forum.members.includes('M') ? 1000000 : 1;
    return sum + (memberCount * multiplier);
  }, 0);

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Total Forums</p>
                <p className="text-2xl font-bold text-slate-900">{forums.length}</p>
              </div>
              <MessageCircle className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Total Members</p>
                <p className="text-2xl font-bold text-green-600">
                  {totalMembers > 1000000 ? `${(totalMembers/1000000).toFixed(1)}M` : 
                   totalMembers > 1000 ? `${(totalMembers/1000).toFixed(0)}K` : totalMembers}
                </p>
              </div>
              <Users className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Platforms</p>
                <p className="text-2xl font-bold text-purple-600">{Object.keys(platformCounts).length}</p>
              </div>
              <Globe className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">High Engagement</p>
                <p className="text-2xl font-bold text-orange-600">
                  {forums.filter(f => f.engagement.toLowerCase().includes('high')).length}
                </p>
              </div>
              <Activity className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
              <Input
                placeholder="Search forums, platforms, or descriptions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={engagementFilter === 'all' ? 'default' : 'outline'}
                onClick={() => setEngagementFilter('all')}
                size="sm"
              >
                All
              </Button>
              <Button
                variant={engagementFilter === 'very high' ? 'default' : 'outline'}
                onClick={() => setEngagementFilter('very high')}
                size="sm"
              >
                Very High
              </Button>
              <Button
                variant={engagementFilter === 'high' ? 'default' : 'outline'}
                onClick={() => setEngagementFilter('high')}
                size="sm"
              >
                High
              </Button>
              <Button
                variant={engagementFilter === 'medium' ? 'default' : 'outline'}
                onClick={() => setEngagementFilter('medium')}
                size="sm"
              >
                Medium
              </Button>
            </div>
          </div>

          {/* Platform Overview */}
          <div className="flex flex-wrap gap-2">
            {Object.entries(platformCounts).map(([platform, count]) => (
              <Badge key={platform} variant="outline" className="flex items-center space-x-1">
                {getPlatformIcon(platform)}
                <span>{platform}: {count}</span>
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Forums List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredForums.map((forum) => (
          <Card key={forum.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  {getPlatformIcon(forum.platform)}
                  <div className="flex-1">
                    <CardTitle className="text-lg">{forum.name}</CardTitle>
                    <p className="text-sm text-slate-600 mt-1">{forum.platform}</p>
                  </div>
                </div>
                {getEngagementBadge(forum.engagement)}
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-700 mb-4">{forum.description}</p>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4 text-slate-500" />
                    <span className="text-sm text-slate-600">Members</span>
                  </div>
                  <span className="font-semibold text-lg">{forum.members}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Activity className="w-4 h-4 text-slate-500" />
                    <span className="text-sm text-slate-600">Engagement</span>
                  </div>
                  <span className="font-medium">{forum.engagement}</span>
                </div>

                <div className="pt-2 border-t">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Platform</span>
                    <div className="flex items-center space-x-1">
                      {getPlatformIcon(forum.platform)}
                      <span className="font-medium">{forum.platform}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 mt-4 pt-4 border-t">
                <Button 
                  size="sm" 
                  className="flex-1"
                  onClick={() => window.open(`https://${forum.url}`, '_blank')}
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Visit Forum
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => window.open(`https://${forum.url}`, '_blank')}
                >
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Popular Platforms Section */}
      <Card>
        <CardHeader>
          <CardTitle>Platform Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {Object.entries(platformCounts).map(([platform, count]) => (
              <div key={platform} className="text-center p-4 rounded-lg bg-slate-50">
                <div className="flex justify-center mb-2">
                  {getPlatformIcon(platform)}
                </div>
                <p className="font-semibold">{platform}</p>
                <p className="text-sm text-slate-600">{count} forums</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Forums;