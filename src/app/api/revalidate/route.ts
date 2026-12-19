import { revalidateTag } from 'next/cache'
import { NextRequest, NextResponse } from 'next/server'
import { parseBody } from 'next-sanity/webhook'

export async function POST(req: NextRequest) {
  try {
    const { isValidSignature } = await parseBody(
      req,
      process.env.SANITY_WEBHOOK_SECRET
    )

    if (!isValidSignature) {
      return new NextResponse('Invalid signature', { status: 401 })
    }

    revalidateTag('quotes', 'max')
    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error(err)
    return new NextResponse('Error', { status: 500 })
  }
}