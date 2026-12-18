<<<<<<< Updated upstream
export function MojePostyTextDemo() {
  return <p> moje-posty-text - text - w trakcie</p>
}
=======
import type { ReactNode } from 'react'

type Tone = 'primary' | 'clicks' | 'disabled'

type MojePostyProps = {
  children: ReactNode
  tone?: Tone
}
const tones: Record<Tone, string> = {
  primary: 'p_title',
  clicks: 'p_option',
  disabled: 'p_divider',
}

export function MojePostyText({ children, tone = 'primary' }: MojePostyProps) {
  return <p className={`${tones[tone]}`}>{children}</p>
}
>>>>>>> Stashed changes
