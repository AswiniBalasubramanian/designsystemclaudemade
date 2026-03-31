import { useState } from 'react'
import { PageHeader } from '@/components/layout/PageHeader'
import { Section } from './Section'
import { ComponentDemo } from './ComponentDemo'
import { Table } from '@/components/ui/Table'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { SearchInput } from '@/components/ui/SearchInput'

interface Member {
  name: string
  email: string
  role: string
  status: string
  joined: string
  [key: string]: unknown
}

const MEMBERS: Member[] = [
  { name: 'Alice Johnson',  email: 'alice@acme.com',  role: 'Admin',    status: 'active',   joined: '2024-01-15' },
  { name: 'Bob Smith',      email: 'bob@acme.com',    role: 'Member',   status: 'active',   joined: '2024-02-20' },
  { name: 'Carol Williams', email: 'carol@acme.com',  role: 'Admin',    status: 'inactive', joined: '2023-11-01' },
  { name: 'David Brown',    email: 'david@acme.com',  role: 'Viewer',   status: 'pending',  joined: '2024-03-10' },
  { name: 'Eve Davis',      email: 'eve@acme.com',    role: 'Member',   status: 'active',   joined: '2024-01-28' },
  { name: 'Frank Miller',   email: 'frank@acme.com',  role: 'Member',   status: 'active',   joined: '2024-04-05' },
  { name: 'Grace Wilson',   email: 'grace@acme.com',  role: 'Viewer',   status: 'inactive', joined: '2023-12-14' },
  { name: 'Hank Taylor',    email: 'hank@acme.com',   role: 'Member',   status: 'active',   joined: '2024-02-07' },
  { name: 'Ivy Anderson',   email: 'ivy@acme.com',    role: 'Admin',    status: 'active',   joined: '2024-03-22' },
  { name: 'Jack Thomas',    email: 'jack@acme.com',   role: 'Viewer',   status: 'pending',  joined: '2024-04-18' },
  { name: 'Karen Jackson',  email: 'karen@acme.com',  role: 'Member',   status: 'active',   joined: '2024-01-09' },
  { name: 'Liam Harris',    email: 'liam@acme.com',   role: 'Member',   status: 'inactive', joined: '2023-10-30' },
]

const statusVariant: Record<string, 'success' | 'default' | 'warning'> = {
  active:   'success',
  inactive: 'default',
  pending:  'warning',
}

export default function DataShowcase() {
  const [filter, setFilter] = useState('')

  return (
    <div className="space-y-12">
      <PageHeader
        title="Data Display"
        description="Components for displaying structured data, status indicators, and user identities."
      />

      <Section title="Data Table" description="Sortable, filterable table with pagination and row selection.">
        <div className="space-y-3">
          <SearchInput
            placeholder="Filter members..."
            value={filter}
            onChange={setFilter}
            className="max-w-xs"
          />
          <Table<Member>
            columns={[
              {
                key: 'name', label: 'Name', sortable: true,
                render: (_, row) => (
                  <div className="flex items-center gap-2.5">
                    <Avatar name={row.name as string} size="sm" />
                    <div>
                      <div className="text-sm font-medium text-notion-text dark:text-dark-text">{row.name as string}</div>
                      <div className="text-xs text-notion-text-secondary dark:text-dark-text-secondary">{row.email as string}</div>
                    </div>
                  </div>
                )
              },
              { key: 'role', label: 'Role', sortable: true },
              {
                key: 'status', label: 'Status', sortable: true, width: '120px',
                render: (v) => (
                  <Badge variant={statusVariant[v as string] ?? 'default'} dot>
                    {(v as string).charAt(0).toUpperCase() + (v as string).slice(1)}
                  </Badge>
                )
              },
              { key: 'joined', label: 'Joined', sortable: true, width: '120px' },
            ]}
            data={MEMBERS}
            pageSize={6}
            selectable
            filterValue={filter}
          />
        </div>
      </Section>

      <Section title="Badges" description="Status and label indicators.">
        <ComponentDemo centered={false} className="p-6">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Badge variant="default">Default</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="danger">Danger</Badge>
              <Badge variant="info">Info</Badge>
              <Badge variant="orange">Orange</Badge>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="success" dot>Active</Badge>
              <Badge variant="warning" dot>Pending</Badge>
              <Badge variant="danger" dot>Error</Badge>
              <Badge variant="default" dot>Inactive</Badge>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="default" size="md">Default Lg</Badge>
              <Badge variant="success" size="md" dot>Active Lg</Badge>
              <Badge variant="danger" size="md">Danger Lg</Badge>
            </div>
          </div>
        </ComponentDemo>
      </Section>

      <Section title="Avatars" description="User profile pictures with fallback initials.">
        <ComponentDemo>
          <div className="flex flex-col gap-6 w-full">
            <div className="flex items-end gap-3">
              <Avatar name="Alice Johnson" size="xs" />
              <Avatar name="Bob Smith" size="sm" />
              <Avatar name="Carol Williams" size="md" />
              <Avatar name="David Brown" size="lg" />
            </div>
            <div className="flex items-center gap-3">
              <Avatar name="Alice Johnson" size="md" shape="square" />
              <Avatar name="Bob Smith" size="md" shape="square" />
              <Avatar name="Carol Williams" size="md" shape="square" />
            </div>
            <div className="flex items-center gap-3">
              {['Alice Johnson', 'Bob Smith', 'Carol Williams', 'David Brown', 'Eve Davis'].map(name => (
                <Avatar key={name} name={name} size="sm" />
              ))}
            </div>
          </div>
        </ComponentDemo>
      </Section>
    </div>
  )
}
