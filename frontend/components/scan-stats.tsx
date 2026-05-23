'use client'

import { Card } from '@/components/ui/card'
import { AlertTriangle, AlertCircle, AlertOctagon } from 'lucide-react'

interface ScanStatsProps {
  critical: number
  warning: number
  info: number
  totalIssues: number
}

export function ScanStats({ critical, warning, info, totalIssues }: ScanStatsProps) {
  const stats = [
    {
      label: 'Critical',
      value: critical,
      icon: AlertOctagon,
      color: 'text-destructive',
      bgColor: 'bg-destructive/10',
      borderColor: 'border-destructive/30',
    },
    {
      label: 'Warnings',
      value: warning,
      icon: AlertTriangle,
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      borderColor: 'border-warning/30',
    },
    {
      label: 'Info',
      value: info,
      icon: AlertCircle,
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
      borderColor: 'border-secondary/30',
    },
  ]

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Total Issues Card */}
      <Card className={`glass-card p-6 border-primary/20`}>
        <div className="space-y-2">
          <p className="text-sm text-foreground/70">Total Issues</p>
          <p className="text-3xl font-bold text-primary">{totalIssues}</p>
        </div>
      </Card>

      {/* Individual Stats */}
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.label} className={`glass-card p-6 border ${stat.borderColor}`}>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-sm text-foreground/70">{stat.label}</p>
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`w-4 h-4 ${stat.color}`} />
                </div>
              </div>
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
