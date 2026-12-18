import { ListaAplikujacychText } from '../ui/ListaAplikujacychText'
import { ListaAplikujacychButtonDemo } from './ListaAplikujacychButtonDemo'

export function ListaAplikujacychTextDemo() {
  return (
    <div className='flex flex-wrap items-center gap-4'>
      <ListaAplikujacychText />
      <ListaAplikujacychButtonDemo />
    </div>
  )
}
