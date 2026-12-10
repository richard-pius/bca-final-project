import './App.css'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Header from './Header'
import Index from './Index'
import About from './About'
import Products from './Products'
import Footer from './Footer'
import Form from './Form'
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";

function App() {
  return (
    <>
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/about" element={<About />} />
        <Route path="/Products" element={<Products />} />
        <Route path='/form' element={<Form />} />
      </Routes>
      <Footer />
   </BrowserRouter>
    </>
  )
}

export default App
