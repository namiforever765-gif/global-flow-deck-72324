// Seeded mock data for ScaleGlobal Hub

export interface SKU {
  id: string;
  name: string;
  category: string;
  brand: string;
  variant?: string;
  status: 'Strategy-fit' | 'Access-ready' | 'Live' | 'Pending';
  readinessScore: number;
  markets: string[];
  linkedEngagements?: string[];
}

export interface Channel {
  id: string;
  name: string;
  type: 'Retail' | 'Marketplace' | 'Wholesale/Rx';
  markets: string[];
  introAvailable: boolean;
  status: 'Live' | 'Pending' | 'Blocked';
  tradeTerms: string;
}

export interface Partner {
  id: string;
  name: string;
  type: string;
  markets: string[];
  capabilities: string[];
  status: 'Onboarded' | 'Candidate' | 'Active';
}

export interface Campaign {
  id: string;
  name: string;
  platform: string;
  market: string;
  spend: number;
  sales: number;
  roas: number;
  tacos: number;
  cpa: number;
  status: 'Active' | 'Paused' | 'Completed';
}

export interface PricingWaterfall {
  sku: string;
  exWorks: number;
  freight: number;
  duty: number;
  landed: number;
  trade: number;
  net: number;
  rsp: {
    id: string;
    sg: string;
    ph: string;
  };
  gm: number;
}

export interface InventoryItem {
  sku: string;
  market: string;
  warehouse: string;
  onHand: number;
  velocity: number;
  cover: number;
  risk: string;
}

export const skus: SKU[] = [
  { id: 'WB-C500', name: 'Vitamin C 500mg', category: 'Supplements', brand: 'Wellbene Global', variant: '60 capsules', status: 'Live', readinessScore: 92, markets: ['ID', 'SG', 'PH'], linkedEngagements: ['eng-001'] },
  { id: 'WB-SleepG', name: 'Sleep Gummies', category: 'Supplements', brand: 'Wellbene Global', variant: '30 gummies', status: 'Live', readinessScore: 88, markets: ['ID', 'SG'], linkedEngagements: [] },
  { id: 'WB-CollagenS', name: 'Collagen Serum', category: 'Beauty', brand: 'Wellbene Global', variant: '30ml', status: 'Access-ready', readinessScore: 76, markets: ['SG', 'PH'], linkedEngagements: [] },
  { id: 'WB-DermaS', name: 'Derma Shield SPF50', category: 'Beauty', brand: 'Wellbene Global', variant: '50ml', status: 'Live', readinessScore: 94, markets: ['ID', 'SG', 'PH'], linkedEngagements: [] },
  { id: 'WB-Probiotic', name: 'Probiotic Complex', category: 'Supplements', brand: 'Wellbene Global', variant: '30 capsules', status: 'Strategy-fit', readinessScore: 45, markets: [], linkedEngagements: [] },
  { id: 'WB-MultiV', name: 'Multivitamin Plus', category: 'Supplements', brand: 'Wellbene Global', variant: '90 tablets', status: 'Live', readinessScore: 90, markets: ['ID', 'SG'], linkedEngagements: ['eng-001'] },
  { id: 'WB-OmegaD', name: 'Omega-3 Deep Sea', category: 'Supplements', brand: 'Wellbene Global', variant: '60 softgels', status: 'Pending', readinessScore: 68, markets: ['ID'], linkedEngagements: [] },
  { id: 'WB-ZincB', name: 'Zinc Boost', category: 'Supplements', brand: 'Wellbene Global', variant: '100 tablets', status: 'Live', readinessScore: 85, markets: ['SG', 'PH'], linkedEngagements: [] },
];

export const channels: Channel[] = [
  { id: 'watsons', name: 'Watsons', type: 'Retail', markets: ['SG', 'MY', 'PH'], introAvailable: true, status: 'Live', tradeTerms: '35% off RSP + 5% promo fund' },
  { id: 'guardian', name: 'Guardian', type: 'Retail', markets: ['SG', 'MY'], introAvailable: true, status: 'Live', tradeTerms: '38% off RSP' },
  { id: 'kimia-farma', name: 'Kimia Farma', type: 'Retail', markets: ['ID'], introAvailable: false, status: 'Pending', tradeTerms: 'Under negotiation' },
  { id: 'shopee', name: 'Shopee', type: 'Marketplace', markets: ['ID', 'SG', 'MY', 'PH', 'TH'], introAvailable: true, status: 'Live', tradeTerms: '5% commission + 3% payment' },
  { id: 'lazada', name: 'Lazada', type: 'Marketplace', markets: ['ID', 'SG', 'MY', 'PH', 'TH'], introAvailable: true, status: 'Live', tradeTerms: '4% commission + 3% payment' },
  { id: 'amazon-sg', name: 'Amazon SG', type: 'Marketplace', markets: ['SG'], introAvailable: true, status: 'Live', tradeTerms: '15% referral fee' },
  { id: 'metro-pharma', name: 'Metro Pharma', type: 'Wholesale/Rx', markets: ['PH'], introAvailable: true, status: 'Pending', tradeTerms: '40% off RSP' },
  { id: 'kalbe', name: 'Kalbe Distribution', type: 'Wholesale/Rx', markets: ['ID'], introAvailable: false, status: 'Live', tradeTerms: '42% off RSP + 3% marketing fund' },
];

