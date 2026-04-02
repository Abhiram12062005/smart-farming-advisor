/**
 * Post-processes raw model output into structured markdown
 * that renders beautifully in the UI.
 */
export function structureResponse(raw: string): string {
  if (!raw || raw.trim().length === 0) return raw

  let text = raw.trim()

  // ── 1. Normalise line endings ─────────────────────────────────────────────
  text = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n')

  // ── 2. Convert "Key: Value" lines into markdown bold pairs ───────────────
  // e.g.  "Crop: Wheat"  →  "**Crop:** Wheat"
  text = text.replace(
    /^([A-Z][A-Za-z\s\/()]{1,40}):\s+(.+)$/gm,
    (_, key, val) => `**${key.trim()}:** ${val.trim()}`
  )

  // ── 3. Convert numbered list lines into proper markdown lists ─────────────
  text = text.replace(/^\d+\.\s+/gm, (m) => m)   // already valid markdown

  // ── 4. Convert dash/bullet fragments into proper list items ───────────────
  text = text.replace(/^[-–•]\s+/gm, '- ')

  // ── 5. Ensure headings get proper spacing ────────────────────────────────
  text = text.replace(/\n(#{1,4}\s)/g, '\n\n$1')

  // ── 6. Detect "Financial Analysis" style tables and preserve them ─────────
  // If the model outputs something like:
  //   "Revenue: ₹66,000\n  Expenses: ₹12,000\n  Net Profit: ₹54,000"
  // wrap in a markdown blockquote-style summary section
  const financialPattern = /((?:(?:Revenue|Expenses?|Cost|Profit|Loss|Net|Gross|Total|Income|Investment)[^\n]*\n?){3,})/gi
  text = text.replace(financialPattern, (match) => {
    const lines = match.trim().split('\n').filter(Boolean)
    if (lines.length < 3) return match
    return '\n\n' + lines.join('\n') + '\n\n'
  })

  // ── 7. Add section dividers before common heading words ──────────────────
  const sectionWords = [
    'Recommendation', 'Summary', 'Financial', 'Equipment', 'Schedule',
    'Steps', 'Advantages', 'Disadvantages', 'Benefits', 'Note',
    'Important', 'Conclusion', 'Tips', 'Season', 'Irrigation',
    'Fertilizer', 'Pesticide', 'Harvesting', 'Sowing',
  ]
  const sectionRe = new RegExp(
    `^(${sectionWords.join('|')})[:\\s]`, 'gim'
  )
  text = text.replace(sectionRe, (m, word) => `\n\n### ${word}\n`)

  // ── 8. Clean up excessive blank lines ────────────────────────────────────
  text = text.replace(/\n{3,}/g, '\n\n')

  return text.trim()
}
