import type { ComponentProps } from 'react'

export function ListaAplikujacychButton({
  children = 'Lista aplikujących',
  type = 'button',
  className = 'redbutton',
  ...props
}: ComponentProps<'button'>) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center
        rounded-lg bg-primary px-3.5 py-1
        text-base font-semibold leading-6 text-white
        disabled:cursor-not-allowed disabled:opacity-50
        ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
