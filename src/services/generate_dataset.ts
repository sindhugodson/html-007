/**
 * SDG Production-Grade Dataset Generator
 * This script generates a relationally consistent dataset for the SDG Collaborative Monitor.
 */

import fs from 'fs';
import path from 'path';

const ROLES = ['Admin', 'NGO', 'Company', 'Public'];
const STATUSES = ['active', 'completed'];
const COLLAB_ROLES = ['Lead', 'Contributor', 'Advisor', 'Reviewer'];
const APPROVAL_STATUSES = ['approved', 'pending', 'rejected'];

const COUNTRIES = ['Kenya', 'India', 'Brazil', 'Vietnam', 'Ethiopia', 'Germany', 'USA', 'Japan', 'South Africa', 'Colombia'];
const CITIES = ['Nairobi', 'Mumbai', 'Sao Paulo', 'Hanoi', 'Addis Ababa', 'Berlin', 'New York', 'Tokyo', 'Cape Town', 'Bogota'];

const ORGANIZATIONS = [
  'Global Impact NGO', 'EcoFuture Corp', 'United Nations Development Program', 'GreenEarth Foundation', 
  'Tech4Good', 'Sustainable Cities Initiative', 'CleanWater Alliance', 'Renewable Energy Partners',
  'HealthForAll Foundation', 'Education First', 'Oceanic Preservation Society', 'AgriTech Solutions'
];

const SDG_GOALS = [
  { id: 1, name: 'No Poverty' },
  { id: 2, name: 'Zero Hunger' },
  { id: 3, name: 'Good Health and Well-being' },
  { id: 4, name: 'Quality Education' },
  { id: 5, name: 'Gender Equality' },
  { id: 6, name: 'Clean Water and Sanitation' },
  { id: 7, name: 'Affordable and Clean Energy' },
  { id: 8, name: 'Decent Work and Economic Growth' },
  { id: 9, name: 'Industry, Innovation and Infrastructure' },
  { id: 10, name: 'Reduced Inequality' },
  { id: 11, name: 'Sustainable Cities and Communities' },
  { id: 12, name: 'Responsible Consumption and Production' },
  { id: 13, name: 'Climate Action' },
  { id: 14, name: 'Life Below Water' },
  { id: 15, name: 'Life on Land' },
  { id: 16, name: 'Peace, Justice and Strong Institutions' },
  { id: 17, name: 'Partnerships for the Goals' }
];

const PROJECT_TEMPLATES = [
  { goal: 1, title: 'Micro-Finance for Rural Entrepreneurs', desc: 'Providing small loans and financial literacy to rural communities to break the cycle of poverty.' },
  { goal: 2, title: 'Community Seed Banks', desc: 'Preserving local crop diversity and ensuring food security through community-managed seed storage.' },
  { goal: 3, title: 'Mobile Maternal Health Clinics', desc: 'Deploying mobile units to provide prenatal and postnatal care in remote mountainous regions.' },
  { goal: 4, title: 'Digital Classrooms for All', desc: 'Equipping rural schools with solar-powered tablets and offline educational content.' },
  { goal: 5, title: 'Women in STEM Mentorship', desc: 'Connecting female students with industry leaders to encourage careers in science and technology.' },
  { goal: 6, title: 'Solar-Powered Water Desalination', desc: 'Implementing low-cost desalination units for coastal villages with limited freshwater access.' },
  { goal: 7, title: 'Biogas Digester Installation', desc: 'Converting agricultural waste into clean cooking fuel for smallholder farming households.' },
  { goal: 8, title: 'Sustainable Tourism Certification', desc: 'Helping local tour operators adopt eco-friendly practices that support the local economy.' },
  { goal: 9, title: 'Resilient Bridge Infrastructure', desc: 'Building climate-resilient bridges to connect isolated communities to essential markets.' },
  { goal: 10, title: 'Inclusive Urban Design', desc: 'Retrofitting public spaces to be fully accessible for people with disabilities.' },
  { goal: 11, title: 'Zero-Emission Public Transit', desc: 'Transitioning city bus fleets to electric vehicles to reduce urban air pollution.' },
  { goal: 12, title: 'Circular Fashion Initiative', desc: 'Promoting textile recycling and sustainable production methods in the garment industry.' },
  { goal: 13, title: 'Mangrove Reforestation', desc: 'Restoring coastal mangrove forests to protect against storm surges and sequester carbon.' },
  { goal: 14, title: 'Coral Reef Restoration', desc: 'Using 3D-printed structures to support the regrowth of damaged coral ecosystems.' },
  { goal: 15, title: 'Wildlife Corridor Protection', desc: 'Securing land rights to create safe passages for migratory species through developed areas.' },
  { goal: 16, title: 'Digital Governance Transparency', desc: 'Implementing blockchain-based systems for transparent public procurement and budgeting.' },
  { goal: 17, title: 'Global South Tech Exchange', desc: 'Facilitating knowledge sharing between developing nations on sustainable technologies.' }
];

