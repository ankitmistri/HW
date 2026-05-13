'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { DashboardHeader } from '@/components/dashboard-header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Alert, AlertDescription } from '@/components/ui/alert'
import Link from 'next/link'

export default function NewEntryPage() {
  const router = useRouter()
  const [categories, setCategories] = useState<any[]>([])
  const [products, setProducts] = useState<any[]>([])
  const [variants, setVariants] = useState<any[]>([])
  const [features, setFeatures] = useState<any[]>([])

  const [form, setForm] = useState({
    customer_name: '',
    mobile_number: '',
    category_id: '',
    product_id: '',
    variant_id: '',
    feature_id: '',
    title: '',
    description: '',
    priority: 'medium',
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    fetchCategories()
  }, [])

  useEffect(() => {
    if (form.category_id) {
      fetchProducts()
    }
  }, [form.category_id])

  useEffect(() => {
    if (form.product_id) {
      fetchVariants()
    }
  }, [form.product_id])

  useEffect(() => {
    if (form.variant_id) {
      fetchFeatures()
    }
  }, [form.variant_id])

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

  async function fetchProducts() {
    try {
      const res = await fetch(`/api/products?category_id=${form.category_id}`)
      if (res.ok) {
        const data = await res.json()
        setProducts(data)
        setForm(prev => ({ ...prev, product_id: '', variant_id: '', feature_id: '' }))
      }
    } catch (error) {
      console.error('Error fetching products:', error)
    }
  }

  async function fetchVariants() {
    try {
      const res = await fetch(`/api/variants?product_id=${form.product_id}`)
      if (res.ok) {
        const data = await res.json()
        setVariants(data)
        setForm(prev => ({ ...prev, variant_id: '', feature_id: '' }))
      }
    } catch (error) {
      console.error('Error fetching variants:', error)
    }
  }

  async function fetchFeatures() {
    try {
      const res = await fetch(`/api/features?variant_id=${form.variant_id}`)
      if (res.ok) {
        const data = await res.json()
        setFeatures(data)
        setForm(prev => ({ ...prev, feature_id: '' }))
      }
    } catch (error) {
      console.error('Error fetching features:', error)
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const res = await fetch('/api/entries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (res.ok) {
        setSuccess('Entry created successfully!')
        setTimeout(() => router.push('/entries'), 1500)
      } else {
        const data = await res.json()
        setError(data.error || 'Failed to create entry')
      }
    } catch (error) {
      console.error('Error creating entry:', error)
      setError('An error occurred while creating the entry')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardHeader />
      <main className="max-w-4xl mx-auto p-6">
        <div className="mb-6">
          <Link href="/entries" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
            ← Back to Entries
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Create New Entry</CardTitle>
            <CardDescription>Log call details and hardware support information</CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <Alert variant="destructive" className="mb-6">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {success && (
              <Alert className="mb-6 border-green-200 bg-green-50">
                <AlertDescription className="text-green-800">{success}</AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Customer Information Section */}
              <div className="bg-slate-100 p-4 rounded-lg space-y-4">
                <h3 className="font-semibold text-slate-900">Customer Information</h3>
                
                <div>
                  <label htmlFor="customer_name" className="block text-sm font-medium mb-2">
                    Customer Name *
                  </label>
                  <Input
                    id="customer_name"
                    type="text"
                    value={form.customer_name}
                    onChange={e => setForm({ ...form, customer_name: e.target.value })}
                    placeholder="Enter customer name"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="mobile_number" className="block text-sm font-medium mb-2">
                    Mobile Number *
                  </label>
                  <Input
                    id="mobile_number"
                    type="tel"
                    value={form.mobile_number}
                    onChange={e => setForm({ ...form, mobile_number: e.target.value })}
                    placeholder="Enter mobile number"
                    required
                  />
                </div>
              </div>

              {/* Hardware Information Section */}
              <div className="bg-slate-100 p-4 rounded-lg space-y-4">
                <h3 className="font-semibold text-slate-900">Hardware Information</h3>

                <div>
                  <label htmlFor="category" className="block text-sm font-medium mb-2">
                    Category *
                  </label>
                  <select
                    id="category"
                    value={form.category_id}
                    onChange={e => setForm({ ...form, category_id: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    <option value="">Select Category</option>
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                {form.category_id && (
                  <div>
                    <label htmlFor="product" className="block text-sm font-medium mb-2">
                      Product *
                    </label>
                    <select
                      id="product"
                      value={form.product_id}
                      onChange={e => setForm({ ...form, product_id: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    >
                      <option value="">Select Product</option>
                      {products.map(prod => (
                        <option key={prod.id} value={prod.id}>
                          {prod.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {form.product_id && (
                  <div>
                    <label htmlFor="variant" className="block text-sm font-medium mb-2">
                      Variant *
                    </label>
                    <select
                      id="variant"
                      value={form.variant_id}
                      onChange={e => setForm({ ...form, variant_id: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    >
                      <option value="">Select Variant</option>
                      {variants.map(var_ => (
                        <option key={var_.id} value={var_.id}>
                          {var_.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {form.variant_id && (
                  <div>
                    <label htmlFor="feature" className="block text-sm font-medium mb-2">
                      Feature
                    </label>
                    <select
                      id="feature"
                      value={form.feature_id}
                      onChange={e => setForm({ ...form, feature_id: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select Feature (Optional)</option>
                      {features.map(feat => (
                        <option key={feat.id} value={feat.id}>
                          {feat.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {/* Issue Details Section */}
              <div className="bg-slate-100 p-4 rounded-lg space-y-4">
                <h3 className="font-semibold text-slate-900">Issue Details</h3>

                <div>
                  <label htmlFor="title" className="block text-sm font-medium mb-2">
                    Issue Title *
                  </label>
                  <Input
                    id="title"
                    type="text"
                    value={form.title}
                    onChange={e => setForm({ ...form, title: e.target.value })}
                    placeholder="Brief description of the issue"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="description" className="block text-sm font-medium mb-2">
                    Description *
                  </label>
                  <textarea
                    id="description"
                    value={form.description}
                    onChange={e => setForm({ ...form, description: e.target.value })}
                    placeholder="Detailed description of the call and issue"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={4}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-3">Priority *</label>
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { value: 'low', label: 'Low', color: 'bg-blue-100 text-blue-800' },
                      { value: 'medium', label: 'Medium', color: 'bg-yellow-100 text-yellow-800' },
                      { value: 'high', label: 'High', color: 'bg-orange-100 text-orange-800' },
                      { value: 'critical', label: 'Critical', color: 'bg-red-100 text-red-800' },
                    ].map(option => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setForm({ ...form, priority: option.value as any })}
                        className={`p-2 rounded-lg font-medium text-sm transition border-2 ${
                          form.priority === option.value
                            ? `${option.color} border-slate-400`
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button type="submit" disabled={loading}>
                  {loading ? 'Creating...' : 'Create Entry'}
                </Button>
                <Button type="button" variant="outline" onClick={() => router.back()}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
