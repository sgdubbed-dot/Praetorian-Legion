// Lead generation script to match KPI numbers exactly
const fs = require('fs');

const firstNames = [
  'Sarah', 'Michael', 'Jennifer', 'Robert', 'Lisa', 'David', 'Maria', 'James', 'Patricia', 'John',
  'Linda', 'William', 'Elizabeth', 'Richard', 'Susan', 'Joseph', 'Jessica', 'Thomas', 'Nancy', 'Charles',
  'Karen', 'Daniel', 'Betty', 'Matthew', 'Helen', 'Anthony', 'Sandra', 'Mark', 'Donna', 'Donald',
  'Carol', 'Steven', 'Ruth', 'Paul', 'Sharon', 'Andrew', 'Michelle', 'Kenneth', 'Laura', 'Christopher',
  'Sarah', 'Joshua', 'Kimberly', 'Kevin', 'Deborah', 'Brian', 'Dorothy', 'George', 'Amy', 'Edward'
];

const lastNames = [
  'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez',
  'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee',
  'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker',
  'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores', 'Green',
  'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell', 'Carter', 'Roberts', 'Gomez'
];

const cities = [
  'Austin, TX', 'Houston, TX', 'San Antonio, TX', 'Dallas, TX', 'Phoenix, AZ', 'San Diego, CA', 
  'Los Angeles, CA', 'San Francisco, CA', 'Denver, CO', 'Miami, FL', 'Tampa, FL', 'Orlando, FL',
  'Atlanta, GA', 'Chicago, IL', 'Indianapolis, IN', 'Louisville, KY', 'Boston, MA', 'Detroit, MI',
  'Minneapolis, MN', 'Kansas City, MO', 'Charlotte, NC', 'Raleigh, NC', 'Las Vegas, NV', 'Newark, NJ',
  'Albuquerque, NM', 'New York, NY', 'Columbus, OH', 'Cleveland, OH', 'Oklahoma City, OK', 'Portland, OR',
  'Philadelphia, PA', 'Nashville, TN', 'Memphis, TN', 'Salt Lake City, UT', 'Virginia Beach, VA', 'Seattle, WA'
];

const campaigns = [
  'Dead Lead Resurrection', 'First-Time Homebuyer Outreach', 'Refinance Opportunity Hunters', 
  'Jumbo Mortgage Elite', 'Equity Release Campaign', 'Investment Property Financing',
  'VA Loan Specialists', 'Construction Loan Prospects', 'FHA Loan Assistance', 
  'Reverse Mortgage Education', 'Rate Alert Subscribers'
];

const socialPlatforms = ['linkedin', 'facebook', 'twitter', 'instagram'];
const communities = [
  'r/RealEstate', 'r/Mortgages', 'r/PersonalFinance', 'r/FirstTimeHomeBuyer',
  'Austin First Time Buyers FB Group', 'Millennials and Money', 'BiggerPockets Forum',
  'Bay Area REI Meetup', 'Phoenix Moms FB Group', 'Mortgage Rate Watchers',
  'Military Mortgage Forum', 'Navy Federal Community', 'r/Military', 'Silicon Valley Professionals',
  'Tech Executive Network', 'Miami Real Estate Investors', 'r/MortgageAdvice'
];

function generateLead(id, status) {
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
  const name = `${firstName} ${lastName}`;
  const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${['gmail.com', 'yahoo.com', 'outlook.com', 'email.com'][Math.floor(Math.random() * 4)]}`;
  const phone = `(${Math.floor(Math.random() * 900) + 100}) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`;
  const location = cities[Math.floor(Math.random() * cities.length)];
  const age = Math.floor(Math.random() * 40) + 25; // 25-65
  const income = Math.floor(Math.random() * 150000) + 35000; // $35k-$185k
  const creditScore = Math.floor(Math.random() * 300) + 500; // 500-800
  const loanAmount = Math.floor(Math.random() * 800000) + 200000; // $200k-$1M
  
  const social = {};
  const numSocial = Math.floor(Math.random() * 3) + 1;
  for (let i = 0; i < numSocial; i++) {
    const platform = socialPlatforms[Math.floor(Math.random() * socialPlatforms.length)];
    social[platform] = `${platform}.com/in/${firstName.toLowerCase()}${lastName.toLowerCase()}`;
  }
  
  const numCommunities = Math.floor(Math.random() * 4) + 1;
  const leadCommunities = [];
  for (let i = 0; i < numCommunities; i++) {
    const community = communities[Math.floor(Math.random() * communities.length)];
    if (!leadCommunities.includes(community)) {
      leadCommunities.push(community);
    }
  }
  
  const notes = [
    'Recently engaged, looking for family home',
    'Interested in refinancing current mortgage',
    'First-time buyer, needs education on process',
    'Investment property purchase consideration',
    'Downsizing for retirement',
    'Growing family, needs larger home',
    'Job relocation, needs to sell and buy',
    'Divorce situation, property settlement needed',
    'Cash-out refinance for home improvements',
    'Construction loan for custom build'
  ];
  
  return {
    id,
    name,
    email,
    phone,
    status,
    source: campaigns[Math.floor(Math.random() * campaigns.length)],
    location,
    age,
    income: `$${income.toLocaleString()}`,
    creditScore,
    loanAmount: `$${loanAmount.toLocaleString()}`,
    social,
    communities: leadCommunities,
    notes: notes[Math.floor(Math.random() * notes.length)],
    lastContact: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] // Last 30 days
  };
}

// Generate leads according to KPI numbers: Total Active = 302, Dead = 3247
const leads = [];
let id = 1;

// Generate 45 hot leads
for (let i = 0; i < 45; i++) {
  leads.push(generateLead(id++, 'hot'));
}

// Generate 89 warm leads  
for (let i = 0; i < 89; i++) {
  leads.push(generateLead(id++, 'warm'));
}

// Generate 156 cold leads
for (let i = 0; i < 156; i++) {
  leads.push(generateLead(id++, 'cold'));
}

// Generate 12 resurrected leads
for (let i = 0; i < 12; i++) {
  leads.push(generateLead(id++, 'resurrected'));
}

// Generate 3247 dead leads
for (let i = 0; i < 3247; i++) {
  leads.push(generateLead(id++, 'dead'));
}

console.log(`Generated ${leads.length} total leads:`);
console.log(`Hot: ${leads.filter(l => l.status === 'hot').length}`);
console.log(`Warm: ${leads.filter(l => l.status === 'warm').length}`);
console.log(`Cold: ${leads.filter(l => l.status === 'cold').length}`);
console.log(`Resurrected: ${leads.filter(l => l.status === 'resurrected').length}`);
console.log(`Dead: ${leads.filter(l => l.status === 'dead').length}`);
console.log(`Active total: ${leads.filter(l => l.status !== 'dead').length}`);

// Write to file
const leadData = `// Generated leads data matching KPI numbers exactly
export const leads = ${JSON.stringify(leads, null, 2)};
`;

fs.writeFileSync('/app/frontend/src/leadsData.js', leadData);
console.log('Leads data written to /app/frontend/src/leadsData.js');