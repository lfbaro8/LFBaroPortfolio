import './App.css'
import Navbar from './components/layout/Navbar';
import Hero from  './components/layout/Hero';

function App() {
  return (
    <div className="min-h-screen bg-background text-text antialiased">
      {/* 1. El Navbar se queda fijo arriba de todo */}
      <Navbar />
      <Hero/>

      {/* 2. El contenido principal de tu portafolio */}
      <main>

      </main>

      {/* 3. Un footer si lo necesitas */}
      {/* <Footer /> */}
    </div>
  );
}
export default App
