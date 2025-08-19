import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { 
  Search, 
  Lightbulb, 
  TrendingUp, 
  Users, 
  Target, 
  BarChart3,
  Globe,
  Calendar,
  Eye,
  Download,
  Share,
  Filter,
  FileText,
  Activity
} from 'lucide-react';
import InsightReport from './InsightReport';

const Insights = ({ insights }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedInsight, setSelectedInsight] = useState(null);

  if (selectedInsight) {
    return (
      <InsightReport 
        insight={selectedInsight} 
        onBack={() => setSelectedInsight(null)} 
      />
    );
  }

  const getCategoryIcon = (category) => {
    switch (category.toLowerCase()) {
      case 'demographics':
        return <Users className="w-4 h-4 text-blue-600" />;
      case 'market trends':
        return <TrendingUp className="w-4 h-4 text-green-600" />;
      case 'channel analysis':
        return <BarChart3 className="w-4 h-4 text-purple-600" />;
      case 'competition':
        return <Target className="w-4 h-4 text-red-600" />;
      case 'seasonality':
        return <Calendar className="w-4 h-4 text-orange-600" />;
      case 'geographic':
        return <Globe className="w-4 h-4 text-teal-600" />;
      default:
        return <Lightbulb className="w-4 h-4 text-slate-600" />;
    }
  };

  const getCategoryBadge = (category) => {
    const colors = {
      'demographics': 'bg-blue-100 text-blue-800',
      'market trends': 'bg-green-100 text-green-800',
      'channel analysis': 'bg-purple-100 text-purple-800',
      'competition': 'bg-red-100 text-red-800',
      'seasonality': 'bg-orange-100 text-orange-800',
      'geographic': 'bg-teal-100 text-teal-800',
    };
    
    return (
      <Badge className={`${colors[category.toLowerCase()] || 'bg-slate-100 text-slate-800'} hover:${colors[category.toLowerCase()] || 'bg-slate-100'}`}>
        {getCategoryIcon(category)}
        <span className="ml-1">{category}</span>
      </Badge>
    );
  };

  const filteredInsights = insights.filter(insight => {
    const matchesSearch = insight.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         insight.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         insight.details.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || 
                           insight.category.toLowerCase() === categoryFilter.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  const categories = [...new Set(insights.map(insight => insight.category))];

  // Mock additional insights for demonstration
  const insightStats = {
    totalReports: insights.length,
    recentReports: insights.filter(insight => {
      const insightDate = new Date(insight.date);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return insightDate >= weekAgo;
    }).length,
    categoriesCount: categories.length,
    avgInsightsPerWeek: 2.5
  };

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Total Reports</p>
                <p className="text-2xl font-bold text-slate-900">{insightStats.totalReports}</p>
              </div>
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Recent Reports</p>
                <p className="text-2xl font-bold text-green-600">{insightStats.recentReports}</p>
              </div>
              <Activity className="w-8 h-8 text-green-600" />
            </div>
            <p className="text-xs text-slate-500 mt-1">Last 7 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Categories</p>
                <p className="text-2xl font-bold text-purple-600">{insightStats.categoriesCount}</p>
              </div>
              <BarChart3 className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Avg Per Week</p>
                <p className="text-2xl font-bold text-orange-600">{insightStats.avgInsightsPerWeek}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Insights Categories Overview</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4 mb-4">
            <div className="flex gap-2 flex-wrap">
              <Button
                variant={categoryFilter === 'all' ? 'default' : 'outline'}
                onClick={() => setCategoryFilter('all')}
                size="sm"
                className="flex flex-col items-center h-auto py-3 font-sans"
              >
                <span className="text-slate-900">All</span>
              </Button>
              <div className="grid grid-cols-3 gap-2">
                <Button
                  variant={categoryFilter === 'Demographics' ? 'default' : 'outline'}
                  onClick={() => setCategoryFilter('Demographics')}
                  size="sm"
                  className={`flex flex-col items-center h-auto py-3 font-sans ${
                    categoryFilter === 'Demographics' 
                      ? 'bg-blue-600 text-white hover:bg-blue-700' 
                      : 'hover:bg-blue-50'
                  }`}
                >
                  <Users className={`w-4 h-4 mb-1 ${
                    categoryFilter === 'Demographics' ? 'text-white' : 'text-blue-600'
                  }`} />
                  <span className={categoryFilter === 'Demographics' ? 'text-white' : 'text-slate-900'}>
                    Demographics
                  </span>
                  <span className={`text-xs mt-1 font-semibold ${
                    categoryFilter === 'Demographics' ? 'text-white' : 'text-blue-600'
                  }`}>
                    1
                  </span>
                </Button>
                <Button
                  variant={categoryFilter === 'Market Trends' ? 'default' : 'outline'}
                  onClick={() => setCategoryFilter('Market Trends')}
                  size="sm"
                  className={`flex flex-col items-center h-auto py-3 font-sans ${
                    categoryFilter === 'Market Trends' 
                      ? 'bg-blue-600 text-white hover:bg-blue-700' 
                      : 'hover:bg-blue-50'
                  }`}
                >
                  <TrendingUp className={`w-4 h-4 mb-1 ${
                    categoryFilter === 'Market Trends' ? 'text-white' : 'text-green-600'
                  }`} />
                  <span className={categoryFilter === 'Market Trends' ? 'text-white' : 'text-slate-900'}>
                    Market Trends
                  </span>
                  <span className={`text-xs mt-1 font-semibold ${
                    categoryFilter === 'Market Trends' ? 'text-white' : 'text-green-600'
                  }`}>
                    1
                  </span>
                </Button>
                <Button
                  variant={categoryFilter === 'Channel Analysis' ? 'default' : 'outline'}
                  onClick={() => setCategoryFilter('Channel Analysis')}
                  size="sm"
                  className={`flex flex-col items-center h-auto py-3 font-sans ${
                    categoryFilter === 'Channel Analysis' 
                      ? 'bg-blue-600 text-white hover:bg-blue-700' 
                      : 'hover:bg-blue-50'
                  }`}
                >
                  <BarChart3 className={`w-4 h-4 mb-1 ${
                    categoryFilter === 'Channel Analysis' ? 'text-white' : 'text-purple-600'
                  }`} />
                  <span className={categoryFilter === 'Channel Analysis' ? 'text-white' : 'text-slate-900'}>
                    Channel Analysis
                  </span>
                  <span className={`text-xs mt-1 font-semibold ${
                    categoryFilter === 'Channel Analysis' ? 'text-white' : 'text-purple-600'
                  }`}>
                    1
                  </span>
                </Button>
                <Button
                  variant={categoryFilter === 'Competition' ? 'default' : 'outline'}
                  onClick={() => setCategoryFilter('Competition')}
                  size="sm"
                  className={`flex flex-col items-center h-auto py-3 font-sans ${
                    categoryFilter === 'Competition' 
                      ? 'bg-blue-600 text-white hover:bg-blue-700' 
                      : 'hover:bg-blue-50'
                  }`}
                >
                  <Target className={`w-4 h-4 mb-1 ${
                    categoryFilter === 'Competition' ? 'text-white' : 'text-red-600'
                  }`} />
                  <span className={categoryFilter === 'Competition' ? 'text-white' : 'text-slate-900'}>
                    Competition
                  </span>
                  <span className={`text-xs mt-1 font-semibold ${
                    categoryFilter === 'Competition' ? 'text-white' : 'text-red-600'
                  }`}>
                    1
                  </span>
                </Button>
                <Button
                  variant={categoryFilter === 'Seasonality' ? 'default' : 'outline'}
                  onClick={() => setCategoryFilter('Seasonality')}
                  size="sm"
                  className={`flex flex-col items-center h-auto py-3 font-sans ${
                    categoryFilter === 'Seasonality' 
                      ? 'bg-blue-600 text-white hover:bg-blue-700' 
                      : 'hover:bg-blue-50'
                  }`}
                >
                  <Calendar className={`w-4 h-4 mb-1 ${
                    categoryFilter === 'Seasonality' ? 'text-white' : 'text-orange-600'
                  }`} />
                  <span className={categoryFilter === 'Seasonality' ? 'text-white' : 'text-slate-900'}>
                    Seasonality
                  </span>
                  <span className={`text-xs mt-1 font-semibold ${
                    categoryFilter === 'Seasonality' ? 'text-white' : 'text-orange-600'
                  }`}>
                    1
                  </span>
                </Button>
                <Button
                  variant={categoryFilter === 'Geographic' ? 'default' : 'outline'}
                  onClick={() => setCategoryFilter('Geographic')}
                  size="sm"
                  className={`flex flex-col items-center h-auto py-3 font-sans ${
                    categoryFilter === 'Geographic' 
                      ? 'bg-blue-600 text-white hover:bg-blue-700' 
                      : 'hover:bg-blue-50'
                  }`}
                >
                  <Globe className={`w-4 h-4 mb-1 ${
                    categoryFilter === 'Geographic' ? 'text-white' : 'text-teal-600'
                  }`} />
                  <span className={categoryFilter === 'Geographic' ? 'text-white' : 'text-slate-900'}>
                    Geographic
                  </span>
                  <span className={`text-xs mt-1 font-semibold ${
                    categoryFilter === 'Geographic' ? 'text-white' : 'text-teal-600'
                  }`}>
                    1
                  </span>
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Insights List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredInsights.map((insight) => (
          <Card key={insight.id} className="hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => setSelectedInsight(insight)}>
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg mb-2">{insight.title}</CardTitle>
                  <div className="flex items-center justify-between">
                    {getCategoryBadge(insight.category)}
                    <span className="text-sm text-slate-500">{new Date(insight.date).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Summary */}
              <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                <div className="flex items-start space-x-2">
                  <Lightbulb className="w-4 h-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-slate-800 mb-1">Key Insight</p>
                    <p className="text-sm text-slate-700">{insight.summary}</p>
                  </div>
                </div>
              </div>

              {/* Details */}
              <div>
                <p className="text-sm font-medium text-slate-800 mb-2">Details</p>
                <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">{insight.details}</p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pt-4 border-t">
                <Button 
                  size="sm" 
                  className="flex-1"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedInsight(insight);
                  }}
                >
                  <Eye className="w-4 h-4 mr-2" />
                  View Full Report
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Download className="w-4 h-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Share className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredInsights.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Search className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <p className="text-lg text-slate-600">No insights found</p>
            <p className="text-sm text-slate-500">Try adjusting your search or filter criteria</p>
          </CardContent>
        </Card>
      )}

      {/* Insights Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Insights Categories Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.map((category) => {
              const categoryInsights = insights.filter(insight => insight.category === category);
              const recentCount = categoryInsights.filter(insight => {
                const insightDate = new Date(insight.date);
                const weekAgo = new Date();
                weekAgo.setDate(weekAgo.getDate() - 7);
                return insightDate >= weekAgo;
              }).length;
              
              return (
                <div key={category} className="text-center p-6 bg-slate-50 rounded-lg border border-slate-100">
                  <div className="flex justify-center mb-3">
                    {getCategoryIcon(category)}
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">{category}</h3>
                  <p className="text-2xl font-bold text-blue-600 mb-1">{categoryInsights.length}</p>
                  <p className="text-sm text-slate-600">Total Reports</p>
                  {recentCount > 0 && (
                    <p className="text-xs text-green-600 mt-1">+{recentCount} this week</p>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Insights;