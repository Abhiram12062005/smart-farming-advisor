import { NextRequest } from 'next/server'

export const runtime = 'nodejs'
export const maxDuration = 120

export async function POST(req: NextRequest) {
  const body = await req.json()

  let upstream: Response
  try {
    upstream = await fetch('http://localhost:8000/generate', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        instruction: body.instruction ?? '',
        input_text:  body.input_text  ?? '',
      }),
    })
  } catch {
    return new Response(
      JSON.stringify({ error: 'Cannot connect to model server on port 8000' }),
      { status: 502, headers: { 'Content-Type': 'application/json' } }
    )
  }

  if (!upstream.ok) {
    return new Response(
      JSON.stringify({ error: `Model server returned ${upstream.status}` }),
      { status: upstream.status, headers: { 'Content-Type': 'application/json' } }
    )
  }

  return new Response(upstream.body, {
    headers: {
      'Content-Type':  'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection':    'keep-alive',
      'X-Accel-Buffering': 'no',
    },
  })
}
