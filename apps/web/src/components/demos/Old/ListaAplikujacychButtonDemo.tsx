import { ListaAplikujacychButton } from '../../ui/Old/ListaAplikujacychButton'

export function ListaAplikujacychButtonDemo() {
  return (
    <div className='flex flex-wrap items-center gap-4'>
      <ListaAplikujacychButton />
      <ListaAplikujacychButton disabled />
    </div>
  )
}
