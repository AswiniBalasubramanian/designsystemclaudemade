import { cn } from '@/lib/utils'
import type { SidebarGroup } from '@/lib/sections'
import {
  Palette, Type, Ruler, Star, MousePointer, TextCursorInput,
  Layout, Table2, Bell, Layers, SquareStack, ChevronLeft, ChevronRight,
  MessageSquare, Zap, Send, ThumbsUp, BookOpen, Cpu, GitCompare, SlidersHorizontal,
  LayoutDashboard, Building2, FolderKanban,
} from 'lucide-react'

const iconMap: Record<string, React.ReactNode> = {
  'palette':           <Palette size={16} />,
  'type':              <Type size={16} />,
  'ruler':             <Ruler size={16} />,
  'star':              <Star size={16} />,
  'mouse-pointer':     <MousePointer size={16} />,
  'text-cursor-input': <TextCursorInput size={16} />,
  'layout':            <Layout size={16} />,
  'table-2':           <Table2 size={16} />,
  'bell':              <Bell size={16} />,
  'layers':            <Layers size={16} />,
  'square-stack':      <SquareStack size={16} />,
  // AI Patterns
  'message-square':     <MessageSquare size={16} />,
  'zap':                <Zap size={16} />,
  'send':               <Send size={16} />,
  'thumbs-up':          <ThumbsUp size={16} />,
  'book-open':          <BookOpen size={16} />,
  'cpu':                <Cpu size={16} />,
  'git-compare':        <GitCompare size={16} />,
  'sliders-horizontal': <SlidersHorizontal size={16} />,
  // Pages
  'layout-dashboard':   <LayoutDashboard size={16} />,
  'building-2':         <Building2 size={16} />,
  'folder-kanban':      <FolderKanban size={16} />,
}

interface SidebarProps {
  sections: SidebarGroup[]
  activeId: string
  onNavigate: (id: string) => void
  collapsed: boolean
  onToggleCollapse: () => void
}

export function Sidebar({ sections, activeId, onNavigate, collapsed, onToggleCollapse }: SidebarProps) {
  return (
    <aside
      className={cn(
        'relative flex flex-col flex-shrink-0 bg-notion-bg-secondary dark:bg-dark-bg-secondary border-r border-notion-border dark:border-dark-border h-screen sticky top-0 overflow-y-auto transition-all duration-200',
        collapsed ? 'w-[60px]' : 'w-[240px]'
      )}
    >
      {/* Collapse toggle */}
      <button
        onClick={onToggleCollapse}
        className="absolute -right-3 top-[70px] z-10 w-6 h-6 bg-white dark:bg-dark-bg border border-notion-border dark:border-dark-border rounded-full flex items-center justify-center text-notion-text-secondary dark:text-dark-text-secondary hover:bg-notion-bg-hover dark:hover:bg-dark-bg-hover transition-colors shadow-sm"
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>

      <nav className="flex-1 py-4 overflow-hidden">
        {sections.map(section => (
          <div key={section.group} className="mb-2">
            {!collapsed && (
              <div className="px-4 py-1.5 text-xs font-semibold text-notion-text-tertiary dark:text-dark-text-tertiary uppercase tracking-wider">
                {section.group}
              </div>
            )}
            {section.items.map(item => {
              const isActive = item.id === activeId
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  title={collapsed ? item.label : undefined}
                  className={cn(
                    'flex items-center gap-2.5 w-full text-sm transition-colors duration-100 rounded-sm mx-1',
                    collapsed ? 'justify-center px-2 py-2.5' : 'px-3 py-1.5',
                    isActive
                      ? 'bg-notion-bg-selected dark:bg-dark-bg-selected text-notion-text dark:text-dark-text font-medium'
                      : 'text-notion-text-secondary dark:text-dark-text-secondary hover:bg-notion-bg-hover dark:hover:bg-dark-bg-hover hover:text-notion-text dark:hover:text-dark-text'
                  )}
                >
                  <span className="flex-shrink-0">{iconMap[item.icon]}</span>
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </button>
              )
            })}
          </div>
        ))}
      </nav>

      {!collapsed && (
        <div className="px-4 py-3 border-t border-notion-border dark:border-dark-border">
          <p className="text-xs text-notion-text-tertiary dark:text-dark-text-tertiary">v1.0.0 · Notion DS</p>
        </div>
      )}
    </aside>
  )
}
