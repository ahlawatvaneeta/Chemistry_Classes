import { NextRequest, NextResponse } from 'next/server'
import { setData, incrementCounter, addToList } from '@/lib/redis'

export async function POST(request: NextRequest) {
  try {
    const { name, email, phone, address, queryType, message } = await request.json()

    if (!name || !email || !queryType || !message) {
      return NextResponse.json(
        { error: 'Name, email, query type, and message are required' },
        { status: 400 }
      )
    }

    // Generate unique query ID
    const queryCount = await incrementCounter('counters:queries')
    const queryId = `QRY${String(queryCount).padStart(6, '0')}`

    const contactQuery = {
      queryId,
      fullName: name,
      email,
      phone: phone || null,
      address: address || null,
      queryType,
      message,
      status: 'PENDING',
      createdAt: new Date().toISOString(),
      resolvedAt: null
    }

    // Store the contact query
    await setData(`query:${queryId}`, contactQuery)
    
    // Add to queries list for admin management
    await addToList('queries:all', contactQuery)

    // You can add email notification logic here
    // await sendNotificationEmail(email, name, queryType, message)

    return NextResponse.json({
      success: true,
      message: 'Your query has been submitted successfully. We will contact you within 24 hours.',
      queryId
    })

  } catch (error) {
    console.error('Contact form submission error:', error)
    return NextResponse.json(
      { error: 'Failed to submit query. Please try again.' },
      { status: 500 }
    )
  }
}
