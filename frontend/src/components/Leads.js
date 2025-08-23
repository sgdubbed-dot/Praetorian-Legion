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
  TrendingUp,
  User,
  Home,
  CreditCard
} from 'lucide-react';
import LeadDetails from './LeadDetails';
import { leads } from '../leadsData';

// Mock loan data for all leads
const generateLoanOptions = (lead) => {
  const loanAmount = lead.loanAmount || "$350,000";
  const baseRate = Math.random() * 2 + 6; // 6-8% base rate
  
  return [
    {
      bank: ["Wells Fargo", "Chase Bank", "Bank of America", "CitiBank", "PNC Bank"][Math.floor(Math.random() * 5)],
      loanType: "FHA",
      propertyType: Math.random() > 0.7 ? "Investment" : "Primary",
      loanAmount: loanAmount,
      interestRate: `${(baseRate - 0.3).toFixed(2)}%`,
      points: `${(Math.random() * 1.5).toFixed(2)}`,
      monthlyPayment: `$${(2200 + Math.random() * 800).toFixed(0)}`,
      info: "Government-backed loan with low down payment options"
    },
    {
      bank: ["Quicken Loans", "Navy Federal", "USAA", "Rocket Mortgage", "LoanDepot"][Math.floor(Math.random() * 5)],
      loanType: ["VA", "Non-QM", "Conventional"][Math.floor(Math.random() * 3)],
      propertyType: Math.random() > 0.6 ? "Investment" : "Primary",
      loanAmount: loanAmount,
      interestRate: `${(baseRate + 0.5).toFixed(2)}%`,
      points: `${(Math.random() * 2).toFixed(2)}`,
      monthlyPayment: `$${(2400 + Math.random() * 1000).toFixed(0)}`,
      info: Math.random() > 0.5 ? "Bank statement loan for self-employed borrowers" : "No income documentation required"
    },
    {
      bank: ["US Bank", "SunTrust", "KeyBank", "Regions Bank", "Fifth Third"][Math.floor(Math.random() * 5)],
      loanType: ["Jumbo", "Conventional", "Portfolio"][Math.floor(Math.random() * 3)],
      propertyType: Math.random() > 0.5 ? "Investment" : "Primary",
      loanAmount: loanAmount,
      interestRate: `${(baseRate + 0.8).toFixed(2)}%`,
      points: `${(Math.random() * 1.8).toFixed(2)}`,
      monthlyPayment: `$${(2600 + Math.random() * 1200).toFixed(0)}`,
      info: Math.random() > 0.5 ? "Premium jumbo loan with competitive rates" : "Flexible underwriting guidelines"
    }
  ];
};

// Customer data with loan information
const customerData = [
  {
    id: 9999,
    name: "James Patterson",
    email: "james.patterson@gmail.com",
    phone: "(555) 123-4567",
    status: "customer",
    source: "Referral",
    location: "Austin, TX",
    age: 34,
    income: "$89,000",
    creditScore: 720,
    loanAmount: "$450,000",
    social: {
      linkedin: "linkedin.com/in/jamespatterson",
      facebook: "facebook.com/jamespatterson"
    },
    communities: [
      "Austin Home Buyers",
      "r/RealEstate"
    ],
    notes: "Closed FHA loan successfully",
    lastContact: "2025-01-15"
  },
  {
    id: 9998,
    name: "Sarah Mitchell",
    email: "sarah.mitchell@yahoo.com",
    phone: "(555) 234-5678",
    status: "customer",
    source: "Online",
    location: "Austin, TX",
    age: 41,
    income: "$125,000",
    creditScore: 785,
    loanAmount: "$620,000",
    social: {
      linkedin: "linkedin.com/in/sarahmitchell",
      instagram: "instagram.com/sarahmitchell"
    },
    communities: [
      "BiggerPockets Forum",
      "Austin Investment Group"
    ],
    notes: "Investment property refinance completed",
    lastContact: "2025-01-20"
  },
  {
    id: 9997,
    name: "David Chen",
    email: "david.chen@outlook.com",
    phone: "(555) 345-6789",
    status: "customer",
    source: "Social Media",
    location: "Austin, TX",
    age: 38,
    income: "$156,000",
    creditScore: 740,
    loanAmount: "$875,000",
    social: {
      linkedin: "linkedin.com/in/davidchen",
      twitter: "twitter.com/davidchen"
    },
    communities: [
      "Austin Tech Professionals",
      "r/PersonalFinance"
    ],
    notes: "Jumbo loan for luxury home purchase",
    lastContact: "2025-01-18"
  }
];

