import { useState } from 'react'
import { formatReport, type SeatReport } from '../domain/seatReport'

/**
 * Copies the verdict with its basis, limits and address. Shows the text instead when the clipboard is unavailable.
 * Use with key={url} so old text does not remain when the address changes.
 */
export function CopyReport({ report, url }: { report: SeatReport; url: string }) {
  const [copied, setCopied] = useState(false)
  const [fallback, setFallback] = useState<string | null>(null)

  const copy = async () => {
    const text = formatReport(report, url)
    setCopied(false)
    setFallback(null)
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch {
      setFallback(text)
    }
  }

  return (
    <div className="copy-report">
      <button type="button" onClick={copy}>
        Copy result
      </button>
      <p className="hint" role="status">
        {copied && 'Copied the verdict, its limits and the address of this view.'}
        {fallback && 'Could not copy automatically. Copy the text below yourself.'}
      </p>
      {fallback && (
        <textarea
          readOnly
          rows={8}
          aria-label="Result to copy"
          value={fallback}
          onFocus={(event) => event.target.select()}
        />
      )}
    </div>
  )
}
