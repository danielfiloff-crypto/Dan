import { useTranslation } from 'react-i18next';
import './App.scss';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { ThemeToggle } from './components/ThemeToggle';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Footer } from './components/Footer';

function App() {
  const { i18n } = useTranslation();

  const changeLanguage = () => {
    const newLang = i18n.language === 'ru' ? 'en' : 'ru';
    i18n.changeLanguage(newLang);
  };

  return (
    <>
      <div className="app">
        <div className="nav-controls">
          <ThemeToggle />
          <button className="lang-btn" onClick={changeLanguage}>
            {i18n.language === 'ru' ? 'EN' : 'RU'}
          </button>
        </div>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Footer />
      </div>
    </>
  );
}

export default App;