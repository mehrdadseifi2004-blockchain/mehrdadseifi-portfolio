import React, {useState, useEffect} from "react";
import {
  Main,
  Timeline,
  Expertise,
  Project,
  Contact,
  Navigation,
  Footer,
} from "./components";
import FadeIn from './components/FadeIn';
import './index.scss';
import { Language } from "./types/language";

function App() {
    const [mode, setMode] = useState<string>('dark');
    const [language, setLanguage] = useState<Language>('en');

    const handleModeChange = () => {
        if (mode === 'dark') {
            setMode('light');
        } else {
            setMode('dark');
        }
    }

    const handleLanguageChange = (value: Language) => {
        setLanguage(value);
    }

    useEffect(() => {
        window.scrollTo({top: 0, left: 0, behavior: 'smooth'});
      }, []);

    useEffect(() => {
        document.documentElement.lang = language === 'fa' ? 'fa' : 'en';
        document.documentElement.dir = language === 'fa' ? 'rtl' : 'ltr';
    }, [language]);

    return (
    <div
      className={`main-container ${mode === 'dark' ? 'dark-mode' : 'light-mode'} ${language === 'fa' ? 'fa-lang' : ''}`}
      lang={language === 'fa' ? 'fa' : 'en'}
      dir={language === 'fa' ? 'rtl' : 'ltr'}
    >
        <Navigation parentToChild={{mode}} modeChange={handleModeChange} language={language} onLanguageChange={handleLanguageChange}/>
        <FadeIn transitionDuration={700}>
            <Main language={language}/>
            <Expertise language={language}/>
            <Timeline language={language}/>
            <Project language={language}/>
            <Contact language={language}/>
        </FadeIn>
        <Footer language={language}/>
    </div>
    );
}

export default App;