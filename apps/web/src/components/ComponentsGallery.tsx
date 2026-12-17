import { KikakuForumTextDemo } from './demos/KikakuForumTextDemo'
import { ListaAplikujacychTextDemo } from './demos/ListaAplikujacychTextDemo'
import { MojePostyTextDemo } from './demos/MojePostyTextDemo'
import { MojProfilTextDemo } from './demos/MojProfilTextDemo'


export function ComponentsGallery() {
  return (
    <section className='flex flex-col gap-8 p-8'>
      <h2>Kikaku Forum - text</h2>
      <KikakuForumTextDemo />

      <h2>Lista aplikujących - text</h2>
      <ListaAplikujacychTextDemo />

      <h2>Moje posty - text</h2>
      <MojePostyTextDemo />

      <h2>Mój profil - text</h2>
      <MojProfilTextDemo />
    </section>
  )
}