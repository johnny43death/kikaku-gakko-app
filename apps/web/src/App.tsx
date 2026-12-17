import { ComponentsGallery } from './components/ComponentsGallery'
import { TokensGallery } from './components/TokensGallery'


function App() {

  return (
    <main className='flex min-h-screen flex-col items-center justify-center gap-6'>

      <TokensGallery/>
      <ComponentsGallery/>

    </main>
  )
}

export default App
