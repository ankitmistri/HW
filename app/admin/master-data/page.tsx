'use client'

import { useState, useEffect } from 'react'
import { DashboardHeader } from '@/components/dashboard-header'
import { useAuth } from '@/lib/auth-context'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Trash2, Edit2, X } from 'lucide-react'

export default function MasterDataPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [categories, setCategories] = useState<any[]>([])
  const [products, setProducts] = useState<any[]>([])
  const [variants, setVariants] = useState<any[]>([])
  const [features, setFeatures] = useState<any[]>([])

  const [categoryForm, setCategoryForm] = useState({ id: '', name: '', description: '' })
  const [productForm, setProductForm] = useState({ id: '', name: '', category_id: '', description: '' })
  const [variantForm, setVariantForm] = useState({ id: '', name: '', product_id: '', description: '' })
  const [featureForm, setFeatureForm] = useState({ id: '', name: '', variant_id: '', description: '' })

  const [editingCategory, setEditingCategory] = useState<string | null>(null)
  const [editingProduct, setEditingProduct] = useState<string | null>(null)
  const [editingVariant, setEditingVariant] = useState<string | null>(null)
  const [editingFeature, setEditingFeature] = useState<string | null>(null)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    if (user && user.role !== 'admin') {
      router.push('/dashboard')
    }
  }, [user, router])

  useEffect(() => {
    fetchCategories()
  }, [])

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
      const res = await fetch('/api/products')
      if (res.ok) {
        const data = await res.json()
        setProducts(data)
      }
    } catch (error) {
      console.error('Error fetching products:', error)
    }
  }

  async function fetchVariants() {
    try {
      const res = await fetch('/api/variants')
      if (res.ok) {
        const data = await res.json()
        setVariants(data)
      }
    } catch (error) {
      console.error('Error fetching variants:', error)
    }
  }

  async function fetchFeatures() {
    try {
      const res = await fetch('/api/features')
      if (res.ok) {
        const data = await res.json()
        setFeatures(data)
      }
    } catch (error) {
      console.error('Error fetching features:', error)
    }
  }

  // Category handlers
  async function handleAddCategory(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const method = editingCategory ? 'PUT' : 'POST'
      const url = '/api/categories'
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(categoryForm),
      })

      if (res.ok) {
        setSuccess(editingCategory ? 'Category updated successfully' : 'Category added successfully')
        setCategoryForm({ id: '', name: '', description: '' })
        setEditingCategory(null)
        fetchCategories()
      } else {
        const data = await res.json()
        setError(data.error || 'Failed to save category')
      }
    } catch (error) {
      setError('An error occurred')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  async function handleDeleteCategory(id: string) {
    if (!confirm('Are you sure you want to delete this category?')) return
    
    setLoading(true)
    try {
      const res = await fetch(`/api/categories?id=${id}`, { method: 'DELETE' })
      if (res.ok) {
        setSuccess('Category deleted successfully')
        fetchCategories()
      } else {
        setError('Failed to delete category')
      }
    } catch (error) {
      setError('An error occurred')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  function editCategory(cat: any) {
    setCategoryForm({ id: cat.id, name: cat.name, description: cat.description })
    setEditingCategory(cat.id)
  }

  // Product handlers
  async function handleAddProduct(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const method = editingProduct ? 'PUT' : 'POST'
      const res = await fetch('/api/products', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productForm),
      })

      if (res.ok) {
        setSuccess(editingProduct ? 'Product updated successfully' : 'Product added successfully')
        setProductForm({ id: '', name: '', category_id: '', description: '' })
        setEditingProduct(null)
        fetchProducts()
      } else {
        const data = await res.json()
        setError(data.error || 'Failed to save product')
      }
    } catch (error) {
      setError('An error occurred')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  async function handleDeleteProduct(id: string) {
    if (!confirm('Are you sure you want to delete this product?')) return
    
    setLoading(true)
    try {
      const res = await fetch(`/api/products?id=${id}`, { method: 'DELETE' })
      if (res.ok) {
        setSuccess('Product deleted successfully')
        fetchProducts()
      } else {
        setError('Failed to delete product')
      }
    } catch (error) {
      setError('An error occurred')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  function editProduct(prod: any) {
    setProductForm({ id: prod.id, name: prod.name, category_id: prod.category_id, description: prod.description })
    setEditingProduct(prod.id)
  }

  // Variant handlers
  async function handleAddVariant(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const method = editingVariant ? 'PUT' : 'POST'
      const res = await fetch('/api/variants', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(variantForm),
      })

      if (res.ok) {
        setSuccess(editingVariant ? 'Variant updated successfully' : 'Variant added successfully')
        setVariantForm({ id: '', name: '', product_id: '', description: '' })
        setEditingVariant(null)
        fetchVariants()
      } else {
        const data = await res.json()
        setError(data.error || 'Failed to save variant')
      }
    } catch (error) {
      setError('An error occurred')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  async function handleDeleteVariant(id: string) {
    if (!confirm('Are you sure you want to delete this variant?')) return
    
    setLoading(true)
    try {
      const res = await fetch(`/api/variants?id=${id}`, { method: 'DELETE' })
      if (res.ok) {
        setSuccess('Variant deleted successfully')
        fetchVariants()
      } else {
        setError('Failed to delete variant')
      }
    } catch (error) {
      setError('An error occurred')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  function editVariant(var_: any) {
    setVariantForm({ id: var_.id, name: var_.name, product_id: var_.product_id, description: var_.description })
    setEditingVariant(var_.id)
  }

  // Feature handlers
  async function handleAddFeature(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const method = editingFeature ? 'PUT' : 'POST'
      const res = await fetch('/api/features', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(featureForm),
      })

      if (res.ok) {
        setSuccess(editingFeature ? 'Feature updated successfully' : 'Feature added successfully')
        setFeatureForm({ id: '', name: '', variant_id: '', description: '' })
        setEditingFeature(null)
        fetchFeatures()
      } else {
        const data = await res.json()
        setError(data.error || 'Failed to save feature')
      }
    } catch (error) {
      setError('An error occurred')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  async function handleDeleteFeature(id: string) {
    if (!confirm('Are you sure you want to delete this feature?')) return
    
    setLoading(true)
    try {
      const res = await fetch(`/api/features?id=${id}`, { method: 'DELETE' })
      if (res.ok) {
        setSuccess('Feature deleted successfully')
        fetchFeatures()
      } else {
        setError('Failed to delete feature')
      }
    } catch (error) {
      setError('An error occurred')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  function editFeature(feat: any) {
    setFeatureForm({ id: feat.id, name: feat.name, variant_id: feat.variant_id, description: feat.description })
    setEditingFeature(feat.id)
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardHeader />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Master Data Management</h1>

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

        <Tabs defaultValue="categories" className="space-y-6">
          <TabsList>
            <TabsTrigger value="categories">Categories</TabsTrigger>
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="variants">Variants</TabsTrigger>
            <TabsTrigger value="features">Features</TabsTrigger>
          </TabsList>

          {/* CATEGORIES TAB */}
          <TabsContent value="categories" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>{editingCategory ? 'Edit Category' : 'Add Category'}</CardTitle>
                <CardDescription>{editingCategory ? 'Update category details' : 'Create a new product category'}</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddCategory} className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Category Name</label>
                    <Input
                      placeholder="e.g., Laptops, Desktops"
                      value={categoryForm.name}
                      onChange={(e) =>
                        setCategoryForm({
                          ...categoryForm,
                          name: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Description</label>
                    <Input
                      placeholder="Category description (optional)"
                      value={categoryForm.description}
                      onChange={(e) =>
                        setCategoryForm({
                          ...categoryForm,
                          description: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button type="submit" disabled={loading}>
                      {loading ? 'Saving...' : editingCategory ? 'Update Category' : 'Add Category'}
                    </Button>
                    {editingCategory && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          setEditingCategory(null)
                          setCategoryForm({ id: '', name: '', description: '' })
                        }}
                      >
                        <X className="w-4 h-4 mr-2" />
                        Cancel
                      </Button>
                    )}
                  </div>
                </form>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Categories ({categories.length})</CardTitle>
              </CardHeader>
              <CardContent>
                {categories.length === 0 ? (
                  <p className="text-slate-500">No categories yet</p>
                ) : (
                  <div className="space-y-2">
                    {categories.map((cat) => (
                      <div
                        key={cat.id}
                        className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex justify-between items-start"
                      >
                        <div className="flex-1">
                          <p className="font-semibold text-slate-900">{cat.name}</p>
                          {cat.description && (
                            <p className="text-sm text-slate-600">{cat.description}</p>
                          )}
                        </div>
                        <div className="flex gap-2 ml-4">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => editCategory(cat)}
                            className="h-8 w-8 p-0"
                          >
                            <Edit2 className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleDeleteCategory(cat.id)}
                            className="h-8 w-8 p-0 text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* PRODUCTS TAB */}
          <TabsContent value="products" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>{editingProduct ? 'Edit Product' : 'Add Product'}</CardTitle>
                <CardDescription>{editingProduct ? 'Update product details' : 'Create a new product'}</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddProduct} className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Category</label>
                    <select
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                      value={productForm.category_id}
                      onChange={(e) =>
                        setProductForm({
                          ...productForm,
                          category_id: e.target.value,
                        })
                      }
                      required
                    >
                      <option value="">Select a category</option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Product Name</label>
                    <Input
                      placeholder="e.g., MacBook Pro"
                      value={productForm.name}
                      onChange={(e) =>
                        setProductForm({ ...productForm, name: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Description</label>
                    <Input
                      placeholder="Product description (optional)"
                      value={productForm.description}
                      onChange={(e) =>
                        setProductForm({
                          ...productForm,
                          description: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button type="submit" disabled={loading}>
                      {loading ? 'Saving...' : editingProduct ? 'Update Product' : 'Add Product'}
                    </Button>
                    {editingProduct && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          setEditingProduct(null)
                          setProductForm({ id: '', name: '', category_id: '', description: '' })
                        }}
                      >
                        <X className="w-4 h-4 mr-2" />
                        Cancel
                      </Button>
                    )}
                  </div>
                </form>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Products ({products.length})</CardTitle>
              </CardHeader>
              <CardContent>
                {products.length === 0 ? (
                  <p className="text-slate-500">No products yet</p>
                ) : (
                  <div className="space-y-2">
                    {products.map((prod) => (
                      <div
                        key={prod.id}
                        className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex justify-between items-start"
                      >
                        <div className="flex-1">
                          <p className="font-semibold text-slate-900">{prod.name}</p>
                          {prod.description && (
                            <p className="text-sm text-slate-600">{prod.description}</p>
                          )}
                        </div>
                        <div className="flex gap-2 ml-4">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => editProduct(prod)}
                            className="h-8 w-8 p-0"
                          >
                            <Edit2 className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleDeleteProduct(prod.id)}
                            className="h-8 w-8 p-0 text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* VARIANTS TAB */}
          <TabsContent value="variants" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>{editingVariant ? 'Edit Variant' : 'Add Variant'}</CardTitle>
                <CardDescription>{editingVariant ? 'Update variant details' : 'Create a new product variant'}</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddVariant} className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Product</label>
                    <select
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                      value={variantForm.product_id}
                      onChange={(e) => {
                        setVariantForm({
                          ...variantForm,
                          product_id: e.target.value,
                        })
                        if (!products.length) fetchProducts()
                      }}
                      required
                    >
                      <option value="">Select a product</option>
                      {products.map((prod) => (
                        <option key={prod.id} value={prod.id}>
                          {prod.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Variant Name</label>
                    <Input
                      placeholder="e.g., 14-inch, 16GB"
                      value={variantForm.name}
                      onChange={(e) =>
                        setVariantForm({ ...variantForm, name: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Description</label>
                    <Input
                      placeholder="Variant description (optional)"
                      value={variantForm.description}
                      onChange={(e) =>
                        setVariantForm({
                          ...variantForm,
                          description: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button type="submit" disabled={loading}>
                      {loading ? 'Saving...' : editingVariant ? 'Update Variant' : 'Add Variant'}
                    </Button>
                    {editingVariant && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          setEditingVariant(null)
                          setVariantForm({ id: '', name: '', product_id: '', description: '' })
                        }}
                      >
                        <X className="w-4 h-4 mr-2" />
                        Cancel
                      </Button>
                    )}
                  </div>
                </form>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Variants ({variants.length})</CardTitle>
              </CardHeader>
              <CardContent>
                {variants.length === 0 ? (
                  <p className="text-slate-500">No variants yet</p>
                ) : (
                  <div className="space-y-2">
                    {variants.map((var_) => (
                      <div
                        key={var_.id}
                        className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex justify-between items-start"
                      >
                        <div className="flex-1">
                          <p className="font-semibold text-slate-900">{var_.name}</p>
                          {var_.description && (
                            <p className="text-sm text-slate-600">{var_.description}</p>
                          )}
                        </div>
                        <div className="flex gap-2 ml-4">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => editVariant(var_)}
                            className="h-8 w-8 p-0"
                          >
                            <Edit2 className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleDeleteVariant(var_.id)}
                            className="h-8 w-8 p-0 text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* FEATURES TAB */}
          <TabsContent value="features" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>{editingFeature ? 'Edit Feature' : 'Add Feature'}</CardTitle>
                <CardDescription>{editingFeature ? 'Update feature details' : 'Create a new variant feature'}</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddFeature} className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Variant</label>
                    <select
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                      value={featureForm.variant_id}
                      onChange={(e) => {
                        setFeatureForm({
                          ...featureForm,
                          variant_id: e.target.value,
                        })
                        if (!variants.length) fetchVariants()
                      }}
                      required
                    >
                      <option value="">Select a variant</option>
                      {variants.map((var_) => (
                        <option key={var_.id} value={var_.id}>
                          {var_.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Feature Name</label>
                    <Input
                      placeholder="e.g., Battery, Display, Processor"
                      value={featureForm.name}
                      onChange={(e) =>
                        setFeatureForm({ ...featureForm, name: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Description</label>
                    <Input
                      placeholder="Feature description (optional)"
                      value={featureForm.description}
                      onChange={(e) =>
                        setFeatureForm({
                          ...featureForm,
                          description: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button type="submit" disabled={loading}>
                      {loading ? 'Saving...' : editingFeature ? 'Update Feature' : 'Add Feature'}
                    </Button>
                    {editingFeature && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          setEditingFeature(null)
                          setFeatureForm({ id: '', name: '', variant_id: '', description: '' })
                        }}
                      >
                        <X className="w-4 h-4 mr-2" />
                        Cancel
                      </Button>
                    )}
                  </div>
                </form>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Features ({features.length})</CardTitle>
              </CardHeader>
              <CardContent>
                {features.length === 0 ? (
                  <p className="text-slate-500">No features yet</p>
                ) : (
                  <div className="space-y-2">
                    {features.map((feat) => (
                      <div
                        key={feat.id}
                        className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex justify-between items-start"
                      >
                        <div className="flex-1">
                          <p className="font-semibold text-slate-900">{feat.name}</p>
                          {feat.description && (
                            <p className="text-sm text-slate-600">{feat.description}</p>
                          )}
                        </div>
                        <div className="flex gap-2 ml-4">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => editFeature(feat)}
                            className="h-8 w-8 p-0"
                          >
                            <Edit2 className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleDeleteFeature(feat.id)}
                            className="h-8 w-8 p-0 text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
