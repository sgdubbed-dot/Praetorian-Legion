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
  Play,
  User,
  Home,
  CreditCard
} from 'lucide-react';
import LeadDetails from './LeadDetails';
import { leads } from '../leadsData';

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
    lastContact: "2025-01-15",
    loanMatches: [
      {
        bank: "Wells Fargo",
        loanType: "FHA",
        loanAmount: "$450,000",
        interestRate: "6.25%",
        terms: "30 years",
        monthlyPayment: "$2,772",
        points: "1.0",
        info: "First-time homebuyer program with 3.5% down payment"
      },
      {
        bank: "Chase Bank",
        loanType: "Non-QM",
        loanAmount: "$450,000",
        interestRate: "7.15%",
        terms: "30 years",
        monthlyPayment: "$3,018",
        points: "0.5",
        info: "Bank statement loan program for self-employed borrowers"
      },
      {
        bank: "Bank of America",
        loanType: "Jumbo",
        loanAmount: "$450,000",
        interestRate: "6.85%",
        terms: "30 years",
        monthlyPayment: "$2,962",
        points: "0.75",
        info: "Premium jumbo loan with competitive rates"
      }
    ]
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
    lastContact: "2025-01-20",
    loanMatches: [
      {
        bank: "JPMorgan Chase",
        loanType: "FHA",
        loanAmount: "$620,000",
        interestRate: "6.15%",
        terms: "30 years",
        monthlyPayment: "$3,764",
        points: "0.875",
        info: "Government-backed loan with low down payment options"
      },
      {
        bank: "Quicken Loans",
        loanType: "Non-QM",
        loanAmount: "$620,000",
        interestRate: "7.45%",
        terms: "30 years",
        monthlyPayment: "$4,298",
        points: "1.25",
        info: "Asset-based lending for investment properties"
      },
      {
        bank: "PNC Bank",
        loanType: "Jumbo",
        loanAmount: "$620,000",
        interestRate: "6.95%",
        terms: "30 years",
        monthlyPayment: "$4,082",
        points: "1.0",
        info: "High-balance conforming loan with flexible terms"
      }
    ]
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
    lastContact: "2025-01-18",
    loanMatches: [
      {
        bank: "CitiBank",
        loanType: "FHA",
        loanAmount: "$875,000",
        interestRate: "6.35%",
        terms: "30 years",
        monthlyPayment: "$5,444",
        points: "1.125",
        info: "Premium FHA loan for high-value properties"
      },
      {
        bank: "Navy Federal",
        loanType: "Non-QM",
        loanAmount: "$875,000",
        interestRate: "7.25%",
        terms: "30 years",
        monthlyPayment: "$5,951",
        points: "0.75",
        info: "Non-traditional income verification for entrepreneurs"
      },
      {
        bank: "US Bank",
        loanType: "Jumbo",
        loanAmount: "$875,000",
        interestRate: "7.05%",
        terms: "30 years",
        monthlyPayment: "$5,831",
        points: "1.5",
        info: "Luxury home financing with premium service"
      }
    ]
  }
];

const Leads = ({ leads: propsLeads = leads }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedLead, setSelectedLead] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [loanMatchResults, setLoanMatchResults] = useState({});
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

  const runLoanMatch = (leadId) => {
    const lead = allLeads.find(l => l.id === leadId);
    if (lead && lead.loanMatches) {
      setLoanMatchResults({
        ...loanMatchResults,
        [leadId]: lead.loanMatches
      });
    } else {
      // For non-customer leads, show placeholder
      setLoanMatchResults({
        ...loanMatchResults,
        [leadId]: 'no-matches'
      });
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
        {currentLeads.map((lead) => (
          <Card key={lead.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex gap-6">
                {/* Left Side - Lead Information */}
                <div className="flex-1 space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">{lead.name}</h3>
                      <div className="flex items-center space-x-2 mt-1">
                        {getStatusBadge(lead.status)}
                        <span className="text-sm text-slate-600">Source: {lead.source}</span>
                      </div>
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 text-sm">
                        <Mail className="w-4 h-4 text-slate-500" />
                        <span>{lead.email}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <Phone className="w-4 h-4 text-slate-500" />
                        <span>{lead.phone}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <MapPin className="w-4 h-4 text-slate-500" />
                        <span>{lead.location}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 text-sm">
                        <User className="w-4 h-4 text-slate-500" />
                        <span>Age: {lead.age}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <DollarSign className="w-4 h-4 text-slate-500" />
                        <span>Income: {lead.income}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <CreditCard className="w-4 h-4 text-slate-500" />
                        <span>Credit: {lead.creditScore}</span>
                      </div>
                    </div>
                  </div>

                  {/* Social Media and Communities */}
                  <div>
                    <div className="text-sm font-medium text-slate-700 mb-2">Social & Communities</div>
                    <div className="flex flex-wrap gap-2">
                      {lead.social && Object.entries(lead.social).map(([platform, url]) => (
                        <Badge key={platform} variant="outline" className="text-xs">
                          {platform}
                        </Badge>
                      ))}
                      {lead.communities && lead.communities.map((community, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {community}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Notes */}
                  {lead.notes && (
                    <div>
                      <div className="text-sm font-medium text-slate-700 mb-1">Notes</div>
                      <p className="text-sm text-slate-600">{lead.notes}</p>
                    </div>
                  )}
                </div>

                {/* Right Side - Loan Match */}
                <div className="w-80 border-l pl-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-semibold text-slate-900">Loan Match</h4>
                    <Button 
                      onClick={() => runLoanMatch(lead.id)}
                      size="sm"
                      className="flex items-center space-x-2"
                    >
                      <Play className="w-4 h-4" />
                      <span>Run</span>
                    </Button>
                  </div>

                  {/* Loan Match Results */}
                  {loanMatchResults[lead.id] && (
                    <div className="space-y-4">
                      {loanMatchResults[lead.id] === 'no-matches' ? (
                        <div className="text-center text-slate-500 py-8">
                          <Home className="w-12 h-12 mx-auto mb-2 text-slate-400" />
                          <p>No loan matches available</p>
                          <p className="text-xs">Convert to customer to see loan options</p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-3 gap-3">
                          {loanMatchResults[lead.id].map((loan, idx) => (
                            <div key={idx} className="border rounded-lg p-3 bg-slate-50">
                              <div className="text-center mb-3">
                                <h5 className="font-semibold text-sm text-slate-900">{loan.bank}</h5>
                                <Badge variant="outline" className="text-xs mt-1">
                                  {loan.loanType}
                                </Badge>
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
                                  <span className="text-slate-600">Terms:</span>
                                  <span className="font-medium">{loan.terms}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-slate-600">Payment:</span>
                                  <span className="font-medium">{loan.monthlyPayment}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-slate-600">Points:</span>
                                  <span className="font-medium">{loan.points}</span>
                                </div>
                                <div className="mt-2 pt-2 border-t">
                                  <p className="text-xs text-slate-600">{loan.info}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {!loanMatchResults[lead.id] && (
                    <div className="text-center text-slate-400 py-8">
                      <Home className="w-12 h-12 mx-auto mb-2" />
                      <p>Click "Run" to see loan matches</p>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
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