const Leads = ({ leads: propsLeads = leads }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedLead, setSelectedLead] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const leadsPerPage = 20;

  // Combine regular leads with customer data
  const allLeads = [...propsLeads, ...customerData];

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
          <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">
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
      case 'customer':
        return (
          <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-100">
            <User className="w-3 h-3 mr-1" />
            Customer
          </Badge>
        );
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  // Filter leads
  const filteredLeads = allLeads.filter(lead => {
    const matchesSearch = lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lead.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (statusFilter === 'all') return matchesSearch;
    if (statusFilter === 'customers') return matchesSearch && lead.status === 'customer';
    return matchesSearch && lead.status === statusFilter;
  });

  // Calculate counts for toggle buttons
  const statusCounts = {
    hot: allLeads.filter(l => l.status === 'hot').length,
    warm: allLeads.filter(l => l.status === 'warm').length,
    cold: allLeads.filter(l => l.status === 'cold').length,
    dead: allLeads.filter(l => l.status === 'dead').length,
    customers: allLeads.filter(l => l.status === 'customer').length
  };

  // Pagination
  const totalPages = Math.ceil(filteredLeads.length / leadsPerPage);
  const startIndex = (currentPage - 1) * leadsPerPage;
  const currentLeads = filteredLeads.slice(startIndex, startIndex + leadsPerPage);

  return (
    <div className="space-y-6">
      {/* Search and Filter */}
      <div className="flex space-x-4 items-center">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
          <Input
            placeholder="Search leads by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Status Filter Buttons */}
      <div className="flex space-x-2 flex-wrap">
        <Button
          variant={statusFilter === 'all' ? 'default' : 'outline'}
          onClick={() => setStatusFilter('all')}
          size="sm"
          className="flex items-center space-x-2"
        >
          <span>All ({filteredLeads.length})</span>
        </Button>
        <Button
          variant={statusFilter === 'hot' ? 'default' : 'outline'}
          onClick={() => setStatusFilter('hot')}
          size="sm"
          className="flex items-center space-x-2"
        >
          <Flame className="w-4 h-4" />
          <span>Hot ({statusCounts.hot})</span>
        </Button>
        <Button
          variant={statusFilter === 'warm' ? 'default' : 'outline'}
          onClick={() => setStatusFilter('warm')}
          size="sm"
          className="flex items-center space-x-2"
        >
          <Star className="w-4 h-4" />
          <span>Warm ({statusCounts.warm})</span>
        </Button>
        <Button
          variant={statusFilter === 'cold' ? 'default' : 'outline'}
          onClick={() => setStatusFilter('cold')}
          size="sm"
          className="flex items-center space-x-2"
        >
          <Snowflake className="w-4 h-4" />
          <span>Cold ({statusCounts.cold})</span>
        </Button>
        <Button
          variant={statusFilter === 'dead' ? 'default' : 'outline'}
          onClick={() => setStatusFilter('dead')}
          size="sm"
          className="flex items-center space-x-2"
        >
          <Skull className="w-4 h-4" />
          <span>Dead ({statusCounts.dead})</span>
        </Button>
        <Button
          variant={statusFilter === 'customers' ? 'default' : 'outline'}
          onClick={() => setStatusFilter('customers')}
          size="sm"
          className="flex items-center space-x-2"
        >
          <User className="w-4 h-4" />
          <span>Customers ({statusCounts.customers})</span>
        </Button>
      </div>

      {/* Leads List */}
      <div className="space-y-4">
        {currentLeads.map((lead) => {
          const loanOptions = generateLoanOptions(lead);
          
          return (
            <Card key={lead.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex gap-4">
                  {/* Left Side - Lead Information (25% width) */}
                  <div className="w-1/4 space-y-3">
                    <div>
                      <h3 className="text-base font-semibold text-slate-900">{lead.name}</h3>
                      <div className="flex items-center space-x-2 mt-1">
                        {getStatusBadge(lead.status)}
                      </div>
                    </div>

                    {/* Contact Information - Condensed */}
                    <div className="space-y-1 text-xs">
                      <div className="flex items-center space-x-1">
                        <Mail className="w-3 h-3 text-slate-500" />
                        <span className="truncate">{lead.email}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Phone className="w-3 h-3 text-slate-500" />
                        <span>{lead.phone}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-3 h-3 text-slate-500" />
                        <span>{lead.location}</span>
                      </div>
                    </div>

                    {/* Demographics - Condensed */}
                    <div className="space-y-1 text-xs">
                      <div>Age: {lead.age} | Credit: {lead.creditScore}</div>
                      <div>Income: {lead.income}</div>
                    </div>

                    {/* Social & Communities - Very condensed */}
                    <div className="text-xs">
                      <div className="text-slate-600 mb-1">Communities:</div>
                      {lead.communities && lead.communities.slice(0, 2).map((community, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs mr-1 mb-1">
                          {community.split(' ')[0]}
                        </Badge>
                      ))}
                    </div>

                    {/* Notes - Condensed */}
                    {lead.notes && (
                      <div className="text-xs">
                        <div className="text-slate-600">Notes:</div>
                        <p className="text-slate-600 line-clamp-2">{lead.notes}</p>
                      </div>
                    )}
                  </div>

                  {/* Right Side - Loan Match (75% width) */}
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-slate-900 mb-4">Loan Match</h4>

                    {/* Three Loan Columns */}
                    <div className="grid grid-cols-3 gap-4">
                      {loanOptions.map((loan, idx) => (
                        <div key={idx} className="border rounded-lg p-4 bg-slate-50">
                          <div className="text-center mb-3">
                            <h5 className="font-semibold text-sm text-slate-900">{loan.bank}</h5>
                            <div className="flex justify-center space-x-1 mt-1">
                              <Badge variant="outline" className="text-xs">
                                {loan.loanType}
                              </Badge>
                              <Badge variant="secondary" className="text-xs">
                                {loan.propertyType}
                              </Badge>
                            </div>
                          </div>
                          <div className="space-y-2 text-xs">
                            <div className="flex justify-between">
                              <span className="text-slate-600">Amount:</span>
                              <span className="font-medium">{loan.loanAmount}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-600">Rate:</span>
                              <span className="font-medium text-green-600">{loan.interestRate}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-600">Points:</span>
                              <span className="font-medium">{loan.points}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-600">Payment:</span>
                              <span className="font-medium">{loan.monthlyPayment}</span>
                            </div>
                            <div className="mt-2 pt-2 border-t">
                              <p className="text-xs text-slate-600">{loan.info}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-slate-600">
            Showing {startIndex + 1} to {Math.min(startIndex + leadsPerPage, filteredLeads.length)} of {filteredLeads.length} leads
          </div>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
            >
              Previous
            </Button>
            <span className="flex items-center px-3 py-2 text-sm">
              Page {currentPage} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Leads;