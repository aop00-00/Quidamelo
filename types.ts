export interface StorageItem {
  id: string;
  label: string;
  icon: string;
  sizeScore: number;
}

export interface PricingTier {
  title: string;
  subtitle: string;
  price: string;
  icon: string;
  features: string[];
  recommended?: boolean;
  bestValue?: boolean;
}