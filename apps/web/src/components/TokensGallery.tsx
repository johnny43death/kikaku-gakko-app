import { Button } from './ui/Button'

export function TokensGallery() {
  return (
    <section className='flex flex-col gap-8 p-8'>
      <Button className='tag'>Potężny tag na post</Button>
      <Button className='redbutton'>Potężny przycisk</Button>
      <Button className='whitebutton'>Potężny przycisk ale biały</Button>
    </section>
  )
}
