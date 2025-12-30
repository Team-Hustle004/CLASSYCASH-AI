
import React from 'react';
import { 
  ShieldAlert, TrendingUp, Wallet, Zap, HandCoins, Receipt, GraduationCap, 
  Building2, PhoneMissed, Users, Home, CreditCard, ShoppingBag, Fingerprint, 
  Globe, LineChart, Mic, Gift, EyeOff, ShieldCheck, Bitcoin, CandlestickChart, 
  Gem, Landmark, PiggyBank, Scale, Heart, Plane, Key, History
} from 'lucide-react';
import { ModuleInfo } from './types';

export const MODULES: ModuleInfo[] = [
  { id: 'expense', title: 'Smart Expense Guardian', description: 'Auto-classify bank statements and predict patterns.', icon: 'Wallet', component: 'ExpenseGuardian', character: 'Guardian' },
  { id: 'credit', title: 'Credit Score Booster AI', description: '90-day roadmap to improve your credit health.', icon: 'Zap', component: 'CreditBooster', character: 'Booster' },
  { id: 'fraud', title: 'Fraud Detection System', description: 'Real-time transaction anomaly detection.', icon: 'ShieldAlert', component: 'FraudDetection', character: 'Shield' },
  { id: 'stock', title: 'Stock Sentiment AI', description: 'AI news and social sentiment for trading.', icon: 'TrendingUp', component: 'StockAnalyzer', character: 'Sensei' },
  { id: 'loan', title: 'AI Loan Predictor', description: 'Check eligibility and find your best bank match.', icon: 'HandCoins', component: 'LoanPredictor', character: 'Guardian' },
  { id: 'tax', title: 'AI Tax Saver Advisor', description: 'Optimize your 80C/80D savings and forecasts.', icon: 'Receipt', component: 'TaxAdvisor', character: 'Sensei' },
  { id: 'student', title: 'Student Finance Mentor', description: 'Gamified money discipline for students.', icon: 'GraduationCap', component: 'StudentMentor', character: 'Booster' },
  { id: 'business', title: 'Business Cashflow Predictor', description: 'P&L forecasts and inventory alerts.', icon: 'Building2', component: 'BusinessPredictor', character: 'Sensei' },
  { id: 'scam', title: 'Scam Call Analyzer', description: 'Detect fraud phrases in recordings instantly.', icon: 'PhoneMissed', component: 'ScamAnalyzer', character: 'Shield' },
  { id: 'family', title: 'Family Budget Planner', description: 'Collaborative goals and emergency tracking.', icon: 'Users', component: 'FamilyPlanner', character: 'Guardian' },
  { id: 'house', title: 'AI House Budget Simulator', description: 'Simulate rent, utilities, and future savings.', icon: 'Home', component: 'HouseSimulator', character: 'Sensei' },
  { id: 'emi', title: 'EMI Burden Optimizer', description: 'Restructure EMIs to free up monthly cash.', icon: 'CreditCard', component: 'EMIOptimizer', character: 'Booster' },
  { id: 'shopping', title: 'Smart Shopping Advisor', description: 'Spend-based saving suggestions for shopping.', icon: 'ShoppingBag', component: 'ShoppingAdvisor', character: 'Guardian' },
  { id: 'personality', title: 'Money Personality AI', description: 'Analyze if you are a Saver, Risk Taker or Balanced.', icon: 'Fingerprint', component: 'PersonalityAnalyzer', character: 'Sensei' },
  { id: 'currency', title: 'Global Currency Predictor', description: 'AI predicts INR vs USD vs BTC trends.', icon: 'Globe', component: 'CurrencyPredictor', character: 'Booster' },
  { id: 'wealth', title: 'Wealth Growth Simulator', description: 'Compound interest and market growth projections.', icon: 'LineChart', component: 'WealthGrowth', character: 'Sensei' },
  { id: 'voice', title: 'Voice Finance Assistant', description: 'Natural voice interaction in multiple languages.', icon: 'Mic', component: 'VoiceAssistant', character: 'Guardian' },
  { id: 'bank', title: 'Bank Offer AI', description: 'Personalized card and perk recommendations.', icon: 'Gift', component: 'BankOfferAI', character: 'Booster' },
  { id: 'dark', title: 'Dark Pattern Detector', description: 'Find hidden fees and misleading offers.', icon: 'EyeOff', component: 'DarkPattern', character: 'Shield' },
  { id: 'emergency', title: 'Emergency Financial Shield', description: 'Build a crisis-proof financial security plan.', icon: 'ShieldCheck', component: 'EmergencyShield', character: 'Shield' },
  { id: 'crypto', title: 'Crypto Alpha Pulse', description: 'Track whale movements and DeFi yields.', icon: 'Bitcoin', component: 'CryptoTracker', character: 'Booster' },
  { id: 'nft', title: 'NFT Value Appraiser', description: 'AI valuation of your digital art portfolio.', icon: 'Gem', component: 'NFTAppraiser', character: 'Sensei' },
  { id: 'esg', title: 'ESG Investment Filter', description: 'Find sustainable and ethical investment options.', icon: 'Heart', component: 'ESGFilter', character: 'Guardian' },
  { id: 'retirement', title: 'Freedom Calculator', description: 'Calculate your exact day of financial exit.', icon: 'Landmark', component: 'RetirementPlanner', character: 'Sensei' },
  { id: 'subs', title: 'Subscription Burner', description: 'AI detects and cancels unused monthly bills.', icon: 'History', component: 'SubscriptionBurner', character: 'Shield' },
  { id: 'inheritance', title: 'Legacy Planner AI', description: 'Smart digital will and estate management.', icon: 'Key', component: 'LegacyPlanner', character: 'Guardian' },
  { id: 'travel', title: 'Nomad Budgeter', description: 'Live anywhere. AI manages multi-currency travel.', icon: 'Plane', component: 'TravelBudget', character: 'Booster' },
  { id: 'charity', title: 'Impact Tracker', description: 'Optimize your donations for maximum social ROI.', icon: 'Heart', component: 'CharityTracker', character: 'Sensei' },
  { id: 'legal', title: 'Finance Legal Guard', description: 'AI scans contracts for predatory clauses.', icon: 'Scale', component: 'LegalGuard', character: 'Shield' },
  { id: 'pension', title: 'Pension Optimizer', description: 'Verify government scheme eligibility.', icon: 'PiggyBank', component: 'PensionOptimizer', character: 'Guardian' },
  { id: 'charts', title: 'Advanced Chart Engine', description: 'Professional grade technical analysis.', icon: 'CandlestickChart', component: 'ChartEngine', character: 'Sensei' }
];

