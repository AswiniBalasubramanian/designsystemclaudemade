export interface SidebarItem {
  id: string
  label: string
  icon: string
}

export interface SidebarGroup {
  group: string
  items: SidebarItem[]
}

export const SECTIONS: SidebarGroup[] = [
  {
    group: 'Foundations',
    items: [
      { id: 'colors',     label: 'Colors',     icon: 'palette' },
      { id: 'typography', label: 'Typography', icon: 'type' },
      { id: 'spacing',    label: 'Spacing',    icon: 'ruler' },
      { id: 'icons',      label: 'Icons',      icon: 'star' },
    ],
  },
  {
    group: 'Components',
    items: [
      { id: 'buttons',    label: 'Buttons',      icon: 'mouse-pointer' },
      { id: 'inputs',     label: 'Inputs',       icon: 'text-cursor-input' },
      { id: 'navigation', label: 'Navigation',   icon: 'layout' },
      { id: 'data',       label: 'Data Display', icon: 'table-2' },
      { id: 'feedback',   label: 'Feedback',     icon: 'bell' },
      { id: 'overlays',   label: 'Overlays',     icon: 'layers' },
      { id: 'cards',      label: 'Cards',        icon: 'square-stack' },
    ],
  },
  {
    group: 'AI Patterns',
    items: [
      { id: 'ai-chat',      label: 'Chat Interface',     icon: 'message-square' },
      { id: 'ai-streaming', label: 'Streaming Text',     icon: 'zap' },
      { id: 'ai-prompt',    label: 'Prompt Input',       icon: 'send' },
      { id: 'ai-feedback',  label: 'Feedback & Actions', icon: 'thumbs-up' },
      { id: 'ai-sources',   label: 'Sources & Citations',icon: 'book-open' },
      { id: 'ai-states',    label: 'AI States',          icon: 'cpu' },
      { id: 'ai-diff',      label: 'Diff Viewer',        icon: 'git-compare' },
      { id: 'ai-controls',  label: 'Model Controls',     icon: 'sliders-horizontal' },
    ],
  },
  {
    group: 'Pages',
    items: [
      { id: 'dashboard',    label: 'Dashboard',   icon: 'layout-dashboard' },
      { id: 'cost-center', label: 'Cost Center',  icon: 'building-2' },
      { id: 'projects',    label: 'Projects',     icon: 'folder-kanban' },
    ],
  },
]
