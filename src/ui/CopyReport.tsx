import { useState } from 'react'
import { formatReport, type SeatReport } from '../domain/seatReport'

/**
 * 판정을 근거, 한계, 주소와 함께 복사한다. 클립보드를 쓸 수 없으면 글을 보여 준다.
 * 주소가 바뀌면 이전 글이 남지 않도록 key={url}로 사용한다.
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
        결과 복사
      </button>
      <p className="hint" role="status">
        {copied && '판정과 한계, 이 화면의 주소를 복사했습니다.'}
        {fallback && '자동으로 복사하지 못했습니다. 아래 글을 직접 복사하세요.'}
      </p>
      {fallback && (
        <textarea
          readOnly
          rows={8}
          aria-label="복사할 결과"
          value={fallback}
          onFocus={(event) => event.target.select()}
        />
      )}
    </div>
  )
}
