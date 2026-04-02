'use client'

import { useState, useRef, KeyboardEvent } from 'react'
import { Send, Square, ChevronDown, ChevronUp } from 'lucide-react'

interface Props {
  onSend:    (instruction: string, inputText: string) => void
  onStop:    () => void
  loading:   boolean
  disabled?: boolean
}

export function ChatInput({ onSend, onStop, loading, disabled }: Props) {
  const [instruction, setInstruction] = useState('')
  const [inputText,   setInputText]   = useState('')
  const [showContext, setShowContext]  = useState(false)
  const textRef = useRef<HTMLTextAreaElement>(null)

  const canSend = instruction.trim().length > 0 && !loading && !disabled

  const handleSend = () => {
    if (!canSend) return
    onSend(instruction.trim(), inputText.trim())
    setInstruction('')
    setInputText('')
    setShowContext(false)
    textRef.current?.focus()
  }

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="border border-soil-200 rounded-2xl bg-white shadow-md overflow-hidden
      focus-within:border-leaf-400 focus-within:shadow-leaf-100 focus-within:shadow-md
      transition-all duration-200">

      {/* Main instruction textarea */}
      <div className="px-4 pt-3.5 pb-2">
        <textarea
          ref={textRef}
          value={instruction}
          onChange={e => setInstruction(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Ask SmartFarm AI…  e.g. Recommend a crop for black cotton soil in Maharashtra"
          rows={2}
          disabled={disabled}
          className="w-full resize-none text-sm text-soil-900 placeholder-soil-400
            outline-none bg-transparent leading-relaxed font-body
            disabled:opacity-50"
        />
      </div>

      {/* Optional context panel */}
      {showContext && (
        <div className="px-4 pb-2 border-t border-soil-100">
          <p className="text-[11px] text-soil-400 mb-1.5 mt-2 font-medium uppercase tracking-wide">
            Additional context
          </p>
          <textarea
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            placeholder="Soil data, farm size, state, budget, crop details…"
            rows={3}
            className="w-full resize-none text-sm text-soil-700 placeholder-soil-400
              outline-none bg-transparent leading-relaxed"
          />
        </div>
      )}

      {/* Toolbar */}
      <div className="flex items-center justify-between px-3 pb-2.5 pt-1">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setShowContext(v => !v)}
            disabled={disabled}
            className="flex items-center gap-1 px-2.5 py-1.5 text-xs text-soil-500
              hover:text-soil-700 hover:bg-soil-50 rounded-lg transition-colors
              disabled:opacity-40"
          >
            {showContext
              ? <ChevronUp  size={13} />
              : <ChevronDown size={13} />
            }
            {showContext ? 'Hide context' : 'Add context'}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] text-soil-400 hidden sm:block">
            {loading ? 'Generating…' : 'Enter to send'}
          </span>

          {loading ? (
            <button
              onClick={onStop}
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium
                text-red-700 bg-red-50 border border-red-200 rounded-xl
                hover:bg-red-100 transition-colors active:scale-95">
              <Square size={12} />
              Stop
            </button>
          ) : (
            <button
              onClick={handleSend}
              disabled={!canSend}
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold
                text-white bg-leaf-600 rounded-xl
                hover:bg-leaf-700 disabled:opacity-40 disabled:cursor-not-allowed
                transition-all duration-150 active:scale-95 shadow-sm">
              <Send size={12} />
              Send
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
