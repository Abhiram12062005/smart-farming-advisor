'use client'

import { useEffect, useState } from 'react'
import { Cpu, Wifi, WifiOff, Leaf } from 'lucide-react'

interface ModelStatus {
  online: boolean
  checked: boolean
}

export function Sidebar() {
  const [status, setStatus] = useState<ModelStatus>({ online: false, checked: false })

  useEffect(() => {
    const check = async () => {
      try {
        const r = await fetch('http://localhost:8000/health', { signal: AbortSignal.timeout(3000) })
        setStatus({ online: r.ok, checked: true })
      } catch {
        setStatus({ online: false, checked: true })
      }
    }
    check()
    const id = setInterval(check, 15000)
    return () => clearInterval(id)
  }, [])

  return (
    <aside className="w-64 border-r border-soil-200 bg-white flex flex-col
      h-full overflow-y-auto hidden lg:flex">

      {/* Logo */}
      <div className="px-5 py-5 border-b border-soil-100">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-leaf-600 to-leaf-800
            flex items-center justify-center shadow-sm">
            <Leaf size={18} className="text-white" />
          </div>
          <div>
            <h1 className="font-display text-sm font-semibold text-soil-900 leading-tight">
              SmartFarm AI
            </h1>
            <p className="text-[11px] text-soil-500">Agricultural advisor</p>
          </div>
        </div>
      </div>

      {/* Model status */}
      <div className="px-4 py-3 border-b border-soil-100">
        <p className="text-[10px] font-semibold text-soil-500 uppercase tracking-widest mb-2">
          Model status
        </p>
        <div className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium
          ${status.checked
            ? status.online
              ? 'bg-leaf-50 text-leaf-700 border border-leaf-200'
              : 'bg-red-50  text-red-700  border border-red-200'
            : 'bg-soil-50 text-soil-500 border border-soil-200 animate-pulse'
          }`}>
          {status.checked
            ? status.online
              ? <Wifi size={13} />
              : <WifiOff size={13} />
            : <Cpu size={13} />
          }
          {!status.checked
            ? 'Checking…'
            : status.online
            ? 'Model online'
            : 'Model offline'
          }
        </div>
        {status.checked && !status.online && (
          <p className="text-[11px] text-soil-500 mt-2 leading-relaxed">
            Start FastAPI: <code className="text-soil-700 bg-soil-100 px-1 rounded text-[10px]">
              uvicorn main:app --port 8000
            </code>
          </p>
        )}
      </div>

      {/* Model info */}
      <div className="px-4 py-3 border-b border-soil-100">
        <p className="text-[10px] font-semibold text-soil-500 uppercase tracking-widest mb-2.5">
          Model info
        </p>
        <div className="space-y-2 text-xs text-soil-600">
          {[
            ['Base model',   'TinyLlama 1.1B Chat'],
            ['Quantization', '4-bit NF4 QLoRA'],
            ['Dataset',      'SmartFarm 104k rows'],
            ['ROUGE-1',      '0.587'],
            ['ROUGE-L',      '0.518'],
            ['BLEU',         '0.360'],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-2">
              <span className="text-soil-400">{k}</span>
              <span className="font-medium text-soil-700 text-right">{v}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tips */}
      <div className="px-4 py-3 flex-1">
        <p className="text-[10px] font-semibold text-soil-500 uppercase tracking-widest mb-2.5">
          Tips
        </p>
        <div className="space-y-2.5 text-xs text-soil-600 leading-relaxed">
          <p>Include <span className="text-leaf-700 font-medium">state name</span> for region-specific advice on government schemes.</p>
          <p>Add <span className="text-leaf-700 font-medium">soil NPK values</span> for precise crop recommendations.</p>
          <p>Specify <span className="text-leaf-700 font-medium">farm size & budget</span> for equipment suggestions.</p>
          <p>Use <span className="text-leaf-700 font-medium">Add context</span> in the input box for detailed extra info.</p>
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-soil-100">
        <p className="text-[10px] text-soil-400 leading-relaxed">
          Fine-tuned on SmartFarm dataset · Responses may vary · Always verify with a local agronomist.
        </p>
      </div>
    </aside>
  )
}