function generateData() {
  const users = [];
  const projects = [];
  const progress = [];
  const collaborations = [];

  // Generate Users (75)
  for (let i = 1; i <= 75; i++) {
    const role = ROLES[Math.floor(Math.random() * ROLES.length)];
    const org = (role === 'NGO' || role === 'Company') ? ORGANIZATIONS[Math.floor(Math.random() * ORGANIZATIONS.length)] : null;
    
    users.push({
      id: `user-${i}`,
      name: `User ${i}`, // In a real script we'd use a name library, but for this we'll use indexed names
      email: `user${i}@example.org`,
      role: role,
      organization: org,
      created_at: new Date(Date.now() - Math.random() * 31536000000).toISOString()
    });
  }

  // Generate Projects (150)
  for (let i = 1; i <= 150; i++) {
    const template = PROJECT_TEMPLATES[Math.floor(Math.random() * PROJECT_TEMPLATES.length)];
    const creator = users[Math.floor(Math.random() * users.length)];
    const status = Math.random() > 0.8 ? 'completed' : 'active';
    const countryIndex = Math.floor(Math.random() * COUNTRIES.length);
    
    const createdAt = new Date(Date.now() - Math.random() * 15768000000); // Up to 6 months ago
    
    projects.push({
      id: `proj-${i}`,
      title: `${template.title} - Phase ${Math.floor(Math.random() * 5) + 1}`,
      description: template.desc,
      sdg_goal: template.goal,
      location: `${CITIES[countryIndex]}, ${COUNTRIES[countryIndex]}`,
      created_by: creator.id,
      status: status,
      created_at: createdAt.toISOString(),
      updated_at: new Date(createdAt.getTime() + Math.random() * 5000000000).toISOString()
    });

    // Generate Progress Updates (2-5 per project)
    const updateCount = Math.floor(Math.random() * 4) + 2;
    let currentPercentage = 0;
    for (let j = 1; j <= updateCount; j++) {
      currentPercentage += Math.floor(Math.random() * (100 / updateCount));
      if (status === 'completed' && j === updateCount) currentPercentage = 100;
      if (currentPercentage > 100) currentPercentage = 100;

      progress.push({
        project_id: `proj-${i}`,
        percentage_completion: currentPercentage,
        milestone: `Milestone ${j}: ${template.title} progress update.`,
        last_updated: new Date(createdAt.getTime() + (j * 1000000000)).toISOString()
      });
    }

    // Generate Collaborations (1-4 per project)
    const collabCount = Math.floor(Math.random() * 4) + 1;
    const projectUsers = new Set();
    projectUsers.add(creator.id);

    for (let k = 1; k <= collabCount; k++) {
      let collabUser;
      do {
        collabUser = users[Math.floor(Math.random() * users.length)];
      } while (projectUsers.has(collabUser.id));
      
      projectUsers.add(collabUser.id);

      collaborations.push({
        project_id: `proj-${i}`,
        user_id: collabUser.id,
        role: COLLAB_ROLES[Math.floor(Math.random() * COLLAB_ROLES.length)],
        approval_status: APPROVAL_STATUSES[Math.floor(Math.random() * APPROVAL_STATUSES.length)]
      });
    }
  }

  return {
    users,
    projects,
    progress,
    collaborations
  };
}

const dataset = generateData();
console.log(JSON.stringify(dataset, null, 2));
