import React, { useEffect } from 'react';
import Section1 from './components/Section1.jsx';
import Section2 from './components/Section2.jsx';
import './App.css';

function App() {
  const numberOfSections = 5; // Set the number of sections
  const totalScrollableHeight = numberOfSections * 100; // Total height in vh

  // Function to set the scroll variable
  const setScrollVar = () => {
    const htmlElement = document.documentElement;
    const scrollTop = htmlElement.scrollTop; // Current scroll position
    const clientHeight = window.innerHeight; // Height of the viewport

    // Calculate the scroll value in vh
    const currentScrollValue = (scrollTop / clientHeight) * 100; // Convert to vh units

    // Set the CSS variable for scroll value
    htmlElement.style.setProperty("--scroll", Math.min(currentScrollValue, totalScrollableHeight));

    // Log the scroll value to the console
    console.log(`Scroll Value: ${Math.min(currentScrollValue, totalScrollableHeight)}`);
  };

  useEffect(() => {
    window.addEventListener('scroll', setScrollVar);

    // Cleanup the event listener on component unmount
    return () => {
      window.removeEventListener('scroll', setScrollVar);
    };
  }, []);

  return (
    <>
      <Section1 />
      <Section2 />

    </>
  );
}

export default App;
