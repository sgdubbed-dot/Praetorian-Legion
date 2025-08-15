// Mock data for LoanAI Pro - Mortgage Broker CRM

export const campaigns = [
  {
    id: 0,
    name: "Dead Lead Resurrection",
    type: "Lead Nurturing",
    status: "running",
    created: "2024-12-01",
    leads: 162,
    description: "6-month drip campaign targeting 3,247 dead leads through social engagement and forum outreach. Goal: Resurrect 30% of non-DNC leads with 30% close ratio. Estimated sales potential: $14.6M",
    platforms: ["Email", "Facebook", "LinkedIn", "Forums"],
    details: {
      totalDeadLeads: 3247,
      nonDncLeads: 2435,
      targetRevival: "30% (730 leads)",
      expectedCloses: "219 deals",
      avgDealSize: "$485,000",
      estimatedRevenue: "$14.6M",
      campaignLength: "6 months",
      touchPoints: ["Email drip sequence", "Social media engagement", "Forum participation", "Direct outreach"],
      currentProgress: "22% revival rate (162 leads resurrected)"
    }
  },
  {
    id: 1,
    name: "First-Time Homebuyer Outreach",
    type: "Lead Discovery",
    status: "running",
    created: "2024-12-15",
    leads: 45,
    description: "Target millennials and Gen-Z looking to purchase their first home",
    platforms: ["Facebook", "Instagram", "Reddit"]
  },
  {
    id: 2,
    name: "Refinance Opportunity Hunters",
    type: "Lead Nurturing",
    status: "running",
    created: "2024-12-10",
    leads: 32,
    description: "Homeowners with rates above 6% seeking refinancing options",
    platforms: ["LinkedIn", "Facebook Groups"]
  },
  {
    id: 3,
    name: "Jumbo Mortgage Elite",
    type: "Research",
    status: "completed",
    created: "2024-12-05",
    leads: 18,
    description: "High-net-worth individuals seeking jumbo mortgages ($750k+)",
    platforms: ["LinkedIn", "Private Groups"]
  },
  {
    id: 4,
    name: "Equity Release Campaign",
    type: "Lead Discovery",
    status: "running",
    created: "2024-12-08",
    leads: 28,
    description: "Homeowners with 20+ years equity for cash-out refinancing",
    platforms: ["Facebook", "NextDoor"]
  },
  {
    id: 5,
    name: "Investment Property Financing",
    type: "Lead Nurturing",
    status: "running",
    created: "2024-12-12",
    leads: 22,
    description: "Real estate investors seeking financing for rental properties",
    platforms: ["BiggerPockets", "LinkedIn"]
  },
  {
    id: 6,
    name: "VA Loan Specialists",
    type: "Lead Discovery",
    status: "completed",
    created: "2024-11-28",
    leads: 15,
    description: "Military veterans and active duty seeking VA loan benefits",
    platforms: ["Military Forums", "Facebook Groups"]
  },
  {
    id: 7,
    name: "Construction Loan Prospects",
    type: "Research",
    status: "running",
    created: "2024-12-14",
    leads: 12,
    description: "Builders and individuals planning custom home construction",
    platforms: ["Construction Forums", "LinkedIn"]
  },
  {
    id: 8,
    name: "FHA Loan Assistance",
    type: "Lead Nurturing",
    status: "running",
    created: "2024-12-09",
    leads: 38,
    description: "Low to moderate income buyers qualifying for FHA programs",
    platforms: ["Facebook", "Community Groups"]
  },
  {
    id: 9,
    name: "Reverse Mortgage Education",
    type: "Lead Discovery",
    status: "completed",
    created: "2024-11-30",
    leads: 25,
    description: "Seniors 62+ exploring reverse mortgage options",
    platforms: ["AARP Forums", "Senior Groups"]
  },
  {
    id: 10,
    name: "Rate Alert Subscribers",
    type: "Lead Nurturing",
    status: "running",
    created: "2024-12-13",
    leads: 67,
    description: "Prospects monitoring rate changes for optimal timing",
    platforms: ["Email Lists", "Mortgage Forums"]
  }
];

