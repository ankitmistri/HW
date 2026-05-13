'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { DashboardHeader } from '@/components/dashboard-header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Alert, AlertDescription } from '@/components/ui/alert'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'

interface Entry {
  id: string
  title: string
  description: string
  status: string
  entry_type: string
  priority: string
  resolution: string | null
  created_at: string
  updated_at: string
  user_id: string
  categories: { name: string }
  products: { name: string }
  variants: { name: string }
  features: { name: string } | null
}

const statusColors: { [key: string]: string } = {
  open: 'bg-blue-100 text-blue-800',
  closed: 'bg-slate-100 text-slate-800',
}

const statusLabels: { [key: string]: string } = {
  open: 'Open',
  closed: 'Closed',
}

const entryTypeColors: { [key: string]: string } = {
  guided: 'bg-green-100 text-green-800',
  issue: 'bg-red-100 text-red-800',
  requirement: 'bg-purple-100 text-purple-800',
}

const priorityColors: { [key: string]: string } = {
  low: 'bg-blue-100 text-blue-800',
  medium: 'bg-yellow-100 text-yellow-800',
  high: 'bg-orange-100 text-orange-800',
  critical: 'bg-red-100 text-red-800',
}

const statuses = ['open', 'closed']

export default function EntryDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const id = params.id as string

  const [entry, setEntry] = useState<Entry | null>(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [status, setStatus] = useState('')
  const [resolution, setResolution] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    fetchEntry()
  }, [id])

  async function fetchEntry() {
    setLoading(true)
    try {
      const res = await fetch(`/api/entries/${id}`)
      if (res.ok) {
        const data = await res.json()
        setEntry(data)
        setStatus(data.status)
        setResolution(data.resolution || '')
      } else if (res.status === 403) {
        router.push('/entries')
      }
    } catch (error) {
      console.error('Error fetching entry:', error)
      setError('Failed to load entry')
    } finally {
      setLoading(false)
    }
  }

  async function handleUpdate() {
    setError('')
    setSuccess('')

    try {
      const res = await fetch(`/api/entries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, resolution }),
      })

      if (res.ok) {
        const data = await res.json()
        setEntry(data)
        setEditing(false)
        setSuccess('Entry updated successfully')
      } else {
        const data = await res.json()
        setError(data.error || 'Failed to update entry')
      }
    } catch (error) {
      setError('An error occurred')
      console.error(error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <DashboardHeader />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-slate-600">Loading entry...</p>
        </div>
      </div>
    )
  }

  if (!entry) {
    return (
      <div className="min-h-screen bg-slate-50">
        <DashboardHeader />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
          <p className="text-slate-600 mb-4">Entry not found</p>
          <Link href="/entries">
            <Button>Back to Entries</Button>
          </Link>
        </div>
      </div>
    )
  }

  const canEdit = user && (user.role === 'admin' || user.id === entry.user_id)

  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardHeader />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <Link
            href="/entries"
            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            ← Back to Entries
          </Link>
        </div>

        {error && (
          <Alert variant="destructive" className="mb-4">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {success && (
          <Alert className="mb-4 bg-green-50 border-green-200">
            <AlertDescription className="text-green-800">{success}</AlertDescription>
          </Alert>
        )}

        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <CardTitle className="text-2xl mb-2">{entry.title}</CardTitle>
                <CardDescription>
                  Created on {new Date(entry.created_at).toLocaleDateString()}
                </CardDescription>
              </div>
              <span
                className={`px-4 py-2 rounded-full text-sm font-medium ${
                  statusColors[entry.status]
                }`}
              >
                {statusLabels[entry.status]}
              </span>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Entry Details */}
            <div>
              <h3 className="text-sm font-medium text-slate-900 mb-3">Details</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-600">Category</p>
                  <p className="font-medium">{entry.categories?.name}</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-600">Product</p>
                  <p className="font-medium">{entry.products?.name}</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-600">Variant</p>
                  <p className="font-medium">{entry.variants?.name}</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-600">Feature</p>
                  <p className="font-medium">
                    {entry.features?.name || 'Not specified'}
                  </p>
                </div>
              </div>
            </div>

            {/* Description */}
            {entry.description && (
              <div>
                <h3 className="text-sm font-medium text-slate-900 mb-3">
                  Description
                </h3>
                <p className="text-slate-700 whitespace-pre-wrap">
                  {entry.description}
                </p>
              </div>
            )}

            {/* Status and Resolution */}
            {canEdit ? (
              editing ? (
                <div className="space-y-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Status
                    </label>
                    <select
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                    >
                      {statuses.map((s) => (
                        <option key={s} value={s}>
                          {statusLabels[s]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Resolution Notes
                    </label>
                    <textarea
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows={4}
                      placeholder="Add notes about the resolution..."
                      value={resolution}
                      onChange={(e) => setResolution(e.target.value)}
                    />
                  </div>

                  <div className="flex gap-2">
                    <Button onClick={handleUpdate}>Save Changes</Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setEditing(false)
                        setStatus(entry.status)
                        setResolution(entry.resolution || '')
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-sm font-medium text-slate-900">
                        Status & Resolution
                      </h3>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setEditing(true)}
                      >
                        Edit
                      </Button>
                    </div>

                    {entry.resolution && (
                      <div className="mb-4">
                        <p className="text-xs text-slate-600 mb-2">
                          Resolution Notes
                        </p>
                        <p className="text-slate-700 whitespace-pre-wrap">
                          {entry.resolution}
                        </p>
                      </div>
                    )}
                  </div>
                </>
              )
            ) : (
              <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                {entry.resolution && (
                  <div>
                    <p className="text-xs text-slate-600 mb-2">
                      Resolution Notes
                    </p>
                    <p className="text-slate-700 whitespace-pre-wrap">
                      {entry.resolution}
                    </p>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
