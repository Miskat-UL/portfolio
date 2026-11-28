import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { StatusBar } from './components/layout/StatusBar'
import { About } from './sections/About'
import { Articles } from './sections/Articles'
import { Contact } from './sections/Contact'
import { Contributions } from './sections/Contributions'
import { Hero } from './sections/Hero'
import { Skills } from './sections/Skills'

/**
 * The whole page, top to bottom. To reorder or remove a section,
 * move or delete its line inside <main>.
 */
export default function App() {
  return (
    <>
      <Header />
      {/* Bottom padding keeps the footer visible above the fixed status bar. */}
      <div className="pb-12">
        <main>
          <Hero />
          <About />
          <Articles />
          <Skills />
          <Contributions />
          <Contact />
        </main>
        <Footer />
      </div>
      <StatusBar />
    </>
  )
}
