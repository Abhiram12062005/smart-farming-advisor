'use client'

import { useState, useCallback, useRef } from 'react'
import type { Message, ChatRequest } from '@/types'
import { structureResponse } from '@/lib/format'

export function useSmartFarm() {
  const [messages,  setMessages]  = useState<Message[]>([])
  const [loading,   setLoading]   = useState(false)
  const [error,     setError]     = useState<string | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  const sendMessage = useCallback(async (req: ChatRequest) => {
    // Build user message content
    const userContent = req.input_text?.trim()
      ? `**${req.instruction}**\n\n${req.input_text}`
      : req.instruction

    const userMsg: Message = {
      id:        crypto.randomUUID(),
      role:      'user',
      content:   userContent,
      timestamp: new Date(),
    }
    setMessages(prev => [...prev, userMsg])
    setLoading(true)
    setError(null)

    const assistantId = crypto.randomUUID()
    setMessages(prev => [...prev, {
      id:        assistantId,
      role:      'assistant',
      content:   '',
      timestamp: new Date(),
      streaming: true,
    }])

    abortRef.current = new AbortController()

    try {
      const res = await fetch('/api/chat', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(req),
        signal:  abortRef.current.signal,
      })

      if (!res.ok) throw new Error(`Server error ${res.status}`)
      if (!res.body) throw new Error('No response body')

      const reader  = res.body.getReader()
      const decoder = new TextDecoder()
      let   buffer  = ''
      let   full    = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop() ?? ''

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue
          const token = line.slice(6)
          if (token === '[DONE]') break
          // Backend escapes newlines as \\n so SSE frames stay single-line
          const decoded = token.replace(/\\n/g, '\n')
          full += decoded

          setMessages(prev => prev.map(m =>
            m.id === assistantId ? { ...m, content: full } : m
          ))
        }
      }

      // Final structured pass once streaming is complete
      const structured = structureResponse(full)
      setMessages(prev => prev.map(m =>
        m.id === assistantId
          ? { ...m, content: structured, streaming: false }
          : m
      ))
    } catch (e: unknown) {
      if ((e as Error).name !== 'AbortError') {
        setError('Could not reach the model server. Make sure FastAPI is running on port 8000.')
        setMessages(prev => prev.filter(m => m.id !== assistantId))
      }
    } finally {
      setLoading(false)
    }
  }, [])

  const stopGeneration = useCallback(() => {
    abortRef.current?.abort()
    setMessages(prev => prev.map(m =>
      m.streaming ? { ...m, streaming: false } : m
    ))
    setLoading(false)
  }, [])

  const clearHistory = useCallback(() => {
    setMessages([])
    setError(null)
  }, [])

  return { messages, loading, error, sendMessage, stopGeneration, clearHistory }
}
