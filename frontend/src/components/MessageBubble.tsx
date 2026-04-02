'use client'

import { MarkdownMessage } from './MarkdownMessage'
import type { Message } from '@/types'

interface Props { message: Message }

export function MessageBubble({ message }: Props) {
  const isUser = message.role === 'user'

  if (isUser) {
    return (
      <div className="flex justify-end gap-2.5 animate-slide-up">
        <div className="max-w-[82%] group">
          <div className="bg-leaf-700 text-leaf-50 rounded-2xl rounded-tr-sm
            px-4 py-3 text-sm leading-relaxed shadow-sm">
            <p className="whitespace-pre-wrap">{message.content}</p>
          </div>
          <p className="text-right text-[11px] text-soil-400 mt-1 mr-1">
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>
        <div className="w-8 h-8 rounded-full bg-leaf-700 flex items-center justify-center
          text-leaf-50 text-xs font-semibold flex-shrink-0 mt-0.5 shadow-sm">
          You
        </div>
      </div>
    )
  }

  return (
    <div className="flex gap-2.5 animate-slide-up">
      {/* AI Avatar */}
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-leaf-600 to-leaf-800
        flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm
        border border-leaf-500">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-leaf-100">
          <path d="M12 2a10 10 0 0 1 10 10c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2z"/>
          <path d="M8 12s1.5 2 4 2 4-2 4-2"/>
          <line x1="9" y1="9" x2="9.01" y2="9"/>
          <line x1="15" y1="9" x2="15.01" y2="9"/>
        </svg>
      </div>

      {/* Bubble */}
      <div className="max-w-[88%] group">
        <div className="bg-white border border-soil-200 rounded-2xl rounded-tl-sm
          px-4 py-3.5 shadow-sm">
          {message.content
            ? <MarkdownMessage content={message.content} streaming={message.streaming} />
            : (
              <div className="flex items-center gap-2 text-soil-400 text-sm">
                <span className="flex gap-1">
                  <span className="w-1.5 h-1.5 bg-leaf-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-leaf-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-leaf-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </span>
                <span>Thinking…</span>
              </div>
            )
          }
        </div>
        <p className="text-[11px] text-soil-400 mt-1 ml-1">
          SmartFarm AI · {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>
    </div>
  )
}
