import {
  AppWindow,
  Bot,
  Building2,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Globe,
  Handshake,
  Layers,
  Megaphone,
  Package,
  Palette,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Users,
  Workflow,
  Zap,
} from 'lucide-react'

const iconMap = {
  Globe,
  AppWindow,
  Smartphone,
  Palette,
  Bot,
  Building2,
  Cloud,
  Code2,
  Megaphone,
  Package,
  ShoppingBag,
  Workflow,
  Layers,
  Sparkles,
  Zap,
  ShieldCheck,
  Users,
  Cpu,
  Compass,
  Handshake,
}

export default function IconResolver({ name, className = 'w-6 h-6' }) {
  const IconComponent = iconMap[name] || Sparkles
  return <IconComponent className={className} aria-hidden="true" />
}
