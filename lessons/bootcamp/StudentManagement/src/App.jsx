import './App.css'
import Header from './Header'
import Index from './Index'
import Registration from './Registration'
import Footer from './Footer'

function App() {
  return (
    <>
    <Header />
    <form style={{display: 'flex',flexDirection: 'column',alignItems: 'center',gap: '1rem',}}>
      <Index />
      <Registration />
      <Footer />
    </form>
    </>
  )
}

export default App
