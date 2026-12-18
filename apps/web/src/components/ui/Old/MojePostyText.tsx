import type { ReactNode } from 'react'

type Tone = 'primary' | 'disabled' | 'button'

type MojePostyProps = {
  children: ReactNode
  tone?: Tone
}
const tones: Record<Tone, string> = {
  primary: 'p_option',
  disabled: 'p_divider',
  button: 'redbutton',
}

export function MojePostyText({ children, tone = 'primary' }: MojePostyProps) {
  return <p className={`${tones[tone]}`}>{children}</p>
}
