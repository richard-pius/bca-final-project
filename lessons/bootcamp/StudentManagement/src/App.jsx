import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Header from './Header'
import Index from './Index'
import About from './About'
import Products from './Products'
import Footer from './Footer'
import Form from './Form'
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import Registration from './Registration'
import StudentList from './StudentList'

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
        <Route path='/registration' element={<Registration />} />
        <Route path="/students" element={<StudentList />} />
      </Routes>
      <Footer />
   </BrowserRouter>
    </>
  )
}

export default App