export const getIcon = (name: string, className: string = "w-6 h-6") => {
  switch (name) {
    case 'Wallet': return <Wallet className={className} />;
    case 'Zap': return <Zap className={className} />;
    case 'ShieldAlert': return <ShieldAlert className={className} />;
    case 'TrendingUp': return <TrendingUp className={className} />;
    case 'HandCoins': return <HandCoins className={className} />;
    case 'Receipt': return <Receipt className={className} />;
    case 'GraduationCap': return <GraduationCap className={className} />;
    case 'Building2': return <Building2 className={className} />;
    case 'PhoneMissed': return <PhoneMissed className={className} />;
    case 'Users': return <Users className={className} />;
    case 'Home': return <Home className={className} />;
    case 'CreditCard': return <CreditCard className={className} />;
    case 'ShoppingBag': return <ShoppingBag className={className} />;
    case 'Fingerprint': return <Fingerprint className={className} />;
    case 'Globe': return <Globe className={className} />;
    case 'LineChart': return <LineChart className={className} />;
    case 'Mic': return <Mic className={className} />;
    case 'Gift': return <Gift className={className} />;
    case 'EyeOff': return <EyeOff className={className} />;
    case 'ShieldCheck': return <ShieldCheck className={className} />;
    case 'Bitcoin': return <Bitcoin className={className} />;
    case 'Gem': return <Gem className={className} />;
    case 'Heart': return <Heart className={className} />;
    case 'Landmark': return <Landmark className={className} />;
    case 'History': return <History className={className} />;
    case 'Key': return <Key className={className} />;
    case 'Plane': return <Plane className={className} />;
    case 'Scale': return <Scale className={className} />;
    case 'PiggyBank': return <PiggyBank className={className} />;
    case 'CandlestickChart': return <CandlestickChart className={className} />;
    default: return <Wallet className={className} />;
  }
};
