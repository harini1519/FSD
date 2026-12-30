import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [apiStatus, setApiStatus] = useState('Checking...')
  const [cart, setCart] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  useEffect(() => {
    fetch('http://localhost:5000/api/health')
      .then((response) => response.json())
      .then((data) => setApiStatus(data.message))
      .catch(() => setApiStatus('API Disconnected'))
  }, [])

  const products = [
    { id: 1, name: 'Notebook', price: 80, category: 'Books', emoji: '📓' },
    { id: 2, name: 'Blue Pen', price: 15, category: 'Pens', emoji: '🖊️' },
    { id: 3, name: 'Pencil Set', price: 40, category: 'Pens', emoji: '✏️' },
    { id: 4, name: 'Colour Pencils', price: 120, category: 'Art', emoji: '🖍️' },
    { id: 5, name: 'Sticky Notes', price: 50, category: 'Books', emoji: '🗒️' },
    { id: 6, name: 'Geometry Box', price: 150, category: 'Tools', emoji: '📐' },
    { id: 7, name: 'Marker Set', price: 90, category: 'Art', emoji: '🖍️' },
    { id: 8, name: 'Eraser', price: 10, category: 'Tools', emoji: '◻️' }
  ]

  const addToCart = (product) => {
    setCart((previousCart) => [...previousCart, product])
  }

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesCategory =
      category === 'All' || product.category === category

    return matchesSearch && matchesCategory
  })

  const total = cart.reduce((sum, item) => sum + item.price, 0)

  return (
    <div className="app">

      <nav className="navbar">
        <h2>📚 Stationery Hub</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#cart">Cart ({cart.length})</a>
        </div>

        <span className="api-status">
          {apiStatus}
        </span>
      </nav>

      <section className="hero" id="home">
        <h1>Welcome to Stationery Hub!</h1>

        <p>
          Everything you need for school, college and creativity.
        </p>

        <a href="#products" className="shop-btn">
          Shop Now
        </a>
      </section>

      <section className="products-section" id="products">

        <h2>Our Stationery Products</h2>

        <input
          className="search-box"
          type="text"
          placeholder="Search stationery products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="categories">
          {['All', 'Books', 'Pens', 'Art', 'Tools'].map((item) => (
            <button
              key={item}
              className={category === item ? 'active' : ''}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="product-grid">

          {filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>

              <div className="product-emoji">
                {product.emoji}
              </div>

              <h3>{product.name}</h3>

              <p>₹{product.price}</p>

              <button onClick={() => addToCart(product)}>
                Add to Cart
              </button>

            </div>
          ))}

        </div>

        {filteredProducts.length === 0 && (
          <p>No products found.</p>
        )}

      </section>

      <section className="cart-section" id="cart">

        <h2>🛒 Your Shopping Cart</h2>

        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            {cart.map((item, index) => (
              <p key={index}>
                {item.emoji} {item.name} - ₹{item.price}
              </p>
            ))}

            <h3>Total Amount: ₹{total}</h3>

            <button onClick={() => setCart([])}>
              Clear Cart
            </button>
          </>
        )}

      </section>

      <footer>
        <p>© 2026 Stationery Hub | All Rights Reserved</p>
      </footer>

    </div>
  )
}

export default App