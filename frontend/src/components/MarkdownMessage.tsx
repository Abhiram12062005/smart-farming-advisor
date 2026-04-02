'use client'

import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import type { Components } from 'react-markdown'

interface Props {
  content:   string
  streaming?: boolean
}

// Custom renderers that apply farming-specific styles
const components: Components = {
  // Section headings
  h1: ({ children }) => (
    <h2 className="font-display text-base font-semibold text-leaf-800 mt-4 mb-2
      pb-1.5 border-b-2 border-leaf-200 first:mt-0">
      {children}
    </h2>
  ),
  h2: ({ children }) => (
    <h2 className="font-display text-base font-semibold text-leaf-800 mt-4 mb-2
      pb-1.5 border-b-2 border-leaf-200 first:mt-0">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-xs font-semibold text-leaf-700 uppercase tracking-widest
      mt-3 mb-1.5 first:mt-0">
      {children}
    </h3>
  ),
  h4: ({ children }) => (
    <h4 className="text-sm font-semibold text-leaf-600 mt-2 mb-1">{children}</h4>
  ),

  // Paragraphs
  p: ({ children }) => (
    <p className="text-sm leading-relaxed text-soil-800 mb-2 last:mb-0">{children}</p>
  ),

  // Bold: used heavily for "Key: Value" pairs
  strong: ({ children }) => (
    <strong className="font-semibold text-soil-900">{children}</strong>
  ),

  // Unordered lists
  ul: ({ children }) => (
    <ul className="my-2 space-y-1 pl-4">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="my-2 space-y-1 pl-4 list-decimal">{children}</ol>
  ),
  li: ({ children }) => (
    <li className="text-sm text-soil-800 leading-relaxed
      marker:text-leaf-500 list-disc">
      {children}
    </li>
  ),

  // Blockquotes → financial summary card
  blockquote: ({ children }) => (
    <div className="my-3 pl-3 pr-4 py-2.5 bg-leaf-50 border-l-4 border-leaf-400
      rounded-r-lg text-sm text-leaf-900">
      {children}
    </div>
  ),

  // Inline code
  code: ({ children, className }) => {
    const isBlock = className?.includes('language-')
    if (isBlock) {
      return (
        <code className="block font-mono text-xs text-harvest-200 leading-relaxed">
          {children}
        </code>
      )
    }
    return (
      <code className="font-mono text-xs bg-soil-100 text-soil-700 px-1.5 py-0.5
        rounded border border-soil-200">
        {children}
      </code>
    )
  },

  // Code blocks
  pre: ({ children }) => (
    <pre className="my-3 p-3 bg-soil-900 rounded-lg overflow-x-auto
      text-xs font-mono text-soil-100">
      {children}
    </pre>
  ),

  // Tables
  table: ({ children }) => (
    <div className="my-3 overflow-x-auto rounded-lg border border-leaf-200">
      <table className="w-full text-xs border-collapse">{children}</table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-leaf-50">{children}</thead>
  ),
  th: ({ children }) => (
    <th className="px-3 py-2 text-left font-semibold text-leaf-800
      border-b-2 border-leaf-200">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="px-3 py-2 text-soil-700 border-b border-leaf-100
      last:border-b-0">
      {children}
    </td>
  ),

  // Horizontal rule
  hr: () => <hr className="my-3 border-dashed border-soil-200" />,
}

export function MarkdownMessage({ content, streaming }: Props) {
  return (
    <div className={`prose-farm ${streaming ? 'streaming-cursor' : ''}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
