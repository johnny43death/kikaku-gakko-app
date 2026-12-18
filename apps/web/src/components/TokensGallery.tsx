// import { Button } from './ui/Button'

export function TokensGallery() {
  return (
    <section className='flex flex-col gap-8 p-8'>
      <p className='p_title'>TYTUŁ NA GÓRNYM PASKU</p>
      <p className='p_divider'>|</p>
      <p className='p_options'>sekcja na górnym pasku</p>
      <p className='post_title'>Tytuł posta</p>
      <p className='post_content'>
        Akapit opisujący zawartość posta, co chcemy zakomunikować w ogłoszeniu, kogo poszukujemy do
        projektu
      </p>
      {/* <Button className='tag'>Potężny tag na post</Button>
      <Button className='redbutton'>Potężny przycisk</Button>
      <Button className='whitebutton'>Potężny przycisk ale biały</Button>*/}
    </section>
  )
}
