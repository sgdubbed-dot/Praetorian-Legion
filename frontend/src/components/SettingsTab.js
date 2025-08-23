import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { 
  User, 
  MapPin, 
  Phone, 
  Mail,
  CreditCard,
  CheckCircle,
  Settings,
  Calendar,
  RefreshCw,
  Crown,
  Zap,
  Shield,
  Headphones,
  Globe
} from 'lucide-react';

const SettingsTab = ({ settings }) => {
  const [editMode, setEditMode] = useState(false);

  return (
    <div className="space-y-4">
      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-4">
          {/* Broker Profile */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5 text-blue-600" />
              <span>Broker Profile</span>
            </CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setEditMode(!editMode)}
            >
              <Settings className="w-4 h-4 mr-2" />
              {editMode ? 'Save' : 'Edit'}
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-start space-x-6">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
              DM
            </div>
            <div className="flex-1 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-600">Full Name</label>
                  {editMode ? (
                    <Input defaultValue={settings.broker.name} className="mt-1" />
                  ) : (
                    <p className="text-lg font-semibold text-slate-900 mt-1">{settings.broker.name}</p>
                  )}
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-600">Title</label>
                  {editMode ? (
                    <Input defaultValue={settings.broker.title} className="mt-1" />
                  ) : (
                    <p className="text-slate-700 mt-1">{settings.broker.title}</p>
                  )}
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium text-slate-600">License Number</label>
                {editMode ? (
                  <Input defaultValue={settings.broker.license} className="mt-1" />
                ) : (
                  <p className="text-slate-700 mt-1">{settings.broker.license}</p>
                )}
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="pt-6 border-t space-y-4">
            <h3 className="text-lg font-semibold text-slate-900">Contact Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-slate-500" />
                  {editMode ? (
                    <Input defaultValue={settings.broker.phone} className="flex-1" />
                  ) : (
                    <span className="text-slate-700">{settings.broker.phone}</span>
                  )}
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-slate-500" />
                  {editMode ? (
                    <Input defaultValue={settings.broker.email} className="flex-1" />
                  ) : (
                    <span className="text-slate-700">{settings.broker.email}</span>
                  )}
                </div>
              </div>
              <div>
                <div className="flex items-start space-x-3">
                  <MapPin className="w-4 h-4 text-slate-500 mt-1" />
                  {editMode ? (
                    <Input defaultValue={settings.broker.address} className="flex-1" />
                  ) : (
                    <span className="text-slate-700">{settings.broker.address}</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

          {/* CRM Integration */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="w-5 h-5 text-orange-600" />
                <span>CRM Integration</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-100">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center">
                    <Globe className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-slate-900">{settings.integrations.crm.name}</p>
                    <p className="text-sm text-slate-600">Customer Relationship Management</p>
                  </div>
                </div>
                <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  {settings.integrations.crm.status}
                </Badge>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600">Last Sync</p>
                    <p className="text-slate-700">{settings.integrations.crm.lastSync}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-600">Sync Status</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-green-600 font-medium">{settings.integrations.crm.syncStatus}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 pt-4 border-t">
                  <Button size="sm" className="flex-1">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Sync Now
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    <Settings className="w-4 h-4 mr-2" />
                    Configure
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          {/* Subscription */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Crown className="w-5 h-5 text-purple-600" />
            <span>Subscription</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-100">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                <Crown className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-lg font-bold text-slate-900">{settings.subscription.plan}</p>
                <p className="text-sm text-slate-600">Active subscription</p>
              </div>
            </div>
            <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
              <CheckCircle className="w-3 h-3 mr-1" />
              {settings.subscription.status}
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm font-medium text-slate-600">Renewal Date</p>
              <div className="flex items-center space-x-2 mt-1">
                <Calendar className="w-4 h-4 text-slate-500" />
                <span className="text-slate-700">{settings.subscription.renewalDate}</span>
              </div>
            </div>
            <div className="text-right">
              <Button variant="outline" size="sm">
                <CreditCard className="w-4 h-4 mr-2" />
                Manage Billing
              </Button>
            </div>
          </div>

          {/* Features */}
          <div>
            <p className="text-sm font-medium text-slate-600 mb-3">Plan Features</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {settings.subscription.features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-slate-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* CRM Integration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Zap className="w-5 h-5 text-orange-600" />
            <span>CRM Integration</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-100">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-lg font-semibold text-slate-900">{settings.integrations.crm.name}</p>
                <p className="text-sm text-slate-600">Customer Relationship Management</p>
              </div>
            </div>
            <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
              <CheckCircle className="w-3 h-3 mr-1" />
              {settings.integrations.crm.status}
            </Badge>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Last Sync</p>
                <p className="text-slate-700">{settings.integrations.crm.lastSync}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-600">Sync Status</p>
                <div className="flex items-center space-x-2 mt-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-green-600 font-medium">{settings.integrations.crm.syncStatus}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2 pt-4 border-t">
              <Button size="sm" className="flex-1">
                <RefreshCw className="w-4 h-4 mr-2" />
                Sync Now
              </Button>
              <Button variant="outline" size="sm" className="flex-1">
                <Settings className="w-4 h-4 mr-2" />
                Configure
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Additional Settings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Security */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-red-600" />
              <span>Security</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-900">Two-Factor Authentication</p>
                <p className="text-xs text-slate-600">Add extra security to your account</p>
              </div>
              <Badge variant="outline" className="text-orange-600">
                Not Enabled
              </Badge>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-900">Password</p>
                <p className="text-xs text-slate-600">Last updated 3 months ago</p>
              </div>
              <Button variant="outline" size="sm">
                Update
              </Button>
            </div>

            <Button size="sm" className="w-full">
              <Shield className="w-4 h-4 mr-2" />
              Security Settings
            </Button>
          </CardContent>
        </Card>

        {/* Support */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Headphones className="w-5 h-5 text-blue-600" />
              <span>Support</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-700">Documentation</span>
                <Button variant="outline" size="sm">View</Button>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-700">Video Tutorials</span>
                <Button variant="outline" size="sm">Watch</Button>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-700">Contact Support</span>
                <Button variant="outline" size="sm">Chat</Button>
              </div>
            </div>

            <Button size="sm" className="w-full">
              <Headphones className="w-4 h-4 mr-2" />
              Get Help
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* System Information */}
      <Card>
        <CardHeader>
          <CardTitle>System Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm font-medium text-slate-600">Version</p>
              <p className="text-lg font-semibold text-slate-900">LoanAI Pro v2.1.0</p>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-600">Environment</p>
              <p className="text-lg font-semibold text-slate-900">Production</p>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-600">Last Update</p>
              <p className="text-lg font-semibold text-slate-900">Dec 15, 2024</p>
            </div>
          </div>
        </CardContent>
      </Card>
        </div>
      </div>
    </div>
  );
};

export default SettingsTab;