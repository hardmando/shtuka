import './App.css'
import Header from './components/Header/Header'
import NavBar from './components/NavBar/NavBar'
import { useState, useEffect } from 'react';
import { ScrollContext } from './context/ScrollContext';

function App() {
  const [scrollY, setScrollY] = useState(window.scrollY);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <ScrollContext.Provider value={scrollY}>
        <Header />
        <NavBar />
      </ScrollContext.Provider>
    </>
  )
}

export default App
