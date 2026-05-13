import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET() {
  try {
    const supabase = await createClient()

    // Get total entries count
    const { count: totalEntries } = await supabase
      .from('entries')
      .select('*', { count: 'exact', head: true })

    // Get entries by status
    const { data: statuses } = await supabase
      .from('entries')
      .select('status')

    const statusCounts = {
      new: statuses?.filter((e) => e.status === 'new').length || 0,
      in_progress: statuses?.filter((e) => e.status === 'in_progress').length || 0,
      resolved: statuses?.filter((e) => e.status === 'resolved').length || 0,
      closed: statuses?.filter((e) => e.status === 'closed').length || 0,
    }

    // Get entries by category
    const { data: categoriesData } = await supabase
      .from('entries')
      .select(`
        category_id,
        categories(id, name)
      `)

    const categoryStats = categoriesData?.reduce(
      (acc: any, entry: any) => {
        const category = entry.categories
        const existing = acc.find((c: any) => c.id === category.id)
        if (existing) {
          existing.count += 1
        } else {
          acc.push({ id: category.id, name: category.name, count: 1 })
        }
        return acc
      },
      []
    ) || []

    // Get entries by product
    const { data: productsData } = await supabase
      .from('entries')
      .select(`
        product_id,
        products(id, name)
      `)

    const productStats = productsData?.reduce(
      (acc: any, entry: any) => {
        const product = entry.products
        const existing = acc.find((p: any) => p.id === product.id)
        if (existing) {
          existing.count += 1
        } else {
          acc.push({ id: product.id, name: product.name, count: 1 })
        }
        return acc
      },
      []
    ) || []

    // Get entries created in last 7 days
    const sevenDaysAgo = new Date()
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)

    const { data: recentEntries } = await supabase
      .from('entries')
      .select('created_at')
      .gte('created_at', sevenDaysAgo.toISOString())

    const dailyStats = Array.from({ length: 7 }, (_, i) => {
      const date = new Date()
      date.setDate(date.getDate() - (6 - i))
      const dateStr = date.toISOString().split('T')[0]
      const count = recentEntries?.filter(
        (e) => e.created_at.split('T')[0] === dateStr
      ).length || 0
      return { date: dateStr, count }
    })

    return NextResponse.json({
      summary: {
        totalEntries,
        statusCounts,
      },
      categoryStats,
      productStats,
      dailyStats,
    })
  } catch (error) {
    console.error('Error fetching analytics:', error)
    return NextResponse.json(
      { error: 'Failed to fetch analytics' },
      { status: 500 }
    )
  }
}
