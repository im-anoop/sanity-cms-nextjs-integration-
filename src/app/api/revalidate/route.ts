import { revalidateTag } from 'next/cache'
import { parseBody } from 'next-sanity/webhook'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const { isValidSignature } = await parseBody(req, process.env.SANITY_WEBHOOK_SECRET)
  if (!isValidSignature) return new NextResponse('Invalid signature', { status: 401 })

  revalidateTag('quotes', 'max')
  return NextResponse.json({ ok: true })
}