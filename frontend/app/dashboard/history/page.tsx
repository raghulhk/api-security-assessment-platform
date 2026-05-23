'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { 
  Download, 
  Search, 
  ExternalLink,
  FileJson,
  FileText,
  Trash2
} from 'lucide-react'

interface ScanRecord {
  id: string
  url: string
  timestamp: Date
  critical: number
  warning: number
  info: number
  status: 'completed' | 'failed'
}

const mockScanHistory: ScanRecord[] = [
  {
    id: '1',
    url: 'https://api.example.com',
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
    critical: 3,
    warning: 2,
    info: 1,
    status: 'completed',
  },
  {
    id: '2',
    url: 'https://app.example.com',
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    critical: 1,
    warning: 4,
    info: 3,
    status: 'completed',
  },
  {
    id: '3',
    url: 'https://api.test.io',
    timestamp: new Date(Date.now() - 1000 * 60 * 60),
    critical: 2,
    warning: 1,
    info: 2,
    status: 'completed',
  },
  {
    id: '4',
    url: 'https://dashboard.example.org',
    timestamp: new Date(Date.now() - 1000 * 60 * 120),
    critical: 0,
    warning: 3,
    info: 4,
    status: 'completed',
  },
  {
    id: '5',
    url: 'https://secure.example.net',
    timestamp: new Date(Date.now() - 1000 * 60 * 240),
    critical: 4,
    warning: 2,
    info: 1,
    status: 'completed',
  },
]

export default function HistoryPage() {
  const [search, setSearch] = useState('')
  const [records, setRecords] = useState<ScanRecord[]>(mockScanHistory)

  const filtered = records.filter(r =>
    r.url.toLowerCase().includes(search.toLowerCase())
  )

  const handleDownload = (format: 'json' | 'html', record: ScanRecord) => {
    // Mock download - in production this would generate actual reports
    const data = {
      url: record.url,
      timestamp: record.timestamp,
      critical: record.critical,
      warning: record.warning,
      info: record.info,
    }
    
    const content = format === 'json' 
      ? JSON.stringify(data, null, 2)
      : `<html><body><h1>Scan Report</h1><pre>${JSON.stringify(data, null, 2)}</pre></body></html>`
    
    const blob = new Blob([content], { type: format === 'json' ? 'application/json' : 'text/html' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `scan-report-${Date.now()}.${format === 'json' ? 'json' : 'html'}`
    a.click()
  }

  const handleDelete = (id: string) => {
    setRecords(records.filter(r => r.id !== id))
  }

  const getSeverityBadge = (count: number, severity: 'critical' | 'warning' | 'info') => {
    const colors = {
      critical: 'bg-destructive/10 text-destructive border-destructive/30',
      warning: 'bg-warning/10 text-warning border-warning/30',
      info: 'bg-secondary/10 text-secondary border-secondary/30',
    }
    
    return (
      <span className={`px-3 py-1 rounded-full text-sm font-medium border ${colors[severity]}`}>
        {count} {severity}
      </span>
    )
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Scan History</h1>
        <p className="text-foreground/70">
          View and manage previous security scans. Download reports in JSON or HTML format.
        </p>
      </div>

      <Card className="glass-card p-6 space-y-4">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-foreground/50" />
            <Input
              type="text"
              placeholder="Search by URL..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-12 text-foreground/50">
            <p>{search ? 'No scans match your search' : 'No scan history yet'}</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((record) => (
              <div
                key={record.id}
                className="border border-border/50 rounded-lg p-4 hover:bg-card/30 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <a
                        href={`#${record.id}`}
                        className="font-medium text-primary hover:underline truncate"
                      >
                        {record.url}
                      </a>
                      <a
                        href={record.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-foreground/50 hover:text-foreground transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                    <p className="text-sm text-foreground/60">
                      {record.timestamp.toLocaleString()}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 sm:flex-nowrap">
                    {getSeverityBadge(record.critical, 'critical')}
                    {getSeverityBadge(record.warning, 'warning')}
                    {getSeverityBadge(record.info, 'info')}
                  </div>

                  <div className="flex gap-2 flex-shrink-0">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDownload('json', record)}
                      title="Download JSON report"
                      className="gap-2"
                    >
                      <FileJson className="w-4 h-4" />
                      <span className="hidden sm:inline">JSON</span>
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDownload('html', record)}
                      title="Download HTML report"
                      className="gap-2"
                    >
                      <FileText className="w-4 h-4" />
                      <span className="hidden sm:inline">HTML</span>
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(record.id)}
                      title="Delete record"
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}
