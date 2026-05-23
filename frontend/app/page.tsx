'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { 
  Shield, 
  Lock, 
  AlertTriangle, 
  FastForward, 
  BarChart3, 
  Code2,
  ArrowRight
} from 'lucide-react'

const features = [
  {
    icon: Lock,
    title: 'CORS Detection',
    description: 'Identify insecure Cross-Origin Resource Sharing configurations that expose your API to unauthorized access.',
  },
  {
    icon: Shield,
    title: 'Security Headers',
    description: 'Scan for missing or misconfigured security headers like CSP, X-Frame-Options, and HSTS.',
  },
  {
    icon: FastForward,
    title: 'Rate Limiting',
    description: 'Detect endpoints lacking proper rate limiting protections against brute force and DDoS attacks.',
  },
  {
    icon: AlertTriangle,
    title: 'Data Exposure',
    description: 'Find sensitive data patterns in responses that could lead to information disclosure vulnerabilities.',
  },
  {
    icon: BarChart3,
    title: 'Detailed Reports',
    description: 'Get comprehensive scanning results with severity levels and actionable remediation guidance.',
  },
  {
    icon: Code2,
    title: 'Docker Ready',
    description: 'Deploy the scanner in your own infrastructure with our Docker container support.',
  },
]

export default function Page() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      {/* Gradient background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Navigation */}
        <nav className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="w-6 h-6 text-primary" />
              <span className="text-xl font-bold">CyberShield</span>
            </div>
            <Link href="/dashboard">
              <Button variant="default" size="sm">
                Launch Scanner
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center space-y-8">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-balance">
              <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent">
                Professional Security Scanning
              </span>
            </h1>
            <p className="text-xl text-foreground/80 max-w-2xl mx-auto text-balance">
              Identify and fix critical vulnerabilities in your web applications. Scan for CORS misconfigurations, missing security headers, weak rate limiting, and data exposure risks.
            </p>
            <Link href="/dashboard">
              <Button size="lg" className="gap-2">
                Start Full Scan
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </section>

        {/* Features Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => {
              const Icon = feature.icon
              return (
                <Card
                  key={i}
                  className="glass-card-hover p-6 group"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center group-hover:from-purple-500/40 group-hover:to-cyan-500/40 transition-all">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg">{feature.title}</h3>
                    <p className="text-foreground/70 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </Card>
              )
            })}
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <Card className="glass-card p-12 text-center space-y-6 border-primary/20">
            <h2 className="text-3xl font-bold">Ready to Secure Your Application?</h2>
            <p className="text-foreground/70 text-lg">
              Start scanning for vulnerabilities in minutes. No installation required.
            </p>
            <Link href="/dashboard">
              <Button size="lg" variant="default">
                Launch Scanner Now
              </Button>
            </Link>
          </Card>
        </section>

        {/* Footer */}
        <footer className="border-t border-border/50 mt-20 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-foreground/60 text-sm">
            <p>CyberShield © 2024. Professional security scanning tool.</p>
          </div>
        </footer>
      </div>
    </main>
  )
}
