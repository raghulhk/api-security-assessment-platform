import { NextRequest, NextResponse } from 'next/server'

interface ReportParams {
  params: {
    id: string
  }
}

// Mock scan data - in production this would come from a database
const mockScans: Record<string, any> = {
  '1': {
    url: 'https://api.example.com',
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
    findings: [
      {
        id: 'cors-1',
        title: 'Missing CORS Headers',
        type: 'CORS',
        severity: 'critical',
        description: 'The API endpoint does not properly validate CORS origins.',
        recommendation: 'Configure proper CORS policies and restrict to known domains.',
      },
    ],
  },
}

export async function GET(request: NextRequest, { params }: ReportParams) {
  try {
    const { id } = params
    const format = request.nextUrl.searchParams.get('format') || 'json'

    const scan = mockScans[id]
    if (!scan) {
      return NextResponse.json(
        { error: 'Scan not found' },
        { status: 404 }
      )
    }

    if (format === 'json') {
      return NextResponse.json(scan)
    } else if (format === 'html') {
      const html = `
        <!DOCTYPE html>
        <html>
          <head>
            <title>Security Scan Report</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 20px; background: #09090b; color: #f5f5f5; }
              .header { border-bottom: 2px solid #6366f1; padding-bottom: 20px; margin-bottom: 20px; }
              .section { margin-bottom: 30px; }
              .finding { border-left: 4px solid #ef4444; padding: 15px; margin-bottom: 10px; background: #1a1a2e; }
              .critical { border-left-color: #ef4444; }
              .warning { border-left-color: #eab308; }
              .info { border-left-color: #60a5fa; }
            </style>
          </head>
          <body>
            <div class="header">
              <h1>Security Scan Report</h1>
              <p><strong>URL:</strong> ${scan.url}</p>
              <p><strong>Scanned:</strong> ${new Date(scan.timestamp).toLocaleString()}</p>
            </div>
            <div class="section">
              <h2>Findings</h2>
              ${scan.findings.map((f: any) => `
                <div class="finding ${f.severity}">
                  <h3>${f.title}</h3>
                  <p><strong>Severity:</strong> ${f.severity.toUpperCase()}</p>
                  <p><strong>Type:</strong> ${f.type}</p>
                  <p><strong>Description:</strong> ${f.description}</p>
                  <p><strong>Recommendation:</strong> ${f.recommendation}</p>
                </div>
              `).join('')}
            </div>
          </body>
        </html>
      `
      return new NextResponse(html, {
        headers: {
          'Content-Type': 'text/html',
          'Content-Disposition': `attachment; filename="report-${id}.html"`,
        },
      })
    }

    return NextResponse.json(
      { error: 'Invalid format' },
      { status: 400 }
    )
  } catch (error) {
    console.error('Report generation error:', error)
    return NextResponse.json(
      { error: 'Failed to generate report' },
      { status: 500 }
    )
  }
}
