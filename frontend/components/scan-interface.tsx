'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Loader2, Search, AlertCircle } from 'lucide-react'

interface ScanInterfaceProps {
  onScan?: (url: string) => Promise<void>
}

export function ScanInterface({ onScan }: ScanInterfaceProps) {
  const [url, setUrl] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const isValidUrl = (urlString: string) => {
    try {
      new URL(urlString)
      return true
    } catch {
      return false
    }
  }

  const handleScan = async () => {
    setError('')
    
    if (!url.trim()) {
      setError('Please enter a URL to scan')
      return
    }

    if (!isValidUrl(url)) {
      setError('Please enter a valid URL (e.g., https://example.com)')
      return
    }

    setIsLoading(true)
    try {
      if (onScan) {
        await onScan(url)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Scan failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isLoading) {
      handleScan()
    }
  }

  return (
    <Card className="glass-card p-8 space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold">Security Scan</h2>
        <p className="text-foreground/70">
          Enter a URL to scan for CORS, headers, rate limiting, and data exposure vulnerabilities
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="url" className="text-sm font-medium">
            Target URL
          </label>
          <div className="flex gap-2">
            <Input
              id="url"
              type="url"
              placeholder="https://example.com"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value)
                setError('')
              }}
              onKeyPress={handleKeyPress}
              disabled={isLoading}
              className="flex-1"
            />
            <Button
              onClick={handleScan}
              disabled={isLoading}
              size="lg"
              className="gap-2 px-8"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Scanning...
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  Start Scan
                </>
              )}
            </Button>
          </div>
        </div>

        {error && (
          <div className="flex gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/30 text-destructive text-sm">
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <p className="text-xs text-foreground/50 mt-4">
          Your URL will be scanned for security vulnerabilities. Results are generated in real-time.
        </p>
      </div>
    </Card>
  )
}