export const leads = [
  {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah.j@email.com",
    phone: "(555) 123-4567",
    status: "hot",
    source: "First-Time Homebuyer Outreach",
    location: "Austin, TX",
    age: 29,
    income: "$85,000",
    creditScore: 720,
    loanAmount: "$350,000",
    social: {
      linkedin: "linkedin.com/in/sarahjohnson",
      facebook: "facebook.com/sarah.johnson",
      instagram: "@sarahj_austin"
    },
    communities: ["r/RealEstate", "Austin First Time Buyers FB Group", "Millennials and Money"],
    notes: "Recently engaged, looking for 3BR home in Cedar Park area",
    lastContact: "2024-12-16"
  },
  {
    id: 2,
    name: "Michael Chen",
    email: "mchen.realestate@gmail.com",
    phone: "(555) 987-6543",
    status: "warm",
    source: "Investment Property Financing",
    location: "San Francisco, CA",
    age: 42,
    income: "$165,000",
    creditScore: 780,
    loanAmount: "$850,000",
    social: {
      linkedin: "linkedin.com/in/michaelchen-investor",
      twitter: "@MikeChenRE"
    },
    communities: ["BiggerPockets Forum", "Bay Area REI Meetup", "r/REI"],
    notes: "Looking to purchase 2nd rental property, prefers multi-family",
    lastContact: "2024-12-14"
  },
  {
    id: 3,
    name: "Jennifer Martinez",
    email: "jmartinez.home@yahoo.com",
    phone: "(555) 456-7890",
    status: "cold",
    source: "Refinance Opportunity Hunters",
    location: "Phoenix, AZ",
    age: 38,
    income: "$92,000",
    creditScore: 695,
    loanAmount: "$425,000",
    social: {
      facebook: "facebook.com/jen.martinez.phoenix"
    },
    communities: ["Phoenix Moms FB Group", "Mortgage Rate Watchers"],
    notes: "Current rate 6.5%, interested in refinancing but waiting for better rates",
    lastContact: "2024-12-10"
  },
  {
    id: 4,
    name: "Robert Thompson",
    email: "rob.thompson@outlook.com",
    phone: "(555) 234-5678",
    status: "hot",
    source: "VA Loan Specialists",
    location: "Virginia Beach, VA",
    age: 34,
    income: "$78,000",
    creditScore: 710,
    loanAmount: "$320,000",
    social: {
      linkedin: "linkedin.com/in/robert-thompson-navy"
    },
    communities: ["Military Mortgage Forum", "Navy Federal Community", "r/Military"],
    notes: "Navy veteran, first-time buyer using VA loan benefit",
    lastContact: "2024-12-15"
  },
  {
    id: 5,
    name: "Lisa Wang",
    email: "lisa.wang.homes@gmail.com",
    phone: "(555) 345-6789",
    status: "warm",
    source: "Jumbo Mortgage Elite",
    location: "Palo Alto, CA",
    age: 45,
    income: "$285,000",
    creditScore: 800,
    loanAmount: "$1,200,000",
    social: {
      linkedin: "linkedin.com/in/lisawang-tech"
    },
    communities: ["Silicon Valley Professionals", "Tech Executive Network"],
    notes: "Tech executive looking for luxury home, pre-approved for jumbo loan",
    lastContact: "2024-12-12"
  }
  // ... (I'll create more leads but keeping this file manageable for now)
];

export const agents = [
  {
    id: 1,
    name: "Market Research Agent",
    status: "active",
    activity: "Analyzing demographic data for Austin market",
    tasksCompleted: 156,
    successRate: "94%",
    lastActive: "2 minutes ago"
  },
  {
    id: 2,
    name: "Lead Discovery Agent",
    status: "active", 
    activity: "Scanning social platforms for first-time buyers",
    tasksCompleted: 243,
    successRate: "87%",
    lastActive: "5 minutes ago"
  },
  {
    id: 3,
    name: "Lead Nurturing Agent",
    status: "active",
    activity: "Following up with warm refinance prospects",
    tasksCompleted: 189,
    successRate: "91%",
    lastActive: "1 minute ago"
  },
  {
    id: 4,
    name: "Lead Closing Agent", 
    status: "idle",
    activity: "Preparing closing documents for hot leads",
    tasksCompleted: 78,
    successRate: "96%",
    lastActive: "15 minutes ago"
  }
];

