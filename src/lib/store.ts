import { create } from 'zustand';

export type UserRole = 'Brand Exec' | 'Brand Ops' | 'SG Ops' | 'Reg Lead' | 'Finance' | 'Viewer';

export interface User {
  id: string;
  name: string;
  role: UserRole;
}

export interface Brand {
  id: string;
  name: string;
}

export interface Market {
  id: string;
  name: string;
  code: string;
}

export interface Approval {
  id: string;
  title: string;
  type: string;
  status: 'pending' | 'approved' | 'deferred';
}

export interface Activity {
  id: string;
  timestamp: string;
  description: string;
  type: string;
}

export type EngagementStage = 'Strategy' | 'Access' | 'Development';
export type EngagementStatus = 'Draft' | 'In Setup' | 'Active' | 'Completed';

export interface ServiceComponent {
  id: string;
  name: string;
  enabled: boolean;
}

export interface DecisionLogEntry {
  id: string;
  timestamp: string;
  user: string;
  role: UserRole;
  description: string;
  actionType: 'approval' | 'note' | 'update' | 'gate_transition';
}

export interface Engagement {
  id: string;
  title: string;
  market: string;
  category: string;
  status: EngagementStatus;
  currentStage: EngagementStage;
  sgOpsLead: string;
  brandExec: string;
  regLead: string;
  financeContact: string;
  clientName: string;
  serviceComponents: ServiceComponent[];
  startDate: string;
  targetCompletion: string;
  lastUpdated: string;
  strategyNotes: string;
  strategyFiles: string[];
  accessWorkplan: string;
  developmentNotes: string;
  linkedSKUs: string[];
  decisionLog: DecisionLogEntry[];
  accessApproved: boolean;
  developmentApproved: boolean;
}

interface AppState {
  currentUser: User | null;
  currentBrand: Brand;
  currentMarket: Market;
  approvals: Approval[];
  activities: Activity[];
  searchOpen: boolean;
  engagements: Engagement[];
  
  setCurrentUser: (user: User | null) => void;
  setCurrentBrand: (brand: Brand) => void;
  setCurrentMarket: (market: Market) => void;
  approveItem: (id: string) => void;
  deferItem: (id: string) => void;
  addActivity: (activity: Activity) => void;
  toggleSearch: () => void;
  addEngagement: (engagement: Engagement) => void;
  updateEngagement: (id: string, updates: Partial<Engagement>) => void;
  addDecisionLogEntry: (engagementId: string, entry: DecisionLogEntry) => void;
  linkSKUsToEngagement: (engagementId: string, skuIds: string[]) => void;
  unlinkSKUFromEngagement: (engagementId: string, skuId: string) => void;
}

