import { MojePostyText } from '../../ui/Old/MojePostyText'

export function MojePostyTextDemo() {
  return (
    <div className='flex flex-wrap items-center gap-4'>
      <MojePostyText>Moje ogłoszenia</MojePostyText>
      <MojePostyText tone='disabled'>Moje ogłoszenia</MojePostyText>
      <MojePostyText tone='button'>Moje ogłoszenia</MojePostyText>
    </div>
  )
}
