import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production'

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const token = request.cookies.get('authToken')?.value

    if (!token) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const decoded = jwt.verify(token, JWT_SECRET) as any

    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')

    let query = supabase
      .from('entries')
      .select(`
        *,
        categories(name),
        products(name),
        variants(name),
        features(name)
      `)
      .order('created_at', { ascending: false })

    const { data, error } = await query

    if (error) throw error

    return NextResponse.json(data)
  } catch (error) {
    console.error('Error fetching entries:', error)
    return NextResponse.json(
      { error: 'Failed to fetch entries' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const token = request.cookies.get('authToken')?.value

    if (!token) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const decoded = jwt.verify(token, JWT_SECRET) as any
    const body = await request.json()

    const {
      category_id,
      product_id,
      variant_id,
      feature_id,
      title,
      description,
      customer_name,
      mobile_number,
      priority = 'medium',
    } = body

    if (!category_id || !product_id || !variant_id || !title || !customer_name || !mobile_number) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const { data, error } = await supabase
      .from('entries')
      .insert([
        {
          user_id: decoded.id,
          category_id,
          product_id,
          variant_id,
          feature_id,
          title,
          description,
          customer_name,
          mobile_number,
          priority,
          title,
          description,
          entry_type,
          priority,
          status,
        },
      ])
      .select()

    if (error) {
      console.error('[v0] Supabase insert error:', error)
      throw error
    }

    return NextResponse.json(data[0], { status: 201 })
  } catch (error) {
    console.error('[v0] Error creating entry:', error)
    const errorMessage = error instanceof Error ? error.message : 'Failed to create entry'
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    )
  }
}
