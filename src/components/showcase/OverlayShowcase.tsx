import { useState } from 'react'
import { PageHeader } from '@/components/layout/PageHeader'
import { Section } from './Section'
import { ComponentDemo } from './ComponentDemo'
import { Modal } from '@/components/ui/Modal'
import { Tooltip } from '@/components/ui/Tooltip'
import { Popover } from '@/components/ui/Popover'
import { Dropdown } from '@/components/ui/Dropdown'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Edit, Trash2, Copy, Download, Share2, MoreHorizontal, Info } from 'lucide-react'

export default function OverlayShowcase() {
  const [modalSm, setModalSm] = useState(false)
  const [modalMd, setModalMd] = useState(false)
  const [modalLg, setModalLg] = useState(false)

  return (
    <div className="space-y-12">
      <PageHeader
        title="Overlays"
        description="Components that layer on top of page content: modals, tooltips, popovers, and dropdowns."
      />

      <Section title="Modals" description="Click to open modal dialogs of different sizes.">
        <ComponentDemo>
          <div className="flex gap-3 flex-wrap">
            <Button variant="secondary" onClick={() => setModalSm(true)}>Small Modal</Button>
            <Button variant="secondary" onClick={() => setModalMd(true)}>Medium Modal</Button>
            <Button variant="secondary" onClick={() => setModalLg(true)}>Large Modal</Button>
          </div>
        </ComponentDemo>

        <Modal open={modalSm} onClose={() => setModalSm(false)} size="sm">
          <Modal.Header onClose={() => setModalSm(false)}>Confirm Action</Modal.Header>
          <Modal.Body>
            <p className="text-sm text-notion-text-secondary dark:text-dark-text-secondary">
              Are you sure you want to delete this item? This action cannot be undone.
            </p>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="ghost" onClick={() => setModalSm(false)}>Cancel</Button>
            <Button variant="danger" onClick={() => setModalSm(false)}>Delete</Button>
          </Modal.Footer>
        </Modal>

        <Modal open={modalMd} onClose={() => setModalMd(false)} size="md">
          <Modal.Header onClose={() => setModalMd(false)}>Edit Profile</Modal.Header>
          <Modal.Body className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Input label="First name" defaultValue="Alice" />
              <Input label="Last name" defaultValue="Johnson" />
            </div>
            <Input label="Email" defaultValue="alice@company.com" />
          </Modal.Body>
          <Modal.Footer>
            <Button variant="ghost" onClick={() => setModalMd(false)}>Cancel</Button>
            <Button variant="primary" onClick={() => setModalMd(false)}>Save changes</Button>
          </Modal.Footer>
        </Modal>

        <Modal open={modalLg} onClose={() => setModalLg(false)} size="lg">
          <Modal.Header onClose={() => setModalLg(false)}>Invite Team Members</Modal.Header>
          <Modal.Body className="space-y-4">
            <p className="text-sm text-notion-text-secondary dark:text-dark-text-secondary">
              Invite colleagues to collaborate on this workspace. They'll receive an email invitation.
            </p>
            <Input label="Email addresses" placeholder="colleague@company.com, another@company.com" />
            <div className="p-4 bg-notion-bg-secondary dark:bg-dark-bg rounded-md text-sm text-notion-text-secondary dark:text-dark-text-secondary">
              💡 You can invite multiple people by separating email addresses with commas.
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="ghost" onClick={() => setModalLg(false)}>Cancel</Button>
            <Button variant="primary" onClick={() => setModalLg(false)}>Send invitations</Button>
          </Modal.Footer>
        </Modal>
      </Section>

      <Section title="Tooltips" description="Hover over the elements below.">
        <ComponentDemo>
          <div className="flex gap-6 flex-wrap">
            {(['top', 'bottom', 'left', 'right'] as const).map(placement => (
              <Tooltip key={placement} content={`Tooltip on ${placement}`} placement={placement}>
                <button className="px-3 py-1.5 text-sm border border-notion-border dark:border-dark-border rounded hover:bg-notion-bg-hover dark:hover:bg-dark-bg-hover text-notion-text dark:text-dark-text transition-colors">
                  {placement}
                </button>
              </Tooltip>
            ))}
            <Tooltip content={<span className="flex items-center gap-1"><Info size={12} /> This is a longer tooltip with more detail</span>}>
              <button className="px-3 py-1.5 text-sm border border-notion-border dark:border-dark-border rounded hover:bg-notion-bg-hover dark:hover:bg-dark-bg-hover text-notion-text dark:text-dark-text transition-colors">
                Rich content
              </button>
            </Tooltip>
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Popover" description="Click to open a floating panel.">
        <ComponentDemo>
          <Popover
            trigger={<Button variant="secondary">Open Popover</Button>}
            content={
              <div className="p-4 space-y-3">
                <div className="text-sm font-semibold text-notion-text dark:text-dark-text">Filter Options</div>
                <Input placeholder="Search..." />
                <div className="space-y-1 text-sm">
                  {['Last 7 days', 'Last 30 days', 'Last 90 days', 'Custom range'].map(opt => (
                    <button key={opt} className="w-full text-left px-2 py-1.5 rounded hover:bg-notion-bg-hover dark:hover:bg-dark-bg-hover text-notion-text dark:text-dark-text transition-colors">
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            }
          />
        </ComponentDemo>
      </Section>

      <Section title="Dropdown Menu" description="Click the trigger to open a context menu.">
        <ComponentDemo>
          <div className="flex gap-4">
            <Dropdown
              trigger={<Button variant="secondary">Actions</Button>}
              items={[
                { label: 'Edit', icon: <Edit size={14} />, shortcut: '⌘E', onClick: () => {} },
                { label: 'Duplicate', icon: <Copy size={14} />, shortcut: '⌘D', onClick: () => {} },
                { label: 'Download', icon: <Download size={14} />, onClick: () => {} },
                { label: 'Share', icon: <Share2 size={14} />, onClick: () => {} },
                { separator: true },
                { label: 'Delete', icon: <Trash2 size={14} />, variant: 'danger', shortcut: '⌫', onClick: () => {} },
              ]}
            />
            <Dropdown
              trigger={
                <button className="p-1.5 border border-notion-border dark:border-dark-border rounded hover:bg-notion-bg-hover dark:hover:bg-dark-bg-hover text-notion-text-secondary dark:text-dark-text-secondary transition-colors">
                  <MoreHorizontal size={16} />
                </button>
              }
              items={[
                { label: 'Edit', icon: <Edit size={14} />, onClick: () => {} },
                { label: 'Delete', icon: <Trash2 size={14} />, variant: 'danger', onClick: () => {} },
              ]}
              align="right"
              width={160}
            />
          </div>
        </ComponentDemo>
      </Section>
    </div>
  )
}
