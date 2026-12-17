import type { ReactNode } from 'react'

type Tone = 'primary' | 'clicks' | 'disabled'

type KikButtonProps = {
  children: ReactNode
  tone?: Tone
}
const tones: Record<Tone, string> = {
  primary: 'p_title',
  clicks: 'p_option',
  disabled: 'p_divider',
 }
 
export function KikakuForumText({ children, tone = 'primary' }: KikButtonProps) {
  return (
    <p className={`${tones[tone]}`}>{children}</p>)}