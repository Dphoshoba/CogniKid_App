export interface User {
  id: string;
  name: string;
  email: string;
  isPremium: boolean;
  premiumExpiry?: Date;
  preferences: {
    theme: 'light' | 'dark';
    notifications: boolean;
  };
}

export interface UserSubscription {
  userId: string;
  isPremium: boolean;
  startDate: Date;
  endDate: Date | null;
  isActive: boolean;
}