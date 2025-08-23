// Mock data for LoanAI Pro - Mortgage Broker CRM

export const campaigns = [
  {
    id: 0,
    name: "Dead Lead Resurrection",
    type: "Lead Nurturing",
    status: "running",
    created: "2024-12-01",
    leads: 103,
    description: "6-month drip campaign targeting 3,247 dead leads through social engagement and forum outreach. Goal: Resurrect 30% of non-DNC leads with 30% close ratio. Estimated sales potential: $120.4M",
    platforms: ["Email", "SMS", "Facebook", "LinkedIn", "Forums"],
    details: {
      totalDeadLeads: 3247,
      dncLeads: 487,
      nonDncLeads: 2760,
      targetEngagementRate: "30%",
      expectedEngagement: 828,
      targetCloseRate: "30%",
      expectedCloses: 248,
      avgRefinanceAmount: "$485,000",
      estimatedRevenue: "$120,280,000",
      campaignLength: "6 months",
      currentProgress: "103 leads resurrected so far (12.4% of target)",
      objective: "Systematically re-engage 3,247 dead leads through multi-channel approach to resurrect 30% back to active status and close 30% of those for significant revenue recovery.",
      engagementStrategies: {
        sms: {
          frequency: "Weekly",
          sequences: [
            {
              week: 1,
              message: "Hi [Name], it's [Broker] from [Company]. Mortgage rates have dropped significantly since we last spoke. Would you like an updated rate quote for your situation?",
              purpose: "Rate alert hook"
            },
            {
              week: 2, 
              message: "Hi [Name], saw you were interested in [Property Type] financing. New programs available with as little as 3% down. Quick 5-min call to discuss?",
              purpose: "Program update"
            },
            {
              week: 4,
              message: "[Name], market conditions have changed dramatically. Many of my past clients are saving $300-500/month with current rates. Worth a quick conversation?",
              purpose: "Savings emphasis"
            },
            {
              week: 8,
              message: "Hi [Name], this is my final outreach. If your situation has changed and you'd like mortgage guidance, I'm here to help. Reply STOP to opt out.",
              purpose: "Final attempt"
            }
          ]
        },
        email: {
          frequency: "Bi-weekly", 
          sequences: [
            {
              week: 1,
              subject: "Rates Drop Alert: Your Refinance Opportunity",
              content: "Market Update + Personal Rate Quote + Savings Calculator",
              purpose: "Rate-driven re-engagement"
            },
            {
              week: 3,
              subject: "New Loan Programs You Qualify For",
              content: "Program overview + Qualification checklist + Success stories",
              purpose: "Program awareness"
            },
            {
              week: 5,
              subject: "Local Market Report: [City] Home Values",
              content: "Market data + Equity calculator + Cash-out options",
              purpose: "Market intelligence"
            },
            {
              week: 7,
              subject: "Client Success Story: $480/Month Savings",
              content: "Case study + Testimonial + Personalized projection",
              purpose: "Social proof"
            },
            {
              week: 10,
              subject: "Final Rate Alert - Limited Time Opportunity", 
              content: "Urgency-driven offer + Direct calendar link + Opt-out option",
              purpose: "Last chance conversion"
            }
          ]
        }
      },
      keyMetrics: {
        dncPercentage: "15%",
        eligibleLeads: 2760,
        targetEngagement: 828,
        projectedDeals: 248,
        revenuePerDeal: "$485,000", 
        totalRevenuePotential: "$120,280,000",
        costPerLead: "$12",
        totalCampaignCost: "$33,120",
        roi: "363,000%",
        breakEvenDeals: 1
      },
      touchPoints: [
        "SMS drip sequence (4 messages over 8 weeks)",
        "Email nurture campaign (5 emails over 10 weeks)", 
        "Social media engagement on past interactions",
        "LinkedIn connection requests with personal notes",
        "Forum participation in communities they frequent",
        "Retargeting ads on Facebook and Google"
      ],
      timeline: [
        {
          phase: "Phase 1 (Weeks 1-2)",
          activities: ["Launch SMS and email sequences", "Social media reconnaissance", "DNC list scrubbing"],
          target: "Initial 15% engagement rate"
        },
        {
          phase: "Phase 2 (Weeks 3-8)", 
          activities: ["Continue drip campaigns", "Personal outreach for engaged leads", "Refinement based on response data"],
          target: "Achieve 25% cumulative engagement"
        },
        {
          phase: "Phase 3 (Weeks 9-16)",
          activities: ["Intensified follow-up for warm leads", "Final sequence deployment", "Conversion optimization"],
          target: "Hit 30% engagement goal, 20% close rate"
        },
        {
          phase: "Phase 4 (Weeks 17-24)",
          activities: ["Relationship nurturing", "Closing process optimization", "Campaign results analysis"], 
          target: "Achieve 30% close rate target"
        }
      ]
    }
  },
  {
    id: 2,
    name: "Loan Match Social Media Marketing",
    type: "Lead Discovery",
    status: "running",
    created: "2024-12-15", 
    leads: 78,
    description: "Promote AI-powered loan matching technology that scans hundreds of lenders to find optimal loan products for each buyer's unique situation.",
    platforms: ["Facebook", "LinkedIn", "YouTube", "TikTok", "Instagram"],
    details: {
      targetAudience: "Home buyers and refinancers",
      lendersCompared: "200+ lenders",
      avgTimeSaved: "15+ hours research",
      valueProposition: "Best rates guaranteed",
      conversionRate: "24.3%",
      campaignLength: "4 months",
      touchPoints: ["Educational content", "Rate comparison tools", "Loan match demos", "Success stories"],
      currentProgress: "78 leads using Loan Match AI, 19 matches completed"
    }
  },
  {
    id: 3,
    name: "Instagram Advertising Campaign", 
    type: "Lead Discovery",
    status: "running",
    created: "2024-12-10",
    leads: 89,
    description: "Target millennial and Gen-Z first-time homebuyers through Instagram's visual storytelling platform with home-buying success stories and mortgage education.",
    platforms: ["Instagram", "Facebook", "Messenger"],
    details: {
      targetDemographic: "Ages 22-38",
      contentTypes: "Stories, Reels, Carousel ads",
      avgEngagementRate: "4.2%",
      followersGained: "2,847",
      conversionRate: "16.8%",
      campaignLength: "6 months",
      touchPoints: ["Home transformation posts", "Mortgage calculators", "Closing day celebrations", "Influencer partnerships"],
      currentProgress: "89 leads from Instagram, 15 pre-approvals generated"
    }
  },
  {
    id: 4,
    name: "Competition Advertising Discovery & Analysis",
    type: "Research",
    status: "running", 
    created: "2024-12-05",
    leads: 56,
    description: "Comprehensive competitive intelligence campaign analyzing competitor advertising strategies, target audiences, ad spend, creative approaches, and identifying market gaps.",
    platforms: ["Facebook Ad Library", "Google Ads", "LinkedIn", "YouTube", "SEMrush", "SpyFu"],
    details: {
      competitorsTracked: "25 major lenders",
      adsAnalyzed: "500+ active ads",
      spendTracking: "$2.3M monthly combined",
      gapsIdentified: "12 market opportunities",
      conversionRate: "31.2%",
      campaignLength: "Ongoing research",
      touchPoints: ["Ad intelligence reports", "Competitor analysis", "Market gap identification", "Strategic recommendations"],
      currentProgress: "56 leads from competitive insights, 18 gap opportunities identified"
    }
  },
  {
    id: 5,
    name: "First-Time Homebuyer Outreach", 
    type: "Lead Discovery",
    status: "running",
    created: "2024-12-15",
    leads: 32,
    description: "Target millennials and Gen-Z looking to purchase their first home with FHA loan products and down payment assistance programs.",
    platforms: ["Facebook", "Instagram", "Reddit"],
    details: {
      targetDemographic: "Ages 25-35",
      avgIncomeRange: "$50k-$85k",
      preferredLoanType: "FHA",
      avgLoanAmount: "$350,000",
      conversionRate: "18.5%",
      campaignLength: "3 months",
      touchPoints: ["Social media ads", "Educational content", "First-time buyer webinars", "Down payment calculators"],
      currentProgress: "35 qualified leads generated, 6 pre-approvals completed"
    }
  },
  {
    id: 6,
    name: "Refinance Opportunity Hunters",
    type: "Lead Nurturing", 
    status: "running",
    created: "2024-12-10",
    leads: 28,
    description: "Homeowners with rates above 6% seeking refinancing options to lower monthly payments and reduce total interest costs.",
    platforms: ["LinkedIn", "Facebook Groups"],
    details: {
      targetCriteria: "Current rate >6%",
      avgCurrentRate: "6.8%",
      potentialSavings: "$340-580/month",
      avgLoanAmount: "$485,000",
      conversionRate: "31.2%",
      campaignLength: "2 months",
      touchPoints: ["Rate comparison tools", "Savings calculators", "Email alerts", "Direct phone calls"],
      currentProgress: "28 active prospects, 12 applications in process"
    }
  },
  {
    id: 8,
    name: "Jumbo Mortgage Elite",
    type: "Research",
    status: "completed", 
    created: "2024-12-05",
    leads: 15,
    description: "High-net-worth individuals seeking jumbo mortgages ($750k+) for luxury home purchases and investment properties.",
    platforms: ["LinkedIn", "Private Groups"],
    details: {
      targetWealth: "$500k+ annual income",
      avgLoanAmount: "$1.2M",
      targetProperties: "Luxury homes, investment",
      creditScoreMin: "740+",
      conversionRate: "45%",
      campaignLength: "6 weeks",
      touchPoints: ["Private banking referrals", "Wealth management partnerships", "Exclusive property showcases", "White-glove service"],
      currentProgress: "Campaign completed - 15 leads, 7 closed deals, $8.4M funded"
    }
  },
  {
    id: 9,
    name: "Equity Release Campaign",
    type: "Lead Discovery",
    status: "running",
    created: "2024-12-08", 
    leads: 24,
    description: "Homeowners with 20+ years equity for cash-out refinancing to fund home improvements, debt consolidation, or investments.",
    platforms: ["Facebook", "NextDoor"],
    details: {
      targetEquity: "20+ years ownership",
      avgHomeValue: "$650,000",
      avgCashOut: "$185,000",
      commonUses: "Home improvement, debt consolidation",
      conversionRate: "22%",
      campaignLength: "4 months", 
      touchPoints: ["Neighborhood targeting", "Home value estimates", "Cash-out calculators", "Contractor partnerships"],
      currentProgress: "24 leads identified, 8 appraisals scheduled"
    }
  },
  {
    id: 10,
    name: "Investment Property Financing",
    type: "Lead Nurturing",
    status: "running",
    created: "2024-12-12",
    leads: 18,
    description: "Real estate investors seeking financing for rental properties, fix-and-flip projects, and portfolio expansion.",
    platforms: ["BiggerPockets", "LinkedIn"],
    details: {
      investorTypes: "Buy & hold, fix & flip",
      avgLoanAmount: "$420,000",
      downPaymentReq: "20-25%",
      propertyTypes: "Single family, multi-family",
      conversionRate: "35%",
      campaignLength: "Ongoing",
      touchPoints: ["REI forums", "Investment calculators", "Portfolio reviews", "Market analysis reports"],
      currentProgress: "18 active investors, 5 deals in underwriting"
    }
  },
  {
    id: 11,
    name: "VA Loan Specialists",
    type: "Lead Discovery",
    status: "completed",
    created: "2024-11-28",
    leads: 12,
    description: "Military veterans and active duty seeking VA loan benefits for zero down payment home purchases.",
    platforms: ["Military Forums", "Facebook Groups"],
    details: {
      eligibilityFocus: "Veterans & active duty",
      loanBenefits: "0% down, no PMI",
      avgLoanAmount: "$320,000",
      serviceAreas: "Near military bases",
      conversionRate: "52%",
      campaignLength: "8 weeks",
      touchPoints: ["Military community outreach", "VA benefit education", "Base partnerships", "Veteran referral program"],
      currentProgress: "Campaign completed - 12 leads, 6 successful closings"
    }
  },
  {
    id: 7,
    name: "Construction Loan Prospects", 
    type: "Research",
    status: "running",
    created: "2024-12-14",
    leads: 8,
    description: "Builders and individuals planning custom home construction requiring construction-to-permanent loan products.",
    platforms: ["Construction Forums", "LinkedIn"],
    details: {
      loanType: "Construction-to-permanent",
      avgProjectValue: "$850,000",
      builderPartners: "Licensed contractors only",
      timeframe: "12-18 month builds",
      conversionRate: "40%",
      campaignLength: "6 months",
      touchPoints: ["Builder partnerships", "Architect referrals", "Construction loan education", "Timeline planning"],
      currentProgress: "8 construction projects identified, 3 in planning phase"
    }
  },
  {
    id: 8,
    name: "FHA Loan Assistance",
    type: "Lead Nurturing",
    status: "running", 
    created: "2024-12-09",
    leads: 26,
    description: "Low to moderate income buyers qualifying for FHA programs with 3.5% down payment options.",
    platforms: ["Facebook", "Community Groups"],
    details: {
      incomeRange: "$35k-75k annually",
      downPaymentMin: "3.5%",
      creditScoreMin: "580+",
      avgLoanAmount: "$285,000",
      conversionRate: "28%",
      campaignLength: "4 months",
      touchPoints: ["FHA education seminars", "Credit repair guidance", "Down payment assistance programs", "First-time buyer classes"],
      currentProgress: "26 FHA candidates, 9 pre-approvals issued"
    }
  },
  {
    id: 9,
    name: "Reverse Mortgage Education",
    type: "Lead Discovery", 
    status: "completed",
    created: "2024-11-30",
    leads: 14,
    description: "Seniors 62+ exploring reverse mortgage options to supplement retirement income and age in place.",
    platforms: ["AARP Forums", "Senior Groups"],
    details: {
      ageRequirement: "62+ years old",
      homeEquityMin: "50%+",
      avgHomeValue: "$485,000",
      primaryGoal: "Retirement income supplement",
      conversionRate: "38%",
      campaignLength: "10 weeks",
      touchPoints: ["Senior center seminars", "AARP partnerships", "Retirement planning workshops", "Family consultation calls"],
      currentProgress: "Campaign completed - 14 consultations, 5 reverse mortgages funded"
    }
  },
  {
    id: 10,
    name: "Rate Alert Subscribers",
    type: "Lead Nurturing",
    status: "running",
    created: "2024-12-13", 
    leads: 22,
    description: "Prospects monitoring rate changes for optimal timing on purchases and refinancing decisions.",
    platforms: ["Email Lists", "Mortgage Forums"],
    details: {
      subscriberBase: "2,400 active",
      rateThreshold: "Rate drops ≥0.25%",
      responseTime: "Within 24 hours",
      avgLoanAmount: "$425,000",
      conversionRate: "15%",
      campaignLength: "Ongoing",
      touchPoints: ["Rate alert emails", "Market updates", "Timing recommendations", "Fast-track applications"],
      currentProgress: "30 rate-triggered applications, 12 locks secured"
    }
  }
];