export const kpis = {
  totalLeads: 302,
  hotLeads: 45,
  warmLeads: 89,
  coldLeads: 156,
  deadLeads: 3247,
  resurrectedLeads: 162,
  closedDeals: 74,
  potentialSalesValue: "$24,680,000",
  actualSales: "$5,920,000",
  closingRatio: "24.5%",
  avgLoanAmount: "$485,000",
  monthlyGrowth: "+15.3%"
};

export const insights = [
  {
    id: 1,
    title: "First-Time Buyer Market Analysis",
    summary: "Millennial buyers dominate the market with 67% increase in applications",
    details: "Average age: 31, Preferred loan amount: $380k, Primary concern: Down payment assistance",
    date: "2024-12-15",
    category: "Demographics"
  },
  {
    id: 2,
    title: "Refinancing Sentiment Report",
    summary: "89% of homeowners with 6%+ rates actively seeking refinancing options",
    details: "Peak inquiry times: Tuesday-Thursday 2-4 PM, Most responsive demographic: 35-50 age group",
    date: "2024-12-14",
    category: "Market Trends"
  },
  {
    id: 3,
    title: "Social Platform Performance",
    summary: "Facebook Groups generate 3x more qualified leads than LinkedIn",
    details: "Best performing groups: First-time buyer communities, Local housing groups",
    date: "2024-12-13",
    category: "Channel Analysis"
  },
  {
    id: 4,
    title: "Competitive Rate Analysis",
    summary: "Local competitors average 0.25% higher rates on 30-year fixed",
    details: "Opportunity for aggressive pricing on jumbo loans and VA products",
    date: "2024-12-12",
    category: "Competition"
  },
  {
    id: 5,
    title: "Seasonal Buying Patterns",
    summary: "December shows unexpected 12% uptick in mortgage applications",
    details: "Holiday home purchases driven by family relocations and tax considerations",
    date: "2024-12-11",
    category: "Seasonality"
  },
  {
    id: 6,
    title: "Geographic Opportunity Mapping",
    summary: "Suburban markets show 45% higher conversion rates than urban",
    details: "Cedar Park, Round Rock, and Pflugerville lead in closing ratios",
    date: "2024-12-10",
    category: "Geographic"
  }
];

export const forums = [
  {
    id: 1,
    name: "r/Mortgages",
    platform: "Reddit",
    members: "125K",
    engagement: "High",
    description: "General mortgage discussion and advice",
    url: "reddit.com/r/Mortgages"
  },
  {
    id: 2,
    name: "BiggerPockets Financing Forum",
    platform: "BiggerPockets",
    members: "2.1M",
    engagement: "Very High",
    description: "Real estate investment financing discussions",
    url: "biggerpockets.com/forums/financing"
  },
  {
    id: 3,
    name: "First Time Home Buyers",
    platform: "Facebook",
    members: "85K",
    engagement: "High",
    description: "Support group for first-time home buyers",
    url: "facebook.com/groups/firsttimehomebuyers"
  },
  {
    id: 4,
    name: "Mortgage Professionals",
    platform: "LinkedIn",
    members: "45K",
    engagement: "Medium",
    description: "Industry networking and best practices",
    url: "linkedin.com/groups/mortgage-professionals"
  },
  {
    id: 5,
    name: "Real Estate Financing",
    platform: "Facebook",
    members: "150K",
    engagement: "High",
    description: "Mortgage advice and rate discussions",
    url: "facebook.com/groups/realestatefinancing"
  }
];

export const settings = {
  broker: {
    name: "David Mitchell",
    title: "Senior Mortgage Broker",
    license: "NMLS #1234567",
    address: "2501 Congress Ave, Suite 200, Austin, TX 78704",
    phone: "(512) 555-LOAN",
    email: "david.mitchell@loanai.pro"
  },
  subscription: {
    plan: "Pro Plan",
    status: "Active",
    renewalDate: "2025-06-15",
    features: ["Unlimited Campaigns", "Advanced Analytics", "CRM Integration", "Priority Support"]
  },
  integrations: {
    crm: {
      name: "Bonzo CRM",
      status: "Integrated Successfully",
      lastSync: "2024-12-16 10:30 AM",
      syncStatus: "Active"
    }
  }
};