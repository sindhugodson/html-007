import { Project, ProgressUpdate, UserProfile } from "@/constants";

export const MOCK_USERS: Partial<UserProfile>[] = [
  {
    uid: "user-1",
    displayName: "Sarah Jenkins",
    email: "sarah.j@globalimpact.org",
    bio: "Sustainability consultant with 10 years of experience in water management.",
    role: "admin"
  },
  {
    uid: "user-2",
    displayName: "Marcus Chen",
    email: "m.chen@ecopower.io",
    bio: "Renewable energy engineer focused on solar-hybrid systems.",
    role: "public"
  },
  {
    uid: "user-3",
    displayName: "Elena Rodriguez",
    email: "elena@tech4all.foundation",
    bio: "Passionate about bridging the digital divide in urban areas.",
    role: "public"
  },
  {
    uid: "user-4",
    displayName: "David Okafor",
    email: "david.o@blueocean.org",
    bio: "Marine biologist dedicated to ocean conservation.",
    role: "public"
  },
  {
    uid: "user-5",
    displayName: "Aisha Khan",
    email: "aisha.k@greenearth.net",
    bio: "Forestry expert working on Amazon restoration.",
    role: "public"
  },
  {
    uid: "user-6",
    displayName: "Tom Wilson",
    email: "tom.w@citymove.com",
    bio: "Urban planner specializing in sustainable transport.",
    role: "public"
  },
  {
    uid: "user-7",
    displayName: "Dr. Linda Schmidt",
    email: "l.schmidt@healthforall.org",
    bio: "Public health advocate focusing on maternal health.",
    role: "public"
  },
  {
    uid: "user-8",
    displayName: "James Miller",
    email: "james.m@agritech.co",
    bio: "Agricultural scientist developing climate-resilient crops.",
    role: "public"
  }
];

