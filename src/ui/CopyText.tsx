import { useEffect, useState } from 'react'

const MESSAGE_MS = 5000

interface CopyTextProps {
  name: string
  text: string
  success: string
  rows: number // Height of the text shown when copying fails
}

/**
 * Copies a text. Shows it instead when the clipboard is unavailable.
 * Use with key={url} so an old message does not remain when the address changes.
 */
export function CopyText({ name, text, success, rows }: CopyTextProps) {
  const [result, setResult] = useState<'copied' | 'failed' | null>(null)

  useEffect(() => {
    if (result !== 'copied') return
    const timer = setTimeout(() => setResult(null), MESSAGE_MS)
    return () => clearTimeout(timer)
  }, [result])

  const copy = async () => {
    setResult(null)
    try {
      await navigator.clipboard.writeText(text)
      setResult('copied')
    } catch {
      setResult('failed')
    }
  }

  return (
    <>
      <button type="button" onClick={copy}>
        {name}
      </button>
      <p className="hint message" role="status">
        {result === 'copied' && success}
        {result === 'failed' && 'Could not copy automatically. Copy the text below yourself.'}
      </p>
      {result === 'failed' && (
        <textarea
          readOnly
          rows={rows}
          aria-label={`Text for ${name}`}
          value={text}
          onFocus={(event) => event.target.select()}
        />
      )}
    </>
  )
}
