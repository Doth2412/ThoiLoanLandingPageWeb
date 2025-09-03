import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import TechStack from './components/TechStack';
import AboutMe from './components/AboutMe';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <TechStack />
        <AboutMe />
      </main>
      <Footer />
    </div>
  );
}

export default App;