export const partners: Partner[] = [
  { id: 'kalbe-dist', name: 'Kalbe Distribution', type: 'Distributor', markets: ['ID'], capabilities: ['Health', 'Beauty', 'Fast dispatch'], status: 'Onboarded' },
  { id: 'ninjavan', name: 'NinjaVan', type: '3PL', markets: ['SG', 'MY', 'PH', 'ID'], capabilities: ['Same-day', 'COD', 'Tracking'], status: 'Onboarded' },
  { id: 'metro-pharma', name: 'Metro Pharma', type: 'Wholesale/Rx', markets: ['PH'], capabilities: ['Pharmacy network', 'Rx distribution'], status: 'Candidate' },
  { id: 'sgv-indonesia', name: 'SGV Indonesia', type: 'IOR', markets: ['ID'], capabilities: ['Tax compliance', 'Import licensing'], status: 'Onboarded' },
  { id: 'regnova', name: 'RegNova ID', type: 'MAH/Reg Agent', markets: ['ID'], capabilities: ['BPOM registration', 'Label review'], status: 'Onboarded' },
];

export const campaigns: Campaign[] = [
  { id: 'camp-1', name: 'Vitamin C Awareness', platform: 'Meta', market: 'ID', spend: 12500, sales: 48200, roas: 3.86, tacos: 25.9, cpa: 8.3, status: 'Active' },
  { id: 'camp-2', name: 'Sleep Week Promo', platform: 'Google', market: 'SG', spend: 8900, sales: 31200, roas: 3.51, tacos: 28.5, cpa: 12.1, status: 'Paused' },
  { id: 'camp-3', name: 'Collagen Launch', platform: 'TikTok', market: 'PH', spend: 15200, sales: 68400, roas: 4.50, tacos: 22.2, cpa: 6.8, status: 'Active' },
  { id: 'camp-4', name: 'Multivitamin Retargeting', platform: 'Shopee Ads', market: 'ID', spend: 5600, sales: 18900, roas: 3.38, tacos: 29.6, cpa: 9.4, status: 'Active' },
  { id: 'camp-5', name: 'SPF50 Summer', platform: 'Meta', market: 'SG', spend: 11300, sales: 52100, roas: 4.61, tacos: 21.7, cpa: 7.2, status: 'Active' },
  { id: 'camp-6', name: 'Bundle Promotion', platform: 'Lazada Ads', market: 'PH', spend: 4200, sales: 12800, roas: 3.05, tacos: 32.8, cpa: 14.5, status: 'Completed' },
];

export const pricingData: PricingWaterfall[] = [
  {
    sku: 'WB-C500',
    exWorks: 2.10,
    freight: 0.25,
    duty: 0.32,
    landed: 2.67,
    trade: 1.28,
    net: 1.39,
    rsp: { id: 'IDR 69,000', sg: 'SGD 9.90', ph: 'PHP 199' },
    gm: 47.8
  },
  {
    sku: 'WB-SleepG',
    exWorks: 3.45,
    freight: 0.30,
    duty: 0.48,
    landed: 4.23,
    trade: 2.18,
    net: 2.05,
    rsp: { id: 'IDR 112,000', sg: 'SGD 15.90', ph: 'PHP 329' },
    gm: 48.5
  },
];

export const inventoryData: InventoryItem[] = [
  { sku: 'WB-C500', market: 'ID', warehouse: 'Kalbe Dist.', onHand: 1240, velocity: 80, cover: 15, risk: 'Low' },
  { sku: 'WB-C500', market: 'SG', warehouse: 'IOR SGV', onHand: 420, velocity: 52, cover: 8, risk: 'Medium' },
  { sku: 'WB-SleepG', market: 'ID', warehouse: 'Kalbe Dist.', onHand: 890, velocity: 45, cover: 20, risk: 'Low' },
  { sku: 'WB-DermaS', market: 'PH', warehouse: 'Metro Pharma', onHand: 320, velocity: 68, cover: 5, risk: 'High' },
  { sku: 'WB-MultiV', market: 'SG', warehouse: 'IOR SGV', onHand: 1850, velocity: 38, cover: 49, risk: 'Excess' },
];
