'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { DashboardHeader } from '@/components/dashboard-header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

interface Entry {
  id: string
  title: string
  description: string
  customer_name: string
  mobile_number: string
  priority: string
  created_at: string
  categories: { name: string }
  products: { name: string }
  variants: { name: string }
  features: { name: string } | null
}

const priorityColors: { [key: string]: string } = {
  low: 'bg-blue-100 text-blue-800',
  medium: 'bg-yellow-100 text-yellow-800',
  high: 'bg-orange-100 text-orange-800',
  critical: 'bg-red-100 text-red-800',
}

export default function EntriesPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [entries, setEntries] = useState<Entry[]>([])
  const [loading, setLoading] = useState(true)

  // Advanced Filters
  const [priorityFilter, setPriorityFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [dateFromFilter, setDateFromFilter] = useState('')
  const [dateToFilter, setDateToFilter] = useState('')
  const [searchFilter, setSearchFilter] = useState('')

  const [categories, setCategories] = useState<any[]>([])

  useEffect(() => {
    if (!user) {
      router.push('/login')
      return
    }
    fetchEntries()
    fetchCategories()
  }, [user, router])

  async function fetchEntries() {
    setLoading(true)
    try {
      const res = await fetch('/api/entries')
      if (res.ok) {
        const data = await res.json()
        setEntries(data)
      }
    } catch (error) {
      console.error('Error fetching entries:', error)
    } finally {
      setLoading(false)
    }
  }

  async function fetchCategories() {
    try {
      const res = await fetch('/api/categories')
      if (res.ok) {
        const data = await res.json()
        setCategories(data)
      }
    } catch (error) {
      console.error('Error fetching categories:', error)
    }
  }

  const filteredEntries = entries.filter(entry => {
    const priorityMatch = priorityFilter === 'all' || entry.priority === priorityFilter
    const categoryMatch = categoryFilter === 'all' || entry.categories?.name === categoryFilter
    
    let dateMatch = true
    if (dateFromFilter) {
      dateMatch = new Date(entry.created_at) >= new Date(dateFromFilter)
    }
    if (dateToFilter && dateMatch) {
      dateMatch = new Date(entry.created_at) <= new Date(dateToFilter)
    }

    const searchMatch = 
      searchFilter === '' ||
      entry.customer_name.toLowerCase().includes(searchFilter.toLowerCase()) ||
      entry.mobile_number.includes(searchFilter) ||
      entry.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
      entry.products?.name.toLowerCase().includes(searchFilter.toLowerCase())

    return priorityMatch && categoryMatch && dateMatch && searchMatch
  })

  async function downloadReport(format: 'csv' | 'json') {
    try {
      const dataToDownload = filteredEntries.map(entry => ({
        'Date': new Date(entry.created_at).toLocaleDateString(),
        'Customer Name': entry.customer_name,
        'Mobile Number': entry.mobile_number,
        'Category': entry.categories?.name,
        'Product': entry.products?.name,
        'Variant': entry.variants?.name,
        'Feature': entry.features?.name || '-',
        'Issue': entry.title,
        'Description': entry.description,
        'Priority': entry.priority,
      }))

      if (format === 'csv') {
        const headers = Object.keys(dataToDownload[0])
        const csv = [
          headers.join(','),
          ...dataToDownload.map(row =>
            headers.map(header => {
              const value = row[header as keyof typeof row]
              return `"${String(value).replace(/"/g, '""')}"`
            }).join(',')
          ),
        ].join('\n')

        const blob = new Blob([csv], { type: 'text/csv' })
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `entries-report-${new Date().toISOString().split('T')[0]}.csv`
        a.click()
      } else {
        const json = JSON.stringify(dataToDownload, null, 2)
        const blob = new Blob([json], { type: 'application/json' })
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `entries-report-${new Date().toISOString().split('T')[0]}.json`
        a.click()
      }
    } catch (error) {
      console.error('Error downloading report:', error)
    }
  }

  async function generateCustomerReport(mobileNumber: string, customerName: string) {
    try {
      const customerEntries = entries.filter(e => e.mobile_number === mobileNumber)
      
      const report = {
        'Customer Report': {
          'Generated Date': new Date().toISOString(),
          'Mobile Number': mobileNumber,
          'Customer Name': customerName,
          'Total Issues': customerEntries.length,
          'Issues by Priority': {
            'Critical': customerEntries.filter(e => e.priority === 'critical').length,
            'High': customerEntries.filter(e => e.priority === 'high').length,
            'Medium': customerEntries.filter(e => e.priority === 'medium').length,
            'Low': customerEntries.filter(e => e.priority === 'low').length,
          },
          'Details': customerEntries.map(entry => ({
            'Date': new Date(entry.created_at).toLocaleDateString(),
            'Product': entry.products?.name,
            'Issue': entry.title,
            'Priority': entry.priority,
            'Description': entry.description,
          })),
        },
      }

      const json = JSON.stringify(report, null, 2)
      const blob = new Blob([json], { type: 'application/json' })
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `customer-report-${mobileNumber}-${new Date().toISOString().split('T')[0]}.json`
      a.click()
    } catch (error) {
      console.error('Error generating customer report:', error)
    }
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardHeader />
      <main className="max-w-7xl mx-auto p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Support Entries</h1>
            <p className="text-slate-600 mt-1">View and manage all support call entries</p>
          </div>
          <Link href="/entries/new">
            <Button>+ New Entry</Button>
          </Link>
        </div>

        {/* Advanced Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Advanced Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Search</label>
                <input
                  type="text"
                  placeholder="Customer, mobile, issue..."
                  value={searchFilter}
                  onChange={e => setSearchFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Priority</label>
                <select
                  value={priorityFilter}
                  onChange={e => setPriorityFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Priorities</option>
                  <option value="critical">Critical</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Category</label>
                <select
                  value={categoryFilter}
                  onChange={e => setCategoryFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Categories</option>
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.name}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">From Date</label>
                <input
                  type="date"
                  value={dateFromFilter}
                  onChange={e => setDateFromFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">To Date</label>
                <input
                  type="date"
                  value={dateToFilter}
                  onChange={e => setDateToFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="mt-4 flex gap-2 flex-wrap">
              <Button onClick={() => downloadReport('csv')} variant="outline" size="sm">
                Download CSV
              </Button>
              <Button onClick={() => downloadReport('json')} variant="outline" size="sm">
                Download JSON
              </Button>
              <Button
                onClick={() => {
                  setPriorityFilter('all')
                  setCategoryFilter('all')
                  setDateFromFilter('')
                  setDateToFilter('')
                  setSearchFilter('')
                }}
                variant="outline"
                size="sm"
              >
                Clear Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Results Summary */}
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-900">
            Showing <span className="font-semibold">{filteredEntries.length}</span> of{' '}
            <span className="font-semibold">{entries.length}</span> entries
          </p>
        </div>

        {/* Entries List */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-slate-600">Loading entries...</p>
          </div>
        ) : filteredEntries.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-600">No entries found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredEntries.map(entry => (
              <Card key={entry.id} className="hover:shadow-lg transition">
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-slate-900">{entry.title}</h3>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            priorityColors[entry.priority]
                          }`}
                        >
                          {entry.priority.charAt(0).toUpperCase() + entry.priority.slice(1)}
                        </span>
                      </div>
                      <p className="text-slate-600 mb-3">{entry.description}</p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-slate-500 text-xs font-medium">CUSTOMER</p>
                          <p className="font-semibold text-slate-900">{entry.customer_name}</p>
                        </div>
                        <div>
                          <p className="text-slate-500 text-xs font-medium">MOBILE</p>
                          <p className="font-semibold text-slate-900">{entry.mobile_number}</p>
                        </div>
                        <div>
                          <p className="text-slate-500 text-xs font-medium">PRODUCT</p>
                          <p className="font-semibold text-slate-900">{entry.products?.name}</p>
                        </div>
                        <div>
                          <p className="text-slate-500 text-xs font-medium">DATE</p>
                          <p className="font-semibold text-slate-900">
                            {new Date(entry.created_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Link href={`/entries/${entry.id}`}>
                        <Button variant="outline" size="sm">
                          View
                        </Button>
                      </Link>
                      <Button
                        onClick={() => generateCustomerReport(entry.mobile_number, entry.customer_name)}
                        variant="outline"
                        size="sm"
                      >
                        Report
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
