'use client'

import { useEffect, useRef } from 'react'
import { Trash2 } from 'lucide-react'
import { useSmartFarm }  from '@/hooks/useSmartFarm'
import { MessageBubble } from '@/components/MessageBubble'
import { QuickPrompts }  from '@/components/QuickPrompts'
import { ChatInput }     from '@/components/ChatInput'
import { Sidebar }       from '@/components/Sidebar'

export default function Home() {
  const { messages, loading, error, sendMessage, stopGeneration, clearHistory } =
    useSmartFarm()
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--color-bg)]">
      <Sidebar />

      <div className="flex flex-col flex-1 min-w-0">

        {/* ── Header ── */}
        <header className="flex items-center justify-between px-5 py-3.5
          bg-white border-b border-soil-200 flex-shrink-0 shadow-sm">
          <div className="lg:hidden flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-leaf-700 flex items-center
              justify-center text-white text-xs font-bold">SF</div>
            <span className="font-display text-sm font-semibold text-soil-800">
              SmartFarm AI
            </span>
          </div>
          <div className="hidden lg:block">
            <h2 className="text-sm font-semibold text-soil-700">
              Chat with your farming advisor
            </h2>
            <p className="text-xs text-soil-400">
              Ask about crops, soil, equipment, profit &amp; government schemes
            </p>
          </div>
          {messages.length > 0 && (
            <button
              onClick={clearHistory}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-soil-500
                hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors border
                border-transparent hover:border-red-200">
              <Trash2 size={13} />
              Clear chat
            </button>
          )}
        </header>

        {/* ── Messages ── */}
        <main className="flex-1 overflow-y-auto px-4 py-5 space-y-4">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-7 pb-12">
              <div className="text-center max-w-sm">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br
                  from-leaf-500 to-leaf-700 flex items-center justify-center
                  text-4xl mx-auto mb-5 shadow-md select-none">
                  🌾
                </div>
                <h2 className="font-display text-xl font-semibold text-soil-900 mb-2">
                  SmartFarm AI
                </h2>
                <p className="text-sm text-soil-500 leading-relaxed">
                  Your AI-powered agricultural advisor. Ask me about crop selection,
                  soil health, pest management, farm profit estimation or government
                  schemes.
                </p>
              </div>
              <QuickPrompts
                onSelect={(inst, inp) =>
                  sendMessage({ instruction: inst, input_text: inp })
                }
                disabled={loading}
              />
            </div>
          ) : (
            messages.map(m => <MessageBubble key={m.id} message={m} />)
          )}

          {error && (
            <div className="mx-auto max-w-md text-center py-3 px-4
              bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">
              {error}
            </div>
          )}

          <div ref={bottomRef} />
        </main>

        {/* ── Footer / input ── */}
        <footer className="px-4 pb-4 pt-2 bg-[var(--color-bg)] flex-shrink-0">
          {messages.length > 0 && (
            <div className="mb-3">
              <QuickPrompts
                onSelect={(inst, inp) =>
                  sendMessage({ instruction: inst, input_text: inp })
                }
                disabled={loading}
              />
            </div>
          )}
          <ChatInput
            onSend={(inst, inp) =>
              sendMessage({ instruction: inst, input_text: inp })
            }
            onStop={stopGeneration}
            loading={loading}
          />
          <p className="text-center text-[11px] text-soil-400 mt-2">
            TinyLlama 1.1B · Fine-tuned on SmartFarm dataset · ROUGE-1 0.587 ·
            Always verify critical decisions with a local agronomist
          </p>
        </footer>
      </div>
    </div>
  )
}
