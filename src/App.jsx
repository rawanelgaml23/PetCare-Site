import Layout from './components/Layout'
import { CartProvider } from './context/CartProvider'
import { useHashRoute } from './router/useHashRoute'
import About from './pages/About'
import Cart from './pages/Cart'
import Contact from './pages/Contact'
import Food from './pages/Food'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

// Tiny hash router: every page lives at /#/something, so the site works on any
// static host with no server config. Swap for react-router later if you want.
function renderPage(path) {
  switch (path) {
    case '/':
      return <Home />
    case '/food':
      return <Food key="all" pet="all" />
    case '/food/dog':
      return <Food key="dog" pet="dog" />
    case '/food/cat':
      return <Food key="cat" pet="cat" />
    case '/cart':
      return <Cart />
    case '/about':
      return <About />
    case '/contact':
      return <Contact />
    default:
      return <NotFound />
  }
}

export default function App() {
  const path = useHashRoute()

  return (
    <CartProvider>
      <Layout path={path}>{renderPage(path)}</Layout>
    </CartProvider>
  )
}
