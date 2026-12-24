/** 위에서 내려다본 나선 계단. 관리자와 하단에 쓴다. */
export function BrandMark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden="true" className={className}>
      <ellipse cx="20" cy="20" rx="13" ry="19" />
      <ellipse cx="20" cy="21" rx="8.4" ry="12.6" />
      <ellipse cx="20" cy="22" rx="4.4" ry="7" />
    </svg>
  )
}

/** 로고 글자. 앞에 붙은 The 는 작게 기울여 쓴다. */
export function Wordmark({ name, className }: { name: string; className?: string }) {
  const [, the, rest] = /^(The) (.+)$/i.exec(name) ?? [null, '', name]
  return (
    <span className={className} style={{ fontFamily: 'var(--display-font)', whiteSpace: 'nowrap' }}>
      {the ? <em className="mr-[.22em] text-[.72em]">{the} </em> : null}
      {rest}
    </span>
  )
}
