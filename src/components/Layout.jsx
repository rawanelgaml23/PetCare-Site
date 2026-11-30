import { useEffect } from 'react'
import Footer from './Footer'
import Header from './Header'
import Toast from './Toast'

export default function Layout({ path, children }) {
  // Every page change starts at the top.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [path])

  return (
    <>
      <Header />
      {/* `key` remounts the page on navigation so its enter animation plays. */}
      <main key={path} className="page">
        {children}
      </main>
      <Footer />
      <Toast />
    </>
  )
}
