import { Route, Routes } from 'react-router'
import { Layout } from './components/Layout'
import { SERVICE_PAGES } from './data/seo'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import ServicePageView from './pages/ServicePageView'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        {SERVICE_PAGES.map((p) => (
          <Route key={p.slug} path={p.slug} element={<ServicePageView page={p} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