export const MOCK_PROJECTS: Partial<Project>[] = [
  {
    id: "proj-1",
    title: "Clean Water for Rural Communities",
    description: "Providing sustainable water filtration systems to 50 villages in Southeast Asia, ensuring access to safe drinking water for over 10,000 people.",
    organization: "Global Water Initiative",
    sdgGoals: [6, 3, 11],
    status: "active",
    visibility: "public",
    ownerId: "user-1",
    ownerName: "Sarah Jenkins",
    kpis: [
      { id: "kpi-1", name: "Villages Reached", target: 50, current: 18, unit: "villages" },
      { id: "kpi-2", name: "People with Safe Water", target: 10000, current: 3600, unit: "people" }
    ]
  },
  {
    id: "proj-2",
    title: "Renewable Energy Transition Program",
    description: "Assisting small-scale industries in transitioning from diesel generators to solar-hybrid systems to reduce carbon footprint and energy costs.",
    organization: "EcoPower Solutions",
    sdgGoals: [7, 9, 13],
    status: "active",
    visibility: "public",
    ownerId: "user-2",
    ownerName: "Marcus Chen",
    kpis: [
      { id: "kpi-3", name: "Solar Capacity Installed", target: 500, current: 210, unit: "kWp" },
      { id: "kpi-4", name: "CO2 Reduction", target: 1200, current: 480, unit: "tons/year" }
    ]
  },
  {
    id: "proj-3",
    title: "Digital Literacy for Underprivileged Youth",
    description: "Setting up computer labs and providing coding workshops for students in low-income urban areas to bridge the digital divide.",
    organization: "Tech4All Foundation",
    sdgGoals: [4, 10, 8],
    status: "active",
    visibility: "public",
    ownerId: "user-3",
    ownerName: "Elena Rodriguez",
    kpis: [
      { id: "kpi-5", name: "Students Trained", target: 2000, current: 1120, unit: "students" },
      { id: "kpi-6", name: "Labs Established", target: 15, current: 8, unit: "labs" }
    ]
  },
  {
    id: "proj-4",
    title: "Ocean Plastic Recovery Project",
    description: "Large-scale collection and recycling of ocean-bound plastics in coastal regions, creating a circular economy for local communities.",
    organization: "Blue Ocean Alliance",
    sdgGoals: [14, 12, 17],
    status: "completed",
    visibility: "public",
    ownerId: "user-4",
    ownerName: "David Okafor",
    kpis: [
      { id: "kpi-7", name: "Plastic Collected", target: 500, current: 520, unit: "tons" },
      { id: "kpi-8", name: "Community Members Employed", target: 100, current: 115, unit: "people" }
    ]
  },
  {
    id: "proj-5",
    title: "Reforestation of Tropical Rainforests",
    description: "Restoring degraded forest lands in the Amazon basin by planting native tree species and working with indigenous communities to ensure long-term protection.",
    organization: "GreenEarth Foundation",
    sdgGoals: [15, 13, 17],
    status: "active",
    visibility: "public",
    ownerId: "user-5",
    ownerName: "Aisha Khan",
    kpis: [
      { id: "kpi-9", name: "Trees Planted", target: 100000, current: 45000, unit: "trees" },
      { id: "kpi-10", name: "Hectares Restored", target: 200, current: 85, unit: "hectares" }
    ]
  },
  {
    id: "proj-6",
    title: "Maternal Health Outreach",
    description: "Improving access to prenatal and postnatal care for women in remote mountainous regions through mobile clinics and community health workers.",
    organization: "HealthForAll",
    sdgGoals: [3, 5, 10],
    status: "active",
    visibility: "public",
    ownerId: "user-7",
    ownerName: "Dr. Linda Schmidt",
    kpis: [
      { id: "kpi-11", name: "Mobile Clinic Visits", target: 1200, current: 450, unit: "visits" },
      { id: "kpi-12", name: "Safe Deliveries Assisted", target: 500, current: 185, unit: "deliveries" }
    ]
  },
  {
    id: "proj-7",
    title: "Climate-Resilient Agriculture Hub",
    description: "Training smallholder farmers in drought-resistant farming techniques and providing access to weather forecasting tools.",
    organization: "AgriTech Co",
    sdgGoals: [2, 13, 1],
    status: "active",
    visibility: "public",
    ownerId: "user-8",
    ownerName: "James Miller",
    kpis: [
      { id: "kpi-13", name: "Farmers Trained", target: 5000, current: 2200, unit: "farmers" },
      { id: "kpi-14", name: "Yield Increase (%)", target: 30, current: 15, unit: "%" }
    ]
  },
  {
    id: "proj-8",
    title: "Zero Waste Campus Initiative",
    description: "Implementing comprehensive composting and recycling programs across university campuses to achieve zero waste to landfill.",
    organization: "CampusGreen",
    sdgGoals: [12, 11, 4],
    status: "on-hold",
    visibility: "public",
    ownerId: "user-1",
    ownerName: "Sarah Jenkins",
    kpis: [
      { id: "kpi-15", name: "Waste Diverted", target: 80, current: 35, unit: "%" },
      { id: "kpi-16", name: "Campuses Enrolled", target: 10, current: 4, unit: "campuses" }
    ]
  }
];

export const MOCK_UPDATES: Partial<ProgressUpdate>[] = [
  {
    projectId: "proj-1",
    kpiId: "kpi-1",
    value: 12,
    comment: "Initial phase completed. 12 villages now have operational filtration systems.",
    updatedBy: "user-1",
    updatedByName: "Sarah Jenkins"
  },
  {
    projectId: "proj-1",
    kpiId: "kpi-1",
    value: 18,
    comment: "Expanded to 6 more villages in the northern province.",
    updatedBy: "user-1",
    updatedByName: "Sarah Jenkins"
  },
  {
    projectId: "proj-2",
    kpiId: "kpi-3",
    value: 150,
    comment: "Major installation completed at the industrial park.",
    updatedBy: "user-2",
    updatedByName: "Marcus Chen"
  },
  {
    projectId: "proj-3",
    kpiId: "kpi-5",
    value: 850,
    comment: "Summer coding bootcamp was a huge success with 300 new students.",
    updatedBy: "user-3",
    updatedByName: "Elena Rodriguez"
  },
  {
    projectId: "proj-5",
    kpiId: "kpi-9",
    value: 45000,
    comment: "Planting season peak. Reached 45k trees this month.",
    updatedBy: "user-5",
    updatedByName: "Aisha Khan"
  }
];
