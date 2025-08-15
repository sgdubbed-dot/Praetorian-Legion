import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { 
  Users, 
  TrendingUp, 
  DollarSign, 
  Target,
  Flame,
  Star,
  Snowflake,
  Skull,
  RotateCcw,
  CheckCircle,
  Calculator,
  Calendar,
  BarChart3
} from 'lucide-react';

const KPIs = ({ kpis }) => {
  // Calculate derived metrics
  const conversionRate = ((kpis.closedDeals / kpis.totalLeads) * 100).toFixed(1);
  const avgDealSize = parseInt(kpis.actualSales.replace(/[$,]/g, '')) / kpis.closedDeals;
  const pipelineValue = parseInt(kpis.potentialSalesValue.replace(/[$,]/g, ''));
  const actualSalesValue = parseInt(kpis.actualSales.replace(/[$,]/g, ''));
  const pipelineProgress = ((actualSalesValue / pipelineValue) * 100).toFixed(1);

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const kpiCards = [
    {
      title: 'Total Leads',
      value: kpis.totalLeads,
      icon: Users,
      color: 'blue',
      description: 'All leads in database',
      trend: kpis.monthlyGrowth
    },
    {
      title: 'Hot Leads',
      value: kpis.hotLeads,
      icon: Flame,
      color: 'red',
      description: 'Ready to close',
      percentage: ((kpis.hotLeads / kpis.totalLeads) * 100).toFixed(1)
    },
    {
      title: 'Warm Leads',
      value: kpis.warmLeads,
      icon: Star,
      color: 'orange',
      description: 'Actively engaged',
      percentage: ((kpis.warmLeads / kpis.totalLeads) * 100).toFixed(1)
    },
    {
      title: 'Cold Leads',
      value: kpis.coldLeads,
      icon: Snowflake,
      color: 'blue',
      description: 'Needs nurturing',
      percentage: ((kpis.coldLeads / kpis.totalLeads) * 100).toFixed(1)
    },
    {
      title: 'Closed Deals',
      value: kpis.closedDeals,
      icon: CheckCircle,
      color: 'green',
      description: 'Successfully closed',
      trend: '+12.5%'
    },
    {
      title: 'Resurrected Leads',
      value: kpis.resurrectedLeads,
      icon: RotateCcw,
      color: 'green',
      description: 'Brought back to life',
      percentage: ((kpis.resurrectedLeads / kpis.deadLeads) * 100).toFixed(1)
    }
  ];

  const financialCards = [
    {
      title: 'Potential Sales Value',
      value: kpis.potentialSalesValue,
      icon: Target,
      color: 'purple',
      description: 'Total pipeline value'
    },
    {
      title: 'Actual Sales',
      value: kpis.actualSales,
      icon: DollarSign,
      color: 'green',
      description: 'Revenue generated',
      trend: '+18.3%'
    },
    {
      title: 'Average Loan Amount',
      value: kpis.avgLoanAmount,
      icon: Calculator,
      color: 'blue',
      description: 'Per closed deal'
    },
    {
      title: 'Closing Ratio',
      value: kpis.closingRatio,
      icon: TrendingUp,
      color: 'orange',
      description: 'Conversion rate',
      trend: '+2.1%'
    }
  ];

  const getIconColor = (color) => {
    const colors = {
      blue: 'text-blue-600',
      red: 'text-red-600',
      orange: 'text-orange-600',
      green: 'text-green-600',
      purple: 'text-purple-600',
    };
    return colors[color] || 'text-slate-600';
  };

  const getBgColor = (color) => {
    const colors = {
      blue: 'bg-blue-50',
      red: 'bg-red-50',
      orange: 'bg-orange-50',
      green: 'bg-green-50',
      purple: 'bg-purple-50',
    };
    return colors[color] || 'bg-slate-50';
  };

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div>
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Lead Metrics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {kpiCards.map((kpi, index) => {
            const IconComponent = kpi.icon;
            return (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-lg ${getBgColor(kpi.color)}`}>
                      <IconComponent className={`w-6 h-6 ${getIconColor(kpi.color)}`} />
                    </div>
                    {kpi.trend && (
                      <div className="text-right">
                        <span className="text-sm text-green-600 font-medium">{kpi.trend}</span>
                        <p className="text-xs text-slate-500">vs last month</p>
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-600">{kpi.title}</p>
                    <p className="text-3xl font-bold text-slate-900 mb-1">{kpi.value}</p>
                    <p className="text-xs text-slate-500">{kpi.description}</p>
                    {kpi.percentage && (
                      <div className="mt-3">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs text-slate-600">Distribution</span>
                          <span className="text-xs font-medium">{kpi.percentage}%</span>
                        </div>
                        <Progress value={parseFloat(kpi.percentage)} className="h-2" />
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Financial Metrics */}
      <div>
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Financial Performance</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {financialCards.map((kpi, index) => {
            const IconComponent = kpi.icon;
            return (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-lg ${getBgColor(kpi.color)}`}>
                      <IconComponent className={`w-6 h-6 ${getIconColor(kpi.color)}`} />
                    </div>
                    {kpi.trend && (
                      <span className="text-sm text-green-600 font-medium">{kpi.trend}</span>
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-600">{kpi.title}</p>
                    <p className="text-2xl font-bold text-slate-900 mb-1">{kpi.value}</p>
                    <p className="text-xs text-slate-500">{kpi.description}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Pipeline Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BarChart3 className="w-5 h-5 text-purple-600" />
            <span>Sales Pipeline Progress</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-slate-600">Pipeline to Actual Sales</span>
              <span className="text-sm font-medium text-slate-900">{pipelineProgress}% Closed</span>
            </div>
            <Progress value={parseFloat(pipelineProgress)} className="h-4" />
            <div className="flex justify-between items-center mt-2 text-sm text-slate-600">
              <span>{kpis.actualSales} Closed</span>
              <span>{kpis.potentialSalesValue} Pipeline</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t">
            <div className="text-center">
              <p className="text-3xl font-bold text-green-600">{formatCurrency(avgDealSize)}</p>
              <p className="text-sm text-slate-600">Average Deal Size</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-blue-600">{conversionRate}%</p>
              <p className="text-sm text-slate-600">Conversion Rate</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-purple-600">{kpis.monthlyGrowth}</p>
              <p className="text-sm text-slate-600">Monthly Growth</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Lead Status Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Lead Status Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Flame className="w-5 h-5 text-red-600" />
                <span className="text-sm font-medium">Hot Leads</span>
              </div>
              <div className="flex items-center space-x-3">
                <Progress value={(kpis.hotLeads / kpis.totalLeads) * 100} className="w-32 h-2" />
                <span className="text-sm font-semibold w-12">{kpis.hotLeads}</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Star className="w-5 h-5 text-orange-600" />
                <span className="text-sm font-medium">Warm Leads</span>
              </div>
              <div className="flex items-center space-x-3">
                <Progress value={(kpis.warmLeads / kpis.totalLeads) * 100} className="w-32 h-2" />
                <span className="text-sm font-semibold w-12">{kpis.warmLeads}</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Snowflake className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium">Cold Leads</span>
              </div>
              <div className="flex items-center space-x-3">
                <Progress value={(kpis.coldLeads / kpis.totalLeads) * 100} className="w-32 h-2" />
                <span className="text-sm font-semibold w-12">{kpis.coldLeads}</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Skull className="w-5 h-5 text-slate-600" />
                <span className="text-sm font-medium">Dead Leads</span>
              </div>
              <div className="flex items-center space-x-3">
                <Progress value={(kpis.deadLeads / kpis.totalLeads) * 100} className="w-32 h-2" />
                <span className="text-sm font-semibold w-12">{kpis.deadLeads}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default KPIs;