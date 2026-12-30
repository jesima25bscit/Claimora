import {
  Home,
  LayoutDashboard,
  Scale,
  ShieldCheck,
  Compass,
  AlertTriangle,
  MessageSquareWarning,
  FileText,
  BookOpen,
  GraduationCap,
  Lightbulb,
  Bookmark,
  Bell,
  HelpCircle,
  PhoneCall,
  UserCircle2,
} from 'lucide-react';

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Home & Dashboard', icon: LayoutDashboard },
  { id: 'laws', label: 'Legal Awareness', icon: Scale },
  { id: 'articles', label: 'Legal Articles', icon: GraduationCap },
  { id: 'rights', label: 'Rights & Duties', icon: ShieldCheck },
  { id: 'guidance', label: 'Complaint Form & Guide', icon: Compass },
  { id: 'categories', label: 'Complaint Categories', icon: AlertTriangle },
  { id: 'documents', label: 'Legal Documents', icon: FileText },
  { id: 'definitions', label: 'Legal Terms', icon: BookOpen },
  { id: 'decisions', label: 'Informed Decisions', icon: Lightbulb },
  { id: 'saved', label: 'History & Saved', icon: Bookmark },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'faq', label: 'FAQs', icon: HelpCircle },
  { id: 'support', label: 'Help & Support', icon: PhoneCall },
  { id: 'account', label: 'Account / Login', icon: UserCircle2 },
];

export const SIMPLE_NAV_ITEMS = [
  {
    id: 'dashboard',
    label: 'Home',
    icon: Home,
    description: 'Return to the welcome overview, quick actions, and your progress.',
  },
  {
    id: 'rights',
    label: 'Legal Rights',
    icon: ShieldCheck,
    description: 'Understand your consumer and citizen rights and duties.',
  },
  {
    id: 'categories',
    label: 'Complaints',
    icon: MessageSquareWarning,
    description: 'Find your complaint type, warning signs, and remedies.',
  },
  {
    id: 'guidance',
    label: 'Guidance',
    icon: Compass,
    description: 'Follow step-by-step guidance and prepare your complaint.',
  },
  {
    id: 'account',
    label: 'Profile',
    icon: UserCircle2,
    description: 'View your profile, sign in, or manage your local account.',
  },
];

export const MOBILE_BOTTOM_NAV = SIMPLE_NAV_ITEMS;
