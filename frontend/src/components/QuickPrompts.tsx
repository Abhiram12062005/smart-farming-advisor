'use client'

import { QUICK_PROMPTS } from '@/lib/prompts'

interface Props {
  onSelect: (instruction: string, input: string) => void
  disabled?: boolean
}

const categoryColors: Record<string, string> = {
  crop:      'bg-leaf-50   text-leaf-800  border-leaf-200  hover:bg-leaf-100',
  profit:    'bg-harvest-50 text-harvest-800 border-harvest-200 hover:bg-harvest-100',
  equipment: 'bg-soil-50   text-soil-800  border-soil-200  hover:bg-soil-100',
  scheme:    'bg-sky-50    text-sky-800   border-sky-200   hover:bg-sky-100',
  pest:      'bg-red-50    text-red-800   border-red-200   hover:bg-red-100',
  calendar:  'bg-leaf-50   text-leaf-800  border-leaf-200  hover:bg-leaf-100',
  soil:      'bg-soil-50   text-soil-800  border-soil-200  hover:bg-soil-100',
  irrigation:'bg-sky-50    text-sky-800   border-sky-200   hover:bg-sky-100',
}

export function QuickPrompts({ onSelect, disabled }: Props) {
  return (
    <div className="flex flex-wrap gap-2 justify-center px-2">
      {QUICK_PROMPTS.map(p => (
        <button
          key={p.label}
          onClick={() => onSelect(p.instruction, p.input)}
          disabled={disabled}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium
            rounded-full border transition-all duration-150 disabled:opacity-40
            disabled:cursor-not-allowed active:scale-95
            ${categoryColors[p.category] ?? 'bg-soil-50 text-soil-800 border-soil-200 hover:bg-soil-100'}`}
        >
          <span style={{ fontSize: '13px' }}>{p.icon}</span>
          {p.label}
        </button>
      ))}
    </div>
  )
}
