'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Search, ChevronDown } from 'lucide-react'

export interface Finding {
  id: string
  title: string
  type: 'CORS' | 'HEADERS' | 'RATE_LIMIT' | 'DATA_EXPOSURE'
  severity: 'critical' | 'warning' | 'info'
  description: string
  recommendation: string
}

interface FindingsTableProps {
  findings: Finding[]
}

export function FindingsTable({ findings }: FindingsTableProps) {
  const [search, setSearch] = useState('')
  const [severityFilter, setSeverityFilter] = useState<string>('all')
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const filtered = findings.filter(f => {
    const matchesSearch = f.title.toLowerCase().includes(search.toLowerCase()) ||
      f.description.toLowerCase().includes(search.toLowerCase())
    const matchesSeverity = severityFilter === 'all' || f.severity === severityFilter
    return matchesSearch && matchesSeverity
  })

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-destructive/10 text-destructive border-destructive/30'
      case 'warning':
        return 'bg-warning/10 text-warning border-warning/30'
      case 'info':
        return 'bg-secondary/10 text-secondary border-secondary/30'
      default:
        return 'bg-muted text-foreground'
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'CORS':
        return 'bg-purple-500/10 text-purple-400'
      case 'HEADERS':
        return 'bg-cyan-500/10 text-cyan-400'
      case 'RATE_LIMIT':
        return 'bg-pink-500/10 text-pink-400'
      case 'DATA_EXPOSURE':
        return 'bg-orange-500/10 text-orange-400'
      default:
        return 'bg-muted'
    }
  }

  return (
    <Card className="glass-card p-6 space-y-4">
      <div className="space-y-4">
        <h3 className="text-xl font-semibold">Findings ({filtered.length})</h3>
        
        <div className="flex gap-3 flex-col sm:flex-row">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-foreground/50" />
            <Input
              type="text"
              placeholder="Search findings..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={severityFilter} onValueChange={setSeverityFilter}>
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue placeholder="Filter by severity" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Severities</SelectItem>
              <SelectItem value="critical">Critical</SelectItem>
              <SelectItem value="warning">Warning</SelectItem>
              <SelectItem value="info">Info</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-12 text-foreground/50">
          <p>No findings match your filters</p>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((finding) => (
            <div
              key={finding.id}
              className="border border-border/50 rounded-lg overflow-hidden hover:border-border/80 transition-colors"
            >
              <button
                onClick={() => setExpandedId(expandedId === finding.id ? null : finding.id)}
                className="w-full text-left p-4 hover:bg-card/50 transition-colors flex items-start justify-between gap-4"
              >
                <div className="flex-1 space-y-2 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="font-semibold">{finding.title}</h4>
                    <span className={`text-xs px-2 py-1 rounded border ${getTypeColor(finding.type)}`}>
                      {finding.type}
                    </span>
                    <span className={`text-xs px-2 py-1 rounded border capitalize ${getSeverityColor(finding.severity)}`}>
                      {finding.severity}
                    </span>
                  </div>
                  <p className="text-sm text-foreground/70 line-clamp-2">{finding.description}</p>
                </div>
                <ChevronDown
                  className={`w-5 h-5 flex-shrink-0 mt-0.5 transition-transform ${
                    expandedId === finding.id ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {expandedId === finding.id && (
                <div className="border-t border-border/50 bg-card/30 p-4 space-y-3">
                  <div>
                    <h5 className="text-sm font-semibold text-foreground/80 mb-1">Description</h5>
                    <p className="text-sm text-foreground/70 leading-relaxed">{finding.description}</p>
                  </div>
                  <div>
                    <h5 className="text-sm font-semibold text-foreground/80 mb-1">Recommendation</h5>
                    <p className="text-sm text-foreground/70 leading-relaxed">{finding.recommendation}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </Card>
  )
}