export const useStore = create<AppState>((set) => ({
  currentUser: null,
  currentBrand: { id: 'wb', name: 'Wellbene Global' },
  currentMarket: { id: 'id', name: 'Indonesia', code: 'ID' },
  approvals: [
    { id: 'po-1021', title: 'Approve PO#PO-ID-1021 (ID)', type: 'PO', status: 'pending' },
    { id: 'budget-ph', title: 'Lower PH Prospecting budget by 15%', type: 'Budget', status: 'pending' },
    { id: 'label-ksa', title: 'Confirm KSA Label v2 artwork', type: 'Compliance', status: 'pending' },
  ],
  activities: [
    { id: '1', timestamp: new Date(Date.now() - 3600000).toISOString(), description: 'WB-C500 pricing updated in ID market', type: 'pricing' },
    { id: '2', timestamp: new Date(Date.now() - 7200000).toISOString(), description: 'Shopee SG listing went live', type: 'channel' },
    { id: '3', timestamp: new Date(Date.now() - 10800000).toISOString(), description: 'PO#1019 shipped from distributor', type: 'inventory' },
    { id: '4', timestamp: new Date(Date.now() - 14400000).toISOString(), description: 'ID market setup completed', type: 'market' },
    { id: '5', timestamp: new Date(Date.now() - 18000000).toISOString(), description: 'Campaign "Sleep Week" paused', type: 'marketing' },
    { id: '6', timestamp: new Date(Date.now() - 21600000).toISOString(), description: 'Label review approved for PH', type: 'compliance' },
    { id: '7', timestamp: new Date(Date.now() - 25200000).toISOString(), description: 'Stock transfer initiated SG→ID', type: 'inventory' },
    { id: '8', timestamp: new Date(Date.now() - 28800000).toISOString(), description: 'Guardian partnership activated', type: 'channel' },
    { id: '9', timestamp: new Date(Date.now() - 32400000).toISOString(), description: 'Forecast revised for Q1', type: 'planning' },
    { id: '10', timestamp: new Date(Date.now() - 36000000).toISOString(), description: 'PDP health score improved to 87', type: 'marketing' },
  ],
  searchOpen: false,
  engagements: [
    {
      id: 'eng-001',
      title: 'WB Indonesia Market Entry',
      market: 'Indonesia',
      category: 'Wellness',
      status: 'Active',
      currentStage: 'Access',
      sgOpsLead: 'Anika',
      brandExec: 'Kiran',
      regLead: 'Meera',
      financeContact: 'Ravi',
      clientName: 'Kalbe Distribution',
      serviceComponents: [
        { id: 'reg', name: 'Regulatory & Compliance Management', enabled: true },
        { id: 'pms', name: 'PMS', enabled: true },
        { id: 'renewals', name: 'Renewals', enabled: false },
        { id: 'docs', name: 'Documentation Maintenance', enabled: true },
      ],
      startDate: '2025-10-01',
      targetCompletion: '2026-03-31',
      lastUpdated: new Date(Date.now() - 3600000).toISOString(),
      strategyNotes: 'ID wellness market shows strong growth. TAM $420M with 18% YoY growth.',
      strategyFiles: [],
      accessWorkplan: 'BPOM registration complete. Kalbe partnership active. Shopee channel live.',
      developmentNotes: '',
      linkedSKUs: ['WB-C500', 'WB-MultiV'],
      decisionLog: [
        {
          id: 'dec-001',
          timestamp: new Date(Date.now() - 86400000).toISOString(),
          user: 'Kiran',
          role: 'Brand Exec',
          description: 'Approved ID market entry strategy',
          actionType: 'approval'
        }
      ],
      accessApproved: false,
      developmentApproved: false,
    }
  ],
  
  setCurrentUser: (user) => set({ currentUser: user }),
  setCurrentBrand: (brand) => set({ currentBrand: brand }),
  setCurrentMarket: (market) => set({ currentMarket: market }),
  approveItem: (id) => set((state) => ({
    approvals: state.approvals.map(a => a.id === id ? { ...a, status: 'approved' as const } : a),
    activities: [
      { id: `activity-${Date.now()}`, timestamp: new Date().toISOString(), description: `Approved: ${state.approvals.find(a => a.id === id)?.title}`, type: 'approval' },
      ...state.activities
    ]
  })),
  deferItem: (id) => set((state) => ({
    approvals: state.approvals.map(a => a.id === id ? { ...a, status: 'deferred' as const } : a)
  })),
  addActivity: (activity) => set((state) => ({
    activities: [activity, ...state.activities].slice(0, 50)
  })),
  toggleSearch: () => set((state) => ({ searchOpen: !state.searchOpen })),
  addEngagement: (engagement) => set((state) => ({
    engagements: [...state.engagements, engagement],
    activities: [
      { 
        id: `activity-${Date.now()}`, 
        timestamp: new Date().toISOString(), 
        description: `New engagement created: ${engagement.title}`, 
        type: 'engagement' 
      },
      ...state.activities
    ]
  })),
  updateEngagement: (id, updates) => set((state) => ({
    engagements: state.engagements.map(e => e.id === id ? { ...e, ...updates, lastUpdated: new Date().toISOString() } : e)
  })),
  addDecisionLogEntry: (engagementId, entry) => set((state) => ({
    engagements: state.engagements.map(e => 
      e.id === engagementId 
        ? { ...e, decisionLog: [...e.decisionLog, entry], lastUpdated: new Date().toISOString() }
        : e
    )
  })),
  linkSKUsToEngagement: (engagementId, skuIds) => set((state) => ({
    engagements: state.engagements.map(e =>
      e.id === engagementId
        ? { ...e, linkedSKUs: [...new Set([...e.linkedSKUs, ...skuIds])], lastUpdated: new Date().toISOString() }
        : e
    )
  })),
  unlinkSKUFromEngagement: (engagementId, skuId) => set((state) => ({
    engagements: state.engagements.map(e =>
      e.id === engagementId
        ? { ...e, linkedSKUs: e.linkedSKUs.filter(id => id !== skuId), lastUpdated: new Date().toISOString() }
        : e
    )
  })),
}));

export const mockUsers: User[] = [
  { id: 'kiran', name: 'Kiran', role: 'Brand Exec' },
  { id: 'anika', name: 'Anika', role: 'SG Ops' },
  { id: 'ravi', name: 'Ravi', role: 'Finance' },
  { id: 'meera', name: 'Meera', role: 'Reg Lead' },
  { id: 'viewer', name: 'Viewer', role: 'Viewer' },
];

export const brands: Brand[] = [
  { id: 'wb', name: 'Wellbene Global' },
  { id: 'ff', name: 'Face Facts' },
];

export const markets: Market[] = [
  { id: 'id', name: 'Indonesia', code: 'ID' },
  { id: 'sg', name: 'Singapore', code: 'SG' },
  { id: 'ph', name: 'Philippines', code: 'PH' },
];