// Remove the old leads data since it's now in leadsData.js
// export const leads = [...];

export const agents = [
  {
    id: 1,
    name: "Market Research Agent",
    status: "active",
    activity: "Analyzing demographic data for Austin market",
    description: "Market Analysis",
    purpose: "Market intelligence and strategic analysis",
    tasksCompleted: 156,
    successRate: "94%",
    lastActive: "2 minutes ago",
    activities: [
      "Analyzing Austin metro area demographic shifts for Q1 2024",
      "Tracking competitor rate changes across 15 local lenders",
      "Identifying emerging neighborhoods with high purchase activity",
      "Researching FHA loan demand patterns in suburban markets",
      "Monitoring interest rate impact on refinancing volume"
    ]
  },
  {
    id: 2,
    name: "Lead Discovery Agent",
    status: "active", 
    activity: "Scanning social platforms for first-time buyers",
    description: "Lead Identification",
    purpose: "Automated lead identification and qualification",
    tasksCompleted: 243,
    successRate: "87%",
    lastActive: "5 minutes ago",
    activities: [
      "Scanning Facebook first-time homebuyer groups for qualified prospects",
      "Monitoring LinkedIn for job changes indicating purchase readiness",
      "Identifying Reddit users discussing mortgage pre-approval questions",
      "Tracking BiggerPockets forum activity for investment property leads",
      "Analyzing social media engagement patterns to score lead quality"
    ]
  },
  {
    id: 3,
    name: "Lead Nurturing Agent",
    status: "active",
    activity: "Following up with warm refinance prospects",
    description: "Relationship Building",
    purpose: "Relationship building and prospect engagement",
    tasksCompleted: 189,
    successRate: "91%",
    lastActive: "1 minute ago",
    activities: [
      "Sending personalized rate alert emails to 127 warm refinance prospects",
      "Managing SMS follow-up sequences for first-time buyer inquiries",
      "Scheduling callback appointments with high-intent leads",
      "Updating CRM records with latest prospect interaction data",
      "Triggering automated content delivery based on prospect behavior"
    ]
  },
  {
    id: 4,
    name: "Lead Closing Agent", 
    status: "idle",
    activity: "Preparing closing documents for hot leads",
    description: "Deal Closure",
    purpose: "Deal closure and customer conversion",
    tasksCompleted: 78,
    successRate: "96%",
    lastActive: "15 minutes ago",
    activities: [
      "Coordinating with underwriters on 8 active loan applications",
      "Preparing closing documentation packages for 3 scheduled closings",
      "Following up on outstanding document requirements from borrowers",
      "Scheduling final walkthrough appointments with buyers and agents"
    ]
  },
  {
    id: 5,
    name: "Chief of Staff Agent",
    status: "active",
    activity: "Managing daily agenda and prioritizing communications",
    description: "Executive Support",
    purpose: "Administrative coordination and task prioritization",
    tasksCompleted: 342,
    successRate: "98%",
    lastActive: "30 seconds ago",
    activities: [
      "Prioritizing 23 new email inquiries by urgency and conversion potential",
      "Scheduling appointments and managing calendar conflicts",
      "Preparing daily briefing with key metrics and priority action items",
      "Coordinating follow-up tasks across all other AI agents",
      "Managing communication workflows and response time optimization"
    ]
  },
  {
    id: 6,
    name: "Compliance and Enforcement Agent",
    status: "active",
    activity: "Monitoring federal loan regulations and social media platform terms",
    description: "Regulatory Compliance",
    purpose: "Regulatory compliance and risk management",
    tasksCompleted: 127,
    successRate: "89%",
    lastActive: "3 minutes ago",
    activities: [
      "Monitoring CFPB regulation updates for mortgage lending compliance",
      "Reviewing Facebook and LinkedIn advertising policy changes",
      "Auditing marketing campaigns for RESPA and TILA compliance",
      "Tracking state-level licensing requirement updates across 12 states",
      "Ensuring social media content adheres to platform terms of service"
    ]
  },
  {
    id: 7,
    name: "Loan Match Agent",
    status: "active",
    activity: "Matching customer profiles with optimal loan products",
    description: "Customer Loan Matching",
    purpose: "Optimal loan product matching and comparison",
    tasksCompleted: 94,
    successRate: "92%",
    lastActive: "1 minute ago",
    activities: [
      "Analyzing customer credit profiles for optimal loan product matching",
      "Comparing rates across 25+ lender partners for best customer fit",
      "Processing loan scenario comparisons for FHA, conventional, and jumbo products",
      "Evaluating non-QM loan options for self-employed and alternative documentation clients",
      "Generating personalized loan recommendations with payment projections"
    ]
  }
];

export const kpis = {
  totalLeads: 302,
  hotLeads: 45,
  warmLeads: 89,
  coldLeads: 156,
  deadLeads: 3247,
  resurrectedLeads: 12,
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