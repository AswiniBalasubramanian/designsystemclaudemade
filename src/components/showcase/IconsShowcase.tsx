import { useState } from 'react'
import {
  Home, Settings, User, Users, Search, Bell, Mail, Calendar, File, Folder,
  ChevronDown, ChevronRight, ChevronLeft, ChevronUp, ArrowRight, ArrowLeft,
  Plus, Minus, X, Check, Edit, Trash2, Copy, Download, Upload, Share2,
  Star, Heart, Bookmark, Flag, Tag, Lock, Unlock, Eye, EyeOff,
  Play, Pause, SkipForward, Volume2, Maximize, Minimize,
  BarChart2, PieChart, TrendingUp, TrendingDown, Activity, Zap,
  Database, Server, Globe, Wifi, Shield, Key, AlertCircle, Info,
  Package, Layers, Layout, Grid, List, Table2, Filter, SortAsc,
  Clock, Timer, RefreshCw, RotateCcw, Send, MessageSquare, Phone,
} from 'lucide-react'
import { PageHeader } from '@/components/layout/PageHeader'
import { Section } from './Section'
import { SearchInput } from '@/components/ui/SearchInput'

const ALL_ICONS = [
  { name: 'Home', Icon: Home }, { name: 'Settings', Icon: Settings },
  { name: 'User', Icon: User }, { name: 'Users', Icon: Users },
  { name: 'Search', Icon: Search }, { name: 'Bell', Icon: Bell },
  { name: 'Mail', Icon: Mail }, { name: 'Calendar', Icon: Calendar },
  { name: 'File', Icon: File }, { name: 'Folder', Icon: Folder },
  { name: 'ChevronDown', Icon: ChevronDown }, { name: 'ChevronRight', Icon: ChevronRight },
  { name: 'ChevronLeft', Icon: ChevronLeft }, { name: 'ChevronUp', Icon: ChevronUp },
  { name: 'ArrowRight', Icon: ArrowRight }, { name: 'ArrowLeft', Icon: ArrowLeft },
  { name: 'Plus', Icon: Plus }, { name: 'Minus', Icon: Minus },
  { name: 'X', Icon: X }, { name: 'Check', Icon: Check },
  { name: 'Edit', Icon: Edit }, { name: 'Trash2', Icon: Trash2 },
  { name: 'Copy', Icon: Copy }, { name: 'Download', Icon: Download },
  { name: 'Upload', Icon: Upload }, { name: 'Share2', Icon: Share2 },
  { name: 'Star', Icon: Star }, { name: 'Heart', Icon: Heart },
  { name: 'Bookmark', Icon: Bookmark }, { name: 'Flag', Icon: Flag },
  { name: 'Tag', Icon: Tag }, { name: 'Lock', Icon: Lock },
  { name: 'Unlock', Icon: Unlock }, { name: 'Eye', Icon: Eye },
  { name: 'EyeOff', Icon: EyeOff }, { name: 'Play', Icon: Play },
  { name: 'Pause', Icon: Pause }, { name: 'SkipForward', Icon: SkipForward },
  { name: 'Volume2', Icon: Volume2 }, { name: 'Maximize', Icon: Maximize },
  { name: 'BarChart2', Icon: BarChart2 }, { name: 'PieChart', Icon: PieChart },
  { name: 'TrendingUp', Icon: TrendingUp }, { name: 'TrendingDown', Icon: TrendingDown },
  { name: 'Activity', Icon: Activity }, { name: 'Zap', Icon: Zap },
  { name: 'Database', Icon: Database }, { name: 'Server', Icon: Server },
  { name: 'Globe', Icon: Globe }, { name: 'Wifi', Icon: Wifi },
  { name: 'Shield', Icon: Shield }, { name: 'Key', Icon: Key },
  { name: 'AlertCircle', Icon: AlertCircle }, { name: 'Info', Icon: Info },
  { name: 'Package', Icon: Package }, { name: 'Layers', Icon: Layers },
  { name: 'Layout', Icon: Layout }, { name: 'Grid', Icon: Grid },
  { name: 'List', Icon: List }, { name: 'Table2', Icon: Table2 },
  { name: 'Filter', Icon: Filter }, { name: 'SortAsc', Icon: SortAsc },
  { name: 'Clock', Icon: Clock }, { name: 'Timer', Icon: Timer },
  { name: 'RefreshCw', Icon: RefreshCw }, { name: 'RotateCcw', Icon: RotateCcw },
  { name: 'Send', Icon: Send }, { name: 'MessageSquare', Icon: MessageSquare },
  { name: 'Phone', Icon: Phone }, { name: 'Minimize', Icon: Minimize },
]

export default function IconsShowcase() {
  const [search, setSearch] = useState('')
  const [copied, setCopied] = useState('')

  const filtered = ALL_ICONS.filter(i => i.name.toLowerCase().includes(search.toLowerCase()))

  const handleCopy = async (name: string) => {
    await navigator.clipboard.writeText(name)
    setCopied(name)
    setTimeout(() => setCopied(''), 1500)
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="Icons"
        description="Icons from lucide-react. Click any icon to copy its component name."
      />

      <SearchInput
        placeholder="Search icons..."
        value={search}
        onChange={setSearch}
        className="max-w-xs"
      />

      <Section title={`${filtered.length} icons`}>
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
          {filtered.map(({ name, Icon }) => (
            <button
              key={name}
              onClick={() => handleCopy(name)}
              title={name}
              className="flex flex-col items-center gap-1.5 p-3 border border-notion-border dark:border-dark-border rounded-md hover:bg-notion-bg-hover dark:hover:bg-dark-bg-hover hover:border-notion-border-dark dark:hover:border-dark-border-dark transition-colors group"
            >
              <Icon size={20} className="text-notion-text-secondary dark:text-dark-text-secondary group-hover:text-notion-text dark:group-hover:text-dark-text transition-colors" />
              <span className="text-xs text-notion-text-tertiary dark:text-dark-text-tertiary truncate w-full text-center">
                {copied === name ? '✓' : name}
              </span>
            </button>
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-notion-text-secondary dark:text-dark-text-secondary text-sm">
            No icons matching "{search}"
          </div>
        )}
      </Section>
    </div>
  )
}
