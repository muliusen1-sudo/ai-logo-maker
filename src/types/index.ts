export interface Logo {
  id: string;
  imageUrl: string;
  style: string;
  prompt: string;
}

export interface GenerationRequest {
  brandName: string;
  industry: string;
  style: string;
}

export interface GenerationResult {
  logos: Logo[];
  generationId: string;
}

export interface User {
  id: string;
  email: string;
  plan: 'free' | 'pro';
  creditsRemaining: number;
}

export interface PricingPlan {
  name: string;
  price: number;
  period: 'month' | 'year';
  features: string[];
  highlighted?: boolean;
}

export const INDUSTRIES = [
  { value: 'technology', label: 'Technology', icon: '💻' },
  { value: 'restaurant', label: 'Restaurant', icon: '🍔' },
  { value: 'fashion', label: 'Fashion', icon: '👗' },
  { value: 'ecommerce', label: 'E-commerce', icon: '🛒' },
  { value: 'education', label: 'Education', icon: '📚' },
  { value: 'healthcare', label: 'Healthcare', icon: '⚕️' },
  { value: 'finance', label: 'Finance', icon: '💰' },
  { value: 'gaming', label: 'Gaming', icon: '🎮' },
  { value: 'music', label: 'Music', icon: '🎵' },
  { value: 'sports', label: 'Sports', icon: '⚽' },
  { value: 'travel', label: 'Travel', icon: '✈️' },
  { value: 'beauty', label: 'Beauty', icon: '💄' },
] as const;

export const STYLES = [
  { value: 'minimal', label: 'Minimal', description: 'Clean and simple' },
  { value: 'modern', label: 'Modern', description: 'Sleek and contemporary' },
  { value: 'classic', label: 'Classic', description: 'Timeless and elegant' },
  { value: 'playful', label: 'Playful', description: 'Fun and creative' },
  { value: 'luxury', label: 'Luxury', description: 'Premium and sophisticated' },
  { value: 'bold', label: 'Bold', description: 'Strong and impactful' },
] as const;

export type Industry = typeof INDUSTRIES[number]['value'];
export type Style = typeof STYLES[number]['value'];
