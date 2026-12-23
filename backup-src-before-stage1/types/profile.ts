import type { IconName } from '@/components/ui/Icon';
import type { Category } from '@/constants/theme';

export interface ProfileUser {
  initials: string;
  name: string;
  status: string;
  city: string;
}

export interface ProfileStats {
  xp: number;
  level: number;
  xpProgressPercent: number;
  xpTarget: number;
  xpRemaining: number;
  coins: number;
}

export interface Quest {
  id: string;
  icon: IconName;
  category: Category;
  title: string;
  statusLabel: string;
  progressPercent: number;
  rewardXp: number;
  rewardCoins: number;
  completed: boolean;
}

export interface SettingsItem {
  id: string;
  icon: IconName;
  label: string;
  value?: string;
  danger?: boolean;
}
