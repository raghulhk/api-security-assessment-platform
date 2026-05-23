import { NextRequest, NextResponse } from 'next/server'

// Mock scan history - in production this would be stored in a database
const scanHistory = [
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
]

export async function GET(request: NextRequest) {
  try {
    // In production, apply filters from query parameters
    const { searchParams } = new URL(request.url)
    const limit = searchParams.get('limit') || '50'
    const offset = searchParams.get('offset') || '0'

    const scans = scanHistory.slice(
      parseInt(offset),
      parseInt(offset) + parseInt(limit)
    )

    return NextResponse.json({
      scans,
      total: scanHistory.length,
      limit: parseInt(limit),
      offset: parseInt(offset),
    })
  } catch (error) {
    console.error('Fetch scans error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch scan history' },
      { status: 500 }
    )
  }
}
