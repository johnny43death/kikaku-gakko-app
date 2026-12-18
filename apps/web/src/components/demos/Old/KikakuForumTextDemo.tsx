import { KikakuForumText } from '../../ui/Old/KikakuForumText'

export function KikakuForumTextDemo() {
  return (
    <div className='flex flex-wrap items-center gap-4'>
      <KikakuForumText>KIKAKU FORUM</KikakuForumText>
      <KikakuForumText tone='clicks'>KIKAKU FORUM</KikakuForumText>
      <KikakuForumText tone='disabled'>KIKAKU FORUM</KikakuForumText>
    </div>
  )
  //return <p className="p_title">KIKAKU FORUM</p>
}
