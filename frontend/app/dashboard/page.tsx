'use client'

import { useState } from 'react'
import { ScanInterface } from '@/components/scan-interface'
import { ScanStats } from '@/components/scan-stats'
import { FindingsTable, Finding } from '@/components/findings-table'
import { Card } from '@/components/ui/card'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts'

type BackendFinding = {
  vulnerability_name: string
  severity: string
  risk_score: number
  endpoint: string | null
  description: string
  proof_of_concept: string
  remediation: string
  created_at: string
}

type ScanResponse = {
  target: string
  total_findings: number
  findings: BackendFinding[]
  json_report: string
  html_report: string
}

function mapSeverity(severity: string): Finding['severity'] {
  if (severity === 'HIGH' || severity === 'CRITICAL') return 'critical'
  if (severity === 'MEDIUM') return 'warning'
  return 'info'
}

function detectType(name: string): Finding['type'] {
  const lower = name.toLowerCase()

  if (lower.includes('cors')) return 'CORS'
  if (lower.includes('header') || lower.includes('csp') || lower.includes('hsts')) return 'HEADERS'
  if (lower.includes('rate')) return 'RATE_LIMIT'
  if (lower.includes('data') || lower.includes('exposure')) return 'DATA_EXPOSURE'

  return 'HEADERS'
}

function convertFinding(finding: BackendFinding, index: number): Finding {
  return {
    id: String(index + 1),
    title: finding.vulnerability_name,
    type: detectType(finding.vulnerability_name),
    severity: mapSeverity(finding.severity),
    description: finding.description,
    recommendation: finding.remediation,
  }
}

export default function DashboardPage() {
  const [results, setResults] = useState<{
    url: string
    findings: Finding[]
    timestamp: Date
    jsonReport?: string
    htmlReport?: string
  } | null>(null)

  const [isScanning, setIsScanning] = useState(false)

  const handleScan = async (url: string) => {
    setIsScanning(true)

    try {
      const response = await fetch('http://127.0.0.1:8000/scan/full', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          target_url: url,
        }),
      })

      if (!response.ok) {
        throw new Error('Scan failed')
      }

      const data: ScanResponse = await response.json()

      setResults({
        url: data.target,
        findings: data.findings.map(convertFinding),
        timestamp: new Date(),
        jsonReport: data.json_report,
        htmlReport: data.html_report,
      })
    } catch (error) {
      console.error('Scan error:', error)
      alert('Scan failed. Make sure FastAPI backend is running on port 8000.')
    } finally {
      setIsScanning(false)
    }
  }

  const criticalCount = results?.findings.filter(f => f.severity === 'critical').length || 0
  const warningCount = results?.findings.filter(f => f.severity === 'warning').length || 0
  const infoCount = results?.findings.filter(f => f.severity === 'info').length || 0

  const severityData = [
    { name: 'Critical', value: criticalCount, fill: 'var(--color-destructive)' },
    { name: 'Warning', value: warningCount, fill: 'var(--color-warning)' },
    { name: 'Info', value: infoCount, fill: 'var(--color-secondary)' },
  ]

  const typeData = [
    { name: 'CORS', count: results?.findings.filter(f => f.type === 'CORS').length || 0 },
    { name: 'Headers', count: results?.findings.filter(f => f.type === 'HEADERS').length || 0 },
    { name: 'Rate Limit', count: results?.findings.filter(f => f.type === 'RATE_LIMIT').length || 0 },
    { name: 'Data Exposure', count: results?.findings.filter(f => f.type === 'DATA_EXPOSURE').length || 0 },
  ]

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto">
      <ScanInterface onScan={handleScan} />

      {isScanning && (
        <Card className="glass-card p-6">
          <p className="text-primary font-medium">Scanning target... please wait.</p>
        </Card>
      )}

      {results && (
        <>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold">Scan Results</h2>
            <p className="text-foreground/70">
              {results.url} • Scanned on {results.timestamp.toLocaleString()}
            </p>
            <p className="text-sm text-foreground/60">
              JSON Report: {results.jsonReport} | HTML Report: {results.htmlReport}
            </p>
          </div>

          <ScanStats
            critical={criticalCount}
            warning={warningCount}
            info={infoCount}
            totalIssues={results.findings.length}
          />

          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="glass-card p-6">
              <h3 className="text-lg font-semibold mb-4">Severity Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={severityData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {severityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Card>

            <Card className="glass-card p-6">
              <h3 className="text-lg font-semibold mb-4">Findings by Type</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={typeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="name" stroke="var(--color-foreground)" style={{ fontSize: '12px' }} />
                  <YAxis stroke="var(--color-foreground)" style={{ fontSize: '12px' }} />
                  <Tooltip />
                  <Bar dataKey="count" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </div>

          <FindingsTable findings={results.findings} />
        </>
      )}
    </div>
  )
}