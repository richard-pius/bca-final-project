import './App.css'
import UserDetails from './Component1'
import Product from './Product'
import Counter from './Counter.jsx'

function App() {

  return (
    <>
      <section id="center">
        <h1>Welcome to learning react!</h1>
        <UserDetails />
        <Product name = "earbuds" price = {75} />
      </section>
      <section>
        <Counter />
      </section>
    </>
  )
}

export default App
