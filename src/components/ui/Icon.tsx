import { Platform, View } from 'react-native';
import {
  ArrowRight, ArrowUpDown, Award, Bell, BellOff, Briefcase, Calendar, Camera, Check, CheckCheck,
  ChevronLeft, ChevronRight, CircleAlert, CircleCheck, CircleHelp, Clock, Eye, EyeOff, Flame,
  Globe, GraduationCap, Heart, House, IdCard, Info, Keyboard, LayoutGrid, Lock, LogOut, Mail,
  MapPin, Megaphone, Moon, Newspaper, Rocket, ScanLine, Search, Send, Settings, Share2, Star,
  Undo2, User, Wallet, X, Zap,
} from 'lucide-react-native';

import { withTokenColor } from '@/components/ui/withTokenColor';

const ICONS = {
  'arrow-right': ArrowRight, alert: CircleAlert, award: Award, bell: Bell, 'bell-off': BellOff,
  briefcase: Briefcase, calendar: Calendar, camera: Camera, check: Check, 'check-all': CheckCheck,
  'chevron-left': ChevronLeft, 'chevron-right': ChevronRight, 'circle-check': CircleCheck,
  clock: Clock, eye: Eye, 'eye-off': EyeOff, flame: Flame, globe: Globe, graduation: GraduationCap,
  grid: LayoutGrid, heart: Heart, help: CircleHelp, home: House, 'id-card': IdCard, info: Info,
  keyboard: Keyboard, lock: Lock, 'log-out': LogOut, mail: Mail, 'map-pin': MapPin,
  megaphone: Megaphone, moon: Moon, news: Newspaper, rocket: Rocket, scan: ScanLine,
  search: Search, send: Send, settings: Settings, share: Share2, sort: ArrowUpDown, star: Star,
  undo: Undo2, user: User, wallet: Wallet, x: X, zap: Zap,
} as const;

export type IconName = keyof typeof ICONS;

interface IconProps {
  name: IconName;
  size?: number;
  strokeWidth?: number;
  /** Залить контур тем же цветом (избранное, звёзды оценки). */
  filled?: boolean;
  /** Цвет задаётся классом text-*: NativeWind превращает его в prop color. */
  className?: string;
  color?: string;
}

function BaseIcon({ name, size = 24, strokeWidth = 1.7, filled, className, color }: IconProps) {
  const LucideIcon = ICONS[name];
  const icon = (
    <LucideIcon
      size={size}
      strokeWidth={strokeWidth}
      color={color}
      fill={filled ? (color ?? 'currentColor') : 'none'}
    />
  );
  // В браузере SVG берёт currentColor от обёртки, на телефоне цвет приходит в color.
  return Platform.OS === 'web' ? <View className={className}>{icon}</View> : icon;
}

export const Icon = withTokenColor(BaseIcon);
