import { useEffect } from 'react'
import { useRoute } from './router.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import WinePour from './components/WinePour.jsx'
import Start from './pages/Start.jsx'
import Meny from './pages/Meny.jsx'
import OmOss from './pages/OmOss.jsx'
import BokaBord from './pages/BokaBord.jsx'

const ROUTES = {
  '/': { page: Start, title: 'Vinkällaren Vadstena – vinbar & restaurang' },
  '/meny': { page: Meny, title: 'Meny – Vinkällaren Vadstena' },
  '/om-oss': { page: OmOss, title: 'Om oss – Vinkällaren Vadstena' },
  '/boka-bord': { page: BokaBord, title: 'Boka bord – Vinkällaren Vadstena' },
}

export default function App() {
  const { path } = useRoute()
  const route = ROUTES[path] ?? ROUTES['/']
  const Page = route.page

  useEffect(() => {
    document.title = route.title
  }, [route])

  return (
    <>
      <Header path={path} />
      <main key={path} className="page">
        <Page />
      </main>
      <Footer />
      {path === '/' && <WinePour />}
    </>
  )
}
