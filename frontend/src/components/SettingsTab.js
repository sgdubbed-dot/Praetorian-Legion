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
  Globe,
  Plus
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
      <Card className="h-80">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2 text-lg">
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
        <CardContent className="space-y-4">
          <div className="flex items-start space-x-4">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
              DM
            </div>
            <div className="flex-1 space-y-2">
              <div>
                <label className="text-sm font-medium text-slate-700">Name</label>
                {editMode ? (
                  <Input defaultValue={settings.broker.name} className="mt-1" />
                ) : (
                  <p className="text-sm text-slate-900 mt-1">{settings.broker.name}</p>
                )}
              </div>
              
              <div>
                <label className="text-sm font-medium text-slate-700">Email</label>
                {editMode ? (
                  <Input defaultValue={settings.broker.email} className="mt-1" />
                ) : (
                  <p className="text-sm text-slate-900 mt-1">{settings.broker.email}</p>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-700">Phone</label>
              {editMode ? (
                <Input defaultValue={settings.broker.phone} className="mt-1" />
              ) : (
                <p className="text-sm text-slate-900 mt-1">{settings.broker.phone}</p>
              )}
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">License</label>
              {editMode ? (
                <Input defaultValue={settings.broker.license} className="mt-1" />
              ) : (
                <p className="text-sm text-slate-900 mt-1">{settings.broker.license}</p>
              )}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">Business Address</label>
            {editMode ? (
              <Input defaultValue={settings.broker.address} className="mt-1" />
            ) : (
              <p className="text-sm text-slate-900 mt-1">{settings.broker.address}</p>
            )}
          </div>
        </CardContent>
      </Card>

          {/* Integrations */}
          <Card className="h-80">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center space-x-2 text-lg">
                <Zap className="w-5 h-5 text-purple-600" />
                <span>Integrations</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-600 rounded flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{settings.integrations.crm.name}</p>
                    <p className="text-xs text-green-700">Connected - Syncing leads</p>
                  </div>
                </div>
                <Badge className="bg-green-100 text-green-800">Active</Badge>
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-slate-400 rounded flex items-center justify-center">
                    <Mail className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Email Marketing</p>
                    <p className="text-xs text-slate-600">Connect Mailchimp or Constant Contact</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">Connect</Button>
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-slate-400 rounded flex items-center justify-center">
                    <Calendar className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Calendar Sync</p>
                    <p className="text-xs text-slate-600">Google Calendar or Outlook</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">Connect</Button>
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-slate-400 rounded flex items-center justify-center">
                    <Globe className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Social Media</p>
                    <p className="text-xs text-slate-600">Facebook, Instagram, LinkedIn</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">Connect</Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          {/* Subscription */}
          <Card className="h-80">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center space-x-2 text-lg">
                <Crown className="w-5 h-5 text-yellow-600" />
                <span>Subscription</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center p-4 bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg">
                <Crown className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                <h3 className="font-semibold text-yellow-900">{settings.subscription.plan}</h3>
                <p className="text-sm text-yellow-700">Unlimited leads & AI agents</p>
                <p className="text-2xl font-bold text-yellow-900 mt-2">$299/month</p>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Billing Cycle</span>
                  <span className="font-medium">Monthly</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Next Billing</span>
                  <span className="font-medium">{settings.subscription.renewalDate}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Status</span>
                  <span className="font-medium">{settings.subscription.status}</span>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <CreditCard className="w-4 h-4 mr-2" />
                  Update Payment
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Change Plan
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Account Settings */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center space-x-2 text-lg">
                <Settings className="w-5 h-5 text-slate-600" />
                <span>Account Settings</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">Email Notifications</p>
                  <p className="text-xs text-slate-600">Receive lead alerts and updates</p>
                </div>
                <Button variant="outline" size="sm">Configure</Button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">Security Settings</p>
                  <p className="text-xs text-slate-600">2FA, password, login history</p>
                </div>
                <Button variant="outline" size="sm">Manage</Button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">Data Export</p>
                  <p className="text-xs text-slate-600">Export leads and performance data</p>
                </div>
                <Button variant="outline" size="sm">Export</Button>
              </div>
            </CardContent>
          </Card>

          {/* Security */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center space-x-2 text-lg">
                <Shield className="w-5 h-5 text-red-600" />
                <span>Security</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">Two-Factor Authentication</p>
                  <p className="text-xs text-slate-600">Add extra security to your account</p>
                </div>
                <Badge variant="outline" className="text-orange-600">
                  Not Enabled
                </Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">Password</p>
                  <p className="text-xs text-slate-600">Last updated 3 months ago</p>
                </div>
                <Button variant="outline" size="sm">
                  Update
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Support */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center space-x-2 text-lg">
                <Headphones className="w-5 h-5 text-green-600" />
                <span>Support</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">Help Center</p>
                  <p className="text-xs text-slate-600">Documentation and guides</p>
                </div>
                <Button variant="outline" size="sm">
                  <Globe className="w-4 h-4 mr-2" />
                  Visit
                </Button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">Contact Support</p>
                  <p className="text-xs text-slate-600">Get help from our team</p>
                </div>
                <Button variant="outline" size="sm">
                  <Headphones className="w-4 h-4 mr-2" />
                  Contact
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SettingsTab;