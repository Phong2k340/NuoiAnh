export type PaymentType = 'BANK' | 'E_WALLET' | 'CREDIT_CARD';

export interface PaymentMethod {
  id: string;
  type: PaymentType;
  providerName: string;
  accountNumber?: string;
  accountName?: string;
  logoUrl?: string; 
  qrUrl?: string;
  paymentLink?: string;
  color: string;
}

export interface CampaignGoal {
  targetAmount: number;
  currentAmount: number;
  currency: string;
}

export interface Story {
  text: string;
  imageUrl: string;
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface GeneratedReason {
  text: string;
  emoji: string;
}