import type { ComponentProps } from 'react'

type MojProfilTextProps = ComponentProps<'div'>

export function MojProfilText({
  className = '',
  children = 'mój profil',
  ...props
}: MojProfilTextProps) {
  return (
    <div
      className={`inline-flex items-center justify-center py-2.5 font-sans text-lg font-light leading-5 text-main-text ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
