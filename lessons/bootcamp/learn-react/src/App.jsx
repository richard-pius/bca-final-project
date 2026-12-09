import './App.css'
import Product from './Product.jsx'
import Counter from './Counter.jsx'
import One from './Effects.jsx'

function App() {

  return (
    <>
      <section id="center">
        <h1>Welcome to learning react!</h1>
      </section>
      <section>
        <Counter />
      </section>
      <section>
        <Product />
      </section>
      <One />
    </>
  )
}

export default App
