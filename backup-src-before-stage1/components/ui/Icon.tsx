import { Platform, View } from 'react-native';
import {
  ArrowRight, Award, Bell, BellOff, Briefcase, Calendar, Check, CheckCheck, ChevronRight,
  CircleCheck, CircleHelp, CreditCard, Download, Eye, FileText, Flame, Globe, GraduationCap,
  Heart, House, Image, Info, LayoutGrid, Lock, LogOut, Map, MapPin, Megaphone, MessageCircle,
  Moon, Newspaper, Pencil, Rocket, ScanLine, Search, Send, Settings, Share2, ShoppingBag,
  SlidersHorizontal, Star, User, Users, Wallet, X, Zap,
} from 'lucide-react-native';

import { withTokenColor } from '@/components/ui/withTokenColor';

const ICONS = {
  'arrow-right': ArrowRight, award: Award, bell: Bell, 'bell-off': BellOff,
  briefcase: Briefcase, calendar: Calendar, check: Check, 'check-all': CheckCheck,
  'chevron-right': ChevronRight, 'circle-check': CircleCheck, help: CircleHelp,
  'credit-card': CreditCard, download: Download, eye: Eye, 'file-text': FileText, flame: Flame,
  globe: Globe, graduation: GraduationCap, heart: Heart, home: House, image: Image, info: Info,
  grid: LayoutGrid, lock: Lock, 'log-out': LogOut, map: Map, 'map-pin': MapPin,
  megaphone: Megaphone, message: MessageCircle, moon: Moon, news: Newspaper, pencil: Pencil,
  rocket: Rocket, scan: ScanLine, search: Search, send: Send, settings: Settings, share: Share2,
  'shopping-bag': ShoppingBag, sliders: SlidersHorizontal, star: Star, user: User, users: Users,
  wallet: Wallet, x: X, zap: Zap,
} as const;

export type IconName = keyof typeof ICONS;

interface IconProps {
  name: IconName;
  size?: number;
  strokeWidth?: number;
  /** Цвет задаётся классом text-*: NativeWind превращает его в prop color. */
  className?: string;
  color?: string;
}

function BaseIcon({ name, size = 24, strokeWidth = 1.7, className, color }: IconProps) {
  const LucideIcon = ICONS[name];
  const icon = <LucideIcon size={size} strokeWidth={strokeWidth} color={color} />;
  // В браузере SVG берёт currentColor от обёртки, на телефоне цвет приходит в color.
  return Platform.OS === 'web' ? <View className={className}>{icon}</View> : icon;
}

export const Icon = withTokenColor(BaseIcon);
