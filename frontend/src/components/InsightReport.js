import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  ArrowLeft,
  Lightbulb, 
  TrendingUp, 
  Users, 
  Target, 
  BarChart3,
  Globe,
  Calendar,
  Download,
  Share,
  Eye,
  CheckCircle,
  AlertTriangle,
  Info
} from 'lucide-react';

const InsightReport = ({ insight, onBack }) => {
  const getCategoryIcon = (category) => {
    switch (category.toLowerCase()) {
      case 'demographics':
        return <Users className="w-5 h-5 text-blue-600" />;
      case 'market trends':
        return <TrendingUp className="w-5 h-5 text-green-600" />;
      case 'channel analysis':
        return <BarChart3 className="w-5 h-5 text-purple-600" />;
      case 'competition':
        return <Target className="w-5 h-5 text-red-600" />;
      case 'seasonality':
        return <Calendar className="w-5 h-5 text-orange-600" />;
      case 'geographic':
        return <Globe className="w-5 h-5 text-teal-600" />;
      default:
        return <Lightbulb className="w-5 h-5 text-slate-600" />;
    }
  };

  // Mock detailed report data based on insight
  const getDetailedReport = (insight) => {
    switch (insight.id) {
      case 1:
        return {
          executiveSummary: "Millennial buyers (ages 28-35) represent the largest segment of first-time homebuyers, showing a 67% increase in mortgage applications compared to last year. This demographic prioritizes affordability and down payment assistance programs.",
          keyFindings: [
            "Average millennial buyer age: 31 years",
            "Preferred loan amount range: $350k-$420k",
            "68% interested in FHA loans with lower down payments",
            "Primary concern: Down payment assistance (89% of responses)",
            "Secondary concern: Interest rate fluctuations (76% of responses)"
          ],
          recommendations: [
            "Develop targeted FHA loan marketing campaigns",
            "Create educational content about down payment assistance programs",
            "Partner with state first-time homebuyer programs",
            "Implement social media advertising on Instagram and TikTok"
          ],
          dataPoints: [
            { metric: "Application Volume", value: "67%", trend: "up" },
            { metric: "Conversion Rate", value: "23.4%", trend: "up" },
            { metric: "Average Loan Size", value: "$385k", trend: "stable" },
            { metric: "Time to Close", value: "32 days", trend: "down" }
          ]
        };
      case 2:
        return {
          executiveSummary: "Homeowners with mortgage rates above 6% are actively seeking refinancing options. Market analysis shows 89% would refinance immediately if rates drop to 5.5% or below, representing a significant opportunity.",
          keyFindings: [
            "2.3M homeowners locally have rates above 6%",
            "Average current rate: 6.8%",
            "Potential monthly savings: $340-$580 per household",
            "Peak inquiry times: Tuesday-Thursday, 2-4 PM",
            "Most responsive age group: 35-50 years"
          ],
          recommendations: [
            "Launch rate alert email campaigns",
            "Create refinance calculator tools",
            "Target Facebook ads during peak inquiry hours",
            "Develop 'rate watch' subscription service"
          ],
          dataPoints: [
            { metric: "Eligible Homeowners", value: "2.3M", trend: "stable" },
            { metric: "Inquiry Volume", value: "156%", trend: "up" },
            { metric: "Avg Savings Potential", value: "$460/mo", trend: "up" },
            { metric: "Conversion Rate", value: "31.2%", trend: "up" }
          ]
        };
      default:
        return {
          executiveSummary: insight.details,
          keyFindings: [
            "Analysis shows significant opportunity for growth",
            "Market conditions are favorable for expansion",
            "Customer sentiment remains positive",
            "Competition is increasing in key segments"
          ],
          recommendations: [
            "Increase marketing spend in high-performing channels",
            "Develop new customer acquisition strategies",
            "Enhance customer experience touchpoints",
            "Monitor competitive activity closely"
          ],
          dataPoints: [
            { metric: "Market Growth", value: "15.3%", trend: "up" },
            { metric: "Customer Satisfaction", value: "4.2/5", trend: "up" },
            { metric: "Market Share", value: "12.4%", trend: "stable" },
            { metric: "Competition Index", value: "High", trend: "up" }
          ]
        };
    }
  };

  const report = getDetailedReport(insight);

  return (
    <div className="space-y-6">
      {/* Back Button & Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Insights
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{insight.title}</h1>
            <p className="text-slate-600">{insight.category} • {new Date(insight.date).toLocaleDateString()}</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
          <Button variant="outline">
            <Share className="w-4 h-4 mr-2" />
            Share
          </Button>
        </div>
      </div>

      {/* Report Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Report */}
        <div className="lg:col-span-2 space-y-6">
          {/* Executive Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                {getCategoryIcon(insight.category)}
                <span>Executive Summary</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200 mb-4">
                <div className="flex items-start space-x-2">
                  <Lightbulb className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-blue-900 mb-2">Key Insight</h3>
                    <p className="text-blue-800">{insight.summary}</p>
                  </div>
                </div>
              </div>
              <p className="text-slate-700 leading-relaxed">{report.executiveSummary}</p>
            </CardContent>
          </Card>

          {/* Key Findings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BarChart3 className="w-5 h-5 text-green-600" />
                <span>Key Findings</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {report.keyFindings.map((finding, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-slate-50 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <p className="text-slate-700">{finding}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Target className="w-5 h-5 text-purple-600" />
                <span>Recommendations</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {report.recommendations.map((recommendation, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-purple-50 rounded-lg border border-purple-100">
                    <AlertTriangle className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                    <p className="text-slate-700">{recommendation}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Key Metrics */}
          <Card>
            <CardHeader>
              <CardTitle>Key Metrics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {report.dataPoints.map((point, index) => (
                <div key={index} className="p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm text-slate-600">{point.metric}</p>
                    <div className="flex items-center space-x-1">
                      {point.trend === 'up' && <TrendingUp className="w-3 h-3 text-green-600" />}
                      {point.trend === 'down' && <TrendingUp className="w-3 h-3 text-red-600 rotate-180" />}
                      {point.trend === 'stable' && <div className="w-3 h-0.5 bg-slate-400"></div>}
                    </div>
                  </div>
                  <p className="text-lg font-bold text-slate-900">{point.value}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Report Info */}
          <Card>
            <CardHeader>
              <CardTitle>Report Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-sm text-slate-600">Category</span>
                <Badge variant="outline" className="flex items-center space-x-1">
                  {getCategoryIcon(insight.category)}
                  <span>{insight.category}</span>
                </Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600">Generated</span>
                <span className="text-sm font-medium">{new Date(insight.date).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600">Status</span>
                <Badge className="bg-green-100 text-green-800">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Complete
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full">
                <Eye className="w-4 h-4 mr-2" />
                Create Campaign
              </Button>
              <Button variant="outline" className="w-full">
                <Download className="w-4 h-4 mr-2" />
                Download Report
              </Button>
              <Button variant="outline" className="w-full">
                <Share className="w-4 h-4 mr-2" />
                Share Insights
              </Button>
            </CardContent>
          </Card>

          {/* Related Insights */}
          <Card>
            <CardHeader>
              <CardTitle>Related Insights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 bg-slate-50 rounded-lg cursor-pointer hover:bg-slate-100">
                <p className="text-sm font-medium text-slate-900">Competitive Rate Analysis</p>
                <p className="text-xs text-slate-600">Competition • Dec 12</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg cursor-pointer hover:bg-slate-100">
                <p className="text-sm font-medium text-slate-900">Social Platform Performance</p>
                <p className="text-xs text-slate-600">Channel Analysis • Dec 13</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default InsightReport;