import {
  LayoutDashboard,
  Scale,
  ShieldCheck,
  Compass,
  AlertTriangle,
  FileText,
  BookOpen,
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

export const MOBILE_BOTTOM_NAV = [
  { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
  { id: 'rights', label: 'Rights', icon: ShieldCheck },
  { id: 'guidance', label: 'Complaint', icon: Compass },
  { id: 'documents', label: 'Docs', icon: FileText },
  { id: 'saved', label: 'History', icon: Bookmark },
];
