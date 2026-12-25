import { About } from './components/About';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LocationContact } from './components/LocationContact';
import { PreviewBanner } from './components/PreviewBanner';
import { Services } from './components/Services';

export function App() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-brown focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-on-dark focus:outline-2 focus:outline-offset-2 focus:outline-green"
      >
        Pular para o conteúdo principal
      </a>

      <PreviewBanner />
      <Header />

      <main id="conteudo-principal" className="flex-1">
        <Hero />
        <Services />
        <About />
        <LocationContact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
