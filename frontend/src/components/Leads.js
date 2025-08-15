import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { 
  Search, 
  Phone, 
  Mail, 
  MapPin, 
  Linkedin, 
  MessageCircle,
  ExternalLink,
  Filter,
  Star,
  Flame,
  Snowflake,
  Skull,
  RotateCcw,
  DollarSign,
  Calendar,
  TrendingUp
} from 'lucide-react';
import LeadDetails from './LeadDetails';
import { leads } from '../leadsData';

const Leads = ({ leads: propsLeads = leads }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedLead, setSelectedLead] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const leadsPerPage = 20;

  if (selectedLead) {
    return (
      <LeadDetails 
        lead={selectedLead} 
        onBack={() => setSelectedLead(null)} 
      />
    );
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'hot':
        return (
          <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
            <Flame className="w-3 h-3 mr-1" />
            Hot
          </Badge>
        );
      case 'warm':
        return (
          <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">
            <Star className="w-3 h-3 mr-1" />
            Warm
          </Badge>
        );
      case 'cold':
        return (
          <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">
            <Snowflake className="w-3 h-3 mr-1" />
            Cold
          </Badge>
        );
      case 'dead':
        return (
          <Badge className="bg-slate-100 text-slate-800 hover:bg-slate-100">
            <Skull className="w-3 h-3 mr-1" />
            Dead
          </Badge>
        );
      case 'resurrected':
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
            <RotateCcw className="w-3 h-3 mr-1" />
            Resurrected
          </Badge>
        );
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const filteredLeads = propsLeads.filter(lead => {
    const matchesSearch = lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lead.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const statusCounts = {
    hot: propsLeads.filter(l => l.status === 'hot').length,
    warm: propsLeads.filter(l => l.status === 'warm').length,
    cold: propsLeads.filter(l => l.status === 'cold').length,
    dead: propsLeads.filter(l => l.status === 'dead').length,
    resurrected: propsLeads.filter(l => l.status === 'resurrected').length,
  };

  // Pagination
  const totalPages = Math.ceil(filteredLeads.length / leadsPerPage);
  const startIndex = (currentPage - 1) * leadsPerPage;
  const paginatedLeads = filteredLeads.slice(startIndex, startIndex + leadsPerPage);

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card className="cursor-pointer hover:shadow-md transition-shadow" 
              onClick={() => {setStatusFilter(statusFilter === 'hot' ? 'all' : 'hot'); setCurrentPage(1);}}>
          <CardContent className="p-4 text-center">
            <Flame className="w-6 h-6 text-red-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-red-600">{statusCounts.hot}</p>
            <p className="text-sm text-slate-600">Hot</p>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => {setStatusFilter(statusFilter === 'warm' ? 'all' : 'warm'); setCurrentPage(1);}}>
          <CardContent className="p-4 text-center">
            <Star className="w-6 h-6 text-orange-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-orange-600">{statusCounts.warm}</p>
            <p className="text-sm text-slate-600">Warm</p>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => {setStatusFilter(statusFilter === 'cold' ? 'all' : 'cold'); setCurrentPage(1);}}>
          <CardContent className="p-4 text-center">
            <Snowflake className="w-6 h-6 text-blue-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-blue-600">{statusCounts.cold}</p>
            <p className="text-sm text-slate-600">Cold</p>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => {setStatusFilter(statusFilter === 'dead' ? 'all' : 'dead'); setCurrentPage(1);}}>
          <CardContent className="p-4 text-center">
            <Skull className="w-6 h-6 text-slate-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-slate-600">{statusCounts.dead}</p>
            <p className="text-sm text-slate-600">Dead</p>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => {setStatusFilter(statusFilter === 'resurrected' ? 'all' : 'resurrected'); setCurrentPage(1);}}>
          <CardContent className="p-4 text-center">
            <RotateCcw className="w-6 h-6 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-green-600">{statusCounts.resurrected}</p>
            <p className="text-sm text-slate-600">Resurrected</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
              <Input
                placeholder="Search leads by name, email, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button
              variant={statusFilter === 'all' ? 'default' : 'outline'}
              onClick={() => {setStatusFilter('all'); setCurrentPage(1);}}
              size="sm"
            >
              All ({propsLeads.length})
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Leads List */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {paginatedLeads.map((lead) => (
          <Card key={lead.id} className="hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => setSelectedLead(lead)}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{lead.name}</CardTitle>
                  <p className="text-sm text-slate-600">{lead.location} • Age {lead.age}</p>
                </div>
                {getStatusBadge(lead.status)}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Contact Info */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm">
                  <Mail className="w-4 h-4 text-slate-500" />
                  <span className="text-slate-700">{lead.email}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Phone className="w-4 h-4 text-slate-500" />
                  <span className="text-slate-700">{lead.phone}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <MapPin className="w-4 h-4 text-slate-500" />
                  <span className="text-slate-700">{lead.location}</span>
                </div>
              </div>

              {/* Financial Info */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-slate-600">Income</p>
                  <p className="font-semibold">{lead.income}</p>
                </div>
                <div>
                  <p className="text-slate-600">Credit Score</p>
                  <p className="font-semibold">{lead.creditScore}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-slate-600">Loan Amount</p>
                  <p className="font-semibold text-green-600">{lead.loanAmount}</p>
                </div>
              </div>

              {/* Social Platforms */}
              <div>
                <p className="text-sm text-slate-600 mb-2">Social Presence</p>
                <div className="flex flex-wrap gap-2">
                  {Object.keys(lead.social).map((platform) => (
                    <Badge key={platform} variant="outline" className="text-xs">
                      {platform === 'linkedin' && <Linkedin className="w-3 h-3 mr-1" />}
                      {platform}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Communities */}
              <div>
                <p className="text-sm text-slate-600 mb-2">Active Communities</p>
                <div className="flex flex-wrap gap-1">
                  {lead.communities.slice(0, 2).map((community, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {community}
                    </Badge>
                  ))}
                  {lead.communities.length > 2 && (
                    <Badge variant="outline" className="text-xs">
                      +{lead.communities.length - 2} more
                    </Badge>
                  )}
                </div>
              </div>

              {/* Notes */}
              <div className="pt-2 border-t">
                <p className="text-sm text-slate-700 italic line-clamp-2">"{lead.notes}"</p>
                <p className="text-xs text-slate-500 mt-1">Last contact: {lead.lastContact}</p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pt-2">
                <Button size="sm" className="flex-1">
                  <Phone className="w-4 h-4 mr-2" />
                  Call
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Mail className="w-4 h-4 mr-2" />
                  Email
                </Button>
                <Button variant="outline" size="sm">
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-slate-600">
                  Showing {startIndex + 1}-{Math.min(startIndex + leadsPerPage, filteredLeads.length)} of {filteredLeads.length} leads
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                >
                  Previous
                </Button>
                <span className="text-sm font-medium">
                  Page {currentPage} of {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                >
                  Next
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {paginatedLeads.length === 0 && filteredLeads.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Search className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <p className="text-lg text-slate-600">No leads found</p>
            <p className="text-sm text-slate-500">Try adjusting your search or filter criteria</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Leads;